import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const CursorSchema = Type.String({ ref: 'cursor' })

export type Cursor = Static<typeof CursorSchema>

export const AuditLogActorSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('user'), Type.Literal('rest_api'), Type.Literal('system')], {
      description: 'The type of actor that performed the action',
      examples: ['user'],
    }),
    email: Type.Optional(
      Type.String({
        description: 'Email address of the actor (if applicable)',
        examples: ['user@example.com'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Unique identifier of the actor (if applicable)',
        examples: ['usr-123456789'],
      }),
    ),
  },
  { ref: 'auditLogActor' },
)

export type AuditLogActor = Static<typeof AuditLogActorSchema>

export const AuditLogSchema = Type.Object(
  {
    id: Type.String({
      description: 'Unique identifier for the audit log entry',
      examples: ['aud-123456789'],
    }),
    timestamp: Type.String({
      format: 'date-time',
      description: 'When the event occurred (ISO 8601 format)',
      examples: ['2023-10-01T12:00:00Z'],
    }),
    event: Type.Union(
      [
        Type.Literal('AcceptOrgInviteEvent'),
        Type.Literal('AcceptTeamInviteEvent'),
        Type.Literal('AddOrgMemberEvent'),
        Type.Literal('ApplyBlueprintEvent'),
        Type.Literal('ChangeEnvironmentProtectionEvent'),
        Type.Literal('ChangeOrg2FAEnforcementEvent'),
        Type.Literal('ChangeOrgAllowedLoginMethodsEvent'),
        Type.Literal('ChangeOrgNameEvent'),
        Type.Literal('ChangeOrgRoleEvent'),
        Type.Literal('ChangeTeam2FAEnforcementEvent'),
        Type.Literal('ChangeTeamAllowedLoginMethodsEvent'),
        Type.Literal('ChangeTeamMemberRoleEvent'),
        Type.Literal('ChangeWorkspaceDeployHandlingEvent'),
        Type.Literal('ChangeWorkspacePrivacyEvent'),
        Type.Literal('CreateBuildSourceEvent'),
        Type.Literal('DeleteBuildSourceEvent'),
        Type.Literal('UpdateBuildSourceEvent'),
        Type.Literal('CreateCronJobEvent'),
        Type.Literal('CreateEnvVarsEvent'),
        Type.Literal('CreateEnvironmentEvent'),
        Type.Literal('CreateOrgDomainEvent'),
        Type.Literal('CreateOtelIntegrationEvent'),
        Type.Literal('CreatePostgresEvent'),
        Type.Literal('CreatePrivateLinkEvent'),
        Type.Literal('CreateProjectEvent'),
        Type.Literal('CreateRedisEvent'),
        Type.Literal('CreateSSOConnectionEvent'),
        Type.Literal('CreateSavedSearchEvent'),
        Type.Literal('CreateServerDiskEvent'),
        Type.Literal('CreateServerEvent'),
        Type.Literal('CreateWebhookEvent'),
        Type.Literal('CreateWorkspaceEvent'),
        Type.Literal('DeleteCronJobEvent'),
        Type.Literal('DeleteEnvGroupEvent'),
        Type.Literal('DeleteEnvVarsEvent'),
        Type.Literal('DeleteEnvironmentEvent'),
        Type.Literal('DeleteOrgDomainEvent'),
        Type.Literal('DeleteOtelIntegrationEvent'),
        Type.Literal('DeletePostgresEvent'),
        Type.Literal('DeletePrivateLinkEvent'),
        Type.Literal('DeleteProjectEvent'),
        Type.Literal('DeleteRedisEvent'),
        Type.Literal('DeleteSSOConnectionEvent'),
        Type.Literal('DeleteSavedSearchEvent'),
        Type.Literal('DeleteServerDiskEvent'),
        Type.Literal('DeleteServerEvent'),
        Type.Literal('DeleteWebhookEvent'),
        Type.Literal('DeleteWorkspaceEvent'),
        Type.Literal('DocumentDownloadEvent'),
        Type.Literal('DownloadDatabaseBackupEvent'),
        Type.Literal('EnableRedisInternalAuthEvent'),
        Type.Literal('InviteToOrgEvent'),
        Type.Literal('InviteToTeamEvent'),
        Type.Literal('JoinTeamEvent'),
        Type.Literal('LinkBuildSourceEnvGroupEvent'),
        Type.Literal('LoginEvent'),
        Type.Literal('LogoutEvent'),
        Type.Literal('MaintenanceModeEnabledEvent'),
        Type.Literal('MaintenanceModeURIUpdatedEvent'),
        Type.Literal('MoveEnvironmentResourceEvent'),
        Type.Literal('ProvisionOrganizationSCIMToken'),
        Type.Literal('RemoveOrgMemberEvent'),
        Type.Literal('RemoveUserFromTeamEvent'),
        Type.Literal('RestoreDiskSnapshotEvent'),
        Type.Literal('ResumePostgresEvent'),
        Type.Literal('ResumeServiceEvent'),
        Type.Literal('RevokeOrganizationSCIMToken'),
        Type.Literal('SignNDAEvent'),
        Type.Literal('EndShellEvent'),
        Type.Literal('StartShellEvent'),
        Type.Literal('SuspendPostgresEvent'),
        Type.Literal('SuspendServiceEvent'),
        Type.Literal('UnlinkBuildSourceEnvGroupEvent'),
        Type.Literal('UpdateEnvVarsEvent'),
        Type.Literal('UpdateIPAllowListEvent'),
        Type.Literal('UpdateOrgPaymentMethodEvent'),
        Type.Literal('UpdateOtelIntegrationEvent'),
        Type.Literal('UpdateSSOConnectionEvent'),
        Type.Literal('UpdateServiceBuildSourceEvent'),
        Type.Literal('UpdateServiceNameEvent'),
        Type.Literal('UpdateWebhookEvent'),
        Type.Literal('UpdateWorkspacePaymentMethodEvent'),
        Type.Literal('VerifyOrgDomainEvent'),
        Type.Literal('ViewConnectionInfoEvent'),
        Type.Literal('ViewEnvVarValuesEvent'),
        Type.Literal('GrantOAuthAccessEvent'),
        Type.Literal('RevokeOAuthAccessEvent'),
      ],
      { description: 'The type of event that occurred', examples: ['CreateServerEvent'] },
    ),
    status: Type.Union([Type.Literal('success'), Type.Literal('error')], {
      description: 'The status of the event',
      examples: ['success'],
    }),
    actor: AuditLogActorSchema,
    metadata: Type.Record(Type.String(), Type.String(), {
      description: 'Additional context information about the event',
      examples: [{ service: 'srv-123456789', field: 'env_vars' }],
    }),
  },
  { ref: 'auditLog' },
)

export type AuditLog = Static<typeof AuditLogSchema>

export const AuditLogWithCursorSchema = Type.Object(
  { cursor: CursorSchema, auditLog: AuditLogSchema },
  { ref: 'auditLogWithCursor' },
)

export type AuditLogWithCursor = Static<typeof AuditLogWithCursorSchema>

export const AutoDeploySchema = Type.Optional(
  Type.Union([Type.Literal('yes'), Type.Literal('no')], {
    ref: 'autoDeploy',
    description:
      "Deprecated: use `autoDeployTrigger` instead. You can't set both `autoDeploy` and `autoDeployTrigger` in the same request.\n\n- `yes` is equivalent to `autoDeployTrigger: commit`.\n- `no` is equivalent to `autoDeployTrigger: off`.\n",
    deprecated: true,
    default: 'yes',
  }),
)

export type AutoDeploy = Static<typeof AutoDeploySchema>

export const BuildFilterSchema = Type.Object(
  { paths: Type.Array(Type.String()), ignoredPaths: Type.Array(Type.String()) },
  { ref: 'buildFilter' },
)

export type BuildFilter = Static<typeof BuildFilterSchema>

export const NotifySettingSchema = Type.Union(
  [Type.Literal('default'), Type.Literal('notify'), Type.Literal('ignore')],
  { ref: 'notifySetting' },
)

export type NotifySetting = Static<typeof NotifySettingSchema>

export const RegistryCredentialSummarySchema = Type.Object(
  { id: Type.String(), name: Type.String() },
  { ref: 'registryCredentialSummary' },
)

export type RegistryCredentialSummary = Static<typeof RegistryCredentialSummarySchema>

export const SuspenderTypeSchema = Type.Union(
  [
    Type.Literal('admin'),
    Type.Literal('billing'),
    Type.Literal('user'),
    Type.Literal('parent_service'),
    Type.Literal('stuck_crashlooping'),
    Type.Literal('hipaa_enablement'),
    Type.Literal('unknown'),
  ],
  { ref: 'suspenderType' },
)

export type SuspenderType = Static<typeof SuspenderTypeSchema>

export const ServiceTypeSchema = Type.Union(
  [
    Type.Literal('static_site'),
    Type.Literal('web_service'),
    Type.Literal('private_service'),
    Type.Literal('background_worker'),
    Type.Literal('cron_job'),
  ],
  { ref: 'serviceType' },
)

export type ServiceType = Static<typeof ServiceTypeSchema>

export const CidrBlockAndDescriptionSchema = Type.Object(
  {
    cidrBlock: Type.String(),
    description: Type.String({ description: 'User-provided description of the CIDR block' }),
  },
  { ref: 'cidrBlockAndDescription' },
)

export type CidrBlockAndDescription = Static<typeof CidrBlockAndDescriptionSchema>

export const ResourceSchema = Type.Object(
  { id: Type.String(), name: Type.String() },
  { ref: 'resource' },
)

export type Resource = Static<typeof ResourceSchema>

export const PullRequestPreviewsEnabledSchema = Type.Optional(
  Type.Union([Type.Literal('yes'), Type.Literal('no')], {
    ref: 'pullRequestPreviewsEnabled',
    description: 'This field has been deprecated. previews.generation should be used in its place.',
    deprecated: true,
    default: 'no',
  }),
)

export type PullRequestPreviewsEnabled = Static<typeof PullRequestPreviewsEnabledSchema>

export const PreviewsSchema = Type.Object(
  {
    generation: Type.Optional(
      Type.Union([Type.Literal('off'), Type.Literal('manual'), Type.Literal('automatic')], {
        description: 'Defaults to "off"',
        default: 'off',
      }),
    ),
  },
  { ref: 'previews' },
)

export type Previews = Static<typeof PreviewsSchema>

export const BuildPlanSchema = Type.Optional(
  Type.Union([Type.Literal('starter'), Type.Literal('performance')], {
    ref: 'buildPlan',
    default: 'starter',
  }),
)

export type BuildPlan = Static<typeof BuildPlanSchema>

export const RenderSubdomainPolicySchema = Type.Union(
  [Type.Literal('enabled'), Type.Literal('disabled')],
  {
    ref: 'renderSubdomainPolicy',
    description: 'Controls whether render.com subdomains are available for the service',
  },
)

export type RenderSubdomainPolicy = Static<typeof RenderSubdomainPolicySchema>

export const StaticSiteDetailsSchema = Type.Object(
  {
    buildCommand: Type.String(),
    ipAllowList: Type.Optional(Type.Array(CidrBlockAndDescriptionSchema)),
    parentServer: Type.Optional(ResourceSchema),
    publishPath: Type.String(),
    pullRequestPreviewsEnabled: Type.Optional(PullRequestPreviewsEnabledSchema),
    previews: Type.Optional(PreviewsSchema),
    url: Type.String(),
    buildPlan: BuildPlanSchema,
    renderSubdomainPolicy: Type.Optional(RenderSubdomainPolicySchema),
  },
  { ref: 'staticSiteDetails' },
)

export type StaticSiteDetails = Static<typeof StaticSiteDetailsSchema>

export const CacheSchema = Type.Object(
  {
    profile: Type.Optional(
      Type.Union(
        [
          Type.Literal('no-cache'),
          Type.Literal('origin-controlled'),
          Type.Literal('origin-controlled-all'),
        ],
        { default: 'no-cache' },
      ),
    ),
  },
  { ref: 'cache' },
)

export type Cache = Static<typeof CacheSchema>

export const ServiceEnvSchema = Type.Union(
  [
    Type.Literal('docker'),
    Type.Literal('elixir'),
    Type.Literal('go'),
    Type.Literal('node'),
    Type.Literal('python'),
    Type.Literal('ruby'),
    Type.Literal('rust'),
    Type.Literal('image'),
  ],
  {
    ref: 'serviceEnv',
    description: 'This field has been deprecated, runtime should be used in its place.',
    deprecated: true,
  },
)

export type ServiceEnv = Static<typeof ServiceEnvSchema>

export const RegistryCredentialRegistrySchema = Type.Union(
  [
    Type.Literal('GITHUB'),
    Type.Literal('GITLAB'),
    Type.Literal('DOCKER'),
    Type.Literal('GOOGLE_ARTIFACT'),
    Type.Literal('AWS_ECR'),
  ],
  { ref: 'registryCredentialRegistry', description: 'The registry to use this credential with' },
)

export type RegistryCredentialRegistry = Static<typeof RegistryCredentialRegistrySchema>

export const RegistryCredentialSchema = Type.Object(
  {
    id: Type.String({ description: 'Unique identifier for this credential' }),
    name: Type.String({ description: 'Descriptive name for this credential' }),
    registry: RegistryCredentialRegistrySchema,
    username: Type.String({ description: 'The username associated with the credential' }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Last updated time for the credential',
    }),
  },
  { ref: 'registryCredential' },
)

export type RegistryCredential = Static<typeof RegistryCredentialSchema>

export const DockerDetailsSchema = Type.Object(
  {
    dockerCommand: Type.String(),
    dockerContext: Type.String(),
    dockerfilePath: Type.String(),
    preDeployCommand: Type.Optional(Type.String()),
    registryCredential: Type.Optional(RegistryCredentialSchema),
  },
  { ref: 'dockerDetails' },
)

export type DockerDetails = Static<typeof DockerDetailsSchema>

export const NativeEnvironmentDetailsSchema = Type.Object(
  {
    buildCommand: Type.String(),
    startCommand: Type.String(),
    preDeployCommand: Type.Optional(Type.String()),
  },
  { ref: 'nativeEnvironmentDetails' },
)

export type NativeEnvironmentDetails = Static<typeof NativeEnvironmentDetailsSchema>

export const EnvSpecificDetailsSchema = Type.Union(
  [DockerDetailsSchema, NativeEnvironmentDetailsSchema],
  { ref: 'envSpecificDetails' },
)

export type EnvSpecificDetails = Static<typeof EnvSpecificDetailsSchema>

export const MaintenanceModeSchema = Type.Object(
  {
    enabled: Type.Boolean(),
    uri: Type.String({
      description:
        'The page to be served when [maintenance mode](https://render.com/docs/maintenance-mode) is enabled. When empty, the default maintenance mode page is served.',
    }),
  },
  { ref: 'maintenanceMode' },
)

export type MaintenanceMode = Static<typeof MaintenanceModeSchema>

export const ServerPortSchema = Type.Object(
  {
    port: Type.Integer({ examples: [10000] }),
    protocol: Type.Union([Type.Literal('TCP'), Type.Literal('UDP')]),
  },
  { ref: 'serverPort' },
)

export type ServerPort = Static<typeof ServerPortSchema>

export const PlanSchema = Type.Union(
  [
    Type.Literal('starter'),
    Type.Literal('starter_plus'),
    Type.Literal('standard'),
    Type.Literal('standard_plus'),
    Type.Literal('pro'),
    Type.Literal('pro_plus'),
    Type.Literal('pro_max'),
    Type.Literal('pro_ultra'),
    Type.Literal('free'),
    Type.Literal('custom'),
    Type.Literal('starter_legacy'),
    Type.Literal('standard_legacy'),
    Type.Literal('standard_plus_legacy'),
    Type.Literal('pro_legacy'),
    Type.Literal('pro_plus_legacy'),
    Type.Literal('0.5c-512mb'),
    Type.Literal('1c-2g'),
    Type.Literal('2c-4g'),
    Type.Literal('2c-8g'),
    Type.Literal('2c-16g'),
    Type.Literal('4c-8g'),
    Type.Literal('4c-16g'),
    Type.Literal('4c-32g'),
    Type.Literal('8c-16g'),
    Type.Literal('8c-32g'),
    Type.Literal('8c-64g'),
    Type.Literal('12c-24g'),
    Type.Literal('12c-48g'),
    Type.Literal('12c-96g'),
  ],
  {
    ref: 'plan',
    description:
      "The compute plan to use. Legacy variants (`*_legacy`) identify grandfathered plans no longer offered for new services. Note that base services on any paid compute plan can't create preview instances with the `free` plan.",
    examples: ['starter'],
  },
)

export type Plan = Static<typeof PlanSchema>

export const RegionSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('frankfurt'),
      Type.Literal('oregon'),
      Type.Literal('ohio'),
      Type.Literal('singapore'),
      Type.Literal('virginia'),
    ],
    { ref: 'region', description: 'Defaults to "oregon"', default: 'oregon' },
  ),
)

export type Region = Static<typeof RegionSchema>

export const ServiceRuntimeSchema = Type.Union(
  [
    Type.Literal('docker'),
    Type.Literal('elixir'),
    Type.Literal('go'),
    Type.Literal('node'),
    Type.Literal('python'),
    Type.Literal('ruby'),
    Type.Literal('rust'),
    Type.Literal('image'),
  ],
  { ref: 'serviceRuntime', description: 'Runtime' },
)

export type ServiceRuntime = Static<typeof ServiceRuntimeSchema>

export const SshAddressSchema = Type.String({
  ref: 'sshAddress',
  description: 'The SSH address for the service. Only present for services that have SSH enabled.',
})

export type SshAddress = Static<typeof SshAddressSchema>

export const MaxShutdownDelaySecondsSchema = Type.Optional(
  Type.Integer({
    ref: 'maxShutdownDelaySeconds',
    minimum: 1,
    maximum: 300,
    description:
      'The maximum amount of time (in seconds) that Render waits for your application process to exit gracefully after sending it a SIGTERM signal.',
    default: 30,
  }),
)

export type MaxShutdownDelaySeconds = Static<typeof MaxShutdownDelaySecondsSchema>

export const WebServiceDetailsSchema = Type.Object(
  {
    autoscaling: Type.Optional(
      Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
    ),
    cache: Type.Optional(CacheSchema),
    disk: Type.Optional(
      Type.Object({
        id: Paths1disks1DiskIdParameters0Schema,
        name: Type.String(),
        sizeGB: Type.Integer(),
        mountPath: Type.String(),
      }),
    ),
    env: ServiceEnvSchema,
    envSpecificDetails: EnvSpecificDetailsSchema,
    healthCheckPath: Type.String(),
    ipAllowList: Type.Optional(Type.Array(CidrBlockAndDescriptionSchema)),
    maintenanceMode: Type.Optional(MaintenanceModeSchema),
    numInstances: Type.Integer({
      description:
        'For a *manually* scaled service, this is the number of instances the service is scaled to. DOES NOT indicate the number of running instances for an *autoscaled* service.',
    }),
    openPorts: Type.Array(ServerPortSchema),
    parentServer: Type.Optional(ResourceSchema),
    plan: PlanSchema,
    pullRequestPreviewsEnabled: Type.Optional(PullRequestPreviewsEnabledSchema),
    previews: Type.Optional(PreviewsSchema),
    region: RegionSchema,
    runtime: ServiceRuntimeSchema,
    sshAddress: Type.Optional(SshAddressSchema),
    url: Type.String(),
    buildPlan: BuildPlanSchema,
    maxShutdownDelaySeconds: Type.Optional(MaxShutdownDelaySecondsSchema),
    renderSubdomainPolicy: Type.Optional(RenderSubdomainPolicySchema),
  },
  { ref: 'webServiceDetails' },
)

export type WebServiceDetails = Static<typeof WebServiceDetailsSchema>

export const PrivateServiceDetailsSchema = Type.Object(
  {
    autoscaling: Type.Optional(
      Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
    ),
    disk: Type.Optional(Type.Unknown()),
    env: ServiceEnvSchema,
    envSpecificDetails: EnvSpecificDetailsSchema,
    numInstances: Type.Integer({
      description:
        'For a *manually* scaled service, this is the number of instances the service is scaled to. DOES NOT indicate the number of running instances for an *autoscaled* service.',
    }),
    openPorts: Type.Array(ServerPortSchema),
    parentServer: Type.Optional(ResourceSchema),
    plan: PlanSchema,
    pullRequestPreviewsEnabled: Type.Optional(PullRequestPreviewsEnabledSchema),
    previews: Type.Optional(PreviewsSchema),
    region: RegionSchema,
    runtime: ServiceRuntimeSchema,
    sshAddress: Type.Optional(SshAddressSchema),
    url: Type.String(),
    buildPlan: BuildPlanSchema,
    maxShutdownDelaySeconds: Type.Optional(MaxShutdownDelaySecondsSchema),
  },
  { ref: 'privateServiceDetails' },
)

export type PrivateServiceDetails = Static<typeof PrivateServiceDetailsSchema>

export const BackgroundWorkerDetailsSchema = Type.Object(
  {
    autoscaling: Type.Optional(
      Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
    ),
    disk: Type.Optional(Type.Unknown()),
    env: ServiceEnvSchema,
    envSpecificDetails: EnvSpecificDetailsSchema,
    numInstances: Type.Integer({
      description:
        'For a *manually* scaled service, this is the number of instances the service is scaled to. DOES NOT indicate the number of running instances for an *autoscaled* service.',
    }),
    parentServer: Type.Optional(ResourceSchema),
    plan: PlanSchema,
    pullRequestPreviewsEnabled: Type.Optional(PullRequestPreviewsEnabledSchema),
    previews: Type.Optional(PreviewsSchema),
    region: RegionSchema,
    runtime: ServiceRuntimeSchema,
    sshAddress: Type.Optional(SshAddressSchema),
    buildPlan: BuildPlanSchema,
    maxShutdownDelaySeconds: Type.Optional(MaxShutdownDelaySecondsSchema),
  },
  { ref: 'backgroundWorkerDetails' },
)

export type BackgroundWorkerDetails = Static<typeof BackgroundWorkerDetailsSchema>

export const CronJobDetailsSchema = Type.Object(
  {
    env: ServiceEnvSchema,
    envSpecificDetails: EnvSpecificDetailsSchema,
    lastSuccessfulRunAt: Type.Optional(Type.String({ format: 'date-time' })),
    plan: PlanSchema,
    region: RegionSchema,
    runtime: ServiceRuntimeSchema,
    schedule: Type.String(),
    buildPlan: BuildPlanSchema,
  },
  { ref: 'cronJobDetails' },
)

export type CronJobDetails = Static<typeof CronJobDetailsSchema>

export const ServiceSchema = Type.Object(
  {
    id: Type.String(),
    buildSourceId: Type.Optional(Paths1buildSources1BuildSourceIdParameters0Schema),
    autoDeploy: AutoDeploySchema,
    autoDeployTrigger: Type.Optional(Type.Unknown()),
    branch: Type.Optional(Type.String()),
    buildFilter: Type.Optional(BuildFilterSchema),
    createdAt: Type.String({ format: 'date-time' }),
    dashboardUrl: Type.String({
      description: 'The URL to view the service in the Render Dashboard',
    }),
    environmentId: Type.Optional(Type.String()),
    imagePath: Type.Optional(Type.String()),
    name: Type.String(),
    notifyOnFail: NotifySettingSchema,
    ownerId: Type.String(),
    registryCredential: Type.Optional(RegistryCredentialSummarySchema),
    repo: Type.Optional(
      Type.String({ examples: ['https://github.com/render-examples/flask-hello-world'] }),
    ),
    rootDir: Type.String(),
    slug: Type.String(),
    suspended: Type.Union([Type.Literal('suspended'), Type.Literal('not_suspended')]),
    suspenders: Type.Array(SuspenderTypeSchema),
    type: ServiceTypeSchema,
    updatedAt: Type.String({ format: 'date-time' }),
    serviceDetails: Type.Union([
      StaticSiteDetailsSchema,
      WebServiceDetailsSchema,
      PrivateServiceDetailsSchema,
      BackgroundWorkerDetailsSchema,
      CronJobDetailsSchema,
    ]),
  },
  { ref: 'service' },
)

export type Service = Static<typeof ServiceSchema>

export const DeployStatusSchema = Type.Union(
  [
    Type.Literal('created'),
    Type.Literal('queued'),
    Type.Literal('build_in_progress'),
    Type.Literal('update_in_progress'),
    Type.Literal('live'),
    Type.Literal('deactivated'),
    Type.Literal('build_failed'),
    Type.Literal('update_failed'),
    Type.Literal('canceled'),
    Type.Literal('pre_deploy_in_progress'),
    Type.Literal('pre_deploy_failed'),
  ],
  { ref: 'deployStatus' },
)

export type DeployStatus = Static<typeof DeployStatusSchema>

export const DeploySchema = Type.Object(
  {
    id: Type.String(),
    buildId: Type.Optional(
      Type.String({
        description:
          'The ID of the build this deploy shipped. Only present for deploys of a build from a Build Source.',
      }),
    ),
    commit: Type.Optional(
      Type.Object({
        id: Type.Optional(Type.String()),
        message: Type.Optional(Type.String()),
        createdAt: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    image: Type.Optional(
      Type.Object(
        {
          ref: Type.Optional(
            Type.String({ description: 'Image reference used when creating the deploy' }),
          ),
          sha: Type.Optional(
            Type.String({
              description: 'SHA that the image reference was resolved to when creating the deploy',
            }),
          ),
          registryCredential: Type.Optional(
            Type.String({ description: 'Name of credential used to pull the image, if provided' }),
          ),
        },
        {
          description:
            'Image information used when creating the deploy. Not present for Git-backed deploys',
        },
      ),
    ),
    status: Type.Optional(DeployStatusSchema),
    trigger: Type.Optional(
      Type.Union([
        Type.Literal('api'),
        Type.Literal('blueprint_sync'),
        Type.Literal('deploy_hook'),
        Type.Literal('deployed_by_render'),
        Type.Literal('manual'),
        Type.Literal('other'),
        Type.Literal('new_commit'),
        Type.Literal('rollback'),
        Type.Literal('service_resumed'),
        Type.Literal('service_updated'),
      ]),
    ),
    startedAt: Type.Optional(Type.String({ format: 'date-time' })),
    finishedAt: Type.Optional(Type.String({ format: 'date-time' })),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'deploy' },
)

export type Deploy = Static<typeof DeploySchema>

export const DeployWithCursorSchema = Type.Object(
  { deploy: Type.Optional(DeploySchema), cursor: Type.Optional(CursorSchema) },
  { ref: 'deployWithCursor' },
)

export type DeployWithCursor = Static<typeof DeployWithCursorSchema>

export const DeployListSchema = Type.Array(DeployWithCursorSchema, { ref: 'deployList' })

export type DeployList = Static<typeof DeployListSchema>

export const WorkflowVersionWithCursorSchema = Type.Object(
  {
    workflowVersion:
      Paths1workflowversions1WorkflowVersionIdGetResponses200ContentApplication1jsonSchema,
    cursor: CursorSchema,
  },
  { ref: 'workflowVersionWithCursor' },
)

export type WorkflowVersionWithCursor = Static<typeof WorkflowVersionWithCursorSchema>

export const WorkflowWithCursorSchema = Type.Object(
  { workflow: Paths1workflowsPostResponses201ContentApplication1jsonSchema, cursor: CursorSchema },
  { ref: 'workflowWithCursor' },
)

export type WorkflowWithCursor = Static<typeof WorkflowWithCursorSchema>

export const TaskWithCursorSchema = Type.Object(
  { task: Paths1tasks1TaskIdGetResponses200ContentApplication1jsonSchema, cursor: CursorSchema },
  { ref: 'taskWithCursor' },
)

export type TaskWithCursor = Static<typeof TaskWithCursorSchema>

export const ServiceAndDeploySchema = Type.Object(
  { service: Type.Optional(ServiceSchema), deployId: Type.Optional(Type.String()) },
  { ref: 'serviceAndDeploy' },
)

export type ServiceAndDeploy = Static<typeof ServiceAndDeploySchema>

export const DedicatedIPStatusSchema = Type.Union(
  [
    Type.Literal('UNKNOWN'),
    Type.Literal('CREATING'),
    Type.Literal('PENDING'),
    Type.Literal('RUNNING'),
    Type.Literal('FAILED'),
    Type.Literal('DELETING'),
    Type.Literal('DELETED'),
  ],
  { ref: 'dedicatedIPStatus', description: 'Current status of a dedicated IP set.' },
)

export type DedicatedIPStatus = Static<typeof DedicatedIPStatusSchema>

export const DedicatedIPSchema = Type.Object(
  {
    id: Type.String({ description: 'Unique identifier for this dedicated IP set.' }),
    name: Type.String({ description: 'Descriptive name for this dedicated IP set.' }),
    description: Type.String({ description: 'Free-form description for this dedicated IP set.' }),
    ownerId: Type.String({
      description: 'The ID of the workspace that owns this dedicated IP set.',
    }),
    region: RegionSchema,
    environmentIds: Type.Array(Type.String(), {
      description:
        'Environments this dedicated IP set applies to. If empty, it applies to all services in the workspace within its region.\n',
    }),
    ips: Type.Array(Type.String(), {
      description: 'The IPv4 addresses assigned to this dedicated IP set.\n',
    }),
    status: DedicatedIPStatusSchema,
    createdAt: Type.String({
      format: 'date-time',
      description: 'Time the dedicated IP set was created.',
    }),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time the dedicated IP set was last updated.',
      }),
    ),
  },
  { ref: 'dedicatedIP' },
)

export type DedicatedIP = Static<typeof DedicatedIPSchema>

export const DedicatedIPPOSTSchema = Type.Object(
  {
    name: Type.String({ description: 'Name for the dedicated IP set.' }),
    description: Type.Optional(
      Type.String({ description: 'Free-form description for the dedicated IP set.' }),
    ),
    ownerId: Type.String({
      description: 'The ID of the workspace that will own this dedicated IP set.',
    }),
    region: RegionSchema,
    environmentIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Environments to scope the dedicated IP set to. If omitted or empty, it applies to all services in the workspace within its region.\n',
      }),
    ),
  },
  { ref: 'dedicatedIPPOST', description: 'Input for creating a dedicated IP set.' },
)

export type DedicatedIPPOST = Static<typeof DedicatedIPPOSTSchema>

export const DedicatedIPPATCHSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    environmentIds: Type.Optional(Type.Array(Type.String())),
  },
  {
    ref: 'dedicatedIPPATCH',
    description:
      'Input for updating a dedicated IP set. All fields are optional. Omitted fields are left unchanged. Provide `environmentIds: []` to switch from environment-scoped to workspace-scoped.\n',
  },
)

export type DedicatedIPPATCH = Static<typeof DedicatedIPPATCHSchema>

export const ImageSchema = Type.Object(
  {
    ownerId: Type.String({
      description:
        'The ID of the owner for this image. This should match the owner of the service as well as the owner of any specified registry credential.',
    }),
    registryCredentialId: Type.Optional(
      Type.String({
        description:
          'Optional reference to the registry credential passed to the image repository to retrieve this image.',
      }),
    ),
    imagePath: Type.String({
      description: 'Path to the image used for this server (e.g docker.io/library/nginx:latest).',
    }),
  },
  { ref: 'image' },
)

export type Image = Static<typeof ImageSchema>

export const DockerDetailsPATCHSchema = Type.Object(
  {
    dockerCommand: Type.Optional(Type.String()),
    dockerContext: Type.Optional(Type.String()),
    dockerfilePath: Type.Optional(Type.String()),
    registryCredentialId: Type.Optional(
      Type.String({
        description:
          'Optional reference to the registry credential for this build. Omit the field to leave the stored credential unchanged; send an empty string to clear it.',
      }),
    ),
  },
  { ref: 'dockerDetailsPATCH' },
)

export type DockerDetailsPATCH = Static<typeof DockerDetailsPATCHSchema>

export const NativeEnvironmentDetailsPATCHSchema = Type.Object(
  { buildCommand: Type.Optional(Type.String()), startCommand: Type.Optional(Type.String()) },
  { ref: 'nativeEnvironmentDetailsPATCH' },
)

export type NativeEnvironmentDetailsPATCH = Static<typeof NativeEnvironmentDetailsPATCHSchema>

export const EnvSpecificDetailsPATCHSchema = Type.Union(
  [DockerDetailsPATCHSchema, NativeEnvironmentDetailsPATCHSchema],
  { ref: 'envSpecificDetailsPATCH' },
)

export type EnvSpecificDetailsPATCH = Static<typeof EnvSpecificDetailsPATCHSchema>

export const DockerDetailsPOSTSchema = Type.Object(
  {
    dockerCommand: Type.Optional(Type.String()),
    dockerContext: Type.Optional(Type.String()),
    dockerfilePath: Type.Optional(Type.String({ description: 'Defaults to "./Dockerfile"' })),
    registryCredentialId: Type.Optional(Type.String()),
  },
  { ref: 'dockerDetailsPOST' },
)

export type DockerDetailsPOST = Static<typeof DockerDetailsPOSTSchema>

export const NativeEnvironmentDetailsPOSTSchema = Type.Object(
  { buildCommand: Type.String(), startCommand: Type.String() },
  {
    ref: 'nativeEnvironmentDetailsPOST',
    description: 'Fields for native environment (runtime) services',
  },
)

export type NativeEnvironmentDetailsPOST = Static<typeof NativeEnvironmentDetailsPOSTSchema>

export const EnvSpecificDetailsPOSTSchema = Type.Union(
  [DockerDetailsPOSTSchema, NativeEnvironmentDetailsPOSTSchema],
  { ref: 'envSpecificDetailsPOST' },
)

export type EnvSpecificDetailsPOST = Static<typeof EnvSpecificDetailsPOSTSchema>

export const ServiceDiskSchema = Type.Object(
  {
    name: Type.String(),
    mountPath: Type.String(),
    sizeGB: Type.Optional(Type.Integer({ minimum: 1, description: 'Defaults to 1' })),
  },
  { ref: 'serviceDisk' },
)

export type ServiceDisk = Static<typeof ServiceDiskSchema>

export const DiskWithCursorSchema = Type.Object(
  { disk: Paths1disksPostResponses201ContentApplication1jsonSchema, cursor: CursorSchema },
  { ref: 'diskWithCursor' },
)

export type DiskWithCursor = Static<typeof DiskWithCursorSchema>

export const InstanceIdSchema = Type.String({
  ref: 'instanceId',
  description:
    "When a service with a disk is scaled, the instanceId is used to identify the instance that the disk is attached to. Each instance's disks get their own snapshots, and can be restored separately.",
})

export type InstanceId = Static<typeof InstanceIdSchema>

export const DiskSnapshotSchema = Type.Object(
  {
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    snapshotKey: Type.Optional(Type.String()),
    instanceId: Type.Optional(InstanceIdSchema),
  },
  { ref: 'diskSnapshot' },
)

export type DiskSnapshot = Static<typeof DiskSnapshotSchema>

export const SnapshotRestorePOSTSchema = Type.Object(
  { snapshotKey: Type.String(), instanceId: Type.Optional(InstanceIdSchema) },
  { ref: 'snapshotRestorePOST' },
)

export type SnapshotRestorePOST = Static<typeof SnapshotRestorePOSTSchema>

export const ServiceWithCursorSchema = Type.Object(
  { service: ServiceSchema, cursor: CursorSchema },
  { ref: 'serviceWithCursor' },
)

export type ServiceWithCursor = Static<typeof ServiceWithCursorSchema>

export const ServiceListSchema = Type.Array(ServiceWithCursorSchema, { ref: 'serviceList' })

export type ServiceList = Static<typeof ServiceListSchema>

export const HeaderInputSchema = Type.Object(
  {
    path: Type.String({
      description:
        'The request path to add the header to. Wildcards will cause headers to be applied to all matching paths.',
      examples: ['/static/*'],
    }),
    name: Type.String({ description: 'Header name', examples: ['Cache-Control'] }),
    value: Type.String({ description: 'Header value', examples: ['public, max-age=604800'] }),
  },
  { ref: 'headerInput' },
)

export type HeaderInput = Static<typeof HeaderInputSchema>

export const RouteTypeSchema = Type.Union([Type.Literal('redirect'), Type.Literal('rewrite')], {
  ref: 'routeType',
})

export type RouteType = Static<typeof RouteTypeSchema>

export const RoutePostSchema = Type.Object(
  {
    type: RouteTypeSchema,
    source: Type.String({ examples: ['/:bar/foo'] }),
    destination: Type.String({ examples: ['/foo/:bar'] }),
    priority: Type.Optional(
      Type.Integer({
        description:
          'Redirect and Rewrite Rules are applied in priority order starting at 0. Defaults to last in the priority list.',
      }),
    ),
  },
  { ref: 'routePost' },
)

export type RoutePost = Static<typeof RoutePostSchema>

export const StaticSiteDetailsPOSTSchema = Type.Object(
  {
    buildCommand: Type.Optional(Type.String()),
    headers: Type.Optional(Type.Array(HeaderInputSchema)),
    publishPath: Type.Optional(Type.String({ description: 'Defaults to "public"' })),
    pullRequestPreviewsEnabled: Type.Optional(PullRequestPreviewsEnabledSchema),
    previews: Type.Optional(PreviewsSchema),
    routes: Type.Optional(Type.Array(RoutePostSchema)),
    renderSubdomainPolicy: Type.Optional(RenderSubdomainPolicySchema),
    ipAllowList: Type.Optional(Type.Array(CidrBlockAndDescriptionSchema)),
  },
  { ref: 'staticSiteDetailsPOST' },
)

export type StaticSiteDetailsPOST = Static<typeof StaticSiteDetailsPOSTSchema>

export const WebServiceDetailsPOSTSchema = Type.Object(
  {
    buildSourceId: Type.Optional(Paths1buildSources1BuildSourceIdParameters0Schema),
    autoscaling: Type.Optional(
      Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
    ),
    disk: Type.Optional(ServiceDiskSchema),
    env: Type.Optional(ServiceEnvSchema),
    runtime: Type.Optional(ServiceRuntimeSchema),
    envSpecificDetails: Type.Optional(EnvSpecificDetailsPOSTSchema),
    healthCheckPath: Type.Optional(Type.String()),
    maintenanceMode: Type.Optional(MaintenanceModeSchema),
    numInstances: Type.Optional(Type.Integer({ minimum: 1, description: 'Defaults to 1' })),
    plan: Type.Optional(Type.Intersect([PlanSchema], { default: '0.5c-512mb' })),
    preDeployCommand: Type.Optional(Type.String()),
    pullRequestPreviewsEnabled: Type.Optional(PullRequestPreviewsEnabledSchema),
    previews: Type.Optional(PreviewsSchema),
    region: Type.Optional(RegionSchema),
    maxShutdownDelaySeconds: Type.Optional(MaxShutdownDelaySecondsSchema),
    renderSubdomainPolicy: Type.Optional(RenderSubdomainPolicySchema),
    ipAllowList: Type.Optional(Type.Array(CidrBlockAndDescriptionSchema)),
  },
  { ref: 'webServiceDetailsPOST' },
)

export type WebServiceDetailsPOST = Static<typeof WebServiceDetailsPOSTSchema>

export const PaidPlanSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('starter'),
      Type.Literal('standard'),
      Type.Literal('pro'),
      Type.Literal('pro_plus'),
      Type.Literal('pro_max'),
      Type.Literal('pro_ultra'),
      Type.Literal('0.5c-512mb'),
      Type.Literal('1c-2g'),
      Type.Literal('2c-4g'),
      Type.Literal('2c-8g'),
      Type.Literal('2c-16g'),
      Type.Literal('4c-8g'),
      Type.Literal('4c-16g'),
      Type.Literal('4c-32g'),
      Type.Literal('8c-16g'),
      Type.Literal('8c-32g'),
      Type.Literal('8c-64g'),
      Type.Literal('12c-24g'),
      Type.Literal('12c-48g'),
      Type.Literal('12c-96g'),
    ],
    {
      ref: 'paidPlan',
      description: 'Defaults to `0.5c-512mb` when creating a new service.',
      default: '0.5c-512mb',
    },
  ),
)

export type PaidPlan = Static<typeof PaidPlanSchema>

export const PrivateServiceDetailsPOSTSchema = Type.Object(
  {
    buildSourceId: Type.Optional(Paths1buildSources1BuildSourceIdParameters0Schema),
    autoscaling: Type.Optional(
      Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
    ),
    disk: Type.Optional(ServiceDiskSchema),
    env: Type.Optional(ServiceEnvSchema),
    runtime: Type.Optional(ServiceRuntimeSchema),
    envSpecificDetails: Type.Optional(EnvSpecificDetailsPOSTSchema),
    numInstances: Type.Optional(
      Type.Integer({ minimum: 1, description: 'Defaults to 1', default: 1 }),
    ),
    plan: Type.Optional(PaidPlanSchema),
    preDeployCommand: Type.Optional(Type.String()),
    pullRequestPreviewsEnabled: Type.Optional(PullRequestPreviewsEnabledSchema),
    previews: Type.Optional(PreviewsSchema),
    region: Type.Optional(RegionSchema),
    maxShutdownDelaySeconds: Type.Optional(MaxShutdownDelaySecondsSchema),
  },
  { ref: 'privateServiceDetailsPOST' },
)

export type PrivateServiceDetailsPOST = Static<typeof PrivateServiceDetailsPOSTSchema>

export const BackgroundWorkerDetailsPOSTSchema = Type.Object(
  {
    buildSourceId: Type.Optional(Paths1buildSources1BuildSourceIdParameters0Schema),
    autoscaling: Type.Optional(
      Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
    ),
    disk: Type.Optional(ServiceDiskSchema),
    env: Type.Optional(ServiceEnvSchema),
    runtime: Type.Optional(ServiceRuntimeSchema),
    envSpecificDetails: Type.Optional(EnvSpecificDetailsPOSTSchema),
    numInstances: Type.Optional(
      Type.Integer({ minimum: 1, description: 'Defaults to 1', default: 1 }),
    ),
    plan: Type.Optional(PaidPlanSchema),
    preDeployCommand: Type.Optional(Type.String()),
    pullRequestPreviewsEnabled: Type.Optional(PullRequestPreviewsEnabledSchema),
    previews: Type.Optional(PreviewsSchema),
    region: Type.Optional(RegionSchema),
    maxShutdownDelaySeconds: Type.Optional(MaxShutdownDelaySecondsSchema),
  },
  { ref: 'backgroundWorkerDetailsPOST' },
)

export type BackgroundWorkerDetailsPOST = Static<typeof BackgroundWorkerDetailsPOSTSchema>

export const CronJobDetailsPOSTSchema = Type.Object(
  {
    buildSourceId: Type.Optional(Paths1buildSources1BuildSourceIdParameters0Schema),
    env: Type.Optional(ServiceEnvSchema),
    runtime: Type.Optional(ServiceRuntimeSchema),
    envSpecificDetails: Type.Optional(EnvSpecificDetailsSchema),
    plan: Type.Optional(PaidPlanSchema),
    region: Type.Optional(RegionSchema),
    schedule: Type.String(),
  },
  { ref: 'cronJobDetailsPOST' },
)

export type CronJobDetailsPOST = Static<typeof CronJobDetailsPOSTSchema>

export const ServicePOSTSchema = Type.Object(
  {
    type: ServiceTypeSchema,
    name: Type.String({ description: "The service's name. Must be unique within the workspace." }),
    ownerId: Type.String({
      description:
        "The ID of the workspace the service belongs to. Obtain your workspace's ID from its Settings page in the Render Dashboard.",
    }),
    repo: Type.Optional(
      Type.String({
        description:
          "The service's repository URL. Do not specify a branch in this string (use the `branch` parameter instead).",
        examples: ['https://github.com/render-examples/flask-hello-world'],
      }),
    ),
    autoDeploy: Type.Optional(AutoDeploySchema),
    autoDeployTrigger: Type.Optional(
      Type.Union([Type.Literal('commit'), Type.Literal('off'), Type.Literal('checksPass')], {
        description:
          "Controls autodeploy behavior.\n\n- `commit`: Deploy each time a commit is pushed to the service's linked branch.\n- `checksPass`: Deploy each time a commit is pushed to the linked branch, but only after the commit's CI checks pass.\n- `off`: Disable autodeploys.\n",
      }),
    ),
    branch: Type.Optional(
      Type.String({
        description:
          "The repo branch to pull, build, and deploy. If omitted, uses the repository's default branch.",
      }),
    ),
    image: Type.Optional(ImageSchema),
    buildFilter: Type.Optional(BuildFilterSchema),
    rootDir: Type.Optional(Type.String()),
    envVars: Type.Optional(
      Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
    ),
    secretFiles: Type.Optional(
      Type.Array(
        Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
      ),
    ),
    environmentId: Type.Optional(
      Type.String({
        description:
          "The ID of the environment the service belongs to, if any. Obtain an environment's ID from its Settings page in the Render Dashboard.",
      }),
    ),
    serviceDetails: Type.Optional(
      Type.Union([
        StaticSiteDetailsPOSTSchema,
        WebServiceDetailsPOSTSchema,
        PrivateServiceDetailsPOSTSchema,
        BackgroundWorkerDetailsPOSTSchema,
        CronJobDetailsPOSTSchema,
      ]),
    ),
  },
  { ref: 'servicePOST' },
)

export type ServicePOST = Static<typeof ServicePOSTSchema>

export const StaticSiteDetailsPATCHSchema = Type.Object(
  {
    buildCommand: Type.Optional(Type.String()),
    publishPath: Type.Optional(Type.String()),
    pullRequestPreviewsEnabled: Type.Optional(PullRequestPreviewsEnabledSchema),
    previews: Type.Optional(PreviewsSchema),
    renderSubdomainPolicy: Type.Optional(RenderSubdomainPolicySchema),
    ipAllowList: Type.Optional(Type.Array(CidrBlockAndDescriptionSchema)),
  },
  { ref: 'staticSiteDetailsPATCH' },
)

export type StaticSiteDetailsPATCH = Static<typeof StaticSiteDetailsPATCHSchema>

export const WebServiceDetailsPATCHSchema = Type.Object(
  {
    envSpecificDetails: Type.Optional(EnvSpecificDetailsPATCHSchema),
    healthCheckPath: Type.Optional(Type.String()),
    maintenanceMode: Type.Optional(MaintenanceModeSchema),
    plan: Type.Optional(PlanSchema),
    preDeployCommand: Type.Optional(Type.String()),
    pullRequestPreviewsEnabled: Type.Optional(PullRequestPreviewsEnabledSchema),
    previews: Type.Optional(PreviewsSchema),
    runtime: Type.Optional(ServiceRuntimeSchema),
    maxShutdownDelaySeconds: Type.Optional(MaxShutdownDelaySecondsSchema),
    renderSubdomainPolicy: Type.Optional(RenderSubdomainPolicySchema),
    ipAllowList: Type.Optional(Type.Array(CidrBlockAndDescriptionSchema)),
    cache: Type.Optional(CacheSchema),
  },
  { ref: 'webServiceDetailsPATCH' },
)

export type WebServiceDetailsPATCH = Static<typeof WebServiceDetailsPATCHSchema>

export const PrivateServiceDetailsPATCHSchema = Type.Object(
  {
    envSpecificDetails: Type.Optional(EnvSpecificDetailsPATCHSchema),
    plan: Type.Optional(PaidPlanSchema),
    preDeployCommand: Type.Optional(Type.String()),
    pullRequestPreviewsEnabled: Type.Optional(PullRequestPreviewsEnabledSchema),
    previews: Type.Optional(PreviewsSchema),
    runtime: Type.Optional(ServiceRuntimeSchema),
    maxShutdownDelaySeconds: Type.Optional(MaxShutdownDelaySecondsSchema),
  },
  { ref: 'privateServiceDetailsPATCH' },
)

export type PrivateServiceDetailsPATCH = Static<typeof PrivateServiceDetailsPATCHSchema>

export const BackgroundWorkerDetailsPATCHSchema = Type.Object(
  {
    envSpecificDetails: Type.Optional(EnvSpecificDetailsPATCHSchema),
    plan: Type.Optional(PaidPlanSchema),
    preDeployCommand: Type.Optional(Type.String()),
    pullRequestPreviewsEnabled: Type.Optional(PullRequestPreviewsEnabledSchema),
    previews: Type.Optional(PreviewsSchema),
    runtime: Type.Optional(ServiceRuntimeSchema),
    maxShutdownDelaySeconds: Type.Optional(MaxShutdownDelaySecondsSchema),
  },
  { ref: 'backgroundWorkerDetailsPATCH' },
)

export type BackgroundWorkerDetailsPATCH = Static<typeof BackgroundWorkerDetailsPATCHSchema>

export const CronJobDetailsPATCHSchema = Type.Object(
  {
    envSpecificDetails: Type.Optional(EnvSpecificDetailsPATCHSchema),
    plan: Type.Optional(PaidPlanSchema),
    schedule: Type.Optional(Type.String()),
    runtime: Type.Optional(ServiceRuntimeSchema),
  },
  { ref: 'cronJobDetailsPATCH' },
)

export type CronJobDetailsPATCH = Static<typeof CronJobDetailsPATCHSchema>

export const ServicePATCHSchema = Type.Object(
  {
    buildSourceId: Type.Optional(Paths1buildSources1BuildSourceIdParameters0Schema),
    autoDeploy: Type.Optional(AutoDeploySchema),
    autoDeployTrigger: Type.Optional(Type.Unknown()),
    repo: Type.Optional(Type.String()),
    branch: Type.Optional(Type.String()),
    image: Type.Optional(ImageSchema),
    name: Type.Optional(Type.String()),
    buildFilter: Type.Optional(BuildFilterSchema),
    rootDir: Type.Optional(Type.String()),
    serviceDetails: Type.Optional(
      Type.Union([
        StaticSiteDetailsPATCHSchema,
        WebServiceDetailsPATCHSchema,
        PrivateServiceDetailsPATCHSchema,
        BackgroundWorkerDetailsPATCHSchema,
        CronJobDetailsPATCHSchema,
      ]),
    ),
  },
  { ref: 'servicePATCH' },
)

export type ServicePATCH = Static<typeof ServicePATCHSchema>

export const EnvVarValueSchema = Type.Object({ value: Type.String() }, { ref: 'envVarValue' })

export type EnvVarValue = Static<typeof EnvVarValueSchema>

export const EnvVarGenerateValueSchema = Type.Object(
  { generateValue: Type.Boolean() },
  { ref: 'envVarGenerateValue' },
)

export type EnvVarGenerateValue = Static<typeof EnvVarGenerateValueSchema>

export const AddUpdateEnvVarInputSchema = Type.Union(
  [EnvVarValueSchema, EnvVarGenerateValueSchema],
  { ref: 'addUpdateEnvVarInput' },
)

export type AddUpdateEnvVarInput = Static<typeof AddUpdateEnvVarInputSchema>

export const PreviewInputSchema = Type.Object(
  {
    imagePath: Type.String({
      description:
        "Must be either a full URL or the relative path to an image. If a relative path, Render uses the base service's image URL as its root. For example, if the base service's image URL is `docker.io/library/nginx:latest`, then valid values are: `docker.io/library/nginx:<any tag or SHA>`, `library/nginx:<any tag or SHA>`, or `nginx:<any tag or SHA>`. Note that the path must match (only the tag or SHA can vary).",
      examples: ['docker.io/library/nginx:latest'],
    }),
    name: Type.Optional(
      Type.String({
        description:
          "A name for the service preview instance. If not specified, Render generates the name using the base service's name and the specified tag or SHA.",
        examples: ['preview'],
      }),
    ),
    plan: Type.Optional(PlanSchema),
  },
  { ref: 'previewInput' },
)

export type PreviewInput = Static<typeof PreviewInputSchema>

export const HeaderSchema = Type.Object(
  { id: Type.String(), path: Type.String(), name: Type.String(), value: Type.String() },
  { ref: 'header' },
)

export type Header = Static<typeof HeaderSchema>

export const NotificationOverrideWithCursorSchema = Type.Object(
  {
    override: Type.Object({
      serviceId: Type.String(),
      previewNotificationsEnabled:
        Paths1notificationSettings1overrides1services1ServiceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPreviewNotificationsEnabled,
      notificationsToSend:
        Paths1notificationSettings1overrides1services1ServiceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesNotificationsToSend,
    }),
    cursor: CursorSchema,
  },
  { ref: 'notificationOverrideWithCursor' },
)

export type NotificationOverrideWithCursor = Static<typeof NotificationOverrideWithCursorSchema>

export const OwnerSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    email: Type.String(),
    ipAllowList: Type.Optional(Type.Array(CidrBlockAndDescriptionSchema)),
    twoFactorAuthEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether two-factor authentication is enabled for the owner. Only present if `type` is `user`.',
      }),
    ),
    type: Type.Union([Type.Literal('user'), Type.Literal('team')]),
  },
  { ref: 'owner' },
)

export type Owner = Static<typeof OwnerSchema>

export const TeamMemberRoleSchema = Type.Union(
  [
    Type.Literal('ADMIN'),
    Type.Literal('DEVELOPER'),
    Type.Literal('WORKSPACE_CONTRIBUTOR'),
    Type.Literal('WORKSPACE_BILLING'),
    Type.Literal('WORKSPACE_VIEWER'),
  ],
  {
    ref: 'teamMemberRole',
    description: "The member's workspace role. Values are always returned in uppercase.",
    examples: ['DEVELOPER'],
  },
)

export type TeamMemberRole = Static<typeof TeamMemberRoleSchema>

export const TeamMemberSchema = Type.Object(
  {
    userId: Type.String(),
    name: Type.String(),
    email: Type.String(),
    status: Type.Union([Type.Literal('active'), Type.Literal('inactive')]),
    role: TeamMemberRoleSchema,
    mfaEnabled: Type.Boolean(),
  },
  { ref: 'teamMember' },
)

export type TeamMember = Static<typeof TeamMemberSchema>

export const TeamMembersSchema = Type.Array(TeamMemberSchema, { ref: 'teamMembers' })

export type TeamMembers = Static<typeof TeamMembersSchema>

export const OwnerWithCursorSchema = Type.Object(
  { owner: Type.Optional(OwnerSchema), cursor: Type.Optional(CursorSchema) },
  { ref: 'ownerWithCursor' },
)

export type OwnerWithCursor = Static<typeof OwnerWithCursorSchema>

export const RouteSchema = Type.Object(
  {
    id: Type.String(),
    type: RouteTypeSchema,
    source: Type.String(),
    destination: Type.String(),
    priority: Type.Integer({
      description: 'Redirect and Rewrite Rules are applied in priority order starting at 0',
    }),
  },
  { ref: 'route' },
)

export type Route = Static<typeof RouteSchema>

export const HeaderWithCursorSchema = Type.Object(
  { header: HeaderSchema, cursor: Type.String() },
  { ref: 'headerWithCursor' },
)

export type HeaderWithCursor = Static<typeof HeaderWithCursorSchema>

export const RouteWithCursorSchema = Type.Object(
  { route: RouteSchema, cursor: Type.String() },
  { ref: 'routeWithCursor' },
)

export type RouteWithCursor = Static<typeof RouteWithCursorSchema>

export const RoutePatchSchema = Type.Object(
  {
    priority: Type.Integer({
      description:
        'Redirect and Rewrite Rules are applied in priority order starting at 0. Moves this route to the specified priority and adjusts other route priorities accordingly.',
    }),
  },
  { ref: 'routePatch' },
)

export type RoutePatch = Static<typeof RoutePatchSchema>

export const RoutePutSchema = Type.Object(
  {
    type: RouteTypeSchema,
    source: Type.String({ examples: ['/:bar/foo'] }),
    destination: Type.String({ examples: ['/foo/:bar'] }),
  },
  { ref: 'routePut' },
)

export type RoutePut = Static<typeof RoutePutSchema>

export const ServiceTypeShortSchema = Type.Union(
  [
    Type.Literal('static'),
    Type.Literal('web'),
    Type.Literal('pserv'),
    Type.Literal('worker'),
    Type.Literal('cron'),
  ],
  { ref: 'serviceTypeShort' },
)

export type ServiceTypeShort = Static<typeof ServiceTypeShortSchema>

export const EnvVarSchema = Type.Object(
  { key: Type.String(), value: Type.String() },
  { ref: 'envVar' },
)

export type EnvVar = Static<typeof EnvVarSchema>

export const EnvVarWithCursorSchema = Type.Object(
  { envVar: EnvVarSchema, cursor: CursorSchema },
  { ref: 'envVarWithCursor' },
)

export type EnvVarWithCursor = Static<typeof EnvVarWithCursorSchema>

export const CustomDomainSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    domainType: Type.Union([Type.Literal('apex'), Type.Literal('subdomain')]),
    publicSuffix: Type.String(),
    redirectForName: Type.String(),
    verificationStatus: Type.Union([Type.Literal('verified'), Type.Literal('unverified')]),
    createdAt: Type.String({ format: 'date-time' }),
    server: Type.Optional(
      Type.Object({ id: Type.Optional(Type.String()), name: Type.Optional(Type.String()) }),
    ),
  },
  { ref: 'customDomain' },
)

export type CustomDomain = Static<typeof CustomDomainSchema>

export const CustomDomainWithCursorSchema = Type.Object(
  { customDomain: CustomDomainSchema, cursor: CursorSchema },
  { ref: 'customDomainWithCursor' },
)

export type CustomDomainWithCursor = Static<typeof CustomDomainWithCursorSchema>

export const ErrorSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    message: Type.Optional(Type.String()),
    code: Type.Optional(
      Type.String({
        description:
          'A stable, machine-readable identifier present on specific errors that clients can handle specially. Each endpoint documents the codes it can return. The errorCode schema lists the full vocabulary of codes.',
      }),
    ),
  },
  { ref: 'error' },
)

export type Error = Static<typeof ErrorSchema>

export const ErrorCodeSchema = Type.Union(
  [
    Type.Literal('insufficient_token_scope'),
    Type.Literal('multiple_regions'),
    Type.Literal('duplicate_saved_search_name'),
    Type.Literal('too_many_resources'),
    Type.Literal('preauth_consent_required'),
    Type.Literal('preauth_declined'),
    Type.Literal('preauth_attempt_spent'),
    Type.Literal('preauth_no_payment_method'),
    Type.Literal('preauth_unavailable'),
    Type.Literal('cursor_origin_receipt_expired'),
    Type.Literal('cursor_origin_receipt_invalid'),
    Type.Literal('sandbox_not_running'),
    Type.Literal('snapshot_creating'),
    Type.Literal('snapshot_not_available'),
    Type.Literal('snapshot_plan_mismatch'),
    Type.Literal('snapshot_not_found'),
    Type.Literal('build_not_found'),
    Type.Literal('build_not_succeeded'),
    Type.Literal('invalid_sandbox_group_id'),
    Type.Literal('invalid_snapshot_id'),
    Type.Literal('invalid_owner_id'),
    Type.Literal('invalid_status'),
    Type.Literal('invalid_cursor'),
    Type.Literal('invalid_limit'),
    Type.Literal('invalid_snapshot_name'),
    Type.Literal('invalid_sandbox_name'),
    Type.Literal('sandbox_group_suspended'),
    Type.Literal('sandbox_group_limit_reached'),
    Type.Literal('default_sandbox_group_not_deletable'),
    Type.Literal('invalid_sandbox_plan'),
    Type.Literal('invalid_timeout_seconds'),
    Type.Literal('build_source_region_mismatch'),
    Type.Literal('image_in_use'),
  ],
  {
    ref: 'errorCode',
    description:
      'The machine-readable codes that can appear in the error object\'s "code" field. The field is a plain string so new codes are not breaking changes; this vocabulary exists so generated clients get typed constants. OpenAPI cannot deprecate individual enum values, so deprecation notes live in x-enum-descriptions.',
  },
)

export type ErrorCode = Static<typeof ErrorCodeSchema>

export const KeyValuePlanSchema = Type.Union(
  [
    Type.Literal('free'),
    Type.Literal('starter'),
    Type.Literal('standard'),
    Type.Literal('pro'),
    Type.Literal('pro_plus'),
    Type.Literal('custom'),
    Type.Literal('256mb'),
    Type.Literal('1g'),
    Type.Literal('5g'),
    Type.Literal('10g'),
    Type.Literal('20g'),
    Type.Literal('40g'),
  ],
  { ref: 'keyValuePlan' },
)

export type KeyValuePlan = Static<typeof KeyValuePlanSchema>

export const MaxmemoryPolicySchema = Type.Union(
  [
    Type.Literal('noeviction'),
    Type.Literal('allkeys_lfu'),
    Type.Literal('allkeys_lru'),
    Type.Literal('allkeys_random'),
    Type.Literal('volatile_lfu'),
    Type.Literal('volatile_lru'),
    Type.Literal('volatile_random'),
    Type.Literal('volatile_ttl'),
  ],
  { ref: 'maxmemoryPolicy', description: 'The eviction policy for the Key Value instance' },
)

export type MaxmemoryPolicy = Static<typeof MaxmemoryPolicySchema>

export const PersistenceModeSchema = Type.Union(
  [Type.Literal('journal_snapshot'), Type.Literal('snapshot'), Type.Literal('off')],
  {
    ref: 'persistenceMode',
    description:
      "The persistence mode for the Key Value instance. The default for paid instances is journal_snapshot (both journaling and snapshots). Only turn off persistence if you're using this Key Value instance as a cache and are okay with losing data. Free instances do not have persistence.",
  },
)

export type PersistenceMode = Static<typeof PersistenceModeSchema>

export const KeyValuePOSTInputSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the Key Value instance' }),
    ownerId: Type.String({ description: 'The ID of the owner of the Key Value instance' }),
    plan: KeyValuePlanSchema,
    region: Type.Optional(RegionSchema),
    environmentId: Type.Optional(Type.String()),
    maxmemoryPolicy: Type.Optional(MaxmemoryPolicySchema),
    persistenceMode: Type.Optional(PersistenceModeSchema),
    ipAllowList: Type.Optional(Type.Array(CidrBlockAndDescriptionSchema)),
  },
  { ref: 'keyValuePOSTInput', description: 'Input type for creating a Key Value instance' },
)

export type KeyValuePOSTInput = Static<typeof KeyValuePOSTInputSchema>

export const KeyValuePATCHInputSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The name of the Key Value instance' })),
    plan: Type.Optional(KeyValuePlanSchema),
    maxmemoryPolicy: Type.Optional(MaxmemoryPolicySchema),
    persistenceMode: Type.Optional(PersistenceModeSchema),
    ipAllowList: Type.Optional(Type.Array(CidrBlockAndDescriptionSchema)),
  },
  { ref: 'keyValuePATCHInput', description: 'Input type for updating a Key Value instance' },
)

export type KeyValuePATCHInput = Static<typeof KeyValuePATCHInputSchema>

export const DatabaseStatusSchema = Type.Union(
  [
    Type.Literal('creating'),
    Type.Literal('available'),
    Type.Literal('unavailable'),
    Type.Literal('config_restart'),
    Type.Literal('suspended'),
    Type.Literal('maintenance_scheduled'),
    Type.Literal('maintenance_in_progress'),
    Type.Literal('recovery_failed'),
    Type.Literal('recovery_in_progress'),
    Type.Literal('unknown'),
    Type.Literal('updating_instance'),
  ],
  { ref: 'databaseStatus' },
)

export type DatabaseStatus = Static<typeof DatabaseStatusSchema>

export const KeyValueOptionsSchema = Type.Object(
  {
    maxmemoryPolicy: Type.Optional(Type.String()),
    persistenceMode: Type.Optional(PersistenceModeSchema),
  },
  { ref: 'keyValueOptions', description: 'Options for a Key Value instance' },
)

export type KeyValueOptions = Static<typeof KeyValueOptionsSchema>

export const KeyValueSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the Key Value instance' }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The creation time of the Key Value instance',
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The last updated time of the Key Value instance',
    }),
    status: DatabaseStatusSchema,
    region: RegionSchema,
    plan: KeyValuePlanSchema,
    name: Type.String({ description: 'The name of the Key Value instance' }),
    owner: OwnerSchema,
    options: KeyValueOptionsSchema,
    ipAllowList: Type.Array(CidrBlockAndDescriptionSchema, {
      description: 'The IP allow list for the Key Value instance',
    }),
    environmentId: Type.Optional(
      Type.String({
        description: 'The ID of the environment the Key Value instance is associated with',
      }),
    ),
    version: Type.String({ description: 'The version of Key Value' }),
    dashboardUrl: Type.String({
      description: 'The URL to view the Key Value instance in the Render Dashboard',
    }),
  },
  { ref: 'keyValue', description: 'A Key Value instance' },
)

export type KeyValue = Static<typeof KeyValueSchema>

export const KeyValueWithCursorSchema = Type.Object(
  { keyValue: KeyValueSchema, cursor: CursorSchema },
  { ref: 'keyValueWithCursor' },
)

export type KeyValueWithCursor = Static<typeof KeyValueWithCursorSchema>

export const KeyValueDetailSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the Key Value instance' }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The creation time of the Key Value instance',
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The last updated time of the Key Value instance',
    }),
    status: DatabaseStatusSchema,
    region: RegionSchema,
    plan: KeyValuePlanSchema,
    name: Type.String({ description: 'The name of the Key Value instance' }),
    owner: OwnerSchema,
    options: KeyValueOptionsSchema,
    ipAllowList: Type.Array(CidrBlockAndDescriptionSchema, {
      description: 'The IP allow list for the Key Value instance',
    }),
    environmentId: Type.Optional(
      Type.String({
        description: 'The ID of the environment the Key Value instance is associated with',
      }),
    ),
    version: Type.String({ description: 'The version of Key Value' }),
    maintenance: Type.Optional(Type.Unknown()),
  },
  { ref: 'keyValueDetail', description: 'A Key Value instance' },
)

export type KeyValueDetail = Static<typeof KeyValueDetailSchema>

export const KeyValueConnectionInfoSchema = Type.Object(
  {
    internalConnectionString: Type.String({
      description: 'The connection string to use from within Render',
    }),
    externalConnectionString: Type.String({
      description: 'The connection string to use from outside Render',
    }),
    cliCommand: Type.String({
      description: 'The CLI (redis-cli or valkey-cli) command to connect to the Key Value instance',
    }),
  },
  { ref: 'keyValueConnectionInfo', description: 'A Key Value instance' },
)

export type KeyValueConnectionInfo = Static<typeof KeyValueConnectionInfoSchema>

export const RedisPlanSchema = Type.Union(
  [
    Type.Literal('free'),
    Type.Literal('starter'),
    Type.Literal('standard'),
    Type.Literal('pro'),
    Type.Literal('pro_plus'),
    Type.Literal('custom'),
    Type.Literal('256mb'),
    Type.Literal('1g'),
    Type.Literal('5g'),
    Type.Literal('10g'),
    Type.Literal('20g'),
    Type.Literal('40g'),
  ],
  { ref: 'redisPlan' },
)

export type RedisPlan = Static<typeof RedisPlanSchema>

export const RedisPOSTInputSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the Redis instance' }),
    ownerId: Type.String({ description: 'The ID of the owner of the Redis instance' }),
    plan: RedisPlanSchema,
    region: Type.Optional(RegionSchema),
    environmentId: Type.Optional(Type.String()),
    maxmemoryPolicy: Type.Optional(MaxmemoryPolicySchema),
    persistenceMode: Type.Optional(PersistenceModeSchema),
    ipAllowList: Type.Optional(Type.Array(CidrBlockAndDescriptionSchema)),
  },
  { ref: 'redisPOSTInput', description: 'Input type for creating a Redis instance' },
)

export type RedisPOSTInput = Static<typeof RedisPOSTInputSchema>

export const RedisPATCHInputSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The name of the Redis instance' })),
    plan: Type.Optional(RedisPlanSchema),
    maxmemoryPolicy: Type.Optional(MaxmemoryPolicySchema),
    persistenceMode: Type.Optional(PersistenceModeSchema),
    ipAllowList: Type.Optional(Type.Array(CidrBlockAndDescriptionSchema)),
  },
  { ref: 'redisPATCHInput', description: 'Input type for updating a Redis instance' },
)

export type RedisPATCHInput = Static<typeof RedisPATCHInputSchema>

export const RedisOptionsSchema = Type.Object(
  {
    maxmemoryPolicy: Type.Optional(Type.String()),
    persistenceMode: Type.Optional(PersistenceModeSchema),
  },
  { ref: 'redisOptions', description: 'Options for a Redis instance' },
)

export type RedisOptions = Static<typeof RedisOptionsSchema>

export const RedisSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the Redis instance' }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The creation time of the Redis instance',
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The last updated time of the Redis instance',
    }),
    status: DatabaseStatusSchema,
    region: RegionSchema,
    plan: RedisPlanSchema,
    name: Type.String({ description: 'The name of the Redis instance' }),
    owner: OwnerSchema,
    options: RedisOptionsSchema,
    ipAllowList: Type.Array(CidrBlockAndDescriptionSchema, {
      description: 'The IP allow list for the Redis instance',
    }),
    environmentId: Type.Optional(
      Type.String({
        description: 'The ID of the environment the Redis instance is associated with',
      }),
    ),
    version: Type.String({ description: 'The version of Redis' }),
    dashboardUrl: Type.String({
      description: 'The URL to view the Redis instance in the Render Dashboard',
    }),
  },
  { ref: 'redis', description: 'A Redis instance' },
)

export type Redis = Static<typeof RedisSchema>

export const RedisWithCursorSchema = Type.Object(
  { redis: RedisSchema, cursor: CursorSchema },
  { ref: 'redisWithCursor' },
)

export type RedisWithCursor = Static<typeof RedisWithCursorSchema>

export const RedisDetailSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the Redis instance' }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The creation time of the Redis instance',
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The last updated time of the Redis instance',
    }),
    status: DatabaseStatusSchema,
    region: RegionSchema,
    plan: RedisPlanSchema,
    name: Type.String({ description: 'The name of the Redis instance' }),
    owner: OwnerSchema,
    options: RedisOptionsSchema,
    ipAllowList: Type.Array(CidrBlockAndDescriptionSchema, {
      description: 'The IP allow list for the Redis instance',
    }),
    environmentId: Type.Optional(
      Type.String({
        description: 'The ID of the environment the Redis instance is associated with',
      }),
    ),
    version: Type.String({ description: 'The version of Redis' }),
    maintenance: Type.Optional(
      Type.Object({
        id: Paths1maintenance1MaintenanceRunIDGetParameters0Schema,
        type: Type.String(),
        scheduledAt: Type.String({ format: 'date-time' }),
        pendingMaintenanceBy: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'If present, the maintenance run cannot be scheduled for later than this date-time.',
          }),
        ),
        state: Paths1maintenanceGetParameters2SchemaItems,
      }),
    ),
  },
  { ref: 'redisDetail', description: 'A Redis instance' },
)

export type RedisDetail = Static<typeof RedisDetailSchema>

export const RedisConnectionInfoSchema = Type.Object(
  {
    internalConnectionString: Type.String({
      description: 'The connection string to use from within Render',
    }),
    externalConnectionString: Type.String({
      description: 'The connection string to use from outside Render',
    }),
    redisCLICommand: Type.String({
      description: 'The Redis CLI command to connect to the Redis instance',
    }),
  },
  { ref: 'redisConnectionInfo', description: 'A Redis instance' },
)

export type RedisConnectionInfo = Static<typeof RedisConnectionInfoSchema>

export const DeployModeSchema = Type.Optional(
  Type.Union([Type.Literal('deploy_only'), Type.Literal('build_and_deploy')], {
    ref: 'DeployMode',
    description:
      'Controls deployment behavior when triggering a deploy.\n\n- `deploy_only`: Deploy the last successful build without rebuilding (minimizes downtime)\n- `build_and_deploy`: Build new code and deploy it (default behavior when not specified)\n\n**Note:** `deployMode` cannot be combined with `buildId`. `deploy_only` cannot be combined with\n`commitId`, `imageUrl`, or `clearCache`, as those are build related fields.\n',
    default: 'build_and_deploy',
  }),
)

export type DeployMode = Static<typeof DeployModeSchema>

export const ProjectSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the project' }),
    createdAt: Type.String({ format: 'date-time' }),
    updatedAt: Type.String({ format: 'date-time' }),
    name: Type.String({ description: 'The name of the project' }),
    owner: OwnerSchema,
    environmentIds: Type.Array(Type.String({ description: 'The ID of the environment' }), {
      description: 'The environments associated with the project',
    }),
  },
  { ref: 'project', description: 'A project is a collection of environments' },
)

export type Project = Static<typeof ProjectSchema>

export const ProjectWithCursorSchema = Type.Object(
  { project: ProjectSchema, cursor: CursorSchema },
  { ref: 'projectWithCursor' },
)

export type ProjectWithCursor = Static<typeof ProjectWithCursorSchema>

export const ProtectedStatusSchema = Type.Union(
  [Type.Literal('unprotected'), Type.Literal('protected')],
  {
    ref: 'protectedStatus',
    description:
      'Indicates whether an environment is `unprotected` or `protected`. Only admin users can perform destructive actions in `protected` environments.',
  },
)

export type ProtectedStatus = Static<typeof ProtectedStatusSchema>

export const NetworkIsolationEnabledSchema = Type.Boolean({
  ref: 'networkIsolationEnabled',
  description: 'Indicates whether network connections across environments are allowed.',
})

export type NetworkIsolationEnabled = Static<typeof NetworkIsolationEnabledSchema>

export const ProjectPOSTEnvironmentInputSchema = Type.Object(
  {
    name: Type.String(),
    protectedStatus: Type.Optional(ProtectedStatusSchema),
    networkIsolationEnabled: Type.Optional(NetworkIsolationEnabledSchema),
    ipAllowList: Type.Optional(Type.Array(CidrBlockAndDescriptionSchema)),
  },
  { ref: 'projectPOSTEnvironmentInput' },
)

export type ProjectPOSTEnvironmentInput = Static<typeof ProjectPOSTEnvironmentInputSchema>

export const ProjectPOSTInputSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the project' }),
    ownerId: Type.String({ description: 'The ID of the owner that the project belongs to' }),
    environments: Type.Array(ProjectPOSTEnvironmentInputSchema, {
      description: 'The environments to create when creating the project',
    }),
  },
  { ref: 'projectPOSTInput' },
)

export type ProjectPOSTInput = Static<typeof ProjectPOSTInputSchema>

export const ProjectPATCHInputSchema = Type.Object(
  { name: Type.Optional(Type.String()) },
  { ref: 'projectPATCHInput', description: 'Input type for updating a project' },
)

export type ProjectPATCHInput = Static<typeof ProjectPATCHInputSchema>

export const EnvironmentPOSTInputSchema = Type.Object(
  {
    name: Type.String(),
    projectId: Type.String(),
    protectedStatus: Type.Optional(ProtectedStatusSchema),
    networkIsolationEnabled: Type.Optional(NetworkIsolationEnabledSchema),
    ipAllowList: Type.Optional(Type.Array(CidrBlockAndDescriptionSchema)),
  },
  { ref: 'environmentPOSTInput' },
)

export type EnvironmentPOSTInput = Static<typeof EnvironmentPOSTInputSchema>

export const EnvironmentResourcesPOSTInputSchema = Type.Object(
  {
    resourceIds: Type.Array(
      Type.String({
        description: 'The ID of an env group, a service, a Postgres database, or a Redis instance',
      }),
    ),
  },
  { ref: 'environmentResourcesPOSTInput' },
)

export type EnvironmentResourcesPOSTInput = Static<typeof EnvironmentResourcesPOSTInputSchema>

export const EnvironmentPATCHInputSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    networkIsolationEnabled: Type.Optional(NetworkIsolationEnabledSchema),
    protectedStatus: Type.Optional(ProtectedStatusSchema),
    ipAllowList: Type.Optional(Type.Array(CidrBlockAndDescriptionSchema)),
  },
  { ref: 'environmentPATCHInput' },
)

export type EnvironmentPATCHInput = Static<typeof EnvironmentPATCHInputSchema>

export const EnvironmentSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    projectId: Type.String(),
    databasesIds: Type.Array(Type.String()),
    ipAllowList: Type.Optional(Type.Array(CidrBlockAndDescriptionSchema)),
    redisIds: Type.Array(Type.String()),
    serviceIds: Type.Array(Type.String()),
    envGroupIds: Type.Array(Type.String()),
    protectedStatus: ProtectedStatusSchema,
    networkIsolationEnabled: NetworkIsolationEnabledSchema,
  },
  { ref: 'environment' },
)

export type Environment = Static<typeof EnvironmentSchema>

export const EnvironmentWithCursorSchema = Type.Object(
  { environment: EnvironmentSchema, cursor: CursorSchema },
  { ref: 'environmentWithCursor', description: 'An environment with a cursor' },
)

export type EnvironmentWithCursor = Static<typeof EnvironmentWithCursorSchema>

export const EnvGroupPOSTInputSchema = Type.Object(
  {
    name: Type.String(),
    ownerId: Type.String(),
    envVars: Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
    secretFiles: Type.Optional(
      Type.Array(
        Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
      ),
    ),
    serviceIds: Type.Optional(
      Type.Array(Type.String({ description: 'List of serviceIds to link the envGroup to' })),
    ),
    environmentId: Type.Optional(Type.String()),
  },
  { ref: 'envGroupPOSTInput' },
)

export type EnvGroupPOSTInput = Static<typeof EnvGroupPOSTInputSchema>

export const EnvGroupPATCHInputSchema = Type.Object(
  { name: Type.String() },
  { ref: 'envGroupPATCHInput' },
)

export type EnvGroupPATCHInput = Static<typeof EnvGroupPATCHInputSchema>

export const EnvGroupLinkSchema = Type.Object(
  { id: Type.String(), name: Type.String(), type: ServiceTypeShortSchema },
  { ref: 'envGroupLink' },
)

export type EnvGroupLink = Static<typeof EnvGroupLinkSchema>

export const EnvGroupMetaSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    ownerId: Type.String(),
    createdAt: Type.String({ format: 'date-time' }),
    updatedAt: Type.String({ format: 'date-time' }),
    serviceLinks: Type.Array(EnvGroupLinkSchema, {
      description: 'List of serviceIds linked to the envGroup',
    }),
    environmentId: Type.Optional(Type.String()),
  },
  { ref: 'envGroupMeta' },
)

export type EnvGroupMeta = Static<typeof EnvGroupMetaSchema>

export const SecretFileSchema = Type.Object(
  { name: Type.String(), content: Type.String() },
  { ref: 'secretFile' },
)

export type SecretFile = Static<typeof SecretFileSchema>

export const EnvGroupSchema = Type.Intersect(
  [
    EnvGroupMetaSchema,
    Type.Object({
      envVars: Type.Optional(
        Type.Array(EnvVarSchema, {
          description:
            "Omitted if the caller doesn't have the permission to read the environment group's secret values.",
        }),
      ),
      secretFiles: Type.Optional(
        Type.Array(SecretFileSchema, {
          description:
            "Omitted if the caller doesn't have the permission to read the environment group's secret values.",
        }),
      ),
    }),
  ],
  { ref: 'envGroup' },
)

export type EnvGroup = Static<typeof EnvGroupSchema>

export const SecretFileWithCursorSchema = Type.Object(
  { secretFile: SecretFileSchema, cursor: CursorSchema },
  { ref: 'secretFileWithCursor' },
)

export type SecretFileWithCursor = Static<typeof SecretFileWithCursorSchema>

export const ReadReplicaInputSchema = Type.Object(
  { name: Type.String({ description: 'The display name of the replica instance.' }) },
  { ref: 'readReplicaInput' },
)

export type ReadReplicaInput = Static<typeof ReadReplicaInputSchema>

export const ReadReplicasInputSchema = Type.Array(ReadReplicaInputSchema, {
  ref: 'readReplicasInput',
})

export type ReadReplicasInput = Static<typeof ReadReplicasInputSchema>

export const PostgresVersionSchema = Type.Union(
  [
    Type.Literal('11'),
    Type.Literal('12'),
    Type.Literal('13'),
    Type.Literal('14'),
    Type.Literal('15'),
    Type.Literal('16'),
    Type.Literal('17'),
    Type.Literal('18'),
  ],
  { ref: 'postgresVersion', description: 'The PostgreSQL version' },
)

export type PostgresVersion = Static<typeof PostgresVersionSchema>

export const PostgresPOSTInputSchema = Type.Object(
  {
    databaseName: Type.Optional(Type.String({ default: 'randomly generated' })),
    databaseUser: Type.Optional(Type.String({ default: 'randomly generated' })),
    datadogAPIKey: Type.Optional(
      Type.String({
        description: 'The Datadog API key for the Datadog agent to monitor the new database.',
      }),
    ),
    datadogSite: Type.Optional(
      Type.String({
        description: "Datadog region to use for monitoring the new database. Defaults to 'US1'.",
        examples: ['US1'],
      }),
    ),
    name: Type.String({
      description: 'The name of the database as it will appear in the Render Dashboard',
    }),
    enableHighAvailability: Type.Optional(Type.Boolean({ default: false })),
    environmentId: Type.Optional(Type.String()),
    ownerId: Type.String({ description: 'The ID of the workspace to create the database for' }),
    plan: Type.Union([
      Type.Literal('free'),
      Type.Literal('starter'),
      Type.Literal('standard'),
      Type.Literal('pro'),
      Type.Literal('pro_plus'),
      Type.Literal('custom'),
      Type.Literal('basic_256mb'),
      Type.Literal('basic_1gb'),
      Type.Literal('basic_4gb'),
      Type.Literal('pro_4gb'),
      Type.Literal('pro_8gb'),
      Type.Literal('pro_16gb'),
      Type.Literal('pro_32gb'),
      Type.Literal('pro_64gb'),
      Type.Literal('pro_128gb'),
      Type.Literal('pro_192gb'),
      Type.Literal('pro_256gb'),
      Type.Literal('pro_384gb'),
      Type.Literal('pro_512gb'),
      Type.Literal('accelerated_16gb'),
      Type.Literal('accelerated_32gb'),
      Type.Literal('accelerated_64gb'),
      Type.Literal('accelerated_128gb'),
      Type.Literal('accelerated_256gb'),
      Type.Literal('accelerated_384gb'),
      Type.Literal('accelerated_512gb'),
      Type.Literal('accelerated_768gb'),
      Type.Literal('accelerated_1024gb'),
      Type.Literal('0.1c-256mb'),
      Type.Literal('0.5c-1g'),
      Type.Literal('1c-2g'),
      Type.Literal('1c-4g'),
      Type.Literal('2c-4g'),
      Type.Literal('2c-8g'),
      Type.Literal('2c-16g'),
      Type.Literal('4c-16g'),
      Type.Literal('4c-32g'),
      Type.Literal('8c-32g'),
      Type.Literal('8c-64g'),
      Type.Literal('16c-64g'),
      Type.Literal('16c-128g'),
      Type.Literal('32c-128g'),
      Type.Literal('32c-256g'),
      Type.Literal('48c-192g'),
      Type.Literal('48c-384g'),
      Type.Literal('64c-256g'),
      Type.Literal('64c-512g'),
      Type.Literal('96c-384g'),
      Type.Literal('96c-768g'),
      Type.Literal('128c-512g'),
      Type.Literal('128c-1024g'),
    ]),
    diskSizeGB: Type.Optional(
      Type.Integer({
        description: 'The number of gigabytes of disk space to allocate for the database',
      }),
    ),
    enableDiskAutoscaling: Type.Optional(Type.Boolean({ default: false })),
    connectionPool: Type.Optional(
      Type.String({
        description: "What connection pool to use (if any) out of 'pgbouncer' and 'none'",
        default: 'none',
      }),
    ),
    region: Type.Optional(RegionSchema),
    ipAllowList: Type.Optional(Type.Array(CidrBlockAndDescriptionSchema)),
    readReplicas: Type.Optional(ReadReplicasInputSchema),
    version: PostgresVersionSchema,
  },
  { ref: 'postgresPOSTInput', description: 'Input for creating a database' },
)

export type PostgresPOSTInput = Static<typeof PostgresPOSTInputSchema>

export const PostgresPATCHInputSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    plan: Type.Optional(Type.Unknown()),
    diskSizeGB: Type.Optional(
      Type.Integer({
        description: 'The number of gigabytes of disk space to allocate for the database',
      }),
    ),
    enableDiskAutoscaling: Type.Optional(Type.Boolean()),
    connectionPool: Type.Optional(
      Type.String({
        description: "What connection pool to use (if any) out of 'pgbouncer' and 'none'",
        default: 'none',
      }),
    ),
    enableHighAvailability: Type.Optional(Type.Boolean()),
    datadogAPIKey: Type.Optional(
      Type.String({
        description:
          'The Datadog API key for the Datadog agent to monitor the database. Pass empty string to remove. Restarts Postgres on change.',
      }),
    ),
    datadogSite: Type.Optional(
      Type.String({
        description: "Datadog region to use for monitoring the new database. Defaults to 'US1'.",
        examples: ['US1'],
      }),
    ),
    ipAllowList: Type.Optional(Type.Array(CidrBlockAndDescriptionSchema)),
    readReplicas: Type.Optional(ReadReplicasInputSchema),
  },
  { ref: 'postgresPATCHInput' },
)

export type PostgresPATCHInput = Static<typeof PostgresPATCHInputSchema>

export const ReadReplicaSchema = Type.Object(
  {
    id: Type.String({ description: 'The replica instance identifier.' }),
    name: Type.String({ description: 'The display name of the replica instance.' }),
  },
  { ref: 'readReplica' },
)

export type ReadReplica = Static<typeof ReadReplicaSchema>

export const ReadReplicasSchema = Type.Array(ReadReplicaSchema, { ref: 'readReplicas' })

export type ReadReplicas = Static<typeof ReadReplicasSchema>

export const PostgresConnectionInfoSchema = Type.Object(
  {
    password: Type.String(),
    internalConnectionString: Type.String(),
    externalConnectionString: Type.String(),
    internalConnectionPoolString: Type.Optional(Type.String()),
    externalConnectionPoolString: Type.Optional(Type.String()),
    psqlCommand: Type.String(),
  },
  { ref: 'postgresConnectionInfo' },
)

export type PostgresConnectionInfo = Static<typeof PostgresConnectionInfoSchema>

export const DatabaseRoleSchema = Type.Union([Type.Literal('primary'), Type.Literal('replica')], {
  ref: 'databaseRole',
})

export type DatabaseRole = Static<typeof DatabaseRoleSchema>

export const PostgresSchema = Type.Object(
  {
    id: Type.String(),
    ipAllowList: Type.Array(CidrBlockAndDescriptionSchema),
    createdAt: Type.String({ format: 'date-time' }),
    updatedAt: Type.String({ format: 'date-time' }),
    expiresAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time at which the database will be expire. Applies to free tier databases only.',
      }),
    ),
    databaseName: Type.String(),
    databaseUser: Type.String(),
    environmentId: Type.Optional(Type.String()),
    highAvailabilityEnabled: Type.Boolean(),
    name: Type.String(),
    owner: OwnerSchema,
    plan: Type.Unknown(),
    diskSizeGB: Type.Optional(Type.Integer()),
    primaryPostgresID: Type.Optional(Type.String()),
    region: RegionSchema,
    readReplicas: ReadReplicasSchema,
    role: DatabaseRoleSchema,
    status: DatabaseStatusSchema,
    version: PostgresVersionSchema,
    suspended: Type.Union([Type.Literal('suspended'), Type.Literal('not_suspended')]),
    suspenders: Type.Array(SuspenderTypeSchema),
    dashboardUrl: Type.String({
      description: 'The URL to view the Postgres instance in the Render Dashboard',
    }),
    diskAutoscalingEnabled: Type.Boolean(),
    connectionPool: Type.String({
      description: "What connection pool to use (if any) out of 'pgbouncer' and 'none'",
    }),
  },
  { ref: 'postgres' },
)

export type Postgres = Static<typeof PostgresSchema>

export const PostgresWithCursorSchema = Type.Object(
  { postgres: PostgresSchema, cursor: CursorSchema },
  { ref: 'postgresWithCursor' },
)

export type PostgresWithCursor = Static<typeof PostgresWithCursorSchema>

export const PostgresDetailSchema = Type.Object(
  {
    id: Type.String(),
    ipAllowList: Type.Array(CidrBlockAndDescriptionSchema),
    createdAt: Type.String({ format: 'date-time' }),
    updatedAt: Type.String({ format: 'date-time' }),
    expiresAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time at which the database will be expire. Applies to free tier databases only.',
      }),
    ),
    dashboardUrl: Type.String({
      description: 'The URL to view the Postgres instance in the Render Dashboard',
    }),
    databaseName: Type.String(),
    databaseUser: Type.String(),
    environmentId: Type.Optional(Type.String()),
    highAvailabilityEnabled: Type.Boolean(),
    maintenance: Type.Optional(Type.Unknown()),
    name: Type.String(),
    owner: OwnerSchema,
    plan: Type.Unknown(),
    diskSizeGB: Type.Optional(Type.Integer()),
    primaryPostgresID: Type.Optional(Type.String()),
    region: RegionSchema,
    readReplicas: ReadReplicasSchema,
    role: DatabaseRoleSchema,
    status: DatabaseStatusSchema,
    version: PostgresVersionSchema,
    suspended: Type.Union([Type.Literal('suspended'), Type.Literal('not_suspended')]),
    suspenders: Type.Array(SuspenderTypeSchema),
    diskAutoscalingEnabled: Type.Boolean(),
    connectionPool: Type.String({
      description: "What connection pool to use (if any) out of 'pgbouncer' and 'none'",
    }),
  },
  { ref: 'postgresDetail' },
)

export type PostgresDetail = Static<typeof PostgresDetailSchema>

export const CronJobRunSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the run' }),
    status: Type.Union([
      Type.Literal('pending'),
      Type.Literal('successful'),
      Type.Literal('unsuccessful'),
      Type.Literal('canceled'),
    ]),
    startedAt: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2021-07-15T07:20:05.777035-07:00'] }),
    ),
    finishedAt: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2021-07-15T07:20:05.777035-07:00'] }),
    ),
    triggeredBy: Type.Optional(Type.String({ description: 'user who triggered the cron job run' })),
    canceledBy: Type.Optional(Type.String({ description: 'user who canceled the cron job run' })),
  },
  { ref: 'cronJobRun', description: 'A run of a cron job' },
)

export type CronJobRun = Static<typeof CronJobRunSchema>

export const SandboxWithCursorSchema = Type.Object(
  {
    sandbox: Paths1sandboxesPostResponses201ContentApplication1jsonSchemaAllOf0,
    cursor: CursorSchema,
  },
  {
    ref: 'sandboxWithCursor',
    description: 'A sandbox with a cursor for fetching the next page of results.',
  },
)

export type SandboxWithCursor = Static<typeof SandboxWithCursorSchema>

export const ExecutionWithCursorSchema = Type.Object(
  {
    execution: Paths1sandboxes1SandboxId1execs1ExecIdGetResponses200ContentApplication1jsonSchema,
    cursor: CursorSchema,
  },
  {
    ref: 'executionWithCursor',
    description: 'A sandbox execution with a cursor for fetching the next page of results.',
  },
)

export type ExecutionWithCursor = Static<typeof ExecutionWithCursorSchema>

export const SandboxSnapshotWithCursorSchema = Type.Object(
  {
    snapshot: Paths1sandboxes1SandboxId1snapshotsPostResponses202ContentApplication1jsonSchema,
    cursor: CursorSchema,
  },
  {
    ref: 'sandboxSnapshotWithCursor',
    description: 'A sandbox snapshot with a cursor for fetching the next page of results.',
  },
)

export type SandboxSnapshotWithCursor = Static<typeof SandboxSnapshotWithCursorSchema>

export const SandboxBuildWithCursorSchema = Type.Object(
  {
    build: Paths1sandboxGroups1SandboxGroupId1buildsPostResponses201ContentApplication1jsonSchema,
    cursor: CursorSchema,
  },
  {
    ref: 'sandboxBuildWithCursor',
    description: 'A sandbox build with a cursor for fetching the next page of results.',
  },
)

export type SandboxBuildWithCursor = Static<typeof SandboxBuildWithCursorSchema>

export const SandboxGroupWithCursorSchema = Type.Object(
  {
    sandboxGroup: Paths1sandboxGroupsPostResponses201ContentApplication1jsonSchema,
    cursor: CursorSchema,
  },
  {
    ref: 'sandboxGroupWithCursor',
    description: 'A sandbox group with a cursor for fetching the next page of results.',
  },
)

export type SandboxGroupWithCursor = Static<typeof SandboxGroupWithCursorSchema>

export const BlueprintWithCursorSchema = Type.Object(
  {
    blueprint: Paths1blueprints1BlueprintIdPatchResponses200ContentApplication1jsonSchema,
    cursor: CursorSchema,
  },
  { ref: 'blueprintWithCursor', description: 'A Blueprint with a cursor' },
)

export type BlueprintWithCursor = Static<typeof BlueprintWithCursorSchema>

export const SyncWithCursorSchema = Type.Object(
  {
    sync: Type.Object({
      id: Type.String({ pattern: '^exe-[0-9a-z]{20}$', examples: ['exe-cph1rs3idesc73a2b2mg'] }),
      commit: Type.Object({ id: Type.String() }),
      startedAt: Type.Optional(Type.String({ format: 'date-time' })),
      completedAt: Type.Optional(Type.String({ format: 'date-time' })),
      state: Type.Union([
        Type.Literal('created'),
        Type.Literal('pending'),
        Type.Literal('running'),
        Type.Literal('error'),
        Type.Literal('success'),
      ]),
    }),
    cursor: CursorSchema,
  },
  { ref: 'syncWithCursor', description: 'A Blueprint sync with a cursor' },
)

export type SyncWithCursor = Static<typeof SyncWithCursorSchema>

export const ServiceEventWithCursorSchema = Type.Object(
  {
    event: Type.Object({
      id: Paths1events1EventIdParameters0Schema,
      timestamp: Type.String({ format: 'date-time' }),
      serviceId: Type.String(),
      type: EventTypeParamSchemaAnyOf0ParamsSchema,
      details:
        Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0,
    }),
    cursor: CursorSchema,
  },
  { ref: 'serviceEventWithCursor', description: 'A service event with a cursor' },
)

export type ServiceEventWithCursor = Static<typeof ServiceEventWithCursorSchema>

export const JobWithCursorSchema = Type.Object(
  {
    job: Paths1services1ServiceId1jobsPostResponses201ContentApplication1jsonSchema,
    cursor: CursorSchema,
  },
  { ref: 'jobWithCursor' },
)

export type JobWithCursor = Static<typeof JobWithCursorSchema>

export const UserSchema = Type.Object(
  {
    id: Type.String({ description: "The authenticated user's ID." }),
    email: Type.String(),
    name: Type.String(),
  },
  { ref: 'user' },
)

export type User = Static<typeof UserSchema>

export const WebhookWithCursorSchema = Type.Object(
  { webhook: Paths1webhooksPostResponses201ContentApplication1jsonSchema, cursor: CursorSchema },
  { ref: 'webhookWithCursor' },
)

export type WebhookWithCursor = Static<typeof WebhookWithCursorSchema>

export const WebhookEventWithCursorSchema = Type.Object(
  {
    webhookEvent: Type.Object({
      id: Type.String({ description: 'the id of the webhook event' }),
      eventId: Type.String({ description: 'the id of the event that triggered the webhook' }),
      eventType: Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesType,
      sentAt: Type.String({ format: 'date-time' }),
      statusCode: Type.Optional(Type.Integer()),
      responseBody: Type.Optional(Type.String()),
      error: Type.Optional(
        Type.String({
          description:
            'error is populated when an error occurs without a response such as a timeout',
        }),
      ),
    }),
    cursor: CursorSchema,
  },
  { ref: 'webhookEventWithCursor' },
)

export type WebhookEventWithCursor = Static<typeof WebhookEventWithCursorSchema>

export const ServiceInstanceSchema = Type.Object(
  { id: Type.String(), createdAt: Type.String({ format: 'date-time' }) },
  { ref: 'serviceInstance' },
)

export type ServiceInstance = Static<typeof ServiceInstanceSchema>

export const OutboundIpsSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('shared'), Type.Literal('dedicated')], {
      description:
        '`dedicated` if a dedicated IP set applies to the resource, `shared` if its traffic originates from the shared Render IPs for its region.\n',
    }),
    dedicatedIpId: Type.Optional(
      Type.String({
        description:
          'The dedicated IP set the traffic originates from. Only present when `type` is `dedicated`.',
        examples: ['egs-abc123'],
      }),
    ),
    ips: Type.Array(Type.String(), {
      description: "The IP addresses the resource's outbound traffic originates from.",
    }),
  },
  { ref: 'outboundIps' },
)

export type OutboundIps = Static<typeof OutboundIpsSchema>

export const TaskRunWithCursorSchema = Type.Object(
  { taskRun: Paths1taskRunsPostResponses202ContentApplication1jsonSchema, cursor: CursorSchema },
  { ref: 'taskRunWithCursor' },
)

export type TaskRunWithCursor = Static<typeof TaskRunWithCursorSchema>

export const FlowWithCursorSchema = Type.Object(
  { flow: Paths1flows1FlowIdGetResponses200ContentApplication1jsonSchema, cursor: CursorSchema },
  { ref: 'flowWithCursor' },
)

export type FlowWithCursor = Static<typeof FlowWithCursorSchema>

export const FlowRunWithCursorSchema = Type.Object(
  { flowRun: Paths1flowRunsPostResponses202ContentApplication1jsonSchema, cursor: CursorSchema },
  { ref: 'flowRunWithCursor' },
)

export type FlowRunWithCursor = Static<typeof FlowRunWithCursorSchema>

export const CursorParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CustomDomainIdOrNameParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DeployIdParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const LimitParamParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 100,
          () => 'must be <= 100',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const AuditLogLimitParamParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 1000,
          () => 'must be <= 1000',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const OwnerIdPathParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const RegionPathParamParamsSchema = resolver(toStandardSchemaV1(RegionSchema))
export const UserIdPathParamParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ pattern: '^usr-[0-9a-v]{20}$', examples: ['usr-5k6m7n8p9q0r1s2t3u4v'] }),
  ),
)
export const OwnerIdParamParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const WorkflowIdParamParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const WorkflowVersionIdParamParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String())),
)
export const ResourceIdParamParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const ServiceIdParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CronJobIdParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ServiceIdsParamParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const StartTimeParamParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] })),
)
export const EndTimeParamParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] })),
)
export const NameParamParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const ServiceTypeParamParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(ServiceTypeSchema)),
)
export const EnvParamParamsSchema = resolver(toStandardSchemaV1(Type.Array(ServiceRuntimeSchema)))
export const RuntimeParamParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(ServiceRuntimeSchema)),
)
export const RegionParamParamsSchema = resolver(toStandardSchemaV1(Type.Array(RegionSchema)))
export const SuspendedParamParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(Type.Union([Type.Literal('suspended'), Type.Literal('not_suspended')])),
  ),
)
export const CreatedBeforeParamParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const CreatedAfterParamParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const UpdatedBeforeParamParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const UpdatedAfterParamParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const ProjectIdParamParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const EnvironmentIdParamParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String())),
)
export const IncludePreviewsParamParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'true',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const IncludeReplicasParamParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'true',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const EnvGroupIdParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const EnvVarKeyParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SecretFileNameParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const EventTypeParamParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Union([
        Type.Literal('artifact_fetch_failed'),
        Type.Literal('artifact_source_changed'),
        Type.Literal('autoscaling_config_changed'),
        Type.Literal('autoscaling_ended'),
        Type.Literal('autoscaling_started'),
        Type.Literal('branch_deleted'),
        Type.Literal('build_ended'),
        Type.Literal('build_started'),
        Type.Literal('commit_ignored'),
        Type.Literal('cron_job_run_ended'),
        Type.Literal('cron_job_run_started'),
        Type.Literal('deploy_ended'),
        Type.Literal('deploy_started'),
        Type.Literal('disk_created'),
        Type.Literal('disk_updated'),
        Type.Literal('disk_deleted'),
        Type.Literal('disk_snapshot_restored'),
        Type.Literal('service_disk_usage_high'),
        Type.Literal('service_disk_usage_recovered'),
        Type.Literal('image_pull_failed'),
        Type.Literal('initial_deploy_hook_ended'),
        Type.Literal('initial_deploy_hook_started'),
        Type.Literal('instance_count_changed'),
        Type.Literal('job_run_ended'),
        Type.Literal('maintenance_mode_enabled'),
        Type.Literal('maintenance_mode_uri_updated'),
        Type.Literal('maintenance_ended'),
        Type.Literal('maintenance_started'),
        Type.Literal('pipeline_minutes_exhausted'),
        Type.Literal('plan_changed'),
        Type.Literal('pre_deploy_ended'),
        Type.Literal('pre_deploy_started'),
        Type.Literal('server_available'),
        Type.Literal('server_failed'),
        Type.Literal('server_hardware_failure'),
        Type.Literal('server_restarted'),
        Type.Literal('service_resumed'),
        Type.Literal('service_suspended'),
        Type.Literal('suspender_added'),
        Type.Literal('suspender_removed'),
        Type.Literal('zero_downtime_redeploy_ended'),
        Type.Literal('zero_downtime_redeploy_started'),
        Type.Literal('auto_deploy_disabled'),
        Type.Literal('auto_deploy_enabled'),
      ]),
    ]),
  ),
)

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const _400BadRequestResponse = {
  description: 'The request could not be understood by the server.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const _400MetricsBadRequestResponse = {
  description:
    "The request could not be understood by the server. The error body's\noptional `code` field identifies specific failures that clients can\nhandle machine-readably.\n\nError codes:\n- `too_many_resources`: the project or environment named by the\n  `project` or `environment` filter contains more resources than a\n  single query supports (maximum 50)\n- `multiple_regions`: the queried resources span more than one region\n",
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const _400TaskRunMetricsBadRequestResponse = {
  description:
    "The request could not be understood by the server. The error body's\noptional `code` field identifies specific failures that clients can\nhandle machine-readably.\n\nError codes:\n- `multiple_regions`: the queried resources span more than one region\n",
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const _401UnauthorizedResponse = {
  description: 'Authorization information is missing or invalid.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const _402PaymentRequiredResponse = {
  description: 'You must enter payment information to perform this request.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const _403ForbiddenResponse = {
  description:
    "You do not have permissions for the requested resource. If a scoped API token does not satisfy the endpoint's minimum scope requirements, the response has code insufficient_token_scope and its message lists all minimum required scopes. Broader scopes that include their permissions also satisfy the requirements. Passing this check does not guarantee access to the requested resource or to conditional operations.",
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const _404NotFoundResponse = {
  description: 'Unable to find the requested resource.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const _406NotAcceptableResponse = {
  description: 'Unable to generate preferred media types as specified by Accept request header.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const _409ConflictResponse = {
  description: 'The current state of the resource conflicts with this request.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const _410GoneResponse = {
  description: 'The requested resource is no longer available.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const _413RequestEntityTooLargeResponse = {
  description: 'The request body exceeded the maximum allowed size.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const _429RateLimitResponse = {
  description:
    'Rate limit has been surpassed.\n\nRate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and `RateLimit-Reset` on successful responses so clients can track their remaining quota.\n',
  headers: {
    'Retry-After': {
      description: 'Seconds to wait before retrying the request.',
      schema: resolver(toStandardSchemaV1(Type.Integer({ examples: [30] }))),
    },
    'RateLimit-Limit': {
      description: 'Maximum number of requests allowed in the current window.',
      schema: resolver(toStandardSchemaV1(Type.Integer({ examples: [100] }))),
    },
    'RateLimit-Remaining': {
      description:
        'Number of requests remaining in the current window. `0` when the request rate limit is exceeded; may be nonzero for capacity limits or temporary conflicts.',
      schema: resolver(toStandardSchemaV1(Type.Integer({ examples: [0] }))),
    },
    'RateLimit-Reset': {
      description: 'Seconds until the current rate limit window resets.',
      schema: resolver(toStandardSchemaV1(Type.Integer({ examples: [30] }))),
    },
  },
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
      example: { message: 'rate limit exceeded' },
    },
  },
}
export const _500InternalServerErrorResponse = {
  description: 'An unexpected server error has occurred.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const _503ServiceUnavailableResponse = {
  description: 'Server currently unavailable.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const _400SandboxGroupBadRequestResponse = {
  description:
    'The request is invalid.\n\n- `invalid_sandbox_group_id`: The group ID is malformed.\n',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const _400SandboxBuildBadRequestResponse = {
  description:
    'The request is invalid.\n\n- `invalid_sandbox_group_id`: The group ID is malformed.\n- The build ID is malformed.\n',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const _400SandboxSnapshotBadRequestResponse = {
  description:
    'The request is invalid.\n\n- `invalid_sandbox_group_id`: The group ID is malformed.\n- `invalid_snapshot_id`: The snapshot ID is malformed.\n',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const _404SandboxBuildNotFoundResponse = {
  description:
    'The requested resource was not found.\n\n- `build_not_found`: The build does not exist or belongs to another sandbox group.\n',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const _409SandboxGroupSuspendedResponse = {
  description:
    'The current state of the resource conflicts with this request.\n\n- `sandbox_group_suspended`: The group is suspended.\n',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const _409SandboxConnectConflictResponse = {
  description:
    'The current state of the resource conflicts with this request.\n\n- `sandbox_not_running`: The sandbox is terminated or errored.\n- `sandbox_group_suspended`: The sandbox group is suspended.\n',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const _429SandboxCredentialRateLimitOrConflictResponse = {
  description:
    'Rate limit has been surpassed.\n\nRate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and `RateLimit-Reset` on successful responses so clients can track their remaining quota.\n\nTemporary conflicts while applying credential changes can also cause this response.\n',
  headers: {
    'Retry-After': {
      description: 'Seconds to wait before retrying the request.',
      schema: resolver(toStandardSchemaV1(Type.Integer({ examples: [30] }))),
    },
    'RateLimit-Limit': {
      description: 'Maximum number of requests allowed in the current window.',
      schema: resolver(toStandardSchemaV1(Type.Integer({ examples: [100] }))),
    },
    'RateLimit-Remaining': {
      description:
        'Number of requests remaining in the current window. `0` when the request rate limit is exceeded; may be nonzero for capacity limits or temporary conflicts.',
      schema: resolver(toStandardSchemaV1(Type.Integer({ examples: [0] }))),
    },
    'RateLimit-Reset': {
      description: 'Seconds until the current rate limit window resets.',
      schema: resolver(toStandardSchemaV1(Type.Integer({ examples: [30] }))),
    },
  },
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
      example: { message: 'rate limit exceeded' },
    },
  },
}
export const Logs200ResponseResponse = {
  description: 'A collection of logs with pagination metadata',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            {
              hasMore: Type.Boolean({ description: 'True if there are more logs to fetch' }),
              nextStartTime: Type.String({
                format: 'date-time',
                description:
                  'The start time to use in the next query to fetch the next set of logs',
                examples: ['2021-07-15T07:20:05.777035-07:00'],
              }),
              nextEndTime: Type.String({
                format: 'date-time',
                description: 'The end time to use in the next query to fetch the next set of logs',
                examples: ['2021-07-15T07:20:05.777035-07:00'],
              }),
              logs: Type.Array(Paths1logs1subscribeGetResponses101ContentApplication1jsonSchema),
            },
            { description: 'A run of a cron job' },
          ),
        ),
      ),
    },
  },
}
export const LogsValues200ResponseResponse = {
  description: 'An array of possible values for a log label',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
  },
}
