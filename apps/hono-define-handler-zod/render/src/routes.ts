import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CursorSchema = z.string()

export type Cursor = z.infer<typeof CursorSchema>

export const AuditLogActorSchema = z.object({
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

export type AuditLogActor = z.infer<typeof AuditLogActorSchema>

export const AuditLogSchema = z.object({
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

export type AuditLog = z.infer<typeof AuditLogSchema>

export const AuditLogWithCursorSchema = z.object({ cursor: CursorSchema, auditLog: AuditLogSchema })

export type AuditLogWithCursor = z.infer<typeof AuditLogWithCursorSchema>

export const AutoDeploySchema = z
  .enum(['yes', 'no'])
  .default('yes')
  .meta({
    description:
      "Deprecated: use `autoDeployTrigger` instead. You can't set both `autoDeploy` and `autoDeployTrigger` in the same request.\n\n- `yes` is equivalent to `autoDeployTrigger: commit`.\n- `no` is equivalent to `autoDeployTrigger: off`.\n",
    deprecated: true,
  })

export type AutoDeploy = z.infer<typeof AutoDeploySchema>

export const BuildFilterSchema = z.object({
  paths: z.array(z.string()),
  ignoredPaths: z.array(z.string()),
})

export type BuildFilter = z.infer<typeof BuildFilterSchema>

export const NotifySettingSchema = z.enum(['default', 'notify', 'ignore'])

export type NotifySetting = z.infer<typeof NotifySettingSchema>

export const RegistryCredentialSummarySchema = z.object({ id: z.string(), name: z.string() })

export type RegistryCredentialSummary = z.infer<typeof RegistryCredentialSummarySchema>

export const SuspenderTypeSchema = z.enum([
  'admin',
  'billing',
  'user',
  'parent_service',
  'stuck_crashlooping',
  'hipaa_enablement',
  'unknown',
])

export type SuspenderType = z.infer<typeof SuspenderTypeSchema>

export const ServiceTypeSchema = z.enum([
  'static_site',
  'web_service',
  'private_service',
  'background_worker',
  'cron_job',
])

export type ServiceType = z.infer<typeof ServiceTypeSchema>

export const CidrBlockAndDescriptionSchema = z.object({
  cidrBlock: z.string(),
  description: z.string().meta({ description: 'User-provided description of the CIDR block' }),
})

export type CidrBlockAndDescription = z.infer<typeof CidrBlockAndDescriptionSchema>

export const ResourceSchema = z.object({ id: z.string(), name: z.string() })

export type Resource = z.infer<typeof ResourceSchema>

export const PullRequestPreviewsEnabledSchema = z
  .enum(['yes', 'no'])
  .default('no')
  .meta({
    description: 'This field has been deprecated. previews.generation should be used in its place.',
    deprecated: true,
  })

export type PullRequestPreviewsEnabled = z.infer<typeof PullRequestPreviewsEnabledSchema>

export const PreviewsSchema = z.object({
  generation: z
    .enum(['off', 'manual', 'automatic'])
    .default('off')
    .meta({ description: 'Defaults to "off"' })
    .exactOptional(),
})

export type Previews = z.infer<typeof PreviewsSchema>

export const BuildPlanSchema = z.enum(['starter', 'performance']).default('starter')

export type BuildPlan = z.infer<typeof BuildPlanSchema>

export const RenderSubdomainPolicySchema = z
  .enum(['enabled', 'disabled'])
  .meta({ description: 'Controls whether render.com subdomains are available for the service' })

export type RenderSubdomainPolicy = z.infer<typeof RenderSubdomainPolicySchema>

export const StaticSiteDetailsSchema = z.object({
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

export type StaticSiteDetails = z.infer<typeof StaticSiteDetailsSchema>

export const CacheSchema = z.object({
  profile: z.enum(['no-cache', 'origin-controlled', 'origin-controlled-all']).default('no-cache'),
})

export type Cache = z.infer<typeof CacheSchema>

export const ServiceEnvSchema = z
  .enum(['docker', 'elixir', 'go', 'node', 'python', 'ruby', 'rust', 'image'])
  .meta({
    description: 'This field has been deprecated, runtime should be used in its place.',
    deprecated: true,
  })

export type ServiceEnv = z.infer<typeof ServiceEnvSchema>

export const RegistryCredentialRegistrySchema = z
  .enum(['GITHUB', 'GITLAB', 'DOCKER', 'GOOGLE_ARTIFACT', 'AWS_ECR'])
  .meta({ description: 'The registry to use this credential with' })

export type RegistryCredentialRegistry = z.infer<typeof RegistryCredentialRegistrySchema>

export const RegistryCredentialSchema = z.object({
  id: z.string().meta({ description: 'Unique identifier for this credential' }),
  name: z.string().meta({ description: 'Descriptive name for this credential' }),
  registry: RegistryCredentialRegistrySchema,
  username: z.string().meta({ description: 'The username associated with the credential' }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Last updated time for the credential' }),
})

export type RegistryCredential = z.infer<typeof RegistryCredentialSchema>

export const DockerDetailsSchema = z.object({
  dockerCommand: z.string(),
  dockerContext: z.string(),
  dockerfilePath: z.string(),
  preDeployCommand: z.string().exactOptional(),
  registryCredential: RegistryCredentialSchema.exactOptional(),
})

export type DockerDetails = z.infer<typeof DockerDetailsSchema>

export const NativeEnvironmentDetailsSchema = z.object({
  buildCommand: z.string(),
  startCommand: z.string(),
  preDeployCommand: z.string().exactOptional(),
})

export type NativeEnvironmentDetails = z.infer<typeof NativeEnvironmentDetailsSchema>

export const EnvSpecificDetailsSchema = z.xor([DockerDetailsSchema, NativeEnvironmentDetailsSchema])

export type EnvSpecificDetails = z.infer<typeof EnvSpecificDetailsSchema>

export const MaintenanceModeSchema = z.object({
  enabled: z.boolean(),
  uri: z
    .string()
    .meta({
      description:
        'The page to be served when [maintenance mode](https://render.com/docs/maintenance-mode) is enabled. When empty, the default maintenance mode page is served.',
    }),
})

export type MaintenanceMode = z.infer<typeof MaintenanceModeSchema>

export const ServerPortSchema = z.object({
  port: z.int().meta({ examples: [10000] }),
  protocol: z.enum(['TCP', 'UDP']),
})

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

export type Plan = z.infer<typeof PlanSchema>

export const RegionSchema = z
  .enum(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia'])
  .default('oregon')
  .meta({ description: 'Defaults to "oregon"' })

export type Region = z.infer<typeof RegionSchema>

export const ServiceRuntimeSchema = z
  .enum(['docker', 'elixir', 'go', 'node', 'python', 'ruby', 'rust', 'image'])
  .meta({ description: 'Runtime' })

export type ServiceRuntime = z.infer<typeof ServiceRuntimeSchema>

export const SshAddressSchema = z
  .string()
  .meta({
    description:
      'The SSH address for the service. Only present for services that have SSH enabled.',
  })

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

export type MaxShutdownDelaySeconds = z.infer<typeof MaxShutdownDelaySecondsSchema>

export const WebServiceDetailsSchema = z.object({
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

export type WebServiceDetails = z.infer<typeof WebServiceDetailsSchema>

export const PrivateServiceDetailsSchema = z.object({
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

export type PrivateServiceDetails = z.infer<typeof PrivateServiceDetailsSchema>

export const BackgroundWorkerDetailsSchema = z.object({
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

export type BackgroundWorkerDetails = z.infer<typeof BackgroundWorkerDetailsSchema>

export const CronJobDetailsSchema = z.object({
  env: ServiceEnvSchema,
  envSpecificDetails: EnvSpecificDetailsSchema,
  lastSuccessfulRunAt: z.iso.datetime({ offset: true }).exactOptional(),
  plan: PlanSchema,
  region: RegionSchema,
  runtime: ServiceRuntimeSchema,
  schedule: z.string(),
  buildPlan: BuildPlanSchema,
})

export type CronJobDetails = z.infer<typeof CronJobDetailsSchema>

export const ServiceSchema = z.object({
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

export type Service = z.infer<typeof ServiceSchema>

export const DeployStatusSchema = z.enum([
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

export type DeployStatus = z.infer<typeof DeployStatusSchema>

export const DeploySchema = z.object({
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

export type Deploy = z.infer<typeof DeploySchema>

export const DeployWithCursorSchema = z.object({
  deploy: DeploySchema.exactOptional(),
  cursor: CursorSchema.exactOptional(),
})

export type DeployWithCursor = z.infer<typeof DeployWithCursorSchema>

export const DeployListSchema = z.array(DeployWithCursorSchema)

export type DeployList = z.infer<typeof DeployListSchema>

export const WorkflowVersionWithCursorSchema = z.object({
  workflowVersion:
    Paths1workflowversions1WorkflowVersionIdGetResponses200ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type WorkflowVersionWithCursor = z.infer<typeof WorkflowVersionWithCursorSchema>

export const WorkflowWithCursorSchema = z.object({
  workflow: Paths1workflowsPostResponses201ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type WorkflowWithCursor = z.infer<typeof WorkflowWithCursorSchema>

export const TaskWithCursorSchema = z.object({
  task: Paths1tasks1TaskIdGetResponses200ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type TaskWithCursor = z.infer<typeof TaskWithCursorSchema>

export const ServiceAndDeploySchema = z.object({
  service: ServiceSchema.exactOptional(),
  deployId: z.string().exactOptional(),
})

export type ServiceAndDeploy = z.infer<typeof ServiceAndDeploySchema>

export const DedicatedIPStatusSchema = z
  .enum(['UNKNOWN', 'CREATING', 'PENDING', 'RUNNING', 'FAILED', 'DELETING', 'DELETED'])
  .meta({ description: 'Current status of a dedicated IP set.' })

export type DedicatedIPStatus = z.infer<typeof DedicatedIPStatusSchema>

export const DedicatedIPSchema = z.object({
  id: z.string().meta({ description: 'Unique identifier for this dedicated IP set.' }),
  name: z.string().meta({ description: 'Descriptive name for this dedicated IP set.' }),
  description: z.string().meta({ description: 'Free-form description for this dedicated IP set.' }),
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

export type DedicatedIPPATCH = z.infer<typeof DedicatedIPPATCHSchema>

export const ImageSchema = z.object({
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

export type Image = z.infer<typeof ImageSchema>

export const DockerDetailsPATCHSchema = z.object({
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

export type DockerDetailsPATCH = z.infer<typeof DockerDetailsPATCHSchema>

export const NativeEnvironmentDetailsPATCHSchema = z.object({
  buildCommand: z.string().exactOptional(),
  startCommand: z.string().exactOptional(),
})

export type NativeEnvironmentDetailsPATCH = z.infer<typeof NativeEnvironmentDetailsPATCHSchema>

export const EnvSpecificDetailsPATCHSchema = z.xor([
  DockerDetailsPATCHSchema,
  NativeEnvironmentDetailsPATCHSchema,
])

export type EnvSpecificDetailsPATCH = z.infer<typeof EnvSpecificDetailsPATCHSchema>

export const DockerDetailsPOSTSchema = z.object({
  dockerCommand: z.string().exactOptional(),
  dockerContext: z.string().exactOptional(),
  dockerfilePath: z.string().meta({ description: 'Defaults to "./Dockerfile"' }).exactOptional(),
  registryCredentialId: z.string().exactOptional(),
})

export type DockerDetailsPOST = z.infer<typeof DockerDetailsPOSTSchema>

export const NativeEnvironmentDetailsPOSTSchema = z
  .object({ buildCommand: z.string(), startCommand: z.string() })
  .meta({ description: 'Fields for native environment (runtime) services' })

export type NativeEnvironmentDetailsPOST = z.infer<typeof NativeEnvironmentDetailsPOSTSchema>

export const EnvSpecificDetailsPOSTSchema = z.xor([
  DockerDetailsPOSTSchema,
  NativeEnvironmentDetailsPOSTSchema,
])

export type EnvSpecificDetailsPOST = z.infer<typeof EnvSpecificDetailsPOSTSchema>

export const ServiceDiskSchema = z.object({
  name: z.string(),
  mountPath: z.string(),
  sizeGB: z.int().min(1).meta({ description: 'Defaults to 1' }).exactOptional(),
})

export type ServiceDisk = z.infer<typeof ServiceDiskSchema>

export const DiskWithCursorSchema = z.object({
  disk: Paths1disksPostResponses201ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type DiskWithCursor = z.infer<typeof DiskWithCursorSchema>

export const InstanceIdSchema = z
  .string()
  .meta({
    description:
      "When a service with a disk is scaled, the instanceId is used to identify the instance that the disk is attached to. Each instance's disks get their own snapshots, and can be restored separately.",
  })

export type InstanceId = z.infer<typeof InstanceIdSchema>

export const DiskSnapshotSchema = z.object({
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  snapshotKey: z.string().exactOptional(),
  instanceId: InstanceIdSchema.exactOptional(),
})

export type DiskSnapshot = z.infer<typeof DiskSnapshotSchema>

export const SnapshotRestorePOSTSchema = z.object({
  snapshotKey: z.string(),
  instanceId: InstanceIdSchema.exactOptional(),
})

export type SnapshotRestorePOST = z.infer<typeof SnapshotRestorePOSTSchema>

export const ServiceWithCursorSchema = z.object({ service: ServiceSchema, cursor: CursorSchema })

export type ServiceWithCursor = z.infer<typeof ServiceWithCursorSchema>

export const ServiceListSchema = z.array(ServiceWithCursorSchema)

export type ServiceList = z.infer<typeof ServiceListSchema>

export const HeaderInputSchema = z.object({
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

export type HeaderInput = z.infer<typeof HeaderInputSchema>

export const RouteTypeSchema = z.enum(['redirect', 'rewrite'])

export type RouteType = z.infer<typeof RouteTypeSchema>

export const RoutePostSchema = z.object({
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

export type RoutePost = z.infer<typeof RoutePostSchema>

export const StaticSiteDetailsPOSTSchema = z.object({
  buildCommand: z.string().exactOptional(),
  headers: z.array(HeaderInputSchema).exactOptional(),
  publishPath: z.string().meta({ description: 'Defaults to "public"' }).exactOptional(),
  pullRequestPreviewsEnabled: PullRequestPreviewsEnabledSchema.exactOptional(),
  previews: PreviewsSchema.exactOptional(),
  routes: z.array(RoutePostSchema).exactOptional(),
  renderSubdomainPolicy: RenderSubdomainPolicySchema.exactOptional(),
  ipAllowList: z.array(CidrBlockAndDescriptionSchema).exactOptional(),
})

export type StaticSiteDetailsPOST = z.infer<typeof StaticSiteDetailsPOSTSchema>

export const WebServiceDetailsPOSTSchema = z.object({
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

export type PaidPlan = z.infer<typeof PaidPlanSchema>

export const PrivateServiceDetailsPOSTSchema = z.object({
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

export type PrivateServiceDetailsPOST = z.infer<typeof PrivateServiceDetailsPOSTSchema>

export const BackgroundWorkerDetailsPOSTSchema = z.object({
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

export type BackgroundWorkerDetailsPOST = z.infer<typeof BackgroundWorkerDetailsPOSTSchema>

export const CronJobDetailsPOSTSchema = z.object({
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

export type CronJobDetailsPOST = z.infer<typeof CronJobDetailsPOSTSchema>

export const ServicePOSTSchema = z.object({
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
        () => Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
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

export type ServicePOST = z.infer<typeof ServicePOSTSchema>

export const StaticSiteDetailsPATCHSchema = z.object({
  buildCommand: z.string().exactOptional(),
  publishPath: z.string().exactOptional(),
  pullRequestPreviewsEnabled: PullRequestPreviewsEnabledSchema.exactOptional(),
  previews: PreviewsSchema.exactOptional(),
  renderSubdomainPolicy: RenderSubdomainPolicySchema.exactOptional(),
  ipAllowList: z.array(CidrBlockAndDescriptionSchema).exactOptional(),
})

export type StaticSiteDetailsPATCH = z.infer<typeof StaticSiteDetailsPATCHSchema>

export const WebServiceDetailsPATCHSchema = z.object({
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

export type WebServiceDetailsPATCH = z.infer<typeof WebServiceDetailsPATCHSchema>

export const PrivateServiceDetailsPATCHSchema = z.object({
  envSpecificDetails: EnvSpecificDetailsPATCHSchema.exactOptional(),
  plan: PaidPlanSchema.exactOptional(),
  preDeployCommand: z.string().exactOptional(),
  pullRequestPreviewsEnabled: PullRequestPreviewsEnabledSchema.exactOptional(),
  previews: PreviewsSchema.exactOptional(),
  runtime: ServiceRuntimeSchema.exactOptional(),
  maxShutdownDelaySeconds: MaxShutdownDelaySecondsSchema.exactOptional(),
})

export type PrivateServiceDetailsPATCH = z.infer<typeof PrivateServiceDetailsPATCHSchema>

export const BackgroundWorkerDetailsPATCHSchema = z.object({
  envSpecificDetails: EnvSpecificDetailsPATCHSchema.exactOptional(),
  plan: PaidPlanSchema.exactOptional(),
  preDeployCommand: z.string().exactOptional(),
  pullRequestPreviewsEnabled: PullRequestPreviewsEnabledSchema.exactOptional(),
  previews: PreviewsSchema.exactOptional(),
  runtime: ServiceRuntimeSchema.exactOptional(),
  maxShutdownDelaySeconds: MaxShutdownDelaySecondsSchema.exactOptional(),
})

export type BackgroundWorkerDetailsPATCH = z.infer<typeof BackgroundWorkerDetailsPATCHSchema>

export const CronJobDetailsPATCHSchema = z.object({
  envSpecificDetails: EnvSpecificDetailsPATCHSchema.exactOptional(),
  plan: PaidPlanSchema.exactOptional(),
  schedule: z.string().exactOptional(),
  runtime: ServiceRuntimeSchema.exactOptional(),
})

export type CronJobDetailsPATCH = z.infer<typeof CronJobDetailsPATCHSchema>

export const ServicePATCHSchema = z.object({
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

export type ServicePATCH = z.infer<typeof ServicePATCHSchema>

export const EnvVarValueSchema = z.object({ value: z.string() })

export type EnvVarValue = z.infer<typeof EnvVarValueSchema>

export const EnvVarGenerateValueSchema = z.object({ generateValue: z.boolean() })

export type EnvVarGenerateValue = z.infer<typeof EnvVarGenerateValueSchema>

export const AddUpdateEnvVarInputSchema = z.xor([EnvVarValueSchema, EnvVarGenerateValueSchema])

export type AddUpdateEnvVarInput = z.infer<typeof AddUpdateEnvVarInputSchema>

export const PreviewInputSchema = z.object({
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

export type PreviewInput = z.infer<typeof PreviewInputSchema>

export const HeaderSchema = z.object({
  id: z.string(),
  path: z.string(),
  name: z.string(),
  value: z.string(),
})

export type Header = z.infer<typeof HeaderSchema>

export const NotificationOverrideWithCursorSchema = z.object({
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

export type NotificationOverrideWithCursor = z.infer<typeof NotificationOverrideWithCursorSchema>

export const OwnerSchema = z.object({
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

export type Owner = z.infer<typeof OwnerSchema>

export const TeamMemberRoleSchema = z
  .enum(['ADMIN', 'DEVELOPER', 'WORKSPACE_CONTRIBUTOR', 'WORKSPACE_BILLING', 'WORKSPACE_VIEWER'])
  .meta({
    description: "The member's workspace role. Values are always returned in uppercase.",
    examples: ['DEVELOPER'],
  })

export type TeamMemberRole = z.infer<typeof TeamMemberRoleSchema>

export const TeamMemberSchema = z.object({
  userId: z.string(),
  name: z.string(),
  email: z.string(),
  status: z.enum(['active', 'inactive']),
  role: TeamMemberRoleSchema,
  mfaEnabled: z.boolean(),
})

export type TeamMember = z.infer<typeof TeamMemberSchema>

export const TeamMembersSchema = z.array(TeamMemberSchema)

export type TeamMembers = z.infer<typeof TeamMembersSchema>

export const OwnerWithCursorSchema = z.object({
  owner: OwnerSchema.exactOptional(),
  cursor: CursorSchema.exactOptional(),
})

export type OwnerWithCursor = z.infer<typeof OwnerWithCursorSchema>

export const RouteSchema = z.object({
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

export type Route = z.infer<typeof RouteSchema>

export const HeaderWithCursorSchema = z.object({ header: HeaderSchema, cursor: z.string() })

export type HeaderWithCursor = z.infer<typeof HeaderWithCursorSchema>

export const RouteWithCursorSchema = z.object({ route: RouteSchema, cursor: z.string() })

export type RouteWithCursor = z.infer<typeof RouteWithCursorSchema>

export const RoutePatchSchema = z.object({
  priority: z
    .int()
    .meta({
      description:
        'Redirect and Rewrite Rules are applied in priority order starting at 0. Moves this route to the specified priority and adjusts other route priorities accordingly.',
    }),
})

export type RoutePatch = z.infer<typeof RoutePatchSchema>

export const RoutePutSchema = z.object({
  type: RouteTypeSchema,
  source: z.string().meta({ examples: ['/:bar/foo'] }),
  destination: z.string().meta({ examples: ['/foo/:bar'] }),
})

export type RoutePut = z.infer<typeof RoutePutSchema>

export const ServiceTypeShortSchema = z.enum(['static', 'web', 'pserv', 'worker', 'cron'])

export type ServiceTypeShort = z.infer<typeof ServiceTypeShortSchema>

export const EnvVarSchema = z.object({ key: z.string(), value: z.string() })

export type EnvVar = z.infer<typeof EnvVarSchema>

export const EnvVarWithCursorSchema = z.object({ envVar: EnvVarSchema, cursor: CursorSchema })

export type EnvVarWithCursor = z.infer<typeof EnvVarWithCursorSchema>

export const CustomDomainSchema = z.object({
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

export type CustomDomain = z.infer<typeof CustomDomainSchema>

export const CustomDomainWithCursorSchema = z.object({
  customDomain: CustomDomainSchema,
  cursor: CursorSchema,
})

export type CustomDomainWithCursor = z.infer<typeof CustomDomainWithCursorSchema>

export const ErrorSchema = z.object({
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

export type ErrorCode = z.infer<typeof ErrorCodeSchema>

export const KeyValuePlanSchema = z.enum([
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

export type MaxmemoryPolicy = z.infer<typeof MaxmemoryPolicySchema>

export const PersistenceModeSchema = z
  .enum(['journal_snapshot', 'snapshot', 'off'])
  .meta({
    description:
      "The persistence mode for the Key Value instance. The default for paid instances is journal_snapshot (both journaling and snapshots). Only turn off persistence if you're using this Key Value instance as a cache and are okay with losing data. Free instances do not have persistence.",
  })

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

export type KeyValuePATCHInput = z.infer<typeof KeyValuePATCHInputSchema>

export const DatabaseStatusSchema = z.enum([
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

export type DatabaseStatus = z.infer<typeof DatabaseStatusSchema>

export const KeyValueOptionsSchema = z
  .object({
    maxmemoryPolicy: z.string().exactOptional(),
    persistenceMode: PersistenceModeSchema.exactOptional(),
  })
  .meta({ description: 'Options for a Key Value instance' })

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

export type KeyValue = z.infer<typeof KeyValueSchema>

export const KeyValueWithCursorSchema = z.object({ keyValue: KeyValueSchema, cursor: CursorSchema })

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

export type KeyValueConnectionInfo = z.infer<typeof KeyValueConnectionInfoSchema>

export const RedisPlanSchema = z.enum([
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

export type RedisPATCHInput = z.infer<typeof RedisPATCHInputSchema>

export const RedisOptionsSchema = z
  .object({
    maxmemoryPolicy: z.string().exactOptional(),
    persistenceMode: PersistenceModeSchema.exactOptional(),
  })
  .meta({ description: 'Options for a Redis instance' })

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

export type Redis = z.infer<typeof RedisSchema>

export const RedisWithCursorSchema = z.object({ redis: RedisSchema, cursor: CursorSchema })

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

export type RedisConnectionInfo = z.infer<typeof RedisConnectionInfoSchema>

export const DeployModeSchema = z
  .enum(['deploy_only', 'build_and_deploy'])
  .default('build_and_deploy')
  .meta({
    description:
      'Controls deployment behavior when triggering a deploy.\n\n- `deploy_only`: Deploy the last successful build without rebuilding (minimizes downtime)\n- `build_and_deploy`: Build new code and deploy it (default behavior when not specified)\n\n**Note:** `deployMode` cannot be combined with `buildId`. `deploy_only` cannot be combined with\n`commitId`, `imageUrl`, or `clearCache`, as those are build related fields.\n',
  })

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

export type Project = z.infer<typeof ProjectSchema>

export const ProjectWithCursorSchema = z.object({ project: ProjectSchema, cursor: CursorSchema })

export type ProjectWithCursor = z.infer<typeof ProjectWithCursorSchema>

export const ProtectedStatusSchema = z
  .enum(['unprotected', 'protected'])
  .meta({
    description:
      'Indicates whether an environment is `unprotected` or `protected`. Only admin users can perform destructive actions in `protected` environments.',
  })

export type ProtectedStatus = z.infer<typeof ProtectedStatusSchema>

export const NetworkIsolationEnabledSchema = z
  .boolean()
  .meta({ description: 'Indicates whether network connections across environments are allowed.' })

export type NetworkIsolationEnabled = z.infer<typeof NetworkIsolationEnabledSchema>

export const ProjectPOSTEnvironmentInputSchema = z.object({
  name: z.string(),
  protectedStatus: ProtectedStatusSchema.exactOptional(),
  networkIsolationEnabled: NetworkIsolationEnabledSchema.exactOptional(),
  ipAllowList: z.array(CidrBlockAndDescriptionSchema).exactOptional(),
})

export type ProjectPOSTEnvironmentInput = z.infer<typeof ProjectPOSTEnvironmentInputSchema>

export const ProjectPOSTInputSchema = z.object({
  name: z.string().meta({ description: 'The name of the project' }),
  ownerId: z.string().meta({ description: 'The ID of the owner that the project belongs to' }),
  environments: z
    .array(ProjectPOSTEnvironmentInputSchema)
    .meta({ description: 'The environments to create when creating the project' }),
})

export type ProjectPOSTInput = z.infer<typeof ProjectPOSTInputSchema>

export const ProjectPATCHInputSchema = z
  .object({ name: z.string().exactOptional() })
  .meta({ description: 'Input type for updating a project' })

export type ProjectPATCHInput = z.infer<typeof ProjectPATCHInputSchema>

export const EnvironmentPOSTInputSchema = z.object({
  name: z.string(),
  projectId: z.string(),
  protectedStatus: ProtectedStatusSchema.exactOptional(),
  networkIsolationEnabled: NetworkIsolationEnabledSchema.exactOptional(),
  ipAllowList: z.array(CidrBlockAndDescriptionSchema).exactOptional(),
})

export type EnvironmentPOSTInput = z.infer<typeof EnvironmentPOSTInputSchema>

export const EnvironmentResourcesPOSTInputSchema = z.object({
  resourceIds: z.array(
    z
      .string()
      .meta({
        description: 'The ID of an env group, a service, a Postgres database, or a Redis instance',
      }),
  ),
})

export type EnvironmentResourcesPOSTInput = z.infer<typeof EnvironmentResourcesPOSTInputSchema>

export const EnvironmentPATCHInputSchema = z.object({
  name: z.string().exactOptional(),
  networkIsolationEnabled: NetworkIsolationEnabledSchema.exactOptional(),
  protectedStatus: ProtectedStatusSchema.exactOptional(),
  ipAllowList: z.array(CidrBlockAndDescriptionSchema).exactOptional(),
})

export type EnvironmentPATCHInput = z.infer<typeof EnvironmentPATCHInputSchema>

export const EnvironmentSchema = z.object({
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

export type Environment = z.infer<typeof EnvironmentSchema>

export const EnvironmentWithCursorSchema = z
  .object({ environment: EnvironmentSchema, cursor: CursorSchema })
  .meta({ description: 'An environment with a cursor' })

export type EnvironmentWithCursor = z.infer<typeof EnvironmentWithCursorSchema>

export const EnvGroupPOSTInputSchema = z.object({
  name: z.string(),
  ownerId: z.string(),
  envVars: Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
  secretFiles: z
    .array(
      z.lazy(
        () => Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
      ),
    )
    .exactOptional(),
  serviceIds: z
    .array(z.string().meta({ description: 'List of serviceIds to link the envGroup to' }))
    .exactOptional(),
  environmentId: z.string().exactOptional(),
})

export type EnvGroupPOSTInput = z.infer<typeof EnvGroupPOSTInputSchema>

export const EnvGroupPATCHInputSchema = z.object({ name: z.string() })

export type EnvGroupPATCHInput = z.infer<typeof EnvGroupPATCHInputSchema>

export const EnvGroupLinkSchema = z.object({
  id: z.string(),
  name: z.string(),
  type: ServiceTypeShortSchema,
})

export type EnvGroupLink = z.infer<typeof EnvGroupLinkSchema>

export const EnvGroupMetaSchema = z.object({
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

export type EnvGroupMeta = z.infer<typeof EnvGroupMetaSchema>

export const SecretFileSchema = z.object({ name: z.string(), content: z.string() })

export type SecretFile = z.infer<typeof SecretFileSchema>

export const EnvGroupSchema = z.intersection(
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

export type EnvGroup = z.infer<typeof EnvGroupSchema>

export const SecretFileWithCursorSchema = z.object({
  secretFile: SecretFileSchema,
  cursor: CursorSchema,
})

export type SecretFileWithCursor = z.infer<typeof SecretFileWithCursorSchema>

export const ReadReplicaInputSchema = z.object({
  name: z.string().meta({ description: 'The display name of the replica instance.' }),
})

export type ReadReplicaInput = z.infer<typeof ReadReplicaInputSchema>

export const ReadReplicasInputSchema = z.array(ReadReplicaInputSchema)

export type ReadReplicasInput = z.infer<typeof ReadReplicasInputSchema>

export const PostgresVersionSchema = z
  .enum(['11', '12', '13', '14', '15', '16', '17', '18'])
  .meta({ description: 'The PostgreSQL version' })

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

export type PostgresPOSTInput = z.infer<typeof PostgresPOSTInputSchema>

export const PostgresPATCHInputSchema = z.object({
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

export type PostgresPATCHInput = z.infer<typeof PostgresPATCHInputSchema>

export const ReadReplicaSchema = z.object({
  id: z.string().meta({ description: 'The replica instance identifier.' }),
  name: z.string().meta({ description: 'The display name of the replica instance.' }),
})

export type ReadReplica = z.infer<typeof ReadReplicaSchema>

export const ReadReplicasSchema = z.array(ReadReplicaSchema)

export type ReadReplicas = z.infer<typeof ReadReplicasSchema>

export const PostgresConnectionInfoSchema = z.object({
  password: z.string(),
  internalConnectionString: z.string(),
  externalConnectionString: z.string(),
  internalConnectionPoolString: z.string().exactOptional(),
  externalConnectionPoolString: z.string().exactOptional(),
  psqlCommand: z.string(),
})

export type PostgresConnectionInfo = z.infer<typeof PostgresConnectionInfoSchema>

export const DatabaseRoleSchema = z.enum(['primary', 'replica'])

export type DatabaseRole = z.infer<typeof DatabaseRoleSchema>

export const PostgresSchema = z.object({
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

export type Postgres = z.infer<typeof PostgresSchema>

export const PostgresWithCursorSchema = z.object({ postgres: PostgresSchema, cursor: CursorSchema })

export type PostgresWithCursor = z.infer<typeof PostgresWithCursorSchema>

export const PostgresDetailSchema = z.object({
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

export type CronJobRun = z.infer<typeof CronJobRunSchema>

export const SandboxWithCursorSchema = z
  .object({
    sandbox: z.lazy(() => Paths1sandboxesPostResponses201ContentApplication1jsonSchemaAllOf0),
    cursor: CursorSchema,
  })
  .meta({ description: 'A sandbox with a cursor for fetching the next page of results.' })

export type SandboxWithCursor = z.infer<typeof SandboxWithCursorSchema>

export const ExecutionWithCursorSchema = z
  .object({
    execution: Paths1sandboxes1SandboxId1execs1ExecIdGetResponses200ContentApplication1jsonSchema,
    cursor: CursorSchema,
  })
  .meta({ description: 'A sandbox execution with a cursor for fetching the next page of results.' })

export type ExecutionWithCursor = z.infer<typeof ExecutionWithCursorSchema>

export const SandboxSnapshotWithCursorSchema = z
  .object({
    snapshot: Paths1sandboxes1SandboxId1snapshotsPostResponses202ContentApplication1jsonSchema,
    cursor: CursorSchema,
  })
  .meta({ description: 'A sandbox snapshot with a cursor for fetching the next page of results.' })

export type SandboxSnapshotWithCursor = z.infer<typeof SandboxSnapshotWithCursorSchema>

export const SandboxBuildWithCursorSchema = z
  .object({
    build: Paths1sandboxGroups1SandboxGroupId1buildsPostResponses201ContentApplication1jsonSchema,
    cursor: CursorSchema,
  })
  .meta({ description: 'A sandbox build with a cursor for fetching the next page of results.' })

export type SandboxBuildWithCursor = z.infer<typeof SandboxBuildWithCursorSchema>

export const SandboxGroupWithCursorSchema = z
  .object({
    sandboxGroup: Paths1sandboxGroupsPostResponses201ContentApplication1jsonSchema,
    cursor: CursorSchema,
  })
  .meta({ description: 'A sandbox group with a cursor for fetching the next page of results.' })

export type SandboxGroupWithCursor = z.infer<typeof SandboxGroupWithCursorSchema>

export const BlueprintWithCursorSchema = z
  .object({
    blueprint: Paths1blueprints1BlueprintIdPatchResponses200ContentApplication1jsonSchema,
    cursor: CursorSchema,
  })
  .meta({ description: 'A Blueprint with a cursor' })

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

export type ServiceEventWithCursor = z.infer<typeof ServiceEventWithCursorSchema>

export const JobWithCursorSchema = z.object({
  job: Paths1services1ServiceId1jobsPostResponses201ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type JobWithCursor = z.infer<typeof JobWithCursorSchema>

export const UserSchema = z.object({
  id: z.string().meta({ description: "The authenticated user's ID." }),
  email: z.string(),
  name: z.string(),
})

export type User = z.infer<typeof UserSchema>

export const WebhookWithCursorSchema = z.object({
  webhook: Paths1webhooksPostResponses201ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type WebhookWithCursor = z.infer<typeof WebhookWithCursorSchema>

export const WebhookEventWithCursorSchema = z.object({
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
        description: 'error is populated when an error occurs without a response such as a timeout',
      })
      .exactOptional(),
  }),
  cursor: CursorSchema,
})

export type WebhookEventWithCursor = z.infer<typeof WebhookEventWithCursorSchema>

export const ServiceInstanceSchema = z.object({
  id: z.string(),
  createdAt: z.iso.datetime({ offset: true }),
})

export type ServiceInstance = z.infer<typeof ServiceInstanceSchema>

export const OutboundIpsSchema = z.object({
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

export type OutboundIps = z.infer<typeof OutboundIpsSchema>

export const TaskRunWithCursorSchema = z.object({
  taskRun: Paths1taskRunsPostResponses202ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type TaskRunWithCursor = z.infer<typeof TaskRunWithCursorSchema>

export const FlowWithCursorSchema = z.object({
  flow: Paths1flows1FlowIdGetResponses200ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type FlowWithCursor = z.infer<typeof FlowWithCursorSchema>

export const FlowRunWithCursorSchema = z.object({
  flowRun: Paths1flowRunsPostResponses202ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type FlowRunWithCursor = z.infer<typeof FlowRunWithCursorSchema>

export const CursorParamParamsSchema = z.string()
export const CustomDomainIdOrNameParamParamsSchema = z.string()
export const DeployIdParamParamsSchema = z.string()
export const LimitParamParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(100),
  )
  .default(20)
  .meta({ description: 'Defaults to 20' })
export const AuditLogLimitParamParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(1000),
  )
  .default(20)
  .meta({ description: 'Defaults to 20' })
export const OwnerIdPathParamParamsSchema = z.string()
export const RegionPathParamParamsSchema = RegionSchema
export const UserIdPathParamParamsSchema = z
  .string()
  .regex(/^usr-[0-9a-v]{20}$/)
  .meta({ examples: ['usr-5k6m7n8p9q0r1s2t3u4v'] })
export const OwnerIdParamParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
)
export const WorkflowIdParamParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
)
export const WorkflowVersionIdParamParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
)
export const ResourceIdParamParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(z.string()),
)
export const ServiceIdParamParamsSchema = z.string()
export const CronJobIdParamParamsSchema = z.string()
export const ServiceIdsParamParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(z.string()),
)
export const StartTimeParamParamsSchema = z.iso
  .datetime({ offset: true })
  .meta({ examples: ['2021-06-17T08:15:30Z'] })
export const EndTimeParamParamsSchema = z.iso
  .datetime({ offset: true })
  .meta({ examples: ['2021-06-17T08:30:30Z'] })
export const NameParamParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
)
export const ServiceTypeParamParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(ServiceTypeSchema),
  ),
)
export const EnvParamParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(ServiceRuntimeSchema),
  ),
)
export const RuntimeParamParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(ServiceRuntimeSchema),
  ),
)
export const RegionParamParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(RegionSchema),
  ),
)
export const SuspendedParamParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.enum(['suspended', 'not_suspended'])),
  ),
)
export const CreatedBeforeParamParamsSchema = z.iso.datetime({ offset: true })
export const CreatedAfterParamParamsSchema = z.iso.datetime({ offset: true })
export const UpdatedBeforeParamParamsSchema = z.iso.datetime({ offset: true })
export const UpdatedAfterParamParamsSchema = z.iso.datetime({ offset: true })
export const ProjectIdParamParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
)
export const EnvironmentIdParamParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
)
export const IncludePreviewsParamParamsSchema = z.stringbool().default(true)
export const IncludeReplicasParamParamsSchema = z.stringbool().default(true)
export const EnvGroupIdParamParamsSchema = z.string()
export const EnvVarKeyParamParamsSchema = z.string()
export const SecretFileNameParamParamsSchema = z.string()
export const EventTypeParamParamsSchema = z.union([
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
      schema: z.int().meta({ examples: [30] }),
    },
    'RateLimit-Limit': {
      description: 'Maximum number of requests allowed in the current window.',
      schema: z.int().meta({ examples: [100] }),
    },
    'RateLimit-Remaining': {
      description:
        'Number of requests remaining in the current window. `0` when the request rate limit is exceeded; may be nonzero for capacity limits or temporary conflicts.',
      schema: z.int().meta({ examples: [0] }),
    },
    'RateLimit-Reset': {
      description: 'Seconds until the current rate limit window resets.',
      schema: z.int().meta({ examples: [30] }),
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
      schema: z.int().meta({ examples: [30] }),
    },
    'RateLimit-Limit': {
      description: 'Maximum number of requests allowed in the current window.',
      schema: z.int().meta({ examples: [100] }),
    },
    'RateLimit-Remaining': {
      description:
        'Number of requests remaining in the current window. `0` when the request rate limit is exceeded; may be nonzero for capacity limits or temporary conflicts.',
      schema: z.int().meta({ examples: [0] }),
    },
    'RateLimit-Reset': {
      description: 'Seconds until the current rate limit window resets.',
      schema: z.int().meta({ examples: [30] }),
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
      schema: z
        .object({
          hasMore: z.boolean().meta({ description: 'True if there are more logs to fetch' }),
          nextStartTime: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'The start time to use in the next query to fetch the next set of logs',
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
    },
  },
}
export const LogsValues200ResponseResponse = {
  description: 'An array of possible values for a log label',
  content: { 'application/json': { schema: z.array(z.string()) } },
}

export const getBlueprintsHandler = defineHandler({
  query: z.object({
    ownerId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
  }),
  response: z.array(BlueprintWithCursorSchema),
})

export const postBlueprintsValidateHandler = defineHandler({
  form: z.object({
    ownerId: z
      .string()
      .meta({
        description:
          'The ID of the workspace to validate against. Obtain your workspace ID from its Settings page in the Render Dashboard.',
        examples: ['tea-cjnxpkdhshc73d12t9i0'],
      }),
    file: z.file().meta({ description: 'The render.yaml file to validate, as a binary file.' }),
  }),
  response: z.object({
    valid: z
      .boolean()
      .meta({
        description:
          'If `true`, the Blueprint validated successfully. If `false`, at least one validation error occurred.',
      }),
    errors: z
      .array(
        z.object({
          path: z
            .string()
            .meta({
              description: 'The path to the field with the error (e.g., `services[0].plan`)',
            })
            .exactOptional(),
          error: z.string().meta({ description: 'The error message' }),
          line: z
            .int()
            .meta({ description: 'The line number in the YAML file (1-indexed)' })
            .exactOptional(),
          column: z
            .int()
            .meta({ description: 'The column number in the YAML file (1-indexed)' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'A list of validation errors. Only present if `valid` is `false`.' })
      .exactOptional(),
    plan: z
      .object({
        services: z
          .array(z.string())
          .meta({
            description: 'The names of services that would be created as part of the Blueprint.',
          })
          .exactOptional(),
        databases: z
          .array(z.string())
          .meta({
            description:
              'The names of Render Postgres databases that would be created as part of the Blueprint.',
          })
          .exactOptional(),
        keyValue: z
          .array(z.string())
          .meta({
            description:
              'The names of Render Key Value instances that would be created as part of the Blueprint.',
          })
          .exactOptional(),
        envGroups: z
          .array(z.string())
          .meta({
            description:
              'The names of environment groups that would be created as part of the Blueprint.',
          })
          .exactOptional(),
        workflows: z
          .array(z.string())
          .meta({
            description: 'The names of workflows that would be created as part of the Blueprint.',
          })
          .exactOptional(),
        totalActions: z
          .int()
          .meta({
            description:
              'The total number of actions that would be performed by the Blueprint. In addition to created resources, this includes modifications to individual configuration fields.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'A summary of the resources that would be created as part of the Blueprint. Only present if `valid` is `true`.',
      })
      .exactOptional(),
  }),
})

export const getBlueprintsBlueprintIdHandler = defineHandler({
  param: z.object({
    blueprintId: z
      .string()
      .regex(/^exs-[0-9a-z]{20}$/)
      .meta({ examples: ['exs-cph1rs3idesc73a2b2mg'] }),
  }),
  response: z.object({
    id: Paths1blueprints1BlueprintIdParameters0Schema,
    ownerId: z.string().meta({ description: 'ID of the workspace that owns this Blueprint.' }),
    name: z.string(),
    status: z
      .enum(['created', 'paused', 'in_sync', 'syncing', 'error'])
      .meta({ description: 'A Blueprint has status `created` until its first Sync is approved.' }),
    autoSync: z.lazy(
      () =>
        Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesAutoSync,
    ),
    repo: z.string(),
    branch: z.string(),
    path: z.lazy(
      () => Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPath,
    ),
    lastSync: z.iso.datetime({ offset: true }).exactOptional(),
    resources: z.array(
      z.object({
        id: z.string(),
        name: z.string(),
        type: z
          .enum([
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
          ])
          .meta({ description: 'type of the resource (ex. web_service or postgres)' }),
      }),
    ),
  }),
})

export const deleteBlueprintsBlueprintIdHandler = defineHandler({
  param: z.object({
    blueprintId: z
      .string()
      .regex(/^exs-[0-9a-z]{20}$/)
      .meta({ examples: ['exs-cph1rs3idesc73a2b2mg'] }),
  }),
})

export const patchBlueprintsBlueprintIdHandler = defineHandler({
  param: z.object({
    blueprintId: z
      .string()
      .regex(/^exs-[0-9a-z]{20}$/)
      .meta({ examples: ['exs-cph1rs3idesc73a2b2mg'] }),
  }),
  json: z.object({
    name: z.string().exactOptional(),
    autoSync: z
      .boolean()
      .meta({
        description:
          'Configuration value that controls whether or not this blueprint will be re-synced on each git push to the configured branch.\nEven when true, autoSync will not apply when the blueprint has the Created status, which indicates its first sync has not yet been approved.\nOther conditions, such as a locked workspace, can also prevent automatic syncing even when this is true.\n',
      })
      .exactOptional(),
    path: z
      .string()
      .meta({
        description: 'Path to the Blueprint file in the repository',
        examples: ['render.yaml'],
      })
      .exactOptional(),
    branch: z
      .string()
      .min(1)
      .meta({
        description:
          'The Git branch to read the Blueprint file from. Requires Blueprint onboarding early access.\nThe branch must contain a Blueprint file at the configured path.\nUpdating this field does not plan a sync.\n',
      })
      .exactOptional(),
  }),
  response: z.object({
    id: Paths1blueprints1BlueprintIdParameters0Schema,
    ownerId: z.string().meta({ description: 'ID of the workspace that owns this Blueprint.' }),
    name: z.string(),
    status: z.lazy(
      () =>
        Paths1blueprints1BlueprintIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
    ),
    autoSync: z.lazy(
      () =>
        Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesAutoSync,
    ),
    repo: z.string(),
    branch: z.string(),
    path: z.lazy(
      () => Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPath,
    ),
    lastSync: z.iso.datetime({ offset: true }).exactOptional(),
  }),
})

export const getBlueprintsBlueprintIdSyncsHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
  }),
  response: z.array(SyncWithCursorSchema),
})

export const deleteOwnersOwnerIdMembersUserIdHandler = defineHandler({
  param: z.object({
    ownerId: z.string(),
    userId: z
      .string()
      .regex(/^usr-[0-9a-v]{20}$/)
      .meta({ examples: ['usr-5k6m7n8p9q0r1s2t3u4v'] }),
  }),
})

export const patchOwnersOwnerIdMembersUserIdHandler = defineHandler({
  param: z.object({
    ownerId: z.string(),
    userId: z
      .string()
      .regex(/^usr-[0-9a-v]{20}$/)
      .meta({ examples: ['usr-5k6m7n8p9q0r1s2t3u4v'] }),
  }),
  json: z.object({ role: TeamMemberRoleSchema }),
  response: TeamMemberSchema,
})

export const getOwnersHandler = defineHandler({
  query: z.object({
    name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    email: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
  }),
  response: z.array(OwnerWithCursorSchema),
})

export const getOwnersOwnerIdHandler = defineHandler({
  param: z.object({ ownerId: z.string() }),
  response: OwnerSchema,
})

export const getOwnersOwnerIdMembersHandler = defineHandler({
  param: z.object({ ownerId: z.string() }),
  response: TeamMembersSchema,
})

export const getOwnersOwnerIdAuditLogsHandler = defineHandler({
  param: z.object({ ownerId: z.string() }),
  query: z.object({
    startTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2023-01-01T00:00:00Z'] })
      .exactOptional(),
    endTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2023-12-31T23:59:59Z'] })
      .exactOptional(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
  }),
  response: z.array(AuditLogWithCursorSchema),
})

export const getDedicatedIpsHandler = defineHandler({
  query: z.object({ ownerId: z.string(), environmentId: z.string().exactOptional() }),
  response: z.array(DedicatedIPSchema),
})

export const postDedicatedIpsHandler = defineHandler({
  json: DedicatedIPPOSTSchema,
  response: DedicatedIPSchema,
})

export const getDedicatedIpsDedicatedIpIdHandler = defineHandler({
  param: z.object({ dedicatedIpId: z.string() }),
  response: DedicatedIPSchema,
})

export const deleteDedicatedIpsDedicatedIpIdHandler = defineHandler({
  param: z.object({ dedicatedIpId: z.string() }),
})

export const patchDedicatedIpsDedicatedIpIdHandler = defineHandler({
  param: z.object({ dedicatedIpId: z.string() }),
  json: DedicatedIPPATCHSchema,
  response: DedicatedIPSchema,
})

export const getDisksHandler = defineHandler({
  query: z.object({
    ownerId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    diskId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(Paths1disks1DiskIdParameters0Schema),
      )
      .exactOptional(),
    name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
    createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
    updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
    updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
    serviceId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
  }),
  response: z.array(DiskWithCursorSchema),
})

export const postDisksHandler = defineHandler({
  json: z.object({
    name: z.string(),
    sizeGB: z.int(),
    mountPath: z.string(),
    serviceId: z.string(),
  }),
  response: z.object({
    id: Paths1disks1DiskIdParameters0Schema,
    name: z.string(),
    sizeGB: z.int(),
    mountPath: z.string(),
    serviceId: z.string().exactOptional(),
    createdAt: z.iso.datetime({ offset: true }),
    updatedAt: z.iso.datetime({ offset: true }),
  }),
})

export const getDisksDiskIdHandler = defineHandler({
  param: z.object({
    diskId: z
      .string()
      .regex(/^dsk-[0-9a-z]{20}$/)
      .meta({ examples: ['dsk-cph1rs3idesc73a2b2mg'] }),
  }),
  response: Paths1disksPostResponses201ContentApplication1jsonSchema,
})

export const deleteDisksDiskIdHandler = defineHandler({
  param: z.object({
    diskId: z
      .string()
      .regex(/^dsk-[0-9a-z]{20}$/)
      .meta({ examples: ['dsk-cph1rs3idesc73a2b2mg'] }),
  }),
})

export const patchDisksDiskIdHandler = defineHandler({
  param: z.object({
    diskId: z
      .string()
      .regex(/^dsk-[0-9a-z]{20}$/)
      .meta({ examples: ['dsk-cph1rs3idesc73a2b2mg'] }),
  }),
  json: z.object({
    name: z.string().exactOptional(),
    sizeGB: z.int().exactOptional(),
    mountPath: z.string().exactOptional(),
  }),
  response: Paths1disksPostResponses201ContentApplication1jsonSchema,
})

export const getDisksDiskIdSnapshotsHandler = defineHandler({
  param: z.object({ diskId: z.string() }),
  response: z.array(DiskSnapshotSchema),
})

export const postDisksDiskIdSnapshotsRestoreHandler = defineHandler({
  param: z.object({ diskId: z.string() }),
  json: SnapshotRestorePOSTSchema,
  response: Paths1disksPostResponses201ContentApplication1jsonSchema,
})

export const getUsersHandler = defineHandler({ response: UserSchema })

export const getOrganizationsOrgIdAuditLogsHandler = defineHandler({
  param: z.object({ orgId: z.string() }),
  query: z.object({
    startTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2023-01-01T00:00:00Z'] })
      .exactOptional(),
    endTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2023-12-31T23:59:59Z'] })
      .exactOptional(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
  }),
  response: z.array(AuditLogWithCursorSchema),
})

export const getNotificationSettingsOwnersOwnerIdHandler = defineHandler({
  param: z.object({ ownerId: z.string() }),
  response: z.object({
    ownerId: z.string(),
    slackEnabled: z.boolean(),
    emailEnabled: z.boolean(),
    previewNotificationsEnabled: z.boolean(),
    notificationsToSend: z.lazy(
      () =>
        Paths1notificationSettings1owners1OwnerIdPatchRequestBodyContentApplication1jsonSchemaPropertiesNotificationsToSend,
    ),
  }),
})

export const patchNotificationSettingsOwnersOwnerIdHandler = defineHandler({
  param: z.object({ ownerId: z.string() }),
  json: z.object({
    emailEnabled: z.boolean().exactOptional(),
    previewNotificationsEnabled: z.boolean().exactOptional(),
    notificationsToSend: z.enum(['none', 'failure', 'all']).exactOptional(),
  }),
  response: Paths1notificationSettings1owners1OwnerIdGetResponses200ContentApplication1jsonSchema,
})

export const getNotificationSettingsOverridesHandler = defineHandler({
  query: z.object({
    ownerId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    serviceId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
  }),
  response: z.array(NotificationOverrideWithCursorSchema),
})

export const getNotificationSettingsOverridesServicesServiceIdHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  response: z.object({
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
})

export const patchNotificationSettingsOverridesServicesServiceIdHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  json: z.object({
    previewNotificationsEnabled: z.enum(['default', 'false', 'true']).exactOptional(),
    notificationsToSend: z.enum(['default', 'none', 'failure', 'all']).exactOptional(),
  }),
  response:
    Paths1notificationSettings1overrides1services1ServiceIdGetResponses200ContentApplication1jsonSchema,
})

export const getRegistrycredentialsHandler = defineHandler({
  query: z.object({
    name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    username: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(RegistryCredentialRegistrySchema),
      )
      .exactOptional(),
    createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
    createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
    updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
    updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
    ownerId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
  }),
  response: z.array(RegistryCredentialSchema),
})

export const postRegistrycredentialsHandler = defineHandler({
  json: z.object({
    registry: RegistryCredentialRegistrySchema,
    name: z.string(),
    username: z.string(),
    authToken: z.string(),
    ownerId: z.string(),
  }),
  response: RegistryCredentialSchema,
})

export const getRegistrycredentialsRegistryCredentialIdHandler = defineHandler({
  param: z.object({ registryCredentialId: z.string() }),
  response: RegistryCredentialSchema,
})

export const deleteRegistrycredentialsRegistryCredentialIdHandler = defineHandler({
  param: z.object({ registryCredentialId: z.string() }),
})

export const patchRegistrycredentialsRegistryCredentialIdHandler = defineHandler({
  param: z.object({ registryCredentialId: z.string() }),
  json: z.object({
    registry: RegistryCredentialRegistrySchema,
    name: z.string(),
    username: z.string(),
    authToken: z.string(),
  }),
  response: RegistryCredentialSchema,
})

export const getServicesHandler = defineHandler({
  query: z.object({
    name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(ServiceTypeSchema),
      )
      .exactOptional(),
    environmentId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    env: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(ServiceRuntimeSchema),
      )
      .exactOptional(),
    region: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(RegionSchema),
      )
      .exactOptional(),
    suspended: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['suspended', 'not_suspended'])),
      )
      .exactOptional(),
    createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
    createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
    updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
    updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
    ownerId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    includePreviews: z.stringbool().default(true).exactOptional(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
  }),
  response: ServiceListSchema,
})

export const postServicesHandler = defineHandler({
  json: ServicePOSTSchema,
  response: ServiceAndDeploySchema,
})

export const getServicesServiceIdHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  response: ServiceSchema,
})

export const deleteServicesServiceIdHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
})

export const patchServicesServiceIdHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  json: ServicePATCHSchema,
  response: ServiceSchema,
})

export const postServicesServiceIdCachePurgeHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
})

export const getServicesServiceIdDeploysHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  query: z.object({
    status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(DeployStatusSchema),
      )
      .exactOptional(),
    createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
    createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
    updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
    updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
    finishedBefore: z.iso.datetime({ offset: true }).exactOptional(),
    finishedAfter: z.iso.datetime({ offset: true }).exactOptional(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
  }),
  response: DeployListSchema,
})

export const postServicesServiceIdDeploysHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  json: z.object({
    buildId: z
      .string()
      .meta({
        description:
          'The ID of the build to deploy. Cannot be combined with `commitId`, `imageUrl`, or `deployMode`.\n',
      })
      .exactOptional(),
    clearCache: z
      .enum(['clear', 'do_not_clear'])
      .default('do_not_clear')
      .meta({
        description:
          "If `clear`, Render clears the service's build cache before deploying. This can be useful if you're experiencing issues with your build.",
      })
      .exactOptional(),
    commitId: z
      .string()
      .meta({
        description:
          "The SHA of a specific Git commit to deploy for a service. Defaults to the latest commit on the service's connected branch. Cannot be combined with `buildId`, `imageUrl`, or `deployMode: deploy_only`.\n\nNote that deploying a specific commit with this endpoint does not disable autodeploys for the service.\n\nYou can toggle autodeploys for your service with the [Update service](https://api-docs.render.com/reference/update-service) endpoint or in the Render Dashboard.\n\nNot supported for cron jobs.\n",
      })
      .exactOptional(),
    imageUrl: z
      .string()
      .meta({
        description:
          'The URL of the image to deploy for an image-backed service. Cannot be combined with `buildId`, `commitId`, or `deployMode: deploy_only`.\n\nThe host, repository, and image name all must match the currently configured image for the service.\n',
      })
      .exactOptional(),
    deployMode: DeployModeSchema.meta({
      description:
        'Deployment mode controlling build and deploy behavior.\n\nDefaults to `build_and_deploy` when not specified.\n\n**Validation:** `deployMode` cannot be combined with `buildId`. `deploy_only` cannot be combined with `commitId`, `imageUrl`, or `clearCache`.\n',
    }).exactOptional(),
  }),
  response: DeploySchema,
})

export const getServicesServiceIdDeploysDeployIdHandler = defineHandler({
  param: z.object({ serviceId: z.string(), deployId: z.string() }),
  response: DeploySchema,
})

export const postServicesServiceIdDeploysDeployIdCancelHandler = defineHandler({
  param: z.object({ serviceId: z.string(), deployId: z.string() }),
  response: DeploySchema,
})

export const postServicesServiceIdRollbackHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  json: z.object({
    deployId: z.string().meta({ description: 'The ID of the deploy to roll back to' }),
  }),
  response: DeploySchema,
})

export const getServicesServiceIdEnvVarsHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  query: z.object({
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
  }),
  response: z.array(EnvVarWithCursorSchema),
})

export const putServicesServiceIdEnvVarsHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  json: z.array(
    z.xor([
      z.object({ key: z.string(), value: z.string() }),
      z.object({
        key: z.string(),
        generateValue: z
          .boolean()
          .meta({
            description:
              'If true, Render generates a strong random value for this environment variable on creation. Cannot be combined with `value`.',
          }),
      }),
    ]),
  ),
  response: z.array(EnvVarWithCursorSchema),
})

export const getServicesServiceIdEnvVarsEnvVarKeyHandler = defineHandler({
  param: z.object({ serviceId: z.string(), envVarKey: z.string() }),
  response: EnvVarSchema,
})

export const putServicesServiceIdEnvVarsEnvVarKeyHandler = defineHandler({
  param: z.object({ serviceId: z.string(), envVarKey: z.string() }),
  json: AddUpdateEnvVarInputSchema,
  response: EnvVarSchema,
})

export const deleteServicesServiceIdEnvVarsEnvVarKeyHandler = defineHandler({
  param: z.object({ serviceId: z.string(), envVarKey: z.string() }),
})

export const getServicesServiceIdSecretFilesHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  query: z.object({
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
  }),
  response: z.array(SecretFileWithCursorSchema),
})

export const putServicesServiceIdSecretFilesHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  json: z.array(z.object({ name: z.string(), content: z.string() })),
  response: z.array(SecretFileWithCursorSchema),
})

export const getServicesServiceIdSecretFilesEnvVarKeyHandler = defineHandler({
  param: z.object({ serviceId: z.string(), envVarKey: z.string() }),
  response: SecretFileSchema,
})

export const putServicesServiceIdSecretFilesEnvVarKeyHandler = defineHandler({
  param: z.object({ serviceId: z.string(), envVarKey: z.string() }),
  json: z.object({ content: z.string().exactOptional() }),
  response: SecretFileSchema,
})

export const deleteServicesServiceIdSecretFilesEnvVarKeyHandler = defineHandler({
  param: z.object({ serviceId: z.string(), envVarKey: z.string() }),
})

export const getServicesServiceIdEventsHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  query: z.object({
    type: z
      .union([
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
      ])
      .exactOptional(),
    startTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:15:30Z'] })
      .exactOptional(),
    endTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:30:30Z'] })
      .exactOptional(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
  }),
  response: z.array(ServiceEventWithCursorSchema),
})

export const getServicesServiceIdHeadersHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  query: z.object({
    path: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    value: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
  }),
  response: z.array(HeaderWithCursorSchema),
})

export const putServicesServiceIdHeadersHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  json: z.array(HeaderInputSchema),
  response: z.array(HeaderSchema),
})

export const postServicesServiceIdHeadersHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  json: HeaderInputSchema,
  response: z.object({ headers: HeaderSchema.exactOptional() }),
})

export const deleteServicesServiceIdHeadersHeaderIdHandler = defineHandler({
  param: z.object({ serviceId: z.string(), headerId: z.string() }),
})

export const getServicesServiceIdRoutesHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  query: z.object({
    type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['redirect', 'rewrite'])),
      )
      .exactOptional(),
    source: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    destination: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
  }),
  response: z.array(RouteWithCursorSchema),
})

export const putServicesServiceIdRoutesHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  json: z.array(RoutePutSchema),
  response: z.array(RouteSchema),
})

export const postServicesServiceIdRoutesHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  json: RoutePostSchema,
  response: RouteSchema,
})

export const deleteServicesServiceIdRoutesRouteIdHandler = defineHandler({
  param: z.object({ serviceId: z.string(), routeId: z.string() }),
})

export const patchServicesServiceIdRoutesRouteIdHandler = defineHandler({
  param: z.object({ serviceId: z.string(), routeId: z.string() }),
  json: RoutePatchSchema,
  response: z.object({ headers: RouteSchema.exactOptional() }),
})

export const getServicesServiceIdCustomDomainsHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  query: z.object({
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
    name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    domainType: z.enum(['apex', 'subdomain']).exactOptional(),
    verificationStatus: z.enum(['verified', 'unverified']).exactOptional(),
    createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
    createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: z.array(CustomDomainWithCursorSchema),
})

export const postServicesServiceIdCustomDomainsHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  json: z.object({ name: z.string() }),
  response: z.array(CustomDomainSchema),
})

export const getServicesServiceIdCustomDomainsCustomDomainNameOrIDHandler = defineHandler({
  param: z.object({ serviceId: z.string(), customDomainNameOrID: z.string() }),
  response: CustomDomainSchema,
})

export const deleteServicesServiceIdCustomDomainsCustomDomainNameOrIDHandler = defineHandler({
  param: z.object({ serviceId: z.string(), customDomainNameOrID: z.string() }),
})

export const postServicesServiceIdCustomDomainsCustomDomainNameOrIDVerifyHandler = defineHandler({
  param: z.object({ serviceId: z.string(), customDomainNameOrID: z.string() }),
})

export const postServicesServiceIdSuspendHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
})

export const postServicesServiceIdResumeHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
})

export const postServicesServiceIdRestartHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
})

export const postServicesServiceIdScaleHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  json: z.object({ numInstances: z.int().meta({ examples: [3] }) }),
})

export const putServicesServiceIdAutoscalingHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  json: z.object({
    enabled: z.boolean().default(false),
    min: z.int().meta({ description: 'The minimum number of instances for the service' }),
    max: z.int().meta({ description: 'The maximum number of instances for the service' }),
    criteria: z.object({
      cpu: z.object({
        enabled: z.boolean().default(false),
        percentage: z
          .int()
          .meta({
            description:
              'Determines when your service will be scaled. If the average resource utilization is significantly above/below the target, we will increase/decrease the number of instances.\n',
          }),
      }),
      memory: z.lazy(
        () =>
          Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchemaPropertiesCriteriaPropertiesCpu,
      ),
    }),
  }),
  response: Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
})

export const deleteServicesServiceIdAutoscalingHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
})

export const postServicesServiceIdPreviewHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  json: PreviewInputSchema,
  response: ServiceAndDeploySchema,
})

export const getServicesServiceIdJobsHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  query: z.object({
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
    status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['pending', 'running', 'succeeded', 'failed', 'canceled'])),
      )
      .exactOptional(),
    createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
    createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
    startedBefore: z.iso.datetime({ offset: true }).exactOptional(),
    startedAfter: z.iso.datetime({ offset: true }).exactOptional(),
    finishedBefore: z.iso.datetime({ offset: true }).exactOptional(),
    finishedAfter: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: z.array(JobWithCursorSchema),
})

export const postServicesServiceIdJobsHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  json: z.object({ startCommand: z.string(), planId: z.string().exactOptional() }),
  response: z.object({
    id: Paths1services1ServiceId1jobs1JobIdParameters1Schema,
    serviceId: z.string().meta({ examples: ['srv-xxxxx'] }),
    startCommand: z.string().meta({ examples: ["echo 'hello world'"] }),
    planId: z.string().meta({ examples: ['plan-srv-004'] }),
    status: z.lazy(() => Paths1services1ServiceId1jobsGetParameters2SchemaItems).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-07-15T07:20:05.777035-07:00'] }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-07-15T07:20:05.777035-07:00'] })
      .exactOptional(),
    finishedAt: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-07-15T07:20:05.777035-07:00'] })
      .exactOptional(),
  }),
})

export const getServicesServiceIdJobsJobIdHandler = defineHandler({
  param: z.object({
    serviceId: z.string(),
    jobId: z
      .string()
      .regex(/^job-[0-9a-z]{20}$/)
      .meta({ examples: ['job-cph1rs3idesc73a2b2mg'] }),
  }),
  response: Paths1services1ServiceId1jobsPostResponses201ContentApplication1jsonSchema,
})

export const postServicesServiceIdJobsJobIdCancelHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  response: Paths1services1ServiceId1jobsPostResponses201ContentApplication1jsonSchema,
})

export const getServicesServiceIdInstancesHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  response: z.array(ServiceInstanceSchema),
})

export const getServicesServiceIdOutboundIpsHandler = defineHandler({
  param: z.object({ serviceId: z.string() }),
  response: OutboundIpsSchema,
})

export const postCronJobsCronJobIdRunsHandler = defineHandler({
  param: z.object({ cronJobId: z.string() }),
  response: CronJobRunSchema,
})

export const deleteCronJobsCronJobIdRunsHandler = defineHandler({
  param: z.object({ cronJobId: z.string() }),
})

export const getEventsEventIdHandler = defineHandler({
  param: z.object({
    eventId: z
      .string()
      .regex(/^evt-[0-9a-z]{20}$/)
      .meta({ examples: ['evt-cph1rs3idesc73a2b2mg'] }),
  }),
  response: z.object({
    id: Paths1events1EventIdParameters0Schema,
    timestamp: z.iso.datetime({ offset: true }),
    serviceId: z.string(),
    type: z.enum([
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
    details: z.xor([
      z.xor([
        z.object({
          buildId: z
            .string()
            .meta({
              description: 'The build published by the build source that could not be fetched.',
            }),
          message: z.string(),
        }),
        z.object({
          fromBuildSourceId: z
            .string()
            .meta({
              description:
                'The previously linked build source. Absent when the service was newly attached.',
            })
            .exactOptional(),
          toBuildSourceId: z
            .string()
            .meta({
              description: 'The newly linked build source. Absent when the service was detached.',
            })
            .exactOptional(),
        }),
        z.object({
          fromConfig:
            Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema.exactOptional(),
          toConfig: Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
        }),
        z.object({ fromInstances: z.int(), toInstances: z.int() }),
        z.object({
          fromInstances: z.int(),
          toInstances: z.int(),
          currentCPU: z.int().exactOptional(),
          targetCPU: z.int().exactOptional(),
          currentMemory: z.int().exactOptional(),
          targetMemory: z.int().exactOptional(),
        }),
        z.object({ deletedBranch: z.string(), newBranch: z.string() }),
        z.object({
          buildId: z.string(),
          buildStatus: z.enum(['succeeded', 'failed', 'canceled']),
          reason: z.object({
            buildFailed: z
              .lazy(
                () =>
                  Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReasonPropertiesNewBuild,
              )
              .exactOptional(),
            newBuild: z.object({ id: z.string() }).exactOptional(),
            newDeploy: z
              .lazy(
                () =>
                  Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReasonPropertiesNewBuild,
              )
              .exactOptional(),
            failure: z
              .lazy(
                () =>
                  Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesReason,
              )
              .exactOptional(),
          }),
          status: z.int().meta({ deprecated: true }),
        }),
        z.object({
          buildId: z.string(),
          trigger: z.object({
            firstBuild: z
              .boolean()
              .meta({ description: 'Deploy was triggered by service creation' }),
            envUpdated: z
              .boolean()
              .meta({ description: 'Deploy was triggered by an environment update' }),
            manual: z
              .boolean()
              .meta({ description: 'Deploy was triggered manually from the dashboard' }),
            user: z
              .lazy(
                () =>
                  Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
              )
              .exactOptional(),
            updatedProperty: z
              .string()
              .meta({ description: 'Updated property that triggered the deploy' })
              .exactOptional(),
            newCommit: z
              .string()
              .meta({ description: 'Commit that triggered the deploy' })
              .exactOptional(),
            deployedByRender: z.boolean().meta({ description: 'Deploy was triggered by Render' }),
            clearCache: z
              .boolean()
              .meta({ description: 'Whether the cache was cleared for the deploy' }),
            rollback: z
              .boolean()
              .meta({ description: 'Whether the deploy was triggered by a rollback' }),
            rollbackTargetDeployId: z
              .string()
              .meta({ description: 'Deploy ID that was rolled back to' })
              .exactOptional(),
          }),
        }),
        z.object({
          id: z.string().meta({ description: 'the commit id' }),
          url: z.string().meta({ description: 'the commit url' }),
        }),
        z.object({
          cronJobRunId: z.string(),
          status: z.enum(['canceled', 'pending', 'successful', 'unsuccessful']),
          reason: z
            .object({
              evicted: z.boolean(),
              evictionReason: z
                .string()
                .meta({ description: 'Details about why the application was evicted.' })
                .exactOptional(),
              nonZeroExit: z
                .int()
                .meta({
                  description:
                    'If present, the application exited with the specified non-zero status.',
                })
                .exactOptional(),
              earlyExit: z
                .boolean()
                .meta({
                  description:
                    'If true, the application exited early. Services besides cron jobs should not exit unless receiving a `SIGTERM` signal from Render.',
                })
                .exactOptional(),
              oomKilled: z.object({ memoryLimit: z.string() }).exactOptional(),
              timedOutSeconds: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .exactOptional(),
              unhealthy: z.string().exactOptional(),
              timedOutReason: z.string().exactOptional(),
            })
            .exactOptional(),
          user: z
            .object({ id: z.string(), email: z.string() })
            .meta({ description: 'User who triggered the action' })
            .exactOptional(),
        }),
        z.object({ cronJobRunId: z.string() }),
        z.object({
          deployId: z.string(),
          reason: z.lazy(
            () =>
              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReason,
          ),
          deployStatus: z.lazy(
            () =>
              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesBuildStatus,
          ),
          status: z.int().meta({ deprecated: true }),
          buildId: z
            .string()
            .meta({
              description:
                "Set when the deploy shipped a build published by the service's linked build source.",
            })
            .exactOptional(),
        }),
        z.object({
          deployId: z.string(),
          trigger: z.lazy(
            () =>
              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf7PropertiesTrigger,
          ),
          buildId: z
            .string()
            .meta({
              description:
                "Set when the deploy ships a build published by the service's linked build source.",
            })
            .exactOptional(),
        }),
        z.object({ diskId: Paths1disks1DiskIdParameters0Schema, sizeGB: z.int() }),
        z.object({
          diskId: Paths1disks1DiskIdParameters0Schema,
          fromSizeGB: z.int(),
          toSizeGB: z.int(),
        }),
        z.object({ diskId: Paths1disks1DiskIdParameters0Schema }),
        z.object({
          diskId: Paths1disks1DiskIdParameters0Schema,
          instanceId: z
            .string()
            .meta({
              description:
                'The instance whose disk was restored, when the restore named one. A service instance ID, or the service ID for an older single disk.',
            })
            .exactOptional(),
          snapshotCreatedAt: z.iso
            .datetime({ offset: true })
            .meta({ description: 'When the restored snapshot was taken' })
            .exactOptional(),
          triggeredByUser: z.string().nullable(),
        }),
        z.object({
          diskId: Paths1disks1DiskIdParameters0Schema,
          diskName: z.string(),
          mountPath: z.string(),
          usagePercent: z.number(),
          thresholdPercent: z.number(),
        }),
        z.object({
          diskId: Paths1disks1DiskIdParameters0Schema,
          diskName: z.string(),
          mountPath: z.string(),
          usagePercent: z.number(),
          thresholdPercent: z.number(),
        }),
        z.object({ message: z.string(), imageURL: z.string() }),
        z.object({ deployId: z.string() }),
        z.object({ deployId: z.string() }),
        z.object({ fromInstances: z.int(), toInstances: z.int() }),
        z.object({
          jobId: Paths1services1ServiceId1jobs1JobIdParameters1Schema,
          status: z.lazy(() => Paths1services1ServiceId1jobsGetParameters2SchemaItems),
          reason: z
            .lazy(
              () =>
                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesReason,
            )
            .exactOptional(),
        }),
        z.object({ enabled: z.boolean() }),
        z.object({ fromURI: z.string(), toURI: z.string() }),
        z.object({}),
        z.object({
          trigger: z.object({
            user: z
              .lazy(
                () =>
                  Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
              )
              .exactOptional(),
            manual: z.boolean().meta({ description: 'Maintenance was triggered manually' }),
            startedByRender: z
              .boolean()
              .meta({ description: 'Maintenance was triggered by Render' }),
          }),
        }),
        z.object({
          buildId: z.string(),
          trigger: z.lazy(
            () =>
              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf7PropertiesTrigger,
          ),
        }),
        z.object({ from: z.string(), to: z.string() }),
        z.object({
          deployCommandExecutionId: z.string(),
          deployId: z.string(),
          preDeployStatus: z.lazy(
            () =>
              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesBuildStatus,
          ),
          reason: z.lazy(
            () =>
              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReason,
          ),
          status: z.int().meta({ deprecated: true }),
        }),
        z.object({ deployCommandExecutionId: z.string(), deployId: z.string() }),
        z.object({}),
        z.object({
          instanceID: z
            .string()
            .regex(/^srv-[0-9a-z]{20}-[0-9a-z]{5}$/)
            .meta({ examples: ['srv-d0cjkelq67qs70c2pugg-sbpkm'] })
            .exactOptional(),
          reason: z
            .lazy(
              () =>
                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesReason,
            )
            .exactOptional(),
        }),
        z.object({}),
        z.object({ triggeredByUser: z.string().nullable() }),
        z.object({}),
        z.object({}),
        z.object({
          actor: z.string(),
          suspendedByUser: z
            .lazy(
              () =>
                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
            )
            .exactOptional(),
        }),
        z.object({
          actor: z.string(),
          resumedByUser: z
            .lazy(
              () =>
                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
            )
            .exactOptional(),
        }),
        z.object({}),
        z.object({ trigger: z.string() }),
        z.object({
          trigger: z.object({
            manual: z
              .boolean()
              .meta({ description: 'Edge Cache change was triggered manually from the dashboard' }),
            user: z
              .lazy(
                () =>
                  Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
              )
              .exactOptional(),
            system: z.boolean().meta({ description: 'Edge Cache Change was triggered by Render' }),
          }),
        }),
        z.object({
          trigger: z.lazy(
            () =>
              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf42PropertiesTrigger,
          ),
        }),
        z.object({
          trigger: z.lazy(
            () =>
              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf42PropertiesTrigger,
          ),
        }),
        z.object({
          reason: z
            .string()
            .meta({
              description:
                'Why auto-deploy was disabled (manual_deploy, rollback, or setting_change)',
            }),
          fromTrigger: z
            .unknown()
            .meta({
              description: 'The auto-deploy trigger value immediately before it was disabled',
            })
            .exactOptional(),
        }),
        z.object({
          newTrigger: z
            .unknown()
            .meta({ description: 'The auto-deploy trigger value after it was re-enabled' })
            .exactOptional(),
        }),
      ]),
      z.xor([
        z.object({}),
        z.object({}),
        z.object({}),
        z.object({}),
        z.object({ leaderId: z.string().exactOptional() }),
        z.object({
          user: z
            .lazy(
              () =>
                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
            )
            .exactOptional(),
          from: z.string(),
          to: z.string(),
        }),
        z.object({
          user: z
            .lazy(
              () =>
                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
            )
            .exactOptional(),
          enabled: z.boolean(),
        }),
        z.object({
          user: z
            .lazy(
              () =>
                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
            )
            .exactOptional(),
        }),
        z.object({
          user: z
            .lazy(
              () =>
                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
            )
            .exactOptional(),
          fromDiskSize: z.int(),
          toDiskSize: z.int(),
        }),
        z.object({ fromStatus: z.string(), toStatus: z.string() }),
        z.object({ fromReplicas: z.int(), toReplicas: z.int() }),
        z.object({
          user: z
            .lazy(
              () =>
                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
            )
            .exactOptional(),
        }),
        z.object({}),
        z.object({ fromVersion: z.string(), toVersion: z.string() }),
        z.object({
          user: z
            .lazy(
              () =>
                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
            )
            .exactOptional(),
          fromVersion: z.string(),
          toVersion: z.string(),
        }),
        z.object({ fromVersion: z.string(), toVersion: z.string() }),
        z.object({}),
        z.object({}),
        z.object({}),
        z.object({}),
      ]),
      z.xor([z.object({}), z.object({ reason: z.string(), message: z.string() }), z.object({})]),
    ]),
  }),
})

export const getLogsHandler = defineHandler({
  query: z.object({
    ownerId: z.string(),
    startTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:15:30Z'] })
      .exactOptional(),
    endTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:30:30Z'] })
      .exactOptional(),
    direction: z.enum(['forward', 'backward']).default('backward').exactOptional(),
    resource: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    project: z.string().exactOptional(),
    environment: z.string().exactOptional(),
    region: z.string().exactOptional(),
    instance: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    host: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    statusCode: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    method: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    task: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    taskRun: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sandbox: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    build: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    level: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    text: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    path: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
  }),
  response: z
    .object({
      hasMore: z.boolean().meta({ description: 'True if there are more logs to fetch' }),
      nextStartTime: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The start time to use in the next query to fetch the next set of logs',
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
})

export const getLogsSubscribeHandler = defineHandler({
  query: z.object({
    ownerId: z.string(),
    startTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:15:30Z'] })
      .exactOptional(),
    endTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:30:30Z'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
  }),
})

export const getLogsValuesHandler = defineHandler({
  query: z.object({
    ownerId: z.string(),
    label: z.enum(['instance', 'host', 'statusCode', 'method', 'level', 'type']),
    startTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:15:30Z'] })
      .exactOptional(),
    endTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:30:30Z'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
  }),
  response: z.array(z.string()),
})

export const getLogsStreamsOwnerOwnerIdHandler = defineHandler({
  param: z.object({ ownerId: z.string() }),
  response: z
    .object({
      ownerId: z.string().meta({ description: 'The ID of the owner.' }).exactOptional(),
      endpoint: z.string().meta({ description: 'The endpoint to stream logs to.' }).exactOptional(),
      preview: z
        .lazy(
          () =>
            Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesPreview,
        )
        .exactOptional(),
    })
    .meta({ description: 'Owner log stream settings' }),
})

export const putLogsStreamsOwnerOwnerIdHandler = defineHandler({
  param: z.object({ ownerId: z.string() }),
  json: z.object({
    endpoint: z.string().meta({ description: 'The endpoint to stream logs to.' }).exactOptional(),
    token: z
      .string()
      .meta({ description: 'The optional token to authenticate the log stream.' })
      .exactOptional(),
    preview: z.enum(['send', 'drop']).meta({ description: 'Whether to send logs or drop them.' }),
  }),
})

export const deleteLogsStreamsOwnerOwnerIdHandler = defineHandler({
  param: z.object({ ownerId: z.string() }),
})

export const getLogsStreamsResourceHandler = defineHandler({
  query: z.object({
    ownerId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    logStreamId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    resourceId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    setting: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum(['send', 'drop']).meta({ description: 'Whether to send logs or drop them.' }),
        ),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
  }),
  response: z.array(
    Paths1logs1streams1resource1ResourceIdGetResponses200ContentApplication1jsonSchema,
  ),
})

export const getLogsStreamsResourceResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
  response: z
    .object({
      resourceId: z.string().meta({ description: 'The ID of the resource.' }).exactOptional(),
      endpoint: z
        .string()
        .meta({
          description:
            'The endpoint to stream logs to. Must be present if setting is send. Cannot be present if setting is drop.',
        })
        .exactOptional(),
      setting: z.lazy(() => Paths1logs1streams1resourceGetParameters3SchemaItems).exactOptional(),
    })
    .meta({ description: 'Resource log stream overrides' }),
})

export const putLogsStreamsResourceResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
  json: z.object({
    endpoint: z
      .lazy(
        () =>
          Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesEndpoint,
      )
      .exactOptional(),
    token: z
      .lazy(
        () =>
          Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesToken,
      )
      .exactOptional(),
    setting: z.lazy(() => Paths1logs1streams1resourceGetParameters3SchemaItems),
  }),
})

export const deleteLogsStreamsResourceResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
})

export const getMetricsStreamOwnerIdHandler = defineHandler({
  param: z.object({ ownerId: z.string() }),
  response: Paths1metricsStream1OwnerIdPutResponses200ContentApplication1jsonSchema,
})

export const putMetricsStreamOwnerIdHandler = defineHandler({
  param: z.object({ ownerId: z.string() }),
  json: z
    .object({
      provider: z
        .enum([
          'BETTER_STACK',
          'GRAFANA',
          'DATADOG',
          'NEW_RELIC',
          'HONEYCOMB',
          'SIGNOZ',
          'GROUNDCOVER',
          'LOGFIRE',
          'CUSTOM',
        ])
        .meta({ description: 'Provider to send metrics to' })
        .exactOptional(),
      url: z
        .string()
        .meta({ description: 'The endpoint URL to stream metrics to' })
        .exactOptional(),
      token: z
        .string()
        .meta({ description: 'Authentication token for the metrics stream' })
        .exactOptional(),
    })
    .meta({ description: 'Input for creating or updating a metrics stream' }),
  response: z.object({
    ownerId: z.string().meta({ description: 'The ID of the owner' }),
    provider: z.lazy(
      () =>
        Paths1metricsStream1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesProvider,
    ),
    url: z.string().meta({ description: 'The endpoint URL to stream metrics to' }),
  }),
})

export const deleteMetricsStreamOwnerIdHandler = defineHandler({
  param: z.object({ ownerId: z.string() }),
})

export const getMetricsCpuHandler = defineHandler({
  query: z.object({
    startTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:15:30Z'] })
      .exactOptional(),
    endTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:30:30Z'] })
      .exactOptional(),
    resolutionSeconds: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(30),
      )
      .default(60)
      .meta({ examples: [60] })
      .exactOptional(),
    resource: z
      .string()
      .meta({ examples: ['srv-xxxxx,dpg-xxxxx,red-xxxxx'] })
      .exactOptional(),
    service: z
      .string()
      .meta({ examples: ['srv-xxxxx'] })
      .exactOptional(),
    project: z
      .string()
      .meta({ examples: ['prj-xxxxx'] })
      .exactOptional(),
    environment: z
      .string()
      .meta({ examples: ['evm-xxxxx'] })
      .exactOptional(),
    instance: z
      .string()
      .meta({ examples: ['srv-xxxxx-yyyy'] })
      .exactOptional(),
    aggregationMethod: z.enum(['AVG', 'MAX', 'MIN']).exactOptional(),
    region: z
      .string()
      .meta({ examples: ['oregon'] })
      .exactOptional(),
  }),
  response: z
    .array(
      z
        .object({
          labels: z
            .array(
              z
                .object({
                  field: z.string().meta({ examples: ['service'] }),
                  value: z.string().meta({ examples: ['srv-xxxxx'] }),
                })
                .meta({ description: 'A time series datapoint label' }),
            )
            .meta({ description: 'List of labels describing the time series' }),
          values: z
            .array(
              z
                .object({
                  timestamp: z.iso
                    .datetime({ offset: true })
                    .meta({ examples: ['2021-06-17T08:15:30Z'] }),
                  value: z.number().meta({ examples: [1] }),
                })
                .meta({ description: 'A time series datapoint value' }),
            )
            .meta({ description: 'The values of the time series' }),
          unit: z.string().meta({ examples: ['GB'] }),
        })
        .meta({ description: 'A time series data point' }),
    )
    .meta({ description: 'A collection of time series' }),
})

export const getMetricsCpuLimitHandler = defineHandler({
  query: z.object({
    startTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:15:30Z'] })
      .exactOptional(),
    endTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:30:30Z'] })
      .exactOptional(),
  }),
})

export const getMetricsCpuTargetHandler = defineHandler({
  query: z.object({
    startTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:15:30Z'] })
      .exactOptional(),
    endTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:30:30Z'] })
      .exactOptional(),
  }),
})

export const getMetricsMemoryHandler = defineHandler({
  query: z.object({
    startTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:15:30Z'] })
      .exactOptional(),
    endTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:30:30Z'] })
      .exactOptional(),
  }),
})

export const getMetricsMemoryLimitHandler = defineHandler({
  query: z.object({
    startTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:15:30Z'] })
      .exactOptional(),
    endTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:30:30Z'] })
      .exactOptional(),
  }),
})

export const getMetricsMemoryTargetHandler = defineHandler({
  query: z.object({
    startTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:15:30Z'] })
      .exactOptional(),
    endTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:30:30Z'] })
      .exactOptional(),
  }),
})

export const getMetricsHttpRequestsHandler = defineHandler({
  query: z.object({
    startTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:15:30Z'] })
      .exactOptional(),
    endTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:30:30Z'] })
      .exactOptional(),
    aggregateBy: z.enum(['statusCode', 'host']).exactOptional(),
  }),
})

export const getMetricsHttpLatencyHandler = defineHandler({
  query: z.object({
    startTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:15:30Z'] })
      .exactOptional(),
    endTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:30:30Z'] })
      .exactOptional(),
    host: z
      .string()
      .meta({ examples: ['example.com'] })
      .exactOptional(),
    path: z
      .string()
      .meta({ examples: ['/graphql'] })
      .exactOptional(),
    quantile: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .meta({ examples: [0.99] })
      .exactOptional(),
  }),
})

export const getMetricsBandwidthHandler = defineHandler({
  query: z.object({
    startTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:15:30Z'] })
      .exactOptional(),
    endTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:30:30Z'] })
      .exactOptional(),
    resource: z
      .string()
      .meta({ examples: ['srv-xxxxx'] })
      .exactOptional(),
  }),
})

export const getMetricsBandwidthSourcesHandler = defineHandler({
  query: z.object({
    startTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:15:30Z'] })
      .exactOptional(),
    endTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:30:30Z'] })
      .exactOptional(),
  }),
  response: z.object({
    data: z
      .array(
        z.object({
          labels: z
            .object({
              resource: z
                .string()
                .meta({ examples: ['srv-abc123'] })
                .exactOptional(),
              trafficSource: z
                .enum(['total', 'http', 'websocket', 'nat', 'privatelink'])
                .meta({ examples: ['http'] })
                .exactOptional(),
            })
            .exactOptional(),
          values: z
            .array(
              z.object({
                timestamp: z
                  .int()
                  .meta({ examples: [1709856000] })
                  .exactOptional(),
                value: z
                  .number()
                  .meta({ examples: [100] })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const getMetricsDiskUsageHandler = defineHandler({
  query: z.object({
    startTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:15:30Z'] })
      .exactOptional(),
    endTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:30:30Z'] })
      .exactOptional(),
  }),
})

export const getMetricsDiskCapacityHandler = defineHandler({
  query: z.object({
    startTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:15:30Z'] })
      .exactOptional(),
    endTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:30:30Z'] })
      .exactOptional(),
  }),
})

export const getMetricsInstanceCountHandler = defineHandler({
  query: z.object({
    startTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:15:30Z'] })
      .exactOptional(),
    endTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:30:30Z'] })
      .exactOptional(),
  }),
})

export const getMetricsActiveConnectionsHandler = defineHandler({
  query: z.object({
    startTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:15:30Z'] })
      .exactOptional(),
    endTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:30:30Z'] })
      .exactOptional(),
    resource: z
      .string()
      .meta({ examples: ['dpg-xxxxx,red-xxxxx'] })
      .exactOptional(),
  }),
})

export const getMetricsReplicationLagHandler = defineHandler({
  query: z.object({
    startTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:15:30Z'] })
      .exactOptional(),
    endTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:30:30Z'] })
      .exactOptional(),
    resource: z
      .string()
      .meta({ examples: ['dpg-xxxxx'] })
      .exactOptional(),
  }),
})

export const getMetricsFiltersApplicationHandler = defineHandler({
  query: z.object({
    startTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:15:30Z'] })
      .exactOptional(),
    endTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:30:30Z'] })
      .exactOptional(),
  }),
  response: z
    .array(
      z.object({
        filter: z.literal('instance').exactOptional(),
        values: z.array(z.string().meta({ examples: ['srv-xxxxx-yyyy'] })).exactOptional(),
      }),
    )
    .meta({ description: 'A collection of filter values for application metrics' }),
})

export const getMetricsFiltersHttpHandler = defineHandler({
  query: z.object({
    startTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:15:30Z'] })
      .exactOptional(),
    endTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:30:30Z'] })
      .exactOptional(),
    statusCode: z
      .string()
      .meta({ examples: ['200'] })
      .exactOptional(),
  }),
  response: z
    .array(
      z.object({
        filter: z.enum(['host', 'statusCode']).exactOptional(),
        values: z.array(z.string().meta({ examples: ['api.example.com'] })).exactOptional(),
      }),
    )
    .meta({ description: 'A collection of filter values for HTTP metrics' }),
})

export const getMetricsFiltersPathHandler = defineHandler({
  query: z.object({
    startTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:15:30Z'] })
      .exactOptional(),
    endTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:30:30Z'] })
      .exactOptional(),
  }),
  response: z
    .array(z.string().meta({ examples: ['/user/*'] }))
    .meta({ description: 'A collection of suggested paths to filter by' }),
})

export const getMetricsTaskRunsQueuedHandler = defineHandler({
  query: z.object({
    startTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:15:30Z'] })
      .exactOptional(),
    endTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:30:30Z'] })
      .exactOptional(),
    resource: z
      .string()
      .meta({ examples: ['tsk-xxxxx'] })
      .exactOptional(),
  }),
})

export const getMetricsTaskRunsCompletedHandler = defineHandler({
  query: z.object({
    startTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:15:30Z'] })
      .exactOptional(),
    endTime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-06-17T08:30:30Z'] })
      .exactOptional(),
    state: z.enum(['succeeded', 'failed']).exactOptional(),
    aggregateBy: z.literal('state').exactOptional(),
  }),
})

export const getKeyValueHandler = defineHandler({
  query: z.object({
    name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    region: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(RegionSchema),
      )
      .exactOptional(),
    createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
    createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
    updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
    updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
    ownerId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    environmentId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
  }),
  response: z.array(KeyValueWithCursorSchema),
})

export const postKeyValueHandler = defineHandler({
  json: KeyValuePOSTInputSchema,
  response: KeyValueDetailSchema,
})

export const getKeyValueRedisIdHandler = defineHandler({
  param: z.object({ redisId: z.string() }),
  response: KeyValueDetailSchema,
})

export const deleteKeyValueRedisIdHandler = defineHandler({
  param: z.object({ redisId: z.string() }),
})

export const patchKeyValueRedisIdHandler = defineHandler({
  param: z.object({ redisId: z.string() }),
  json: KeyValuePATCHInputSchema,
  response: KeyValueDetailSchema,
})

export const getKeyValueRedisIdConnectionInfoHandler = defineHandler({
  param: z.object({ redisId: z.string() }),
  response: KeyValueConnectionInfoSchema,
})

export const postKeyValueRedisIdSuspendHandler = defineHandler({
  param: z.object({ redisId: z.string() }),
})

export const postKeyValueRedisIdResumeHandler = defineHandler({
  param: z.object({ redisId: z.string() }),
})

export const getRedisHandler = defineHandler({
  query: z.object({
    name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    region: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(RegionSchema),
      )
      .exactOptional(),
    createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
    createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
    updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
    updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
    ownerId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    environmentId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
  }),
  response: z.array(RedisWithCursorSchema),
})

export const postRedisHandler = defineHandler({
  json: RedisPOSTInputSchema,
  response: RedisDetailSchema,
})

export const getRedisRedisIdHandler = defineHandler({
  param: z.object({ redisId: z.string() }),
  response: RedisDetailSchema,
})

export const deleteRedisRedisIdHandler = defineHandler({ param: z.object({ redisId: z.string() }) })

export const patchRedisRedisIdHandler = defineHandler({
  param: z.object({ redisId: z.string() }),
  json: RedisPATCHInputSchema,
  response: RedisDetailSchema,
})

export const getRedisRedisIdConnectionInfoHandler = defineHandler({
  param: z.object({ redisId: z.string() }),
  response: RedisConnectionInfoSchema,
})

export const postRedisRedisIdSuspendHandler = defineHandler({
  param: z.object({ redisId: z.string() }),
})

export const postRedisRedisIdResumeHandler = defineHandler({
  param: z.object({ redisId: z.string() }),
})

export const getPostgresHandler = defineHandler({
  query: z.object({
    name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    region: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(RegionSchema),
      )
      .exactOptional(),
    suspended: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['suspended', 'not_suspended'])),
      )
      .exactOptional(),
    createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
    createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
    updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
    updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
    ownerId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    environmentId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    includeReplicas: z.stringbool().default(true).exactOptional(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
  }),
  response: z.array(PostgresWithCursorSchema),
})

export const postPostgresHandler = defineHandler({
  json: PostgresPOSTInputSchema,
  response: PostgresDetailSchema,
})

export const getPostgresPostgresIdHandler = defineHandler({
  param: z.object({ postgresId: z.string() }),
  response: PostgresDetailSchema,
})

export const deletePostgresPostgresIdHandler = defineHandler({
  param: z.object({ postgresId: z.string() }),
})

export const patchPostgresPostgresIdHandler = defineHandler({
  param: z.object({ postgresId: z.string() }),
  json: PostgresPATCHInputSchema,
  response: PostgresDetailSchema,
})

export const getPostgresPostgresIdConnectionInfoHandler = defineHandler({
  param: z.object({ postgresId: z.string() }),
  response: PostgresConnectionInfoSchema,
})

export const getPostgresPostgresIdRecoveryHandler = defineHandler({
  param: z.object({ postgresId: z.string() }),
  response: z.object({
    recoveryStatus: z
      .enum(['AVAILABLE', 'BACKUP_NOT_READY', 'NOT_AVAILABLE'])
      .meta({ description: 'Availability of point-in-time recovery.' }),
    startsAt: z.iso.datetime({ offset: true }).exactOptional(),
  }),
})

export const postPostgresPostgresIdRecoveryHandler = defineHandler({
  param: z.object({ postgresId: z.string() }),
  json: z.object({
    restoreName: z.string().meta({ description: 'Name of the new database.' }).exactOptional(),
    restoreTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The point in time to restore the database to. See `/recovery-info` for restore availability',
      })
      .exactOptional(),
    datadogApiKey: z
      .string()
      .meta({
        description:
          'Datadog API key to use for monitoring the new database. Defaults to the API key of the original database. Use an empty string to prevent copying of the API key to the new database.',
      })
      .exactOptional(),
    datadogSite: z
      .string()
      .meta({
        description:
          'Datadog region code to use for monitoring the new database. Defaults to the region code of the original database. Use an empty string to prevent copying of the region code to the new database.',
      })
      .exactOptional(),
    plan: z
      .string()
      .meta({
        description:
          'The plan to use for the new database. Defaults to the same plan as the original database. Cannot be a lower tier plan than the original database.',
      })
      .exactOptional(),
    environmentId: z
      .string()
      .meta({
        description:
          'The environment to create the new database in. Defaults to the environment of the original database.',
      })
      .exactOptional(),
  }),
  response: PostgresDetailSchema,
})

export const postPostgresPostgresIdSuspendHandler = defineHandler({
  param: z.object({ postgresId: z.string() }),
})

export const postPostgresPostgresIdResumeHandler = defineHandler({
  param: z.object({ postgresId: z.string() }),
})

export const postPostgresPostgresIdRestartHandler = defineHandler({
  param: z.object({ postgresId: z.string() }),
})

export const postPostgresPostgresIdFailoverHandler = defineHandler({
  param: z.object({ postgresId: z.string() }),
})

export const getPostgresPostgresIdExportHandler = defineHandler({
  param: z.object({ postgresId: z.string() }),
  response: z.array(
    z.object({
      id: z.string(),
      createdAt: z.iso.datetime({ offset: true }),
      url: z.string().meta({ description: 'URL to download the Postgres export' }).exactOptional(),
    }),
  ),
})

export const postPostgresPostgresIdExportHandler = defineHandler({
  param: z.object({ postgresId: z.string() }),
})

export const getPostgresPostgresIdCredentialsHandler = defineHandler({
  param: z.object({ postgresId: z.string() }),
  response: z.array(
    z.object({
      username: z.string().exactOptional(),
      default: z.boolean().exactOptional(),
      createdAt: z.string().exactOptional(),
      openConnections: z.int().exactOptional(),
    }),
  ),
})

export const postPostgresPostgresIdCredentialsHandler = defineHandler({
  param: z.object({ postgresId: z.string() }),
  json: z.object({ username: z.string().meta({ description: 'Name of the new user.' }) }),
})

export const deletePostgresPostgresIdCredentialsUsernameHandler = defineHandler({
  param: z.object({ postgresId: z.string(), username: z.string() }),
})

export const getPostgresPostgresIdQueryProcessesHandler = defineHandler({
  param: z.object({ postgresId: z.string() }),
  response: z.object({
    processes: z.array(
      z
        .object({
          pid: z.int().exactOptional(),
          databaseName: z.string().exactOptional(),
          username: z.string().exactOptional(),
          applicationName: z.string().exactOptional(),
          clientAddr: z.string().exactOptional(),
          backendStart: z.iso.datetime({ offset: true }).exactOptional(),
          queryStart: z.iso.datetime({ offset: true }).exactOptional(),
          state: z.string().exactOptional(),
          waitEvent: z.string().exactOptional(),
          waitEventType: z.string().exactOptional(),
          query: z.string().exactOptional(),
          duration: z
            .number()
            .meta({ description: 'Duration of the query, in seconds.' })
            .exactOptional(),
          isLeader: z
            .boolean()
            .meta({
              description:
                'Whether this process is running against the primary instance of a highly available database.',
            })
            .exactOptional(),
        })
        .meta({ description: 'A single live process from pg_stat_activity.' }),
    ),
  }),
})

export const getPostgresPostgresIdQueryTopQueriesHandler = defineHandler({
  param: z.object({ postgresId: z.string() }),
  response: z.object({
    topQueries: z.array(
      z
        .object({
          queryId: z.string().exactOptional(),
          query: z.string().exactOptional(),
          calls: z.int().exactOptional(),
          totalTimeMs: z.number().exactOptional(),
          minTimeMs: z.number().exactOptional(),
          maxTimeMs: z.number().exactOptional(),
          meanTimeMs: z.number().exactOptional(),
          stddevTimeMs: z.number().exactOptional(),
          rows: z.int().exactOptional(),
          sharedBlocksHit: z.int().exactOptional(),
          sharedBlocksRead: z.int().exactOptional(),
          sharedBlocksDirtied: z.int().exactOptional(),
          sharedBlocksWritten: z.int().exactOptional(),
          localBlocksHit: z.int().exactOptional(),
          localBlocksRead: z.int().exactOptional(),
          localBlocksDirtied: z.int().exactOptional(),
          localBlocksWritten: z.int().exactOptional(),
          tempBlocksRead: z.int().exactOptional(),
          tempBlocksWritten: z.int().exactOptional(),
        })
        .meta({ description: 'A single query from pg_stat_statements.' }),
    ),
  }),
})

export const getPostgresPostgresIdQuerySizesHandler = defineHandler({
  param: z.object({ postgresId: z.string() }),
  response: z.object({
    sizes: z.array(
      z
        .object({
          Database: z.string().exactOptional(),
          Schema: z.string().exactOptional(),
          Table: z.string().exactOptional(),
          Index: z.string().exactOptional(),
          Bytes: z.int().exactOptional(),
        })
        .meta({ description: 'The size of an index, table, or database.' }),
    ),
  }),
})

export const getPostgresPostgresIdQueryTableScansHandler = defineHandler({
  param: z.object({ postgresId: z.string() }),
  response: z.object({
    tableScans: z.array(
      z
        .object({
          Database: z.string().exactOptional(),
          Schema: z.string().exactOptional(),
          Table: z.string().exactOptional(),
          Scans: z.int().exactOptional(),
        })
        .meta({ description: 'The number of sequential scans performed against a table.' }),
    ),
  }),
})

export const getProjectsHandler = defineHandler({
  query: z.object({
    name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
    createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
    updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
    updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
    ownerId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
  }),
  response: z.array(ProjectWithCursorSchema),
})

export const postProjectsHandler = defineHandler({
  json: ProjectPOSTInputSchema,
  response: ProjectSchema,
})

export const getProjectsProjectIdHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  response: ProjectSchema,
})

export const deleteProjectsProjectIdHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
})

export const patchProjectsProjectIdHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: ProjectPATCHInputSchema,
  response: ProjectSchema,
})

export const getEnvironmentsHandler = defineHandler({
  query: z.object({
    name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    projectId: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
    createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
    updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
    updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
    ownerId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    environmentId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
  }),
  response: z.array(EnvironmentWithCursorSchema),
})

export const postEnvironmentsHandler = defineHandler({
  json: EnvironmentPOSTInputSchema,
  response: EnvironmentSchema,
})

export const getEnvironmentsEnvironmentIdHandler = defineHandler({
  param: z.object({ environmentId: z.string() }),
  response: EnvironmentSchema,
})

export const deleteEnvironmentsEnvironmentIdHandler = defineHandler({
  param: z.object({ environmentId: z.string() }),
})

export const patchEnvironmentsEnvironmentIdHandler = defineHandler({
  param: z.object({ environmentId: z.string() }),
  json: EnvironmentPATCHInputSchema,
  response: EnvironmentSchema,
})

export const postEnvironmentsEnvironmentIdResourcesHandler = defineHandler({
  param: z.object({ environmentId: z.string() }),
  json: EnvironmentResourcesPOSTInputSchema,
  response: EnvironmentSchema,
})

export const deleteEnvironmentsEnvironmentIdResourcesHandler = defineHandler({
  param: z.object({ environmentId: z.string() }),
  query: z.object({
    resourceIds: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(
        z
          .string()
          .meta({
            description:
              'The ID of an env group, a service, a Postgres database, or a Redis instance',
          }),
      ),
    ),
  }),
})

export const getEnvGroupsHandler = defineHandler({
  query: z.object({
    name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
    createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
    updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
    updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
    ownerId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    environmentId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
  }),
  response: z.array(EnvGroupMetaSchema),
})

export const postEnvGroupsHandler = defineHandler({
  json: EnvGroupPOSTInputSchema,
  response: EnvGroupSchema,
})

export const getEnvGroupsEnvGroupIdHandler = defineHandler({
  param: z.object({ envGroupId: z.string() }),
  response: EnvGroupSchema,
})

export const deleteEnvGroupsEnvGroupIdHandler = defineHandler({
  param: z.object({ envGroupId: z.string() }),
})

export const patchEnvGroupsEnvGroupIdHandler = defineHandler({
  param: z.object({ envGroupId: z.string() }),
  json: EnvGroupPATCHInputSchema,
  response: EnvGroupSchema,
})

export const postEnvGroupsEnvGroupIdServicesServiceIdHandler = defineHandler({
  param: z.object({ envGroupId: z.string(), serviceId: z.string() }),
  response: EnvGroupSchema,
})

export const deleteEnvGroupsEnvGroupIdServicesServiceIdHandler = defineHandler({
  param: z.object({ envGroupId: z.string(), serviceId: z.string() }),
})

export const getEnvGroupsEnvGroupIdEnvVarsEnvVarKeyHandler = defineHandler({
  param: z.object({ envGroupId: z.string(), envVarKey: z.string() }),
  response: EnvVarSchema,
})

export const putEnvGroupsEnvGroupIdEnvVarsEnvVarKeyHandler = defineHandler({
  param: z.object({ envGroupId: z.string(), envVarKey: z.string() }),
  json: AddUpdateEnvVarInputSchema,
  response: EnvGroupSchema,
})

export const deleteEnvGroupsEnvGroupIdEnvVarsEnvVarKeyHandler = defineHandler({
  param: z.object({ envGroupId: z.string(), envVarKey: z.string() }),
})

export const getEnvGroupsEnvGroupIdSecretFilesEnvVarKeyHandler = defineHandler({
  param: z.object({ envGroupId: z.string(), envVarKey: z.string() }),
  response: SecretFileSchema,
})

export const putEnvGroupsEnvGroupIdSecretFilesEnvVarKeyHandler = defineHandler({
  param: z.object({ envGroupId: z.string(), envVarKey: z.string() }),
  json: z.object({ content: z.string().exactOptional() }),
  response: EnvGroupSchema,
})

export const deleteEnvGroupsEnvGroupIdSecretFilesEnvVarKeyHandler = defineHandler({
  param: z.object({ envGroupId: z.string(), envVarKey: z.string() }),
})

export const getMaintenanceHandler = defineHandler({
  query: z.object({
    resourceId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .meta({
              description:
                'The Id of a resource that can undergo maintenance (Id of a service, a Postgres instance, or a Redis instance)',
            }),
        ),
      )
      .exactOptional(),
    ownerId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    state: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'scheduled',
            'in_progress',
            'user_fix_required',
            'cancelled',
            'succeeded',
            'failed',
          ]),
        ),
      )
      .exactOptional(),
  }),
  response: z.array(Paths1maintenance1MaintenanceRunIDGetResponses200ContentApplication1jsonSchema),
})

export const getMaintenanceMaintenanceRunIDHandler = defineHandler({
  param: z.object({
    maintenanceRunID: z
      .string()
      .regex(/^mrn-[0-9a-z]{20}$/)
      .meta({ examples: ['mrn-cph1rs3idesc73a2b2mg'] }),
  }),
  response: z.object({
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
    resourceId: z.lazy(() => Paths1maintenanceGetParameters0SchemaItems),
  }),
})

export const patchMaintenanceMaintenanceRunIDHandler = defineHandler({
  json: z.object({
    scheduledAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date-time at which the maintenance is scheduled to start. This must be before the pendingMaintenanceBy date-time.',
      })
      .exactOptional(),
  }),
})

export const postMaintenanceMaintenanceRunIDTriggerHandler = defineHandler({})

export const getBuildSourcesHandler = defineHandler({
  query: z.object({
    name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    ownerId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    projectId: z.string().exactOptional(),
    includePreviews: z.stringbool().default(true).exactOptional(),
    createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
    createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
    updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
    updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
  }),
  response: z.array(
    z.object({
      buildSource: Paths1buildSourcesPostResponses201ContentApplication1jsonSchema,
      cursor: z.string(),
    }),
  ),
})

export const postBuildSourcesHandler = defineHandler({
  json: z.object({
    ownerId: z.string(),
    name: z.string(),
    projectId: z.string().exactOptional(),
    git: z
      .object({
        branch: z.string().exactOptional(),
        buildCommand: z.string().exactOptional(),
        buildFilter: z
          .lazy(
            () =>
              Paths1buildSources1BuildSourceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesGitPropertiesBuildFilter,
          )
          .exactOptional(),
        dockerContext: z
          .string()
          .meta({
            description:
              'Directory passed to `docker build` as the build context, relative to the repository root. Only valid for the `docker` runtime. Defaults to ".".\n',
          })
          .exactOptional(),
        dockerfilePath: z.string().exactOptional(),
        runtime: z
          .enum(['docker', 'elixir', 'go', 'node', 'python', 'ruby', 'rust'])
          .meta({
            description:
              'Build runtime for the build source. Static sites are not supported for build sources.\n',
          }),
        registryCredentialId: z.string().exactOptional(),
        region: z
          .enum(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia'])
          .default('oregon')
          .meta({ description: 'Defaults to "oregon"' })
          .exactOptional(),
        repoUrl: z.string().exactOptional(),
        rootDir: z.string().exactOptional(),
      })
      .exactOptional(),
    image: z
      .object({
        ownerId: z.string(),
        registryCredentialId: z.string().exactOptional(),
        imageUrl: z.string(),
      })
      .exactOptional(),
    serviceIds: z.array(z.string()).exactOptional(),
    envVars:
      Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema.exactOptional(),
    secretFiles: z
      .array(
        z.lazy(
          () =>
            Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
        ),
      )
      .meta({
        description: "Secret files for the build source's build. Only valid for `git` sources.\n",
      })
      .exactOptional(),
    envGroupIds: z
      .array(z.string())
      .meta({
        description:
          'IDs of env groups to link to the build source. Only valid for `git` sources; env groups must belong to the same workspace and must not be scoped to an environment.\n',
      })
      .exactOptional(),
  }),
  response: z.object({
    id: Paths1buildSources1BuildSourceIdParameters0Schema,
    name: z.string(),
    ownerId: z.string().meta({ description: 'ID of the workspace this build source belongs to.' }),
    projectId: z
      .string()
      .meta({ description: 'ID of the project this build source is scoped to, if any.' })
      .exactOptional(),
    git: z
      .lazy(() => Paths1buildSourcesPostRequestBodyContentApplication1jsonSchemaPropertiesGit)
      .meta({
        description:
          'Present when the build source is currently build-based. Mutually exclusive with `image`.\n',
      })
      .exactOptional(),
    image: z
      .lazy(() => Paths1buildSourcesPostRequestBodyContentApplication1jsonSchemaPropertiesImage)
      .meta({
        description:
          'Present when the build source is currently image-based. Mutually exclusive with `git`.\n',
      })
      .exactOptional(),
    createdAt: z.iso.datetime({ offset: true }),
    updatedAt: z.iso.datetime({ offset: true }),
    serviceLinks: z
      .array(z.object({ id: z.string(), name: z.string() }))
      .meta({ description: 'Services currently linked to this build source.' }),
  }),
})

export const getBuildSourcesBuildSourceIdHandler = defineHandler({
  param: z.object({ buildSourceId: z.string() }),
  response: Paths1buildSourcesPostResponses201ContentApplication1jsonSchema,
})

export const deleteBuildSourcesBuildSourceIdHandler = defineHandler({
  param: z.object({ buildSourceId: z.string() }),
})

export const patchBuildSourcesBuildSourceIdHandler = defineHandler({
  param: z.object({ buildSourceId: z.string() }),
  json: z.object({
    name: z.string().exactOptional(),
    git: z
      .object({
        branch: z.string().exactOptional(),
        buildCommand: z.string().exactOptional(),
        buildFilter: z
          .object({ paths: z.array(z.string()), ignoredPaths: z.array(z.string()) })
          .meta({
            description:
              'Glob patterns matched against files changed by a commit. When set, a commit only triggers a build when at least one changed file matches `paths` and none match `ignoredPaths`. Useful for monorepos where a single repo backs many services.\n',
          })
          .exactOptional(),
        dockerContext: z
          .string()
          .meta({
            description:
              'Directory passed to `docker build` as the build context, relative to the repository root. Only valid for the `docker` runtime.\n',
          })
          .exactOptional(),
        dockerfilePath: z.string().exactOptional(),
        runtime: z
          .enum(['docker', 'elixir', 'go', 'node', 'python', 'ruby', 'rust'])
          .meta({
            description:
              'Build runtime for the build source. Static sites are not supported for build sources.\n',
          })
          .exactOptional(),
        registryCredentialId: z
          .string()
          .meta({
            description:
              'Optional reference to the registry credential for this build. Omit the field to leave the stored credential unchanged; send an empty string to clear it.\n',
          })
          .exactOptional(),
        region: z
          .enum(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia'])
          .meta({
            description:
              'Region for the build. Honored only when this PATCH performs an image→build transition; rejected on a pure build patch (the cluster is pinned for an existing build), and must match the prior build region when switching back to build after time as an external image. Defaults to "oregon" for first-time builds.\n',
          })
          .exactOptional(),
        repoUrl: z.string().exactOptional(),
        rootDir: z.string().exactOptional(),
      })
      .exactOptional(),
    image: z
      .object({
        imageUrl: z.string().exactOptional(),
        registryCredentialId: z
          .string()
          .meta({
            description:
              'Optional reference to the registry credential passed to the image repository to retrieve this image. Omit the field to leave the stored credential unchanged; send an empty string to clear it.\n',
          })
          .exactOptional(),
      })
      .meta({
        description:
          "Patch shape for a build source's image identity. Unset fields are left unchanged on the underlying image reference. ownerId is intentionally omitted — a build source's owner is fixed at creation, and changing the image's owner would amount to a different identity.\n",
      })
      .exactOptional(),
  }),
  response: Paths1buildSourcesPostResponses201ContentApplication1jsonSchema,
})

export const getBuildSourcesBuildSourceIdBuildsHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
  }),
  response: z.array(
    z.object({
      build:
        Paths1buildSources1BuildSourceId1builds1BuildIdGetResponses200ContentApplication1jsonSchema,
      cursor: z.string(),
    }),
  ),
})

export const postBuildSourcesBuildSourceIdBuildsHandler = defineHandler({
  json: z.object({
    clearCache: z
      .enum(['clear', 'do_not_clear'])
      .default('do_not_clear')
      .meta({
        description:
          "If `clear`, Render clears the build source's build cache before building. This can be useful if you're experiencing issues with your build.",
      })
      .exactOptional(),
    deploy: z
      .object({
        serviceScope: z
          .enum(['autodeploy_only', 'none', 'custom'])
          .meta({
            description:
              'Which linked services the build deploys to:\n\n- `autodeploy_only`: every linked service with autodeploy on, including services set to deploy after CI checks pass. Services with autodeploy off do not get a deploy.\n- `none`: no services. The build runs and deploys nothing.\n- `custom`: the linked services in `serviceIds`, regardless of their autodeploy setting.\n',
          }),
        serviceIds: z
          .array(z.string())
          .meta({
            description:
              'IDs of the linked services to deploy to. Required when `serviceScope` is `custom`, and not allowed with the other scopes. You must be authorized to trigger a deploy for each service that you include in this list.\n',
          })
          .exactOptional(),
      })
      .exactOptional(),
  }),
  response: z.intersection(
    Paths1buildSources1BuildSourceId1builds1BuildIdGetResponses200ContentApplication1jsonSchema,
    z.object({
      deploys: z
        .array(z.object({ serviceId: z.string(), deployId: z.string() }))
        .meta({ description: 'The deploys that the build started, one for each service.' }),
      skippedServices: z
        .array(
          z.object({
            serviceId: z.string(),
            reason: z
              .enum(['suspended', 'deploys_shut_off'])
              .meta({
                description:
                  "Why the service did not get a deploy:\n\n- `suspended`: the service is suspended.\n- `deploys_shut_off`: Render has temporarily paused deploys for the service's plan tier.\n",
              }),
          }),
        )
        .meta({
          description:
            'Services in `deploy.serviceScope` that did not get a deploy, with the reason for each. The build still runs for the other services. For `autodeploy_only`, suspended services are not listed.\n',
        }),
    }),
  ),
})

export const getBuildSourcesBuildSourceIdBuildsBuildIdHandler = defineHandler({
  param: z.object({ buildId: z.string() }),
  response: z.object({
    id: Paths1buildSources1BuildSourceId1builds1BuildIdParameters1Schema,
    buildSourceId: Paths1buildSources1BuildSourceIdParameters0Schema,
    buildRun: z
      .object({
        id: z.string(),
        status: z
          .enum(['created', 'inProgress', 'succeeded', 'failed', 'canceled', 'unknown'])
          .exactOptional(),
        buildStartedAt: z.iso.datetime({ offset: true }).exactOptional(),
        buildFinishedAt: z.iso.datetime({ offset: true }).exactOptional(),
        runtime: z
          .enum(['docker', 'elixir', 'go', 'node', 'python', 'ruby', 'rust'])
          .exactOptional(),
        commitId: z.string().exactOptional(),
        commitUrl: z.string().exactOptional(),
      })
      .meta({
        description:
          'The Render build run that produced this build. Present when the build source is currently build-based. Mutually exclusive with `image`.\n',
      })
      .exactOptional(),
    image: z
      .object({
        imageVersionId: z.string().exactOptional(),
        SHA: z.string().exactOptional(),
        ref: z.string().exactOptional(),
        imageUrl: z.string().exactOptional(),
        registryCredentialId: z.string().exactOptional(),
      })
      .meta({
        description:
          'Present when the build source is currently image-based. Mutually exclusive with `buildRun`.\n',
      })
      .exactOptional(),
    createdAt: z.iso.datetime({ offset: true }),
    updatedAt: z.iso.datetime({ offset: true }),
    assetsDeletedAt: z.iso.datetime({ offset: true }).exactOptional(),
  }),
})

export const getBuildSourcesBuildSourceIdEnvVarsHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
  }),
  response: z.array(EnvVarWithCursorSchema),
})

export const putBuildSourcesBuildSourceIdEnvVarsHandler = defineHandler({
  json: Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
  response: z.array(EnvVarWithCursorSchema),
})

export const getBuildSourcesBuildSourceIdEnvVarsEnvVarKeyHandler = defineHandler({
  param: z.object({ envVarKey: z.string() }),
  response: EnvVarSchema,
})

export const putBuildSourcesBuildSourceIdEnvVarsEnvVarKeyHandler = defineHandler({
  param: z.object({ envVarKey: z.string() }),
  json: AddUpdateEnvVarInputSchema,
  response: EnvVarSchema,
})

export const deleteBuildSourcesBuildSourceIdEnvVarsEnvVarKeyHandler = defineHandler({
  param: z.object({ envVarKey: z.string() }),
})

export const getBuildSourcesBuildSourceIdSecretFilesHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
  }),
  response: z.array(SecretFileWithCursorSchema),
})

export const putBuildSourcesBuildSourceIdSecretFilesHandler = defineHandler({
  json: z.array(
    z.lazy(
      () => Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
    ),
  ),
  response: z.array(SecretFileWithCursorSchema),
})

export const getBuildSourcesBuildSourceIdSecretFilesEnvVarKeyHandler = defineHandler({
  param: z.object({ envVarKey: z.string() }),
  response: SecretFileSchema,
})

export const putBuildSourcesBuildSourceIdSecretFilesEnvVarKeyHandler = defineHandler({
  param: z.object({ envVarKey: z.string() }),
  json: z.object({ content: z.string().exactOptional() }),
  response: SecretFileSchema,
})

export const deleteBuildSourcesBuildSourceIdSecretFilesEnvVarKeyHandler = defineHandler({
  param: z.object({ envVarKey: z.string() }),
})

export const postBuildSourcesBuildSourceIdEnvGroupsEnvGroupIdHandler = defineHandler({
  param: z.object({ envGroupId: z.string() }),
  response: EnvGroupSchema,
})

export const deleteBuildSourcesBuildSourceIdEnvGroupsEnvGroupIdHandler = defineHandler({
  param: z.object({ envGroupId: z.string() }),
})

export const getWebhooksHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
    ownerId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.array(WebhookWithCursorSchema),
})

export const postWebhooksHandler = defineHandler({
  json: z.object({
    ownerId: z
      .string()
      .meta({
        description:
          'The ID of the owner (team or personal user) whose resources should be returned',
      }),
    url: z.string(),
    name: z.string(),
    enabled: z.boolean(),
    eventFilter: z
      .array(
        z.lazy(
          () => Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesType,
        ),
      )
      .meta({
        description:
          'The event types that will trigger the webhook. An empty list means all event types will trigger the webhook.',
      }),
  }),
  response: z.object({
    id: Paths1webhooks1WebhookIdParameters0Schema,
    url: z.string(),
    name: z.string(),
    secret: z.string(),
    enabled: z.boolean(),
    eventFilter: z.lazy(
      () => Paths1webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventFilter,
    ),
  }),
})

export const getWebhooksWebhookIdHandler = defineHandler({
  param: z.object({
    webhookId: z
      .string()
      .regex(/^whk-[0-9a-z]{20}$/)
      .meta({ examples: ['whk-d04m9b1r0fns73ckp94f'] }),
  }),
  response: Paths1webhooksPostResponses201ContentApplication1jsonSchema,
})

export const deleteWebhooksWebhookIdHandler = defineHandler({
  param: z.object({
    webhookId: z
      .string()
      .regex(/^whk-[0-9a-z]{20}$/)
      .meta({ examples: ['whk-d04m9b1r0fns73ckp94f'] }),
  }),
})

export const patchWebhooksWebhookIdHandler = defineHandler({
  param: z.object({
    webhookId: z
      .string()
      .regex(/^whk-[0-9a-z]{20}$/)
      .meta({ examples: ['whk-d04m9b1r0fns73ckp94f'] }),
  }),
  json: z.object({
    name: z.string().exactOptional(),
    url: z.string().exactOptional(),
    enabled: z.boolean().exactOptional(),
    eventFilter: z
      .lazy(() => Paths1webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventFilter)
      .exactOptional(),
  }),
  response: Paths1webhooksPostResponses201ContentApplication1jsonSchema,
})

export const getWebhooksWebhookIdEventsHandler = defineHandler({
  query: z.object({
    sentBefore: z.iso.datetime({ offset: true }).exactOptional(),
    sentAfter: z.iso.datetime({ offset: true }).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
    cursor: z.string().exactOptional(),
  }),
  response: z.array(WebhookEventWithCursorSchema),
})

export const getWorkflowsHandler = defineHandler({
  query: z.object({
    name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    ownerId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    workflowID: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    environmentId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
  }),
  response: z.array(WorkflowWithCursorSchema),
})

export const postWorkflowsHandler = defineHandler({
  json: z.object({
    name: z.string(),
    ownerId: z.string(),
    buildConfig: z.object({
      branch: z
        .string()
        .meta({ description: 'The branch to use for the build, if applicable.' })
        .exactOptional(),
      buildCommand: z
        .string()
        .meta({
          description:
            'The command to run to build the workflow. Required for every runtime except docker, which builds from its Dockerfile.',
        }),
      repo: z
        .string()
        .regex(/\S/)
        .meta({ description: 'The repository URL to use for the build. Cannot be blank.' }),
      rootDir: z
        .string()
        .meta({
          description: 'The root directory of the repository to use for the build, if applicable.',
        })
        .exactOptional(),
      runtime: z.lazy(
        () =>
          Paths1workflows1WorkflowIdPatchRequestBodyContentApplication1jsonSchemaPropertiesBuildConfigPropertiesRuntime,
      ),
    }),
    runCommand: z
      .string()
      .regex(/\S/)
      .meta({ description: 'The command to run the workflow. Cannot be blank.' }),
    region: z
      .enum(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia'])
      .default('oregon')
      .meta({ description: 'Defaults to "oregon"' }),
    autoDeployTrigger: z
      .enum(['commit', 'off', 'checksPass'])
      .default('commit')
      .meta({
        description:
          'Controls autodeploy behavior. "commit" deploys when a commit is pushed to the branch. "checksPass" waits for CI checks to pass before deploying. "off" disables autodeploy.',
      })
      .exactOptional(),
    envVars:
      Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema.exactOptional(),
  }),
  response: z.object({
    id: z.string(),
    name: z.string(),
    ownerId: z.string(),
    createdAt: z.iso.datetime({ offset: true }),
    updatedAt: z.iso.datetime({ offset: true }),
    buildConfig: z.lazy(
      () => Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesBuildConfig,
    ),
    runCommand: z.string().meta({ description: 'Command to run the workflow.' }),
    region: z.lazy(
      () => Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesRegion,
    ),
    environmentId: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    autoDeployTrigger: z
      .lazy(
        () =>
          Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesAutoDeployTrigger,
      )
      .exactOptional(),
    defaultVersionId: z
      .string()
      .meta({
        description:
          'ID of the workflow version that new task runs use by default. Omitted until a version has been registered.',
      })
      .exactOptional(),
  }),
})

export const getWorkflowsWorkflowIdHandler = defineHandler({
  param: z.object({ workflowId: z.string() }),
  response: Paths1workflowsPostResponses201ContentApplication1jsonSchema,
})

export const deleteWorkflowsWorkflowIdHandler = defineHandler({
  param: z.object({ workflowId: z.string() }),
})

export const patchWorkflowsWorkflowIdHandler = defineHandler({
  param: z.object({ workflowId: z.string() }),
  json: z.object({
    name: z.string().exactOptional(),
    buildConfig: z
      .object({
        branch: z
          .string()
          .meta({ description: 'The branch to use for the build, if applicable.' })
          .exactOptional(),
        buildCommand: z
          .string()
          .meta({
            description:
              'The command to run to build the workflow. Required for every runtime except docker, which builds from its Dockerfile.',
          })
          .exactOptional(),
        repo: z
          .string()
          .regex(/\S/)
          .meta({ description: 'The repository URL to use for the build. Cannot be blank.' })
          .exactOptional(),
        rootDir: z
          .string()
          .meta({
            description:
              'The root directory of the repository to use for the build, if applicable.',
          })
          .exactOptional(),
        runtime: z
          .enum(['elixir', 'go', 'node', 'python', 'ruby'])
          .meta({
            description: 'The runtime environment for the workflow (e.g., node, python, etc.).',
          })
          .exactOptional(),
      })
      .meta({
        description:
          "A partial update to a workflow's build config. Every field is optional; omitted fields are left unchanged.",
      })
      .exactOptional(),
    runCommand: z
      .string()
      .regex(/\S/)
      .meta({ description: 'The command to run the workflow. Cannot be blank.' })
      .exactOptional(),
    autoDeployTrigger: z
      .lazy(
        () =>
          Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesAutoDeployTrigger,
      )
      .exactOptional(),
  }),
  response: Paths1workflowsPostResponses201ContentApplication1jsonSchema,
})

export const getWorkflowversionsHandler = defineHandler({
  query: z.object({
    ownerId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    workflowID: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    workflowVersionId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
  }),
  response: z.array(WorkflowVersionWithCursorSchema),
})

export const postWorkflowversionsHandler = defineHandler({
  json: z.object({ workflowId: z.string(), commit: z.string().exactOptional() }),
})

export const getWorkflowversionsWorkflowVersionIdHandler = defineHandler({
  param: z.object({ workflowVersionId: z.string() }),
  response: z.object({
    id: z.string(),
    workflowId: z.string(),
    name: z.string(),
    createdAt: z.iso.datetime({ offset: true }),
    status: z.enum([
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
  query: z.object({
    ownerId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    taskSlug: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    workflowVersionId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    workflowId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
  }),
  response: z.array(TaskWithCursorSchema),
})

export const getTasksTaskIdHandler = defineHandler({
  param: z.object({ taskId: z.string() }),
  response: z.object({
    id: z.string(),
    name: z.string(),
    createdAt: z.iso.datetime({ offset: true }),
    workflowId: z.string().exactOptional(),
    workflowVersionId: z.string().exactOptional(),
  }),
})

export const getTaskRunsHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
    rootTaskRunId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    ownerId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.array(TaskRunWithCursorSchema),
})

export const postTaskRunsHandler = defineHandler({
  json: z.object({
    task: z
      .string()
      .regex(/\S/)
      .meta({
        description:
          'A task slug in the format workflow-slug/task-name. An optional version can be appended (workflow-slug/task-name:version). If no version is provided, the latest version is used. Cannot be blank.',
        examples: ['my-workflow-slug/my-task, my-workflow-slug/my-task:SHA123'],
      }),
    input: z
      .xor([
        z.array(z.any()).meta({ description: 'Positional arguments passed to the task function' }),
        z
          .record(z.string(), z.any())
          .meta({
            description: 'Named parameters passed to the task function as keyword arguments',
          }),
      ])
      .meta({
        description:
          'Input data for a task. Can be either an array (for positional arguments) or an object (for named parameters).',
      }),
    idempotencyKey: z
      .string()
      .min(1)
      .max(255)
      .meta({
        description:
          "A client-generated key that makes starting a task run safe to retry. Repeating a request with the same key within 24 hours returns the task run that the first request started instead of starting another one; the repeated request's input is ignored. Keys are scoped to a workflow. Omit the key to always start a new run.",
        examples: ['6b2f1f7a-6a0e-4f6f-9d1a-2b1d0d5f6c11'],
      })
      .exactOptional(),
  }),
  response: z.object({
    id: z.string(),
    taskId: z.string(),
    status: z.lazy(
      () => Paths1taskRuns1TaskRunIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
    ),
    startedAt: z.iso.datetime({ offset: true }).exactOptional(),
    completedAt: z.iso.datetime({ offset: true }).exactOptional(),
    parentTaskRunId: z.string(),
    parentTaskAttempt: z
      .int()
      .meta({
        description:
          'The 0-indexed attempt of the parent task run that spawned this task run. Omitted for root task runs and for task runs created before this field was introduced.',
      })
      .exactOptional(),
    rootTaskRunId: z.string(),
    retries: z.int(),
    attempts: z.array(
      z.object({
        taskRunId: z
          .string()
          .meta({ description: 'The ID of the task run this attempt belongs to.' })
          .exactOptional(),
        attempt: z.int().meta({ description: 'The 0-indexed attempt number.' }),
        status: z.lazy(
          () =>
            Paths1taskRuns1TaskRunIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
        ),
        enqueuedAt: z.iso.datetime({ offset: true }).exactOptional(),
        startedAt: z.iso.datetime({ offset: true }),
        completedAt: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
  }),
})

export const getTaskRunsEventsHandler = defineHandler({
  query: z.object({
    taskRunIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['trn-1234', 'trn-5678']] }),
  }),
  header: z.object({ accept: z.literal('text/event-stream').exactOptional() }),
})

export const getTaskRunsTaskRunIdHandler = defineHandler({
  param: z.object({ taskRunId: z.string() }),
  response: z.object({
    id: z.string(),
    taskId: z.string(),
    status: z.enum([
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
    results: z.array(z.any()),
    error: z
      .string()
      .meta({ description: 'Error message if the task run failed.' })
      .exactOptional(),
    startedAt: z.iso.datetime({ offset: true }).exactOptional(),
    completedAt: z.iso.datetime({ offset: true }).exactOptional(),
    input: z.lazy(() => Paths1taskRunsPostRequestBodyContentApplication1jsonSchemaPropertiesInput),
    parentTaskRunId: z.string(),
    parentTaskAttempt: z
      .int()
      .meta({
        description:
          'The 0-indexed attempt of the parent task run that spawned this task run. Omitted for root task runs and for task runs created before this field was introduced.',
      })
      .exactOptional(),
    rootTaskRunId: z.string(),
    retries: z.int(),
    attempts: z.array(
      z.object({
        taskRunId: z
          .string()
          .meta({ description: 'The ID of the task run this attempt belongs to.' })
          .exactOptional(),
        attempt: z.int().meta({ description: 'The 0-indexed attempt number.' }),
        status: z.lazy(
          () =>
            Paths1taskRuns1TaskRunIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
        ),
        enqueuedAt: z.iso.datetime({ offset: true }).exactOptional(),
        startedAt: z.iso.datetime({ offset: true }),
        completedAt: z.iso.datetime({ offset: true }).exactOptional(),
        error: z
          .string()
          .meta({ description: 'Error message if the task attempt failed.' })
          .exactOptional(),
        results: z
          .lazy(
            () =>
              Paths1taskRuns1TaskRunIdGetResponses200ContentApplication1jsonSchemaPropertiesResults,
          )
          .exactOptional(),
      }),
    ),
  }),
})

export const deleteTaskRunsTaskRunIdHandler = defineHandler({
  param: z.object({ taskRunId: z.string() }),
})

export const getFlowsHandler = defineHandler({
  query: z.object({
    ownerId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    flowSlug: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
  }),
  response: z.array(FlowWithCursorSchema),
})

export const getFlowsFlowIdHandler = defineHandler({
  param: z.object({ flowId: z.string() }),
  response: z.object({
    id: z.string().meta({ examples: ['flw-d0hp8fs9c44c73a6f1qg'] }),
    name: z.string(),
    createdAt: z.iso.datetime({ offset: true }),
    workflowId: z.string().exactOptional(),
    workflowVersionId: z.string().exactOptional(),
  }),
})

export const getFlowRunsHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
    flowId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .enum([
              'pending',
              'running',
              'succeeded',
              'failed',
              'canceled',
              'paused',
              'suspended',
              'sleeping',
            ])
            .meta({ description: 'The status of a flow run.' }),
        ),
      )
      .exactOptional(),
    ownerId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.array(FlowRunWithCursorSchema),
})

export const postFlowRunsHandler = defineHandler({
  json: z.object({
    flow: z
      .string()
      .regex(/\S/)
      .meta({
        description:
          'A flow slug in the format workflow-slug/flow-name. An optional version can be appended (workflow-slug/flow-name:version). If no version is provided, the latest version is used. Cannot be blank.',
        examples: ['my-workflow-slug/my-flow'],
      }),
    input: z
      .xor([
        z.array(z.any()).meta({ description: 'Positional arguments passed to the flow function' }),
        z
          .record(z.string(), z.any())
          .meta({
            description: 'Named parameters passed to the flow function as keyword arguments',
          }),
      ])
      .meta({
        description:
          'Input data for a flow. Can be either an array (for positional arguments) or an object (for named parameters).',
      }),
    idempotencyKey: z
      .lazy(
        () => Paths1taskRunsPostRequestBodyContentApplication1jsonSchemaPropertiesIdempotencyKey,
      )
      .exactOptional(),
  }),
  response: z.object({
    id: z.string().meta({ examples: ['frn-d0hp8fs9c44c73a6f1qg'] }),
    flowId: z.string().meta({ examples: ['flw-d0hp8fs9c44c73a6f1qg'] }),
    status: z.lazy(() => Paths1flowRunsGetParameters4SchemaItems),
    startedAt: z.iso.datetime({ offset: true }).exactOptional(),
    completedAt: z.iso.datetime({ offset: true }).exactOptional(),
  }),
})

export const getFlowRunsFlowRunIdHandler = defineHandler({
  param: z.object({ flowRunId: z.string() }),
  response: z.object({
    id: z.string().meta({ examples: ['frn-d0hp8fs9c44c73a6f1qg'] }),
    flowId: z.string().meta({ examples: ['flw-d0hp8fs9c44c73a6f1qg'] }),
    status: z.lazy(() => Paths1flowRunsGetParameters4SchemaItems),
    startedAt: z.iso.datetime({ offset: true }).exactOptional(),
    completedAt: z.iso.datetime({ offset: true }).exactOptional(),
    input: z.lazy(() => Paths1flowRunsPostRequestBodyContentApplication1jsonSchemaPropertiesInput),
    results: z.array(z.any()),
    error: z
      .string()
      .meta({ description: 'Error message if the flow run failed.' })
      .exactOptional(),
    errorDetails: z
      .object({
        code: z.enum([
          'flow_determinism_error',
          'flow_step_limit_exceeded',
          'flow_payload_too_large',
          'flow_history_too_large',
        ]),
        message: z.string(),
        seq: z.int().exactOptional(),
        subKey: z.string().exactOptional(),
        flowAttempt: z.int().exactOptional(),
        kind: z.enum(['input_hash', 'type', 'unknown_type']).exactOptional(),
        expected: z.string().exactOptional(),
        actual: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        value: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      })
      .exactOptional(),
    attempts: z
      .array(
        z.object({
          attempt: z.int().meta({ description: 'The 0-indexed attempt number.' }),
          status: z.lazy(() => Paths1flowRunsGetParameters4SchemaItems),
          startedAt: z.iso.datetime({ offset: true }).exactOptional(),
          completedAt: z.iso.datetime({ offset: true }).exactOptional(),
          error: z
            .string()
            .meta({ description: 'Error message if the attempt failed.' })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          "The flow run's attempts. A flow run gets a new attempt when it resumes after its process is interrupted; it replays completed steps instead of rerunning them.",
      }),
  }),
})

export const deleteFlowRunsFlowRunIdHandler = defineHandler({
  param: z.object({ flowRunId: z.string() }),
})

export const postFlowRunsFlowRunIdSignalsChannelNameHandler = defineHandler({
  param: z.object({
    channelName: z
      .string()
      .regex(/^[A-Za-z0-9 ._-]+$/)
      .min(1)
      .max(128),
  }),
  json: z.object({
    payload: z
      .any()
      .nullable()
      .meta({
        description:
          'The JSON value the flow receives with the signal, up to 250 KB once whitespace is removed. Omit it, or send null, to deliver a signal with no value.',
      })
      .exactOptional(),
  }),
  response: z.object({
    flowRunId: z.string().meta({ examples: ['frn-d0hp8fs9c44c73a6f1qg'] }),
    channelName: z.string().meta({ examples: ['approval'] }),
    id: z
      .string()
      .meta({
        description: 'The ID of the delivered signal.',
        examples: ['019a7c1e-6f2b-7c3d-9a41-2f6c8e0b5d17'],
      }),
  }),
})

export const getFlowRunsFlowRunIdStepsHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
  }),
  response: z.object({
    steps: z.array(
      z.object({
        seq: z
          .int()
          .min(0)
          .meta({
            description:
              "The step's position in the flow run. Steps are numbered densely in the order the flow started them.",
          }),
        stepKey: z.string().meta({ description: "The SDK's key for the step." }),
        name: z
          .string()
          .meta({
            description:
              "For inline steps, the function's name. For detached steps, the task's registered name. Omitted for sleep steps.",
          })
          .exactOptional(),
        type: z.lazy(
          () =>
            Paths1flowRuns1FlowRunId1steps1StepSeqGetResponses200ContentApplication1jsonSchemaPropertiesType,
        ),
        status: z.lazy(
          () =>
            Paths1flowRuns1FlowRunId1steps1StepSeqGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
        ),
        startedAt: z.iso.datetime({ offset: true }),
        completedAt: z.iso.datetime({ offset: true }).exactOptional(),
        wakeAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'For sleep steps, when the sleep ends.' })
          .exactOptional(),
        childTaskRunId: z
          .string()
          .meta({
            description: 'For detached steps, the ID of the task run the step started.',
            examples: ['trn-d0hp8fs9c44c73a6f1qg'],
          })
          .exactOptional(),
      }),
    ),
    cursor: z
      .string()
      .meta({
        description:
          'Pass as the `cursor` query parameter to fetch the next page. Absent on the last page.',
      })
      .exactOptional(),
    hasMore: z.boolean().meta({ description: 'Whether another page of steps follows this one.' }),
  }),
})

export const getFlowRunsFlowRunIdStepsStepSeqHandler = defineHandler({
  param: z.object({
    stepSeq: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0),
    ),
  }),
  query: z.object({
    stepKey: z.string().exactOptional(),
    includeAttempts: z.stringbool().exactOptional(),
  }),
  response: z.object({
    failedAttempts: z
      .array(
        z.lazy(
          () =>
            Paths1flowRuns1FlowRunId1steps1StepSeq1attempts1AttemptGetResponses200ContentApplication1jsonSchemaAllOf0,
        ),
      )
      .exactOptional(),
    seq: z
      .int()
      .min(0)
      .meta({
        description:
          "The step's position in the flow run. Steps are numbered densely in the order the flow started them.",
      }),
    stepKey: z.string().meta({ description: "The SDK's key for the step." }),
    name: z
      .string()
      .meta({
        description:
          "For inline steps, the function's name. For detached steps, the task's registered name. Omitted for sleep steps.",
      })
      .exactOptional(),
    type: z
      .enum(['inline', 'detached', 'sleep'])
      .meta({
        description:
          "The kind of step. `inline` runs a function inside the flow's process and retries in place. `detached` runs a registered task as its own task run. `sleep` is a durable sleep.",
      }),
    status: z
      .enum(['running', 'succeeded', 'failed'])
      .meta({
        description: '`running` until the step records an outcome, then `succeeded` or `failed`.',
      }),
    startedAt: z.iso.datetime({ offset: true }),
    completedAt: z.iso.datetime({ offset: true }).exactOptional(),
    wakeAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'For sleep steps, when the sleep ends.' })
      .exactOptional(),
    childTaskRunId: z
      .string()
      .meta({
        description: 'For detached steps, the ID of the task run the step started.',
        examples: ['trn-d0hp8fs9c44c73a6f1qg'],
      })
      .exactOptional(),
    input: z
      .any()
      .meta({
        description: "The step's input. For detached steps, the input of the child task run.",
      })
      .exactOptional(),
    result: z
      .any()
      .nullable()
      .meta({
        description:
          "The step's result. Present only when the step succeeded; null when the step returned no value.",
      })
      .exactOptional(),
    error: z.string().meta({ description: 'Error message if the step failed.' }).exactOptional(),
  }),
})

export const getFlowRunsFlowRunIdStepsStepSeqAttemptsAttemptHandler = defineHandler({
  param: z.object({ attempt: z.coerce.bigint().pipe(z.int64().min(0n).max(4294967295n)) }),
  response: z.intersection(
    z.object({
      attempt: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n).max(4294967295n)),
      flowAttempt: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n).max(4294967295n)),
      startedAt: z.iso.datetime({ offset: true }),
      completedAt: z.iso.datetime({ offset: true }),
      retryAt: z.iso.datetime({ offset: true }).exactOptional(),
    }),
    z.object({ error: z.string() }),
  ),
})

export const getSandboxesHandler = defineHandler({
  query: z.object({
    ownerId: z.string(),
    sandboxGroupId: z
      .string()
      .regex(/^sbg-[0-9a-v]{20}$/)
      .meta({ description: 'The ID of the sandbox group.', examples: ['sbg-cph1rs3idesc73a2b2mg'] })
      .exactOptional(),
    name: z.string().exactOptional(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
    status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .enum([
              'creating',
              'running',
              'suspending',
              'suspended',
              'resuming',
              'errored',
              'terminated',
            ])
            .meta({ description: "The sandbox's current status." }),
        ),
      )
      .exactOptional(),
  }),
  response: z.array(SandboxWithCursorSchema),
})

export const postSandboxesHandler = defineHandler({
  json: z
    .object({
      ownerId: z.string().meta({ description: 'The ID of the workspace the sandbox belongs to.' }),
      sandboxGroupId: Paths1sandboxesGetParameters1Schema.meta({
        description:
          "The ID of the sandbox group to create the sandbox in. Defaults to the workspace's default group.",
      }).exactOptional(),
      name: z
        .string()
        .max(64)
        .meta({
          description:
            'A label for the sandbox, such as `my-agent`, up to 64 characters. Names do not have to be unique; use the sandbox ID to identify a specific sandbox. Must not start with `sbx-`.\n',
        })
        .exactOptional(),
      networkPolicy: z
        .object({
          type: z
            .enum(['allow-all', 'deny-all', 'allow-list'])
            .meta({
              description:
                'How Render handles outbound traffic from the sandbox. The `allow-list` policy requires `rules`.',
            })
            .meta({
              description:
                "How Render handles outbound traffic from the sandbox. The `allow-list` policy requires `rules`. Required unless `default` is provided. If `networkPolicy` is omitted, defaults to `allow-all`, or to the source sandbox's policy when creating a sandbox from a snapshot.\n",
            })
            .exactOptional(),
          default: z
            .lazy(
              () =>
                Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesNetworkPolicyPropertiesTypeAllOf0,
            )
            .meta({
              description: 'A deprecated alias for `type`. Use `type` instead.',
              deprecated: true,
            })
            .exactOptional(),
          rules: z
            .array(
              z
                .object({
                  domain: z
                    .string()
                    .max(253)
                    .meta({
                      description:
                        'The hostname this rule allows, up to 253 characters. Matching is exact: `foo.local` does not match `api.foo.local`. Use a separate rule or `*.foo.local` for subdomains. A wildcard is allowed only as the leftmost label.\n',
                      examples: ['*.bar.local'],
                    }),
                  protocol: z
                    .literal('https')
                    .default('https')
                    .meta({
                      description:
                        'The protocol allowed for this destination. Defaults to `https`. The `allow-list` policy blocks outbound traffic that uses other protocols.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'A destination that sandboxes can access when the network policy is `allow-list`.',
                }),
            )
            .max(100)
            .meta({
              description:
                'Destinations the sandbox may reach, required when the policy is `allow-list` and rejected otherwise. Each domain may be listed once.\n',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'The outbound traffic policy to apply to the sandbox. Provide `type` or its deprecated alias `default`. If both are provided, they must match.\n',
        })
        .exactOptional(),
      plan: z
        .union([
          z
            .enum(['starter', 'standard', 'pro', '1c-2g', '2c-4g', '4c-8g', '8c-16g'])
            .meta({
              description:
                'The compute plan for the sandbox. The `starter`, `standard`, and `pro` plans are deprecated.',
            }),
          z.string(),
        ])
        .meta({
          description: 'The compute plan for the sandbox. See `sandboxPlan` for known values.',
        })
        .exactOptional(),
      timeoutSeconds: z
        .int()
        .meta({
          description:
            "The maximum time the sandbox can run continuously, in seconds. The sandbox terminates when this time elapses. If the sandbox is suspended and later resumed, this timeout restarts.\n\nUse 0 to disable the runtime timeout. Positive values must be between 60 and 2592000 (30 days). Defaults to 86400, or to the source sandbox's runtime timeout when creating a sandbox from a snapshot.\n",
        })
        .exactOptional(),
      idleTimeoutSeconds: z
        .int()
        .min(0)
        .max(86400)
        .meta({
          description:
            "The number of seconds of inactivity before Render suspends the sandbox. Use 0 to disable automatic idle suspension. Positive values must be between 60 and 86400. Defaults to 900, or to the source sandbox's idle timeout when creating a sandbox from a snapshot.\n",
        })
        .exactOptional(),
      env: z
        .record(z.string(), z.string())
        .meta({ description: 'The environment variables to set when creating the sandbox.' })
        .exactOptional(),
      snapshotId: Paths1sandboxGroups1SandboxGroupId1snapshots1SnapshotIdParameters1Schema.meta({
        description:
          "The ID of the snapshot to create the sandbox from instead of the base image. The snapshot must be `available` and belong to the same sandbox group. For a `runtime` snapshot, `plan` must match the snapshot's plan. The new sandbox inherits the source sandbox's network policy, timeout, and idle timeout. Provide `networkPolicy`, `timeoutSeconds`, or `idleTimeoutSeconds` to override these settings.\n",
      }).exactOptional(),
      snapshotName: z
        .lazy(
          () =>
            Paths1sandboxes1SandboxId1snapshotsPostRequestBodyContentApplication1jsonSchemaPropertiesName,
        )
        .meta({
          description:
            'The name of the snapshot to create the sandbox from. Uses the most recently created snapshot with this name in the sandbox group that is `available` and unexpired. Cannot be combined with `snapshotId`. The same restore requirements as `snapshotId` apply.\n',
        })
        .exactOptional(),
      buildId: Paths1sandboxGroups1SandboxGroupId1builds1BuildIdParameters1Schema.meta({
        description:
          'The ID of the build to create the sandbox from instead of the base image. The build must have succeeded and belong to the same sandbox group. Cannot be combined with `buildName`, `snapshotId`, or `snapshotName`.\n',
      }).exactOptional(),
      buildName: z
        .string()
        .min(1)
        .max(255)
        .meta({
          description:
            'The name of the build to create the sandbox from instead of the base image. Uses the newest successful build with this name in the sandbox group. Cannot be combined with `buildId`, `snapshotId`, or `snapshotName`.\n',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'The sandbox to create, including its compute plan, network policy, and optional source build or snapshot.',
    }),
  response: z.intersection(
    z
      .object({
        id: Paths1sandboxes1SandboxIdParameters0Schema,
        name: z
          .string()
          .nullable()
          .meta({ description: 'The label set when the sandbox was created.' })
          .exactOptional(),
        sandboxGroupId: Paths1sandboxesGetParameters1Schema.meta({
          description: 'The ID of the sandbox group this sandbox belongs to.',
        }).exactOptional(),
        status: z.lazy(() => Paths1sandboxesGetParameters5SchemaItems),
        plan: z
          .union([
            z.lazy(
              () => Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesPlanAnyOf0,
            ),
            z.string(),
          ])
          .meta({ description: "The sandbox's compute plan. See `sandboxPlan` for known values." }),
        networkPolicy: z
          .object({
            type: z
              .lazy(
                () =>
                  Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesNetworkPolicyPropertiesTypeAllOf0,
              )
              .meta({
                description:
                  'How Render handles outbound traffic from the sandbox. The `allow-list` policy requires `rules`.',
              }),
            default: z
              .lazy(
                () =>
                  Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesNetworkPolicyPropertiesTypeAllOf0,
              )
              .meta({
                description:
                  'A deprecated alias for `type`, returned with the same value. Read `type` instead.',
                deprecated: true,
              })
              .exactOptional(),
            rules: z
              .array(
                z.lazy(
                  () =>
                    Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesNetworkPolicyPropertiesRulesItems,
                ),
              )
              .max(100)
              .meta({
                description:
                  'Destinations the sandbox may reach, present when `type` is `allow-list` and absent otherwise. Each domain may be listed once.\n',
              })
              .exactOptional(),
          })
          .meta({ description: 'The policy that controls outbound traffic from the sandbox.' }),
        region: z
          .string()
          .meta({ description: 'The Render region where the sandbox runs.', examples: ['oregon'] }),
        timeoutSeconds: z
          .int()
          .meta({
            description:
              'The maximum time the sandbox can run continuously, in seconds. The sandbox terminates when this time elapses. If the sandbox is suspended and later resumed, this timeout restarts. A value of 0 disables the runtime timeout.\n',
            examples: [86400],
          }),
        idleTimeoutSeconds: z
          .int()
          .meta({
            description:
              'The number of seconds of inactivity before Render suspends the sandbox. A value of 0 disables automatic idle suspension.',
            examples: [900],
          }),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The timestamp when the sandbox was created, in ISO 8601 format.',
            examples: ['2026-04-01T18:30:00Z'],
          }),
        terminatedAt: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'The timestamp when the sandbox was terminated, in ISO 8601 format. Null if the sandbox has not been terminated.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'An isolated compute environment for running code, executing commands, and transferring files.',
      }),
    z.object({}),
  ),
})

export const getSandboxesSandboxIdHandler = defineHandler({
  param: z.object({
    sandboxId: z
      .string()
      .regex(/^sbx-[0-9a-v]{25}$/)
      .meta({ description: 'The ID of the sandbox.', examples: ['sbx-1cd4gcph1rs3idesc73a2b2mg'] }),
  }),
  query: z.object({ ownerId: z.string().exactOptional() }),
  response: Paths1sandboxesPostResponses201ContentApplication1jsonSchema,
})

export const getSandboxesSandboxIdExecsHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
  }),
  response: z.array(ExecutionWithCursorSchema),
})

export const getSandboxesSandboxIdExecsExecIdHandler = defineHandler({
  param: z.object({
    execId: z
      .string()
      .regex(/^exe-[0-9a-v]{20}$/)
      .meta({
        description: 'The ID of the sandbox execution.',
        examples: ['exe-cph1rs3idesc73a2b2mg'],
      }),
  }),
  response: z
    .object({
      id: Paths1sandboxes1SandboxId1execs1ExecIdParameters1Schema,
      sandboxId: Paths1sandboxes1SandboxIdParameters0Schema,
      type: z
        .enum(['runs', 'files'])
        .meta({ description: 'Whether the execution is a command run or a file transfer.' }),
      operation: z
        .enum(['sync', 'stream', 'upload', 'download'])
        .meta({
          description:
            'The command run or file transfer operation authorized by the connect token.',
        }),
      command: z
        .string()
        .meta({
          description:
            'The command run in the sandbox, or the target path for a file transfer. Command text may be redacted or truncated. Omitted if you do not have permission to view execution commands.\n',
        })
        .exactOptional(),
      userId: z
        .string()
        .meta({
          description: 'The ID of the user the execution token was created for.',
          examples: ['usr-cph1rs3idesc73a2b2mg'],
        }),
      startedAt: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The timestamp when the execution token was created, in ISO 8601 format.',
          examples: ['2026-08-01T10:00:00Z'],
        }),
      stoppedAt: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The timestamp when the execution stopped, in ISO 8601 format. Omitted until a result is available.',
          examples: ['2026-08-01T10:05:00Z'],
        })
        .exactOptional(),
      exitCode: z
        .int()
        .meta({
          description: 'The execution exit code. Omitted until a result is available.',
          examples: [0],
        })
        .exactOptional(),
    })
    .meta({
      description:
        'A record of a command run or file transfer in a sandbox. `startedAt` records when the connect token was created. The command can appear while the execution is running. `stoppedAt` and `exitCode` are omitted until Render receives the result or finalizes the execution when the sandbox stops.\n',
    }),
})

export const postSandboxesSandboxIdTerminateHandler = defineHandler({})

export const postSandboxesSandboxIdSuspendHandler = defineHandler({})

export const postSandboxesSandboxIdSnapshotsHandler = defineHandler({
  json: z
    .object({
      kind: z
        .lazy(
          () =>
            Paths1sandboxes1SandboxId1snapshotsPostResponses202ContentApplication1jsonSchemaPropertiesKind,
        )
        .default('runtime')
        .meta({ description: 'The state to capture in the snapshot. Defaults to `runtime`.' })
        .exactOptional(),
      name: z
        .string()
        .min(1)
        .max(64)
        .meta({
          description:
            'A case-sensitive name for snapshots in a sandbox group, up to 64 characters. Must not start with `snp-`. Multiple snapshots can share a name. When creating a sandbox by snapshot name, Render uses the most recently created snapshot with that name that is `available` and unexpired.\n',
          examples: ['gold'],
        })
        .exactOptional(),
      ttlSeconds: z
        .int()
        .min(0)
        .meta({
          description:
            "The snapshot's lifetime after its last use, in seconds. Creating a sandbox from this snapshot resets its remaining lifetime to this duration. Use 0 to keep the snapshot until you delete it. Defaults to Render's snapshot lifetime. Cannot be combined with `expiresAt`.\n",
        })
        .exactOptional(),
      expiresAt: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The expiration timestamp, in ISO 8601 format. Deprecated; use `ttlSeconds` instead. Must be in the future. Render sets the snapshot lifetime to the duration between the request and this timestamp.\n',
          deprecated: true,
        })
        .exactOptional(),
    })
    .meta({ description: 'The settings for the sandbox snapshot to capture.' }),
  response: z
    .object({
      id: Paths1sandboxGroups1SandboxGroupId1snapshots1SnapshotIdParameters1Schema,
      sandboxGroupId: Paths1sandboxesGetParameters1Schema,
      sourceSandboxId: Paths1sandboxes1SandboxIdParameters0Schema.meta({
        description:
          'The ID of the sandbox this snapshot was captured from, recorded for reference.',
      }),
      name: z
        .lazy(
          () =>
            Paths1sandboxes1SandboxId1snapshotsPostRequestBodyContentApplication1jsonSchemaPropertiesName,
        )
        .nullable()
        .meta({
          description:
            'The name assigned when the snapshot was created. Cannot be changed. Null if no name was provided.',
        })
        .exactOptional(),
      kind: z
        .enum(['filesystem', 'runtime'])
        .meta({
          description:
            'The state to capture. A `filesystem` snapshot captures the writable filesystem and can be restored to any plan. A `runtime` snapshot also captures memory and CPU state and must be restored to the source sandbox plan.\n',
        }),
      status: z.lazy(() => Paths1sandboxGroups1SandboxGroupId1snapshotsGetParameters4SchemaItems),
      plan: z
        .union([
          z.lazy(
            () => Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesPlanAnyOf0,
          ),
          z.string(),
        ])
        .meta({
          description:
            "The source sandbox's compute plan when the snapshot was captured. See `sandboxPlan` for known values.",
        }),
      requestedAt: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The timestamp when the snapshot was requested, in ISO 8601 format.',
        }),
      capturedAt: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description:
            'The timestamp when capture completed, in ISO 8601 format. Null until the snapshot is `available`.',
        })
        .exactOptional(),
      expiresAt: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The timestamp after which the snapshot can no longer be retrieved or restored, in ISO 8601 format. Each time you create a sandbox from this snapshot, Render resets its expiration to `ttlSeconds` seconds after that use. For snapshots with no expiration (`ttlSeconds: 0`), this is `9999-12-31T23:59:59Z`.\n',
        }),
      ttlSeconds: z
        .int()
        .min(0)
        .meta({
          description:
            "The snapshot's lifetime after its last use, in seconds. A value of 0 means the snapshot does not expire. If omitted, Render's default snapshot lifetime applies.\n",
        })
        .exactOptional(),
      sizeBytes: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .nullable()
        .meta({
          description:
            'The size of the snapshot, in bytes. Null until the snapshot is `available`.',
        })
        .exactOptional(),
      error: z
        .string()
        .nullable()
        .meta({
          description: 'The reason the snapshot failed. Null unless its status is `failed`.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'A saved filesystem or runtime state that can be used to create another sandbox.',
    }),
})

export const postSandboxesSandboxIdRunsOperationTokenHandler = defineHandler({
  param: z.object({ operation: z.enum(['sync', 'stream']) }),
  response: z
    .object({
      executionId: z
        .string()
        .meta({
          description: 'The ID of the sandbox execution.',
          examples: ['exe-cph1rs3idesc73a2b2mg'],
        }),
      token: z
        .string()
        .meta({
          description:
            'A short-lived bearer token that authorizes only the requested operation on this sandbox.',
        }),
      uri: z
        .url()
        .meta({
          description: 'The URL to send the authorized command run or file transfer request to.',
          examples: ['https://sbx-abc123.oregon.sandbox.onrender.com/runs/stream'],
        }),
      method: z
        .string()
        .meta({
          description: 'The HTTP method to use when sending the request to `uri`.',
          examples: ['POST'],
        }),
      expiresAt: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The timestamp when the token expires, in ISO 8601 format. Start the authorized operation before this time.',
          examples: ['2026-07-10T12:00:00Z'],
        }),
    })
    .meta({
      description:
        'A short-lived connect token and the URL to use it with. Send the request to `uri` using `method`, with `token` as the bearer token. Include a request body if the operation requires one.\n',
    }),
})

export const postSandboxesSandboxIdFilesOperationTokenHandler = defineHandler({
  param: z.object({ operation: z.enum(['upload', 'download']) }),
  query: z.object({ path: z.string() }),
  response:
    Paths1sandboxes1SandboxId1runs1Operation1tokenPostResponses201ContentApplication1jsonSchema,
})

export const getSandboxGroupsHandler = defineHandler({
  query: z.object({
    ownerId: z.string(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
  }),
  response: z.array(SandboxGroupWithCursorSchema),
})

export const postSandboxGroupsHandler = defineHandler({
  json: z
    .object({
      ownerId: z
        .string()
        .meta({
          description: 'The ID of the workspace to create the sandbox group in.',
          examples: ['tea-cph1rs3idesc73a2b2mg'],
        }),
      name: z
        .string()
        .meta({
          description: "The sandbox group's name. Must be unique within the workspace.",
          examples: ['CI agents'],
        }),
      region: z
        .string()
        .default('oregon')
        .meta({
          description: "The Render region where the group's sandboxes run. Defaults to `oregon`.",
          examples: ['oregon'],
        })
        .exactOptional(),
      environmentId: z
        .string()
        .meta({
          description:
            "The ID of an environment in the workspace to create the group in. If you omit it, the group isn't in a project. Creating a group in a protected environment requires an admin.",
          examples: ['evm-cph1rs3idesc73a2b2mg'],
        })
        .exactOptional(),
    })
    .meta({ description: 'The sandbox group to create.' }),
  response: z
    .object({
      id: Paths1sandboxesGetParameters1Schema,
      ownerId: z
        .string()
        .meta({
          description: 'The ID of the workspace this group belongs to.',
          examples: ['tea-cph1rs3idesc73a2b2mg'],
        }),
      name: z.string().meta({ description: "The sandbox group's name.", examples: ['Default'] }),
      region: z
        .string()
        .meta({
          description: "The Render region where the group's sandboxes run.",
          examples: ['oregon'],
        }),
      isDefault: z
        .boolean()
        .meta({
          description:
            "Whether this is the workspace's default sandbox group. Create requests that omit `sandboxGroupId` use this group.",
        }),
      environmentId: z
        .string()
        .nullable()
        .meta({
          description:
            "The ID of the environment that contains this group. Null if the group isn't in a project. To move a group, add it to or remove it from an environment with `/environments/{environmentId}/resources`.",
        })
        .exactOptional(),
      concurrencyLimit: z
        .int()
        .min(1)
        .meta({
          description:
            "The maximum number of active sandboxes allowed in this group, capped by Render's limit for the workspace.",
        }),
      createdAt: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The timestamp when the sandbox group was created, in ISO 8601 format.',
          examples: ['2026-07-02T18:30:00Z'],
        }),
      updatedAt: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The timestamp when the sandbox group was last updated, in ISO 8601 format.',
          examples: ['2026-07-02T18:30:00Z'],
        }),
    })
    .meta({
      description:
        'A group of sandboxes in a workspace that share a region, concurrency limit, and credentials.',
    }),
})

export const getSandboxGroupsSandboxGroupIdHandler = defineHandler({
  param: z.object({ sandboxGroupId: Paths1sandboxesGetParameters1Schema }),
  response: Paths1sandboxGroupsPostResponses201ContentApplication1jsonSchema,
})

export const patchSandboxGroupsSandboxGroupIdHandler = defineHandler({
  param: z.object({ sandboxGroupId: Paths1sandboxesGetParameters1Schema }),
  json: z
    .object({
      concurrencyLimit: z
        .int()
        .min(1)
        .meta({
          description:
            "The maximum number of active sandboxes allowed in this group. Must be at least 1. Render caps this value at the workspace's limit and returns the effective limit. Lowering the limit does not stop existing sandboxes.\n",
          examples: [10],
        }),
    })
    .meta({ description: "The sandbox group's concurrency settings to update." }),
  response: Paths1sandboxGroupsPostResponses201ContentApplication1jsonSchema,
})

export const getSandboxGroupsSandboxGroupIdCredentialsHandler = defineHandler({
  response: z
    .array(
      Paths1sandboxGroups1SandboxGroupId1credentialsPostResponses201ContentApplication1jsonSchema,
    )
    .max(25),
})

export const postSandboxGroupsSandboxGroupIdCredentialsHandler = defineHandler({
  json: z
    .object({
      id: Paths1sandboxGroups1SandboxGroupId1credentials1CredentialIdParameters1Schema,
      domain: z
        .string()
        .meta({
          description:
            'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported.\n',
        }),
      value: z
        .string()
        .max(5120)
        .meta({ description: 'The secret value to store, up to 5 KiB (5120 UTF-8 bytes).' }),
      enabled: z
        .boolean()
        .default(true)
        .meta({
          description: 'Whether this credential is enabled for injection. Defaults to `true`.',
        })
        .exactOptional(),
      methods: z
        .array(z.string())
        .meta({
          description:
            'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. Omit or provide an empty list to match any method.\n',
        })
        .exactOptional(),
      paths: z
        .array(z.string())
        .meta({
          description:
            'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. Omit or provide an empty list to match any path.\n',
        })
        .exactOptional(),
      injection: z
        .object({
          type: z
            .enum(['header', 'basic', 'cookie', 'query'])
            .meta({
              description:
                'How Render adds the credential to a matching request. For `basic`, the value after applying `template` must have the form `username:password`. Do not provide `name`.\n',
            }),
          name: z
            .string()
            .meta({
              description:
                'The header, cookie, or query parameter to set. Required for `header`, `cookie`, and `query`. Headers that control routing or connection behavior cannot be used.\n',
            })
            .exactOptional(),
          template: z
            .string()
            .meta({
              description:
                'A template containing 1–5 occurrences of `${SECRET}`, such as `Bearer ${SECRET}`. Render replaces each occurrence with the secret value. Omit to use the secret value without a template.\n',
              examples: ['Bearer ${SECRET}'],
            })
            .exactOptional(),
        })
        .meta({
          description:
            'Settings for injecting the secret value into matching outbound HTTPS requests.',
        }),
    })
    .meta({
      description:
        'The credential configuration to create, including request matching and injection settings.',
    }),
  response: z
    .object({
      id: Paths1sandboxGroups1SandboxGroupId1credentials1CredentialIdParameters1Schema,
      domain: z
        .string()
        .meta({
          description:
            'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported.\n',
          examples: ['api.render.com'],
        }),
      version: z
        .lazy(
          () =>
            Paths1sandboxGroups1SandboxGroupId1credentials1CredentialId1versionsGetResponses200ContentApplication1jsonSchemaItems,
        )
        .exactOptional(),
      enabled: z
        .boolean()
        .meta({ description: 'Whether this credential is enabled for injection.' }),
      methods: z
        .array(z.string())
        .meta({
          description:
            'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. An empty list matches any method.\n',
        }),
      paths: z
        .array(z.string())
        .meta({
          description:
            'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. An empty list matches any path.\n',
        }),
      injection: z.lazy(
        () =>
          Paths1sandboxGroups1SandboxGroupId1credentialsPostRequestBodyContentApplication1jsonSchemaPropertiesInjection,
      ),
    })
    .meta({
      description:
        'A credential configured for injection into matching outbound HTTPS requests from sandboxes in one sandbox group. Each credential stores its own secret value. These endpoints do not return secret values, including to admins.\n\nCredential injection supports HTTPS requests on port 443. Avoid overlapping credential configurations for the same hostname. Multiple matching credentials are not combined.\n',
    }),
})

export const getSandboxGroupsSandboxGroupIdCredentialsCredentialIdHandler = defineHandler({
  param: z.object({
    credentialId: z
      .string()
      .regex(/^[A-Za-z0-9._~-]+$/)
      .min(1)
      .meta({
        description:
          'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
        examples: ['my-inference-key'],
      }),
  }),
  response:
    Paths1sandboxGroups1SandboxGroupId1credentialsPostResponses201ContentApplication1jsonSchema,
})

export const deleteSandboxGroupsSandboxGroupIdCredentialsCredentialIdHandler = defineHandler({
  param: z.object({
    credentialId: z
      .string()
      .regex(/^[A-Za-z0-9._~-]+$/)
      .min(1)
      .meta({
        description:
          'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
        examples: ['my-inference-key'],
      }),
  }),
})

export const patchSandboxGroupsSandboxGroupIdCredentialsCredentialIdHandler = defineHandler({
  param: z.object({
    credentialId: z
      .string()
      .regex(/^[A-Za-z0-9._~-]+$/)
      .min(1)
      .meta({
        description:
          'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
        examples: ['my-inference-key'],
      }),
  }),
  json: z
    .object({
      value: z
        .string()
        .max(5120)
        .meta({
          description:
            'The replacement secret value, up to 5 KiB (5120 UTF-8 bytes). Requires an admin. Omit to preserve the current value.',
        })
        .exactOptional(),
      domain: z
        .string()
        .meta({
          description:
            'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported. Omit to preserve the current hostname.\n',
        })
        .exactOptional(),
      enabled: z
        .boolean()
        .meta({
          description:
            'Whether this credential is enabled for injection. Omit to preserve the current setting.',
        })
        .exactOptional(),
      methods: z
        .array(z.string())
        .meta({
          description:
            'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. An empty list matches any method. Omit to preserve the current filter.\n',
        })
        .exactOptional(),
      paths: z
        .array(z.string())
        .meta({
          description:
            'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. An empty list matches any path. Omit to preserve the current filter.\n',
        })
        .exactOptional(),
      injection: z
        .lazy(
          () =>
            Paths1sandboxGroups1SandboxGroupId1credentialsPostRequestBodyContentApplication1jsonSchemaPropertiesInjection,
        )
        .exactOptional(),
    })
    .meta({
      description:
        'The credential settings to update. Omitted top-level fields keep their current values. Providing `injection` replaces the entire object. Its `template` defaults to `${SECRET}` when omitted. Empty `methods` or `paths` lists remove those filters. Developers can update `injection`, `methods`, `paths`, and `enabled`. Changing `domain` or `value` requires an admin.\n\nChanges to routing, injection, or enabled state create a new version. Setting `value` creates a new version even if the secret value is unchanged. The credential ID cannot be changed.\n',
    }),
  response:
    Paths1sandboxGroups1SandboxGroupId1credentialsPostResponses201ContentApplication1jsonSchema,
})

export const getSandboxGroupsSandboxGroupIdCredentialsCredentialIdVersionsHandler = defineHandler({
  response: z.array(
    z
      .object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .meta({
            description:
              'The ID of the credential version. Each new version receives a higher ID, including versions created by a restore.',
          }),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The timestamp when this credential version was created, in ISO 8601 format.',
          }),
        updatedBy: z
          .string()
          .meta({
            description:
              'The ID of the authenticated identity that created this credential version.',
          }),
        fingerprint: z
          .string()
          .regex(/^[0-9a-f]{64}$/)
          .meta({
            description:
              'A fingerprint of the routing settings, injection settings, and secret value. Matching fingerprints identify equivalent credential configurations within the same sandbox group. Fingerprints cannot be compared across groups.\n',
          }),
        restoredFromVersionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .meta({
            description:
              'The ID of the credential version restored to create this version. Omitted for versions created by a create or update request.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Metadata for a credential version. These endpoints do not return secret values.',
      }),
  ),
})

export const postSandboxGroupsSandboxGroupIdCredentialsCredentialIdRestoreHandler = defineHandler({
  json: z
    .object({
      versionId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n))
        .meta({
          description:
            'The ID of a retained credential version to restore as a new current version.',
        }),
    })
    .meta({ description: 'The retained credential version to restore.' }),
  response:
    Paths1sandboxGroups1SandboxGroupId1credentialsPostResponses201ContentApplication1jsonSchema,
})

export const getSandboxGroupsSandboxGroupIdBuildsHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
    name: z.string().exactOptional(),
    status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .enum(['pending', 'running', 'succeeded', 'failed'])
            .meta({ description: "The sandbox build's current status." }),
        ),
      )
      .exactOptional(),
  }),
  response: z.array(SandboxBuildWithCursorSchema),
})

export const postSandboxGroupsSandboxGroupIdBuildsHandler = defineHandler({
  json: z
    .object({
      name: z
        .string()
        .min(1)
        .max(255)
        .meta({
          description:
            "The name used to select this image when creating a sandbox, between 1 and 255 characters. Can't start with `sbb-`, the prefix reserved for build IDs. Multiple builds can share a name.",
        }),
      sourceImage: z
        .string()
        .meta({
          description: 'The container image to convert, specified by tag or digest.',
          examples: ['python:3.13'],
        }),
      registryCredential: z
        .object({
          username: z
            .string()
            .meta({ description: 'The username used to authenticate with the image registry.' }),
          password: z
            .string()
            .meta({ description: 'The password used to authenticate with the image registry.' }),
        })
        .meta({
          description:
            'Credentials used to pull `sourceImage` from a private registry for this build.',
        })
        .exactOptional(),
    })
    .meta({ description: 'The source container image and settings for the sandbox build.' }),
  response: z
    .object({
      id: Paths1sandboxGroups1SandboxGroupId1builds1BuildIdParameters1Schema,
      sandboxGroupId: Paths1sandboxesGetParameters1Schema,
      name: z
        .string()
        .meta({
          description:
            'The name used to select this image when creating a sandbox. Multiple builds can share a name.',
        }),
      source: z
        .object({
          repository: z
            .string()
            .meta({
              description: 'The registry and repository path containing the source image.',
              examples: ['docker.io/library'],
            }),
          image: z
            .string()
            .meta({ description: 'The name of the source image.', examples: ['python'] }),
          reference: z
            .string()
            .meta({
              description: 'The tag or digest identifying the source image version.',
              examples: ['3.13'],
            }),
        })
        .meta({ description: 'The source container image used for this build.' }),
      sourceDigest: z
        .string()
        .meta({
          description: 'The digest of the source image converted by this build.',
          examples: ['sha256:c19d4a1...'],
        }),
      status: z.lazy(() => Paths1sandboxGroups1SandboxGroupId1buildsGetParameters3SchemaItems),
      failureReason: z
        .string()
        .nullable()
        .meta({
          description:
            'A description of why the build failed. Null unless the status is `failed`. May include error text from the image registry. When displaying errors, use `failureCode` to select the main message and show this value as additional detail.\n',
        })
        .exactOptional(),
      failureCode: z
        .string()
        .nullable()
        .meta({
          description:
            'A machine-readable reason the build failed. Null unless the status is `failed`. See `sandboxBuildFailureCode` for known codes. Treat unrecognized codes as `internal_error`.\n',
          examples: ['image_pull_failed'],
        })
        .exactOptional(),
      createdAt: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The timestamp when the sandbox build was created, in ISO 8601 format.',
        }),
      finishedAt: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description:
            'The timestamp when the build succeeded or failed, in ISO 8601 format. Null while the build is pending or running.',
        })
        .exactOptional(),
    })
    .meta({
      description: 'A build that converts a container image into an image that sandboxes can use.',
    }),
})

export const getSandboxGroupsSandboxGroupIdBuildsBuildIdHandler = defineHandler({
  param: z.object({
    buildId: z
      .string()
      .regex(/^sbb-[0-9a-v]{20}$/)
      .meta({
        description: 'The ID of the sandbox build.',
        examples: ['sbb-cph1rs3idesc73a2b2mg'],
      }),
  }),
  response: Paths1sandboxGroups1SandboxGroupId1buildsPostResponses201ContentApplication1jsonSchema,
})

export const deleteSandboxGroupsSandboxGroupIdBuildsBuildIdHandler = defineHandler({
  param: z.object({
    buildId: z
      .string()
      .regex(/^sbb-[0-9a-v]{20}$/)
      .meta({
        description: 'The ID of the sandbox build.',
        examples: ['sbb-cph1rs3idesc73a2b2mg'],
      }),
  }),
})

export const getSandboxGroupsSandboxGroupIdSnapshotsHandler = defineHandler({
  query: z.object({
    ownerId: z.string(),
    name: z.string().exactOptional(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Defaults to 20' })
      .exactOptional(),
    status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .enum(['creating', 'available', 'failed'])
            .meta({ description: "The snapshot's current status." }),
        ),
      )
      .exactOptional(),
  }),
  response: z.array(SandboxSnapshotWithCursorSchema),
})

export const getSandboxGroupsSandboxGroupIdSnapshotsSnapshotIdHandler = defineHandler({
  param: z.object({
    snapshotId: z
      .string()
      .regex(/^snp-[0-9a-v]{20}$/)
      .meta({
        description: 'The ID of the sandbox snapshot.',
        examples: ['snp-cph1rs3idesc73a2b2mg'],
      }),
  }),
  query: z.object({ ownerId: z.string().exactOptional() }),
  response: Paths1sandboxes1SandboxId1snapshotsPostResponses202ContentApplication1jsonSchema,
})

export const deleteSandboxGroupsSandboxGroupIdSnapshotsSnapshotIdHandler = defineHandler({
  param: z.object({
    snapshotId: z
      .string()
      .regex(/^snp-[0-9a-v]{20}$/)
      .meta({
        description: 'The ID of the sandbox snapshot.',
        examples: ['snp-cph1rs3idesc73a2b2mg'],
      }),
  }),
})
