import { t } from 'elysia'

export const CursorSchema = t.String()

export const AuditLogActorSchema = t.Object({
  type: t.UnionEnum(['user', 'rest_api', 'system'], {
    example: 'user',
    description: 'The type of actor that performed the action',
    default: undefined,
  }),
  email: t.Optional(
    t.String({
      example: 'user@example.com',
      description: 'Email address of the actor (if applicable)',
    }),
  ),
  id: t.Optional(
    t.String({
      example: 'usr-123456789',
      description: 'Unique identifier of the actor (if applicable)',
    }),
  ),
})

export const AuditLogSchema = t.Object({
  id: t.String({
    example: 'aud-123456789',
    description: 'Unique identifier for the audit log entry',
  }),
  timestamp: t.Date({
    example: '2023-10-01T12:00:00Z',
    description: 'When the event occurred (ISO 8601 format)',
  }),
  event: t.UnionEnum(
    [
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
    ],
    {
      example: 'CreateServerEvent',
      description: 'The type of event that occurred',
      default: undefined,
    },
  ),
  status: t.UnionEnum(['success', 'error'], {
    example: 'success',
    description: 'The status of the event',
    default: undefined,
  }),
  actor: AuditLogActorSchema,
  metadata: t.Record(t.String(), t.String(), {
    example: { service: 'srv-123456789', field: 'env_vars' },
    description: 'Additional context information about the event',
  }),
})

export const AuditLogWithCursorSchema = t.Object({ cursor: CursorSchema, auditLog: AuditLogSchema })

export const AutoDeploySchema = t.UnionEnum(['yes', 'no'], {
  description:
    "Deprecated: use `autoDeployTrigger` instead. You can't set both `autoDeploy` and `autoDeployTrigger` in the same request.\n\n- `yes` is equivalent to `autoDeployTrigger: commit`.\n- `no` is equivalent to `autoDeployTrigger: off`.\n",
  default: 'yes',
  deprecated: true,
})

export const BuildFilterSchema = t.Object({
  paths: t.Array(t.String()),
  ignoredPaths: t.Array(t.String()),
})

export const NotifySettingSchema = t.UnionEnum(['default', 'notify', 'ignore'], {
  default: undefined,
})

export const RegistryCredentialSummarySchema = t.Object({ id: t.String(), name: t.String() })

export const SuspenderTypeSchema = t.UnionEnum(
  [
    'admin',
    'billing',
    'user',
    'parent_service',
    'stuck_crashlooping',
    'hipaa_enablement',
    'unknown',
  ],
  { default: undefined },
)

export const ServiceTypeSchema = t.UnionEnum(
  ['static_site', 'web_service', 'private_service', 'background_worker', 'cron_job'],
  { default: undefined },
)

export const CidrBlockAndDescriptionSchema = t.Object({
  cidrBlock: t.String(),
  description: t.String({ description: 'User-provided description of the CIDR block' }),
})

export const ResourceSchema = t.Object({ id: t.String(), name: t.String() })

export const PullRequestPreviewsEnabledSchema = t.UnionEnum(['yes', 'no'], {
  description: 'This field has been deprecated. previews.generation should be used in its place.',
  default: 'no',
  deprecated: true,
})

export const PreviewsSchema = t.Object({
  generation: t.Optional(
    t.UnionEnum(['off', 'manual', 'automatic'], {
      description: 'Defaults to "off"',
      default: 'off',
    }),
  ),
})

export const BuildPlanSchema = t.UnionEnum(['starter', 'performance'], { default: 'starter' })

export const RenderSubdomainPolicySchema = t.UnionEnum(['enabled', 'disabled'], {
  description: 'Controls whether render.com subdomains are available for the service',
  default: undefined,
})

export const StaticSiteDetailsSchema = t.Object({
  buildCommand: t.String(),
  ipAllowList: t.Optional(t.Array(CidrBlockAndDescriptionSchema)),
  parentServer: t.Optional(ResourceSchema),
  publishPath: t.String(),
  pullRequestPreviewsEnabled: t.Optional(PullRequestPreviewsEnabledSchema),
  previews: t.Optional(PreviewsSchema),
  url: t.String(),
  buildPlan: BuildPlanSchema,
  renderSubdomainPolicy: t.Optional(RenderSubdomainPolicySchema),
})

export const CacheSchema = t.Object({
  profile: t.UnionEnum(['no-cache', 'origin-controlled', 'origin-controlled-all'], {
    default: 'no-cache',
  }),
})

export const ServiceEnvSchema = t.UnionEnum(
  ['docker', 'elixir', 'go', 'node', 'python', 'ruby', 'rust', 'image'],
  {
    description: 'This field has been deprecated, runtime should be used in its place.',
    deprecated: true,
    default: undefined,
  },
)

export const RegistryCredentialRegistrySchema = t.UnionEnum(
  ['GITHUB', 'GITLAB', 'DOCKER', 'GOOGLE_ARTIFACT', 'AWS_ECR'],
  { description: 'The registry to use this credential with', default: undefined },
)

export const RegistryCredentialSchema = t.Object({
  id: t.String({ description: 'Unique identifier for this credential' }),
  name: t.String({ description: 'Descriptive name for this credential' }),
  registry: RegistryCredentialRegistrySchema,
  username: t.String({ description: 'The username associated with the credential' }),
  updatedAt: t.Date({ description: 'Last updated time for the credential' }),
})

export const DockerDetailsSchema = t.Object({
  dockerCommand: t.String(),
  dockerContext: t.String(),
  dockerfilePath: t.String(),
  preDeployCommand: t.Optional(t.String()),
  registryCredential: t.Optional(RegistryCredentialSchema),
})

export const NativeEnvironmentDetailsSchema = t.Object({
  buildCommand: t.String(),
  startCommand: t.String(),
  preDeployCommand: t.Optional(t.String()),
})

export const EnvSpecificDetailsSchema = t.Union([
  DockerDetailsSchema,
  NativeEnvironmentDetailsSchema,
])

export const MaintenanceModeSchema = t.Object({
  enabled: t.Boolean(),
  uri: t.String({
    description:
      'The page to be served when [maintenance mode](https://render.com/docs/maintenance-mode) is enabled. When empty, the default maintenance mode page is served.',
  }),
})

export const ServerPortSchema = t.Object({
  port: t.Integer({ maximum: 9007199254740991, example: 10000 }),
  protocol: t.UnionEnum(['TCP', 'UDP'], { default: undefined }),
})

export const PlanSchema = t.UnionEnum(
  [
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
  ],
  {
    example: 'starter',
    description:
      "The compute plan to use. Legacy variants (`*_legacy`) identify grandfathered plans no longer offered for new services. Note that base services on any paid compute plan can't create preview instances with the `free` plan.",
    default: undefined,
  },
)

export const RegionSchema = t.UnionEnum(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia'], {
  description: 'Defaults to "oregon"',
  default: 'oregon',
})

export const ServiceRuntimeSchema = t.UnionEnum(
  ['docker', 'elixir', 'go', 'node', 'python', 'ruby', 'rust', 'image'],
  { description: 'Runtime', default: undefined },
)

export const SshAddressSchema = t.String({
  description: 'The SSH address for the service. Only present for services that have SSH enabled.',
})

export const MaxShutdownDelaySecondsSchema = t.Integer({
  minimum: 1,
  maximum: 300,
  description:
    'The maximum amount of time (in seconds) that Render waits for your application process to exit gracefully after sending it a SIGTERM signal.',
  default: 30,
})

export const WebServiceDetailsSchema = t.Object({
  autoscaling: t.Optional(t.Unknown()),
  cache: t.Optional(CacheSchema),
  disk: t.Optional(
    t.Object({
      id: t.Unknown(),
      name: t.String(),
      sizeGB: t.Integer({ maximum: 9007199254740991 }),
      mountPath: t.String(),
    }),
  ),
  env: ServiceEnvSchema,
  envSpecificDetails: EnvSpecificDetailsSchema,
  healthCheckPath: t.String(),
  ipAllowList: t.Optional(t.Array(CidrBlockAndDescriptionSchema)),
  maintenanceMode: t.Optional(MaintenanceModeSchema),
  numInstances: t.Integer({
    maximum: 9007199254740991,
    description:
      'For a *manually* scaled service, this is the number of instances the service is scaled to. DOES NOT indicate the number of running instances for an *autoscaled* service.',
  }),
  openPorts: t.Array(ServerPortSchema),
  parentServer: t.Optional(ResourceSchema),
  plan: PlanSchema,
  pullRequestPreviewsEnabled: t.Optional(PullRequestPreviewsEnabledSchema),
  previews: t.Optional(PreviewsSchema),
  region: RegionSchema,
  runtime: ServiceRuntimeSchema,
  sshAddress: t.Optional(SshAddressSchema),
  url: t.String(),
  buildPlan: BuildPlanSchema,
  maxShutdownDelaySeconds: t.Optional(MaxShutdownDelaySecondsSchema),
  renderSubdomainPolicy: t.Optional(RenderSubdomainPolicySchema),
})

export const PrivateServiceDetailsSchema = t.Object({
  autoscaling: t.Optional(t.Unknown()),
  disk: t.Optional(t.Unknown()),
  env: ServiceEnvSchema,
  envSpecificDetails: EnvSpecificDetailsSchema,
  numInstances: t.Integer({
    maximum: 9007199254740991,
    description:
      'For a *manually* scaled service, this is the number of instances the service is scaled to. DOES NOT indicate the number of running instances for an *autoscaled* service.',
  }),
  openPorts: t.Array(ServerPortSchema),
  parentServer: t.Optional(ResourceSchema),
  plan: PlanSchema,
  pullRequestPreviewsEnabled: t.Optional(PullRequestPreviewsEnabledSchema),
  previews: t.Optional(PreviewsSchema),
  region: RegionSchema,
  runtime: ServiceRuntimeSchema,
  sshAddress: t.Optional(SshAddressSchema),
  url: t.String(),
  buildPlan: BuildPlanSchema,
  maxShutdownDelaySeconds: t.Optional(MaxShutdownDelaySecondsSchema),
})

export const BackgroundWorkerDetailsSchema = t.Object({
  autoscaling: t.Optional(t.Unknown()),
  disk: t.Optional(t.Unknown()),
  env: ServiceEnvSchema,
  envSpecificDetails: EnvSpecificDetailsSchema,
  numInstances: t.Integer({
    maximum: 9007199254740991,
    description:
      'For a *manually* scaled service, this is the number of instances the service is scaled to. DOES NOT indicate the number of running instances for an *autoscaled* service.',
  }),
  parentServer: t.Optional(ResourceSchema),
  plan: PlanSchema,
  pullRequestPreviewsEnabled: t.Optional(PullRequestPreviewsEnabledSchema),
  previews: t.Optional(PreviewsSchema),
  region: RegionSchema,
  runtime: ServiceRuntimeSchema,
  sshAddress: t.Optional(SshAddressSchema),
  buildPlan: BuildPlanSchema,
  maxShutdownDelaySeconds: t.Optional(MaxShutdownDelaySecondsSchema),
})

export const CronJobDetailsSchema = t.Object({
  env: ServiceEnvSchema,
  envSpecificDetails: EnvSpecificDetailsSchema,
  lastSuccessfulRunAt: t.Optional(t.Date()),
  plan: PlanSchema,
  region: RegionSchema,
  runtime: ServiceRuntimeSchema,
  schedule: t.String(),
  buildPlan: BuildPlanSchema,
})

export const ServiceSchema = t.Object({
  id: t.String(),
  buildSourceId: t.Optional(t.Unknown()),
  autoDeploy: AutoDeploySchema,
  autoDeployTrigger: t.Optional(t.Unknown()),
  branch: t.Optional(t.String()),
  buildFilter: t.Optional(BuildFilterSchema),
  createdAt: t.Date(),
  dashboardUrl: t.String({ description: 'The URL to view the service in the Render Dashboard' }),
  environmentId: t.Optional(t.String()),
  imagePath: t.Optional(t.String()),
  name: t.String(),
  notifyOnFail: NotifySettingSchema,
  ownerId: t.String(),
  registryCredential: t.Optional(RegistryCredentialSummarySchema),
  repo: t.Optional(t.String({ example: 'https://github.com/render-examples/flask-hello-world' })),
  rootDir: t.String(),
  slug: t.String(),
  suspended: t.UnionEnum(['suspended', 'not_suspended'], {
    title: 'serviceSuspendedState',
    default: undefined,
  }),
  suspenders: t.Array(SuspenderTypeSchema),
  type: ServiceTypeSchema,
  updatedAt: t.Date(),
  serviceDetails: t.Union([
    StaticSiteDetailsSchema,
    WebServiceDetailsSchema,
    PrivateServiceDetailsSchema,
    BackgroundWorkerDetailsSchema,
    CronJobDetailsSchema,
  ]),
})

export const DeployStatusSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const DeploySchema = t.Object({
  id: t.String(),
  buildId: t.Optional(
    t.String({
      description:
        'The ID of the build this deploy shipped. Only present for deploys of a build from a Build Source.',
    }),
  ),
  commit: t.Optional(
    t.Object({
      id: t.Optional(t.String()),
      message: t.Optional(t.String()),
      createdAt: t.Optional(t.Date()),
    }),
  ),
  image: t.Optional(
    t.Object(
      {
        ref: t.Optional(t.String({ description: 'Image reference used when creating the deploy' })),
        sha: t.Optional(
          t.String({
            description: 'SHA that the image reference was resolved to when creating the deploy',
          }),
        ),
        registryCredential: t.Optional(
          t.String({ description: 'Name of credential used to pull the image, if provided' }),
        ),
      },
      {
        description:
          'Image information used when creating the deploy. Not present for Git-backed deploys',
      },
    ),
  ),
  status: t.Optional(DeployStatusSchema),
  trigger: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  startedAt: t.Optional(t.Date()),
  finishedAt: t.Optional(t.Date()),
  createdAt: t.Optional(t.Date()),
  updatedAt: t.Optional(t.Date()),
})

export const DeployWithCursorSchema = t.Object({
  deploy: t.Optional(DeploySchema),
  cursor: t.Optional(CursorSchema),
})

export const DeployListSchema = t.Array(DeployWithCursorSchema)

export const WorkflowVersionWithCursorSchema = t.Object({
  workflowVersion: t.Unknown(),
  cursor: CursorSchema,
})

export const WorkflowWithCursorSchema = t.Object({ workflow: t.Unknown(), cursor: CursorSchema })

export const TaskWithCursorSchema = t.Object({ task: t.Unknown(), cursor: CursorSchema })

export const ServiceAndDeploySchema = t.Object({
  service: t.Optional(ServiceSchema),
  deployId: t.Optional(t.String()),
})

export const DedicatedIPStatusSchema = t.UnionEnum(
  ['UNKNOWN', 'CREATING', 'PENDING', 'RUNNING', 'FAILED', 'DELETING', 'DELETED'],
  { description: 'Current status of a dedicated IP set.', default: undefined },
)

export const DedicatedIPSchema = t.Object({
  id: t.String({ description: 'Unique identifier for this dedicated IP set.' }),
  name: t.String({ description: 'Descriptive name for this dedicated IP set.' }),
  description: t.String({ description: 'Free-form description for this dedicated IP set.' }),
  ownerId: t.String({ description: 'The ID of the workspace that owns this dedicated IP set.' }),
  region: RegionSchema,
  environmentIds: t.Array(t.String(), {
    description:
      'Environments this dedicated IP set applies to. If empty, it applies to all services in the workspace within its region.\n',
  }),
  ips: t.Array(t.String(), {
    description: 'The IPv4 addresses assigned to this dedicated IP set.\n',
  }),
  status: DedicatedIPStatusSchema,
  createdAt: t.Date({ description: 'Time the dedicated IP set was created.' }),
  updatedAt: t.Optional(t.Date({ description: 'Time the dedicated IP set was last updated.' })),
})

export const DedicatedIPPOSTSchema = t.Object(
  {
    name: t.String({ description: 'Name for the dedicated IP set.' }),
    description: t.Optional(
      t.String({ description: 'Free-form description for the dedicated IP set.' }),
    ),
    ownerId: t.String({
      description: 'The ID of the workspace that will own this dedicated IP set.',
    }),
    region: RegionSchema,
    environmentIds: t.Optional(
      t.Array(t.String(), {
        description:
          'Environments to scope the dedicated IP set to. If omitted or empty, it applies to all services in the workspace within its region.\n',
      }),
    ),
  },
  { description: 'Input for creating a dedicated IP set.' },
)

export const DedicatedIPPATCHSchema = t.Object(
  {
    name: t.Optional(t.String()),
    description: t.Optional(t.String()),
    environmentIds: t.Optional(t.Array(t.String())),
  },
  {
    description:
      'Input for updating a dedicated IP set. All fields are optional. Omitted fields are left unchanged. Provide `environmentIds: []` to switch from environment-scoped to workspace-scoped.\n',
  },
)

export const ImageSchema = t.Object({
  ownerId: t.String({
    description:
      'The ID of the owner for this image. This should match the owner of the service as well as the owner of any specified registry credential.',
  }),
  registryCredentialId: t.Optional(
    t.String({
      description:
        'Optional reference to the registry credential passed to the image repository to retrieve this image.',
    }),
  ),
  imagePath: t.String({
    description: 'Path to the image used for this server (e.g docker.io/library/nginx:latest).',
  }),
})

export const DockerDetailsPATCHSchema = t.Object({
  dockerCommand: t.Optional(t.String()),
  dockerContext: t.Optional(t.String()),
  dockerfilePath: t.Optional(t.String()),
  registryCredentialId: t.Optional(
    t.String({
      description:
        'Optional reference to the registry credential for this build. Omit the field to leave the stored credential unchanged; send an empty string to clear it.',
    }),
  ),
})

export const NativeEnvironmentDetailsPATCHSchema = t.Object({
  buildCommand: t.Optional(t.String()),
  startCommand: t.Optional(t.String()),
})

export const EnvSpecificDetailsPATCHSchema = t.Union([
  DockerDetailsPATCHSchema,
  NativeEnvironmentDetailsPATCHSchema,
])

export const DockerDetailsPOSTSchema = t.Object({
  dockerCommand: t.Optional(t.String()),
  dockerContext: t.Optional(t.String()),
  dockerfilePath: t.Optional(t.String({ description: 'Defaults to "./Dockerfile"' })),
  registryCredentialId: t.Optional(t.String()),
})

export const NativeEnvironmentDetailsPOSTSchema = t.Object(
  { buildCommand: t.String(), startCommand: t.String() },
  { description: 'Fields for native environment (runtime) services' },
)

export const EnvSpecificDetailsPOSTSchema = t.Union([
  DockerDetailsPOSTSchema,
  NativeEnvironmentDetailsPOSTSchema,
])

export const ServiceDiskSchema = t.Object({
  name: t.String(),
  mountPath: t.String(),
  sizeGB: t.Optional(
    t.Integer({ minimum: 1, maximum: 9007199254740991, description: 'Defaults to 1' }),
  ),
})

export const DiskWithCursorSchema = t.Object({ disk: t.Unknown(), cursor: CursorSchema })

export const InstanceIdSchema = t.String({
  description:
    "When a service with a disk is scaled, the instanceId is used to identify the instance that the disk is attached to. Each instance's disks get their own snapshots, and can be restored separately.",
})

export const DiskSnapshotSchema = t.Object({
  createdAt: t.Optional(t.Date()),
  snapshotKey: t.Optional(t.String()),
  instanceId: t.Optional(InstanceIdSchema),
})

export const SnapshotRestorePOSTSchema = t.Object({
  snapshotKey: t.String(),
  instanceId: t.Optional(InstanceIdSchema),
})

export const ServiceWithCursorSchema = t.Object({ service: ServiceSchema, cursor: CursorSchema })

export const ServiceListSchema = t.Array(ServiceWithCursorSchema)

export const HeaderInputSchema = t.Object({
  path: t.String({
    example: '/static/*',
    description:
      'The request path to add the header to. Wildcards will cause headers to be applied to all matching paths.',
  }),
  name: t.String({ example: 'Cache-Control', description: 'Header name' }),
  value: t.String({ example: 'public, max-age=604800', description: 'Header value' }),
})

export const RouteTypeSchema = t.UnionEnum(['redirect', 'rewrite'], { default: undefined })

export const RoutePostSchema = t.Object({
  type: RouteTypeSchema,
  source: t.String({ example: '/:bar/foo' }),
  destination: t.String({ example: '/foo/:bar' }),
  priority: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Redirect and Rewrite Rules are applied in priority order starting at 0. Defaults to last in the priority list.',
    }),
  ),
})

export const StaticSiteDetailsPOSTSchema = t.Object({
  buildCommand: t.Optional(t.String()),
  headers: t.Optional(t.Array(HeaderInputSchema)),
  publishPath: t.Optional(t.String({ description: 'Defaults to "public"' })),
  pullRequestPreviewsEnabled: t.Optional(PullRequestPreviewsEnabledSchema),
  previews: t.Optional(PreviewsSchema),
  routes: t.Optional(t.Array(RoutePostSchema)),
  renderSubdomainPolicy: t.Optional(RenderSubdomainPolicySchema),
  ipAllowList: t.Optional(t.Array(CidrBlockAndDescriptionSchema)),
})

export const WebServiceDetailsPOSTSchema = t.Object({
  buildSourceId: t.Optional(t.Unknown()),
  autoscaling: t.Optional(t.Unknown()),
  disk: t.Optional(ServiceDiskSchema),
  env: t.Optional(ServiceEnvSchema),
  runtime: t.Optional(ServiceRuntimeSchema),
  envSpecificDetails: t.Optional(EnvSpecificDetailsPOSTSchema),
  healthCheckPath: t.Optional(t.String()),
  maintenanceMode: t.Optional(MaintenanceModeSchema),
  numInstances: t.Optional(
    t.Integer({ minimum: 1, maximum: 9007199254740991, description: 'Defaults to 1' }),
  ),
  plan: t.Optional(PlanSchema),
  preDeployCommand: t.Optional(t.String()),
  pullRequestPreviewsEnabled: t.Optional(PullRequestPreviewsEnabledSchema),
  previews: t.Optional(PreviewsSchema),
  region: t.Optional(RegionSchema),
  maxShutdownDelaySeconds: t.Optional(MaxShutdownDelaySecondsSchema),
  renderSubdomainPolicy: t.Optional(RenderSubdomainPolicySchema),
  ipAllowList: t.Optional(t.Array(CidrBlockAndDescriptionSchema)),
})

export const PaidPlanSchema = t.UnionEnum(
  [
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
  ],
  { description: 'Defaults to `0.5c-512mb` when creating a new service.', default: '0.5c-512mb' },
)

export const PrivateServiceDetailsPOSTSchema = t.Object({
  buildSourceId: t.Optional(t.Unknown()),
  autoscaling: t.Optional(t.Unknown()),
  disk: t.Optional(ServiceDiskSchema),
  env: t.Optional(ServiceEnvSchema),
  runtime: t.Optional(ServiceRuntimeSchema),
  envSpecificDetails: t.Optional(EnvSpecificDetailsPOSTSchema),
  numInstances: t.Optional(
    t.Integer({ minimum: 1, maximum: 9007199254740991, description: 'Defaults to 1', default: 1 }),
  ),
  plan: t.Optional(PaidPlanSchema),
  preDeployCommand: t.Optional(t.String()),
  pullRequestPreviewsEnabled: t.Optional(PullRequestPreviewsEnabledSchema),
  previews: t.Optional(PreviewsSchema),
  region: t.Optional(RegionSchema),
  maxShutdownDelaySeconds: t.Optional(MaxShutdownDelaySecondsSchema),
})

export const BackgroundWorkerDetailsPOSTSchema = t.Object({
  buildSourceId: t.Optional(t.Unknown()),
  autoscaling: t.Optional(t.Unknown()),
  disk: t.Optional(ServiceDiskSchema),
  env: t.Optional(ServiceEnvSchema),
  runtime: t.Optional(ServiceRuntimeSchema),
  envSpecificDetails: t.Optional(EnvSpecificDetailsPOSTSchema),
  numInstances: t.Optional(
    t.Integer({ minimum: 1, maximum: 9007199254740991, description: 'Defaults to 1', default: 1 }),
  ),
  plan: t.Optional(PaidPlanSchema),
  preDeployCommand: t.Optional(t.String()),
  pullRequestPreviewsEnabled: t.Optional(PullRequestPreviewsEnabledSchema),
  previews: t.Optional(PreviewsSchema),
  region: t.Optional(RegionSchema),
  maxShutdownDelaySeconds: t.Optional(MaxShutdownDelaySecondsSchema),
})

export const CronJobDetailsPOSTSchema = t.Object({
  buildSourceId: t.Optional(t.Unknown()),
  env: t.Optional(ServiceEnvSchema),
  runtime: t.Optional(ServiceRuntimeSchema),
  envSpecificDetails: t.Optional(EnvSpecificDetailsSchema),
  plan: t.Optional(PaidPlanSchema),
  region: t.Optional(RegionSchema),
  schedule: t.String(),
})

export const ServicePOSTSchema = t.Object({
  type: ServiceTypeSchema,
  name: t.String({ description: "The service's name. Must be unique within the workspace." }),
  ownerId: t.String({
    description:
      "The ID of the workspace the service belongs to. Obtain your workspace's ID from its Settings page in the Render Dashboard.",
  }),
  repo: t.Optional(
    t.String({
      example: 'https://github.com/render-examples/flask-hello-world',
      description:
        "The service's repository URL. Do not specify a branch in this string (use the `branch` parameter instead).",
    }),
  ),
  autoDeploy: t.Optional(AutoDeploySchema),
  autoDeployTrigger: t.Optional(
    t.UnionEnum(['commit', 'off', 'checksPass'], {
      description:
        "Controls autodeploy behavior.\n\n- `commit`: Deploy each time a commit is pushed to the service's linked branch.\n- `checksPass`: Deploy each time a commit is pushed to the linked branch, but only after the commit's CI checks pass.\n- `off`: Disable autodeploys.\n",
      default: undefined,
    }),
  ),
  branch: t.Optional(
    t.String({
      description:
        "The repo branch to pull, build, and deploy. If omitted, uses the repository's default branch.",
    }),
  ),
  image: t.Optional(ImageSchema),
  buildFilter: t.Optional(BuildFilterSchema),
  rootDir: t.Optional(t.String()),
  envVars: t.Optional(t.Unknown()),
  secretFiles: t.Optional(t.Array(t.Unknown())),
  environmentId: t.Optional(
    t.String({
      description:
        "The ID of the environment the service belongs to, if any. Obtain an environment's ID from its Settings page in the Render Dashboard.",
    }),
  ),
  serviceDetails: t.Optional(
    t.Union([
      StaticSiteDetailsPOSTSchema,
      WebServiceDetailsPOSTSchema,
      PrivateServiceDetailsPOSTSchema,
      BackgroundWorkerDetailsPOSTSchema,
      CronJobDetailsPOSTSchema,
    ]),
  ),
})

export const StaticSiteDetailsPATCHSchema = t.Object({
  buildCommand: t.Optional(t.String()),
  publishPath: t.Optional(t.String()),
  pullRequestPreviewsEnabled: t.Optional(PullRequestPreviewsEnabledSchema),
  previews: t.Optional(PreviewsSchema),
  renderSubdomainPolicy: t.Optional(RenderSubdomainPolicySchema),
  ipAllowList: t.Optional(t.Array(CidrBlockAndDescriptionSchema)),
})

export const WebServiceDetailsPATCHSchema = t.Object({
  envSpecificDetails: t.Optional(EnvSpecificDetailsPATCHSchema),
  healthCheckPath: t.Optional(t.String()),
  maintenanceMode: t.Optional(MaintenanceModeSchema),
  plan: t.Optional(PlanSchema),
  preDeployCommand: t.Optional(t.String()),
  pullRequestPreviewsEnabled: t.Optional(PullRequestPreviewsEnabledSchema),
  previews: t.Optional(PreviewsSchema),
  runtime: t.Optional(ServiceRuntimeSchema),
  maxShutdownDelaySeconds: t.Optional(MaxShutdownDelaySecondsSchema),
  renderSubdomainPolicy: t.Optional(RenderSubdomainPolicySchema),
  ipAllowList: t.Optional(t.Array(CidrBlockAndDescriptionSchema)),
  cache: t.Optional(CacheSchema),
})

export const PrivateServiceDetailsPATCHSchema = t.Object({
  envSpecificDetails: t.Optional(EnvSpecificDetailsPATCHSchema),
  plan: t.Optional(PaidPlanSchema),
  preDeployCommand: t.Optional(t.String()),
  pullRequestPreviewsEnabled: t.Optional(PullRequestPreviewsEnabledSchema),
  previews: t.Optional(PreviewsSchema),
  runtime: t.Optional(ServiceRuntimeSchema),
  maxShutdownDelaySeconds: t.Optional(MaxShutdownDelaySecondsSchema),
})

export const BackgroundWorkerDetailsPATCHSchema = t.Object({
  envSpecificDetails: t.Optional(EnvSpecificDetailsPATCHSchema),
  plan: t.Optional(PaidPlanSchema),
  preDeployCommand: t.Optional(t.String()),
  pullRequestPreviewsEnabled: t.Optional(PullRequestPreviewsEnabledSchema),
  previews: t.Optional(PreviewsSchema),
  runtime: t.Optional(ServiceRuntimeSchema),
  maxShutdownDelaySeconds: t.Optional(MaxShutdownDelaySecondsSchema),
})

export const CronJobDetailsPATCHSchema = t.Object({
  envSpecificDetails: t.Optional(EnvSpecificDetailsPATCHSchema),
  plan: t.Optional(PaidPlanSchema),
  schedule: t.Optional(t.String()),
  runtime: t.Optional(ServiceRuntimeSchema),
})

export const ServicePATCHSchema = t.Object({
  buildSourceId: t.Optional(t.Unknown()),
  autoDeploy: t.Optional(AutoDeploySchema),
  autoDeployTrigger: t.Optional(t.Unknown()),
  repo: t.Optional(t.String()),
  branch: t.Optional(t.String()),
  image: t.Optional(ImageSchema),
  name: t.Optional(t.String()),
  buildFilter: t.Optional(BuildFilterSchema),
  rootDir: t.Optional(t.String()),
  serviceDetails: t.Optional(
    t.Union([
      StaticSiteDetailsPATCHSchema,
      WebServiceDetailsPATCHSchema,
      PrivateServiceDetailsPATCHSchema,
      BackgroundWorkerDetailsPATCHSchema,
      CronJobDetailsPATCHSchema,
    ]),
  ),
})

export const EnvVarValueSchema = t.Object({ value: t.String() })

export const EnvVarGenerateValueSchema = t.Object({ generateValue: t.Boolean() })

export const AddUpdateEnvVarInputSchema = t.Union([EnvVarValueSchema, EnvVarGenerateValueSchema])

export const PreviewInputSchema = t.Object({
  imagePath: t.String({
    example: 'docker.io/library/nginx:latest',
    description:
      "Must be either a full URL or the relative path to an image. If a relative path, Render uses the base service's image URL as its root. For example, if the base service's image URL is `docker.io/library/nginx:latest`, then valid values are: `docker.io/library/nginx:<any tag or SHA>`, `library/nginx:<any tag or SHA>`, or `nginx:<any tag or SHA>`. Note that the path must match (only the tag or SHA can vary).",
  }),
  name: t.Optional(
    t.String({
      example: 'preview',
      description:
        "A name for the service preview instance. If not specified, Render generates the name using the base service's name and the specified tag or SHA.",
    }),
  ),
  plan: t.Optional(PlanSchema),
})

export const HeaderSchema = t.Object({
  id: t.String(),
  path: t.String(),
  name: t.String(),
  value: t.String(),
})

export const NotificationOverrideWithCursorSchema = t.Object({
  override: t.Object({
    serviceId: t.String(),
    previewNotificationsEnabled: t.Unknown(),
    notificationsToSend: t.Unknown(),
  }),
  cursor: CursorSchema,
})

export const OwnerSchema = t.Object({
  id: t.String(),
  name: t.String(),
  email: t.String(),
  ipAllowList: t.Optional(t.Array(CidrBlockAndDescriptionSchema)),
  twoFactorAuthEnabled: t.Optional(
    t.Boolean({
      description:
        'Whether two-factor authentication is enabled for the owner. Only present if `type` is `user`.',
    }),
  ),
  type: t.UnionEnum(['user', 'team'], { default: undefined }),
})

export const TeamMemberRoleSchema = t.UnionEnum(
  ['ADMIN', 'DEVELOPER', 'WORKSPACE_CONTRIBUTOR', 'WORKSPACE_BILLING', 'WORKSPACE_VIEWER'],
  {
    example: 'DEVELOPER',
    description: "The member's workspace role. Values are always returned in uppercase.",
    default: undefined,
  },
)

export const TeamMemberSchema = t.Object({
  userId: t.String(),
  name: t.String(),
  email: t.String(),
  status: t.UnionEnum(['active', 'inactive'], { default: undefined }),
  role: TeamMemberRoleSchema,
  mfaEnabled: t.Boolean(),
})

export const TeamMembersSchema = t.Array(TeamMemberSchema)

export const OwnerWithCursorSchema = t.Object({
  owner: t.Optional(OwnerSchema),
  cursor: t.Optional(CursorSchema),
})

export const RouteSchema = t.Object({
  id: t.String(),
  type: RouteTypeSchema,
  source: t.String(),
  destination: t.String(),
  priority: t.Integer({
    maximum: 9007199254740991,
    description: 'Redirect and Rewrite Rules are applied in priority order starting at 0',
  }),
})

export const HeaderWithCursorSchema = t.Object({ header: HeaderSchema, cursor: t.String() })

export const RouteWithCursorSchema = t.Object({ route: RouteSchema, cursor: t.String() })

export const RoutePatchSchema = t.Object({
  priority: t.Integer({
    maximum: 9007199254740991,
    description:
      'Redirect and Rewrite Rules are applied in priority order starting at 0. Moves this route to the specified priority and adjusts other route priorities accordingly.',
  }),
})

export const RoutePutSchema = t.Object({
  type: RouteTypeSchema,
  source: t.String({ example: '/:bar/foo' }),
  destination: t.String({ example: '/foo/:bar' }),
})

export const ServiceTypeShortSchema = t.UnionEnum(['static', 'web', 'pserv', 'worker', 'cron'], {
  default: undefined,
})

export const EnvVarSchema = t.Object({ key: t.String(), value: t.String() })

export const EnvVarWithCursorSchema = t.Object({ envVar: EnvVarSchema, cursor: CursorSchema })

export const CustomDomainSchema = t.Object({
  id: t.String(),
  name: t.String(),
  domainType: t.UnionEnum(['apex', 'subdomain'], { default: undefined }),
  publicSuffix: t.String(),
  redirectForName: t.String(),
  verificationStatus: t.UnionEnum(['verified', 'unverified'], { default: undefined }),
  createdAt: t.Date(),
  server: t.Optional(t.Object({ id: t.Optional(t.String()), name: t.Optional(t.String()) })),
})

export const CustomDomainWithCursorSchema = t.Object({
  customDomain: CustomDomainSchema,
  cursor: CursorSchema,
})

export const ErrorSchema = t.Object({
  id: t.Optional(t.String()),
  message: t.Optional(t.String()),
  code: t.Optional(
    t.String({
      description:
        'A stable, machine-readable identifier present on specific errors that clients can handle specially. Each endpoint documents the codes it can return. The errorCode schema lists the full vocabulary of codes.',
    }),
  ),
})

export const ErrorCodeSchema = t.UnionEnum(
  [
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
  ],
  {
    description:
      'The machine-readable codes that can appear in the error object\'s "code" field. The field is a plain string so new codes are not breaking changes; this vocabulary exists so generated clients get typed constants. OpenAPI cannot deprecate individual enum values, so deprecation notes live in x-enum-descriptions.',
    default: undefined,
  },
)

export const KeyValuePlanSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const MaxmemoryPolicySchema = t.UnionEnum(
  [
    'noeviction',
    'allkeys_lfu',
    'allkeys_lru',
    'allkeys_random',
    'volatile_lfu',
    'volatile_lru',
    'volatile_random',
    'volatile_ttl',
  ],
  { description: 'The eviction policy for the Key Value instance', default: undefined },
)

export const PersistenceModeSchema = t.UnionEnum(['journal_snapshot', 'snapshot', 'off'], {
  description:
    "The persistence mode for the Key Value instance. The default for paid instances is journal_snapshot (both journaling and snapshots). Only turn off persistence if you're using this Key Value instance as a cache and are okay with losing data. Free instances do not have persistence.",
  default: undefined,
})

export const KeyValuePOSTInputSchema = t.Object(
  {
    name: t.String({ description: 'The name of the Key Value instance' }),
    ownerId: t.String({ description: 'The ID of the owner of the Key Value instance' }),
    plan: KeyValuePlanSchema,
    region: t.Optional(RegionSchema),
    environmentId: t.Optional(t.String()),
    maxmemoryPolicy: t.Optional(MaxmemoryPolicySchema),
    persistenceMode: t.Optional(PersistenceModeSchema),
    ipAllowList: t.Optional(t.Array(CidrBlockAndDescriptionSchema)),
  },
  { description: 'Input type for creating a Key Value instance' },
)

export const KeyValuePATCHInputSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'The name of the Key Value instance' })),
    plan: t.Optional(KeyValuePlanSchema),
    maxmemoryPolicy: t.Optional(MaxmemoryPolicySchema),
    persistenceMode: t.Optional(PersistenceModeSchema),
    ipAllowList: t.Optional(t.Array(CidrBlockAndDescriptionSchema)),
  },
  { description: 'Input type for updating a Key Value instance' },
)

export const DatabaseStatusSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const KeyValueOptionsSchema = t.Object(
  { maxmemoryPolicy: t.Optional(t.String()), persistenceMode: t.Optional(PersistenceModeSchema) },
  { description: 'Options for a Key Value instance' },
)

export const KeyValueSchema = t.Object(
  {
    id: t.String({ description: 'The ID of the Key Value instance' }),
    createdAt: t.Date({ description: 'The creation time of the Key Value instance' }),
    updatedAt: t.Date({ description: 'The last updated time of the Key Value instance' }),
    status: DatabaseStatusSchema,
    region: RegionSchema,
    plan: KeyValuePlanSchema,
    name: t.String({ description: 'The name of the Key Value instance' }),
    owner: OwnerSchema,
    options: KeyValueOptionsSchema,
    ipAllowList: t.Array(CidrBlockAndDescriptionSchema, {
      description: 'The IP allow list for the Key Value instance',
    }),
    environmentId: t.Optional(
      t.String({
        description: 'The ID of the environment the Key Value instance is associated with',
      }),
    ),
    version: t.String({ description: 'The version of Key Value' }),
    dashboardUrl: t.String({
      description: 'The URL to view the Key Value instance in the Render Dashboard',
    }),
  },
  { description: 'A Key Value instance' },
)

export const KeyValueWithCursorSchema = t.Object({ keyValue: KeyValueSchema, cursor: CursorSchema })

export const KeyValueDetailSchema = t.Object(
  {
    id: t.String({ description: 'The ID of the Key Value instance' }),
    createdAt: t.Date({ description: 'The creation time of the Key Value instance' }),
    updatedAt: t.Date({ description: 'The last updated time of the Key Value instance' }),
    status: DatabaseStatusSchema,
    region: RegionSchema,
    plan: KeyValuePlanSchema,
    name: t.String({ description: 'The name of the Key Value instance' }),
    owner: OwnerSchema,
    options: KeyValueOptionsSchema,
    ipAllowList: t.Array(CidrBlockAndDescriptionSchema, {
      description: 'The IP allow list for the Key Value instance',
    }),
    environmentId: t.Optional(
      t.String({
        description: 'The ID of the environment the Key Value instance is associated with',
      }),
    ),
    version: t.String({ description: 'The version of Key Value' }),
    maintenance: t.Optional(t.Unknown()),
  },
  { description: 'A Key Value instance' },
)

export const KeyValueConnectionInfoSchema = t.Object(
  {
    internalConnectionString: t.String({
      description: 'The connection string to use from within Render',
    }),
    externalConnectionString: t.String({
      description: 'The connection string to use from outside Render',
    }),
    cliCommand: t.String({
      description: 'The CLI (redis-cli or valkey-cli) command to connect to the Key Value instance',
    }),
  },
  { description: 'A Key Value instance' },
)

export const RedisPlanSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const RedisPOSTInputSchema = t.Object(
  {
    name: t.String({ description: 'The name of the Redis instance' }),
    ownerId: t.String({ description: 'The ID of the owner of the Redis instance' }),
    plan: RedisPlanSchema,
    region: t.Optional(RegionSchema),
    environmentId: t.Optional(t.String()),
    maxmemoryPolicy: t.Optional(MaxmemoryPolicySchema),
    persistenceMode: t.Optional(PersistenceModeSchema),
    ipAllowList: t.Optional(t.Array(CidrBlockAndDescriptionSchema)),
  },
  { description: 'Input type for creating a Redis instance' },
)

export const RedisPATCHInputSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'The name of the Redis instance' })),
    plan: t.Optional(RedisPlanSchema),
    maxmemoryPolicy: t.Optional(MaxmemoryPolicySchema),
    persistenceMode: t.Optional(PersistenceModeSchema),
    ipAllowList: t.Optional(t.Array(CidrBlockAndDescriptionSchema)),
  },
  { description: 'Input type for updating a Redis instance' },
)

export const RedisOptionsSchema = t.Object(
  { maxmemoryPolicy: t.Optional(t.String()), persistenceMode: t.Optional(PersistenceModeSchema) },
  { description: 'Options for a Redis instance' },
)

export const RedisSchema = t.Object(
  {
    id: t.String({ description: 'The ID of the Redis instance' }),
    createdAt: t.Date({ description: 'The creation time of the Redis instance' }),
    updatedAt: t.Date({ description: 'The last updated time of the Redis instance' }),
    status: DatabaseStatusSchema,
    region: RegionSchema,
    plan: RedisPlanSchema,
    name: t.String({ description: 'The name of the Redis instance' }),
    owner: OwnerSchema,
    options: RedisOptionsSchema,
    ipAllowList: t.Array(CidrBlockAndDescriptionSchema, {
      description: 'The IP allow list for the Redis instance',
    }),
    environmentId: t.Optional(
      t.String({ description: 'The ID of the environment the Redis instance is associated with' }),
    ),
    version: t.String({ description: 'The version of Redis' }),
    dashboardUrl: t.String({
      description: 'The URL to view the Redis instance in the Render Dashboard',
    }),
  },
  { description: 'A Redis instance' },
)

export const RedisWithCursorSchema = t.Object({ redis: RedisSchema, cursor: CursorSchema })

export const RedisDetailSchema = t.Object(
  {
    id: t.String({ description: 'The ID of the Redis instance' }),
    createdAt: t.Date({ description: 'The creation time of the Redis instance' }),
    updatedAt: t.Date({ description: 'The last updated time of the Redis instance' }),
    status: DatabaseStatusSchema,
    region: RegionSchema,
    plan: RedisPlanSchema,
    name: t.String({ description: 'The name of the Redis instance' }),
    owner: OwnerSchema,
    options: RedisOptionsSchema,
    ipAllowList: t.Array(CidrBlockAndDescriptionSchema, {
      description: 'The IP allow list for the Redis instance',
    }),
    environmentId: t.Optional(
      t.String({ description: 'The ID of the environment the Redis instance is associated with' }),
    ),
    version: t.String({ description: 'The version of Redis' }),
    maintenance: t.Optional(
      t.Object({
        id: t.Unknown(),
        type: t.String(),
        scheduledAt: t.Date(),
        pendingMaintenanceBy: t.Optional(
          t.Date({
            description:
              'If present, the maintenance run cannot be scheduled for later than this date-time.',
          }),
        ),
        state: t.Unknown(),
      }),
    ),
  },
  { description: 'A Redis instance' },
)

export const RedisConnectionInfoSchema = t.Object(
  {
    internalConnectionString: t.String({
      description: 'The connection string to use from within Render',
    }),
    externalConnectionString: t.String({
      description: 'The connection string to use from outside Render',
    }),
    redisCLICommand: t.String({
      description: 'The Redis CLI command to connect to the Redis instance',
    }),
  },
  { description: 'A Redis instance' },
)

export const DeployModeSchema = t.UnionEnum(['deploy_only', 'build_and_deploy'], {
  description:
    'Controls deployment behavior when triggering a deploy.\n\n- `deploy_only`: Deploy the last successful build without rebuilding (minimizes downtime)\n- `build_and_deploy`: Build new code and deploy it (default behavior when not specified)\n\n**Note:** `deployMode` cannot be combined with `buildId`. `deploy_only` cannot be combined with\n`commitId`, `imageUrl`, or `clearCache`, as those are build related fields.\n',
  default: 'build_and_deploy',
})

export const ProjectSchema = t.Object(
  {
    id: t.String({ description: 'The ID of the project' }),
    createdAt: t.Date(),
    updatedAt: t.Date(),
    name: t.String({ description: 'The name of the project' }),
    owner: OwnerSchema,
    environmentIds: t.Array(t.String({ description: 'The ID of the environment' }), {
      description: 'The environments associated with the project',
    }),
  },
  { description: 'A project is a collection of environments' },
)

export const ProjectWithCursorSchema = t.Object({ project: ProjectSchema, cursor: CursorSchema })

export const ProtectedStatusSchema = t.UnionEnum(['unprotected', 'protected'], {
  description:
    'Indicates whether an environment is `unprotected` or `protected`. Only admin users can perform destructive actions in `protected` environments.',
  default: undefined,
})

export const NetworkIsolationEnabledSchema = t.Boolean({
  description: 'Indicates whether network connections across environments are allowed.',
})

export const ProjectPOSTEnvironmentInputSchema = t.Object({
  name: t.String(),
  protectedStatus: t.Optional(ProtectedStatusSchema),
  networkIsolationEnabled: t.Optional(NetworkIsolationEnabledSchema),
  ipAllowList: t.Optional(t.Array(CidrBlockAndDescriptionSchema)),
})

export const ProjectPOSTInputSchema = t.Object({
  name: t.String({ description: 'The name of the project' }),
  ownerId: t.String({ description: 'The ID of the owner that the project belongs to' }),
  environments: t.Array(ProjectPOSTEnvironmentInputSchema, {
    description: 'The environments to create when creating the project',
  }),
})

export const ProjectPATCHInputSchema = t.Object(
  { name: t.Optional(t.String()) },
  { description: 'Input type for updating a project' },
)

export const EnvironmentPOSTInputSchema = t.Object({
  name: t.String(),
  projectId: t.String(),
  protectedStatus: t.Optional(ProtectedStatusSchema),
  networkIsolationEnabled: t.Optional(NetworkIsolationEnabledSchema),
  ipAllowList: t.Optional(t.Array(CidrBlockAndDescriptionSchema)),
})

export const EnvironmentResourcesPOSTInputSchema = t.Object({
  resourceIds: t.Array(
    t.String({
      description: 'The ID of an env group, a service, a Postgres database, or a Redis instance',
    }),
  ),
})

export const EnvironmentPATCHInputSchema = t.Object({
  name: t.Optional(t.String()),
  networkIsolationEnabled: t.Optional(NetworkIsolationEnabledSchema),
  protectedStatus: t.Optional(ProtectedStatusSchema),
  ipAllowList: t.Optional(t.Array(CidrBlockAndDescriptionSchema)),
})

export const EnvironmentSchema = t.Object({
  id: t.String(),
  name: t.String(),
  projectId: t.String(),
  databasesIds: t.Array(t.String()),
  ipAllowList: t.Optional(t.Array(CidrBlockAndDescriptionSchema)),
  redisIds: t.Array(t.String()),
  serviceIds: t.Array(t.String()),
  envGroupIds: t.Array(t.String()),
  protectedStatus: ProtectedStatusSchema,
  networkIsolationEnabled: NetworkIsolationEnabledSchema,
})

export const EnvironmentWithCursorSchema = t.Object(
  { environment: EnvironmentSchema, cursor: CursorSchema },
  { description: 'An environment with a cursor' },
)

export const EnvGroupPOSTInputSchema = t.Object({
  name: t.String(),
  ownerId: t.String(),
  envVars: t.Unknown(),
  secretFiles: t.Optional(t.Array(t.Unknown())),
  serviceIds: t.Optional(
    t.Array(t.String({ description: 'List of serviceIds to link the envGroup to' })),
  ),
  environmentId: t.Optional(t.String()),
})

export const EnvGroupPATCHInputSchema = t.Object({ name: t.String() })

export const EnvGroupLinkSchema = t.Object({
  id: t.String(),
  name: t.String(),
  type: ServiceTypeShortSchema,
})

export const EnvGroupMetaSchema = t.Object({
  id: t.String(),
  name: t.String(),
  ownerId: t.String(),
  createdAt: t.Date(),
  updatedAt: t.Date(),
  serviceLinks: t.Array(EnvGroupLinkSchema, {
    description: 'List of serviceIds linked to the envGroup',
  }),
  environmentId: t.Optional(t.String()),
})

export const SecretFileSchema = t.Object({ name: t.String(), content: t.String() })

export const EnvGroupSchema = t.Intersect([
  EnvGroupMetaSchema,
  t.Object({
    envVars: t.Optional(
      t.Array(EnvVarSchema, {
        description:
          "Omitted if the caller doesn't have the permission to read the environment group's secret values.",
      }),
    ),
    secretFiles: t.Optional(
      t.Array(SecretFileSchema, {
        description:
          "Omitted if the caller doesn't have the permission to read the environment group's secret values.",
      }),
    ),
  }),
])

export const SecretFileWithCursorSchema = t.Object({
  secretFile: SecretFileSchema,
  cursor: CursorSchema,
})

export const ReadReplicaInputSchema = t.Object({
  name: t.String({ description: 'The display name of the replica instance.' }),
})

export const ReadReplicasInputSchema = t.Array(ReadReplicaInputSchema)

export const PostgresVersionSchema = t.UnionEnum(['11', '12', '13', '14', '15', '16', '17', '18'], {
  description: 'The PostgreSQL version',
  default: undefined,
})

export const PostgresPOSTInputSchema = t.Object(
  {
    databaseName: t.Optional(t.String({ default: 'randomly generated' })),
    databaseUser: t.Optional(t.String({ default: 'randomly generated' })),
    datadogAPIKey: t.Optional(
      t.String({
        description: 'The Datadog API key for the Datadog agent to monitor the new database.',
      }),
    ),
    datadogSite: t.Optional(
      t.String({
        example: 'US1',
        description: "Datadog region to use for monitoring the new database. Defaults to 'US1'.",
      }),
    ),
    name: t.String({
      description: 'The name of the database as it will appear in the Render Dashboard',
    }),
    enableHighAvailability: t.Optional(t.Boolean({ default: false })),
    environmentId: t.Optional(t.String()),
    ownerId: t.String({ description: 'The ID of the workspace to create the database for' }),
    plan: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
    diskSizeGB: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of gigabytes of disk space to allocate for the database',
      }),
    ),
    enableDiskAutoscaling: t.Optional(t.Boolean({ default: false })),
    connectionPool: t.Optional(
      t.String({
        description: "What connection pool to use (if any) out of 'pgbouncer' and 'none'",
        default: 'none',
      }),
    ),
    region: t.Optional(RegionSchema),
    ipAllowList: t.Optional(t.Array(CidrBlockAndDescriptionSchema)),
    readReplicas: t.Optional(ReadReplicasInputSchema),
    version: PostgresVersionSchema,
  },
  { description: 'Input for creating a database' },
)

export const PostgresPATCHInputSchema = t.Object({
  name: t.Optional(t.String()),
  plan: t.Optional(t.Unknown()),
  diskSizeGB: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of gigabytes of disk space to allocate for the database',
    }),
  ),
  enableDiskAutoscaling: t.Optional(t.Boolean()),
  connectionPool: t.Optional(
    t.String({
      description: "What connection pool to use (if any) out of 'pgbouncer' and 'none'",
      default: 'none',
    }),
  ),
  enableHighAvailability: t.Optional(t.Boolean()),
  datadogAPIKey: t.Optional(
    t.String({
      description:
        'The Datadog API key for the Datadog agent to monitor the database. Pass empty string to remove. Restarts Postgres on change.',
    }),
  ),
  datadogSite: t.Optional(
    t.String({
      example: 'US1',
      description: "Datadog region to use for monitoring the new database. Defaults to 'US1'.",
    }),
  ),
  ipAllowList: t.Optional(t.Array(CidrBlockAndDescriptionSchema)),
  readReplicas: t.Optional(ReadReplicasInputSchema),
})

export const ReadReplicaSchema = t.Object({
  id: t.String({ description: 'The replica instance identifier.' }),
  name: t.String({ description: 'The display name of the replica instance.' }),
})

export const ReadReplicasSchema = t.Array(ReadReplicaSchema)

export const PostgresConnectionInfoSchema = t.Object({
  password: t.String(),
  internalConnectionString: t.String(),
  externalConnectionString: t.String(),
  internalConnectionPoolString: t.Optional(t.String()),
  externalConnectionPoolString: t.Optional(t.String()),
  psqlCommand: t.String(),
})

export const DatabaseRoleSchema = t.UnionEnum(['primary', 'replica'], { default: undefined })

export const PostgresSchema = t.Object({
  id: t.String(),
  ipAllowList: t.Array(CidrBlockAndDescriptionSchema),
  createdAt: t.Date(),
  updatedAt: t.Date(),
  expiresAt: t.Optional(
    t.Date({
      description:
        'The time at which the database will be expire. Applies to free tier databases only.',
    }),
  ),
  databaseName: t.String(),
  databaseUser: t.String(),
  environmentId: t.Optional(t.String()),
  highAvailabilityEnabled: t.Boolean(),
  name: t.String(),
  owner: OwnerSchema,
  plan: t.Unknown(),
  diskSizeGB: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  primaryPostgresID: t.Optional(t.String()),
  region: RegionSchema,
  readReplicas: ReadReplicasSchema,
  role: DatabaseRoleSchema,
  status: DatabaseStatusSchema,
  version: PostgresVersionSchema,
  suspended: t.UnionEnum(['suspended', 'not_suspended'], { default: undefined }),
  suspenders: t.Array(SuspenderTypeSchema),
  dashboardUrl: t.String({
    description: 'The URL to view the Postgres instance in the Render Dashboard',
  }),
  diskAutoscalingEnabled: t.Boolean(),
  connectionPool: t.String({
    description: "What connection pool to use (if any) out of 'pgbouncer' and 'none'",
  }),
})

export const PostgresWithCursorSchema = t.Object({ postgres: PostgresSchema, cursor: CursorSchema })

export const PostgresDetailSchema = t.Object({
  id: t.String(),
  ipAllowList: t.Array(CidrBlockAndDescriptionSchema),
  createdAt: t.Date(),
  updatedAt: t.Date(),
  expiresAt: t.Optional(
    t.Date({
      description:
        'The time at which the database will be expire. Applies to free tier databases only.',
    }),
  ),
  dashboardUrl: t.String({
    description: 'The URL to view the Postgres instance in the Render Dashboard',
  }),
  databaseName: t.String(),
  databaseUser: t.String(),
  environmentId: t.Optional(t.String()),
  highAvailabilityEnabled: t.Boolean(),
  maintenance: t.Optional(t.Unknown()),
  name: t.String(),
  owner: OwnerSchema,
  plan: t.Unknown(),
  diskSizeGB: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  primaryPostgresID: t.Optional(t.String()),
  region: RegionSchema,
  readReplicas: ReadReplicasSchema,
  role: DatabaseRoleSchema,
  status: DatabaseStatusSchema,
  version: PostgresVersionSchema,
  suspended: t.UnionEnum(['suspended', 'not_suspended'], { default: undefined }),
  suspenders: t.Array(SuspenderTypeSchema),
  diskAutoscalingEnabled: t.Boolean(),
  connectionPool: t.String({
    description: "What connection pool to use (if any) out of 'pgbouncer' and 'none'",
  }),
})

export const CronJobRunSchema = t.Object(
  {
    id: t.String({ description: 'The ID of the run' }),
    status: t.UnionEnum(['pending', 'successful', 'unsuccessful', 'canceled'], {
      default: undefined,
    }),
    startedAt: t.Optional(t.Date({ example: '2021-07-15T07:20:05.777035-07:00' })),
    finishedAt: t.Optional(t.Date({ example: '2021-07-15T07:20:05.777035-07:00' })),
    triggeredBy: t.Optional(t.String({ description: 'user who triggered the cron job run' })),
    canceledBy: t.Optional(t.String({ description: 'user who canceled the cron job run' })),
  },
  { description: 'A run of a cron job' },
)

export const SandboxWithCursorSchema = t.Object(
  { sandbox: t.Unknown(), cursor: CursorSchema },
  { description: 'A sandbox with a cursor for fetching the next page of results.' },
)

export const ExecutionWithCursorSchema = t.Object(
  { execution: t.Unknown(), cursor: CursorSchema },
  { description: 'A sandbox execution with a cursor for fetching the next page of results.' },
)

export const SandboxSnapshotWithCursorSchema = t.Object(
  { snapshot: t.Unknown(), cursor: CursorSchema },
  { description: 'A sandbox snapshot with a cursor for fetching the next page of results.' },
)

export const SandboxBuildWithCursorSchema = t.Object(
  { build: t.Unknown(), cursor: CursorSchema },
  { description: 'A sandbox build with a cursor for fetching the next page of results.' },
)

export const SandboxGroupWithCursorSchema = t.Object(
  { sandboxGroup: t.Unknown(), cursor: CursorSchema },
  { description: 'A sandbox group with a cursor for fetching the next page of results.' },
)

export const BlueprintWithCursorSchema = t.Object(
  { blueprint: t.Unknown(), cursor: CursorSchema },
  { description: 'A Blueprint with a cursor' },
)

export const SyncWithCursorSchema = t.Object(
  {
    sync: t.Object({
      id: t.String({ pattern: '^exe-[0-9a-z]{20}$', example: 'exe-cph1rs3idesc73a2b2mg' }),
      commit: t.Object({ id: t.String() }),
      startedAt: t.Optional(t.Date()),
      completedAt: t.Optional(t.Date()),
      state: t.UnionEnum(['created', 'pending', 'running', 'error', 'success'], {
        default: undefined,
      }),
    }),
    cursor: CursorSchema,
  },
  { description: 'A Blueprint sync with a cursor' },
)

export const ServiceEventWithCursorSchema = t.Object(
  {
    event: t.Object({
      id: t.Unknown(),
      timestamp: t.Date(),
      serviceId: t.String(),
      type: t.Unknown(),
      details: t.Unknown(),
    }),
    cursor: CursorSchema,
  },
  { description: 'A service event with a cursor' },
)

export const JobWithCursorSchema = t.Object({ job: t.Unknown(), cursor: CursorSchema })

export const UserSchema = t.Object({
  id: t.String({ description: "The authenticated user's ID." }),
  email: t.String(),
  name: t.String(),
})

export const WebhookWithCursorSchema = t.Object({ webhook: t.Unknown(), cursor: CursorSchema })

export const WebhookEventWithCursorSchema = t.Object({
  webhookEvent: t.Object({
    id: t.String({ description: 'the id of the webhook event' }),
    eventId: t.String({ description: 'the id of the event that triggered the webhook' }),
    eventType: t.Unknown(),
    sentAt: t.Date(),
    statusCode: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    responseBody: t.Optional(t.String()),
    error: t.Optional(
      t.String({
        description: 'error is populated when an error occurs without a response such as a timeout',
      }),
    ),
  }),
  cursor: CursorSchema,
})

export const ServiceInstanceSchema = t.Object({ id: t.String(), createdAt: t.Date() })

export const OutboundIpsSchema = t.Object({
  type: t.UnionEnum(['shared', 'dedicated'], {
    description:
      '`dedicated` if a dedicated IP set applies to the resource, `shared` if its traffic originates from the shared Render IPs for its region.\n',
    default: undefined,
  }),
  dedicatedIpId: t.Optional(
    t.String({
      example: 'egs-abc123',
      description:
        'The dedicated IP set the traffic originates from. Only present when `type` is `dedicated`.',
    }),
  ),
  ips: t.Array(t.String(), {
    description: "The IP addresses the resource's outbound traffic originates from.",
  }),
})

export const TaskRunWithCursorSchema = t.Object({ taskRun: t.Unknown(), cursor: CursorSchema })

export const FlowWithCursorSchema = t.Object({ flow: t.Unknown(), cursor: CursorSchema })

export const FlowRunWithCursorSchema = t.Object({ flowRun: t.Unknown(), cursor: CursorSchema })
