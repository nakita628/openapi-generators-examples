import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const CursorSchema = z.string().meta({ ref: 'cursor' })

export type Cursor = z.infer<typeof CursorSchema>

export const AuditLogActorSchema = z
  .object({
    type: z
      .enum(['user', 'rest_api', 'system'])
      .meta({ description: 'The type of actor that performed the action', examples: ['user'] }),
    email: z
      .string()
      .meta({
        description: 'Email address of the actor (if applicable)',
        examples: ['user@example.com'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'Unique identifier of the actor (if applicable)',
        examples: ['usr-123456789'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'auditLogActor' })

export type AuditLogActor = z.infer<typeof AuditLogActorSchema>

export const AuditLogSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the audit log entry',
        examples: ['aud-123456789'],
      }),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the event occurred (ISO 8601 format)',
        examples: ['2023-10-01T12:00:00Z'],
      }),
    event: z
      .enum([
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
      ])
      .meta({ description: 'The type of event that occurred', examples: ['CreateServerEvent'] }),
    status: z
      .enum(['success', 'error'])
      .meta({ description: 'The status of the event', examples: ['success'] }),
    actor: AuditLogActorSchema,
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description: 'Additional context information about the event',
        examples: [{ service: 'srv-123456789', field: 'env_vars' }],
      }),
  })
  .meta({ ref: 'auditLog' })

export type AuditLog = z.infer<typeof AuditLogSchema>

export const AuditLogWithCursorSchema = z
  .object({ cursor: CursorSchema, auditLog: AuditLogSchema })
  .meta({ ref: 'auditLogWithCursor' })

export type AuditLogWithCursor = z.infer<typeof AuditLogWithCursorSchema>

export const AutoDeploySchema = z
  .enum(['yes', 'no'])
  .default('yes')
  .meta({
    description:
      "Deprecated: use `autoDeployTrigger` instead. You can't set both `autoDeploy` and `autoDeployTrigger` in the same request.\n\n- `yes` is equivalent to `autoDeployTrigger: commit`.\n- `no` is equivalent to `autoDeployTrigger: off`.\n",
    deprecated: true,
  })
  .meta({ ref: 'autoDeploy' })

export type AutoDeploy = z.infer<typeof AutoDeploySchema>

export const BuildFilterSchema = z
  .object({ paths: z.array(z.string()), ignoredPaths: z.array(z.string()) })
  .meta({ ref: 'buildFilter' })

export type BuildFilter = z.infer<typeof BuildFilterSchema>

export const NotifySettingSchema = z
  .enum(['default', 'notify', 'ignore'])
  .meta({ ref: 'notifySetting' })

export type NotifySetting = z.infer<typeof NotifySettingSchema>

export const RegistryCredentialSummarySchema = z
  .object({ id: z.string(), name: z.string() })
  .meta({ ref: 'registryCredentialSummary' })

export type RegistryCredentialSummary = z.infer<typeof RegistryCredentialSummarySchema>

export const SuspenderTypeSchema = z
  .enum([
    'admin',
    'billing',
    'user',
    'parent_service',
    'stuck_crashlooping',
    'hipaa_enablement',
    'unknown',
  ])
  .meta({ ref: 'suspenderType' })

export type SuspenderType = z.infer<typeof SuspenderTypeSchema>

export const ServiceTypeSchema = z
  .enum(['static_site', 'web_service', 'private_service', 'background_worker', 'cron_job'])
  .meta({ ref: 'serviceType' })

export type ServiceType = z.infer<typeof ServiceTypeSchema>

export const CidrBlockAndDescriptionSchema = z
  .object({
    cidrBlock: z.string(),
    description: z.string().meta({ description: 'User-provided description of the CIDR block' }),
  })
  .meta({ ref: 'cidrBlockAndDescription' })

export type CidrBlockAndDescription = z.infer<typeof CidrBlockAndDescriptionSchema>

export const ResourceSchema = z
  .object({ id: z.string(), name: z.string() })
  .meta({ ref: 'resource' })

export type Resource = z.infer<typeof ResourceSchema>

export const PullRequestPreviewsEnabledSchema = z
  .enum(['yes', 'no'])
  .default('no')
  .meta({
    description: 'This field has been deprecated. previews.generation should be used in its place.',
    deprecated: true,
  })
  .meta({ ref: 'pullRequestPreviewsEnabled' })

export type PullRequestPreviewsEnabled = z.infer<typeof PullRequestPreviewsEnabledSchema>

export const PreviewsSchema = z
  .object({
    generation: z
      .enum(['off', 'manual', 'automatic'])
      .default('off')
      .meta({ description: 'Defaults to "off"' })
      .exactOptional(),
  })
  .meta({ ref: 'previews' })

export type Previews = z.infer<typeof PreviewsSchema>

export const BuildPlanSchema = z
  .enum(['starter', 'performance'])
  .default('starter')
  .meta({ ref: 'buildPlan' })

export type BuildPlan = z.infer<typeof BuildPlanSchema>

export const RenderSubdomainPolicySchema = z
  .enum(['enabled', 'disabled'])
  .meta({ description: 'Controls whether render.com subdomains are available for the service' })
  .meta({ ref: 'renderSubdomainPolicy' })

export type RenderSubdomainPolicy = z.infer<typeof RenderSubdomainPolicySchema>

export const StaticSiteDetailsSchema = z
  .object({
    buildCommand: z.string(),
    ipAllowList: z.array(CidrBlockAndDescriptionSchema).exactOptional(),
    parentServer: ResourceSchema.exactOptional(),
    publishPath: z.string(),
    pullRequestPreviewsEnabled: PullRequestPreviewsEnabledSchema.exactOptional(),
    previews: PreviewsSchema.exactOptional(),
    url: z.string(),
    buildPlan: BuildPlanSchema,
    renderSubdomainPolicy: RenderSubdomainPolicySchema.exactOptional(),
  })
  .meta({ ref: 'staticSiteDetails' })

export type StaticSiteDetails = z.infer<typeof StaticSiteDetailsSchema>

export const CacheSchema = z
  .object({
    profile: z.enum(['no-cache', 'origin-controlled', 'origin-controlled-all']).default('no-cache'),
  })
  .meta({ ref: 'cache' })

export type Cache = z.infer<typeof CacheSchema>

export const ServiceEnvSchema = z
  .enum(['docker', 'elixir', 'go', 'node', 'python', 'ruby', 'rust', 'image'])
  .meta({
    description: 'This field has been deprecated, runtime should be used in its place.',
    deprecated: true,
  })
  .meta({ ref: 'serviceEnv' })

export type ServiceEnv = z.infer<typeof ServiceEnvSchema>

export const RegistryCredentialRegistrySchema = z
  .enum(['GITHUB', 'GITLAB', 'DOCKER', 'GOOGLE_ARTIFACT', 'AWS_ECR'])
  .meta({ description: 'The registry to use this credential with' })
  .meta({ ref: 'registryCredentialRegistry' })

export type RegistryCredentialRegistry = z.infer<typeof RegistryCredentialRegistrySchema>

export const RegistryCredentialSchema = z
  .object({
    id: z.string().meta({ description: 'Unique identifier for this credential' }),
    name: z.string().meta({ description: 'Descriptive name for this credential' }),
    registry: RegistryCredentialRegistrySchema,
    username: z.string().meta({ description: 'The username associated with the credential' }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Last updated time for the credential' }),
  })
  .meta({ ref: 'registryCredential' })

export type RegistryCredential = z.infer<typeof RegistryCredentialSchema>

export const DockerDetailsSchema = z
  .object({
    dockerCommand: z.string(),
    dockerContext: z.string(),
    dockerfilePath: z.string(),
    preDeployCommand: z.string().exactOptional(),
    registryCredential: RegistryCredentialSchema.exactOptional(),
  })
  .meta({ ref: 'dockerDetails' })

export type DockerDetails = z.infer<typeof DockerDetailsSchema>

export const NativeEnvironmentDetailsSchema = z
  .object({
    buildCommand: z.string(),
    startCommand: z.string(),
    preDeployCommand: z.string().exactOptional(),
  })
  .meta({ ref: 'nativeEnvironmentDetails' })

export type NativeEnvironmentDetails = z.infer<typeof NativeEnvironmentDetailsSchema>

export const EnvSpecificDetailsSchema = z
  .xor([DockerDetailsSchema, NativeEnvironmentDetailsSchema])
  .meta({ ref: 'envSpecificDetails' })

export type EnvSpecificDetails = z.infer<typeof EnvSpecificDetailsSchema>

export const MaintenanceModeSchema = z
  .object({
    enabled: z.boolean(),
    uri: z
      .string()
      .meta({
        description:
          'The page to be served when [maintenance mode](https://render.com/docs/maintenance-mode) is enabled. When empty, the default maintenance mode page is served.',
      }),
  })
  .meta({ ref: 'maintenanceMode' })

export type MaintenanceMode = z.infer<typeof MaintenanceModeSchema>

export const ServerPortSchema = z
  .object({ port: z.int().meta({ examples: [10000] }), protocol: z.enum(['TCP', 'UDP']) })
  .meta({ ref: 'serverPort' })

export type ServerPort = z.infer<typeof ServerPortSchema>

export const PlanSchema = z
  .enum([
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
  .meta({
    description:
      "The compute plan to use. Legacy variants (`*_legacy`) identify grandfathered plans no longer offered for new services. Note that base services on any paid compute plan can't create preview instances with the `free` plan.",
    examples: ['starter'],
  })
  .meta({ ref: 'plan' })

export type Plan = z.infer<typeof PlanSchema>

export const RegionSchema = z
  .enum(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia'])
  .default('oregon')
  .meta({ description: 'Defaults to "oregon"' })
  .meta({ ref: 'region' })

export type Region = z.infer<typeof RegionSchema>

export const ServiceRuntimeSchema = z
  .enum(['docker', 'elixir', 'go', 'node', 'python', 'ruby', 'rust', 'image'])
  .meta({ description: 'Runtime' })
  .meta({ ref: 'serviceRuntime' })

export type ServiceRuntime = z.infer<typeof ServiceRuntimeSchema>

export const SshAddressSchema = z
  .string()
  .meta({
    description:
      'The SSH address for the service. Only present for services that have SSH enabled.',
  })
  .meta({ ref: 'sshAddress' })

export type SshAddress = z.infer<typeof SshAddressSchema>

export const MaxShutdownDelaySecondsSchema = z
  .int()
  .min(1)
  .max(300)
  .default(30)
  .meta({
    description:
      'The maximum amount of time (in seconds) that Render waits for your application process to exit gracefully after sending it a SIGTERM signal.',
  })
  .meta({ ref: 'maxShutdownDelaySeconds' })

export type MaxShutdownDelaySeconds = z.infer<typeof MaxShutdownDelaySecondsSchema>

export const WebServiceDetailsSchema = z
  .object({
    autoscaling:
      Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema.exactOptional(),
    cache: CacheSchema.exactOptional(),
    disk: z
      .object({
        id: Paths1disks1DiskIdParameters0Schema,
        name: z.string(),
        sizeGB: z.int(),
        mountPath: z.string(),
      })
      .exactOptional(),
    env: ServiceEnvSchema,
    envSpecificDetails: EnvSpecificDetailsSchema,
    healthCheckPath: z.string(),
    ipAllowList: z.array(CidrBlockAndDescriptionSchema).exactOptional(),
    maintenanceMode: MaintenanceModeSchema.exactOptional(),
    numInstances: z
      .int()
      .meta({
        description:
          'For a *manually* scaled service, this is the number of instances the service is scaled to. DOES NOT indicate the number of running instances for an *autoscaled* service.',
      }),
    openPorts: z.array(ServerPortSchema),
    parentServer: ResourceSchema.exactOptional(),
    plan: PlanSchema,
    pullRequestPreviewsEnabled: PullRequestPreviewsEnabledSchema.exactOptional(),
    previews: PreviewsSchema.exactOptional(),
    region: RegionSchema,
    runtime: ServiceRuntimeSchema,
    sshAddress: SshAddressSchema.exactOptional(),
    url: z.string(),
    buildPlan: BuildPlanSchema,
    maxShutdownDelaySeconds: MaxShutdownDelaySecondsSchema.exactOptional(),
    renderSubdomainPolicy: RenderSubdomainPolicySchema.exactOptional(),
  })
  .meta({ ref: 'webServiceDetails' })

export type WebServiceDetails = z.infer<typeof WebServiceDetailsSchema>

export const PrivateServiceDetailsSchema = z
  .object({
    autoscaling:
      Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema.exactOptional(),
    disk: z.unknown().exactOptional(),
    env: ServiceEnvSchema,
    envSpecificDetails: EnvSpecificDetailsSchema,
    numInstances: z
      .int()
      .meta({
        description:
          'For a *manually* scaled service, this is the number of instances the service is scaled to. DOES NOT indicate the number of running instances for an *autoscaled* service.',
      }),
    openPorts: z.array(ServerPortSchema),
    parentServer: ResourceSchema.exactOptional(),
    plan: PlanSchema,
    pullRequestPreviewsEnabled: PullRequestPreviewsEnabledSchema.exactOptional(),
    previews: PreviewsSchema.exactOptional(),
    region: RegionSchema,
    runtime: ServiceRuntimeSchema,
    sshAddress: SshAddressSchema.exactOptional(),
    url: z.string(),
    buildPlan: BuildPlanSchema,
    maxShutdownDelaySeconds: MaxShutdownDelaySecondsSchema.exactOptional(),
  })
  .meta({ ref: 'privateServiceDetails' })

export type PrivateServiceDetails = z.infer<typeof PrivateServiceDetailsSchema>

export const BackgroundWorkerDetailsSchema = z
  .object({
    autoscaling:
      Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema.exactOptional(),
    disk: z.unknown().exactOptional(),
    env: ServiceEnvSchema,
    envSpecificDetails: EnvSpecificDetailsSchema,
    numInstances: z
      .int()
      .meta({
        description:
          'For a *manually* scaled service, this is the number of instances the service is scaled to. DOES NOT indicate the number of running instances for an *autoscaled* service.',
      }),
    parentServer: ResourceSchema.exactOptional(),
    plan: PlanSchema,
    pullRequestPreviewsEnabled: PullRequestPreviewsEnabledSchema.exactOptional(),
    previews: PreviewsSchema.exactOptional(),
    region: RegionSchema,
    runtime: ServiceRuntimeSchema,
    sshAddress: SshAddressSchema.exactOptional(),
    buildPlan: BuildPlanSchema,
    maxShutdownDelaySeconds: MaxShutdownDelaySecondsSchema.exactOptional(),
  })
  .meta({ ref: 'backgroundWorkerDetails' })

export type BackgroundWorkerDetails = z.infer<typeof BackgroundWorkerDetailsSchema>

export const CronJobDetailsSchema = z
  .object({
    env: ServiceEnvSchema,
    envSpecificDetails: EnvSpecificDetailsSchema,
    lastSuccessfulRunAt: z.iso.datetime({ offset: true }).exactOptional(),
    plan: PlanSchema,
    region: RegionSchema,
    runtime: ServiceRuntimeSchema,
    schedule: z.string(),
    buildPlan: BuildPlanSchema,
  })
  .meta({ ref: 'cronJobDetails' })

export type CronJobDetails = z.infer<typeof CronJobDetailsSchema>

export const ServiceSchema = z
  .object({
    id: z.string(),
    buildSourceId: Paths1buildSources1BuildSourceIdParameters0Schema.meta({
      description:
        'The ID of the Build Source the service builds and deploys from, if any. A git-backed Build Source must be in the same region as the service.',
    }).exactOptional(),
    autoDeploy: AutoDeploySchema,
    autoDeployTrigger: z.unknown().exactOptional(),
    branch: z.string().exactOptional(),
    buildFilter: BuildFilterSchema.exactOptional(),
    createdAt: z.iso.datetime({ offset: true }),
    dashboardUrl: z
      .string()
      .meta({ description: 'The URL to view the service in the Render Dashboard' }),
    environmentId: z.string().exactOptional(),
    imagePath: z.string().exactOptional(),
    name: z.string(),
    notifyOnFail: NotifySettingSchema,
    ownerId: z.string(),
    registryCredential: RegistryCredentialSummarySchema.exactOptional(),
    repo: z
      .string()
      .meta({ examples: ['https://github.com/render-examples/flask-hello-world'] })
      .exactOptional(),
    rootDir: z.string(),
    slug: z.string(),
    suspended: z.enum(['suspended', 'not_suspended']),
    suspenders: z.array(SuspenderTypeSchema),
    type: ServiceTypeSchema,
    updatedAt: z.iso.datetime({ offset: true }),
    serviceDetails: z.xor([
      StaticSiteDetailsSchema,
      WebServiceDetailsSchema,
      PrivateServiceDetailsSchema,
      BackgroundWorkerDetailsSchema,
      CronJobDetailsSchema,
    ]),
  })
  .meta({ ref: 'service' })

export type Service = z.infer<typeof ServiceSchema>

export const DeployStatusSchema = z
  .enum([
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
  .meta({ ref: 'deployStatus' })

export type DeployStatus = z.infer<typeof DeployStatusSchema>

export const DeploySchema = z
  .object({
    id: z.string(),
    buildId: z
      .string()
      .meta({
        description:
          'The ID of the build this deploy shipped. Only present for deploys of a build from a Build Source.',
      })
      .exactOptional(),
    commit: z
      .object({
        id: z.string().exactOptional(),
        message: z.string().exactOptional(),
        createdAt: z.iso.datetime({ offset: true }).exactOptional(),
      })
      .exactOptional(),
    image: z
      .object({
        ref: z
          .string()
          .meta({ description: 'Image reference used when creating the deploy' })
          .exactOptional(),
        sha: z
          .string()
          .meta({
            description: 'SHA that the image reference was resolved to when creating the deploy',
          })
          .exactOptional(),
        registryCredential: z
          .string()
          .meta({ description: 'Name of credential used to pull the image, if provided' })
          .exactOptional(),
      })
      .meta({
        description:
          'Image information used when creating the deploy. Not present for Git-backed deploys',
      })
      .exactOptional(),
    status: DeployStatusSchema.exactOptional(),
    trigger: z
      .enum([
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
      ])
      .exactOptional(),
    startedAt: z.iso.datetime({ offset: true }).exactOptional(),
    finishedAt: z.iso.datetime({ offset: true }).exactOptional(),
    createdAt: z.iso.datetime({ offset: true }).exactOptional(),
    updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'deploy' })

export type Deploy = z.infer<typeof DeploySchema>

export const DeployWithCursorSchema = z
  .object({ deploy: DeploySchema.exactOptional(), cursor: CursorSchema.exactOptional() })
  .meta({ ref: 'deployWithCursor' })

export type DeployWithCursor = z.infer<typeof DeployWithCursorSchema>

export const DeployListSchema = z.array(DeployWithCursorSchema).meta({ ref: 'deployList' })

export type DeployList = z.infer<typeof DeployListSchema>

export const WorkflowVersionWithCursorSchema = z
  .object({
    workflowVersion:
      Paths1workflowversions1WorkflowVersionIdGetResponses200ContentApplication1jsonSchema,
    cursor: CursorSchema,
  })
  .meta({ ref: 'workflowVersionWithCursor' })

export type WorkflowVersionWithCursor = z.infer<typeof WorkflowVersionWithCursorSchema>

export const WorkflowWithCursorSchema = z
  .object({
    workflow: Paths1workflowsPostResponses201ContentApplication1jsonSchema,
    cursor: CursorSchema,
  })
  .meta({ ref: 'workflowWithCursor' })

export type WorkflowWithCursor = z.infer<typeof WorkflowWithCursorSchema>

export const TaskWithCursorSchema = z
  .object({
    task: Paths1tasks1TaskIdGetResponses200ContentApplication1jsonSchema,
    cursor: CursorSchema,
  })
  .meta({ ref: 'taskWithCursor' })

export type TaskWithCursor = z.infer<typeof TaskWithCursorSchema>

export const ServiceAndDeploySchema = z
  .object({ service: ServiceSchema.exactOptional(), deployId: z.string().exactOptional() })
  .meta({ ref: 'serviceAndDeploy' })

export type ServiceAndDeploy = z.infer<typeof ServiceAndDeploySchema>

export const DedicatedIPStatusSchema = z
  .enum(['UNKNOWN', 'CREATING', 'PENDING', 'RUNNING', 'FAILED', 'DELETING', 'DELETED'])
  .meta({ description: 'Current status of a dedicated IP set.' })
  .meta({ ref: 'dedicatedIPStatus' })

export type DedicatedIPStatus = z.infer<typeof DedicatedIPStatusSchema>

export const DedicatedIPSchema = z
  .object({
    id: z.string().meta({ description: 'Unique identifier for this dedicated IP set.' }),
    name: z.string().meta({ description: 'Descriptive name for this dedicated IP set.' }),
    description: z
      .string()
      .meta({ description: 'Free-form description for this dedicated IP set.' }),
    ownerId: z
      .string()
      .meta({ description: 'The ID of the workspace that owns this dedicated IP set.' }),
    region: RegionSchema,
    environmentIds: z
      .array(z.string())
      .meta({
        description:
          'Environments this dedicated IP set applies to. If empty, it applies to all services in the workspace within its region.\n',
      }),
    ips: z
      .array(z.string())
      .meta({ description: 'The IPv4 addresses assigned to this dedicated IP set.\n' }),
    status: DedicatedIPStatusSchema,
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time the dedicated IP set was created.' }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time the dedicated IP set was last updated.' })
      .exactOptional(),
  })
  .meta({ ref: 'dedicatedIP' })

export type DedicatedIP = z.infer<typeof DedicatedIPSchema>

export const DedicatedIPPOSTSchema = z
  .object({
    name: z.string().meta({ description: 'Name for the dedicated IP set.' }),
    description: z
      .string()
      .meta({ description: 'Free-form description for the dedicated IP set.' })
      .exactOptional(),
    ownerId: z
      .string()
      .meta({ description: 'The ID of the workspace that will own this dedicated IP set.' }),
    region: RegionSchema,
    environmentIds: z
      .array(z.string())
      .meta({
        description:
          'Environments to scope the dedicated IP set to. If omitted or empty, it applies to all services in the workspace within its region.\n',
      })
      .exactOptional(),
  })
  .meta({ description: 'Input for creating a dedicated IP set.' })
  .meta({ ref: 'dedicatedIPPOST' })

export type DedicatedIPPOST = z.infer<typeof DedicatedIPPOSTSchema>

export const DedicatedIPPATCHSchema = z
  .object({
    name: z.string().exactOptional(),
    description: z.string().exactOptional(),
    environmentIds: z.array(z.string()).exactOptional(),
  })
  .meta({
    description:
      'Input for updating a dedicated IP set. All fields are optional. Omitted fields are left unchanged. Provide `environmentIds: []` to switch from environment-scoped to workspace-scoped.\n',
  })
  .meta({ ref: 'dedicatedIPPATCH' })

export type DedicatedIPPATCH = z.infer<typeof DedicatedIPPATCHSchema>

export const ImageSchema = z
  .object({
    ownerId: z
      .string()
      .meta({
        description:
          'The ID of the owner for this image. This should match the owner of the service as well as the owner of any specified registry credential.',
      }),
    registryCredentialId: z
      .string()
      .meta({
        description:
          'Optional reference to the registry credential passed to the image repository to retrieve this image.',
      })
      .exactOptional(),
    imagePath: z
      .string()
      .meta({
        description: 'Path to the image used for this server (e.g docker.io/library/nginx:latest).',
      }),
  })
  .meta({ ref: 'image' })

export type Image = z.infer<typeof ImageSchema>

export const DockerDetailsPATCHSchema = z
  .object({
    dockerCommand: z.string().exactOptional(),
    dockerContext: z.string().exactOptional(),
    dockerfilePath: z.string().exactOptional(),
    registryCredentialId: z
      .string()
      .meta({
        description:
          'Optional reference to the registry credential for this build. Omit the field to leave the stored credential unchanged; send an empty string to clear it.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'dockerDetailsPATCH' })

export type DockerDetailsPATCH = z.infer<typeof DockerDetailsPATCHSchema>

export const NativeEnvironmentDetailsPATCHSchema = z
  .object({ buildCommand: z.string().exactOptional(), startCommand: z.string().exactOptional() })
  .meta({ ref: 'nativeEnvironmentDetailsPATCH' })

export type NativeEnvironmentDetailsPATCH = z.infer<typeof NativeEnvironmentDetailsPATCHSchema>

export const EnvSpecificDetailsPATCHSchema = z
  .xor([DockerDetailsPATCHSchema, NativeEnvironmentDetailsPATCHSchema])
  .meta({ ref: 'envSpecificDetailsPATCH' })

export type EnvSpecificDetailsPATCH = z.infer<typeof EnvSpecificDetailsPATCHSchema>

export const DockerDetailsPOSTSchema = z
  .object({
    dockerCommand: z.string().exactOptional(),
    dockerContext: z.string().exactOptional(),
    dockerfilePath: z.string().meta({ description: 'Defaults to "./Dockerfile"' }).exactOptional(),
    registryCredentialId: z.string().exactOptional(),
  })
  .meta({ ref: 'dockerDetailsPOST' })

export type DockerDetailsPOST = z.infer<typeof DockerDetailsPOSTSchema>

export const NativeEnvironmentDetailsPOSTSchema = z
  .object({ buildCommand: z.string(), startCommand: z.string() })
  .meta({ description: 'Fields for native environment (runtime) services' })
  .meta({ ref: 'nativeEnvironmentDetailsPOST' })

export type NativeEnvironmentDetailsPOST = z.infer<typeof NativeEnvironmentDetailsPOSTSchema>

export const EnvSpecificDetailsPOSTSchema = z
  .xor([DockerDetailsPOSTSchema, NativeEnvironmentDetailsPOSTSchema])
  .meta({ ref: 'envSpecificDetailsPOST' })

export type EnvSpecificDetailsPOST = z.infer<typeof EnvSpecificDetailsPOSTSchema>

export const ServiceDiskSchema = z
  .object({
    name: z.string(),
    mountPath: z.string(),
    sizeGB: z.int().min(1).meta({ description: 'Defaults to 1' }).exactOptional(),
  })
  .meta({ ref: 'serviceDisk' })

export type ServiceDisk = z.infer<typeof ServiceDiskSchema>

export const DiskWithCursorSchema = z
  .object({ disk: Paths1disksPostResponses201ContentApplication1jsonSchema, cursor: CursorSchema })
  .meta({ ref: 'diskWithCursor' })

export type DiskWithCursor = z.infer<typeof DiskWithCursorSchema>

export const InstanceIdSchema = z
  .string()
  .meta({
    description:
      "When a service with a disk is scaled, the instanceId is used to identify the instance that the disk is attached to. Each instance's disks get their own snapshots, and can be restored separately.",
  })
  .meta({ ref: 'instanceId' })

export type InstanceId = z.infer<typeof InstanceIdSchema>

export const DiskSnapshotSchema = z
  .object({
    createdAt: z.iso.datetime({ offset: true }).exactOptional(),
    snapshotKey: z.string().exactOptional(),
    instanceId: InstanceIdSchema.exactOptional(),
  })
  .meta({ ref: 'diskSnapshot' })

export type DiskSnapshot = z.infer<typeof DiskSnapshotSchema>

export const SnapshotRestorePOSTSchema = z
  .object({ snapshotKey: z.string(), instanceId: InstanceIdSchema.exactOptional() })
  .meta({ ref: 'snapshotRestorePOST' })

export type SnapshotRestorePOST = z.infer<typeof SnapshotRestorePOSTSchema>

export const ServiceWithCursorSchema = z
  .object({ service: ServiceSchema, cursor: CursorSchema })
  .meta({ ref: 'serviceWithCursor' })

export type ServiceWithCursor = z.infer<typeof ServiceWithCursorSchema>

export const ServiceListSchema = z.array(ServiceWithCursorSchema).meta({ ref: 'serviceList' })

export type ServiceList = z.infer<typeof ServiceListSchema>

export const HeaderInputSchema = z
  .object({
    path: z
      .string()
      .meta({
        description:
          'The request path to add the header to. Wildcards will cause headers to be applied to all matching paths.',
        examples: ['/static/*'],
      }),
    name: z.string().meta({ description: 'Header name', examples: ['Cache-Control'] }),
    value: z.string().meta({ description: 'Header value', examples: ['public, max-age=604800'] }),
  })
  .meta({ ref: 'headerInput' })

export type HeaderInput = z.infer<typeof HeaderInputSchema>

export const RouteTypeSchema = z.enum(['redirect', 'rewrite']).meta({ ref: 'routeType' })

export type RouteType = z.infer<typeof RouteTypeSchema>

export const RoutePostSchema = z
  .object({
    type: RouteTypeSchema,
    source: z.string().meta({ examples: ['/:bar/foo'] }),
    destination: z.string().meta({ examples: ['/foo/:bar'] }),
    priority: z
      .int()
      .meta({
        description:
          'Redirect and Rewrite Rules are applied in priority order starting at 0. Defaults to last in the priority list.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'routePost' })

export type RoutePost = z.infer<typeof RoutePostSchema>

export const StaticSiteDetailsPOSTSchema = z
  .object({
    buildCommand: z.string().exactOptional(),
    headers: z.array(HeaderInputSchema).exactOptional(),
    publishPath: z.string().meta({ description: 'Defaults to "public"' }).exactOptional(),
    pullRequestPreviewsEnabled: PullRequestPreviewsEnabledSchema.exactOptional(),
    previews: PreviewsSchema.exactOptional(),
    routes: z.array(RoutePostSchema).exactOptional(),
    renderSubdomainPolicy: RenderSubdomainPolicySchema.exactOptional(),
    ipAllowList: z.array(CidrBlockAndDescriptionSchema).exactOptional(),
  })
  .meta({ ref: 'staticSiteDetailsPOST' })

export type StaticSiteDetailsPOST = z.infer<typeof StaticSiteDetailsPOSTSchema>

export const WebServiceDetailsPOSTSchema = z
  .object({
    buildSourceId: Paths1buildSources1BuildSourceIdParameters0Schema.meta({
      description:
        'The ID of the Build Source to build and deploy from. Provides all source and build configuration: omit `repo`, `branch`, `image`, `buildFilter`, `runtime`, and build-related `envSpecificDetails` fields when set. A git-backed Build Source must be in the same region as the service; otherwise the request is rejected with 400 and `code: build_source_region_mismatch`.',
    }).exactOptional(),
    autoscaling:
      Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema.exactOptional(),
    disk: ServiceDiskSchema.exactOptional(),
    env: ServiceEnvSchema.exactOptional(),
    runtime: ServiceRuntimeSchema.meta({
      description:
        'Required unless `buildSourceId` is set, since the build source provides its own runtime.',
    }).exactOptional(),
    envSpecificDetails: EnvSpecificDetailsPOSTSchema.exactOptional(),
    healthCheckPath: z.string().exactOptional(),
    maintenanceMode: MaintenanceModeSchema.exactOptional(),
    numInstances: z.int().min(1).meta({ description: 'Defaults to 1' }).exactOptional(),
    plan: PlanSchema.default('0.5c-512mb')
      .meta({
        description:
          'The compute plan to use. If omitted, defaults to `0.5c-512mb` when creating a new service.',
      })
      .exactOptional(),
    preDeployCommand: z.string().exactOptional(),
    pullRequestPreviewsEnabled: PullRequestPreviewsEnabledSchema.exactOptional(),
    previews: PreviewsSchema.exactOptional(),
    region: RegionSchema.exactOptional(),
    maxShutdownDelaySeconds: MaxShutdownDelaySecondsSchema.exactOptional(),
    renderSubdomainPolicy: RenderSubdomainPolicySchema.exactOptional(),
    ipAllowList: z.array(CidrBlockAndDescriptionSchema).exactOptional(),
  })
  .meta({ ref: 'webServiceDetailsPOST' })

export type WebServiceDetailsPOST = z.infer<typeof WebServiceDetailsPOSTSchema>

export const PaidPlanSchema = z
  .enum([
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
  .default('0.5c-512mb')
  .meta({ description: 'Defaults to `0.5c-512mb` when creating a new service.' })
  .meta({ ref: 'paidPlan' })

export type PaidPlan = z.infer<typeof PaidPlanSchema>

export const PrivateServiceDetailsPOSTSchema = z
  .object({
    buildSourceId: Paths1buildSources1BuildSourceIdParameters0Schema.meta({
      description:
        'The ID of the Build Source to build and deploy from. Provides all source and build configuration: omit `repo`, `branch`, `image`, `buildFilter`, `runtime`, and build-related `envSpecificDetails` fields when set. A git-backed Build Source must be in the same region as the service; otherwise the request is rejected with 400 and `code: build_source_region_mismatch`.',
    }).exactOptional(),
    autoscaling:
      Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema.exactOptional(),
    disk: ServiceDiskSchema.exactOptional(),
    env: ServiceEnvSchema.exactOptional(),
    runtime: ServiceRuntimeSchema.meta({
      description:
        'Required unless `buildSourceId` is set, since the build source provides its own runtime.',
    }).exactOptional(),
    envSpecificDetails: EnvSpecificDetailsPOSTSchema.exactOptional(),
    numInstances: z.int().min(1).default(1).meta({ description: 'Defaults to 1' }).exactOptional(),
    plan: PaidPlanSchema.exactOptional(),
    preDeployCommand: z.string().exactOptional(),
    pullRequestPreviewsEnabled: PullRequestPreviewsEnabledSchema.exactOptional(),
    previews: PreviewsSchema.exactOptional(),
    region: RegionSchema.exactOptional(),
    maxShutdownDelaySeconds: MaxShutdownDelaySecondsSchema.exactOptional(),
  })
  .meta({ ref: 'privateServiceDetailsPOST' })

export type PrivateServiceDetailsPOST = z.infer<typeof PrivateServiceDetailsPOSTSchema>

export const BackgroundWorkerDetailsPOSTSchema = z
  .object({
    buildSourceId: Paths1buildSources1BuildSourceIdParameters0Schema.meta({
      description:
        'The ID of the Build Source to build and deploy from. Provides all source and build configuration: omit `repo`, `branch`, `image`, `buildFilter`, `runtime`, and build-related `envSpecificDetails` fields when set. A git-backed Build Source must be in the same region as the service; otherwise the request is rejected with 400 and `code: build_source_region_mismatch`.',
    }).exactOptional(),
    autoscaling:
      Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema.exactOptional(),
    disk: ServiceDiskSchema.exactOptional(),
    env: ServiceEnvSchema.exactOptional(),
    runtime: ServiceRuntimeSchema.meta({
      description:
        'Required unless `buildSourceId` is set, since the build source provides its own runtime.',
    }).exactOptional(),
    envSpecificDetails: EnvSpecificDetailsPOSTSchema.exactOptional(),
    numInstances: z.int().min(1).default(1).meta({ description: 'Defaults to 1' }).exactOptional(),
    plan: PaidPlanSchema.exactOptional(),
    preDeployCommand: z.string().exactOptional(),
    pullRequestPreviewsEnabled: PullRequestPreviewsEnabledSchema.exactOptional(),
    previews: PreviewsSchema.exactOptional(),
    region: RegionSchema.exactOptional(),
    maxShutdownDelaySeconds: MaxShutdownDelaySecondsSchema.exactOptional(),
  })
  .meta({ ref: 'backgroundWorkerDetailsPOST' })

export type BackgroundWorkerDetailsPOST = z.infer<typeof BackgroundWorkerDetailsPOSTSchema>

export const CronJobDetailsPOSTSchema = z
  .object({
    buildSourceId: Paths1buildSources1BuildSourceIdParameters0Schema.meta({
      description:
        'The ID of the Build Source to build and deploy from. Provides all source and build configuration: omit `repo`, `branch`, `image`, `buildFilter`, `runtime`, and build-related `envSpecificDetails` fields when set. A git-backed Build Source must be in the same region as the service; otherwise the request is rejected with 400 and `code: build_source_region_mismatch`.',
    }).exactOptional(),
    env: ServiceEnvSchema.exactOptional(),
    runtime: ServiceRuntimeSchema.meta({
      description:
        'Required unless `buildSourceId` is set, since the build source provides its own runtime.',
    }).exactOptional(),
    envSpecificDetails: EnvSpecificDetailsSchema.exactOptional(),
    plan: PaidPlanSchema.exactOptional(),
    region: RegionSchema.exactOptional(),
    schedule: z.string(),
  })
  .meta({ ref: 'cronJobDetailsPOST' })

export type CronJobDetailsPOST = z.infer<typeof CronJobDetailsPOSTSchema>

export const ServicePOSTSchema = z
  .object({
    type: ServiceTypeSchema,
    name: z
      .string()
      .meta({ description: "The service's name. Must be unique within the workspace." }),
    ownerId: z
      .string()
      .meta({
        description:
          "The ID of the workspace the service belongs to. Obtain your workspace's ID from its Settings page in the Render Dashboard.",
      }),
    repo: z
      .string()
      .meta({
        description:
          "The service's repository URL. Do not specify a branch in this string (use the `branch` parameter instead).",
        examples: ['https://github.com/render-examples/flask-hello-world'],
      })
      .exactOptional(),
    autoDeploy: AutoDeploySchema.exactOptional(),
    autoDeployTrigger: z
      .enum(['commit', 'off', 'checksPass'])
      .meta({
        description:
          "Controls autodeploy behavior.\n\n- `commit`: Deploy each time a commit is pushed to the service's linked branch.\n- `checksPass`: Deploy each time a commit is pushed to the linked branch, but only after the commit's CI checks pass.\n- `off`: Disable autodeploys.\n",
      })
      .exactOptional(),
    branch: z
      .string()
      .meta({
        description:
          "The repo branch to pull, build, and deploy. If omitted, uses the repository's default branch.",
      })
      .exactOptional(),
    image: ImageSchema.exactOptional(),
    buildFilter: BuildFilterSchema.exactOptional(),
    rootDir: z.string().exactOptional(),
    envVars:
      Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema.exactOptional(),
    secretFiles: z
      .array(
        z.lazy(
          () =>
            Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
        ),
      )
      .exactOptional(),
    environmentId: z
      .string()
      .meta({
        description:
          "The ID of the environment the service belongs to, if any. Obtain an environment's ID from its Settings page in the Render Dashboard.",
      })
      .exactOptional(),
    serviceDetails: z
      .xor([
        StaticSiteDetailsPOSTSchema,
        WebServiceDetailsPOSTSchema,
        PrivateServiceDetailsPOSTSchema,
        BackgroundWorkerDetailsPOSTSchema,
        CronJobDetailsPOSTSchema,
      ])
      .exactOptional(),
  })
  .meta({ ref: 'servicePOST' })

export type ServicePOST = z.infer<typeof ServicePOSTSchema>

export const StaticSiteDetailsPATCHSchema = z
  .object({
    buildCommand: z.string().exactOptional(),
    publishPath: z.string().exactOptional(),
    pullRequestPreviewsEnabled: PullRequestPreviewsEnabledSchema.exactOptional(),
    previews: PreviewsSchema.exactOptional(),
    renderSubdomainPolicy: RenderSubdomainPolicySchema.exactOptional(),
    ipAllowList: z.array(CidrBlockAndDescriptionSchema).exactOptional(),
  })
  .meta({ ref: 'staticSiteDetailsPATCH' })

export type StaticSiteDetailsPATCH = z.infer<typeof StaticSiteDetailsPATCHSchema>

export const WebServiceDetailsPATCHSchema = z
  .object({
    envSpecificDetails: EnvSpecificDetailsPATCHSchema.exactOptional(),
    healthCheckPath: z.string().exactOptional(),
    maintenanceMode: MaintenanceModeSchema.exactOptional(),
    plan: PlanSchema.exactOptional(),
    preDeployCommand: z.string().exactOptional(),
    pullRequestPreviewsEnabled: PullRequestPreviewsEnabledSchema.exactOptional(),
    previews: PreviewsSchema.exactOptional(),
    runtime: ServiceRuntimeSchema.exactOptional(),
    maxShutdownDelaySeconds: MaxShutdownDelaySecondsSchema.exactOptional(),
    renderSubdomainPolicy: RenderSubdomainPolicySchema.exactOptional(),
    ipAllowList: z.array(CidrBlockAndDescriptionSchema).exactOptional(),
    cache: CacheSchema.exactOptional(),
  })
  .meta({ ref: 'webServiceDetailsPATCH' })

export type WebServiceDetailsPATCH = z.infer<typeof WebServiceDetailsPATCHSchema>

export const PrivateServiceDetailsPATCHSchema = z
  .object({
    envSpecificDetails: EnvSpecificDetailsPATCHSchema.exactOptional(),
    plan: PaidPlanSchema.exactOptional(),
    preDeployCommand: z.string().exactOptional(),
    pullRequestPreviewsEnabled: PullRequestPreviewsEnabledSchema.exactOptional(),
    previews: PreviewsSchema.exactOptional(),
    runtime: ServiceRuntimeSchema.exactOptional(),
    maxShutdownDelaySeconds: MaxShutdownDelaySecondsSchema.exactOptional(),
  })
  .meta({ ref: 'privateServiceDetailsPATCH' })

export type PrivateServiceDetailsPATCH = z.infer<typeof PrivateServiceDetailsPATCHSchema>

export const BackgroundWorkerDetailsPATCHSchema = z
  .object({
    envSpecificDetails: EnvSpecificDetailsPATCHSchema.exactOptional(),
    plan: PaidPlanSchema.exactOptional(),
    preDeployCommand: z.string().exactOptional(),
    pullRequestPreviewsEnabled: PullRequestPreviewsEnabledSchema.exactOptional(),
    previews: PreviewsSchema.exactOptional(),
    runtime: ServiceRuntimeSchema.exactOptional(),
    maxShutdownDelaySeconds: MaxShutdownDelaySecondsSchema.exactOptional(),
  })
  .meta({ ref: 'backgroundWorkerDetailsPATCH' })

export type BackgroundWorkerDetailsPATCH = z.infer<typeof BackgroundWorkerDetailsPATCHSchema>

export const CronJobDetailsPATCHSchema = z
  .object({
    envSpecificDetails: EnvSpecificDetailsPATCHSchema.exactOptional(),
    plan: PaidPlanSchema.exactOptional(),
    schedule: z.string().exactOptional(),
    runtime: ServiceRuntimeSchema.exactOptional(),
  })
  .meta({ ref: 'cronJobDetailsPATCH' })

export type CronJobDetailsPATCH = z.infer<typeof CronJobDetailsPATCHSchema>

export const ServicePATCHSchema = z
  .object({
    buildSourceId: Paths1buildSources1BuildSourceIdParameters0Schema.meta({
      description:
        'The ID of the Build Source to link this service to. Cannot be combined with build-configuration changes or other `serviceDetails` fields, except `startCommand`. Linking to a Build Source with a native runtime requires a start command, either in this request or already set on the service. Linking to a Build Source with a Docker or image runtime rejects a start command. A git-backed Build Source must be in the same region as the service; otherwise the request is rejected with 400 and `code: build_source_region_mismatch`.',
    }).exactOptional(),
    autoDeploy: AutoDeploySchema.exactOptional(),
    autoDeployTrigger: z.unknown().exactOptional(),
    repo: z.string().exactOptional(),
    branch: z.string().exactOptional(),
    image: ImageSchema.exactOptional(),
    name: z.string().exactOptional(),
    buildFilter: BuildFilterSchema.exactOptional(),
    rootDir: z.string().exactOptional(),
    serviceDetails: z
      .xor([
        StaticSiteDetailsPATCHSchema,
        WebServiceDetailsPATCHSchema,
        PrivateServiceDetailsPATCHSchema,
        BackgroundWorkerDetailsPATCHSchema,
        CronJobDetailsPATCHSchema,
      ])
      .exactOptional(),
  })
  .meta({ ref: 'servicePATCH' })

export type ServicePATCH = z.infer<typeof ServicePATCHSchema>

export const EnvVarValueSchema = z.object({ value: z.string() }).meta({ ref: 'envVarValue' })

export type EnvVarValue = z.infer<typeof EnvVarValueSchema>

export const EnvVarGenerateValueSchema = z
  .object({ generateValue: z.boolean() })
  .meta({ ref: 'envVarGenerateValue' })

export type EnvVarGenerateValue = z.infer<typeof EnvVarGenerateValueSchema>

export const AddUpdateEnvVarInputSchema = z
  .xor([EnvVarValueSchema, EnvVarGenerateValueSchema])
  .meta({ ref: 'addUpdateEnvVarInput' })

export type AddUpdateEnvVarInput = z.infer<typeof AddUpdateEnvVarInputSchema>

export const PreviewInputSchema = z
  .object({
    imagePath: z
      .string()
      .meta({
        description:
          "Must be either a full URL or the relative path to an image. If a relative path, Render uses the base service's image URL as its root. For example, if the base service's image URL is `docker.io/library/nginx:latest`, then valid values are: `docker.io/library/nginx:<any tag or SHA>`, `library/nginx:<any tag or SHA>`, or `nginx:<any tag or SHA>`. Note that the path must match (only the tag or SHA can vary).",
        examples: ['docker.io/library/nginx:latest'],
      }),
    name: z
      .string()
      .meta({
        description:
          "A name for the service preview instance. If not specified, Render generates the name using the base service's name and the specified tag or SHA.",
        examples: ['preview'],
      })
      .exactOptional(),
    plan: PlanSchema.exactOptional(),
  })
  .meta({ ref: 'previewInput' })

export type PreviewInput = z.infer<typeof PreviewInputSchema>

export const HeaderSchema = z
  .object({ id: z.string(), path: z.string(), name: z.string(), value: z.string() })
  .meta({ ref: 'header' })

export type Header = z.infer<typeof HeaderSchema>

export const NotificationOverrideWithCursorSchema = z
  .object({
    override: z.object({
      serviceId: z.string(),
      previewNotificationsEnabled: z.lazy(
        () =>
          Paths1notificationSettings1overrides1services1ServiceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPreviewNotificationsEnabled,
      ),
      notificationsToSend: z.lazy(
        () =>
          Paths1notificationSettings1overrides1services1ServiceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesNotificationsToSend,
      ),
    }),
    cursor: CursorSchema,
  })
  .meta({ ref: 'notificationOverrideWithCursor' })

export type NotificationOverrideWithCursor = z.infer<typeof NotificationOverrideWithCursorSchema>

export const OwnerSchema = z
  .object({
    id: z.string(),
    name: z.string(),
    email: z.string(),
    ipAllowList: z.array(CidrBlockAndDescriptionSchema).exactOptional(),
    twoFactorAuthEnabled: z
      .boolean()
      .meta({
        description:
          'Whether two-factor authentication is enabled for the owner. Only present if `type` is `user`.',
      })
      .exactOptional(),
    type: z.enum(['user', 'team']),
  })
  .meta({ ref: 'owner' })

export type Owner = z.infer<typeof OwnerSchema>

export const TeamMemberRoleSchema = z
  .enum(['ADMIN', 'DEVELOPER', 'WORKSPACE_CONTRIBUTOR', 'WORKSPACE_BILLING', 'WORKSPACE_VIEWER'])
  .meta({
    description: "The member's workspace role. Values are always returned in uppercase.",
    examples: ['DEVELOPER'],
  })
  .meta({ ref: 'teamMemberRole' })

export type TeamMemberRole = z.infer<typeof TeamMemberRoleSchema>

export const TeamMemberSchema = z
  .object({
    userId: z.string(),
    name: z.string(),
    email: z.string(),
    status: z.enum(['active', 'inactive']),
    role: TeamMemberRoleSchema,
    mfaEnabled: z.boolean(),
  })
  .meta({ ref: 'teamMember' })

export type TeamMember = z.infer<typeof TeamMemberSchema>

export const TeamMembersSchema = z.array(TeamMemberSchema).meta({ ref: 'teamMembers' })

export type TeamMembers = z.infer<typeof TeamMembersSchema>

export const OwnerWithCursorSchema = z
  .object({ owner: OwnerSchema.exactOptional(), cursor: CursorSchema.exactOptional() })
  .meta({ ref: 'ownerWithCursor' })

export type OwnerWithCursor = z.infer<typeof OwnerWithCursorSchema>

export const RouteSchema = z
  .object({
    id: z.string(),
    type: RouteTypeSchema,
    source: z.string(),
    destination: z.string(),
    priority: z
      .int()
      .meta({
        description: 'Redirect and Rewrite Rules are applied in priority order starting at 0',
      }),
  })
  .meta({ ref: 'route' })

export type Route = z.infer<typeof RouteSchema>

export const HeaderWithCursorSchema = z
  .object({ header: HeaderSchema, cursor: z.string() })
  .meta({ ref: 'headerWithCursor' })

export type HeaderWithCursor = z.infer<typeof HeaderWithCursorSchema>

export const RouteWithCursorSchema = z
  .object({ route: RouteSchema, cursor: z.string() })
  .meta({ ref: 'routeWithCursor' })

export type RouteWithCursor = z.infer<typeof RouteWithCursorSchema>

export const RoutePatchSchema = z
  .object({
    priority: z
      .int()
      .meta({
        description:
          'Redirect and Rewrite Rules are applied in priority order starting at 0. Moves this route to the specified priority and adjusts other route priorities accordingly.',
      }),
  })
  .meta({ ref: 'routePatch' })

export type RoutePatch = z.infer<typeof RoutePatchSchema>

export const RoutePutSchema = z
  .object({
    type: RouteTypeSchema,
    source: z.string().meta({ examples: ['/:bar/foo'] }),
    destination: z.string().meta({ examples: ['/foo/:bar'] }),
  })
  .meta({ ref: 'routePut' })

export type RoutePut = z.infer<typeof RoutePutSchema>

export const ServiceTypeShortSchema = z
  .enum(['static', 'web', 'pserv', 'worker', 'cron'])
  .meta({ ref: 'serviceTypeShort' })

export type ServiceTypeShort = z.infer<typeof ServiceTypeShortSchema>

export const EnvVarSchema = z.object({ key: z.string(), value: z.string() }).meta({ ref: 'envVar' })

export type EnvVar = z.infer<typeof EnvVarSchema>

export const EnvVarWithCursorSchema = z
  .object({ envVar: EnvVarSchema, cursor: CursorSchema })
  .meta({ ref: 'envVarWithCursor' })

export type EnvVarWithCursor = z.infer<typeof EnvVarWithCursorSchema>

export const CustomDomainSchema = z
  .object({
    id: z.string(),
    name: z.string(),
    domainType: z.enum(['apex', 'subdomain']),
    publicSuffix: z.string(),
    redirectForName: z.string(),
    verificationStatus: z.enum(['verified', 'unverified']),
    createdAt: z.iso.datetime({ offset: true }),
    server: z
      .object({ id: z.string().exactOptional(), name: z.string().exactOptional() })
      .exactOptional(),
  })
  .meta({ ref: 'customDomain' })

export type CustomDomain = z.infer<typeof CustomDomainSchema>

export const CustomDomainWithCursorSchema = z
  .object({ customDomain: CustomDomainSchema, cursor: CursorSchema })
  .meta({ ref: 'customDomainWithCursor' })

export type CustomDomainWithCursor = z.infer<typeof CustomDomainWithCursorSchema>

export const ErrorSchema = z
  .object({
    id: z.string().exactOptional(),
    message: z.string().exactOptional(),
    code: z
      .string()
      .meta({
        description:
          'A stable, machine-readable identifier present on specific errors that clients can handle specially. Each endpoint documents the codes it can return. The errorCode schema lists the full vocabulary of codes.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'error' })

export type Error = z.infer<typeof ErrorSchema>

export const ErrorCodeSchema = z
  .enum([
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
  .meta({
    description:
      'The machine-readable codes that can appear in the error object\'s "code" field. The field is a plain string so new codes are not breaking changes; this vocabulary exists so generated clients get typed constants. OpenAPI cannot deprecate individual enum values, so deprecation notes live in x-enum-descriptions.',
  })
  .meta({ ref: 'errorCode' })

export type ErrorCode = z.infer<typeof ErrorCodeSchema>

export const KeyValuePlanSchema = z
  .enum([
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
  .meta({ ref: 'keyValuePlan' })

export type KeyValuePlan = z.infer<typeof KeyValuePlanSchema>

export const MaxmemoryPolicySchema = z
  .enum([
    'noeviction',
    'allkeys_lfu',
    'allkeys_lru',
    'allkeys_random',
    'volatile_lfu',
    'volatile_lru',
    'volatile_random',
    'volatile_ttl',
  ])
  .meta({ description: 'The eviction policy for the Key Value instance' })
  .meta({ ref: 'maxmemoryPolicy' })

export type MaxmemoryPolicy = z.infer<typeof MaxmemoryPolicySchema>

export const PersistenceModeSchema = z
  .enum(['journal_snapshot', 'snapshot', 'off'])
  .meta({
    description:
      "The persistence mode for the Key Value instance. The default for paid instances is journal_snapshot (both journaling and snapshots). Only turn off persistence if you're using this Key Value instance as a cache and are okay with losing data. Free instances do not have persistence.",
  })
  .meta({ ref: 'persistenceMode' })

export type PersistenceMode = z.infer<typeof PersistenceModeSchema>

export const KeyValuePOSTInputSchema = z
  .object({
    name: z.string().meta({ description: 'The name of the Key Value instance' }),
    ownerId: z.string().meta({ description: 'The ID of the owner of the Key Value instance' }),
    plan: KeyValuePlanSchema,
    region: RegionSchema.exactOptional(),
    environmentId: z.string().exactOptional(),
    maxmemoryPolicy: MaxmemoryPolicySchema.exactOptional(),
    persistenceMode: PersistenceModeSchema.exactOptional(),
    ipAllowList: z.array(CidrBlockAndDescriptionSchema).exactOptional(),
  })
  .meta({ description: 'Input type for creating a Key Value instance' })
  .meta({ ref: 'keyValuePOSTInput' })

export type KeyValuePOSTInput = z.infer<typeof KeyValuePOSTInputSchema>

export const KeyValuePATCHInputSchema = z
  .object({
    name: z.string().meta({ description: 'The name of the Key Value instance' }).exactOptional(),
    plan: KeyValuePlanSchema.exactOptional(),
    maxmemoryPolicy: MaxmemoryPolicySchema.exactOptional(),
    persistenceMode: PersistenceModeSchema.exactOptional(),
    ipAllowList: z.array(CidrBlockAndDescriptionSchema).exactOptional(),
  })
  .meta({ description: 'Input type for updating a Key Value instance' })
  .meta({ ref: 'keyValuePATCHInput' })

export type KeyValuePATCHInput = z.infer<typeof KeyValuePATCHInputSchema>

export const DatabaseStatusSchema = z
  .enum([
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
  .meta({ ref: 'databaseStatus' })

export type DatabaseStatus = z.infer<typeof DatabaseStatusSchema>

export const KeyValueOptionsSchema = z
  .object({
    maxmemoryPolicy: z.string().exactOptional(),
    persistenceMode: PersistenceModeSchema.exactOptional(),
  })
  .meta({ description: 'Options for a Key Value instance' })
  .meta({ ref: 'keyValueOptions' })

export type KeyValueOptions = z.infer<typeof KeyValueOptionsSchema>

export const KeyValueSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the Key Value instance' }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The creation time of the Key Value instance' }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The last updated time of the Key Value instance' }),
    status: DatabaseStatusSchema,
    region: RegionSchema,
    plan: KeyValuePlanSchema,
    name: z.string().meta({ description: 'The name of the Key Value instance' }),
    owner: OwnerSchema,
    options: KeyValueOptionsSchema,
    ipAllowList: z
      .array(CidrBlockAndDescriptionSchema)
      .meta({ description: 'The IP allow list for the Key Value instance' }),
    environmentId: z
      .string()
      .meta({ description: 'The ID of the environment the Key Value instance is associated with' })
      .exactOptional(),
    version: z.string().meta({ description: 'The version of Key Value' }),
    dashboardUrl: z
      .string()
      .meta({ description: 'The URL to view the Key Value instance in the Render Dashboard' }),
  })
  .meta({ description: 'A Key Value instance' })
  .meta({ ref: 'keyValue' })

export type KeyValue = z.infer<typeof KeyValueSchema>

export const KeyValueWithCursorSchema = z
  .object({ keyValue: KeyValueSchema, cursor: CursorSchema })
  .meta({ ref: 'keyValueWithCursor' })

export type KeyValueWithCursor = z.infer<typeof KeyValueWithCursorSchema>

export const KeyValueDetailSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the Key Value instance' }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The creation time of the Key Value instance' }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The last updated time of the Key Value instance' }),
    status: DatabaseStatusSchema,
    region: RegionSchema,
    plan: KeyValuePlanSchema,
    name: z.string().meta({ description: 'The name of the Key Value instance' }),
    owner: OwnerSchema,
    options: KeyValueOptionsSchema,
    ipAllowList: z
      .array(CidrBlockAndDescriptionSchema)
      .meta({ description: 'The IP allow list for the Key Value instance' }),
    environmentId: z
      .string()
      .meta({ description: 'The ID of the environment the Key Value instance is associated with' })
      .exactOptional(),
    version: z.string().meta({ description: 'The version of Key Value' }),
    maintenance: z.unknown().exactOptional(),
  })
  .meta({ description: 'A Key Value instance' })
  .meta({ ref: 'keyValueDetail' })

export type KeyValueDetail = z.infer<typeof KeyValueDetailSchema>

export const KeyValueConnectionInfoSchema = z
  .object({
    internalConnectionString: z
      .string()
      .meta({ description: 'The connection string to use from within Render' }),
    externalConnectionString: z
      .string()
      .meta({ description: 'The connection string to use from outside Render' }),
    cliCommand: z
      .string()
      .meta({
        description:
          'The CLI (redis-cli or valkey-cli) command to connect to the Key Value instance',
      }),
  })
  .meta({ description: 'A Key Value instance' })
  .meta({ ref: 'keyValueConnectionInfo' })

export type KeyValueConnectionInfo = z.infer<typeof KeyValueConnectionInfoSchema>

export const RedisPlanSchema = z
  .enum([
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
  .meta({ ref: 'redisPlan' })

export type RedisPlan = z.infer<typeof RedisPlanSchema>

export const RedisPOSTInputSchema = z
  .object({
    name: z.string().meta({ description: 'The name of the Redis instance' }),
    ownerId: z.string().meta({ description: 'The ID of the owner of the Redis instance' }),
    plan: RedisPlanSchema,
    region: RegionSchema.exactOptional(),
    environmentId: z.string().exactOptional(),
    maxmemoryPolicy: MaxmemoryPolicySchema.exactOptional(),
    persistenceMode: PersistenceModeSchema.exactOptional(),
    ipAllowList: z.array(CidrBlockAndDescriptionSchema).exactOptional(),
  })
  .meta({ description: 'Input type for creating a Redis instance' })
  .meta({ ref: 'redisPOSTInput' })

export type RedisPOSTInput = z.infer<typeof RedisPOSTInputSchema>

export const RedisPATCHInputSchema = z
  .object({
    name: z.string().meta({ description: 'The name of the Redis instance' }).exactOptional(),
    plan: RedisPlanSchema.exactOptional(),
    maxmemoryPolicy: MaxmemoryPolicySchema.exactOptional(),
    persistenceMode: PersistenceModeSchema.exactOptional(),
    ipAllowList: z.array(CidrBlockAndDescriptionSchema).exactOptional(),
  })
  .meta({ description: 'Input type for updating a Redis instance' })
  .meta({ ref: 'redisPATCHInput' })

export type RedisPATCHInput = z.infer<typeof RedisPATCHInputSchema>

export const RedisOptionsSchema = z
  .object({
    maxmemoryPolicy: z.string().exactOptional(),
    persistenceMode: PersistenceModeSchema.exactOptional(),
  })
  .meta({ description: 'Options for a Redis instance' })
  .meta({ ref: 'redisOptions' })

export type RedisOptions = z.infer<typeof RedisOptionsSchema>

export const RedisSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the Redis instance' }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The creation time of the Redis instance' }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The last updated time of the Redis instance' }),
    status: DatabaseStatusSchema,
    region: RegionSchema,
    plan: RedisPlanSchema,
    name: z.string().meta({ description: 'The name of the Redis instance' }),
    owner: OwnerSchema,
    options: RedisOptionsSchema,
    ipAllowList: z
      .array(CidrBlockAndDescriptionSchema)
      .meta({ description: 'The IP allow list for the Redis instance' }),
    environmentId: z
      .string()
      .meta({ description: 'The ID of the environment the Redis instance is associated with' })
      .exactOptional(),
    version: z.string().meta({ description: 'The version of Redis' }),
    dashboardUrl: z
      .string()
      .meta({ description: 'The URL to view the Redis instance in the Render Dashboard' }),
  })
  .meta({ description: 'A Redis instance' })
  .meta({ ref: 'redis' })

export type Redis = z.infer<typeof RedisSchema>

export const RedisWithCursorSchema = z
  .object({ redis: RedisSchema, cursor: CursorSchema })
  .meta({ ref: 'redisWithCursor' })

export type RedisWithCursor = z.infer<typeof RedisWithCursorSchema>

export const RedisDetailSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the Redis instance' }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The creation time of the Redis instance' }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The last updated time of the Redis instance' }),
    status: DatabaseStatusSchema,
    region: RegionSchema,
    plan: RedisPlanSchema,
    name: z.string().meta({ description: 'The name of the Redis instance' }),
    owner: OwnerSchema,
    options: RedisOptionsSchema,
    ipAllowList: z
      .array(CidrBlockAndDescriptionSchema)
      .meta({ description: 'The IP allow list for the Redis instance' }),
    environmentId: z
      .string()
      .meta({ description: 'The ID of the environment the Redis instance is associated with' })
      .exactOptional(),
    version: z.string().meta({ description: 'The version of Redis' }),
    maintenance: z
      .object({
        id: Paths1maintenance1MaintenanceRunIDGetParameters0Schema,
        type: z.string(),
        scheduledAt: z.iso.datetime({ offset: true }),
        pendingMaintenanceBy: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'If present, the maintenance run cannot be scheduled for later than this date-time.',
          })
          .exactOptional(),
        state: z.lazy(() => Paths1maintenanceGetParameters2SchemaItems),
      })
      .exactOptional(),
  })
  .meta({ description: 'A Redis instance' })
  .meta({ ref: 'redisDetail' })

export type RedisDetail = z.infer<typeof RedisDetailSchema>

export const RedisConnectionInfoSchema = z
  .object({
    internalConnectionString: z
      .string()
      .meta({ description: 'The connection string to use from within Render' }),
    externalConnectionString: z
      .string()
      .meta({ description: 'The connection string to use from outside Render' }),
    redisCLICommand: z
      .string()
      .meta({ description: 'The Redis CLI command to connect to the Redis instance' }),
  })
  .meta({ description: 'A Redis instance' })
  .meta({ ref: 'redisConnectionInfo' })

export type RedisConnectionInfo = z.infer<typeof RedisConnectionInfoSchema>

export const DeployModeSchema = z
  .enum(['deploy_only', 'build_and_deploy'])
  .default('build_and_deploy')
  .meta({
    description:
      'Controls deployment behavior when triggering a deploy.\n\n- `deploy_only`: Deploy the last successful build without rebuilding (minimizes downtime)\n- `build_and_deploy`: Build new code and deploy it (default behavior when not specified)\n\n**Note:** `deployMode` cannot be combined with `buildId`. `deploy_only` cannot be combined with\n`commitId`, `imageUrl`, or `clearCache`, as those are build related fields.\n',
  })
  .meta({ ref: 'DeployMode' })

export type DeployMode = z.infer<typeof DeployModeSchema>

export const ProjectSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the project' }),
    createdAt: z.iso.datetime({ offset: true }),
    updatedAt: z.iso.datetime({ offset: true }),
    name: z.string().meta({ description: 'The name of the project' }),
    owner: OwnerSchema,
    environmentIds: z
      .array(z.string().meta({ description: 'The ID of the environment' }))
      .meta({ description: 'The environments associated with the project' }),
  })
  .meta({ description: 'A project is a collection of environments' })
  .meta({ ref: 'project' })

export type Project = z.infer<typeof ProjectSchema>

export const ProjectWithCursorSchema = z
  .object({ project: ProjectSchema, cursor: CursorSchema })
  .meta({ ref: 'projectWithCursor' })

export type ProjectWithCursor = z.infer<typeof ProjectWithCursorSchema>

export const ProtectedStatusSchema = z
  .enum(['unprotected', 'protected'])
  .meta({
    description:
      'Indicates whether an environment is `unprotected` or `protected`. Only admin users can perform destructive actions in `protected` environments.',
  })
  .meta({ ref: 'protectedStatus' })

export type ProtectedStatus = z.infer<typeof ProtectedStatusSchema>

export const NetworkIsolationEnabledSchema = z
  .boolean()
  .meta({ description: 'Indicates whether network connections across environments are allowed.' })
  .meta({ ref: 'networkIsolationEnabled' })

export type NetworkIsolationEnabled = z.infer<typeof NetworkIsolationEnabledSchema>

export const ProjectPOSTEnvironmentInputSchema = z
  .object({
    name: z.string(),
    protectedStatus: ProtectedStatusSchema.exactOptional(),
    networkIsolationEnabled: NetworkIsolationEnabledSchema.exactOptional(),
    ipAllowList: z.array(CidrBlockAndDescriptionSchema).exactOptional(),
  })
  .meta({ ref: 'projectPOSTEnvironmentInput' })

export type ProjectPOSTEnvironmentInput = z.infer<typeof ProjectPOSTEnvironmentInputSchema>

export const ProjectPOSTInputSchema = z
  .object({
    name: z.string().meta({ description: 'The name of the project' }),
    ownerId: z.string().meta({ description: 'The ID of the owner that the project belongs to' }),
    environments: z
      .array(ProjectPOSTEnvironmentInputSchema)
      .meta({ description: 'The environments to create when creating the project' }),
  })
  .meta({ ref: 'projectPOSTInput' })

export type ProjectPOSTInput = z.infer<typeof ProjectPOSTInputSchema>

export const ProjectPATCHInputSchema = z
  .object({ name: z.string().exactOptional() })
  .meta({ description: 'Input type for updating a project' })
  .meta({ ref: 'projectPATCHInput' })

export type ProjectPATCHInput = z.infer<typeof ProjectPATCHInputSchema>

export const EnvironmentPOSTInputSchema = z
  .object({
    name: z.string(),
    projectId: z.string(),
    protectedStatus: ProtectedStatusSchema.exactOptional(),
    networkIsolationEnabled: NetworkIsolationEnabledSchema.exactOptional(),
    ipAllowList: z.array(CidrBlockAndDescriptionSchema).exactOptional(),
  })
  .meta({ ref: 'environmentPOSTInput' })

export type EnvironmentPOSTInput = z.infer<typeof EnvironmentPOSTInputSchema>

export const EnvironmentResourcesPOSTInputSchema = z
  .object({
    resourceIds: z.array(
      z
        .string()
        .meta({
          description:
            'The ID of an env group, a service, a Postgres database, or a Redis instance',
        }),
    ),
  })
  .meta({ ref: 'environmentResourcesPOSTInput' })

export type EnvironmentResourcesPOSTInput = z.infer<typeof EnvironmentResourcesPOSTInputSchema>

export const EnvironmentPATCHInputSchema = z
  .object({
    name: z.string().exactOptional(),
    networkIsolationEnabled: NetworkIsolationEnabledSchema.exactOptional(),
    protectedStatus: ProtectedStatusSchema.exactOptional(),
    ipAllowList: z.array(CidrBlockAndDescriptionSchema).exactOptional(),
  })
  .meta({ ref: 'environmentPATCHInput' })

export type EnvironmentPATCHInput = z.infer<typeof EnvironmentPATCHInputSchema>

export const EnvironmentSchema = z
  .object({
    id: z.string(),
    name: z.string(),
    projectId: z.string(),
    databasesIds: z.array(z.string()),
    ipAllowList: z.array(CidrBlockAndDescriptionSchema).exactOptional(),
    redisIds: z.array(z.string()),
    serviceIds: z.array(z.string()),
    envGroupIds: z.array(z.string()),
    protectedStatus: ProtectedStatusSchema,
    networkIsolationEnabled: NetworkIsolationEnabledSchema,
  })
  .meta({ ref: 'environment' })

export type Environment = z.infer<typeof EnvironmentSchema>

export const EnvironmentWithCursorSchema = z
  .object({ environment: EnvironmentSchema, cursor: CursorSchema })
  .meta({ description: 'An environment with a cursor' })
  .meta({ ref: 'environmentWithCursor' })

export type EnvironmentWithCursor = z.infer<typeof EnvironmentWithCursorSchema>

export const EnvGroupPOSTInputSchema = z
  .object({
    name: z.string(),
    ownerId: z.string(),
    envVars: Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
    secretFiles: z
      .array(
        z.lazy(
          () =>
            Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
        ),
      )
      .exactOptional(),
    serviceIds: z
      .array(z.string().meta({ description: 'List of serviceIds to link the envGroup to' }))
      .exactOptional(),
    environmentId: z.string().exactOptional(),
  })
  .meta({ ref: 'envGroupPOSTInput' })

export type EnvGroupPOSTInput = z.infer<typeof EnvGroupPOSTInputSchema>

export const EnvGroupPATCHInputSchema = z
  .object({ name: z.string() })
  .meta({ ref: 'envGroupPATCHInput' })

export type EnvGroupPATCHInput = z.infer<typeof EnvGroupPATCHInputSchema>

export const EnvGroupLinkSchema = z
  .object({ id: z.string(), name: z.string(), type: ServiceTypeShortSchema })
  .meta({ ref: 'envGroupLink' })

export type EnvGroupLink = z.infer<typeof EnvGroupLinkSchema>

export const EnvGroupMetaSchema = z
  .object({
    id: z.string(),
    name: z.string(),
    ownerId: z.string(),
    createdAt: z.iso.datetime({ offset: true }),
    updatedAt: z.iso.datetime({ offset: true }),
    serviceLinks: z
      .array(EnvGroupLinkSchema)
      .meta({ description: 'List of serviceIds linked to the envGroup' }),
    environmentId: z.string().exactOptional(),
  })
  .meta({ ref: 'envGroupMeta' })

export type EnvGroupMeta = z.infer<typeof EnvGroupMetaSchema>

export const SecretFileSchema = z
  .object({ name: z.string(), content: z.string() })
  .meta({ ref: 'secretFile' })

export type SecretFile = z.infer<typeof SecretFileSchema>

export const EnvGroupSchema = z
  .intersection(
    EnvGroupMetaSchema,
    z.object({
      envVars: z
        .array(EnvVarSchema)
        .meta({
          description:
            "Omitted if the caller doesn't have the permission to read the environment group's secret values.",
        })
        .exactOptional(),
      secretFiles: z
        .array(SecretFileSchema)
        .meta({
          description:
            "Omitted if the caller doesn't have the permission to read the environment group's secret values.",
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'envGroup' })

export type EnvGroup = z.infer<typeof EnvGroupSchema>

export const SecretFileWithCursorSchema = z
  .object({ secretFile: SecretFileSchema, cursor: CursorSchema })
  .meta({ ref: 'secretFileWithCursor' })

export type SecretFileWithCursor = z.infer<typeof SecretFileWithCursorSchema>

export const ReadReplicaInputSchema = z
  .object({ name: z.string().meta({ description: 'The display name of the replica instance.' }) })
  .meta({ ref: 'readReplicaInput' })

export type ReadReplicaInput = z.infer<typeof ReadReplicaInputSchema>

export const ReadReplicasInputSchema = z
  .array(ReadReplicaInputSchema)
  .meta({ ref: 'readReplicasInput' })

export type ReadReplicasInput = z.infer<typeof ReadReplicasInputSchema>

export const PostgresVersionSchema = z
  .enum(['11', '12', '13', '14', '15', '16', '17', '18'])
  .meta({ description: 'The PostgreSQL version' })
  .meta({ ref: 'postgresVersion' })

export type PostgresVersion = z.infer<typeof PostgresVersionSchema>

export const PostgresPOSTInputSchema = z
  .object({
    databaseName: z.string().default('randomly generated').exactOptional(),
    databaseUser: z.string().default('randomly generated').exactOptional(),
    datadogAPIKey: z
      .string()
      .meta({
        description: 'The Datadog API key for the Datadog agent to monitor the new database.',
      })
      .exactOptional(),
    datadogSite: z
      .string()
      .meta({
        description: "Datadog region to use for monitoring the new database. Defaults to 'US1'.",
        examples: ['US1'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the database as it will appear in the Render Dashboard' }),
    enableHighAvailability: z.boolean().default(false).exactOptional(),
    environmentId: z.string().exactOptional(),
    ownerId: z.string().meta({ description: 'The ID of the workspace to create the database for' }),
    plan: z.enum([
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
    diskSizeGB: z
      .int()
      .meta({ description: 'The number of gigabytes of disk space to allocate for the database' })
      .exactOptional(),
    enableDiskAutoscaling: z.boolean().default(false).exactOptional(),
    connectionPool: z
      .string()
      .default('none')
      .meta({ description: "What connection pool to use (if any) out of 'pgbouncer' and 'none'" })
      .exactOptional(),
    region: RegionSchema.exactOptional(),
    ipAllowList: z.array(CidrBlockAndDescriptionSchema).exactOptional(),
    readReplicas: ReadReplicasInputSchema.exactOptional(),
    version: PostgresVersionSchema,
  })
  .meta({ description: 'Input for creating a database' })
  .meta({ ref: 'postgresPOSTInput' })

export type PostgresPOSTInput = z.infer<typeof PostgresPOSTInputSchema>

export const PostgresPATCHInputSchema = z
  .object({
    name: z.string().exactOptional(),
    plan: z.unknown().exactOptional(),
    diskSizeGB: z
      .int()
      .meta({ description: 'The number of gigabytes of disk space to allocate for the database' })
      .exactOptional(),
    enableDiskAutoscaling: z.boolean().exactOptional(),
    connectionPool: z
      .string()
      .default('none')
      .meta({ description: "What connection pool to use (if any) out of 'pgbouncer' and 'none'" })
      .exactOptional(),
    enableHighAvailability: z.boolean().exactOptional(),
    datadogAPIKey: z
      .string()
      .meta({
        description:
          'The Datadog API key for the Datadog agent to monitor the database. Pass empty string to remove. Restarts Postgres on change.',
      })
      .exactOptional(),
    datadogSite: z
      .string()
      .meta({
        description: "Datadog region to use for monitoring the new database. Defaults to 'US1'.",
        examples: ['US1'],
      })
      .exactOptional(),
    ipAllowList: z.array(CidrBlockAndDescriptionSchema).exactOptional(),
    readReplicas: ReadReplicasInputSchema.exactOptional(),
  })
  .meta({ ref: 'postgresPATCHInput' })

export type PostgresPATCHInput = z.infer<typeof PostgresPATCHInputSchema>

export const ReadReplicaSchema = z
  .object({
    id: z.string().meta({ description: 'The replica instance identifier.' }),
    name: z.string().meta({ description: 'The display name of the replica instance.' }),
  })
  .meta({ ref: 'readReplica' })

export type ReadReplica = z.infer<typeof ReadReplicaSchema>

export const ReadReplicasSchema = z.array(ReadReplicaSchema).meta({ ref: 'readReplicas' })

export type ReadReplicas = z.infer<typeof ReadReplicasSchema>

export const PostgresConnectionInfoSchema = z
  .object({
    password: z.string(),
    internalConnectionString: z.string(),
    externalConnectionString: z.string(),
    internalConnectionPoolString: z.string().exactOptional(),
    externalConnectionPoolString: z.string().exactOptional(),
    psqlCommand: z.string(),
  })
  .meta({ ref: 'postgresConnectionInfo' })

export type PostgresConnectionInfo = z.infer<typeof PostgresConnectionInfoSchema>

export const DatabaseRoleSchema = z.enum(['primary', 'replica']).meta({ ref: 'databaseRole' })

export type DatabaseRole = z.infer<typeof DatabaseRoleSchema>

export const PostgresSchema = z
  .object({
    id: z.string(),
    ipAllowList: z.array(CidrBlockAndDescriptionSchema),
    createdAt: z.iso.datetime({ offset: true }),
    updatedAt: z.iso.datetime({ offset: true }),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The time at which the database will be expire. Applies to free tier databases only.',
      })
      .exactOptional(),
    databaseName: z.string(),
    databaseUser: z.string(),
    environmentId: z.string().exactOptional(),
    highAvailabilityEnabled: z.boolean(),
    name: z.string(),
    owner: OwnerSchema,
    plan: z.unknown(),
    diskSizeGB: z.int().exactOptional(),
    primaryPostgresID: z.string().exactOptional(),
    region: RegionSchema,
    readReplicas: ReadReplicasSchema,
    role: DatabaseRoleSchema,
    status: DatabaseStatusSchema,
    version: PostgresVersionSchema,
    suspended: z.enum(['suspended', 'not_suspended']),
    suspenders: z.array(SuspenderTypeSchema),
    dashboardUrl: z
      .string()
      .meta({ description: 'The URL to view the Postgres instance in the Render Dashboard' }),
    diskAutoscalingEnabled: z.boolean(),
    connectionPool: z
      .string()
      .meta({ description: "What connection pool to use (if any) out of 'pgbouncer' and 'none'" }),
  })
  .meta({ ref: 'postgres' })

export type Postgres = z.infer<typeof PostgresSchema>

export const PostgresWithCursorSchema = z
  .object({ postgres: PostgresSchema, cursor: CursorSchema })
  .meta({ ref: 'postgresWithCursor' })

export type PostgresWithCursor = z.infer<typeof PostgresWithCursorSchema>

export const PostgresDetailSchema = z
  .object({
    id: z.string(),
    ipAllowList: z.array(CidrBlockAndDescriptionSchema),
    createdAt: z.iso.datetime({ offset: true }),
    updatedAt: z.iso.datetime({ offset: true }),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The time at which the database will be expire. Applies to free tier databases only.',
      })
      .exactOptional(),
    dashboardUrl: z
      .string()
      .meta({ description: 'The URL to view the Postgres instance in the Render Dashboard' }),
    databaseName: z.string(),
    databaseUser: z.string(),
    environmentId: z.string().exactOptional(),
    highAvailabilityEnabled: z.boolean(),
    maintenance: z.unknown().exactOptional(),
    name: z.string(),
    owner: OwnerSchema,
    plan: z.unknown(),
    diskSizeGB: z.int().exactOptional(),
    primaryPostgresID: z.string().exactOptional(),
    region: RegionSchema,
    readReplicas: ReadReplicasSchema,
    role: DatabaseRoleSchema,
    status: DatabaseStatusSchema,
    version: PostgresVersionSchema,
    suspended: z.enum(['suspended', 'not_suspended']),
    suspenders: z.array(SuspenderTypeSchema),
    diskAutoscalingEnabled: z.boolean(),
    connectionPool: z
      .string()
      .meta({ description: "What connection pool to use (if any) out of 'pgbouncer' and 'none'" }),
  })
  .meta({ ref: 'postgresDetail' })

export type PostgresDetail = z.infer<typeof PostgresDetailSchema>

export const CronJobRunSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the run' }),
    status: z.enum(['pending', 'successful', 'unsuccessful', 'canceled']),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-07-15T07:20:05.777035-07:00'] })
      .exactOptional(),
    finishedAt: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-07-15T07:20:05.777035-07:00'] })
      .exactOptional(),
    triggeredBy: z
      .string()
      .meta({ description: 'user who triggered the cron job run' })
      .exactOptional(),
    canceledBy: z
      .string()
      .meta({ description: 'user who canceled the cron job run' })
      .exactOptional(),
  })
  .meta({ description: 'A run of a cron job' })
  .meta({ ref: 'cronJobRun' })

export type CronJobRun = z.infer<typeof CronJobRunSchema>

export const SandboxWithCursorSchema = z
  .object({
    sandbox: z.lazy(() => Paths1sandboxesPostResponses201ContentApplication1jsonSchemaAllOf0),
    cursor: CursorSchema,
  })
  .meta({ description: 'A sandbox with a cursor for fetching the next page of results.' })
  .meta({ ref: 'sandboxWithCursor' })

export type SandboxWithCursor = z.infer<typeof SandboxWithCursorSchema>

export const ExecutionWithCursorSchema = z
  .object({
    execution: Paths1sandboxes1SandboxId1execs1ExecIdGetResponses200ContentApplication1jsonSchema,
    cursor: CursorSchema,
  })
  .meta({ description: 'A sandbox execution with a cursor for fetching the next page of results.' })
  .meta({ ref: 'executionWithCursor' })

export type ExecutionWithCursor = z.infer<typeof ExecutionWithCursorSchema>

export const SandboxSnapshotWithCursorSchema = z
  .object({
    snapshot: Paths1sandboxes1SandboxId1snapshotsPostResponses202ContentApplication1jsonSchema,
    cursor: CursorSchema,
  })
  .meta({ description: 'A sandbox snapshot with a cursor for fetching the next page of results.' })
  .meta({ ref: 'sandboxSnapshotWithCursor' })

export type SandboxSnapshotWithCursor = z.infer<typeof SandboxSnapshotWithCursorSchema>

export const SandboxBuildWithCursorSchema = z
  .object({
    build: Paths1sandboxGroups1SandboxGroupId1buildsPostResponses201ContentApplication1jsonSchema,
    cursor: CursorSchema,
  })
  .meta({ description: 'A sandbox build with a cursor for fetching the next page of results.' })
  .meta({ ref: 'sandboxBuildWithCursor' })

export type SandboxBuildWithCursor = z.infer<typeof SandboxBuildWithCursorSchema>

export const SandboxGroupWithCursorSchema = z
  .object({
    sandboxGroup: Paths1sandboxGroupsPostResponses201ContentApplication1jsonSchema,
    cursor: CursorSchema,
  })
  .meta({ description: 'A sandbox group with a cursor for fetching the next page of results.' })
  .meta({ ref: 'sandboxGroupWithCursor' })

export type SandboxGroupWithCursor = z.infer<typeof SandboxGroupWithCursorSchema>

export const BlueprintWithCursorSchema = z
  .object({
    blueprint: Paths1blueprints1BlueprintIdPatchResponses200ContentApplication1jsonSchema,
    cursor: CursorSchema,
  })
  .meta({ description: 'A Blueprint with a cursor' })
  .meta({ ref: 'blueprintWithCursor' })

export type BlueprintWithCursor = z.infer<typeof BlueprintWithCursorSchema>

export const SyncWithCursorSchema = z
  .object({
    sync: z.object({
      id: z
        .string()
        .regex(/^exe-[0-9a-z]{20}$/)
        .meta({ examples: ['exe-cph1rs3idesc73a2b2mg'] }),
      commit: z.object({ id: z.string() }),
      startedAt: z.iso.datetime({ offset: true }).exactOptional(),
      completedAt: z.iso.datetime({ offset: true }).exactOptional(),
      state: z.enum(['created', 'pending', 'running', 'error', 'success']),
    }),
    cursor: CursorSchema,
  })
  .meta({ description: 'A Blueprint sync with a cursor' })
  .meta({ ref: 'syncWithCursor' })

export type SyncWithCursor = z.infer<typeof SyncWithCursorSchema>

export const ServiceEventWithCursorSchema = z
  .object({
    event: z.object({
      id: Paths1events1EventIdParameters0Schema,
      timestamp: z.iso.datetime({ offset: true }),
      serviceId: z.string(),
      type: EventTypeParamSchemaAnyOf0ParamsSchema,
      details: z.lazy(
        () =>
          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0,
      ),
    }),
    cursor: CursorSchema,
  })
  .meta({ description: 'A service event with a cursor' })
  .meta({ ref: 'serviceEventWithCursor' })

export type ServiceEventWithCursor = z.infer<typeof ServiceEventWithCursorSchema>

export const JobWithCursorSchema = z
  .object({
    job: Paths1services1ServiceId1jobsPostResponses201ContentApplication1jsonSchema,
    cursor: CursorSchema,
  })
  .meta({ ref: 'jobWithCursor' })

export type JobWithCursor = z.infer<typeof JobWithCursorSchema>

export const UserSchema = z
  .object({
    id: z.string().meta({ description: "The authenticated user's ID." }),
    email: z.string(),
    name: z.string(),
  })
  .meta({ ref: 'user' })

export type User = z.infer<typeof UserSchema>

export const WebhookWithCursorSchema = z
  .object({
    webhook: Paths1webhooksPostResponses201ContentApplication1jsonSchema,
    cursor: CursorSchema,
  })
  .meta({ ref: 'webhookWithCursor' })

export type WebhookWithCursor = z.infer<typeof WebhookWithCursorSchema>

export const WebhookEventWithCursorSchema = z
  .object({
    webhookEvent: z.object({
      id: z.string().meta({ description: 'the id of the webhook event' }),
      eventId: z.string().meta({ description: 'the id of the event that triggered the webhook' }),
      eventType: z.lazy(
        () => Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesType,
      ),
      sentAt: z.iso.datetime({ offset: true }),
      statusCode: z.int().exactOptional(),
      responseBody: z.string().exactOptional(),
      error: z
        .string()
        .meta({
          description:
            'error is populated when an error occurs without a response such as a timeout',
        })
        .exactOptional(),
    }),
    cursor: CursorSchema,
  })
  .meta({ ref: 'webhookEventWithCursor' })

export type WebhookEventWithCursor = z.infer<typeof WebhookEventWithCursorSchema>

export const ServiceInstanceSchema = z
  .object({ id: z.string(), createdAt: z.iso.datetime({ offset: true }) })
  .meta({ ref: 'serviceInstance' })

export type ServiceInstance = z.infer<typeof ServiceInstanceSchema>

export const OutboundIpsSchema = z
  .object({
    type: z
      .enum(['shared', 'dedicated'])
      .meta({
        description:
          '`dedicated` if a dedicated IP set applies to the resource, `shared` if its traffic originates from the shared Render IPs for its region.\n',
      }),
    dedicatedIpId: z
      .string()
      .meta({
        description:
          'The dedicated IP set the traffic originates from. Only present when `type` is `dedicated`.',
        examples: ['egs-abc123'],
      })
      .exactOptional(),
    ips: z
      .array(z.string())
      .meta({ description: "The IP addresses the resource's outbound traffic originates from." }),
  })
  .meta({ ref: 'outboundIps' })

export type OutboundIps = z.infer<typeof OutboundIpsSchema>

export const TaskRunWithCursorSchema = z
  .object({
    taskRun: Paths1taskRunsPostResponses202ContentApplication1jsonSchema,
    cursor: CursorSchema,
  })
  .meta({ ref: 'taskRunWithCursor' })

export type TaskRunWithCursor = z.infer<typeof TaskRunWithCursorSchema>

export const FlowWithCursorSchema = z
  .object({
    flow: Paths1flows1FlowIdGetResponses200ContentApplication1jsonSchema,
    cursor: CursorSchema,
  })
  .meta({ ref: 'flowWithCursor' })

export type FlowWithCursor = z.infer<typeof FlowWithCursorSchema>

export const FlowRunWithCursorSchema = z
  .object({
    flowRun: Paths1flowRunsPostResponses202ContentApplication1jsonSchema,
    cursor: CursorSchema,
  })
  .meta({ ref: 'flowRunWithCursor' })

export type FlowRunWithCursor = z.infer<typeof FlowRunWithCursorSchema>

export const CursorParamParamsSchema = resolver(z.string())
export const CustomDomainIdOrNameParamParamsSchema = resolver(z.string())
export const DeployIdParamParamsSchema = resolver(z.string())
export const LimitParamParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(100),
    )
    .default(20)
    .meta({ description: 'Defaults to 20' }),
)
export const AuditLogLimitParamParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(1000),
    )
    .default(20)
    .meta({ description: 'Defaults to 20' }),
)
export const OwnerIdPathParamParamsSchema = resolver(z.string())
export const RegionPathParamParamsSchema = resolver(RegionSchema)
export const UserIdPathParamParamsSchema = resolver(
  z
    .string()
    .regex(/^usr-[0-9a-v]{20}$/)
    .meta({ examples: ['usr-5k6m7n8p9q0r1s2t3u4v'] }),
)
export const OwnerIdParamParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  ),
)
export const WorkflowIdParamParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  ),
)
export const WorkflowVersionIdParamParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  ),
)
export const ResourceIdParamParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
)
export const ServiceIdParamParamsSchema = resolver(z.string())
export const CronJobIdParamParamsSchema = resolver(z.string())
export const ServiceIdsParamParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
)
export const StartTimeParamParamsSchema = resolver(
  z.iso.datetime({ offset: true }).meta({ examples: ['2021-06-17T08:15:30Z'] }),
)
export const EndTimeParamParamsSchema = resolver(
  z.iso.datetime({ offset: true }).meta({ examples: ['2021-06-17T08:30:30Z'] }),
)
export const NameParamParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  ),
)
export const ServiceTypeParamParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(ServiceTypeSchema),
    ),
  ),
)
export const EnvParamParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(ServiceRuntimeSchema),
    ),
  ),
)
export const RuntimeParamParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(ServiceRuntimeSchema),
    ),
  ),
)
export const RegionParamParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(RegionSchema),
    ),
  ),
)
export const SuspendedParamParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.enum(['suspended', 'not_suspended'])),
    ),
  ),
)
export const CreatedBeforeParamParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const CreatedAfterParamParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const UpdatedBeforeParamParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const UpdatedAfterParamParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const ProjectIdParamParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  ),
)
export const EnvironmentIdParamParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  ),
)
export const IncludePreviewsParamParamsSchema = resolver(z.stringbool().default(true))
export const IncludeReplicasParamParamsSchema = resolver(z.stringbool().default(true))
export const EnvGroupIdParamParamsSchema = resolver(z.string())
export const EnvVarKeyParamParamsSchema = resolver(z.string())
export const SecretFileNameParamParamsSchema = resolver(z.string())
export const EventTypeParamParamsSchema = resolver(
  z.union([
    z.enum([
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
)

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const _400BadRequestResponse = {
  description: 'The request could not be understood by the server.',
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
}
export const _400MetricsBadRequestResponse = {
  description:
    "The request could not be understood by the server. The error body's\noptional `code` field identifies specific failures that clients can\nhandle machine-readably.\n\nError codes:\n- `too_many_resources`: the project or environment named by the\n  `project` or `environment` filter contains more resources than a\n  single query supports (maximum 50)\n- `multiple_regions`: the queried resources span more than one region\n",
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
}
export const _400TaskRunMetricsBadRequestResponse = {
  description:
    "The request could not be understood by the server. The error body's\noptional `code` field identifies specific failures that clients can\nhandle machine-readably.\n\nError codes:\n- `multiple_regions`: the queried resources span more than one region\n",
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
}
export const _401UnauthorizedResponse = {
  description: 'Authorization information is missing or invalid.',
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
}
export const _402PaymentRequiredResponse = {
  description: 'You must enter payment information to perform this request.',
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
}
export const _403ForbiddenResponse = {
  description:
    "You do not have permissions for the requested resource. If a scoped API token does not satisfy the endpoint's minimum scope requirements, the response has code insufficient_token_scope and its message lists all minimum required scopes. Broader scopes that include their permissions also satisfy the requirements. Passing this check does not guarantee access to the requested resource or to conditional operations.",
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
}
export const _404NotFoundResponse = {
  description: 'Unable to find the requested resource.',
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
}
export const _406NotAcceptableResponse = {
  description: 'Unable to generate preferred media types as specified by Accept request header.',
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
}
export const _409ConflictResponse = {
  description: 'The current state of the resource conflicts with this request.',
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
}
export const _410GoneResponse = {
  description: 'The requested resource is no longer available.',
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
}
export const _413RequestEntityTooLargeResponse = {
  description: 'The request body exceeded the maximum allowed size.',
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
}
export const _429RateLimitResponse = {
  description:
    'Rate limit has been surpassed.\n\nRate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and `RateLimit-Reset` on successful responses so clients can track their remaining quota.\n',
  headers: {
    'Retry-After': {
      description: 'Seconds to wait before retrying the request.',
      schema: resolver(z.int().meta({ examples: [30] })),
    },
    'RateLimit-Limit': {
      description: 'Maximum number of requests allowed in the current window.',
      schema: resolver(z.int().meta({ examples: [100] })),
    },
    'RateLimit-Remaining': {
      description:
        'Number of requests remaining in the current window. `0` when the request rate limit is exceeded; may be nonzero for capacity limits or temporary conflicts.',
      schema: resolver(z.int().meta({ examples: [0] })),
    },
    'RateLimit-Reset': {
      description: 'Seconds until the current rate limit window resets.',
      schema: resolver(z.int().meta({ examples: [30] })),
    },
  },
  content: {
    'application/json': {
      schema: resolver(ErrorSchema),
      example: { message: 'rate limit exceeded' },
    },
  },
}
export const _500InternalServerErrorResponse = {
  description: 'An unexpected server error has occurred.',
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
}
export const _503ServiceUnavailableResponse = {
  description: 'Server currently unavailable.',
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
}
export const _400SandboxGroupBadRequestResponse = {
  description:
    'The request is invalid.\n\n- `invalid_sandbox_group_id`: The group ID is malformed.\n',
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
}
export const _400SandboxBuildBadRequestResponse = {
  description:
    'The request is invalid.\n\n- `invalid_sandbox_group_id`: The group ID is malformed.\n- The build ID is malformed.\n',
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
}
export const _400SandboxSnapshotBadRequestResponse = {
  description:
    'The request is invalid.\n\n- `invalid_sandbox_group_id`: The group ID is malformed.\n- `invalid_snapshot_id`: The snapshot ID is malformed.\n',
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
}
export const _404SandboxBuildNotFoundResponse = {
  description:
    'The requested resource was not found.\n\n- `build_not_found`: The build does not exist or belongs to another sandbox group.\n',
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
}
export const _409SandboxGroupSuspendedResponse = {
  description:
    'The current state of the resource conflicts with this request.\n\n- `sandbox_group_suspended`: The group is suspended.\n',
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
}
export const _409SandboxConnectConflictResponse = {
  description:
    'The current state of the resource conflicts with this request.\n\n- `sandbox_not_running`: The sandbox is terminated or errored.\n- `sandbox_group_suspended`: The sandbox group is suspended.\n',
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
}
export const _429SandboxCredentialRateLimitOrConflictResponse = {
  description:
    'Rate limit has been surpassed.\n\nRate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and `RateLimit-Reset` on successful responses so clients can track their remaining quota.\n\nTemporary conflicts while applying credential changes can also cause this response.\n',
  headers: {
    'Retry-After': {
      description: 'Seconds to wait before retrying the request.',
      schema: resolver(z.int().meta({ examples: [30] })),
    },
    'RateLimit-Limit': {
      description: 'Maximum number of requests allowed in the current window.',
      schema: resolver(z.int().meta({ examples: [100] })),
    },
    'RateLimit-Remaining': {
      description:
        'Number of requests remaining in the current window. `0` when the request rate limit is exceeded; may be nonzero for capacity limits or temporary conflicts.',
      schema: resolver(z.int().meta({ examples: [0] })),
    },
    'RateLimit-Reset': {
      description: 'Seconds until the current rate limit window resets.',
      schema: resolver(z.int().meta({ examples: [30] })),
    },
  },
  content: {
    'application/json': {
      schema: resolver(ErrorSchema),
      example: { message: 'rate limit exceeded' },
    },
  },
}
export const Logs200ResponseResponse = {
  description: 'A collection of logs with pagination metadata',
  content: {
    'application/json': {
      schema: resolver(
        z
          .object({
            hasMore: z.boolean().meta({ description: 'True if there are more logs to fetch' }),
            nextStartTime: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The start time to use in the next query to fetch the next set of logs',
                examples: ['2021-07-15T07:20:05.777035-07:00'],
              }),
            nextEndTime: z.iso
              .datetime({ offset: true })
              .meta({
                description: 'The end time to use in the next query to fetch the next set of logs',
                examples: ['2021-07-15T07:20:05.777035-07:00'],
              }),
            logs: z.array(Paths1logs1subscribeGetResponses101ContentApplication1jsonSchema),
          })
          .meta({ description: 'A run of a cron job' }),
      ),
    },
  },
}
export const LogsValues200ResponseResponse = {
  description: 'An array of possible values for a log label',
  content: { 'application/json': { schema: resolver(z.array(z.string())) } },
}
