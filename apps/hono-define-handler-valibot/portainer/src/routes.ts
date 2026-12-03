import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AuthAuthenticatePayloadSchema = v.object({
  Password: v.pipe(v.string(), v.description('Password'), v.metadata({ examples: ['mypassword'] })),
  Username: v.pipe(v.string(), v.description('Username'), v.metadata({ examples: ['admin'] })),
})

export type AuthAuthenticatePayload = v.InferOutput<typeof AuthAuthenticatePayloadSchema>

export const AuthAuthenticateResponseSchema = v.partial(
  v.object({
    jwt: v.pipe(
      v.string(),
      v.description('JWT token used to authenticate against the API'),
      v.metadata({
        examples: [
          'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789abcdefghijklmnopqrstuvwxyzAB',
        ],
      }),
    ),
  }),
)

export type AuthAuthenticateResponse = v.InferOutput<typeof AuthAuthenticateResponseSchema>

export const AuthOauthPayloadSchema = v.partial(
  v.object({ Code: v.pipe(v.string(), v.description('OAuth code returned from OAuth Provided')) }),
)

export type AuthOauthPayload = v.InferOutput<typeof AuthOauthPayloadSchema>

export const BackupBackupPayloadSchema = v.partial(v.object({ Password: v.string() }))

export type BackupBackupPayload = v.InferOutput<typeof BackupBackupPayloadSchema>

export const BackupRestorePayloadSchema = v.partial(
  v.object({
    FileContent: v.array(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    FileName: v.string(),
    Password: v.string(),
  }),
)

export type BackupRestorePayload = v.InferOutput<typeof BackupRestorePayloadSchema>

export const BuildBuildInfoSchema = v.partial(
  v.object({
    BuildNumber: v.string(),
    GitCommit: v.string(),
    GoVersion: v.string(),
    ImageTag: v.string(),
    NodejsVersion: v.string(),
    PnpmVersion: v.string(),
    WebpackVersion: v.string(),
  }),
)

export type BuildBuildInfo = v.InferOutput<typeof BuildBuildInfoSchema>

export const BuildDependenciesInfoSchema = v.partial(
  v.object({
    ComposeVersion: v.string(),
    DockerVersion: v.string(),
    HelmVersion: v.string(),
    KubectlVersion: v.string(),
  }),
)

export type BuildDependenciesInfo = v.InferOutput<typeof BuildDependenciesInfoSchema>

export const BuildRuntimeInfoSchema = v.partial(v.object({ Env: v.array(v.string()) }))

export type BuildRuntimeInfo = v.InferOutput<typeof BuildRuntimeInfoSchema>

export const ContainersContainerGpusResponseSchema = v.partial(v.object({ gpus: v.string() }))

export type ContainersContainerGpusResponse = v.InferOutput<
  typeof ContainersContainerGpusResponseSchema
>

export const PortainerCustomTemplatePlatformSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
])

export type PortainerCustomTemplatePlatform = v.InferOutput<
  typeof PortainerCustomTemplatePlatformSchema
>

export const PortainerStackTypeSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
  v.literal(3),
])

export type PortainerStackType = v.InferOutput<typeof PortainerStackTypeSchema>

export const PortainerCustomTemplateVariableDefinitionSchema = v.partial(
  v.object({
    defaultValue: v.pipe(v.string(), v.metadata({ examples: ['default value'] })),
    description: v.pipe(v.string(), v.metadata({ examples: ['Description'] })),
    label: v.pipe(v.string(), v.metadata({ examples: ['My Variable'] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['MY_VAR'] })),
  }),
)

export type PortainerCustomTemplateVariableDefinition = v.InferOutput<
  typeof PortainerCustomTemplateVariableDefinitionSchema
>

export const CustomtemplatesCustomTemplateFromFileContentPayloadSchema = v.object({
  Description: v.pipe(
    v.string(),
    v.description('Description of the template'),
    v.metadata({ examples: ['High performance web server'] }),
  ),
  EdgeTemplate: v.optional(
    v.pipe(
      v.boolean(),
      v.description('EdgeTemplate indicates if this template purpose for Edge Stack'),
      v.metadata({ examples: [false] }),
    ),
  ),
  FileContent: v.pipe(v.string(), v.description('Content of stack file')),
  Logo: v.optional(
    v.pipe(
      v.string(),
      v.description("URL of the template's logo"),
      v.metadata({ examples: ['https://portainer.io/img/logo.svg'] }),
    ),
  ),
  Note: v.optional(
    v.pipe(
      v.string(),
      v.description('A note that will be displayed in the UI. Supports HTML content'),
      v.metadata({ examples: ['This is my <b>custom</b> template'] }),
    ),
  ),
  Platform: v.optional(
    v.pipe(
      PortainerCustomTemplatePlatformSchema,
      v.description(
        "Platform associated to the template.\nValid values are: 1 - 'linux', 2 - 'windows'\nRequired for Docker stacks",
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  Title: v.pipe(
    v.string(),
    v.description('Title of the template'),
    v.metadata({ examples: ['Nginx'] }),
  ),
  Type: v.pipe(
    PortainerStackTypeSchema,
    v.description('Type of created stack:\n* 1 - swarm\n* 2 - compose\n* 3 - kubernetes'),
    v.metadata({ examples: [1] }),
  ),
  Variables: v.optional(
    v.pipe(
      v.array(PortainerCustomTemplateVariableDefinitionSchema),
      v.description('Definitions of variables in the stack file'),
    ),
  ),
})

export type CustomtemplatesCustomTemplateFromFileContentPayload = v.InferOutput<
  typeof CustomtemplatesCustomTemplateFromFileContentPayloadSchema
>

export const CustomtemplatesCustomTemplateFromGitRepositoryPayloadSchema = v.object({
  ComposeFilePathInRepository: v.pipe(
    v.optional(v.string(), 'docker-compose.yml'),
    v.description('Path to the Stack file inside the Git repository'),
    v.metadata({ examples: ['docker-compose.yml'] }),
  ),
  Description: v.pipe(
    v.string(),
    v.description('Description of the template'),
    v.metadata({ examples: ['High performance web server'] }),
  ),
  EdgeTemplate: v.optional(
    v.pipe(
      v.boolean(),
      v.description('EdgeTemplate indicates if this template purpose for Edge Stack'),
      v.metadata({ examples: [false] }),
    ),
  ),
  IsComposeFormat: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'IsComposeFormat indicates if the Kubernetes template is created from a Docker Compose file',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  Logo: v.optional(
    v.pipe(
      v.string(),
      v.description("URL of the template's logo"),
      v.metadata({ examples: ['https://portainer.io/img/logo.svg'] }),
    ),
  ),
  Note: v.optional(
    v.pipe(
      v.string(),
      v.description('A note that will be displayed in the UI. Supports HTML content'),
      v.metadata({ examples: ['This is my <b>custom</b> template'] }),
    ),
  ),
  Platform: v.optional(
    v.pipe(
      PortainerCustomTemplatePlatformSchema,
      v.description(
        "Platform associated to the template.\nValid values are: 1 - 'linux', 2 - 'windows'\nRequired for Docker stacks",
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  RepositoryAuthentication: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
      ),
      v.metadata({ examples: [true] }),
    ),
  ),
  RepositoryPassword: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Deprecated: use SourceID instead. Password used in basic authentication. Required when RepositoryAuthentication is true.',
      ),
      v.metadata({ examples: ['myGitPassword'] }),
    ),
  ),
  RepositoryReferenceName: v.optional(
    v.pipe(
      v.string(),
      v.description('Reference name of a Git repository hosting the Stack file'),
      v.metadata({ examples: ['refs/heads/master'] }),
    ),
  ),
  RepositoryURL: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
      ),
      v.metadata({ examples: ['https://github.com/openfaas/faas'] }),
    ),
  ),
  RepositoryUsername: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Deprecated: use SourceID instead. Username used in basic authentication. Required when RepositoryAuthentication is true.',
      ),
      v.metadata({ examples: ['myGitUsername'] }),
    ),
  ),
  SourceID: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
    ),
    v.metadata({ examples: [1] }),
  ),
  TLSSkipVerify: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  Title: v.pipe(
    v.string(),
    v.description('Title of the template'),
    v.metadata({ examples: ['Nginx'] }),
  ),
  Type: v.pipe(
    PortainerStackTypeSchema,
    v.description('Type of created stack:\n* 1 - swarm\n* 2 - compose\n* 3 - kubernetes'),
    v.metadata({ examples: [1] }),
  ),
  Variables: v.optional(
    v.pipe(
      v.array(PortainerCustomTemplateVariableDefinitionSchema),
      v.description('Definitions of variables in the stack file'),
    ),
  ),
})

export type CustomtemplatesCustomTemplateFromGitRepositoryPayload = v.InferOutput<
  typeof CustomtemplatesCustomTemplateFromGitRepositoryPayloadSchema
>

export const CustomtemplatesCustomTemplateUpdatePayloadSchema = v.object({
  ComposeFilePathInRepository: v.pipe(
    v.optional(v.string(), 'docker-compose.yml'),
    v.description('Path to the Stack file inside the Git repository'),
    v.metadata({ examples: ['docker-compose.yml'] }),
  ),
  Description: v.pipe(
    v.string(),
    v.description('Description of the template'),
    v.metadata({ examples: ['High performance web server'] }),
  ),
  EdgeTemplate: v.optional(
    v.pipe(
      v.boolean(),
      v.description('EdgeTemplate indicates if this template purpose for Edge Stack'),
      v.metadata({ examples: [false] }),
    ),
  ),
  FileContent: v.pipe(v.string(), v.description('Content of stack file')),
  IsComposeFormat: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'IsComposeFormat indicates if the Kubernetes template is created from a Docker Compose file',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  Logo: v.optional(
    v.pipe(
      v.string(),
      v.description("URL of the template's logo"),
      v.metadata({ examples: ['https://portainer.io/img/logo.svg'] }),
    ),
  ),
  Note: v.optional(
    v.pipe(
      v.string(),
      v.description('A note that will be displayed in the UI. Supports HTML content'),
      v.metadata({ examples: ['This is my <b>custom</b> template'] }),
    ),
  ),
  Platform: v.optional(
    v.pipe(
      PortainerCustomTemplatePlatformSchema,
      v.description(
        "Platform associated to the template.\nValid values are: 1 - 'linux', 2 - 'windows'\nRequired for Docker stacks",
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  RepositoryAuthentication: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Deprecated: use SourceID instead. Use authentication to clone the Git repository.',
      ),
      v.metadata({ examples: [true] }),
    ),
  ),
  RepositoryPassword: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Deprecated: use SourceID instead. Password used in basic authentication or token used in token authentication. Required when RepositoryAuthentication is true.',
      ),
      v.metadata({ examples: ['myGitPassword'] }),
    ),
  ),
  RepositoryReferenceName: v.optional(
    v.pipe(
      v.string(),
      v.description('Reference name of a Git repository hosting the Stack file'),
      v.metadata({ examples: ['refs/heads/master'] }),
    ),
  ),
  RepositoryURL: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
      ),
      v.metadata({ examples: ['https://github.com/openfaas/faas'] }),
    ),
  ),
  RepositoryUsername: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Deprecated: use SourceID instead. Username used in basic authentication. Required when RepositoryAuthentication is true.',
      ),
      v.metadata({ examples: ['myGitUsername'] }),
    ),
  ),
  SourceID: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  TLSSkipVerify: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  Title: v.pipe(
    v.string(),
    v.description('Title of the template'),
    v.metadata({ examples: ['Nginx'] }),
  ),
  Type: v.pipe(
    PortainerStackTypeSchema,
    v.description('Type of created stack (1 - swarm, 2 - compose, 3 - kubernetes)'),
    v.metadata({ examples: [1] }),
  ),
  Variables: v.optional(
    v.pipe(
      v.array(PortainerCustomTemplateVariableDefinitionSchema),
      v.description('Definitions of variables in the stack file'),
    ),
  ),
})

export type CustomtemplatesCustomTemplateUpdatePayload = v.InferOutput<
  typeof CustomtemplatesCustomTemplateUpdatePayloadSchema
>

export const CustomtemplatesFileResponseSchema = v.partial(v.object({ FileContent: v.string() }))

export type CustomtemplatesFileResponse = v.InferOutput<typeof CustomtemplatesFileResponseSchema>

export const StatsContainerStatsSchema = v.partial(
  v.object({
    healthy: v.pipe(v.number(), v.integer()),
    running: v.pipe(v.number(), v.integer()),
    stopped: v.pipe(v.number(), v.integer()),
    total: v.pipe(v.number(), v.integer()),
    unhealthy: v.pipe(v.number(), v.integer()),
  }),
)

export type StatsContainerStats = v.InferOutput<typeof StatsContainerStatsSchema>

export const DockerImagesCountersSchema = v.partial(
  v.object({ size: v.pipe(v.number(), v.integer()), total: v.pipe(v.number(), v.integer()) }),
)

export type DockerImagesCounters = v.InferOutput<typeof DockerImagesCountersSchema>

export const DockerDashboardResponseSchema = v.partial(
  v.object({
    containers: StatsContainerStatsSchema,
    images: DockerImagesCountersSchema,
    networks: v.pipe(v.number(), v.integer()),
    services: v.pipe(v.number(), v.integer()),
    stacks: v.pipe(v.number(), v.integer()),
    volumes: v.pipe(v.number(), v.integer()),
  }),
)

export type DockerDashboardResponse = v.InferOutput<typeof DockerDashboardResponseSchema>

export const EdgeDeployerOptionsPayloadSchema = v.partial(
  v.object({
    ForceRecreate: v.pipe(
      v.boolean(),
      v.description(
        'ForceRecreate is a flag indicating if the agent must force the redeployment of the stack.\nThis field is only used when the Force Redeployment is triggered.\nOnce the stack is redeployed, this field will be reset to false.\nFor standard edge agent, this field is used in agent side\nFor async edge agent, this field is used in both agent side and server side.\nThis flag drives `docker compose up --force-recreate` option',
      ),
    ),
    Prune: v.pipe(
      v.boolean(),
      v.description(
        'Prune is a flag indicating if the agent must prune the containers or not when creating/updating an edge stack\nThis flag drives `docker compose up --remove-orphans` and `docker stack up --prune` options\nUsed only for EE',
      ),
    ),
    RemoveVolumes: v.pipe(
      v.boolean(),
      v.description(
        'RemoveVolumes is a flag indicating if the agent must remove the named volumes declared\nin the compose file and anonymouse volumes attached to containers\nThis flag drives `docker compose down --volumes` option\nUsed only for EE',
      ),
    ),
  }),
)

export type EdgeDeployerOptionsPayload = v.InferOutput<typeof EdgeDeployerOptionsPayloadSchema>

export const EdgeRegistryCredentialsSchema = v.partial(
  v.object({ Secret: v.string(), ServerURL: v.string(), Username: v.string() }),
)

export type EdgeRegistryCredentials = v.InferOutput<typeof EdgeRegistryCredentialsSchema>

export const FilesystemDirEntrySchema = v.partial(
  v.object({
    Content: v.string(),
    IsFile: v.boolean(),
    Name: v.string(),
    Permissions: v.pipe(v.number(), v.integer()),
  }),
)

export type FilesystemDirEntry = v.InferOutput<typeof FilesystemDirEntrySchema>

export const PortainerPairSchema = v.object({
  name: v.pipe(v.string(), v.metadata({ examples: ['name'] })),
  value: v.pipe(v.string(), v.metadata({ examples: ['value'] })),
})

export type PortainerPair = v.InferOutput<typeof PortainerPairSchema>

export const PortainerHelmConfigSchema = v.partial(
  v.object({
    Atomic: v.pipe(
      v.boolean(),
      v.description(
        'Atomic enables automatic rollback on deployment failure (equivalent to helm --atomic).\nUsed by both git repo and Helm repository deployments.',
      ),
      v.metadata({ examples: [true] }),
    ),
    ChartName: v.pipe(
      v.string(),
      v.description(
        'ChartName is the name of the Helm chart within the repository.\nRequired for Helm repository deployments.',
      ),
      v.metadata({ examples: ['nginx'] }),
    ),
    ChartPath: v.pipe(
      v.string(),
      v.description(
        'ChartPath is the path to a Helm chart folder within the cloned git repository.\nUsed exclusively for git repo helm deployments. Mutually exclusive with ChartURL.',
      ),
      v.metadata({ examples: ['charts/my-app'] }),
    ),
    ChartURL: v.pipe(
      v.string(),
      v.description(
        'ChartURL is the URL of a Helm chart repository.\nUsed exclusively for Helm repository deployments. Mutually exclusive with ChartPath.',
      ),
      v.metadata({ examples: ['https://charts.bitnami.com/bitnami'] }),
    ),
    ChartVersion: v.pipe(
      v.string(),
      v.description(
        'ChartVersion is the version of the Helm chart to deploy. Empty means latest.\nUsed exclusively for Helm repository deployments.',
      ),
      v.metadata({ examples: ['15.0.0'] }),
    ),
    Namespace: v.pipe(
      v.string(),
      v.description(
        'Namespace is the Kubernetes namespace to deploy the Helm chart into.\nUsed by both git repo and Helm repository deployments.',
      ),
      v.metadata({ examples: ['default'] }),
    ),
    Timeout: v.pipe(
      v.string(),
      v.description(
        'Timeout sets the deadline for Helm operations (equivalent to helm --timeout, e.g. "5m0s").\nUsed by both git repo and Helm repository deployments.',
      ),
      v.metadata({ examples: ['5m0s'] }),
    ),
    ValuesFiles: v.pipe(
      v.array(v.string()),
      v.description(
        'ValuesFiles is a list of relative paths to Helm values YAML files within the cloned git repository.\nUsed exclusively for git repo helm deployments.',
      ),
      v.metadata({ examples: [["['values/prod.yaml'", " 'values/secrets.yaml']"]] }),
    ),
    ValuesInline: v.pipe(
      v.string(),
      v.description(
        'ValuesInline is the inline YAML string of Helm values.\nUsed exclusively for Helm repository deployments.',
      ),
      v.metadata({ examples: ['replicaCount: 2'] }),
    ),
  }),
)

export type PortainerHelmConfig = v.InferOutput<typeof PortainerHelmConfigSchema>

export const EdgeStackPayloadSchema = v.partial(
  v.object({
    AlwaysCloneGitRepoForRelativePath: v.pipe(
      v.boolean(),
      v.description(
        'AlwaysCloneGitRepoForRelativePath is a flag indicating if the agent must always clone the git repository for relative path.\nThis field is only valid when SupportRelativePath is true.\nUsed only for EE',
      ),
    ),
    CreatedBy: v.pipe(
      v.string(),
      v.description(
        'CreatedBy is the username that created this stack\nUsed for adding labels to Kubernetes manifests',
      ),
    ),
    CreatedByUserId: v.pipe(
      v.string(),
      v.description(
        'CreatedByUserId is the user ID that created this stack\nUsed for adding labels to Kubernetes manifests',
      ),
    ),
    DeployerOptionsPayload: EdgeDeployerOptionsPayloadSchema,
    DirEntries: v.pipe(v.array(FilesystemDirEntrySchema), v.description('Content of stack folder')),
    EdgeUpdateID: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'EdgeUpdateID is the ID of the edge update related to this stack.\nUsed only for EE',
      ),
    ),
    EntryFileName: v.pipe(v.string(), v.description('Name of the stack entry file')),
    EnvVars: v.pipe(
      v.array(PortainerPairSchema),
      v.description(
        'Used only for EE\nEnvVars is a list of environment variables to inject into the stack',
      ),
    ),
    FilesystemPath: v.pipe(v.string(), v.description('Mount point for relative path')),
    ForceUpdate: v.pipe(
      v.boolean(),
      v.description(
        'ForceUpdate is a flag indicating if the agent must force the update of the stack.\nUsed only for EE',
      ),
    ),
    HelmConfig: v.pipe(
      PortainerHelmConfigSchema,
      v.description('HelmConfig represents the Helm configuration for an edge stack'),
    ),
    ID: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the stack')),
    Name: v.pipe(v.string(), v.description('Name of the stack')),
    Namespace: v.pipe(
      v.string(),
      v.description(
        'Namespace to use for kubernetes stack. Keep empty to use the manifest namespace.',
      ),
    ),
    PrePullImage: v.pipe(
      v.boolean(),
      v.description(
        'PrePullImage is a flag indicating if the agent must pull the image before deploying the stack.\nUsed only for EE',
      ),
    ),
    RePullImage: v.pipe(
      v.boolean(),
      v.description(
        'RePullImage is a flag indicating if the agent must pull the image if it is already present on the node.\nUsed only for EE',
      ),
    ),
    ReadyRePullImage: v.pipe(
      v.boolean(),
      v.description(
        'Used only for EE async edge agent\nReadyRePullImage is a flag to indicate whether the auto update is trigger to re-pull image\nDeprecated(2.36): use DeployerOptionsPayload.ForceRecreate instead',
      ),
    ),
    RegistryCredentials: v.pipe(
      v.array(EdgeRegistryCredentialsSchema),
      v.description(
        'RegistryCredentials holds the credentials for a Docker registry.\nUsed only for EE',
      ),
    ),
    RetryDeploy: v.pipe(
      v.boolean(),
      v.description(
        'RetryDeploy is a flag indicating if the agent must retry to deploy the stack if it fails.\nUsed only for EE',
      ),
    ),
    RetryPeriod: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'RetryPeriod specifies the duration, in seconds, for which the agent should continue attempting to deploy the stack after a failure\nUsed only for EE',
      ),
    ),
    RollbackTo: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'RollbackTo specifies the stack file version to rollback to (only support to rollback to the last version currently)',
      ),
    ),
    StackFileContent: v.pipe(
      v.string(),
      v.description(
        'Content of the stack file (for compatibility to agent version less than 2.19.0)',
      ),
    ),
    SupportPerDeviceConfigs: v.pipe(
      v.boolean(),
      v.description('Whether the edge stack supports per device configs'),
    ),
    SupportRelativePath: v.pipe(v.boolean(), v.description('Is relative path supported')),
    Version: v.pipe(v.pipe(v.number(), v.integer()), v.description('Version of the stack file')),
  }),
)

export type EdgeStackPayload = v.InferOutput<typeof EdgeStackPayloadSchema>

export const PortainerEndpointTypeSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
  v.literal(3),
  v.literal(4),
  v.literal(5),
  v.literal(6),
  v.literal(7),
])

export type PortainerEndpointType = v.InferOutput<typeof PortainerEndpointTypeSchema>

export const EdgegroupsDecoratedEdgeGroupSchema = v.partial(
  v.object({
    Dynamic: v.boolean(),
    EndpointIds: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Shadow to avoid exposing in the API'),
    ),
    EndpointTypes: v.array(PortainerEndpointTypeSchema),
    Endpoints: v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('Deprecated: only used for API responses'),
    ),
    HasEdgeJob: v.boolean(),
    HasEdgeStack: v.boolean(),
    Id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('EdgeGroup Identifier'),
      v.metadata({ examples: [1] }),
    ),
    Name: v.string(),
    PartialMatch: v.boolean(),
    TagIds: v.array(v.pipe(v.number(), v.integer())),
    TrustedEndpoints: v.array(v.pipe(v.number(), v.integer())),
  }),
)

export type EdgegroupsDecoratedEdgeGroup = v.InferOutput<typeof EdgegroupsDecoratedEdgeGroupSchema>

export const EdgegroupsEdgeGroupCreatePayloadSchema = v.partial(
  v.object({
    Dynamic: v.boolean(),
    Endpoints: v.array(v.pipe(v.number(), v.integer())),
    Name: v.string(),
    PartialMatch: v.boolean(),
    TagIDs: v.array(v.pipe(v.number(), v.integer())),
  }),
)

export type EdgegroupsEdgeGroupCreatePayload = v.InferOutput<
  typeof EdgegroupsEdgeGroupCreatePayloadSchema
>

export const EdgegroupsEdgeGroupUpdatePayloadSchema = v.partial(
  v.object({
    Dynamic: v.boolean(),
    Endpoints: v.array(v.pipe(v.number(), v.integer())),
    Name: v.string(),
    PartialMatch: v.boolean(),
    TagIDs: v.array(v.pipe(v.number(), v.integer())),
  }),
)

export type EdgegroupsEdgeGroupUpdatePayload = v.InferOutput<
  typeof EdgegroupsEdgeGroupUpdatePayloadSchema
>

export const EdgejobsEdgeJobCreateFromFileContentPayloadSchema = v.partial(
  v.object({
    CronExpression: v.string(),
    EdgeGroups: v.array(v.pipe(v.number(), v.integer())),
    Endpoints: v.array(v.pipe(v.number(), v.integer())),
    FileContent: v.string(),
    Name: v.string(),
    Recurring: v.boolean(),
  }),
)

export type EdgejobsEdgeJobCreateFromFileContentPayload = v.InferOutput<
  typeof EdgejobsEdgeJobCreateFromFileContentPayloadSchema
>

export const EdgejobsEdgeJobFileResponseSchema = v.partial(v.object({ FileContent: v.string() }))

export type EdgejobsEdgeJobFileResponse = v.InferOutput<typeof EdgejobsEdgeJobFileResponseSchema>

export const EdgejobsEdgeJobUpdatePayloadSchema = v.partial(
  v.object({
    CronExpression: v.string(),
    EdgeGroups: v.array(v.pipe(v.number(), v.integer())),
    Endpoints: v.array(v.pipe(v.number(), v.integer())),
    FileContent: v.string(),
    Name: v.string(),
    Recurring: v.boolean(),
  }),
)

export type EdgejobsEdgeJobUpdatePayload = v.InferOutput<typeof EdgejobsEdgeJobUpdatePayloadSchema>

export const EdgejobsFileResponseSchema = v.partial(v.object({ FileContent: v.string() }))

export type EdgejobsFileResponse = v.InferOutput<typeof EdgejobsFileResponseSchema>

export const PortainerEdgeJobLogsStatusSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
  v.literal(3),
])

export type PortainerEdgeJobLogsStatus = v.InferOutput<typeof PortainerEdgeJobLogsStatusSchema>

export const EdgejobsTaskContainerSchema = v.partial(
  v.object({
    EndpointId: v.pipe(v.number(), v.integer()),
    EndpointName: v.string(),
    Id: v.string(),
    LogsStatus: PortainerEdgeJobLogsStatusSchema,
  }),
)

export type EdgejobsTaskContainer = v.InferOutput<typeof EdgejobsTaskContainerSchema>

export const PortainerEdgeStackDeploymentTypeSchema = v.union([v.literal(0), v.literal(1)])

export type PortainerEdgeStackDeploymentType = v.InferOutput<
  typeof PortainerEdgeStackDeploymentTypeSchema
>

export const EdgestacksEdgeStackFromGitRepositoryPayloadSchema = v.object({
  DeploymentType: v.optional(
    v.pipe(
      PortainerEdgeStackDeploymentTypeSchema,
      v.description(
        "Deployment type to deploy this stack\nValid values are: 0 - 'compose', 1 - 'kubernetes'\ncompose is enabled only for docker environments\nkubernetes is enabled only for kubernetes environments",
      ),
      v.metadata({ examples: [0] }),
    ),
  ),
  EdgeGroups: v.pipe(
    v.array(v.pipe(v.number(), v.integer())),
    v.description('List of identifiers of EdgeGroups'),
    v.metadata({ examples: [[1]] }),
  ),
  FilePathInRepository: v.pipe(
    v.optional(v.string(), 'docker-compose.yml'),
    v.description('Path to the Stack file inside the Git repository'),
    v.metadata({ examples: ['docker-compose.yml'] }),
  ),
  Name: v.pipe(
    v.string(),
    v.description(
      'Name of the stack\nMax length: 255\nName must only contains lowercase characters, numbers, hyphens, or underscores\nName must start with a lowercase character or number\nExample: stack-name or stack_123 or stackName',
    ),
    v.metadata({ examples: ['stack-name'] }),
  ),
  Registries: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('List of Registries to use for this stack'),
    ),
  ),
  RepositoryAuthentication: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Deprecated: Use SourceID instead. Use basic authentication to clone the Git repository.',
      ),
      v.metadata({ examples: [true] }),
    ),
  ),
  RepositoryPassword: v.optional(
    v.pipe(
      v.string(),
      v.description('Deprecated: Use SourceID instead. Password used in basic authentication.'),
      v.metadata({ examples: ['myGitPassword'] }),
    ),
  ),
  RepositoryReferenceName: v.optional(
    v.pipe(
      v.string(),
      v.description('Reference name of a Git repository hosting the Stack file'),
      v.metadata({ examples: ['refs/heads/master'] }),
    ),
  ),
  RepositoryURL: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Deprecated: Use SourceID instead. URL of a Git repository hosting the Stack file.',
      ),
      v.metadata({ examples: ['https://github.com/openfaas/faas'] }),
    ),
  ),
  RepositoryUsername: v.optional(
    v.pipe(
      v.string(),
      v.description('Deprecated: Use SourceID instead. Username used in basic authentication.'),
      v.metadata({ examples: ['myGitUsername'] }),
    ),
  ),
  SourceID: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  TLSSkipVerify: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Deprecated: Use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  UseManifestNamespaces: v.optional(
    v.pipe(v.boolean(), v.description("Uses the manifest's namespaces instead of the default one")),
  ),
})

export type EdgestacksEdgeStackFromGitRepositoryPayload = v.InferOutput<
  typeof EdgestacksEdgeStackFromGitRepositoryPayloadSchema
>

export const EdgestacksEdgeStackFromStringPayloadSchema = v.object({
  DeploymentType: v.optional(
    v.pipe(
      PortainerEdgeStackDeploymentTypeSchema,
      v.description(
        "Deployment type to deploy this stack\nValid values are: 0 - 'compose', 1 - 'kubernetes'\ncompose is enabled only for docker environments\nkubernetes is enabled only for kubernetes environments",
      ),
      v.metadata({ examples: [0] }),
    ),
  ),
  EdgeGroups: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('List of identifiers of EdgeGroups'),
      v.metadata({ examples: [[1]] }),
    ),
  ),
  Name: v.pipe(
    v.string(),
    v.description(
      'Name of the stack\nMax length: 255\nName must only contains lowercase characters, numbers, hyphens, or underscores\nName must start with a lowercase character or number\nExample: stack-name or stack_123 or stackName',
    ),
    v.metadata({ examples: ['stack-name'] }),
  ),
  Registries: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('List of Registries to use for this stack'),
    ),
  ),
  StackFileContent: v.pipe(
    v.string(),
    v.description('Content of the Stack file'),
    v.metadata({ examples: ['version: 3\n services:\n web:\n image:nginx'] }),
  ),
  UseManifestNamespaces: v.optional(
    v.pipe(v.boolean(), v.description("Uses the manifest's namespaces instead of the default one")),
  ),
})

export type EdgestacksEdgeStackFromStringPayload = v.InferOutput<
  typeof EdgestacksEdgeStackFromStringPayloadSchema
>

export const EdgestacksStackFileResponseSchema = v.partial(
  v.object({ StackFileContent: v.string() }),
)

export type EdgestacksStackFileResponse = v.InferOutput<typeof EdgestacksStackFileResponseSchema>

export const EdgestacksUpdateEdgeStackPayloadSchema = v.partial(
  v.object({
    DeploymentType: PortainerEdgeStackDeploymentTypeSchema,
    EdgeGroups: v.array(v.pipe(v.number(), v.integer())),
    StackFileContent: v.string(),
    UpdateVersion: v.boolean(),
    UseManifestNamespaces: v.pipe(
      v.boolean(),
      v.description("Uses the manifest's namespaces instead of the default one"),
    ),
  }),
)

export type EdgestacksUpdateEdgeStackPayload = v.InferOutput<
  typeof EdgestacksUpdateEdgeStackPayloadSchema
>

export const PortainerEdgeStackStatusTypeSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
  v.literal(3),
  v.literal(4),
  v.literal(5),
  v.literal(6),
  v.literal(7),
  v.literal(8),
  v.literal(9),
  v.literal(10),
  v.literal(11),
  v.literal(12),
  v.literal(13),
])

export type PortainerEdgeStackStatusType = v.InferOutput<typeof PortainerEdgeStackStatusTypeSchema>

export const EdgestacksUpdateStatusPayloadSchema = v.partial(
  v.object({
    EndpointID: v.pipe(v.number(), v.integer()),
    Error: v.string(),
    Status: PortainerEdgeStackStatusTypeSchema,
    Time: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Version: v.pipe(v.number(), v.integer()),
  }),
)

export type EdgestacksUpdateStatusPayload = v.InferOutput<
  typeof EdgestacksUpdateStatusPayloadSchema
>

export const EndpointedgeEdgeJobResponseSchema = v.partial(
  v.object({
    CollectLogs: v.pipe(
      v.boolean(),
      v.description('Whether to collect logs'),
      v.metadata({ examples: [true] }),
    ),
    CronExpression: v.pipe(
      v.string(),
      v.description('A cron expression to schedule this job'),
      v.metadata({ examples: ['* * * * *'] }),
    ),
    Id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('EdgeJob Identifier'),
      v.metadata({ examples: [2] }),
    ),
    Script: v.pipe(
      v.string(),
      v.description('Script to run'),
      v.metadata({ examples: ['echo hello'] }),
    ),
    Version: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Version of this EdgeJob'),
      v.metadata({ examples: [2] }),
    ),
  }),
)

export type EndpointedgeEdgeJobResponse = v.InferOutput<typeof EndpointedgeEdgeJobResponseSchema>

export const EndpointedgeStackStatusResponseSchema = v.partial(
  v.object({
    ID: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('EdgeStack Identifier'),
      v.metadata({ examples: [1] }),
    ),
    Version: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Version of this stack'),
      v.metadata({ examples: [3] }),
    ),
  }),
)

export type EndpointedgeStackStatusResponse = v.InferOutput<
  typeof EndpointedgeStackStatusResponseSchema
>

export const EndpointedgeEndpointEdgeStatusInspectResponseSchema = v.partial(
  v.object({
    checkin: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The current value of CheckinInterval'),
      v.metadata({ examples: [5] }),
    ),
    credentials: v.string(),
    port: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The tunnel port'),
      v.metadata({ examples: [8732] }),
    ),
    schedules: v.pipe(
      v.array(EndpointedgeEdgeJobResponseSchema),
      v.description('List of requests for jobs to run on the environment(endpoint)'),
    ),
    stacks: v.pipe(
      v.array(EndpointedgeStackStatusResponseSchema),
      v.description('List of stacks to be deployed on the environments(endpoints)'),
    ),
    status: v.pipe(
      v.string(),
      v.description('Status represents the environment(endpoint) status'),
      v.metadata({ examples: ['REQUIRED'] }),
    ),
  }),
)

export type EndpointedgeEndpointEdgeStatusInspectResponse = v.InferOutput<
  typeof EndpointedgeEndpointEdgeStatusInspectResponseSchema
>

export const PortainerAccessPolicySchema = v.object({
  Namespaces: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Namespaces is a list of namespaces that this access policy applies to. Only used for namespaced level roles',
      ),
    ),
  ),
  RoleId: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'Role identifier. Reference the role that will be associated to this access policy',
    ),
    v.metadata({ examples: [1] }),
  ),
})

export type PortainerAccessPolicy = v.InferOutput<typeof PortainerAccessPolicySchema>

export const PortainerTeamAccessPoliciesSchema = v.record(v.string(), PortainerAccessPolicySchema)

export type PortainerTeamAccessPolicies = v.InferOutput<typeof PortainerTeamAccessPoliciesSchema>

export const EndpointgroupsEndpointGroupTypeInfoSchema = v.object({
  Docker: v.pipe(v.number(), v.integer()),
  Kubernetes: v.pipe(v.number(), v.integer()),
  Mixed: v.boolean(),
  Podman: v.pipe(v.number(), v.integer()),
})

export type EndpointgroupsEndpointGroupTypeInfo = v.InferOutput<
  typeof EndpointgroupsEndpointGroupTypeInfoSchema
>

export const PortainerUserAccessPoliciesSchema = v.record(v.string(), PortainerAccessPolicySchema)

export type PortainerUserAccessPolicies = v.InferOutput<typeof PortainerUserAccessPoliciesSchema>

export const EndpointgroupsEndpointGroupResponseSchema = v.object({
  Description: v.pipe(
    v.string(),
    v.description('Description associated to the environment(endpoint) group'),
    v.metadata({ examples: ['Environment(Endpoint) group description'] }),
  ),
  Id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Environment(Endpoint) group Identifier'),
    v.metadata({ examples: [1] }),
  ),
  Name: v.pipe(
    v.string(),
    v.description('Environment(Endpoint) group name'),
    v.metadata({ examples: ['my-environment-group'] }),
  ),
  TagIds: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('List of tags associated to this environment(endpoint) group'),
    ),
  ),
  TeamAccessPolicies: v.optional(PortainerTeamAccessPoliciesSchema),
  Total: v.optional(v.pipe(v.number(), v.integer())),
  TypeInfo: v.optional(EndpointgroupsEndpointGroupTypeInfoSchema),
  UserAccessPolicies: v.optional(PortainerUserAccessPoliciesSchema),
})

export type EndpointgroupsEndpointGroupResponse = v.InferOutput<
  typeof EndpointgroupsEndpointGroupResponseSchema
>

export const EndpointgroupsEndpointGroupCreatePayloadSchema = v.object({
  AssociatedEndpoints: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('List of environment(endpoint) identifiers that will be part of this group'),
      v.metadata({ examples: [[1, 3]] }),
    ),
  ),
  Description: v.optional(
    v.pipe(
      v.string(),
      v.description('Environment(Endpoint) group description'),
      v.metadata({ examples: ['description'] }),
    ),
  ),
  Name: v.pipe(
    v.string(),
    v.description('Environment(Endpoint) group name'),
    v.metadata({ examples: ['my-environment-group'] }),
  ),
  TagIDs: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description(
        'List of tag identifiers to which this environment(endpoint) group is associated',
      ),
      v.metadata({ examples: [[1, 2]] }),
    ),
  ),
})

export type EndpointgroupsEndpointGroupCreatePayload = v.InferOutput<
  typeof EndpointgroupsEndpointGroupCreatePayloadSchema
>

export const EndpointgroupsEndpointGroupUpdatePayloadSchema = v.partial(
  v.object({
    AssociatedEndpoints: v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('List of environment(endpoint) identifiers that will be part of this group'),
      v.metadata({ examples: [[1, 3]] }),
    ),
    Description: v.pipe(
      v.string(),
      v.description('Environment(Endpoint) group description'),
      v.metadata({ examples: ['description'] }),
    ),
    Name: v.pipe(
      v.string(),
      v.description('Environment(Endpoint) group name'),
      v.metadata({ examples: ['my-environment-group'] }),
    ),
    TagIDs: v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('List of tag identifiers associated to the environment(endpoint) group'),
      v.metadata({ examples: [[3, 4]] }),
    ),
    TeamAccessPolicies: PortainerTeamAccessPoliciesSchema,
    UserAccessPolicies: PortainerUserAccessPoliciesSchema,
  }),
)

export type EndpointgroupsEndpointGroupUpdatePayload = v.InferOutput<
  typeof EndpointgroupsEndpointGroupUpdatePayloadSchema
>

export const EndpointsGroupCountSchema = v.partial(
  v.object({
    count: v.pipe(v.number(), v.integer()),
    groupID: v.pipe(v.number(), v.integer()),
    groupName: v.string(),
  }),
)

export type EndpointsGroupCount = v.InferOutput<typeof EndpointsGroupCountSchema>

export const EndpointsHealthCountsSchema = v.partial(
  v.object({
    down: v.pipe(v.number(), v.integer()),
    heartbeat: v.pipe(v.number(), v.integer()),
    outdated: v.pipe(v.number(), v.integer()),
    up: v.pipe(v.number(), v.integer()),
  }),
)

export type EndpointsHealthCounts = v.InferOutput<typeof EndpointsHealthCountsSchema>

export const EndpointsPlatformCountsSchema = v.partial(
  v.object({
    azure: v.pipe(v.number(), v.integer()),
    docker: v.pipe(v.number(), v.integer()),
    kubernetes: v.pipe(v.number(), v.integer()),
    podman: v.pipe(v.number(), v.integer()),
  }),
)

export type EndpointsPlatformCounts = v.InferOutput<typeof EndpointsPlatformCountsSchema>

export const EndpointsEnvironmentSummaryCountsResponseSchema = v.partial(
  v.object({
    byGroup: v.array(EndpointsGroupCountSchema),
    byHealth: EndpointsHealthCountsSchema,
    byPlatformType: EndpointsPlatformCountsSchema,
    down: v.pipe(v.number(), v.integer()),
    outdated: v.pipe(v.number(), v.integer()),
    total: v.pipe(v.number(), v.integer()),
    unassigned: v.pipe(v.number(), v.integer()),
    up: v.pipe(v.number(), v.integer()),
  }),
)

export type EndpointsEnvironmentSummaryCountsResponse = v.InferOutput<
  typeof EndpointsEnvironmentSummaryCountsResponseSchema
>

export const EndpointsDockerhubStatusResponseSchema = v.partial(
  v.object({
    limit: v.pipe(v.pipe(v.number(), v.integer()), v.description('Daily limit')),
    remaining: v.pipe(v.pipe(v.number(), v.integer()), v.description('Remaiming images to pull')),
  }),
)

export type EndpointsDockerhubStatusResponse = v.InferOutput<
  typeof EndpointsDockerhubStatusResponseSchema
>

export const EndpointsEndpointCreateGlobalKeyResponseSchema = v.partial(
  v.object({ endpointID: v.pipe(v.number(), v.integer()) }),
)

export type EndpointsEndpointCreateGlobalKeyResponse = v.InferOutput<
  typeof EndpointsEndpointCreateGlobalKeyResponseSchema
>

export const EndpointsEndpointDeleteBatchPartialResponseSchema = v.partial(
  v.object({
    deleted: v.array(v.pipe(v.number(), v.integer())),
    errors: v.array(v.pipe(v.number(), v.integer())),
  }),
)

export type EndpointsEndpointDeleteBatchPartialResponse = v.InferOutput<
  typeof EndpointsEndpointDeleteBatchPartialResponseSchema
>

export const EndpointsEndpointDeleteRequestSchema = v.partial(
  v.object({ deleteCluster: v.boolean(), id: v.pipe(v.number(), v.integer()) }),
)

export type EndpointsEndpointDeleteRequest = v.InferOutput<
  typeof EndpointsEndpointDeleteRequestSchema
>

export const EndpointsEndpointDeleteBatchPayloadSchema = v.partial(
  v.object({ endpoints: v.array(EndpointsEndpointDeleteRequestSchema) }),
)

export type EndpointsEndpointDeleteBatchPayload = v.InferOutput<
  typeof EndpointsEndpointDeleteBatchPayloadSchema
>

export const EndpointsEndpointSettingsUpdatePayloadSchema = v.partial(
  v.object({
    allowBindMountsForRegularUsers: v.pipe(
      v.boolean(),
      v.description(
        'Whether non-administrator should be able to use bind mounts when creating containers',
      ),
      v.metadata({ examples: [false] }),
    ),
    allowContainerCapabilitiesForRegularUsers: v.pipe(
      v.boolean(),
      v.description('Whether non-administrator should be able to use container capabilities'),
      v.metadata({ examples: [true] }),
    ),
    allowDeviceMappingForRegularUsers: v.pipe(
      v.boolean(),
      v.description('Whether non-administrator should be able to use device mapping'),
      v.metadata({ examples: [true] }),
    ),
    allowHostNamespaceForRegularUsers: v.pipe(
      v.boolean(),
      v.description('Whether non-administrator should be able to use the host pid'),
      v.metadata({ examples: [true] }),
    ),
    allowPrivilegedModeForRegularUsers: v.pipe(
      v.boolean(),
      v.description(
        'Whether non-administrator should be able to use privileged mode when creating containers',
      ),
      v.metadata({ examples: [false] }),
    ),
    allowSecurityOptForRegularUsers: v.pipe(
      v.boolean(),
      v.description('Whether non-administrator should be able to use security-opt settings'),
      v.metadata({ examples: [true] }),
    ),
    allowStackManagementForRegularUsers: v.pipe(
      v.boolean(),
      v.description('Whether non-administrator should be able to manage stacks'),
      v.metadata({ examples: [true] }),
    ),
    allowSysctlSettingForRegularUsers: v.pipe(
      v.boolean(),
      v.description('Whether non-administrator should be able to use sysctl settings'),
      v.metadata({ examples: [true] }),
    ),
    allowVolumeBrowserForRegularUsers: v.pipe(
      v.boolean(),
      v.description('Whether non-administrator should be able to browse volumes'),
      v.metadata({ examples: [true] }),
    ),
    enableGPUManagement: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    enableHostManagementFeatures: v.pipe(
      v.boolean(),
      v.description('Whether host management features are enabled'),
      v.metadata({ examples: [true] }),
    ),
    gpus: v.array(PortainerPairSchema),
  }),
)

export type EndpointsEndpointSettingsUpdatePayload = v.InferOutput<
  typeof EndpointsEndpointSettingsUpdatePayloadSchema
>

export const PortainerKubernetesIngressClassConfigSchema = v.object({
  Blocked: v.optional(v.boolean()),
  BlockedNamespaces: v.optional(v.array(v.string())),
  Name: v.string(),
  Type: v.string(),
})

export type PortainerKubernetesIngressClassConfig = v.InferOutput<
  typeof PortainerKubernetesIngressClassConfigSchema
>

export const PortainerKubernetesStorageClassConfigSchema = v.object({
  AccessModes: v.optional(v.array(v.string())),
  AllowVolumeExpansion: v.boolean(),
  Name: v.string(),
  Provisioner: v.string(),
})

export type PortainerKubernetesStorageClassConfig = v.InferOutput<
  typeof PortainerKubernetesStorageClassConfigSchema
>

export const PortainerKubernetesConfigurationSchema = v.object({
  AllowNoneIngressClass: v.boolean(),
  EnableResourceOverCommit: v.optional(v.boolean()),
  IngressAvailabilityPerNamespace: v.boolean(),
  IngressClasses: v.optional(v.array(PortainerKubernetesIngressClassConfigSchema)),
  ResourceOverCommitPercentage: v.optional(v.pipe(v.number(), v.integer())),
  RestrictDefaultNamespace: v.optional(v.boolean()),
  StorageClasses: v.optional(v.array(PortainerKubernetesStorageClassConfigSchema)),
  UseLoadBalancer: v.optional(v.boolean()),
  UseServerMetrics: v.optional(v.boolean()),
})

export type PortainerKubernetesConfiguration = v.InferOutput<
  typeof PortainerKubernetesConfigurationSchema
>

export const PortainerKubernetesFlagsSchema = v.object({
  GPUOperator: v.optional(v.boolean()),
  IsServerIngressClassDetected: v.boolean(),
  IsServerMetricsDetected: v.boolean(),
  IsServerStorageDetected: v.boolean(),
})

export type PortainerKubernetesFlags = v.InferOutput<typeof PortainerKubernetesFlagsSchema>

export const PortainerDiagnosticsDataSchema = v.partial(
  v.object({
    DNS: v.record(v.string(), v.string()),
    Log: v.string(),
    Proxy: v.record(v.string(), v.string()),
    Telnet: v.record(v.string(), v.string()),
  }),
)

export type PortainerDiagnosticsData = v.InferOutput<typeof PortainerDiagnosticsDataSchema>

export const PortainerPerformanceMetricsSchema = v.partial(
  v.object({
    CPUUsage: v.number(),
    DiskUsage: v.number(),
    MemoryUsage: v.number(),
    NetworkUsage: v.number(),
  }),
)

export type PortainerPerformanceMetrics = v.InferOutput<typeof PortainerPerformanceMetricsSchema>

export const PortainerKubernetesSnapshotSchema = v.object({
  ClusterType: v.optional(v.string()),
  DiagnosticsData: v.optional(PortainerDiagnosticsDataSchema),
  GPUNodeCount: v.optional(v.pipe(v.number(), v.integer())),
  KubernetesVersion: v.string(),
  NodeCount: v.pipe(v.number(), v.integer()),
  PerformanceMetrics: v.optional(PortainerPerformanceMetricsSchema),
  Time: v.pipe(v.number(), v.integer()),
  TotalCPU: v.pipe(v.number(), v.integer()),
  TotalGPU: v.optional(
    v.record(
      v.string(),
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
  ),
  TotalMemory: v.pipe(v.number(), v.integer()),
})

export type PortainerKubernetesSnapshot = v.InferOutput<typeof PortainerKubernetesSnapshotSchema>

export const PortainerKubernetesDataSchema = v.object({
  Configuration: PortainerKubernetesConfigurationSchema,
  Flags: PortainerKubernetesFlagsSchema,
  Snapshots: v.optional(v.array(PortainerKubernetesSnapshotSchema)),
})

export type PortainerKubernetesData = v.InferOutput<typeof PortainerKubernetesDataSchema>

export const EndpointsEndpointUpdatePayloadSchema = v.partial(
  v.object({
    AzureApplicationID: v.pipe(
      v.string(),
      v.description('Azure application ID'),
      v.metadata({ examples: ['eag7cdo9-o09l-9i83-9dO9-f0b23oe78db4'] }),
    ),
    AzureAuthenticationKey: v.pipe(
      v.string(),
      v.description('Azure authentication key'),
      v.metadata({ examples: ['cOrXoK/1D35w8YQ8nH1/8ZGwzz45JIYD5jxHKXEQknk='] }),
    ),
    AzureTenantID: v.pipe(
      v.string(),
      v.description('Azure tenant ID'),
      v.metadata({ examples: ['34ddc78d-4fel-2358-8cc1-df84c8o839f5'] }),
    ),
    EdgeCheckinInterval: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The check in interval for edge agent (in seconds)'),
      v.metadata({ examples: [5] }),
    ),
    Gpus: v.pipe(v.array(PortainerPairSchema), v.description('GPUs information')),
    GroupID: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Group identifier'),
      v.metadata({ examples: [1] }),
    ),
    Kubernetes: v.pipe(PortainerKubernetesDataSchema, v.description('Associated Kubernetes data')),
    Name: v.pipe(
      v.string(),
      v.description('Name that will be used to identify this environment(endpoint)'),
      v.metadata({ examples: ['my-environment'] }),
    ),
    PublicURL: v.pipe(
      v.string(),
      v.description(
        'URL or IP address where exposed containers will be reachable.\\\nDefaults to URL if not specified',
      ),
      v.metadata({ examples: ['docker.mydomain.tld:2375'] }),
    ),
    Status: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The status of the environment(endpoint) (1 - up, 2 - down)'),
      v.metadata({ examples: [1] }),
    ),
    TLS: v.pipe(
      v.boolean(),
      v.description('Require TLS to connect against this environment(endpoint)'),
      v.metadata({ examples: [true] }),
    ),
    TLSSkipClientVerify: v.pipe(
      v.boolean(),
      v.description('Skip client verification when using TLS'),
      v.metadata({ examples: [false] }),
    ),
    TLSSkipVerify: v.pipe(
      v.boolean(),
      v.description('Skip server verification when using TLS'),
      v.metadata({ examples: [false] }),
    ),
    TagIDs: v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('List of tag identifiers to which this environment(endpoint) is associated'),
      v.metadata({ examples: [[1, 2]] }),
    ),
    TeamAccessPolicies: PortainerTeamAccessPoliciesSchema,
    URL: v.pipe(
      v.string(),
      v.description('URL or IP address of a Docker host'),
      v.metadata({ examples: ['docker.mydomain.tld:2375'] }),
    ),
    UserAccessPolicies: PortainerUserAccessPoliciesSchema,
  }),
)

export type EndpointsEndpointUpdatePayload = v.InferOutput<
  typeof EndpointsEndpointUpdatePayloadSchema
>

export const EndpointsEndpointUpdateRelationsPayloadSchema = v.partial(
  v.object({
    Relations: v.record(
      v.string(),
      v.partial(
        v.object({
          EdgeGroups: v.array(v.pipe(v.number(), v.integer())),
          Group: v.pipe(v.number(), v.integer()),
          Tags: v.array(v.pipe(v.number(), v.integer())),
        }),
      ),
    ),
  }),
)

export type EndpointsEndpointUpdateRelationsPayload = v.InferOutput<
  typeof EndpointsEndpointUpdateRelationsPayloadSchema
>

export const EndpointsForceUpdateServicePayloadSchema = v.partial(
  v.object({
    PullImage: v.pipe(v.boolean(), v.description('PullImage if true will pull the image')),
    ServiceID: v.pipe(v.string(), v.description('ServiceId to update')),
  }),
)

export type EndpointsForceUpdateServicePayload = v.InferOutput<
  typeof EndpointsForceUpdateServicePayloadSchema
>

export const EndpointsRegistryAccessPayloadSchema = v.partial(
  v.object({
    Namespaces: v.array(v.string()),
    TeamAccessPolicies: PortainerTeamAccessPoliciesSchema,
    UserAccessPolicies: PortainerUserAccessPoliciesSchema,
  }),
)

export type EndpointsRegistryAccessPayload = v.InferOutput<
  typeof EndpointsRegistryAccessPayloadSchema
>

export const ReleaseHookExecutionSchema = v.partial(
  v.object({
    completed_at: v.pipe(
      v.string(),
      v.description('CompletedAt indicates the date/time this hook was completed.'),
    ),
    phase: v.pipe(
      v.string(),
      v.description('Phase indicates whether the hook completed successfully'),
    ),
    started_at: v.pipe(
      v.string(),
      v.description('StartedAt indicates the date/time this hook was started'),
    ),
  }),
)

export type ReleaseHookExecution = v.InferOutput<typeof ReleaseHookExecutionSchema>

export const GithubComPortainerPortainerPkgLibhelmReleaseHookSchema = v.partial(
  v.object({
    delete_policies: v.pipe(
      v.array(v.string()),
      v.description('DeletePolicies are the policies that indicate when to delete the hook'),
    ),
    events: v.pipe(
      v.array(v.string()),
      v.description('Events are the events that this hook fires on.'),
    ),
    kind: v.pipe(v.string(), v.description('Kind is the Kubernetes kind.')),
    last_run: v.pipe(
      ReleaseHookExecutionSchema,
      v.description('LastRun indicates the date/time this was last run.'),
    ),
    manifest: v.pipe(v.string(), v.description('Manifest is the manifest contents.')),
    name: v.string(),
    path: v.pipe(v.string(), v.description('Path is the chart-relative path to the template.')),
    weight: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Weight indicates the sort order for execution among similar Hook type'),
    ),
  }),
)

export type GithubComPortainerPortainerPkgLibhelmReleaseHook = v.InferOutput<
  typeof GithubComPortainerPortainerPkgLibhelmReleaseHookSchema
>

export const GitopsFileResponseSchema = v.partial(v.object({ FileContent: v.string() }))

export type GitopsFileResponse = v.InferOutput<typeof GitopsFileResponseSchema>

export const GitopsRepositoryFilePreviewPayloadSchema = v.partial(
  v.object({
    password: v.pipe(
      v.string(),
      v.description('Password for git authentication.\nDeprecated: use SourceID instead'),
      v.metadata({ examples: ['myGitPassword'] }),
    ),
    reference: v.pipe(v.string(), v.metadata({ examples: ['refs/heads/master'] })),
    repository: v.pipe(
      v.string(),
      v.description('URL of a Git repository to preview.\nDeprecated: use SourceID instead'),
      v.metadata({ examples: ['https://github.com/openfaas/faas'] }),
    ),
    sourceID: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'SourceID resolves URL and auth from the stored Source record.\nWhen set, the inline Repository/Username/Password/TLSSkipVerify fields are ignored.',
      ),
      v.metadata({ examples: [1] }),
    ),
    targetFile: v.pipe(
      v.string(),
      v.description('Path to file whose content will be read'),
      v.metadata({ examples: ['docker-compose.yml'] }),
    ),
    tlsSkipVerify: v.pipe(
      v.boolean(),
      v.description(
        'TLSSkipVerify skips SSL verification when cloning the Git repository.\nDeprecated: use SourceID instead',
      ),
      v.metadata({ examples: [false] }),
    ),
    username: v.pipe(
      v.string(),
      v.description('Username for git authentication.\nDeprecated: use SourceID instead'),
      v.metadata({ examples: ['myGitUsername'] }),
    ),
  }),
)

export type GitopsRepositoryFilePreviewPayload = v.InferOutput<
  typeof GitopsRepositoryFilePreviewPayloadSchema
>

export const GittypesGitAuthenticationSchema = v.partial(
  v.object({
    AuthorizationType: v.pipe(v.number(), v.integer()),
    GitCredentialID: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
    Password: v.string(),
    Provider: v.pipe(v.number(), v.integer()),
    Username: v.string(),
  }),
)

export type GittypesGitAuthentication = v.InferOutput<typeof GittypesGitAuthenticationSchema>

export const GittypesGitSourceSchema = v.partial(
  v.object({
    Authentication: GittypesGitAuthenticationSchema,
    TLSSkipVerify: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    URL: v.pipe(
      v.string(),
      v.metadata({ examples: ['https://github.com/portainer/portainer.git'] }),
    ),
  }),
)

export type GittypesGitSource = v.InferOutput<typeof GittypesGitSourceSchema>

export const GittypesRepoConfigSchema = v.partial(
  v.object({
    Authentication: v.pipe(GittypesGitAuthenticationSchema, v.description('Git credentials')),
    ConfigFilePath: v.pipe(
      v.string(),
      v.description(
        'ConfigFilePath is the path to the config file within the repository.\nNOTE: For stacks, this mirrors Stack.EntryPoint and the two are kept in sync by stackUpdateGit.',
      ),
      v.metadata({ examples: ['docker-compose.yml'] }),
    ),
    ConfigHash: v.pipe(
      v.string(),
      v.description('Repository hash'),
      v.metadata({ examples: ['bc4c183d756879ea4d173315338110b31004b8e0'] }),
    ),
    ReferenceName: v.pipe(
      v.string(),
      v.description('The reference name'),
      v.metadata({ examples: ['refs/heads/branch_name'] }),
    ),
    TLSSkipVerify: v.pipe(
      v.boolean(),
      v.description('TLSSkipVerify skips SSL verification when cloning the Git repository'),
      v.metadata({ examples: [false] }),
    ),
    URL: v.pipe(
      v.string(),
      v.description('The repo url'),
      v.metadata({ examples: ['https://github.com/portainer/portainer.git'] }),
    ),
  }),
)

export type GittypesRepoConfig = v.InferOutput<typeof GittypesRepoConfigSchema>

export const HelmInstallChartPayloadSchema = v.partial(
  v.object({
    atomic: v.boolean(),
    chart: v.string(),
    name: v.string(),
    namespace: v.string(),
    repo: v.string(),
    values: v.string(),
    version: v.string(),
  }),
)

export type HelmInstallChartPayload = v.InferOutput<typeof HelmInstallChartPayloadSchema>

export const ImagesImageResponseSchema = v.partial(
  v.object({
    created: v.pipe(v.number(), v.integer()),
    id: v.string(),
    nodeName: v.string(),
    size: v.pipe(v.number(), v.integer()),
    tags: v.array(v.string()),
    used: v.pipe(
      v.boolean(),
      v.description(
        'Used is true if the image is used by at least one container\nsupplied only when withUsage is true',
      ),
    ),
  }),
)

export type ImagesImageResponse = v.InferOutput<typeof ImagesImageResponseSchema>

export const IntstrTypeSchema = v.pipe(
  v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
  v.transform((input) => BigInt(input)),
  v.union([v.literal(0n), v.literal(1n)]),
)

export type IntstrType = v.InferOutput<typeof IntstrTypeSchema>

export const IntstrIntOrStringSchema = v.partial(
  v.object({ IntVal: v.pipe(v.number(), v.integer()), StrVal: v.string(), Type: IntstrTypeSchema }),
)

export type IntstrIntOrString = v.InferOutput<typeof IntstrIntOrStringSchema>

export const K8sIoApiCoreV1ConditionStatusSchema = v.picklist(['True', 'False', 'Unknown'])

export type K8sIoApiCoreV1ConditionStatus = v.InferOutput<
  typeof K8sIoApiCoreV1ConditionStatusSchema
>

export const K8sIoApiCoreV1HTTPHeaderSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description(
        'The header field name.\nThis will be canonicalized upon output, so case-variant names will be understood as the same header.',
      ),
    ),
    value: v.pipe(v.string(), v.description('The header field value')),
  }),
)

export type K8sIoApiCoreV1HTTPHeader = v.InferOutput<typeof K8sIoApiCoreV1HTTPHeaderSchema>

export const K8sIoApiCoreV1LocalObjectReferenceSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description(
        'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
      ),
    ),
  }),
)

export type K8sIoApiCoreV1LocalObjectReference = v.InferOutput<
  typeof K8sIoApiCoreV1LocalObjectReferenceSchema
>

export const K8sIoApiCoreV1ObjectReferenceSchema = v.partial(
  v.object({
    apiVersion: v.pipe(v.string(), v.description('API version of the referent.\n+optional')),
    fieldPath: v.pipe(
      v.string(),
      v.description(
        'If referring to a piece of an object instead of an entire object, this string\nshould contain a valid JSON/Go field access statement, such as desiredState.manifest.containers[2].\nFor example, if the object reference is to a container within a pod, this would take on a value like:\n"spec.containers{name}" (where "name" refers to the name of the container that triggered\nthe event) or if no container name is specified "spec.containers[2]" (container with\nindex 2 in this pod). This syntax is chosen only to have some well-defined way of\nreferencing a part of an object.\nTODO: this design is not final and this field is subject to change in the future.\n+optional',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Kind of the referent.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'Name of the referent.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional',
      ),
    ),
    namespace: v.pipe(
      v.string(),
      v.description(
        'Namespace of the referent.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/\n+optional',
      ),
    ),
    resourceVersion: v.pipe(
      v.string(),
      v.description(
        'Specific resourceVersion to which this reference is made, if any.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency\n+optional',
      ),
    ),
    uid: v.pipe(
      v.string(),
      v.description(
        'UID of the referent.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#uids\n+optional',
      ),
    ),
  }),
)

export type K8sIoApiCoreV1ObjectReference = v.InferOutput<
  typeof K8sIoApiCoreV1ObjectReferenceSchema
>

export const K8sIoApiCoreV1ResourceClaimSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description(
        'Name must match the name of one entry in pod.spec.resourceClaims of\nthe Pod where this field is used. It makes that resource available\ninside a container.',
      ),
    ),
    request: v.pipe(
      v.string(),
      v.description(
        'Request is the name chosen for a request in the referenced claim.\nIf empty, everything from the claim is made available, otherwise\nonly the result of this request.\n\n+optional',
      ),
    ),
  }),
)

export type K8sIoApiCoreV1ResourceClaim = v.InferOutput<typeof K8sIoApiCoreV1ResourceClaimSchema>

export const K8sIoApiRbacV1SubjectSchema = v.partial(
  v.object({
    apiGroup: v.pipe(
      v.string(),
      v.description(
        'APIGroup holds the API group of the referenced subject.\nDefaults to "" for ServiceAccount subjects.\nDefaults to "rbac.authorization.k8s.io" for User and Group subjects.\n+optional',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Kind of object being referenced. Values defined by this API group are "User", "Group", and "ServiceAccount".\nIf the Authorizer does not recognized the kind value, the Authorizer should report an error.',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of the object being referenced.\n+required\n+k8s:required'),
    ),
    namespace: v.pipe(
      v.string(),
      v.description(
        'Namespace of the referenced object.  If the object kind is non-namespace, such as "User" or "Group", and this value is not empty\nthe Authorizer should report an error.\n+optional',
      ),
    ),
  }),
)

export type K8sIoApiRbacV1Subject = v.InferOutput<typeof K8sIoApiRbacV1SubjectSchema>

export const KubernetesConfigurationSchema = v.partial(
  v.object({
    ConfigurationOwner: v.string(),
    Data: v.record(v.string(), v.any()),
    Kind: v.string(),
  }),
)

export type KubernetesConfiguration = v.InferOutput<typeof KubernetesConfigurationSchema>

export const KubernetesCustomResourceMetadataSchema = v.partial(
  v.object({
    apiVersion: v.string(),
    kind: v.string(),
    name: v.string(),
    plural: v.string(),
    scope: v.string(),
  }),
)

export type KubernetesCustomResourceMetadata = v.InferOutput<
  typeof KubernetesCustomResourceMetadataSchema
>

export const KubernetesTLSInfoSchema = v.partial(v.object({ hosts: v.array(v.string()) }))

export type KubernetesTLSInfo = v.InferOutput<typeof KubernetesTLSInfoSchema>

export const KubernetesIngressRuleSchema = v.partial(
  v.object({
    Host: v.string(),
    IP: v.string(),
    Path: v.string(),
    TLS: v.array(KubernetesTLSInfoSchema),
  }),
)

export type KubernetesIngressRule = v.InferOutput<typeof KubernetesIngressRuleSchema>

export const KubernetesMetadataSchema = v.partial(
  v.object({
    annotations: v.record(v.string(), v.string()),
    labels: v.record(v.string(), v.string()),
  }),
)

export type KubernetesMetadata = v.InferOutput<typeof KubernetesMetadataSchema>

export const KubernetesK8sApplicationResourceSchema = v.partial(
  v.object({
    CpuLimit: v.number(),
    CpuRequest: v.number(),
    MemoryLimit: v.pipe(v.number(), v.integer()),
    MemoryRequest: v.pipe(v.number(), v.integer()),
  }),
)

export type KubernetesK8sApplicationResource = v.InferOutput<
  typeof KubernetesK8sApplicationResourceSchema
>

export const KubernetesPodSchema = v.partial(
  v.object({
    ContainerName: v.string(),
    CreationDate: v.string(),
    Image: v.string(),
    ImagePullPolicy: v.string(),
    Name: v.string(),
    NodeName: v.string(),
    PodIP: v.string(),
    Resource: KubernetesK8sApplicationResourceSchema,
    Status: v.string(),
    Uid: v.string(),
  }),
)

export type KubernetesPod = v.InferOutput<typeof KubernetesPodSchema>

export const KubernetesPublishedPortSchema = v.partial(
  v.object({
    IngressRules: v.array(KubernetesIngressRuleSchema),
    Port: v.pipe(v.number(), v.integer()),
  }),
)

export type KubernetesPublishedPort = v.InferOutput<typeof KubernetesPublishedPortSchema>

export const KubernetesK8sApplicationSchema = v.partial(
  v.object({
    Annotations: v.record(v.string(), v.string()),
    ApplicationOwner: v.string(),
    ApplicationType: v.string(),
    Configurations: v.array(KubernetesConfigurationSchema),
    Containers: v.array(v.any()),
    CreationDate: v.string(),
    CustomResourceMetadata: KubernetesCustomResourceMetadataSchema,
    DeploymentType: v.string(),
    Id: v.string(),
    Image: v.string(),
    Kind: v.string(),
    Labels: v.record(v.string(), v.string()),
    LoadBalancerIPAddress: v.string(),
    MatchLabels: v.record(v.string(), v.string()),
    Metadata: KubernetesMetadataSchema,
    Name: v.string(),
    Namespace: v.string(),
    Pods: v.array(KubernetesPodSchema),
    PublishedPorts: v.array(KubernetesPublishedPortSchema),
    Resource: KubernetesK8sApplicationResourceSchema,
    ResourcePool: v.string(),
    RunningPodsCount: v.pipe(v.number(), v.integer()),
    ServiceId: v.string(),
    ServiceName: v.string(),
    ServiceType: v.string(),
    StackId: v.string(),
    StackKind: v.string(),
    StackName: v.string(),
    Status: v.string(),
    TotalPodsCount: v.pipe(v.number(), v.integer()),
    Uid: v.string(),
  }),
)

export type KubernetesK8sApplication = v.InferOutput<typeof KubernetesK8sApplicationSchema>

export const KubernetesK8sClusterRoleSchema = v.partial(
  v.object({ creationDate: v.string(), isSystem: v.boolean(), name: v.string(), uid: v.string() }),
)

export type KubernetesK8sClusterRole = v.InferOutput<typeof KubernetesK8sClusterRoleSchema>

export const V1RoleRefSchema = v.partial(
  v.object({
    apiGroup: v.pipe(
      v.string(),
      v.description('APIGroup is the group for the resource being referenced'),
    ),
    kind: v.pipe(v.string(), v.description('Kind is the type of resource being referenced')),
    name: v.pipe(
      v.string(),
      v.description('Name is the name of resource being referenced\n+required\n+k8s:required'),
    ),
  }),
)

export type V1RoleRef = v.InferOutput<typeof V1RoleRefSchema>

export const KubernetesK8sClusterRoleBindingSchema = v.partial(
  v.object({
    creationDate: v.string(),
    isSystem: v.boolean(),
    name: v.string(),
    namespace: v.string(),
    roleRef: V1RoleRefSchema,
    subjects: v.array(K8sIoApiRbacV1SubjectSchema),
    uid: v.string(),
  }),
)

export type KubernetesK8sClusterRoleBinding = v.InferOutput<
  typeof KubernetesK8sClusterRoleBindingSchema
>

export const KubernetesK8sConfigurationOwnerResourceSchema = v.partial(
  v.object({ Id: v.string(), Name: v.string(), ResourceKind: v.string() }),
)

export type KubernetesK8sConfigurationOwnerResource = v.InferOutput<
  typeof KubernetesK8sConfigurationOwnerResourceSchema
>

export const KubernetesK8sConfigMapSchema = v.partial(
  v.object({
    Annotations: v.record(v.string(), v.string()),
    ConfigurationOwner: v.string(),
    ConfigurationOwnerId: v.string(),
    ConfigurationOwners: v.array(KubernetesK8sConfigurationOwnerResourceSchema),
    CreationDate: v.string(),
    Data: v.record(v.string(), v.string()),
    IsUsed: v.boolean(),
    Labels: v.record(v.string(), v.string()),
    Name: v.string(),
    Namespace: v.string(),
    UID: v.string(),
  }),
)

export type KubernetesK8sConfigMap = v.InferOutput<typeof KubernetesK8sConfigMapSchema>

export const KubernetesK8sConfigMapWriteRequestSchema = v.partial(
  v.object({
    Annotations: v.record(v.string(), v.string()),
    Data: v.record(v.string(), v.string()),
    Labels: v.record(v.string(), v.string()),
    Name: v.string(),
  }),
)

export type KubernetesK8sConfigMapWriteRequest = v.InferOutput<
  typeof KubernetesK8sConfigMapWriteRequestSchema
>

export const KubernetesK8sSecretKeyRefSchema = v.partial(
  v.object({ key: v.string(), name: v.string() }),
)

export type KubernetesK8sSecretKeyRef = v.InferOutput<typeof KubernetesK8sSecretKeyRefSchema>

export const KubernetesK8sEnvVarSchema = v.partial(
  v.object({ name: v.string(), secretRef: KubernetesK8sSecretKeyRefSchema, value: v.string() }),
)

export type KubernetesK8sEnvVar = v.InferOutput<typeof KubernetesK8sEnvVarSchema>

export const KubernetesK8sContainerPortSchema = v.partial(
  v.object({
    containerPort: v.pipe(v.number(), v.integer()),
    name: v.string(),
    protocol: v.string(),
  }),
)

export type KubernetesK8sContainerPort = v.InferOutput<typeof KubernetesK8sContainerPortSchema>

export const KubernetesK8sResourceRequirementsSchema = v.partial(
  v.object({
    limits: v.record(v.string(), v.string()),
    requests: v.record(v.string(), v.string()),
  }),
)

export type KubernetesK8sResourceRequirements = v.InferOutput<
  typeof KubernetesK8sResourceRequirementsSchema
>

export const KubernetesK8sVolumeMountSchema = v.partial(
  v.object({ mountPath: v.string(), name: v.string(), readOnly: v.boolean(), subPath: v.string() }),
)

export type KubernetesK8sVolumeMount = v.InferOutput<typeof KubernetesK8sVolumeMountSchema>

export const KubernetesK8sContainerSchema = v.partial(
  v.object({
    args: v.array(v.string()),
    command: v.array(v.string()),
    env: v.array(KubernetesK8sEnvVarSchema),
    envFromSecrets: v.pipe(
      v.array(v.string()),
      v.description(
        'EnvFromSecrets names secrets whose keys are all exposed as environment\nvariables.',
      ),
    ),
    image: v.string(),
    imagePullPolicy: v.string(),
    name: v.string(),
    ports: v.array(KubernetesK8sContainerPortSchema),
    resources: KubernetesK8sResourceRequirementsSchema,
    volumeMounts: v.array(KubernetesK8sVolumeMountSchema),
    workingDir: v.string(),
  }),
)

export type KubernetesK8sContainer = v.InferOutput<typeof KubernetesK8sContainerSchema>

export const V1ConfigMapKeySelectorSchema = v.partial(
  v.object({
    key: v.pipe(v.string(), v.description('The key to select.')),
    name: v.pipe(
      v.string(),
      v.description(
        'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
      ),
    ),
    optional: v.pipe(
      v.boolean(),
      v.description('Specify whether the ConfigMap or its key must be defined\n+optional'),
    ),
  }),
)

export type V1ConfigMapKeySelector = v.InferOutput<typeof V1ConfigMapKeySelectorSchema>

export const V1ObjectFieldSelectorSchema = v.partial(
  v.object({
    apiVersion: v.pipe(
      v.string(),
      v.description(
        'Version of the schema the FieldPath is written in terms of, defaults to "v1".\n+optional',
      ),
    ),
    fieldPath: v.pipe(
      v.string(),
      v.description('Path of the field to select in the specified API version.'),
    ),
  }),
)

export type V1ObjectFieldSelector = v.InferOutput<typeof V1ObjectFieldSelectorSchema>

export const V1FileKeySelectorSchema = v.partial(
  v.object({
    key: v.pipe(
      v.string(),
      v.description(
        "The key within the env file. An invalid key will prevent the pod from starting.\nThe keys defined within a source may consist of any printable ASCII characters except '='.\nDuring Alpha stage of the EnvFiles feature gate, the key size is limited to 128 characters.\n+required",
      ),
    ),
    optional: v.pipe(
      v.boolean(),
      v.description(
        "Specify whether the file or its key must be defined. If the file or key\ndoes not exist, then the env var is not published.\nIf optional is set to true and the specified key does not exist,\nthe environment variable will not be set in the Pod's containers.\n\nIf optional is set to false and the specified key does not exist,\nan error will be returned during Pod creation.\n+optional\n+default=false",
      ),
    ),
    path: v.pipe(
      v.string(),
      v.description(
        "The path within the volume from which to select the file.\nMust be relative and may not contain the '..' path or start with '..'.\n+required",
      ),
    ),
    volumeName: v.pipe(
      v.string(),
      v.description('The name of the volume mount containing the env file.\n+required'),
    ),
  }),
)

export type V1FileKeySelector = v.InferOutput<typeof V1FileKeySelectorSchema>

export const ResourceQuantitySchema = v.partial(
  v.object({ Format: v.picklist(['DecimalExponent', 'BinarySI', 'DecimalSI']) }),
)

export type ResourceQuantity = v.InferOutput<typeof ResourceQuantitySchema>

export const V1ResourceFieldSelectorSchema = v.partial(
  v.object({
    containerName: v.pipe(
      v.string(),
      v.description('Container name: required for volumes, optional for env vars\n+optional'),
    ),
    divisor: v.pipe(
      ResourceQuantitySchema,
      v.description(
        'Specifies the output format of the exposed resources, defaults to "1"\n+optional',
      ),
    ),
    resource: v.pipe(v.string(), v.description('Required: resource to select')),
  }),
)

export type V1ResourceFieldSelector = v.InferOutput<typeof V1ResourceFieldSelectorSchema>

export const V1SecretKeySelectorSchema = v.partial(
  v.object({
    key: v.pipe(
      v.string(),
      v.description('The key of the secret to select from.  Must be a valid secret key.'),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
      ),
    ),
    optional: v.pipe(
      v.boolean(),
      v.description('Specify whether the Secret or its key must be defined\n+optional'),
    ),
  }),
)

export type V1SecretKeySelector = v.InferOutput<typeof V1SecretKeySelectorSchema>

export const V1EnvVarSourceSchema = v.partial(
  v.object({
    configMapKeyRef: v.pipe(
      V1ConfigMapKeySelectorSchema,
      v.description('Selects a key of a ConfigMap.\n+optional'),
    ),
    fieldRef: v.pipe(
      V1ObjectFieldSelectorSchema,
      v.description(
        "Selects a field of the pod: supports metadata.name, metadata.namespace, `metadata.labels['<KEY>']`, `metadata.annotations['<KEY>']`,\nspec.nodeName, spec.serviceAccountName, status.hostIP, status.podIP, status.podIPs.\n+optional",
      ),
    ),
    fileKeyRef: v.pipe(
      V1FileKeySelectorSchema,
      v.description(
        'FileKeyRef selects a key of the env file.\nRequires the EnvFiles feature gate to be enabled.\n\n+featureGate=EnvFiles\n+optional',
      ),
    ),
    resourceFieldRef: v.pipe(
      V1ResourceFieldSelectorSchema,
      v.description(
        'Selects a resource of the container: only resources limits and requests\n(limits.cpu, limits.memory, limits.ephemeral-storage, requests.cpu, requests.memory and requests.ephemeral-storage) are currently supported.\n+optional',
      ),
    ),
    secretKeyRef: v.pipe(
      V1SecretKeySelectorSchema,
      v.description("Selects a key of a secret in the pod's namespace\n+optional"),
    ),
  }),
)

export type V1EnvVarSource = v.InferOutput<typeof V1EnvVarSourceSchema>

export const V1EnvVarSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description(
        "Name of the environment variable.\nMay consist of any printable ASCII characters except '='.",
      ),
    ),
    value: v.pipe(
      v.string(),
      v.description(
        'Variable references $(VAR_NAME) are expanded\nusing the previously defined environment variables in the container and\nany service environment variables. If a variable cannot be resolved,\nthe reference in the input string will be unchanged. Double $$ are reduced\nto a single $, which allows for escaping the $(VAR_NAME) syntax: i.e.\n"$$(VAR_NAME)" will produce the string literal "$(VAR_NAME)".\nEscaped references will never be expanded, regardless of whether the variable\nexists or not.\nDefaults to "".\n+optional',
      ),
    ),
    valueFrom: v.pipe(
      V1EnvVarSourceSchema,
      v.description(
        "Source for the environment variable's value. Cannot be used if value is not empty.\n+optional",
      ),
    ),
  }),
)

export type V1EnvVar = v.InferOutput<typeof V1EnvVarSchema>

export const V1ConfigMapEnvSourceSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description(
        'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
      ),
    ),
    optional: v.pipe(
      v.boolean(),
      v.description('Specify whether the ConfigMap must be defined\n+optional'),
    ),
  }),
)

export type V1ConfigMapEnvSource = v.InferOutput<typeof V1ConfigMapEnvSourceSchema>

export const V1SecretEnvSourceSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description(
        'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
      ),
    ),
    optional: v.pipe(
      v.boolean(),
      v.description('Specify whether the Secret must be defined\n+optional'),
    ),
  }),
)

export type V1SecretEnvSource = v.InferOutput<typeof V1SecretEnvSourceSchema>

export const V1EnvFromSourceSchema = v.partial(
  v.object({
    configMapRef: v.pipe(
      V1ConfigMapEnvSourceSchema,
      v.description('The ConfigMap to select from\n+optional'),
    ),
    prefix: v.pipe(
      v.string(),
      v.description(
        "Optional text to prepend to the name of each environment variable.\nMay consist of any printable ASCII characters except '='.\n+optional",
      ),
    ),
    secretRef: v.pipe(
      V1SecretEnvSourceSchema,
      v.description('The Secret to select from\n+optional'),
    ),
  }),
)

export type V1EnvFromSource = v.InferOutput<typeof V1EnvFromSourceSchema>

export const V1PullPolicySchema = v.picklist(['Always', 'Never', 'IfNotPresent'])

export type V1PullPolicy = v.InferOutput<typeof V1PullPolicySchema>

export const V1ExecActionSchema = v.partial(
  v.object({
    command: v.pipe(
      v.array(v.string()),
      v.description(
        "Command is the command line to execute inside the container, the working directory for the\ncommand  is root ('/') in the container's filesystem. The command is simply exec'd, it is\nnot run inside a shell, so traditional shell instructions ('|', etc) won't work. To use\na shell, you need to explicitly call out to that shell.\nExit status of 0 is treated as live/healthy and non-zero is unhealthy.\n+optional\n+listType=atomic",
      ),
    ),
  }),
)

export type V1ExecAction = v.InferOutput<typeof V1ExecActionSchema>

export const V1URISchemeSchema = v.picklist(['HTTP', 'HTTPS'])

export type V1URIScheme = v.InferOutput<typeof V1URISchemeSchema>

export const V1HTTPGetActionSchema = v.partial(
  v.object({
    host: v.pipe(
      v.string(),
      v.description(
        'Host name to connect to, defaults to the pod IP. You probably want to set\n"Host" in httpHeaders instead.\n+optional',
      ),
    ),
    httpHeaders: v.pipe(
      v.array(K8sIoApiCoreV1HTTPHeaderSchema),
      v.description(
        'Custom headers to set in the request. HTTP allows repeated headers.\n+optional\n+listType=atomic',
      ),
    ),
    path: v.pipe(v.string(), v.description('Path to access on the HTTP server.\n+optional')),
    port: v.pipe(
      IntstrIntOrStringSchema,
      v.description(
        'Name or number of the port to access on the container.\nNumber must be in the range 1 to 65535.\nName must be an IANA_SVC_NAME.',
      ),
    ),
    scheme: v.pipe(
      V1URISchemeSchema,
      v.description('Scheme to use for connecting to the host.\nDefaults to HTTP.\n+optional'),
    ),
  }),
)

export type V1HTTPGetAction = v.InferOutput<typeof V1HTTPGetActionSchema>

export const V1SleepActionSchema = v.partial(
  v.object({
    seconds: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Seconds is the number of seconds to sleep.'),
    ),
  }),
)

export type V1SleepAction = v.InferOutput<typeof V1SleepActionSchema>

export const V1TCPSocketActionSchema = v.partial(
  v.object({
    host: v.pipe(
      v.string(),
      v.description('Optional: Host name to connect to, defaults to the pod IP.\n+optional'),
    ),
    port: v.pipe(
      IntstrIntOrStringSchema,
      v.description(
        'Number or name of the port to access on the container.\nNumber must be in the range 1 to 65535.\nName must be an IANA_SVC_NAME.',
      ),
    ),
  }),
)

export type V1TCPSocketAction = v.InferOutput<typeof V1TCPSocketActionSchema>

export const V1LifecycleHandlerSchema = v.partial(
  v.object({
    exec: v.pipe(
      V1ExecActionSchema,
      v.description('Exec specifies a command to execute in the container.\n+optional'),
    ),
    httpGet: v.pipe(
      V1HTTPGetActionSchema,
      v.description('HTTPGet specifies an HTTP GET request to perform.\n+optional'),
    ),
    sleep: v.pipe(
      V1SleepActionSchema,
      v.description('Sleep represents a duration that the container should sleep.\n+optional'),
    ),
    tcpSocket: v.pipe(
      V1TCPSocketActionSchema,
      v.description(
        'Deprecated. TCPSocket is NOT supported as a LifecycleHandler and kept\nfor backward compatibility. There is no validation of this field and\nlifecycle hooks will fail at runtime when it is specified.\n+optional',
      ),
    ),
  }),
)

export type V1LifecycleHandler = v.InferOutput<typeof V1LifecycleHandlerSchema>

export const V1SignalSchema = v.picklist([
  'SIGABRT',
  'SIGALRM',
  'SIGBUS',
  'SIGCHLD',
  'SIGCLD',
  'SIGCONT',
  'SIGFPE',
  'SIGHUP',
  'SIGILL',
  'SIGINT',
  'SIGIO',
  'SIGIOT',
  'SIGKILL',
  'SIGPIPE',
  'SIGPOLL',
  'SIGPROF',
  'SIGPWR',
  'SIGQUIT',
  'SIGSEGV',
  'SIGSTKFLT',
  'SIGSTOP',
  'SIGSYS',
  'SIGTERM',
  'SIGTRAP',
  'SIGTSTP',
  'SIGTTIN',
  'SIGTTOU',
  'SIGURG',
  'SIGUSR1',
  'SIGUSR2',
  'SIGVTALRM',
  'SIGWINCH',
  'SIGXCPU',
  'SIGXFSZ',
  'SIGRTMIN',
  'SIGRTMIN+1',
  'SIGRTMIN+2',
  'SIGRTMIN+3',
  'SIGRTMIN+4',
  'SIGRTMIN+5',
  'SIGRTMIN+6',
  'SIGRTMIN+7',
  'SIGRTMIN+8',
  'SIGRTMIN+9',
  'SIGRTMIN+10',
  'SIGRTMIN+11',
  'SIGRTMIN+12',
  'SIGRTMIN+13',
  'SIGRTMIN+14',
  'SIGRTMIN+15',
  'SIGRTMAX-14',
  'SIGRTMAX-13',
  'SIGRTMAX-12',
  'SIGRTMAX-11',
  'SIGRTMAX-10',
  'SIGRTMAX-9',
  'SIGRTMAX-8',
  'SIGRTMAX-7',
  'SIGRTMAX-6',
  'SIGRTMAX-5',
  'SIGRTMAX-4',
  'SIGRTMAX-3',
  'SIGRTMAX-2',
  'SIGRTMAX-1',
  'SIGRTMAX',
])

export type V1Signal = v.InferOutput<typeof V1SignalSchema>

export const V1LifecycleSchema = v.partial(
  v.object({
    postStart: v.pipe(
      V1LifecycleHandlerSchema,
      v.description(
        'PostStart is called immediately after a container is created. If the handler fails,\nthe container is terminated and restarted according to its restart policy.\nOther management of the container blocks until the hook completes.\nMore info: https://kubernetes.io/docs/concepts/containers/container-lifecycle-hooks/#container-hooks\n+optional',
      ),
    ),
    preStop: v.pipe(
      V1LifecycleHandlerSchema,
      v.description(
        "PreStop is called immediately before a container is terminated due to an\nAPI request or management event such as liveness/startup probe failure,\npreemption, resource contention, etc. The handler is not called if the\ncontainer crashes or exits. The Pod's termination grace period countdown begins before the\nPreStop hook is executed. Regardless of the outcome of the handler, the\ncontainer will eventually terminate within the Pod's termination grace\nperiod (unless delayed by finalizers). Other management of the container blocks until the hook completes\nor until the termination grace period is reached.\nMore info: https://kubernetes.io/docs/concepts/containers/container-lifecycle-hooks/#container-hooks\n+optional",
      ),
    ),
    stopSignal: v.pipe(
      V1SignalSchema,
      v.description(
        'StopSignal defines which signal will be sent to a container when it is being stopped.\nIf not specified, the default is defined by the container runtime in use.\nStopSignal can only be set for Pods with a non-empty .spec.os.name\n+optional',
      ),
    ),
  }),
)

export type V1Lifecycle = v.InferOutput<typeof V1LifecycleSchema>

export const V1GRPCActionSchema = v.partial(
  v.object({
    port: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Port number of the gRPC service. Number must be in the range 1 to 65535.'),
    ),
    service: v.pipe(
      v.string(),
      v.description(
        'Service is the name of the service to place in the gRPC HealthCheckRequest\n(see https://github.com/grpc/grpc/blob/master/doc/health-checking.md).\n\nIf this is not specified, the default behavior is defined by gRPC.\n+optional\n+default=""',
      ),
    ),
  }),
)

export type V1GRPCAction = v.InferOutput<typeof V1GRPCActionSchema>

export const V1ProbeSchema = v.partial(
  v.object({
    exec: v.pipe(
      V1ExecActionSchema,
      v.description('Exec specifies a command to execute in the container.\n+optional'),
    ),
    failureThreshold: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Minimum consecutive failures for the probe to be considered failed after having succeeded.\nDefaults to 3. Minimum value is 1.\n+optional',
      ),
    ),
    grpc: v.pipe(
      V1GRPCActionSchema,
      v.description('GRPC specifies a GRPC HealthCheckRequest.\n+optional'),
    ),
    httpGet: v.pipe(
      V1HTTPGetActionSchema,
      v.description('HTTPGet specifies an HTTP GET request to perform.\n+optional'),
    ),
    initialDelaySeconds: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Number of seconds after the container has started before liveness probes are initiated.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes\n+optional',
      ),
    ),
    periodSeconds: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'How often (in seconds) to perform the probe.\nDefault to 10 seconds. Minimum value is 1.\n+optional',
      ),
    ),
    successThreshold: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Minimum consecutive successes for the probe to be considered successful after having failed.\nDefaults to 1. Must be 1 for liveness and startup. Minimum value is 1.\n+optional',
      ),
    ),
    tcpSocket: v.pipe(
      V1TCPSocketActionSchema,
      v.description('TCPSocket specifies a connection to a TCP port.\n+optional'),
    ),
    terminationGracePeriodSeconds: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "Optional duration in seconds the pod needs to terminate gracefully upon probe failure.\nThe grace period is the duration in seconds after the processes running in the pod are sent\na termination signal and the time when the processes are forcibly halted with a kill signal.\nSet this value longer than the expected cleanup time for your process.\nIf this value is nil, the pod's terminationGracePeriodSeconds will be used. Otherwise, this\nvalue overrides the value provided by the pod spec.\nValue must be non-negative integer. The value zero indicates stop immediately via\nthe kill signal (no opportunity to shut down).\nThis is a beta field and requires enabling ProbeTerminationGracePeriod feature gate.\nMinimum value is 1. spec.terminationGracePeriodSeconds is used if unset.\n+optional",
      ),
    ),
    timeoutSeconds: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Number of seconds after which the probe times out.\nDefaults to 1 second. Minimum value is 1.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes\n+optional',
      ),
    ),
  }),
)

export type V1Probe = v.InferOutput<typeof V1ProbeSchema>

export const V1ProtocolSchema = v.picklist(['TCP', 'UDP', 'SCTP'])

export type V1Protocol = v.InferOutput<typeof V1ProtocolSchema>

export const V1ContainerPortSchema = v.partial(
  v.object({
    containerPort: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "Number of port to expose on the pod's IP address.\nThis must be a valid port number, 0 < x < 65536.",
      ),
    ),
    hostIP: v.pipe(
      v.string(),
      v.description('What host IP to bind the external port to.\n+optional'),
    ),
    hostPort: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Number of port to expose on the host.\nIf specified, this must be a valid port number, 0 < x < 65536.\nIf HostNetwork is specified, this must match ContainerPort.\nMost containers do not need this.\n+optional',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'If specified, this must be an IANA_SVC_NAME and unique within the pod. Each\nnamed port in a pod must have a unique name. Name for the port that can be\nreferred to by services.\n+optional',
      ),
    ),
    protocol: v.pipe(
      V1ProtocolSchema,
      v.description(
        'Protocol for port. Must be UDP, TCP, or SCTP.\nDefaults to "TCP".\n+optional\n+default="TCP"',
      ),
    ),
  }),
)

export type V1ContainerPort = v.InferOutput<typeof V1ContainerPortSchema>

export const V1ResourceNameSchema = v.picklist([
  'cpu',
  'memory',
  'storage',
  'ephemeral-storage',
  'pods',
  'services',
  'replicationcontrollers',
  'resourcequotas',
  'secrets',
  'configmaps',
  'persistentvolumeclaims',
  'services.nodeports',
  'services.loadbalancers',
  'requests.cpu',
  'requests.memory',
  'requests.storage',
  'requests.ephemeral-storage',
  'limits.cpu',
  'limits.memory',
  'limits.ephemeral-storage',
])

export type V1ResourceName = v.InferOutput<typeof V1ResourceNameSchema>

export const V1ResourceResizeRestartPolicySchema = v.picklist(['NotRequired', 'RestartContainer'])

export type V1ResourceResizeRestartPolicy = v.InferOutput<
  typeof V1ResourceResizeRestartPolicySchema
>

export const V1ContainerResizePolicySchema = v.partial(
  v.object({
    resourceName: v.pipe(
      V1ResourceNameSchema,
      v.description(
        'Name of the resource to which this resource resize policy applies.\nSupported values: cpu, memory.',
      ),
    ),
    restartPolicy: v.pipe(
      V1ResourceResizeRestartPolicySchema,
      v.description(
        'Restart policy to apply when specified resource is resized.\nIf not specified, it defaults to NotRequired.',
      ),
    ),
  }),
)

export type V1ContainerResizePolicy = v.InferOutput<typeof V1ContainerResizePolicySchema>

export const V1ResourceListSchema = v.record(v.string(), ResourceQuantitySchema)

export type V1ResourceList = v.InferOutput<typeof V1ResourceListSchema>

export const V1ResourceRequirementsSchema = v.partial(
  v.object({
    claims: v.pipe(
      v.array(K8sIoApiCoreV1ResourceClaimSchema),
      v.description(
        'Claims lists the names of resources, defined in spec.resourceClaims,\nthat are used by this container.\n\nThis field depends on the\nDynamicResourceAllocation feature gate.\n\nThis field is immutable. It can only be set for containers.\n\n+listType=map\n+listMapKey=name\n+featureGate=DynamicResourceAllocation\n+optional',
      ),
    ),
    limits: v.pipe(
      V1ResourceListSchema,
      v.description(
        'Limits describes the maximum amount of compute resources allowed.\nMore info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/\n+optional',
      ),
    ),
    requests: v.pipe(
      V1ResourceListSchema,
      v.description(
        'Requests describes the minimum amount of compute resources required.\nIf Requests is omitted for a container, it defaults to Limits if that is explicitly specified,\notherwise to an implementation-defined value. Requests cannot exceed Limits.\nMore info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/\n+optional',
      ),
    ),
  }),
)

export type V1ResourceRequirements = v.InferOutput<typeof V1ResourceRequirementsSchema>

export const V1ContainerRestartPolicySchema = v.picklist(['Always', 'Never', 'OnFailure'])

export type V1ContainerRestartPolicy = v.InferOutput<typeof V1ContainerRestartPolicySchema>

export const V1ContainerRestartRuleActionSchema = v.picklist(['Restart', 'RestartAllContainers'])

export type V1ContainerRestartRuleAction = v.InferOutput<typeof V1ContainerRestartRuleActionSchema>

export const V1ContainerRestartRuleOnExitCodesOperatorSchema = v.picklist(['In', 'NotIn'])

export type V1ContainerRestartRuleOnExitCodesOperator = v.InferOutput<
  typeof V1ContainerRestartRuleOnExitCodesOperatorSchema
>

export const V1ContainerRestartRuleOnExitCodesSchema = v.partial(
  v.object({
    operator: v.pipe(
      V1ContainerRestartRuleOnExitCodesOperatorSchema,
      v.description(
        'Represents the relationship between the container exit code(s) and the\nspecified values. Possible values are:\n- In: the requirement is satisfied if the container exit code is in the\n  set of specified values.\n- NotIn: the requirement is satisfied if the container exit code is\n  not in the set of specified values.\n+required',
      ),
    ),
    values: v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description(
        'Specifies the set of values to check for container exit codes.\nAt most 255 elements are allowed.\n+optional\n+listType=set',
      ),
    ),
  }),
)

export type V1ContainerRestartRuleOnExitCodes = v.InferOutput<
  typeof V1ContainerRestartRuleOnExitCodesSchema
>

export const V1ContainerRestartRuleSchema = v.partial(
  v.object({
    action: v.pipe(
      V1ContainerRestartRuleActionSchema,
      v.description(
        'Specifies the action taken on a container exit if the requirements\nare satisfied. The only possible value is "Restart" to restart the\ncontainer.\n+required',
      ),
    ),
    exitCodes: v.pipe(
      V1ContainerRestartRuleOnExitCodesSchema,
      v.description(
        'Represents the exit codes to check on container exits.\n+optional\n+oneOf=when',
      ),
    ),
  }),
)

export type V1ContainerRestartRule = v.InferOutput<typeof V1ContainerRestartRuleSchema>

export const V1AppArmorProfileTypeSchema = v.picklist(['Unconfined', 'RuntimeDefault', 'Localhost'])

export type V1AppArmorProfileType = v.InferOutput<typeof V1AppArmorProfileTypeSchema>

export const V1AppArmorProfileSchema = v.partial(
  v.object({
    localhostProfile: v.pipe(
      v.string(),
      v.description(
        'localhostProfile indicates a profile loaded on the node that should be used.\nThe profile must be preconfigured on the node to work.\nMust match the loaded name of the profile.\nMust be set if and only if type is "Localhost".\n+optional',
      ),
    ),
    type: v.pipe(
      V1AppArmorProfileTypeSchema,
      v.description(
        "type indicates which kind of AppArmor profile will be applied.\nValid options are:\n  Localhost - a profile pre-loaded on the node.\n  RuntimeDefault - the container runtime's default profile.\n  Unconfined - no AppArmor enforcement.\n+unionDiscriminator",
      ),
    ),
  }),
)

export type V1AppArmorProfile = v.InferOutput<typeof V1AppArmorProfileSchema>

export const V1CapabilitiesSchema = v.partial(
  v.object({
    add: v.pipe(
      v.array(v.string()),
      v.description('Added capabilities\n+optional\n+listType=atomic'),
    ),
    drop: v.pipe(
      v.array(v.string()),
      v.description('Removed capabilities\n+optional\n+listType=atomic'),
    ),
  }),
)

export type V1Capabilities = v.InferOutput<typeof V1CapabilitiesSchema>

export const V1ProcMountTypeSchema = v.picklist(['Default', 'Unmasked'])

export type V1ProcMountType = v.InferOutput<typeof V1ProcMountTypeSchema>

export const V1SELinuxOptionsSchema = v.partial(
  v.object({
    level: v.pipe(
      v.string(),
      v.description('Level is SELinux level label that applies to the container.\n+optional'),
    ),
    role: v.pipe(
      v.string(),
      v.description('Role is a SELinux role label that applies to the container.\n+optional'),
    ),
    type: v.pipe(
      v.string(),
      v.description('Type is a SELinux type label that applies to the container.\n+optional'),
    ),
    user: v.pipe(
      v.string(),
      v.description('User is a SELinux user label that applies to the container.\n+optional'),
    ),
  }),
)

export type V1SELinuxOptions = v.InferOutput<typeof V1SELinuxOptionsSchema>

export const V1SeccompProfileTypeSchema = v.picklist(['Unconfined', 'RuntimeDefault', 'Localhost'])

export type V1SeccompProfileType = v.InferOutput<typeof V1SeccompProfileTypeSchema>

export const V1SeccompProfileSchema = v.partial(
  v.object({
    localhostProfile: v.pipe(
      v.string(),
      v.description(
        'localhostProfile indicates a profile defined in a file on the node should be used.\nThe profile must be preconfigured on the node to work.\nMust be a descending path, relative to the kubelet\'s configured seccomp profile location.\nMust be set if type is "Localhost". Must NOT be set for any other type.\n+optional',
      ),
    ),
    type: v.pipe(
      V1SeccompProfileTypeSchema,
      v.description(
        'type indicates which kind of seccomp profile will be applied.\nValid options are:\n\nLocalhost - a profile defined in a file on the node should be used.\nRuntimeDefault - the container runtime default profile should be used.\nUnconfined - no profile should be applied.\n+unionDiscriminator',
      ),
    ),
  }),
)

export type V1SeccompProfile = v.InferOutput<typeof V1SeccompProfileSchema>

export const V1WindowsSecurityContextOptionsSchema = v.partial(
  v.object({
    gmsaCredentialSpec: v.pipe(
      v.string(),
      v.description(
        'GMSACredentialSpec is where the GMSA admission webhook\n(https://github.com/kubernetes-sigs/windows-gmsa) inlines the contents of the\nGMSA credential spec named by the GMSACredentialSpecName field.\n+optional',
      ),
    ),
    gmsaCredentialSpecName: v.pipe(
      v.string(),
      v.description(
        'GMSACredentialSpecName is the name of the GMSA credential spec to use.\n+optional',
      ),
    ),
    hostProcess: v.pipe(
      v.boolean(),
      v.description(
        "HostProcess determines if a container should be run as a 'Host Process' container.\nAll of a Pod's containers must have the same effective HostProcess value\n(it is not allowed to have a mix of HostProcess containers and non-HostProcess containers).\nIn addition, if HostProcess is true then HostNetwork must also be set to true.\n+optional",
      ),
    ),
    runAsUserName: v.pipe(
      v.string(),
      v.description(
        'The UserName in Windows to run the entrypoint of the container process.\nDefaults to the user specified in image metadata if unspecified.\nMay also be set in PodSecurityContext. If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence.\n+optional',
      ),
    ),
  }),
)

export type V1WindowsSecurityContextOptions = v.InferOutput<
  typeof V1WindowsSecurityContextOptionsSchema
>

export const V1SecurityContextSchema = v.partial(
  v.object({
    allowPrivilegeEscalation: v.pipe(
      v.boolean(),
      v.description(
        'AllowPrivilegeEscalation controls whether a process can gain more\nprivileges than its parent process. This bool directly controls if\nthe no_new_privs flag will be set on the container process.\nAllowPrivilegeEscalation is true always when the container is:\n1) run as Privileged\n2) has CAP_SYS_ADMIN\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
      ),
    ),
    appArmorProfile: v.pipe(
      V1AppArmorProfileSchema,
      v.description(
        "appArmorProfile is the AppArmor options to use by this container. If set, this profile\noverrides the pod's appArmorProfile.\nNote that this field cannot be set when spec.os.name is windows.\n+optional",
      ),
    ),
    capabilities: v.pipe(
      V1CapabilitiesSchema,
      v.description(
        'The capabilities to add/drop when running containers.\nDefaults to the default set of capabilities granted by the container runtime.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
      ),
    ),
    privileged: v.pipe(
      v.boolean(),
      v.description(
        'Run container in privileged mode.\nProcesses in privileged containers are essentially equivalent to root on the host.\nDefaults to false.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
      ),
    ),
    procMount: v.pipe(
      V1ProcMountTypeSchema,
      v.description(
        'procMount denotes the type of proc mount to use for the containers.\nThe default value is Default which uses the container runtime defaults for\nreadonly paths and masked paths.\nThis requires the ProcMountType feature flag to be enabled.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
      ),
    ),
    readOnlyRootFilesystem: v.pipe(
      v.boolean(),
      v.description(
        'Whether this container has a read-only root filesystem.\nDefault is false.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
      ),
    ),
    runAsGroup: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The GID to run the entrypoint of the container process.\nUses runtime default if unset.\nMay also be set in PodSecurityContext.  If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
      ),
    ),
    runAsNonRoot: v.pipe(
      v.boolean(),
      v.description(
        'Indicates that the container must run as a non-root user.\nIf true, the Kubelet will validate the image at runtime to ensure that it\ndoes not run as UID 0 (root) and fail to start the container if it does.\nIf unset or false, no such validation will be performed.\nMay also be set in PodSecurityContext.  If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence.\n+optional',
      ),
    ),
    runAsUser: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The UID to run the entrypoint of the container process.\nDefaults to user specified in image metadata if unspecified.\nMay also be set in PodSecurityContext.  If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
      ),
    ),
    seLinuxOptions: v.pipe(
      V1SELinuxOptionsSchema,
      v.description(
        'The SELinux context to be applied to the container.\nIf unspecified, the container runtime will allocate a random SELinux context for each\ncontainer.  May also be set in PodSecurityContext.  If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
      ),
    ),
    seccompProfile: v.pipe(
      V1SeccompProfileSchema,
      v.description(
        'The seccomp options to use by this container. If seccomp options are\nprovided at both the pod & container level, the container options\noverride the pod options.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
      ),
    ),
    windowsOptions: v.pipe(
      V1WindowsSecurityContextOptionsSchema,
      v.description(
        'The Windows specific settings applied to all containers.\nIf unspecified, the options from the PodSecurityContext will be used.\nIf set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence.\nNote that this field cannot be set when spec.os.name is linux.\n+optional',
      ),
    ),
  }),
)

export type V1SecurityContext = v.InferOutput<typeof V1SecurityContextSchema>

export const V1TerminationMessagePolicySchema = v.picklist(['File', 'FallbackToLogsOnError'])

export type V1TerminationMessagePolicy = v.InferOutput<typeof V1TerminationMessagePolicySchema>

export const V1VolumeDeviceSchema = v.partial(
  v.object({
    devicePath: v.pipe(
      v.string(),
      v.description(
        'devicePath is the path inside of the container that the device will be mapped to.',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('name must match the name of a persistentVolumeClaim in the pod'),
    ),
  }),
)

export type V1VolumeDevice = v.InferOutput<typeof V1VolumeDeviceSchema>

export const V1MountPropagationModeSchema = v.picklist(['None', 'HostToContainer', 'Bidirectional'])

export type V1MountPropagationMode = v.InferOutput<typeof V1MountPropagationModeSchema>

export const V1RecursiveReadOnlyModeSchema = v.picklist(['Disabled', 'IfPossible', 'Enabled'])

export type V1RecursiveReadOnlyMode = v.InferOutput<typeof V1RecursiveReadOnlyModeSchema>

export const V1VolumeMountSchema = v.partial(
  v.object({
    mountPath: v.pipe(
      v.string(),
      v.description(
        "Path within the container at which the volume should be mounted.  Must\nnot contain ':'.",
      ),
    ),
    mountPropagation: v.pipe(
      V1MountPropagationModeSchema,
      v.description(
        'mountPropagation determines how mounts are propagated from the host\nto container and the other way around.\nWhen not set, MountPropagationNone is used.\nThis field is beta in 1.10.\nWhen RecursiveReadOnly is set to IfPossible or to Enabled, MountPropagation must be None or unspecified\n(which defaults to None).\n+optional',
      ),
    ),
    name: v.pipe(v.string(), v.description('This must match the Name of a Volume.')),
    readOnly: v.pipe(
      v.boolean(),
      v.description(
        'Mounted read-only if true, read-write otherwise (false or unspecified).\nDefaults to false.\n+optional',
      ),
    ),
    recursiveReadOnly: v.pipe(
      V1RecursiveReadOnlyModeSchema,
      v.description(
        'RecursiveReadOnly specifies whether read-only mounts should be handled\nrecursively.\n\nIf ReadOnly is false, this field has no meaning and must be unspecified.\n\nIf ReadOnly is true, and this field is set to Disabled, the mount is not made\nrecursively read-only.  If this field is set to IfPossible, the mount is made\nrecursively read-only, if it is supported by the container runtime.  If this\nfield is set to Enabled, the mount is made recursively read-only if it is\nsupported by the container runtime, otherwise the pod will not be started and\nan error will be generated to indicate the reason.\n\nIf this field is set to IfPossible or Enabled, MountPropagation must be set to\nNone (or be unspecified, which defaults to None).\n\nIf this field is not specified, it is treated as an equivalent of Disabled.\n+optional',
      ),
    ),
    subPath: v.pipe(
      v.string(),
      v.description(
        'Path within the volume from which the container\'s volume should be mounted.\nDefaults to "" (volume\'s root).\n+optional',
      ),
    ),
    subPathExpr: v.pipe(
      v.string(),
      v.description(
        "Expanded path within the volume from which the container's volume should be mounted.\nBehaves similarly to SubPath but environment variable references $(VAR_NAME) are expanded using the container's environment.\nDefaults to \"\" (volume's root).\nSubPathExpr and SubPath are mutually exclusive.\n+optional",
      ),
    ),
  }),
)

export type V1VolumeMount = v.InferOutput<typeof V1VolumeMountSchema>

export const V1ContainerSchema = v.partial(
  v.object({
    args: v.pipe(
      v.array(v.string()),
      v.description(
        'Arguments to the entrypoint.\nThe container image\'s CMD is used if this is not provided.\nVariable references $(VAR_NAME) are expanded using the container\'s environment. If a variable\ncannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced\nto a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will\nproduce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless\nof whether the variable exists or not. Cannot be updated.\nMore info: https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#running-a-command-in-a-shell\n+optional\n+listType=atomic',
      ),
    ),
    command: v.pipe(
      v.array(v.string()),
      v.description(
        'Entrypoint array. Not executed within a shell.\nThe container image\'s ENTRYPOINT is used if this is not provided.\nVariable references $(VAR_NAME) are expanded using the container\'s environment. If a variable\ncannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced\nto a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will\nproduce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless\nof whether the variable exists or not. Cannot be updated.\nMore info: https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#running-a-command-in-a-shell\n+optional\n+listType=atomic',
      ),
    ),
    env: v.pipe(
      v.array(V1EnvVarSchema),
      v.description(
        'List of environment variables to set in the container.\nCannot be updated.\n+optional\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name',
      ),
    ),
    envFrom: v.pipe(
      v.array(V1EnvFromSourceSchema),
      v.description(
        "List of sources to populate environment variables in the container.\nThe keys defined within a source may consist of any printable ASCII characters except '='.\nWhen a key exists in multiple\nsources, the value associated with the last source will take precedence.\nValues defined by an Env with a duplicate key will take precedence.\nCannot be updated.\n+optional\n+listType=atomic",
      ),
    ),
    image: v.pipe(
      v.string(),
      v.description(
        'Container image name.\nMore info: https://kubernetes.io/docs/concepts/containers/images\nThis field is optional to allow higher level config management to default or override\ncontainer images in workload controllers like Deployments and StatefulSets.\n+optional',
      ),
    ),
    imagePullPolicy: v.pipe(
      V1PullPolicySchema,
      v.description(
        'Image pull policy.\nOne of Always, Never, IfNotPresent.\nDefaults to Always if :latest tag is specified, or IfNotPresent otherwise.\nCannot be updated.\nMore info: https://kubernetes.io/docs/concepts/containers/images#updating-images\n+optional',
      ),
    ),
    lifecycle: v.pipe(
      V1LifecycleSchema,
      v.description(
        'Actions that the management system should take in response to container lifecycle events.\nCannot be updated.\n+optional',
      ),
    ),
    livenessProbe: v.pipe(
      V1ProbeSchema,
      v.description(
        'Periodic probe of container liveness.\nContainer will be restarted if the probe fails.\nCannot be updated.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes\n+optional',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'Name of the container specified as a DNS_LABEL.\nEach container in a pod must have a unique name (DNS_LABEL).\nCannot be updated.',
      ),
    ),
    ports: v.pipe(
      v.array(V1ContainerPortSchema),
      v.description(
        'List of ports to expose from the container. Not specifying a port here\nDOES NOT prevent that port from being exposed. Any port which is\nlistening on the default "0.0.0.0" address inside a container will be\naccessible from the network.\nModifying this array with strategic merge patch may corrupt the data.\nFor more information See https://github.com/kubernetes/kubernetes/issues/108255.\nCannot be updated.\n+optional\n+patchMergeKey=containerPort\n+patchStrategy=merge\n+listType=map\n+listMapKey=containerPort\n+listMapKey=protocol',
      ),
    ),
    readinessProbe: v.pipe(
      V1ProbeSchema,
      v.description(
        'Periodic probe of container service readiness.\nContainer will be removed from service endpoints if the probe fails.\nCannot be updated.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes\n+optional',
      ),
    ),
    resizePolicy: v.pipe(
      v.array(V1ContainerResizePolicySchema),
      v.description(
        'Resources resize policy for the container.\nThis field cannot be set on ephemeral containers.\n+featureGate=InPlacePodVerticalScaling\n+optional\n+listType=atomic',
      ),
    ),
    resources: v.pipe(
      V1ResourceRequirementsSchema,
      v.description(
        'Compute Resources required by this container.\nCannot be updated.\nMore info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/\n+optional',
      ),
    ),
    restartPolicy: v.pipe(
      V1ContainerRestartPolicySchema,
      v.description(
        'RestartPolicy defines the restart behavior of individual containers in a pod.\nThis overrides the pod-level restart policy. When this field is not specified,\nthe restart behavior is defined by the Pod\'s restart policy and the container type.\nAdditionally, setting the RestartPolicy as "Always" for the init container will\nhave the following effect:\nthis init container will be continually restarted on\nexit until all regular containers have terminated. Once all regular\ncontainers have completed, all init containers with restartPolicy "Always"\nwill be shut down. This lifecycle differs from normal init containers and\nis often referred to as a "sidecar" container. Although this init\ncontainer still starts in the init container sequence, it does not wait\nfor the container to complete before proceeding to the next init\ncontainer. Instead, the next init container starts immediately after this\ninit container is started, or after any startupProbe has successfully\ncompleted.\n+optional',
      ),
    ),
    restartPolicyRules: v.pipe(
      v.array(V1ContainerRestartRuleSchema),
      v.description(
        "Represents a list of rules to be checked to determine if the\ncontainer should be restarted on exit. The rules are evaluated in\norder. Once a rule matches a container exit condition, the remaining\nrules are ignored. If no rule matches the container exit condition,\nthe Container-level restart policy determines the whether the container\nis restarted or not. Constraints on the rules:\n- At most 20 rules are allowed.\n- Rules can have the same action.\n- Identical rules are not forbidden in validations.\nWhen rules are specified, container MUST set RestartPolicy explicitly\neven it if matches the Pod's RestartPolicy.\n+featureGate=ContainerRestartRules\n+optional\n+listType=atomic",
      ),
    ),
    securityContext: v.pipe(
      V1SecurityContextSchema,
      v.description(
        'SecurityContext defines the security options the container should be run with.\nIf set, the fields of SecurityContext override the equivalent fields of PodSecurityContext.\nMore info: https://kubernetes.io/docs/tasks/configure-pod-container/security-context/\n+optional',
      ),
    ),
    startupProbe: v.pipe(
      V1ProbeSchema,
      v.description(
        "StartupProbe indicates that the Pod has successfully initialized.\nIf specified, no other probes are executed until this completes successfully.\nIf this probe fails, the Pod will be restarted, just as if the livenessProbe failed.\nThis can be used to provide different probe parameters at the beginning of a Pod's lifecycle,\nwhen it might take a long time to load data or warm a cache, than during steady-state operation.\nThis cannot be updated.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes\n+optional",
      ),
    ),
    stdin: v.pipe(
      v.boolean(),
      v.description(
        'Whether this container should allocate a buffer for stdin in the container runtime. If this\nis not set, reads from stdin in the container will always result in EOF.\nDefault is false.\n+optional',
      ),
    ),
    stdinOnce: v.pipe(
      v.boolean(),
      v.description(
        'Whether the container runtime should close the stdin channel after it has been opened by\na single attach. When stdin is true the stdin stream will remain open across multiple attach\nsessions. If stdinOnce is set to true, stdin is opened on container start, is empty until the\nfirst client attaches to stdin, and then remains open and accepts data until the client disconnects,\nat which time stdin is closed and remains closed until the container is restarted. If this\nflag is false, a container processes that reads from stdin will never receive an EOF.\nDefault is false\n+optional',
      ),
    ),
    terminationMessagePath: v.pipe(
      v.string(),
      v.description(
        "Optional: Path at which the file to which the container's termination message\nwill be written is mounted into the container's filesystem.\nMessage written is intended to be brief final status, such as an assertion failure message.\nWill be truncated by the node if greater than 4096 bytes. The total message length across\nall containers will be limited to 12kb.\nDefaults to /dev/termination-log.\nCannot be updated.\n+optional",
      ),
    ),
    terminationMessagePolicy: v.pipe(
      V1TerminationMessagePolicySchema,
      v.description(
        'Indicate how the termination message should be populated. File will use the contents of\nterminationMessagePath to populate the container status message on both success and failure.\nFallbackToLogsOnError will use the last chunk of container log output if the termination\nmessage file is empty and the container exited with an error.\nThe log output is limited to 2048 bytes or 80 lines, whichever is smaller.\nDefaults to File.\nCannot be updated.\n+optional',
      ),
    ),
    tty: v.pipe(
      v.boolean(),
      v.description(
        "Whether this container should allocate a TTY for itself, also requires 'stdin' to be true.\nDefault is false.\n+optional",
      ),
    ),
    volumeDevices: v.pipe(
      v.array(V1VolumeDeviceSchema),
      v.description(
        'volumeDevices is the list of block devices to be used by the container.\n+patchMergeKey=devicePath\n+patchStrategy=merge\n+listType=map\n+listMapKey=devicePath\n+optional',
      ),
    ),
    volumeMounts: v.pipe(
      v.array(V1VolumeMountSchema),
      v.description(
        "Pod volumes to mount into the container's filesystem.\nCannot be updated.\n+optional\n+patchMergeKey=mountPath\n+patchStrategy=merge\n+listType=map\n+listMapKey=mountPath",
      ),
    ),
    workingDir: v.pipe(
      v.string(),
      v.description(
        "Container's working directory.\nIf not specified, the container runtime's default will be used, which\nmight be configured in the container image.\nCannot be updated.\n+optional",
      ),
    ),
  }),
)

export type V1Container = v.InferOutput<typeof V1ContainerSchema>

export const KubernetesK8sJobSchema = v.partial(
  v.object({
    BackoffLimit: v.pipe(v.number(), v.integer()),
    Command: v.string(),
    Completions: v.pipe(v.number(), v.integer()),
    Container: V1ContainerSchema,
    Duration: v.string(),
    FailedReason: v.string(),
    FinishTime: v.string(),
    Id: v.string(),
    IsSystem: v.boolean(),
    Name: v.string(),
    Namespace: v.string(),
    PodName: v.string(),
    StartTime: v.string(),
    Status: v.string(),
  }),
)

export type KubernetesK8sJob = v.InferOutput<typeof KubernetesK8sJobSchema>

export const KubernetesK8sCronJobSchema = v.partial(
  v.object({
    Command: v.string(),
    Id: v.string(),
    IsSystem: v.boolean(),
    Jobs: v.array(KubernetesK8sJobSchema),
    Name: v.string(),
    Namespace: v.string(),
    Schedule: v.string(),
    Suspend: v.boolean(),
    Timezone: v.string(),
  }),
)

export type KubernetesK8sCronJob = v.InferOutput<typeof KubernetesK8sCronJobSchema>

export const KubernetesK8sCronJobDeleteRequestsSchema = v.record(v.string(), v.array(v.string()))

export type KubernetesK8sCronJobDeleteRequests = v.InferOutput<
  typeof KubernetesK8sCronJobDeleteRequestsSchema
>

export const KubernetesK8sDashboardSchema = v.partial(
  v.object({
    applicationsCount: v.pipe(v.number(), v.integer()),
    configMapsCount: v.pipe(v.number(), v.integer()),
    ingressesCount: v.pipe(v.number(), v.integer()),
    namespacesCount: v.pipe(v.number(), v.integer()),
    secretsCount: v.pipe(v.number(), v.integer()),
    servicesCount: v.pipe(v.number(), v.integer()),
    volumesCount: v.pipe(v.number(), v.integer()),
  }),
)

export type KubernetesK8sDashboard = v.InferOutput<typeof KubernetesK8sDashboardSchema>

export const KubernetesK8sDeploymentPatchRequestSchema = v.partial(
  v.object({
    annotations: v.record(v.string(), v.string()),
    podAnnotations: v.record(v.string(), v.string()),
  }),
)

export type KubernetesK8sDeploymentPatchRequest = v.InferOutput<
  typeof KubernetesK8sDeploymentPatchRequestSchema
>

export const KubernetesK8sDeploymentRollbackRequestSchema = v.partial(
  v.object({ revision: v.pipe(v.number(), v.integer()) }),
)

export type KubernetesK8sDeploymentRollbackRequest = v.InferOutput<
  typeof KubernetesK8sDeploymentRollbackRequestSchema
>

export const KubernetesK8sDeploymentScaleRequestSchema = v.partial(
  v.object({ replicas: v.pipe(v.number(), v.integer()) }),
)

export type KubernetesK8sDeploymentScaleRequest = v.InferOutput<
  typeof KubernetesK8sDeploymentScaleRequestSchema
>

export const KubernetesK8sPodVolumeSchema = v.partial(
  v.object({ claimName: v.string(), name: v.string() }),
)

export type KubernetesK8sPodVolume = v.InferOutput<typeof KubernetesK8sPodVolumeSchema>

export const KubernetesK8sPodTemplateSchema = v.partial(
  v.object({
    annotations: v.record(v.string(), v.string()),
    containers: v.array(KubernetesK8sContainerSchema),
    labels: v.record(v.string(), v.string()),
    volumes: v.array(KubernetesK8sPodVolumeSchema),
  }),
)

export type KubernetesK8sPodTemplate = v.InferOutput<typeof KubernetesK8sPodTemplateSchema>

export const KubernetesK8sDeploymentWriteRequestSchema = v.partial(
  v.object({
    annotations: v.record(v.string(), v.string()),
    labels: v.record(v.string(), v.string()),
    name: v.string(),
    pod: KubernetesK8sPodTemplateSchema,
    replicas: v.pipe(v.number(), v.integer()),
    selector: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Selector matches the pods this deployment owns. It is immutable once the\ndeployment exists, so it is only read on create.',
      ),
    ),
  }),
)

export type KubernetesK8sDeploymentWriteRequest = v.InferOutput<
  typeof KubernetesK8sDeploymentWriteRequestSchema
>

export const KubernetesK8sEventInvolvedObjectSchema = v.partial(
  v.object({ kind: v.string(), name: v.string(), namespace: v.string(), uid: v.string() }),
)

export type KubernetesK8sEventInvolvedObject = v.InferOutput<
  typeof KubernetesK8sEventInvolvedObjectSchema
>

export const KubernetesK8sEventSchema = v.partial(
  v.object({
    count: v.pipe(v.number(), v.integer()),
    eventTime: v.string(),
    firstTimestamp: v.string(),
    involvedObject: KubernetesK8sEventInvolvedObjectSchema,
    kind: v.string(),
    lastTimestamp: v.string(),
    message: v.string(),
    name: v.string(),
    namespace: v.string(),
    reason: v.string(),
    type: v.string(),
    uid: v.string(),
  }),
)

export type KubernetesK8sEvent = v.InferOutput<typeof KubernetesK8sEventSchema>

export const KubernetesK8sIngressClassSchema = v.partial(
  v.object({
    Annotations: v.record(v.string(), v.string()),
    Controller: v.string(),
    IsDefault: v.boolean(),
    Name: v.string(),
  }),
)

export type KubernetesK8sIngressClass = v.InferOutput<typeof KubernetesK8sIngressClassSchema>

export const KubernetesK8sIngressControllerSchema = v.partial(
  v.object({
    Availability: v.boolean(),
    ClassName: v.string(),
    Name: v.string(),
    New: v.boolean(),
    Type: v.string(),
    Used: v.boolean(),
  }),
)

export type KubernetesK8sIngressController = v.InferOutput<
  typeof KubernetesK8sIngressControllerSchema
>

export const KubernetesK8sIngressDeleteRequestsSchema = v.record(v.string(), v.array(v.string()))

export type KubernetesK8sIngressDeleteRequests = v.InferOutput<
  typeof KubernetesK8sIngressDeleteRequestsSchema
>

export const KubernetesK8sIngressPathSchema = v.partial(
  v.object({
    HasService: v.boolean(),
    Host: v.string(),
    IngressName: v.string(),
    Path: v.string(),
    PathType: v.string(),
    Port: v.pipe(v.number(), v.integer()),
    PortName: v.string(),
    ServiceName: v.string(),
  }),
)

export type KubernetesK8sIngressPath = v.InferOutput<typeof KubernetesK8sIngressPathSchema>

export const KubernetesK8sIngressTLSSchema = v.partial(
  v.object({ Hosts: v.array(v.string()), SecretName: v.string() }),
)

export type KubernetesK8sIngressTLS = v.InferOutput<typeof KubernetesK8sIngressTLSSchema>

export const KubernetesK8sIngressInfoSchema = v.partial(
  v.object({
    Annotations: v.record(v.string(), v.string()),
    ClassName: v.string(),
    CreationDate: v.string(),
    Hosts: v.array(v.string()),
    Labels: v.record(v.string(), v.string()),
    Name: v.string(),
    Namespace: v.string(),
    Paths: v.array(KubernetesK8sIngressPathSchema),
    TLS: v.array(KubernetesK8sIngressTLSSchema),
    Type: v.string(),
    UID: v.string(),
  }),
)

export type KubernetesK8sIngressInfo = v.InferOutput<typeof KubernetesK8sIngressInfoSchema>

export const KubernetesK8sJobDeleteRequestsSchema = v.record(v.string(), v.array(v.string()))

export type KubernetesK8sJobDeleteRequests = v.InferOutput<
  typeof KubernetesK8sJobDeleteRequestsSchema
>

export const KubernetesK8sResourceQuotaSchema = v.partial(
  v.object({ cpu: v.string(), enabled: v.boolean(), memory: v.string() }),
)

export type KubernetesK8sResourceQuota = v.InferOutput<typeof KubernetesK8sResourceQuotaSchema>

export const KubernetesK8sNamespaceDetailsSchema = v.partial(
  v.object({
    Annotations: v.record(v.string(), v.string()),
    Name: v.string(),
    Owner: v.string(),
    ResourceQuota: KubernetesK8sResourceQuotaSchema,
  }),
)

export type KubernetesK8sNamespaceDetails = v.InferOutput<
  typeof KubernetesK8sNamespaceDetailsSchema
>

export const KubernetesK8sPVCResizeRequestSchema = v.partial(
  v.object({ name: v.string(), namespace: v.string(), newSize: v.string() }),
)

export type KubernetesK8sPVCResizeRequest = v.InferOutput<
  typeof KubernetesK8sPVCResizeRequestSchema
>

export const V1PersistentVolumeReclaimPolicySchema = v.picklist(['Recycle', 'Delete', 'Retain'])

export type V1PersistentVolumeReclaimPolicy = v.InferOutput<
  typeof V1PersistentVolumeReclaimPolicySchema
>

export const KubernetesK8sPVReclaimPolicyRequestSchema = v.partial(
  v.object({ name: v.string(), reclaimPolicy: V1PersistentVolumeReclaimPolicySchema }),
)

export type KubernetesK8sPVReclaimPolicyRequest = v.InferOutput<
  typeof KubernetesK8sPVReclaimPolicyRequestSchema
>

export const V1SecretReferenceSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('name is unique within a namespace to reference a secret resource.\n+optional'),
    ),
    namespace: v.pipe(
      v.string(),
      v.description(
        'namespace defines the space within which the secret name must be unique.\n+optional',
      ),
    ),
  }),
)

export type V1SecretReference = v.InferOutput<typeof V1SecretReferenceSchema>

export const V1CSIPersistentVolumeSourceSchema = v.partial(
  v.object({
    controllerExpandSecretRef: v.pipe(
      V1SecretReferenceSchema,
      v.description(
        'controllerExpandSecretRef is a reference to the secret object containing\nsensitive information to pass to the CSI driver to complete the CSI\nControllerExpandVolume call.\nThis field is optional, and may be empty if no secret is required. If the\nsecret object contains more than one secret, all secrets are passed.\n+optional',
      ),
    ),
    controllerPublishSecretRef: v.pipe(
      V1SecretReferenceSchema,
      v.description(
        'controllerPublishSecretRef is a reference to the secret object containing\nsensitive information to pass to the CSI driver to complete the CSI\nControllerPublishVolume and ControllerUnpublishVolume calls.\nThis field is optional, and may be empty if no secret is required. If the\nsecret object contains more than one secret, all secrets are passed.\n+optional',
      ),
    ),
    driver: v.pipe(
      v.string(),
      v.description('driver is the name of the driver to use for this volume.\nRequired.'),
    ),
    fsType: v.pipe(
      v.string(),
      v.description(
        'fsType to mount. Must be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs".\n+optional',
      ),
    ),
    nodeExpandSecretRef: v.pipe(
      V1SecretReferenceSchema,
      v.description(
        'nodeExpandSecretRef is a reference to the secret object containing\nsensitive information to pass to the CSI driver to complete the CSI\nNodeExpandVolume call.\nThis field is optional, may be omitted if no secret is required. If the\nsecret object contains more than one secret, all secrets are passed.\n+optional',
      ),
    ),
    nodePublishSecretRef: v.pipe(
      V1SecretReferenceSchema,
      v.description(
        'nodePublishSecretRef is a reference to the secret object containing\nsensitive information to pass to the CSI driver to complete the CSI\nNodePublishVolume and NodeUnpublishVolume calls.\nThis field is optional, and may be empty if no secret is required. If the\nsecret object contains more than one secret, all secrets are passed.\n+optional',
      ),
    ),
    nodeStageSecretRef: v.pipe(
      V1SecretReferenceSchema,
      v.description(
        'nodeStageSecretRef is a reference to the secret object containing sensitive\ninformation to pass to the CSI driver to complete the CSI NodeStageVolume\nand NodeStageVolume and NodeUnstageVolume calls.\nThis field is optional, and may be empty if no secret is required. If the\nsecret object contains more than one secret, all secrets are passed.\n+optional',
      ),
    ),
    readOnly: v.pipe(
      v.boolean(),
      v.description(
        'readOnly value to pass to ControllerPublishVolumeRequest.\nDefaults to false (read/write).\n+optional',
      ),
    ),
    volumeAttributes: v.pipe(
      v.record(v.string(), v.string()),
      v.description('volumeAttributes of the volume to publish.\n+optional'),
    ),
    volumeHandle: v.pipe(
      v.string(),
      v.description(
        'volumeHandle is the unique volume name returned by the CSI volume\nplugin’s CreateVolume to refer to the volume on all subsequent calls.\nRequired.',
      ),
    ),
  }),
)

export type V1CSIPersistentVolumeSource = v.InferOutput<typeof V1CSIPersistentVolumeSourceSchema>

export const V1PersistentVolumeAccessModeSchema = v.picklist([
  'ReadWriteOnce',
  'ReadOnlyMany',
  'ReadWriteMany',
  'ReadWriteOncePod',
])

export type V1PersistentVolumeAccessMode = v.InferOutput<typeof V1PersistentVolumeAccessModeSchema>

export const V1PersistentVolumePhaseSchema = v.picklist([
  'Pending',
  'Available',
  'Bound',
  'Released',
  'Failed',
])

export type V1PersistentVolumePhase = v.InferOutput<typeof V1PersistentVolumePhaseSchema>

export const V1PersistentVolumeModeSchema = v.picklist(['Block', 'Filesystem'])

export type V1PersistentVolumeMode = v.InferOutput<typeof V1PersistentVolumeModeSchema>

export const KubernetesK8sPersistentVolumeSchema = v.partial(
  v.object({
    accessModes: v.array(v.string()),
    annotations: v.record(v.string(), v.string()),
    capacity: V1ResourceListSchema,
    claimRef: K8sIoApiCoreV1ObjectReferenceSchema,
    creationDate: v.string(),
    csi: V1CSIPersistentVolumeSourceSchema,
    humanReadableAccessModes: v.array(V1PersistentVolumeAccessModeSchema),
    labels: v.record(v.string(), v.string()),
    name: v.string(),
    persistentVolumeReclaimPolicy: V1PersistentVolumeReclaimPolicySchema,
    status: V1PersistentVolumePhaseSchema,
    storageClassName: v.string(),
    volumeMode: V1PersistentVolumeModeSchema,
  }),
)

export type KubernetesK8sPersistentVolume = v.InferOutput<
  typeof KubernetesK8sPersistentVolumeSchema
>

export const V1PersistentVolumeClaimPhaseSchema = v.picklist(['Pending', 'Bound', 'Lost'])

export type V1PersistentVolumeClaimPhase = v.InferOutput<typeof V1PersistentVolumeClaimPhaseSchema>

export const KubernetesK8sPersistentVolumeClaimSchema = v.partial(
  v.object({
    accessModes: v.array(v.string()),
    allowVolumeExpansion: v.boolean(),
    creationDate: v.string(),
    humanReadableAccessModes: v.array(V1PersistentVolumeAccessModeSchema),
    id: v.string(),
    labels: v.record(v.string(), v.string()),
    name: v.string(),
    namespace: v.string(),
    owningApplications: v.array(KubernetesK8sApplicationSchema),
    phase: V1PersistentVolumeClaimPhaseSchema,
    resourcesRequests: V1ResourceListSchema,
    storage: v.pipe(v.number(), v.integer()),
    storageClass: v.string(),
    storageRequest: v.string(),
    volumeMode: V1PersistentVolumeModeSchema,
    volumeName: v.string(),
  }),
)

export type KubernetesK8sPersistentVolumeClaim = v.InferOutput<
  typeof KubernetesK8sPersistentVolumeClaimSchema
>

export const KubernetesK8sPersistentVolumeClaimCreateRequestSchema = v.partial(
  v.object({
    accessModes: v.array(V1PersistentVolumeAccessModeSchema),
    annotations: v.record(v.string(), v.string()),
    labels: v.record(v.string(), v.string()),
    name: v.string(),
    storage: v.string(),
    storageClass: v.string(),
    volumeMode: V1PersistentVolumeModeSchema,
  }),
)

export type KubernetesK8sPersistentVolumeClaimCreateRequest = v.InferOutput<
  typeof KubernetesK8sPersistentVolumeClaimCreateRequestSchema
>

export const KubernetesK8sRoleSchema = v.partial(
  v.object({
    creationDate: v.string(),
    isSystem: v.pipe(
      v.boolean(),
      v.description(
        'isSystem is true if prefixed with "system:" or exists in the kube-system namespace\nor is one of the portainer roles',
      ),
    ),
    name: v.string(),
    namespace: v.string(),
    uid: v.string(),
  }),
)

export type KubernetesK8sRole = v.InferOutput<typeof KubernetesK8sRoleSchema>

export const KubernetesK8sRoleBindingSchema = v.partial(
  v.object({
    creationDate: v.string(),
    isSystem: v.boolean(),
    name: v.string(),
    namespace: v.string(),
    roleRef: V1RoleRefSchema,
    subjects: v.array(K8sIoApiRbacV1SubjectSchema),
    uid: v.string(),
  }),
)

export type KubernetesK8sRoleBinding = v.InferOutput<typeof KubernetesK8sRoleBindingSchema>

export const KubernetesK8sRoleBindingDeleteRequestsSchema = v.record(
  v.string(),
  v.array(v.string()),
)

export type KubernetesK8sRoleBindingDeleteRequests = v.InferOutput<
  typeof KubernetesK8sRoleBindingDeleteRequestsSchema
>

export const KubernetesK8sRoleDeleteRequestsSchema = v.record(v.string(), v.array(v.string()))

export type KubernetesK8sRoleDeleteRequests = v.InferOutput<
  typeof KubernetesK8sRoleDeleteRequestsSchema
>

export const KubernetesK8sSecretSchema = v.partial(
  v.object({
    Annotations: v.record(v.string(), v.string()),
    ConfigurationOwner: v.string(),
    ConfigurationOwnerId: v.string(),
    ConfigurationOwners: v.array(KubernetesK8sConfigurationOwnerResourceSchema),
    CreationDate: v.string(),
    Data: v.record(v.string(), v.string()),
    IsUsed: v.boolean(),
    Labels: v.record(v.string(), v.string()),
    Name: v.string(),
    Namespace: v.string(),
    SecretType: v.string(),
    UID: v.string(),
  }),
)

export type KubernetesK8sSecret = v.InferOutput<typeof KubernetesK8sSecretSchema>

export const KubernetesK8sSecretWriteRequestSchema = v.partial(
  v.object({
    Annotations: v.record(v.string(), v.string()),
    Data: v.record(v.string(), v.string()),
    Labels: v.record(v.string(), v.string()),
    Name: v.string(),
    SecretType: v.string(),
  }),
)

export type KubernetesK8sSecretWriteRequest = v.InferOutput<
  typeof KubernetesK8sSecretWriteRequestSchema
>

export const KubernetesK8sServiceAccountSchema = v.partial(
  v.object({
    annotations: v.record(v.string(), v.string()),
    automountServiceAccountToken: v.boolean(),
    creationDate: v.string(),
    imagePullSecrets: v.array(K8sIoApiCoreV1LocalObjectReferenceSchema),
    isSystem: v.boolean(),
    labels: v.record(v.string(), v.string()),
    name: v.string(),
    namespace: v.string(),
    uid: v.string(),
  }),
)

export type KubernetesK8sServiceAccount = v.InferOutput<typeof KubernetesK8sServiceAccountSchema>

export const KubernetesK8sServiceAccountDeleteRequestsSchema = v.record(
  v.string(),
  v.array(v.string()),
)

export type KubernetesK8sServiceAccountDeleteRequests = v.InferOutput<
  typeof KubernetesK8sServiceAccountDeleteRequestsSchema
>

export const KubernetesK8sServiceAccountImagePullSecretsUpdatePayloadSchema = v.partial(
  v.object({ secretNames: v.array(v.string()) }),
)

export type KubernetesK8sServiceAccountImagePullSecretsUpdatePayload = v.InferOutput<
  typeof KubernetesK8sServiceAccountImagePullSecretsUpdatePayloadSchema
>

export const KubernetesK8sServiceDeleteRequestsSchema = v.record(v.string(), v.array(v.string()))

export type KubernetesK8sServiceDeleteRequests = v.InferOutput<
  typeof KubernetesK8sServiceDeleteRequestsSchema
>

export const KubernetesK8sServiceIngressSchema = v.partial(
  v.object({ Hostname: v.string(), IP: v.string() }),
)

export type KubernetesK8sServiceIngress = v.InferOutput<typeof KubernetesK8sServiceIngressSchema>

export const KubernetesK8sServicePortSchema = v.partial(
  v.object({
    Name: v.string(),
    NodePort: v.pipe(v.number(), v.integer()),
    Port: v.pipe(v.number(), v.integer()),
    Protocol: v.string(),
    TargetPort: v.string(),
  }),
)

export type KubernetesK8sServicePort = v.InferOutput<typeof KubernetesK8sServicePortSchema>

export const KubernetesK8sServiceInfoSchema = v.partial(
  v.object({
    AllocateLoadBalancerNodePorts: v.boolean(),
    Annotations: v.record(v.string(), v.string()),
    Applications: v.pipe(
      v.array(KubernetesK8sApplicationSchema),
      v.description('serviceList screen'),
    ),
    ClusterIPs: v.array(v.string()),
    CreationDate: v.string(),
    ExternalIPs: v.array(v.string()),
    ExternalName: v.string(),
    IngressStatus: v.array(KubernetesK8sServiceIngressSchema),
    Labels: v.record(v.string(), v.string()),
    Name: v.string(),
    Namespace: v.string(),
    Ports: v.array(KubernetesK8sServicePortSchema),
    Selector: v.record(v.string(), v.string()),
    Type: v.string(),
    UID: v.string(),
  }),
)

export type KubernetesK8sServiceInfo = v.InferOutput<typeof KubernetesK8sServiceInfoSchema>

export const KubernetesK8sStorageClassSchema = v.partial(
  v.object({
    allowVolumeExpansion: v.boolean(),
    annotations: v.record(v.string(), v.string()),
    creationDate: v.string(),
    isDefault: v.boolean(),
    labels: v.record(v.string(), v.string()),
    mountOptions: v.array(v.string()),
    name: v.string(),
    parameters: v.record(v.string(), v.string()),
    provisioner: v.string(),
    reclaimPolicy: V1PersistentVolumeReclaimPolicySchema,
  }),
)

export type KubernetesK8sStorageClass = v.InferOutput<typeof KubernetesK8sStorageClassSchema>

export const KubernetesK8sVolumeDeleteRequestSchema = v.partial(
  v.object({ name: v.string(), namespace: v.string() }),
)

export type KubernetesK8sVolumeDeleteRequest = v.InferOutput<
  typeof KubernetesK8sVolumeDeleteRequestSchema
>

export const KubernetesK8sVolumeInfoSchema = v.partial(
  v.object({
    persistentVolume: KubernetesK8sPersistentVolumeSchema,
    persistentVolumeClaim: KubernetesK8sPersistentVolumeClaimSchema,
    storageClass: KubernetesK8sStorageClassSchema,
  }),
)

export type KubernetesK8sVolumeInfo = v.InferOutput<typeof KubernetesK8sVolumeInfoSchema>

export const V1FieldsV1Schema = v.object({})

export type V1FieldsV1 = v.InferOutput<typeof V1FieldsV1Schema>

export const V1ManagedFieldsOperationTypeSchema = v.picklist(['Apply', 'Update'])

export type V1ManagedFieldsOperationType = v.InferOutput<typeof V1ManagedFieldsOperationTypeSchema>

export const V1ManagedFieldsEntrySchema = v.partial(
  v.object({
    apiVersion: v.pipe(
      v.string(),
      v.description(
        'APIVersion defines the version of this resource that this field set\napplies to. The format is "group/version" just like the top-level\nAPIVersion field. It is necessary to track the version of a field\nset because it cannot be automatically converted.',
      ),
    ),
    fieldsType: v.pipe(
      v.string(),
      v.description(
        'FieldsType is the discriminator for the different fields format and version.\nThere is currently only one possible value: "FieldsV1"',
      ),
    ),
    fieldsV1: v.pipe(
      V1FieldsV1Schema,
      v.description(
        'FieldsV1 holds the first JSON version format as described in the "FieldsV1" type.\n+optional',
      ),
    ),
    manager: v.pipe(
      v.string(),
      v.description('Manager is an identifier of the workflow managing these fields.'),
    ),
    operation: v.pipe(
      V1ManagedFieldsOperationTypeSchema,
      v.description(
        "Operation is the type of operation which lead to this ManagedFieldsEntry being created.\nThe only valid values for this field are 'Apply' and 'Update'.",
      ),
    ),
    subresource: v.pipe(
      v.string(),
      v.description(
        'Subresource is the name of the subresource used to update that object, or\nempty string if the object was updated through the main resource. The\nvalue of this field is used to distinguish between managers, even if they\nshare the same name. For example, a status update will be distinct from a\nregular update using the same manager name.\nNote that the APIVersion field is not related to the Subresource field and\nit always corresponds to the version of the main resource.',
      ),
    ),
    time: v.pipe(
      v.string(),
      v.description(
        'Time is the timestamp of when the ManagedFields entry was added. The\ntimestamp will also be updated if a field is added, the manager\nchanges any of the owned fields value or removes a field. The\ntimestamp does not update when a field is removed from the entry\nbecause another manager took it over.\n+optional',
      ),
    ),
  }),
)

export type V1ManagedFieldsEntry = v.InferOutput<typeof V1ManagedFieldsEntrySchema>

export const V1OwnerReferenceSchema = v.partial(
  v.object({
    apiVersion: v.pipe(v.string(), v.description('API version of the referent.')),
    blockOwnerDeletion: v.pipe(
      v.boolean(),
      v.description(
        'If true, AND if the owner has the "foregroundDeletion" finalizer, then\nthe owner cannot be deleted from the key-value store until this\nreference is removed.\nSee https://kubernetes.io/docs/concepts/architecture/garbage-collection/#foreground-deletion\nfor how the garbage collector interacts with this field and enforces the foreground deletion.\nDefaults to false.\nTo set this field, a user needs "delete" permission of the owner,\notherwise 422 (Unprocessable Entity) will be returned.\n+optional',
      ),
    ),
    controller: v.pipe(
      v.boolean(),
      v.description('If true, this reference points to the managing controller.\n+optional'),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Kind of the referent.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'Name of the referent.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#names',
      ),
    ),
    uid: v.pipe(
      v.string(),
      v.description(
        'UID of the referent.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids',
      ),
    ),
  }),
)

export type V1OwnerReference = v.InferOutput<typeof V1OwnerReferenceSchema>

export const V1ObjectMetaSchema = v.partial(
  v.object({
    annotations: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Annotations is an unstructured key value map stored with a resource that may be\nset by external tools to store and retrieve arbitrary metadata. They are not\nqueryable and should be preserved when modifying objects.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/annotations\n+optional',
      ),
    ),
    creationTimestamp: v.pipe(
      v.string(),
      v.description(
        'CreationTimestamp is a timestamp representing the server time when this object was\ncreated. It is not guaranteed to be set in happens-before order across separate operations.\nClients may not set this value. It is represented in RFC3339 form and is in UTC.\n\nPopulated by the system.\nRead-only.\nNull for lists.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional',
      ),
    ),
    deletionGracePeriodSeconds: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Number of seconds allowed for this object to gracefully terminate before\nit will be removed from the system. Only set when deletionTimestamp is also set.\nMay only be shortened.\nRead-only.\n+optional',
      ),
    ),
    deletionTimestamp: v.pipe(
      v.string(),
      v.description(
        'DeletionTimestamp is RFC 3339 date and time at which this resource will be deleted. This\nfield is set by the server when a graceful deletion is requested by the user, and is not\ndirectly settable by a client. The resource is expected to be deleted (no longer visible\nfrom resource lists, and not reachable by name) after the time in this field, once the\nfinalizers list is empty. As long as the finalizers list contains items, deletion is blocked.\nOnce the deletionTimestamp is set, this value may not be unset or be set further into the\nfuture, although it may be shortened or the resource may be deleted prior to this time.\nFor example, a user may request that a pod is deleted in 30 seconds. The Kubelet will react\nby sending a graceful termination signal to the containers in the pod. After that 30 seconds,\nthe Kubelet will send a hard termination signal (SIGKILL) to the container and after cleanup,\nremove the pod from the API. In the presence of network partitions, this object may still\nexist after this timestamp, until an administrator or automated process can determine the\nresource is fully terminated.\nIf not set, graceful deletion of the object has not been requested.\n\nPopulated by the system when a graceful deletion is requested.\nRead-only.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional',
      ),
    ),
    finalizers: v.pipe(
      v.array(v.string()),
      v.description(
        'Must be empty before the object is deleted from the registry. Each entry\nis an identifier for the responsible component that will remove the entry\nfrom the list. If the deletionTimestamp of the object is non-nil, entries\nin this list can only be removed.\nFinalizers may be processed and removed in any order.  Order is NOT enforced\nbecause it introduces significant risk of stuck finalizers.\nfinalizers is a shared field, any actor with permission can reorder it.\nIf the finalizer list is processed in order, then this can lead to a situation\nin which the component responsible for the first finalizer in the list is\nwaiting for a signal (field value, external system, or other) produced by a\ncomponent responsible for a finalizer later in the list, resulting in a deadlock.\nWithout enforced ordering finalizers are free to order amongst themselves and\nare not vulnerable to ordering changes in the list.\n+optional\n+patchStrategy=merge\n+listType=set',
      ),
    ),
    generateName: v.pipe(
      v.string(),
      v.description(
        'GenerateName is an optional prefix, used by the server, to generate a unique\nname ONLY IF the Name field has not been provided.\nIf this field is used, the name returned to the client will be different\nthan the name passed. This value will also be combined with a unique suffix.\nThe provided value has the same validation rules as the Name field,\nand may be truncated by the length of the suffix required to make the value\nunique on the server.\n\nIf this field is specified and the generated name exists, the server will return a 409.\n\nApplied only if Name is not specified.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#idempotency\n+optional',
      ),
    ),
    generation: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'A sequence number representing a specific generation of the desired state.\nPopulated by the system. Read-only.\n+optional',
      ),
    ),
    labels: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Map of string keys and values that can be used to organize and categorize\n(scope and select) objects. May match selectors of replication controllers\nand services.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels\n+optional',
      ),
    ),
    managedFields: v.pipe(
      v.array(V1ManagedFieldsEntrySchema),
      v.description(
        "ManagedFields maps workflow-id and version to the set of fields\nthat are managed by that workflow. This is mostly for internal\nhousekeeping, and users typically shouldn't need to set or\nunderstand this field. A workflow can be the user's name, a\ncontroller's name, or the name of a specific apply path like\n\"ci-cd\". The set of fields is always in the version that the\nworkflow used when modifying the object.\n\n+optional\n+listType=atomic",
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'Name must be unique within a namespace. Is required when creating resources, although\nsome resources may allow a client to request the generation of an appropriate name\nautomatically. Name is primarily intended for creation idempotence and configuration\ndefinition.\nCannot be updated.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#names\n+optional',
      ),
    ),
    namespace: v.pipe(
      v.string(),
      v.description(
        'Namespace defines the space within which each name must be unique. An empty namespace is\nequivalent to the "default" namespace, but "default" is the canonical representation.\nNot all objects are required to be scoped to a namespace - the value of this field for\nthose objects will be empty.\n\nMust be a DNS_LABEL.\nCannot be updated.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces\n+optional',
      ),
    ),
    ownerReferences: v.pipe(
      v.array(V1OwnerReferenceSchema),
      v.description(
        'List of objects depended by this object. If ALL objects in the list have\nbeen deleted, this object will be garbage collected. If this object is managed by a controller,\nthen an entry in this list will point to this controller, with the controller field set to true.\nThere cannot be more than one managing controller.\n+optional\n+patchMergeKey=uid\n+patchStrategy=merge\n+listType=map\n+listMapKey=uid',
      ),
    ),
    resourceVersion: v.pipe(
      v.string(),
      v.description(
        'An opaque value that represents the internal version of this object that can\nbe used by clients to determine when objects have changed. May be used for optimistic\nconcurrency, change detection, and the watch operation on a resource or set of resources.\nClients must treat these values as opaque and passed unmodified back to the server.\nThey may only be valid for a particular resource or set of resources.\n\nPopulated by the system.\nRead-only.\nValue must be treated as opaque by clients and .\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency\n+optional',
      ),
    ),
    selfLink: v.pipe(
      v.string(),
      v.description(
        'Deprecated: selfLink is a legacy read-only field that is no longer populated by the system.\n+optional',
      ),
    ),
    uid: v.pipe(
      v.string(),
      v.description(
        'UID is the unique in time and space value for this object. It is typically generated by\nthe server on successful creation of a resource and is not allowed to change on PUT\noperations.\n\nPopulated by the system.\nRead-only.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids\n+optional',
      ),
    ),
  }),
)

export type V1ObjectMeta = v.InferOutput<typeof V1ObjectMetaSchema>

export const V1FinalizerNameSchema = v.literal('kubernetes')

export type V1FinalizerName = v.InferOutput<typeof V1FinalizerNameSchema>

export const V1NamespaceSpecSchema = v.partial(
  v.object({
    finalizers: v.pipe(
      v.array(V1FinalizerNameSchema),
      v.description(
        'Finalizers is an opaque list of values that must be empty to permanently remove object from storage.\nMore info: https://kubernetes.io/docs/tasks/administer-cluster/namespaces/\n+optional\n+listType=atomic',
      ),
    ),
  }),
)

export type V1NamespaceSpec = v.InferOutput<typeof V1NamespaceSpecSchema>

export const V1NamespaceConditionTypeSchema = v.picklist([
  'NamespaceDeletionDiscoveryFailure',
  'NamespaceDeletionContentFailure',
  'NamespaceDeletionGroupVersionParsingFailure',
  'NamespaceContentRemaining',
  'NamespaceFinalizersRemaining',
])

export type V1NamespaceConditionType = v.InferOutput<typeof V1NamespaceConditionTypeSchema>

export const V1NamespaceConditionSchema = v.partial(
  v.object({
    lastTransitionTime: v.pipe(
      v.string(),
      v.description('Last time the condition transitioned from one status to another.\n+optional'),
    ),
    message: v.pipe(
      v.string(),
      v.description('Human-readable message indicating details about last transition.\n+optional'),
    ),
    reason: v.pipe(
      v.string(),
      v.description(
        "Unique, one-word, CamelCase reason for the condition's last transition.\n+optional",
      ),
    ),
    status: v.pipe(
      K8sIoApiCoreV1ConditionStatusSchema,
      v.description('Status of the condition, one of True, False, Unknown.'),
    ),
    type: v.pipe(
      V1NamespaceConditionTypeSchema,
      v.description('Type of namespace controller condition.'),
    ),
  }),
)

export type V1NamespaceCondition = v.InferOutput<typeof V1NamespaceConditionSchema>

export const V1NamespacePhaseSchema = v.picklist(['Active', 'Terminating'])

export type V1NamespacePhase = v.InferOutput<typeof V1NamespacePhaseSchema>

export const V1NamespaceStatusSchema = v.partial(
  v.object({
    conditions: v.pipe(
      v.array(V1NamespaceConditionSchema),
      v.description(
        "Represents the latest available observations of a namespace's current state.\n+optional\n+patchMergeKey=type\n+patchStrategy=merge\n+listType=map\n+listMapKey=type",
      ),
    ),
    phase: v.pipe(
      V1NamespacePhaseSchema,
      v.description(
        'Phase is the current lifecycle phase of the namespace.\nMore info: https://kubernetes.io/docs/tasks/administer-cluster/namespaces/\n+optional',
      ),
    ),
  }),
)

export type V1NamespaceStatus = v.InferOutput<typeof V1NamespaceStatusSchema>

export const KubernetesKubernetesCreateNamespaceResponseSchema = v.partial(
  v.object({
    apiVersion: v.pipe(
      v.string(),
      v.description(
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
      ),
    ),
    metadata: v.pipe(
      V1ObjectMetaSchema,
      v.description(
        "Standard object's metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional",
      ),
    ),
    spec: v.pipe(
      V1NamespaceSpecSchema,
      v.description(
        'Spec defines the behavior of the Namespace.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
      ),
    ),
    status: v.pipe(
      V1NamespaceStatusSchema,
      v.description(
        'Status describes the current status of a Namespace.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
      ),
    ),
  }),
)

export type KubernetesKubernetesCreateNamespaceResponse = v.InferOutput<
  typeof KubernetesKubernetesCreateNamespaceResponseSchema
>

export const V1LabelSelectorOperatorSchema = v.picklist(['In', 'NotIn', 'Exists', 'DoesNotExist'])

export type V1LabelSelectorOperator = v.InferOutput<typeof V1LabelSelectorOperatorSchema>

export const V1LabelSelectorRequirementSchema = v.partial(
  v.object({
    key: v.pipe(v.string(), v.description('key is the label key that the selector applies to.')),
    operator: v.pipe(
      V1LabelSelectorOperatorSchema,
      v.description(
        "operator represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists and DoesNotExist.",
      ),
    ),
    values: v.pipe(
      v.array(v.string()),
      v.description(
        'values is an array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. This array is replaced during a strategic\nmerge patch.\n+optional\n+listType=atomic',
      ),
    ),
  }),
)

export type V1LabelSelectorRequirement = v.InferOutput<typeof V1LabelSelectorRequirementSchema>

export const V1LabelSelectorSchema = v.partial(
  v.object({
    matchExpressions: v.pipe(
      v.array(V1LabelSelectorRequirementSchema),
      v.description(
        'matchExpressions is a list of label selector requirements. The requirements are ANDed.\n+optional\n+listType=atomic',
      ),
    ),
    matchLabels: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels\nmap is equivalent to an element of matchExpressions, whose key field is "key", the\noperator is "In", and the values array contains only "value". The requirements are ANDed.\n+optional',
      ),
    ),
  }),
)

export type V1LabelSelector = v.InferOutput<typeof V1LabelSelectorSchema>

export const V1RollingUpdateDeploymentSchema = v.partial(
  v.object({
    maxSurge: v.pipe(
      IntstrIntOrStringSchema,
      v.description(
        'The maximum number of pods that can be scheduled above the desired number of\npods.\nValue can be an absolute number (ex: 5) or a percentage of desired pods (ex: 10%).\nThis can not be 0 if MaxUnavailable is 0.\nAbsolute number is calculated from percentage by rounding up.\nDefaults to 25%.\nExample: when this is set to 30%, the new ReplicaSet can be scaled up immediately when\nthe rolling update starts, such that the total number of old and new pods do not exceed\n130% of desired pods. Once old pods have been killed,\nnew ReplicaSet can be scaled up further, ensuring that total number of pods running\nat any time during the update is at most 130% of desired pods.\n+optional',
      ),
    ),
    maxUnavailable: v.pipe(
      IntstrIntOrStringSchema,
      v.description(
        'The maximum number of pods that can be unavailable during the update.\nValue can be an absolute number (ex: 5) or a percentage of desired pods (ex: 10%).\nAbsolute number is calculated from percentage by rounding down.\nThis can not be 0 if MaxSurge is 0.\nDefaults to 25%.\nExample: when this is set to 30%, the old ReplicaSet can be scaled down to 70% of desired pods\nimmediately when the rolling update starts. Once new pods are ready, old ReplicaSet\ncan be scaled down further, followed by scaling up the new ReplicaSet, ensuring\nthat the total number of pods available at all times during the update is at\nleast 70% of desired pods.\n+optional',
      ),
    ),
  }),
)

export type V1RollingUpdateDeployment = v.InferOutput<typeof V1RollingUpdateDeploymentSchema>

export const V1DeploymentStrategyTypeSchema = v.picklist(['Recreate', 'RollingUpdate'])

export type V1DeploymentStrategyType = v.InferOutput<typeof V1DeploymentStrategyTypeSchema>

export const V1DeploymentStrategySchema = v.partial(
  v.object({
    rollingUpdate: v.pipe(
      V1RollingUpdateDeploymentSchema,
      v.description(
        'Rolling update config params. Present only if DeploymentStrategyType =\nRollingUpdate.\n---\nTODO: Update this to follow our convention for oneOf, whatever we decide it\nto be.\n+optional',
      ),
    ),
    type: v.pipe(
      V1DeploymentStrategyTypeSchema,
      v.description(
        'Type of deployment. Can be "Recreate" or "RollingUpdate". Default is RollingUpdate.\n+optional',
      ),
    ),
  }),
)

export type V1DeploymentStrategy = v.InferOutput<typeof V1DeploymentStrategySchema>

export const V1NodeSelectorOperatorSchema = v.picklist([
  'In',
  'NotIn',
  'Exists',
  'DoesNotExist',
  'Gt',
  'Lt',
])

export type V1NodeSelectorOperator = v.InferOutput<typeof V1NodeSelectorOperatorSchema>

export const V1NodeSelectorRequirementSchema = v.partial(
  v.object({
    key: v.pipe(v.string(), v.description('The label key that the selector applies to.')),
    operator: v.pipe(
      V1NodeSelectorOperatorSchema,
      v.description(
        "Represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists, DoesNotExist. Gt, and Lt.",
      ),
    ),
    values: v.pipe(
      v.array(v.string()),
      v.description(
        'An array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. If the operator is Gt or Lt, the values\narray must have a single element, which will be interpreted as an integer.\nThis array is replaced during a strategic merge patch.\n+optional\n+listType=atomic',
      ),
    ),
  }),
)

export type V1NodeSelectorRequirement = v.InferOutput<typeof V1NodeSelectorRequirementSchema>

export const V1NodeSelectorTermSchema = v.partial(
  v.object({
    matchExpressions: v.pipe(
      v.array(V1NodeSelectorRequirementSchema),
      v.description(
        "A list of node selector requirements by node's labels.\n+optional\n+listType=atomic",
      ),
    ),
    matchFields: v.pipe(
      v.array(V1NodeSelectorRequirementSchema),
      v.description(
        "A list of node selector requirements by node's fields.\n+optional\n+listType=atomic",
      ),
    ),
  }),
)

export type V1NodeSelectorTerm = v.InferOutput<typeof V1NodeSelectorTermSchema>

export const V1PreferredSchedulingTermSchema = v.partial(
  v.object({
    preference: v.pipe(
      V1NodeSelectorTermSchema,
      v.description('A node selector term, associated with the corresponding weight.'),
    ),
    weight: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Weight associated with matching the corresponding nodeSelectorTerm, in the range 1-100.',
      ),
    ),
  }),
)

export type V1PreferredSchedulingTerm = v.InferOutput<typeof V1PreferredSchedulingTermSchema>

export const V1NodeSelectorSchema = v.partial(
  v.object({
    nodeSelectorTerms: v.pipe(
      v.array(V1NodeSelectorTermSchema),
      v.description(
        'Required. A list of node selector terms. The terms are ORed.\n+listType=atomic',
      ),
    ),
  }),
)

export type V1NodeSelector = v.InferOutput<typeof V1NodeSelectorSchema>

export const V1NodeAffinitySchema = v.partial(
  v.object({
    preferredDuringSchedulingIgnoredDuringExecution: v.pipe(
      v.array(V1PreferredSchedulingTermSchema),
      v.description(
        'The scheduler will prefer to schedule pods to nodes that satisfy\nthe affinity expressions specified by this field, but it may choose\na node that violates one or more of the expressions. The node that is\nmost preferred is the one with the greatest sum of weights, i.e.\nfor each node that meets all of the scheduling requirements (resource\nrequest, requiredDuringScheduling affinity expressions, etc.),\ncompute a sum by iterating through the elements of this field and adding\n"weight" to the sum if the node matches the corresponding matchExpressions; the\nnode(s) with the highest sum are the most preferred.\n+optional\n+listType=atomic',
      ),
    ),
    requiredDuringSchedulingIgnoredDuringExecution: v.pipe(
      V1NodeSelectorSchema,
      v.description(
        'If the affinity requirements specified by this field are not met at\nscheduling time, the pod will not be scheduled onto the node.\nIf the affinity requirements specified by this field cease to be met\nat some point during pod execution (e.g. due to an update), the system\nmay or may not try to eventually evict the pod from its node.\n+optional',
      ),
    ),
  }),
)

export type V1NodeAffinity = v.InferOutput<typeof V1NodeAffinitySchema>

export const V1PodAffinityTermSchema = v.partial(
  v.object({
    labelSelector: v.pipe(
      V1LabelSelectorSchema,
      v.description(
        "A label query over a set of resources, in this case pods.\nIf it's null, this PodAffinityTerm matches with no Pods.\n+optional",
      ),
    ),
    matchLabelKeys: v.pipe(
      v.array(v.string()),
      v.description(
        "MatchLabelKeys is a set of pod label keys to select which pods will\nbe taken into consideration. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are merged with `labelSelector` as `key in (value)`\nto select the group of existing pods which pods will be taken into consideration\nfor the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming\npod labels will be ignored. The default value is empty.\nThe same key is forbidden to exist in both matchLabelKeys and labelSelector.\nAlso, matchLabelKeys cannot be set when labelSelector isn't set.\n\n+listType=atomic\n+optional",
      ),
    ),
    mismatchLabelKeys: v.pipe(
      v.array(v.string()),
      v.description(
        "MismatchLabelKeys is a set of pod label keys to select which pods will\nbe taken into consideration. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are merged with `labelSelector` as `key notin (value)`\nto select the group of existing pods which pods will be taken into consideration\nfor the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming\npod labels will be ignored. The default value is empty.\nThe same key is forbidden to exist in both mismatchLabelKeys and labelSelector.\nAlso, mismatchLabelKeys cannot be set when labelSelector isn't set.\n\n+listType=atomic\n+optional",
      ),
    ),
    namespaceSelector: v.pipe(
      V1LabelSelectorSchema,
      v.description(
        'A label query over the set of namespaces that the term applies to.\nThe term is applied to the union of the namespaces selected by this field\nand the ones listed in the namespaces field.\nnull selector and null or empty namespaces list means "this pod\'s namespace".\nAn empty selector ({}) matches all namespaces.\n+optional',
      ),
    ),
    namespaces: v.pipe(
      v.array(v.string()),
      v.description(
        'namespaces specifies a static list of namespace names that the term applies to.\nThe term is applied to the union of the namespaces listed in this field\nand the ones selected by namespaceSelector.\nnull or empty namespaces list and null namespaceSelector means "this pod\'s namespace".\n+optional\n+listType=atomic',
      ),
    ),
    topologyKey: v.pipe(
      v.string(),
      v.description(
        'This pod should be co-located (affinity) or not co-located (anti-affinity) with the pods matching\nthe labelSelector in the specified namespaces, where co-located is defined as running on a node\nwhose value of the label with key topologyKey matches that of any node on which any of the\nselected pods is running.\nEmpty topologyKey is not allowed.',
      ),
    ),
  }),
)

export type V1PodAffinityTerm = v.InferOutput<typeof V1PodAffinityTermSchema>

export const V1WeightedPodAffinityTermSchema = v.partial(
  v.object({
    podAffinityTerm: v.pipe(
      V1PodAffinityTermSchema,
      v.description('Required. A pod affinity term, associated with the corresponding weight.'),
    ),
    weight: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'weight associated with matching the corresponding podAffinityTerm,\nin the range 1-100.',
      ),
    ),
  }),
)

export type V1WeightedPodAffinityTerm = v.InferOutput<typeof V1WeightedPodAffinityTermSchema>

export const V1PodAffinitySchema = v.partial(
  v.object({
    preferredDuringSchedulingIgnoredDuringExecution: v.pipe(
      v.array(V1WeightedPodAffinityTermSchema),
      v.description(
        'The scheduler will prefer to schedule pods to nodes that satisfy\nthe affinity expressions specified by this field, but it may choose\na node that violates one or more of the expressions. The node that is\nmost preferred is the one with the greatest sum of weights, i.e.\nfor each node that meets all of the scheduling requirements (resource\nrequest, requiredDuringScheduling affinity expressions, etc.),\ncompute a sum by iterating through the elements of this field and adding\n"weight" to the sum if the node has pods which matches the corresponding podAffinityTerm; the\nnode(s) with the highest sum are the most preferred.\n+optional\n+listType=atomic',
      ),
    ),
    requiredDuringSchedulingIgnoredDuringExecution: v.pipe(
      v.array(V1PodAffinityTermSchema),
      v.description(
        'If the affinity requirements specified by this field are not met at\nscheduling time, the pod will not be scheduled onto the node.\nIf the affinity requirements specified by this field cease to be met\nat some point during pod execution (e.g. due to a pod label update), the\nsystem may or may not try to eventually evict the pod from its node.\nWhen there are multiple elements, the lists of nodes corresponding to each\npodAffinityTerm are intersected, i.e. all terms must be satisfied.\n+optional\n+listType=atomic',
      ),
    ),
  }),
)

export type V1PodAffinity = v.InferOutput<typeof V1PodAffinitySchema>

export const V1PodAntiAffinitySchema = v.partial(
  v.object({
    preferredDuringSchedulingIgnoredDuringExecution: v.pipe(
      v.array(V1WeightedPodAffinityTermSchema),
      v.description(
        'The scheduler will prefer to schedule pods to nodes that satisfy\nthe anti-affinity expressions specified by this field, but it may choose\na node that violates one or more of the expressions. The node that is\nmost preferred is the one with the greatest sum of weights, i.e.\nfor each node that meets all of the scheduling requirements (resource\nrequest, requiredDuringScheduling anti-affinity expressions, etc.),\ncompute a sum by iterating through the elements of this field and subtracting\n"weight" from the sum if the node has pods which matches the corresponding podAffinityTerm; the\nnode(s) with the highest sum are the most preferred.\n+optional\n+listType=atomic',
      ),
    ),
    requiredDuringSchedulingIgnoredDuringExecution: v.pipe(
      v.array(V1PodAffinityTermSchema),
      v.description(
        'If the anti-affinity requirements specified by this field are not met at\nscheduling time, the pod will not be scheduled onto the node.\nIf the anti-affinity requirements specified by this field cease to be met\nat some point during pod execution (e.g. due to a pod label update), the\nsystem may or may not try to eventually evict the pod from its node.\nWhen there are multiple elements, the lists of nodes corresponding to each\npodAffinityTerm are intersected, i.e. all terms must be satisfied.\n+optional\n+listType=atomic',
      ),
    ),
  }),
)

export type V1PodAntiAffinity = v.InferOutput<typeof V1PodAntiAffinitySchema>

export const V1AffinitySchema = v.partial(
  v.object({
    nodeAffinity: v.pipe(
      V1NodeAffinitySchema,
      v.description('Describes node affinity scheduling rules for the pod.\n+optional'),
    ),
    podAffinity: v.pipe(
      V1PodAffinitySchema,
      v.description(
        'Describes pod affinity scheduling rules (e.g. co-locate this pod in the same node, zone, etc. as some other pod(s)).\n+optional',
      ),
    ),
    podAntiAffinity: v.pipe(
      V1PodAntiAffinitySchema,
      v.description(
        'Describes pod anti-affinity scheduling rules (e.g. avoid putting this pod in the same node, zone, etc. as some other pod(s)).\n+optional',
      ),
    ),
  }),
)

export type V1Affinity = v.InferOutput<typeof V1AffinitySchema>

export const V1PodDNSConfigOptionSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description("Name is this DNS resolver option's name.\nRequired.")),
    value: v.pipe(
      v.string(),
      v.description("Value is this DNS resolver option's value.\n+optional"),
    ),
  }),
)

export type V1PodDNSConfigOption = v.InferOutput<typeof V1PodDNSConfigOptionSchema>

export const V1PodDNSConfigSchema = v.partial(
  v.object({
    nameservers: v.pipe(
      v.array(v.string()),
      v.description(
        'A list of DNS name server IP addresses.\nThis will be appended to the base nameservers generated from DNSPolicy.\nDuplicated nameservers will be removed.\n+optional\n+listType=atomic',
      ),
    ),
    options: v.pipe(
      v.array(V1PodDNSConfigOptionSchema),
      v.description(
        'A list of DNS resolver options.\nThis will be merged with the base options generated from DNSPolicy.\nDuplicated entries will be removed. Resolution options given in Options\nwill override those that appear in the base DNSPolicy.\n+optional\n+listType=atomic',
      ),
    ),
    searches: v.pipe(
      v.array(v.string()),
      v.description(
        'A list of DNS search domains for host-name lookup.\nThis will be appended to the base search paths generated from DNSPolicy.\nDuplicated search paths will be removed.\n+optional\n+listType=atomic',
      ),
    ),
  }),
)

export type V1PodDNSConfig = v.InferOutput<typeof V1PodDNSConfigSchema>

export const V1DNSPolicySchema = v.picklist([
  'ClusterFirstWithHostNet',
  'ClusterFirst',
  'Default',
  'None',
])

export type V1DNSPolicy = v.InferOutput<typeof V1DNSPolicySchema>

export const V1EphemeralContainerSchema = v.partial(
  v.object({
    args: v.pipe(
      v.array(v.string()),
      v.description(
        'Arguments to the entrypoint.\nThe image\'s CMD is used if this is not provided.\nVariable references $(VAR_NAME) are expanded using the container\'s environment. If a variable\ncannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced\nto a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will\nproduce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless\nof whether the variable exists or not. Cannot be updated.\nMore info: https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#running-a-command-in-a-shell\n+optional\n+listType=atomic',
      ),
    ),
    command: v.pipe(
      v.array(v.string()),
      v.description(
        'Entrypoint array. Not executed within a shell.\nThe image\'s ENTRYPOINT is used if this is not provided.\nVariable references $(VAR_NAME) are expanded using the container\'s environment. If a variable\ncannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced\nto a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will\nproduce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless\nof whether the variable exists or not. Cannot be updated.\nMore info: https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#running-a-command-in-a-shell\n+optional\n+listType=atomic',
      ),
    ),
    env: v.pipe(
      v.array(V1EnvVarSchema),
      v.description(
        'List of environment variables to set in the container.\nCannot be updated.\n+optional\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name',
      ),
    ),
    envFrom: v.pipe(
      v.array(V1EnvFromSourceSchema),
      v.description(
        "List of sources to populate environment variables in the container.\nThe keys defined within a source may consist of any printable ASCII characters except '='.\nWhen a key exists in multiple\nsources, the value associated with the last source will take precedence.\nValues defined by an Env with a duplicate key will take precedence.\nCannot be updated.\n+optional\n+listType=atomic",
      ),
    ),
    image: v.pipe(
      v.string(),
      v.description(
        'Container image name.\nMore info: https://kubernetes.io/docs/concepts/containers/images',
      ),
    ),
    imagePullPolicy: v.pipe(
      V1PullPolicySchema,
      v.description(
        'Image pull policy.\nOne of Always, Never, IfNotPresent.\nDefaults to Always if :latest tag is specified, or IfNotPresent otherwise.\nCannot be updated.\nMore info: https://kubernetes.io/docs/concepts/containers/images#updating-images\n+optional',
      ),
    ),
    lifecycle: v.pipe(
      V1LifecycleSchema,
      v.description('Lifecycle is not allowed for ephemeral containers.\n+optional'),
    ),
    livenessProbe: v.pipe(
      V1ProbeSchema,
      v.description('Probes are not allowed for ephemeral containers.\n+optional'),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'Name of the ephemeral container specified as a DNS_LABEL.\nThis name must be unique among all containers, init containers and ephemeral containers.',
      ),
    ),
    ports: v.pipe(
      v.array(V1ContainerPortSchema),
      v.description(
        'Ports are not allowed for ephemeral containers.\n+optional\n+patchMergeKey=containerPort\n+patchStrategy=merge\n+listType=map\n+listMapKey=containerPort\n+listMapKey=protocol',
      ),
    ),
    readinessProbe: v.pipe(
      V1ProbeSchema,
      v.description('Probes are not allowed for ephemeral containers.\n+optional'),
    ),
    resizePolicy: v.pipe(
      v.array(V1ContainerResizePolicySchema),
      v.description(
        'Resources resize policy for the container.\n+featureGate=InPlacePodVerticalScaling\n+optional\n+listType=atomic',
      ),
    ),
    resources: v.pipe(
      V1ResourceRequirementsSchema,
      v.description(
        'Resources are not allowed for ephemeral containers. Ephemeral containers use spare resources\nalready allocated to the pod.\n+optional',
      ),
    ),
    restartPolicy: v.pipe(
      V1ContainerRestartPolicySchema,
      v.description(
        'Restart policy for the container to manage the restart behavior of each\ncontainer within a pod.\nYou cannot set this field on ephemeral containers.\n+optional',
      ),
    ),
    restartPolicyRules: v.pipe(
      v.array(V1ContainerRestartRuleSchema),
      v.description(
        'Represents a list of rules to be checked to determine if the\ncontainer should be restarted on exit. You cannot set this field on\nephemeral containers.\n+featureGate=ContainerRestartRules\n+optional\n+listType=atomic',
      ),
    ),
    securityContext: v.pipe(
      V1SecurityContextSchema,
      v.description(
        'Optional: SecurityContext defines the security options the ephemeral container should be run with.\nIf set, the fields of SecurityContext override the equivalent fields of PodSecurityContext.\n+optional',
      ),
    ),
    startupProbe: v.pipe(
      V1ProbeSchema,
      v.description('Probes are not allowed for ephemeral containers.\n+optional'),
    ),
    stdin: v.pipe(
      v.boolean(),
      v.description(
        'Whether this container should allocate a buffer for stdin in the container runtime. If this\nis not set, reads from stdin in the container will always result in EOF.\nDefault is false.\n+optional',
      ),
    ),
    stdinOnce: v.pipe(
      v.boolean(),
      v.description(
        'Whether the container runtime should close the stdin channel after it has been opened by\na single attach. When stdin is true the stdin stream will remain open across multiple attach\nsessions. If stdinOnce is set to true, stdin is opened on container start, is empty until the\nfirst client attaches to stdin, and then remains open and accepts data until the client disconnects,\nat which time stdin is closed and remains closed until the container is restarted. If this\nflag is false, a container processes that reads from stdin will never receive an EOF.\nDefault is false\n+optional',
      ),
    ),
    targetContainerName: v.pipe(
      v.string(),
      v.description(
        'If set, the name of the container from PodSpec that this ephemeral container targets.\nThe ephemeral container will be run in the namespaces (IPC, PID, etc) of this container.\nIf not set then the ephemeral container uses the namespaces configured in the Pod spec.\n\nThe container runtime must implement support for this feature. If the runtime does not\nsupport namespace targeting then the result of setting this field is undefined.\n+optional',
      ),
    ),
    terminationMessagePath: v.pipe(
      v.string(),
      v.description(
        "Optional: Path at which the file to which the container's termination message\nwill be written is mounted into the container's filesystem.\nMessage written is intended to be brief final status, such as an assertion failure message.\nWill be truncated by the node if greater than 4096 bytes. The total message length across\nall containers will be limited to 12kb.\nDefaults to /dev/termination-log.\nCannot be updated.\n+optional",
      ),
    ),
    terminationMessagePolicy: v.pipe(
      V1TerminationMessagePolicySchema,
      v.description(
        'Indicate how the termination message should be populated. File will use the contents of\nterminationMessagePath to populate the container status message on both success and failure.\nFallbackToLogsOnError will use the last chunk of container log output if the termination\nmessage file is empty and the container exited with an error.\nThe log output is limited to 2048 bytes or 80 lines, whichever is smaller.\nDefaults to File.\nCannot be updated.\n+optional',
      ),
    ),
    tty: v.pipe(
      v.boolean(),
      v.description(
        "Whether this container should allocate a TTY for itself, also requires 'stdin' to be true.\nDefault is false.\n+optional",
      ),
    ),
    volumeDevices: v.pipe(
      v.array(V1VolumeDeviceSchema),
      v.description(
        'volumeDevices is the list of block devices to be used by the container.\n+patchMergeKey=devicePath\n+patchStrategy=merge\n+listType=map\n+listMapKey=devicePath\n+optional',
      ),
    ),
    volumeMounts: v.pipe(
      v.array(V1VolumeMountSchema),
      v.description(
        "Pod volumes to mount into the container's filesystem. Subpath mounts are not allowed for ephemeral containers.\nCannot be updated.\n+optional\n+patchMergeKey=mountPath\n+patchStrategy=merge\n+listType=map\n+listMapKey=mountPath",
      ),
    ),
    workingDir: v.pipe(
      v.string(),
      v.description(
        "Container's working directory.\nIf not specified, the container runtime's default will be used, which\nmight be configured in the container image.\nCannot be updated.\n+optional",
      ),
    ),
  }),
)

export type V1EphemeralContainer = v.InferOutput<typeof V1EphemeralContainerSchema>

export const V1HostAliasSchema = v.partial(
  v.object({
    hostnames: v.pipe(
      v.array(v.string()),
      v.description('Hostnames for the above IP address.\n+listType=atomic'),
    ),
    ip: v.pipe(v.string(), v.description('IP address of the host file entry.\n+required')),
  }),
)

export type V1HostAlias = v.InferOutput<typeof V1HostAliasSchema>

export const V1OSNameSchema = v.picklist(['linux', 'windows'])

export type V1OSName = v.InferOutput<typeof V1OSNameSchema>

export const V1PodOSSchema = v.partial(
  v.object({
    name: v.pipe(
      V1OSNameSchema,
      v.description(
        'Name is the name of the operating system. The currently supported values are linux and windows.\nAdditional value may be defined in future and can be one of:\nhttps://github.com/opencontainers/runtime-spec/blob/master/config.md#platform-specific-configuration\nClients should expect to handle additional values and treat unrecognized values in this field as os: null',
      ),
    ),
  }),
)

export type V1PodOS = v.InferOutput<typeof V1PodOSSchema>

export const V1PreemptionPolicySchema = v.picklist(['PreemptLowerPriority', 'Never'])

export type V1PreemptionPolicy = v.InferOutput<typeof V1PreemptionPolicySchema>

export const V1PodConditionTypeSchema = v.picklist([
  'ContainersReady',
  'Initialized',
  'Ready',
  'PodScheduled',
  'DisruptionTarget',
  'PodReadyToStartContainers',
  'PodResizePending',
  'PodResizeInProgress',
  'AllContainersRestarting',
])

export type V1PodConditionType = v.InferOutput<typeof V1PodConditionTypeSchema>

export const V1PodReadinessGateSchema = v.partial(
  v.object({
    conditionType: v.pipe(
      V1PodConditionTypeSchema,
      v.description(
        "ConditionType refers to a condition in the pod's condition list with matching type.",
      ),
    ),
  }),
)

export type V1PodReadinessGate = v.InferOutput<typeof V1PodReadinessGateSchema>

export const V1PodResourceClaimSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description(
        'Name uniquely identifies this resource claim inside the pod.\nThis must be a DNS_LABEL.',
      ),
    ),
    resourceClaimName: v.pipe(
      v.string(),
      v.description(
        'ResourceClaimName is the name of a ResourceClaim object in the same\nnamespace as this pod.\n\nExactly one of ResourceClaimName and ResourceClaimTemplateName must\nbe set.',
      ),
    ),
    resourceClaimTemplateName: v.pipe(
      v.string(),
      v.description(
        'ResourceClaimTemplateName is the name of a ResourceClaimTemplate\nobject in the same namespace as this pod.\n\nThe template will be used to create a new ResourceClaim, which will\nbe bound to this pod. When this pod is deleted, the ResourceClaim\nwill also be deleted. The pod name and resource name, along with a\ngenerated component, will be used to form a unique name for the\nResourceClaim, which will be recorded in pod.status.resourceClaimStatuses.\n\nThis field is immutable and no changes will be made to the\ncorresponding ResourceClaim by the control plane after creating the\nResourceClaim.\n\nExactly one of ResourceClaimName and ResourceClaimTemplateName must\nbe set.',
      ),
    ),
  }),
)

export type V1PodResourceClaim = v.InferOutput<typeof V1PodResourceClaimSchema>

export const V1RestartPolicySchema = v.picklist(['Always', 'OnFailure', 'Never'])

export type V1RestartPolicy = v.InferOutput<typeof V1RestartPolicySchema>

export const V1PodSchedulingGateSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description(
        'Name of the scheduling gate.\nEach scheduling gate must have a unique name field.',
      ),
    ),
  }),
)

export type V1PodSchedulingGate = v.InferOutput<typeof V1PodSchedulingGateSchema>

export const V1PodFSGroupChangePolicySchema = v.picklist(['OnRootMismatch', 'Always'])

export type V1PodFSGroupChangePolicy = v.InferOutput<typeof V1PodFSGroupChangePolicySchema>

export const V1PodSELinuxChangePolicySchema = v.picklist(['Recursive', 'MountOption'])

export type V1PodSELinuxChangePolicy = v.InferOutput<typeof V1PodSELinuxChangePolicySchema>

export const V1SupplementalGroupsPolicySchema = v.picklist(['Merge', 'Strict'])

export type V1SupplementalGroupsPolicy = v.InferOutput<typeof V1SupplementalGroupsPolicySchema>

export const V1SysctlSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('Name of a property to set')),
    value: v.pipe(v.string(), v.description('Value of a property to set')),
  }),
)

export type V1Sysctl = v.InferOutput<typeof V1SysctlSchema>

export const V1PodSecurityContextSchema = v.partial(
  v.object({
    appArmorProfile: v.pipe(
      V1AppArmorProfileSchema,
      v.description(
        'appArmorProfile is the AppArmor options to use by the containers in this pod.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
      ),
    ),
    fsGroup: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "A special supplemental group that applies to all containers in a pod.\nSome volume types allow the Kubelet to change the ownership of that volume\nto be owned by the pod:\n\n1. The owning GID will be the FSGroup\n2. The setgid bit is set (new files created in the volume will be owned by FSGroup)\n3. The permission bits are OR'd with rw-rw----\n\nIf unset, the Kubelet will not modify the ownership and permissions of any volume.\nNote that this field cannot be set when spec.os.name is windows.\n+optional",
      ),
    ),
    fsGroupChangePolicy: v.pipe(
      V1PodFSGroupChangePolicySchema,
      v.description(
        'fsGroupChangePolicy defines behavior of changing ownership and permission of the volume\nbefore being exposed inside Pod. This field will only apply to\nvolume types which support fsGroup based ownership(and permissions).\nIt will have no effect on ephemeral volume types such as: secret, configmaps\nand emptydir.\nValid values are "OnRootMismatch" and "Always". If not specified, "Always" is used.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
      ),
    ),
    runAsGroup: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The GID to run the entrypoint of the container process.\nUses runtime default if unset.\nMay also be set in SecurityContext.  If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence\nfor that container.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
      ),
    ),
    runAsNonRoot: v.pipe(
      v.boolean(),
      v.description(
        'Indicates that the container must run as a non-root user.\nIf true, the Kubelet will validate the image at runtime to ensure that it\ndoes not run as UID 0 (root) and fail to start the container if it does.\nIf unset or false, no such validation will be performed.\nMay also be set in SecurityContext.  If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence.\n+optional',
      ),
    ),
    runAsUser: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The UID to run the entrypoint of the container process.\nDefaults to user specified in image metadata if unspecified.\nMay also be set in SecurityContext.  If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence\nfor that container.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
      ),
    ),
    seLinuxChangePolicy: v.pipe(
      V1PodSELinuxChangePolicySchema,
      v.description(
        'seLinuxChangePolicy defines how the container\'s SELinux label is applied to all volumes used by the Pod.\nIt has no effect on nodes that do not support SELinux or to volumes does not support SELinux.\nValid values are "MountOption" and "Recursive".\n\n"Recursive" means relabeling of all files on all Pod volumes by the container runtime.\nThis may be slow for large volumes, but allows mixing privileged and unprivileged Pods sharing the same volume on the same node.\n\n"MountOption" mounts all eligible Pod volumes with `-o context` mount option.\nThis requires all Pods that share the same volume to use the same SELinux label.\nIt is not possible to share the same volume among privileged and unprivileged Pods.\nEligible volumes are in-tree FibreChannel and iSCSI volumes, and all CSI volumes\nwhose CSI driver announces SELinux support by setting spec.seLinuxMount: true in their\nCSIDriver instance. Other volumes are always re-labelled recursively.\n"MountOption" value is allowed only when SELinuxMount feature gate is enabled.\n\nIf not specified and SELinuxMount feature gate is enabled, "MountOption" is used.\nIf not specified and SELinuxMount feature gate is disabled, "MountOption" is used for ReadWriteOncePod volumes\nand "Recursive" for all other volumes.\n\nThis field affects only Pods that have SELinux label set, either in PodSecurityContext or in SecurityContext of all containers.\n\nAll Pods that use the same volume should use the same seLinuxChangePolicy, otherwise some pods can get stuck in ContainerCreating state.\nNote that this field cannot be set when spec.os.name is windows.\n+featureGate=SELinuxChangePolicy\n+optional',
      ),
    ),
    seLinuxOptions: v.pipe(
      V1SELinuxOptionsSchema,
      v.description(
        'The SELinux context to be applied to all containers.\nIf unspecified, the container runtime will allocate a random SELinux context for each\ncontainer.  May also be set in SecurityContext.  If set in\nboth SecurityContext and PodSecurityContext, the value specified in SecurityContext\ntakes precedence for that container.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
      ),
    ),
    seccompProfile: v.pipe(
      V1SeccompProfileSchema,
      v.description(
        'The seccomp options to use by the containers in this pod.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
      ),
    ),
    supplementalGroups: v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description(
        "A list of groups applied to the first process run in each container, in\naddition to the container's primary GID and fsGroup (if specified).  If\nthe SupplementalGroupsPolicy feature is enabled, the\nsupplementalGroupsPolicy field determines whether these are in addition\nto or instead of any group memberships defined in the container image.\nIf unspecified, no additional groups are added, though group memberships\ndefined in the container image may still be used, depending on the\nsupplementalGroupsPolicy field.\nNote that this field cannot be set when spec.os.name is windows.\n+optional\n+listType=atomic",
      ),
    ),
    supplementalGroupsPolicy: v.pipe(
      V1SupplementalGroupsPolicySchema,
      v.description(
        'Defines how supplemental groups of the first container processes are calculated.\nValid values are "Merge" and "Strict". If not specified, "Merge" is used.\n(Alpha) Using the field requires the SupplementalGroupsPolicy feature gate to be enabled\nand the container runtime must implement support for this feature.\nNote that this field cannot be set when spec.os.name is windows.\nTODO: update the default value to "Merge" when spec.os.name is not windows in v1.34\n+featureGate=SupplementalGroupsPolicy\n+optional',
      ),
    ),
    sysctls: v.pipe(
      v.array(V1SysctlSchema),
      v.description(
        'Sysctls hold a list of namespaced sysctls used for the pod. Pods with unsupported\nsysctls (by the container runtime) might fail to launch.\nNote that this field cannot be set when spec.os.name is windows.\n+optional\n+listType=atomic',
      ),
    ),
    windowsOptions: v.pipe(
      V1WindowsSecurityContextOptionsSchema,
      v.description(
        "The Windows specific settings applied to all containers.\nIf unspecified, the options within a container's SecurityContext will be used.\nIf set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence.\nNote that this field cannot be set when spec.os.name is linux.\n+optional",
      ),
    ),
  }),
)

export type V1PodSecurityContext = v.InferOutput<typeof V1PodSecurityContextSchema>

export const V1TaintEffectSchema = v.picklist(['NoSchedule', 'PreferNoSchedule', 'NoExecute'])

export type V1TaintEffect = v.InferOutput<typeof V1TaintEffectSchema>

export const V1TolerationOperatorSchema = v.picklist(['Exists', 'Equal', 'Lt', 'Gt'])

export type V1TolerationOperator = v.InferOutput<typeof V1TolerationOperatorSchema>

export const V1TolerationSchema = v.partial(
  v.object({
    effect: v.pipe(
      V1TaintEffectSchema,
      v.description(
        'Effect indicates the taint effect to match. Empty means match all taint effects.\nWhen specified, allowed values are NoSchedule, PreferNoSchedule and NoExecute.\n+optional',
      ),
    ),
    key: v.pipe(
      v.string(),
      v.description(
        'Key is the taint key that the toleration applies to. Empty means match all taint keys.\nIf the key is empty, operator must be Exists; this combination means to match all values and all keys.\n+optional',
      ),
    ),
    operator: v.pipe(
      V1TolerationOperatorSchema,
      v.description(
        "Operator represents a key's relationship to the value.\nValid operators are Exists, Equal, Lt, and Gt. Defaults to Equal.\nExists is equivalent to wildcard for value, so that a pod can\ntolerate all taints of a particular category.\nLt and Gt perform numeric comparisons (requires feature gate TaintTolerationComparisonOperators).\n+optional",
      ),
    ),
    tolerationSeconds: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'TolerationSeconds represents the period of time the toleration (which must be\nof effect NoExecute, otherwise this field is ignored) tolerates the taint. By default,\nit is not set, which means tolerate the taint forever (do not evict). Zero and\nnegative values will be treated as 0 (evict immediately) by the system.\n+optional',
      ),
    ),
    value: v.pipe(
      v.string(),
      v.description(
        'Value is the taint value the toleration matches to.\nIf the operator is Exists, the value should be empty, otherwise just a regular string.\n+optional',
      ),
    ),
  }),
)

export type V1Toleration = v.InferOutput<typeof V1TolerationSchema>

export const V1NodeInclusionPolicySchema = v.picklist(['Ignore', 'Honor'])

export type V1NodeInclusionPolicy = v.InferOutput<typeof V1NodeInclusionPolicySchema>

export const V1UnsatisfiableConstraintActionSchema = v.picklist(['DoNotSchedule', 'ScheduleAnyway'])

export type V1UnsatisfiableConstraintAction = v.InferOutput<
  typeof V1UnsatisfiableConstraintActionSchema
>

export const V1TopologySpreadConstraintSchema = v.partial(
  v.object({
    labelSelector: v.pipe(
      V1LabelSelectorSchema,
      v.description(
        'LabelSelector is used to find matching pods.\nPods that match this label selector are counted to determine the number of pods\nin their corresponding topology domain.\n+optional',
      ),
    ),
    matchLabelKeys: v.pipe(
      v.array(v.string()),
      v.description(
        "MatchLabelKeys is a set of pod label keys to select the pods over which\nspreading will be calculated. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are ANDed with labelSelector\nto select the group of existing pods over which spreading will be calculated\nfor the incoming pod. The same key is forbidden to exist in both MatchLabelKeys and LabelSelector.\nMatchLabelKeys cannot be set when LabelSelector isn't set.\nKeys that don't exist in the incoming pod labels will\nbe ignored. A null or empty list means only match against labelSelector.\n\nThis is a beta field and requires the MatchLabelKeysInPodTopologySpread feature gate to be enabled (enabled by default).\n+listType=atomic\n+optional",
      ),
    ),
    maxSkew: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "MaxSkew describes the degree to which pods may be unevenly distributed.\nWhen `whenUnsatisfiable=DoNotSchedule`, it is the maximum permitted difference\nbetween the number of matching pods in the target topology and the global minimum.\nThe global minimum is the minimum number of matching pods in an eligible domain\nor zero if the number of eligible domains is less than MinDomains.\nFor example, in a 3-zone cluster, MaxSkew is set to 1, and pods with the same\nlabelSelector spread as 2/2/1:\nIn this case, the global minimum is 1.\n+-------+-------+-------+\n| zone1 | zone2 | zone3 |\n+-------+-------+-------+\n|  P P  |  P P  |   P   |\n+-------+-------+-------+\n- if MaxSkew is 1, incoming pod can only be scheduled to zone3 to become 2/2/2;\nscheduling it onto zone1(zone2) would make the ActualSkew(3-1) on zone1(zone2)\nviolate MaxSkew(1).\n- if MaxSkew is 2, incoming pod can be scheduled onto any zone.\nWhen `whenUnsatisfiable=ScheduleAnyway`, it is used to give higher precedence\nto topologies that satisfy it.\nIt's a required field. Default value is 1 and 0 is not allowed.",
      ),
    ),
    minDomains: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'MinDomains indicates a minimum number of eligible domains.\nWhen the number of eligible domains with matching topology keys is less than minDomains,\nPod Topology Spread treats "global minimum" as 0, and then the calculation of Skew is performed.\nAnd when the number of eligible domains with matching topology keys equals or greater than minDomains,\nthis value has no effect on scheduling.\nAs a result, when the number of eligible domains is less than minDomains,\nscheduler won\'t schedule more than maxSkew Pods to those domains.\nIf value is nil, the constraint behaves as if MinDomains is equal to 1.\nValid values are integers greater than 0.\nWhen value is not nil, WhenUnsatisfiable must be DoNotSchedule.\n\nFor example, in a 3-zone cluster, MaxSkew is set to 2, MinDomains is set to 5 and pods with the same\nlabelSelector spread as 2/2/2:\n+-------+-------+-------+\n| zone1 | zone2 | zone3 |\n+-------+-------+-------+\n|  P P  |  P P  |  P P  |\n+-------+-------+-------+\nThe number of domains is less than 5(MinDomains), so "global minimum" is treated as 0.\nIn this situation, new pod with the same labelSelector cannot be scheduled,\nbecause computed skew will be 3(3 - 0) if new Pod is scheduled to any of the three zones,\nit will violate MaxSkew.\n+optional',
      ),
    ),
    nodeAffinityPolicy: v.pipe(
      V1NodeInclusionPolicySchema,
      v.description(
        "NodeAffinityPolicy indicates how we will treat Pod's nodeAffinity/nodeSelector\nwhen calculating pod topology spread skew. Options are:\n- Honor: only nodes matching nodeAffinity/nodeSelector are included in the calculations.\n- Ignore: nodeAffinity/nodeSelector are ignored. All nodes are included in the calculations.\n\nIf this value is nil, the behavior is equivalent to the Honor policy.\n+optional",
      ),
    ),
    nodeTaintsPolicy: v.pipe(
      V1NodeInclusionPolicySchema,
      v.description(
        'NodeTaintsPolicy indicates how we will treat node taints when calculating\npod topology spread skew. Options are:\n- Honor: nodes without taints, along with tainted nodes for which the incoming pod\nhas a toleration, are included.\n- Ignore: node taints are ignored. All nodes are included.\n\nIf this value is nil, the behavior is equivalent to the Ignore policy.\n+optional',
      ),
    ),
    topologyKey: v.pipe(
      v.string(),
      v.description(
        'TopologyKey is the key of node labels. Nodes that have a label with this key\nand identical values are considered to be in the same topology.\nWe consider each <key, value> as a "bucket", and try to put balanced number\nof pods into each bucket.\nWe define a domain as a particular instance of a topology.\nAlso, we define an eligible domain as a domain whose nodes meet the requirements of\nnodeAffinityPolicy and nodeTaintsPolicy.\ne.g. If TopologyKey is "kubernetes.io/hostname", each Node is a domain of that topology.\nAnd, if TopologyKey is "topology.kubernetes.io/zone", each zone is a domain of that topology.\nIt\'s a required field.',
      ),
    ),
    whenUnsatisfiable: v.pipe(
      V1UnsatisfiableConstraintActionSchema,
      v.description(
        'WhenUnsatisfiable indicates how to deal with a pod if it doesn\'t satisfy\nthe spread constraint.\n- DoNotSchedule (default) tells the scheduler not to schedule it.\n- ScheduleAnyway tells the scheduler to schedule the pod in any location,\n  but giving higher precedence to topologies that would help reduce the\n  skew.\nA constraint is considered "Unsatisfiable" for an incoming pod\nif and only if every possible node assignment for that pod would violate\n"MaxSkew" on some topology.\nFor example, in a 3-zone cluster, MaxSkew is set to 1, and pods with the same\nlabelSelector spread as 3/1/1:\n+-------+-------+-------+\n| zone1 | zone2 | zone3 |\n+-------+-------+-------+\n| P P P |   P   |   P   |\n+-------+-------+-------+\nIf WhenUnsatisfiable is set to DoNotSchedule, incoming pod can only be scheduled\nto zone2(zone3) to become 3/2/1(3/1/2) as ActualSkew(2-1) on zone2(zone3) satisfies\nMaxSkew(1). In other words, the cluster can still be imbalanced, but scheduler\nwon\'t make it *more* imbalanced.\nIt\'s a required field.',
      ),
    ),
  }),
)

export type V1TopologySpreadConstraint = v.InferOutput<typeof V1TopologySpreadConstraintSchema>

export const V1AWSElasticBlockStoreVolumeSourceSchema = v.partial(
  v.object({
    fsType: v.pipe(
      v.string(),
      v.description(
        'fsType is the filesystem type of the volume that you want to mount.\nTip: Ensure that the filesystem type is supported by the host operating system.\nExamples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore\nTODO: how do we prevent errors in the filesystem from compromising the machine\n+optional',
      ),
    ),
    partition: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'partition is the partition in the volume that you want to mount.\nIf omitted, the default is to mount by volume name.\nExamples: For volume /dev/sda1, you specify the partition as "1".\nSimilarly, the volume partition for /dev/sda is "0" (or you can leave the property empty).\n+optional',
      ),
    ),
    readOnly: v.pipe(
      v.boolean(),
      v.description(
        'readOnly value true will force the readOnly setting in VolumeMounts.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore\n+optional',
      ),
    ),
    volumeID: v.pipe(
      v.string(),
      v.description(
        'volumeID is unique ID of the persistent disk resource in AWS (Amazon EBS volume).\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore',
      ),
    ),
  }),
)

export type V1AWSElasticBlockStoreVolumeSource = v.InferOutput<
  typeof V1AWSElasticBlockStoreVolumeSourceSchema
>

export const V1AzureDataDiskCachingModeSchema = v.picklist(['None', 'ReadOnly', 'ReadWrite'])

export type V1AzureDataDiskCachingMode = v.InferOutput<typeof V1AzureDataDiskCachingModeSchema>

export const V1AzureDataDiskKindSchema = v.picklist(['Shared', 'Dedicated', 'Managed'])

export type V1AzureDataDiskKind = v.InferOutput<typeof V1AzureDataDiskKindSchema>

export const V1AzureDiskVolumeSourceSchema = v.partial(
  v.object({
    cachingMode: v.pipe(
      V1AzureDataDiskCachingModeSchema,
      v.description(
        'cachingMode is the Host Caching mode: None, Read Only, Read Write.\n+optional\n+default=ref(AzureDataDiskCachingReadWrite)',
      ),
    ),
    diskName: v.pipe(
      v.string(),
      v.description('diskName is the Name of the data disk in the blob storage'),
    ),
    diskURI: v.pipe(
      v.string(),
      v.description('diskURI is the URI of data disk in the blob storage'),
    ),
    fsType: v.pipe(
      v.string(),
      v.description(
        'fsType is Filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\n+optional\n+default="ext4"',
      ),
    ),
    kind: v.pipe(
      V1AzureDataDiskKindSchema,
      v.description(
        'kind expected values are Shared: multiple blob disks per storage account  Dedicated: single blob disk per storage account  Managed: azure managed data disk (only in managed availability set). defaults to shared\n+default=ref(AzureSharedBlobDisk)',
      ),
    ),
    readOnly: v.pipe(
      v.boolean(),
      v.description(
        'readOnly Defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\n+optional\n+default=false',
      ),
    ),
  }),
)

export type V1AzureDiskVolumeSource = v.InferOutput<typeof V1AzureDiskVolumeSourceSchema>

export const V1AzureFileVolumeSourceSchema = v.partial(
  v.object({
    readOnly: v.pipe(
      v.boolean(),
      v.description(
        'readOnly defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\n+optional',
      ),
    ),
    secretName: v.pipe(
      v.string(),
      v.description(
        'secretName is the  name of secret that contains Azure Storage Account Name and Key',
      ),
    ),
    shareName: v.pipe(v.string(), v.description('shareName is the azure share Name')),
  }),
)

export type V1AzureFileVolumeSource = v.InferOutput<typeof V1AzureFileVolumeSourceSchema>

export const V1CephFSVolumeSourceSchema = v.partial(
  v.object({
    monitors: v.pipe(
      v.array(v.string()),
      v.description(
        'monitors is Required: Monitors is a collection of Ceph monitors\nMore info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it\n+listType=atomic',
      ),
    ),
    path: v.pipe(
      v.string(),
      v.description(
        'path is Optional: Used as the mounted root, rather than the full Ceph tree, default is /\n+optional',
      ),
    ),
    readOnly: v.pipe(
      v.boolean(),
      v.description(
        'readOnly is Optional: Defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\nMore info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it\n+optional',
      ),
    ),
    secretFile: v.pipe(
      v.string(),
      v.description(
        'secretFile is Optional: SecretFile is the path to key ring for User, default is /etc/ceph/user.secret\nMore info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it\n+optional',
      ),
    ),
    secretRef: v.pipe(
      K8sIoApiCoreV1LocalObjectReferenceSchema,
      v.description(
        'secretRef is Optional: SecretRef is reference to the authentication secret for User, default is empty.\nMore info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it\n+optional',
      ),
    ),
    user: v.pipe(
      v.string(),
      v.description(
        'user is optional: User is the rados user name, default is admin\nMore info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it\n+optional',
      ),
    ),
  }),
)

export type V1CephFSVolumeSource = v.InferOutput<typeof V1CephFSVolumeSourceSchema>

export const V1CinderVolumeSourceSchema = v.partial(
  v.object({
    fsType: v.pipe(
      v.string(),
      v.description(
        'fsType is the filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nExamples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\nMore info: https://examples.k8s.io/mysql-cinder-pd/README.md\n+optional',
      ),
    ),
    readOnly: v.pipe(
      v.boolean(),
      v.description(
        'readOnly defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\nMore info: https://examples.k8s.io/mysql-cinder-pd/README.md\n+optional',
      ),
    ),
    secretRef: v.pipe(
      K8sIoApiCoreV1LocalObjectReferenceSchema,
      v.description(
        'secretRef is optional: points to a secret object containing parameters used to connect\nto OpenStack.\n+optional',
      ),
    ),
    volumeID: v.pipe(
      v.string(),
      v.description(
        'volumeID used to identify the volume in cinder.\nMore info: https://examples.k8s.io/mysql-cinder-pd/README.md',
      ),
    ),
  }),
)

export type V1CinderVolumeSource = v.InferOutput<typeof V1CinderVolumeSourceSchema>

export const V1KeyToPathSchema = v.partial(
  v.object({
    key: v.pipe(v.string(), v.description('key is the key to project.')),
    mode: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'mode is Optional: mode bits used to set permissions on this file.\nMust be an octal value between 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values for mode bits.\nIf not specified, the volume defaultMode will be used.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set.\n+optional',
      ),
    ),
    path: v.pipe(
      v.string(),
      v.description(
        "path is the relative path of the file to map the key to.\nMay not be an absolute path.\nMay not contain the path element '..'.\nMay not start with the string '..'.",
      ),
    ),
  }),
)

export type V1KeyToPath = v.InferOutput<typeof V1KeyToPathSchema>

export const V1ConfigMapVolumeSourceSchema = v.partial(
  v.object({
    defaultMode: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'defaultMode is optional: mode bits used to set permissions on created files by default.\nMust be an octal value between 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values for mode bits.\nDefaults to 0644.\nDirectories within the path are not affected by this setting.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set.\n+optional',
      ),
    ),
    items: v.pipe(
      v.array(V1KeyToPathSchema),
      v.description(
        "items if unspecified, each key-value pair in the Data field of the referenced\nConfigMap will be projected into the volume as a file whose name is the\nkey and content is the value. If specified, the listed keys will be\nprojected into the specified paths, and unlisted keys will not be\npresent. If a key is specified which is not present in the ConfigMap,\nthe volume setup will error unless it is marked optional. Paths must be\nrelative and may not contain the '..' path or start with '..'.\n+optional\n+listType=atomic",
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
      ),
    ),
    optional: v.pipe(
      v.boolean(),
      v.description(
        'optional specify whether the ConfigMap or its keys must be defined\n+optional',
      ),
    ),
  }),
)

export type V1ConfigMapVolumeSource = v.InferOutput<typeof V1ConfigMapVolumeSourceSchema>

export const V1CSIVolumeSourceSchema = v.partial(
  v.object({
    driver: v.pipe(
      v.string(),
      v.description(
        'driver is the name of the CSI driver that handles this volume.\nConsult with your admin for the correct name as registered in the cluster.',
      ),
    ),
    fsType: v.pipe(
      v.string(),
      v.description(
        'fsType to mount. Ex. "ext4", "xfs", "ntfs".\nIf not provided, the empty value is passed to the associated CSI driver\nwhich will determine the default filesystem to apply.\n+optional',
      ),
    ),
    nodePublishSecretRef: v.pipe(
      K8sIoApiCoreV1LocalObjectReferenceSchema,
      v.description(
        'nodePublishSecretRef is a reference to the secret object containing\nsensitive information to pass to the CSI driver to complete the CSI\nNodePublishVolume and NodeUnpublishVolume calls.\nThis field is optional, and  may be empty if no secret is required. If the\nsecret object contains more than one secret, all secret references are passed.\n+optional',
      ),
    ),
    readOnly: v.pipe(
      v.boolean(),
      v.description(
        'readOnly specifies a read-only configuration for the volume.\nDefaults to false (read/write).\n+optional',
      ),
    ),
    volumeAttributes: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        "volumeAttributes stores driver-specific properties that are passed to the CSI\ndriver. Consult your driver's documentation for supported values.\n+optional",
      ),
    ),
  }),
)

export type V1CSIVolumeSource = v.InferOutput<typeof V1CSIVolumeSourceSchema>

export const V1DownwardAPIVolumeFileSchema = v.partial(
  v.object({
    fieldRef: v.pipe(
      V1ObjectFieldSelectorSchema,
      v.description(
        'Required: Selects a field of the pod: only annotations, labels, name, namespace and uid are supported.\n+optional',
      ),
    ),
    mode: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Optional: mode bits used to set permissions on this file, must be an octal value\nbetween 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values for mode bits.\nIf not specified, the volume defaultMode will be used.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set.\n+optional',
      ),
    ),
    path: v.pipe(
      v.string(),
      v.description(
        "Required: Path is  the relative path name of the file to be created. Must not be absolute or contain the '..' path. Must be utf-8 encoded. The first item of the relative path must not start with '..'",
      ),
    ),
    resourceFieldRef: v.pipe(
      V1ResourceFieldSelectorSchema,
      v.description(
        'Selects a resource of the container: only resources limits and requests\n(limits.cpu, limits.memory, requests.cpu and requests.memory) are currently supported.\n+optional',
      ),
    ),
  }),
)

export type V1DownwardAPIVolumeFile = v.InferOutput<typeof V1DownwardAPIVolumeFileSchema>

export const V1DownwardAPIVolumeSourceSchema = v.partial(
  v.object({
    defaultMode: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Optional: mode bits to use on created files by default. Must be a\nOptional: mode bits used to set permissions on created files by default.\nMust be an octal value between 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values for mode bits.\nDefaults to 0644.\nDirectories within the path are not affected by this setting.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set.\n+optional',
      ),
    ),
    items: v.pipe(
      v.array(V1DownwardAPIVolumeFileSchema),
      v.description('Items is a list of downward API volume file\n+optional\n+listType=atomic'),
    ),
  }),
)

export type V1DownwardAPIVolumeSource = v.InferOutput<typeof V1DownwardAPIVolumeSourceSchema>

export const V1StorageMediumSchema = v.picklist(['', 'Memory', 'HugePages', 'HugePages-'])

export type V1StorageMedium = v.InferOutput<typeof V1StorageMediumSchema>

export const V1EmptyDirVolumeSourceSchema = v.partial(
  v.object({
    medium: v.pipe(
      V1StorageMediumSchema,
      v.description(
        'medium represents what type of storage medium should back this directory.\nThe default is "" which means to use the node\'s default medium.\nMust be an empty string (default) or Memory.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#emptydir\n+optional',
      ),
    ),
    sizeLimit: v.pipe(
      ResourceQuantitySchema,
      v.description(
        'sizeLimit is the total amount of local storage required for this EmptyDir volume.\nThe size limit is also applicable for memory medium.\nThe maximum usage on memory medium EmptyDir would be the minimum value between\nthe SizeLimit specified here and the sum of memory limits of all containers in a pod.\nThe default is nil which means that the limit is undefined.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#emptydir\n+optional',
      ),
    ),
  }),
)

export type V1EmptyDirVolumeSource = v.InferOutput<typeof V1EmptyDirVolumeSourceSchema>

export const V1TypedLocalObjectReferenceSchema = v.partial(
  v.object({
    apiGroup: v.pipe(
      v.string(),
      v.description(
        'APIGroup is the group for the resource being referenced.\nIf APIGroup is not specified, the specified Kind must be in the core API group.\nFor any other third-party types, APIGroup is required.\n+optional',
      ),
    ),
    kind: v.pipe(v.string(), v.description('Kind is the type of resource being referenced')),
    name: v.pipe(v.string(), v.description('Name is the name of resource being referenced')),
  }),
)

export type V1TypedLocalObjectReference = v.InferOutput<typeof V1TypedLocalObjectReferenceSchema>

export const V1TypedObjectReferenceSchema = v.partial(
  v.object({
    apiGroup: v.pipe(
      v.string(),
      v.description(
        'APIGroup is the group for the resource being referenced.\nIf APIGroup is not specified, the specified Kind must be in the core API group.\nFor any other third-party types, APIGroup is required.\n+optional',
      ),
    ),
    kind: v.pipe(v.string(), v.description('Kind is the type of resource being referenced')),
    name: v.pipe(v.string(), v.description('Name is the name of resource being referenced')),
    namespace: v.pipe(
      v.string(),
      v.description(
        "Namespace is the namespace of resource being referenced\nNote that when a namespace is specified, a gateway.networking.k8s.io/ReferenceGrant object is required in the referent namespace to allow that namespace's owner to accept the reference. See the ReferenceGrant documentation for details.\n(Alpha) This field requires the CrossNamespaceVolumeDataSource feature gate to be enabled.\n+featureGate=CrossNamespaceVolumeDataSource\n+optional",
      ),
    ),
  }),
)

export type V1TypedObjectReference = v.InferOutput<typeof V1TypedObjectReferenceSchema>

export const V1VolumeResourceRequirementsSchema = v.partial(
  v.object({
    limits: v.pipe(
      V1ResourceListSchema,
      v.description(
        'Limits describes the maximum amount of compute resources allowed.\nMore info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/\n+optional',
      ),
    ),
    requests: v.pipe(
      V1ResourceListSchema,
      v.description(
        'Requests describes the minimum amount of compute resources required.\nIf Requests is omitted for a container, it defaults to Limits if that is explicitly specified,\notherwise to an implementation-defined value. Requests cannot exceed Limits.\nMore info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/\n+optional',
      ),
    ),
  }),
)

export type V1VolumeResourceRequirements = v.InferOutput<typeof V1VolumeResourceRequirementsSchema>

export const V1PersistentVolumeClaimSpecSchema = v.partial(
  v.object({
    accessModes: v.pipe(
      v.array(V1PersistentVolumeAccessModeSchema),
      v.description(
        'accessModes contains the desired access modes the volume should have.\nMore info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#access-modes-1\n+optional\n+listType=atomic',
      ),
    ),
    dataSource: v.pipe(
      V1TypedLocalObjectReferenceSchema,
      v.description(
        'dataSource field can be used to specify either:\n* An existing VolumeSnapshot object (snapshot.storage.k8s.io/VolumeSnapshot)\n* An existing PVC (PersistentVolumeClaim)\nIf the provisioner or an external controller can support the specified data source,\nit will create a new volume based on the contents of the specified data source.\nWhen the AnyVolumeDataSource feature gate is enabled, dataSource contents will be copied to dataSourceRef,\nand dataSourceRef contents will be copied to dataSource when dataSourceRef.namespace is not specified.\nIf the namespace is specified, then dataSourceRef will not be copied to dataSource.\n+optional',
      ),
    ),
    dataSourceRef: v.pipe(
      V1TypedObjectReferenceSchema,
      v.description(
        "dataSourceRef specifies the object from which to populate the volume with data, if a non-empty\nvolume is desired. This may be any object from a non-empty API group (non\ncore object) or a PersistentVolumeClaim object.\nWhen this field is specified, volume binding will only succeed if the type of\nthe specified object matches some installed volume populator or dynamic\nprovisioner.\nThis field will replace the functionality of the dataSource field and as such\nif both fields are non-empty, they must have the same value. For backwards\ncompatibility, when namespace isn't specified in dataSourceRef,\nboth fields (dataSource and dataSourceRef) will be set to the same\nvalue automatically if one of them is empty and the other is non-empty.\nWhen namespace is specified in dataSourceRef,\ndataSource isn't set to the same value and must be empty.\nThere are three important differences between dataSource and dataSourceRef:\n* While dataSource only allows two specific types of objects, dataSourceRef\n  allows any non-core object, as well as PersistentVolumeClaim objects.\n* While dataSource ignores disallowed values (dropping them), dataSourceRef\n  preserves all values, and generates an error if a disallowed value is\n  specified.\n* While dataSource only allows local objects, dataSourceRef allows objects\n  in any namespaces.\n(Beta) Using this field requires the AnyVolumeDataSource feature gate to be enabled.\n(Alpha) Using the namespace field of dataSourceRef requires the CrossNamespaceVolumeDataSource feature gate to be enabled.\n+optional",
      ),
    ),
    resources: v.pipe(
      V1VolumeResourceRequirementsSchema,
      v.description(
        'resources represents the minimum resources the volume should have.\nUsers are allowed to specify resource requirements\nthat are lower than previous value but must still be higher than capacity recorded in the\nstatus field of the claim.\nMore info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#resources\n+optional',
      ),
    ),
    selector: v.pipe(
      V1LabelSelectorSchema,
      v.description('selector is a label query over volumes to consider for binding.\n+optional'),
    ),
    storageClassName: v.pipe(
      v.string(),
      v.description(
        'storageClassName is the name of the StorageClass required by the claim.\nMore info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#class-1\n+optional',
      ),
    ),
    volumeAttributesClassName: v.pipe(
      v.string(),
      v.description(
        'volumeAttributesClassName may be used to set the VolumeAttributesClass used by this claim.\nIf specified, the CSI driver will create or update the volume with the attributes defined\nin the corresponding VolumeAttributesClass. This has a different purpose than storageClassName,\nit can be changed after the claim is created. An empty string or nil value indicates that no\nVolumeAttributesClass will be applied to the claim. If the claim enters an Infeasible error state,\nthis field can be reset to its previous value (including nil) to cancel the modification.\nIf the resource referred to by volumeAttributesClass does not exist, this PersistentVolumeClaim will be\nset to a Pending state, as reflected by the modifyVolumeStatus field, until such as a resource\nexists.\nMore info: https://kubernetes.io/docs/concepts/storage/volume-attributes-classes/\n+featureGate=VolumeAttributesClass\n+optional',
      ),
    ),
    volumeMode: v.pipe(
      V1PersistentVolumeModeSchema,
      v.description(
        'volumeMode defines what type of volume is required by the claim.\nValue of Filesystem is implied when not included in claim spec.\n+optional',
      ),
    ),
    volumeName: v.pipe(
      v.string(),
      v.description(
        'volumeName is the binding reference to the PersistentVolume backing this claim.\n+optional',
      ),
    ),
  }),
)

export type V1PersistentVolumeClaimSpec = v.InferOutput<typeof V1PersistentVolumeClaimSpecSchema>

export const V1PersistentVolumeClaimTemplateSchema = v.partial(
  v.object({
    metadata: v.pipe(
      V1ObjectMetaSchema,
      v.description(
        'May contain labels and annotations that will be copied into the PVC\nwhen creating it. No other fields are allowed and will be rejected during\nvalidation.\n\n+optional',
      ),
    ),
    spec: v.pipe(
      V1PersistentVolumeClaimSpecSchema,
      v.description(
        'The specification for the PersistentVolumeClaim. The entire content is\ncopied unchanged into the PVC that gets created from this\ntemplate. The same fields as in a PersistentVolumeClaim\nare also valid here.',
      ),
    ),
  }),
)

export type V1PersistentVolumeClaimTemplate = v.InferOutput<
  typeof V1PersistentVolumeClaimTemplateSchema
>

export const V1EphemeralVolumeSourceSchema = v.partial(
  v.object({
    volumeClaimTemplate: v.pipe(
      V1PersistentVolumeClaimTemplateSchema,
      v.description(
        'Will be used to create a stand-alone PVC to provision the volume.\nThe pod in which this EphemeralVolumeSource is embedded will be the\nowner of the PVC, i.e. the PVC will be deleted together with the\npod.  The name of the PVC will be `<pod name>-<volume name>` where\n`<volume name>` is the name from the `PodSpec.Volumes` array\nentry. Pod validation will reject the pod if the concatenated name\nis not valid for a PVC (for example, too long).\n\nAn existing PVC with that name that is not owned by the pod\nwill *not* be used for the pod to avoid using an unrelated\nvolume by mistake. Starting the pod is then blocked until\nthe unrelated PVC is removed. If such a pre-created PVC is\nmeant to be used by the pod, the PVC has to updated with an\nowner reference to the pod once the pod exists. Normally\nthis should not be necessary, but it may be useful when\nmanually reconstructing a broken cluster.\n\nThis field is read-only and no changes will be made by Kubernetes\nto the PVC after it has been created.\n\nRequired, must not be nil.',
      ),
    ),
  }),
)

export type V1EphemeralVolumeSource = v.InferOutput<typeof V1EphemeralVolumeSourceSchema>

export const V1FCVolumeSourceSchema = v.partial(
  v.object({
    fsType: v.pipe(
      v.string(),
      v.description(
        'fsType is the filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\nTODO: how do we prevent errors in the filesystem from compromising the machine\n+optional',
      ),
    ),
    lun: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('lun is Optional: FC target lun number\n+optional'),
    ),
    readOnly: v.pipe(
      v.boolean(),
      v.description(
        'readOnly is Optional: Defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\n+optional',
      ),
    ),
    targetWWNs: v.pipe(
      v.array(v.string()),
      v.description(
        'targetWWNs is Optional: FC target worldwide names (WWNs)\n+optional\n+listType=atomic',
      ),
    ),
    wwids: v.pipe(
      v.array(v.string()),
      v.description(
        'wwids Optional: FC volume world wide identifiers (wwids)\nEither wwids or combination of targetWWNs and lun must be set, but not both simultaneously.\n+optional\n+listType=atomic',
      ),
    ),
  }),
)

export type V1FCVolumeSource = v.InferOutput<typeof V1FCVolumeSourceSchema>

export const V1FlexVolumeSourceSchema = v.partial(
  v.object({
    driver: v.pipe(
      v.string(),
      v.description('driver is the name of the driver to use for this volume.'),
    ),
    fsType: v.pipe(
      v.string(),
      v.description(
        'fsType is the filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs". The default filesystem depends on FlexVolume script.\n+optional',
      ),
    ),
    options: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'options is Optional: this field holds extra command options if any.\n+optional',
      ),
    ),
    readOnly: v.pipe(
      v.boolean(),
      v.description(
        'readOnly is Optional: defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\n+optional',
      ),
    ),
    secretRef: v.pipe(
      K8sIoApiCoreV1LocalObjectReferenceSchema,
      v.description(
        'secretRef is Optional: secretRef is reference to the secret object containing\nsensitive information to pass to the plugin scripts. This may be\nempty if no secret object is specified. If the secret object\ncontains more than one secret, all secrets are passed to the plugin\nscripts.\n+optional',
      ),
    ),
  }),
)

export type V1FlexVolumeSource = v.InferOutput<typeof V1FlexVolumeSourceSchema>

export const V1FlockerVolumeSourceSchema = v.partial(
  v.object({
    datasetName: v.pipe(
      v.string(),
      v.description(
        'datasetName is Name of the dataset stored as metadata -> name on the dataset for Flocker\nshould be considered as deprecated\n+optional',
      ),
    ),
    datasetUUID: v.pipe(
      v.string(),
      v.description(
        'datasetUUID is the UUID of the dataset. This is unique identifier of a Flocker dataset\n+optional',
      ),
    ),
  }),
)

export type V1FlockerVolumeSource = v.InferOutput<typeof V1FlockerVolumeSourceSchema>

export const V1GCEPersistentDiskVolumeSourceSchema = v.partial(
  v.object({
    fsType: v.pipe(
      v.string(),
      v.description(
        'fsType is filesystem type of the volume that you want to mount.\nTip: Ensure that the filesystem type is supported by the host operating system.\nExamples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk\nTODO: how do we prevent errors in the filesystem from compromising the machine\n+optional',
      ),
    ),
    partition: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'partition is the partition in the volume that you want to mount.\nIf omitted, the default is to mount by volume name.\nExamples: For volume /dev/sda1, you specify the partition as "1".\nSimilarly, the volume partition for /dev/sda is "0" (or you can leave the property empty).\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk\n+optional',
      ),
    ),
    pdName: v.pipe(
      v.string(),
      v.description(
        'pdName is unique name of the PD resource in GCE. Used to identify the disk in GCE.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk',
      ),
    ),
    readOnly: v.pipe(
      v.boolean(),
      v.description(
        'readOnly here will force the ReadOnly setting in VolumeMounts.\nDefaults to false.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk\n+optional',
      ),
    ),
  }),
)

export type V1GCEPersistentDiskVolumeSource = v.InferOutput<
  typeof V1GCEPersistentDiskVolumeSourceSchema
>

export const V1GitRepoVolumeSourceSchema = v.partial(
  v.object({
    directory: v.pipe(
      v.string(),
      v.description(
        "directory is the target directory name.\nMust not contain or start with '..'.  If '.' is supplied, the volume directory will be the\ngit repository.  Otherwise, if specified, the volume will contain the git repository in\nthe subdirectory with the given name.\n+optional",
      ),
    ),
    repository: v.pipe(v.string(), v.description('repository is the URL')),
    revision: v.pipe(
      v.string(),
      v.description('revision is the commit hash for the specified revision.\n+optional'),
    ),
  }),
)

export type V1GitRepoVolumeSource = v.InferOutput<typeof V1GitRepoVolumeSourceSchema>

export const V1GlusterfsVolumeSourceSchema = v.partial(
  v.object({
    endpoints: v.pipe(
      v.string(),
      v.description('endpoints is the endpoint name that details Glusterfs topology.'),
    ),
    path: v.pipe(
      v.string(),
      v.description(
        'path is the Glusterfs volume path.\nMore info: https://examples.k8s.io/volumes/glusterfs/README.md#create-a-pod',
      ),
    ),
    readOnly: v.pipe(
      v.boolean(),
      v.description(
        'readOnly here will force the Glusterfs volume to be mounted with read-only permissions.\nDefaults to false.\nMore info: https://examples.k8s.io/volumes/glusterfs/README.md#create-a-pod\n+optional',
      ),
    ),
  }),
)

export type V1GlusterfsVolumeSource = v.InferOutput<typeof V1GlusterfsVolumeSourceSchema>

export const V1HostPathTypeSchema = v.picklist([
  '',
  'DirectoryOrCreate',
  'Directory',
  'FileOrCreate',
  'File',
  'Socket',
  'CharDevice',
  'BlockDevice',
])

export type V1HostPathType = v.InferOutput<typeof V1HostPathTypeSchema>

export const V1HostPathVolumeSourceSchema = v.partial(
  v.object({
    path: v.pipe(
      v.string(),
      v.description(
        'path of the directory on the host.\nIf the path is a symlink, it will follow the link to the real path.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#hostpath',
      ),
    ),
    type: v.pipe(
      V1HostPathTypeSchema,
      v.description(
        'type for HostPath Volume\nDefaults to ""\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#hostpath\n+optional',
      ),
    ),
  }),
)

export type V1HostPathVolumeSource = v.InferOutput<typeof V1HostPathVolumeSourceSchema>

export const V1ImageVolumeSourceSchema = v.partial(
  v.object({
    pullPolicy: v.pipe(
      V1PullPolicySchema,
      v.description(
        "Policy for pulling OCI objects. Possible values are:\nAlways: the kubelet always attempts to pull the reference. Container creation will fail If the pull fails.\nNever: the kubelet never pulls the reference and only uses a local image or artifact. Container creation will fail if the reference isn't present.\nIfNotPresent: the kubelet pulls if the reference isn't already present on disk. Container creation will fail if the reference isn't present and the pull fails.\nDefaults to Always if :latest tag is specified, or IfNotPresent otherwise.\n+optional",
      ),
    ),
    reference: v.pipe(
      v.string(),
      v.description(
        'Required: Image or artifact reference to be used.\nBehaves in the same way as pod.spec.containers[*].image.\nPull secrets will be assembled in the same way as for the container image by looking up node credentials, SA image pull secrets, and pod spec image pull secrets.\nMore info: https://kubernetes.io/docs/concepts/containers/images\nThis field is optional to allow higher level config management to default or override\ncontainer images in workload controllers like Deployments and StatefulSets.\n+optional',
      ),
    ),
  }),
)

export type V1ImageVolumeSource = v.InferOutput<typeof V1ImageVolumeSourceSchema>

export const V1ISCSIVolumeSourceSchema = v.partial(
  v.object({
    chapAuthDiscovery: v.pipe(
      v.boolean(),
      v.description(
        'chapAuthDiscovery defines whether support iSCSI Discovery CHAP authentication\n+optional',
      ),
    ),
    chapAuthSession: v.pipe(
      v.boolean(),
      v.description(
        'chapAuthSession defines whether support iSCSI Session CHAP authentication\n+optional',
      ),
    ),
    fsType: v.pipe(
      v.string(),
      v.description(
        'fsType is the filesystem type of the volume that you want to mount.\nTip: Ensure that the filesystem type is supported by the host operating system.\nExamples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#iscsi\nTODO: how do we prevent errors in the filesystem from compromising the machine\n+optional',
      ),
    ),
    initiatorName: v.pipe(
      v.string(),
      v.description(
        'initiatorName is the custom iSCSI Initiator Name.\nIf initiatorName is specified with iscsiInterface simultaneously, new iSCSI interface\n<target portal>:<volume name> will be created for the connection.\n+optional',
      ),
    ),
    iqn: v.pipe(v.string(), v.description('iqn is the target iSCSI Qualified Name.')),
    iscsiInterface: v.pipe(
      v.string(),
      v.description(
        'iscsiInterface is the interface Name that uses an iSCSI transport.\nDefaults to \'default\' (tcp).\n+optional\n+default="default"',
      ),
    ),
    lun: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('lun represents iSCSI Target Lun number.'),
    ),
    portals: v.pipe(
      v.array(v.string()),
      v.description(
        'portals is the iSCSI Target Portal List. The portal is either an IP or ip_addr:port if the port\nis other than default (typically TCP ports 860 and 3260).\n+optional\n+listType=atomic',
      ),
    ),
    readOnly: v.pipe(
      v.boolean(),
      v.description(
        'readOnly here will force the ReadOnly setting in VolumeMounts.\nDefaults to false.\n+optional',
      ),
    ),
    secretRef: v.pipe(
      K8sIoApiCoreV1LocalObjectReferenceSchema,
      v.description(
        'secretRef is the CHAP Secret for iSCSI target and initiator authentication\n+optional',
      ),
    ),
    targetPortal: v.pipe(
      v.string(),
      v.description(
        'targetPortal is iSCSI Target Portal. The Portal is either an IP or ip_addr:port if the port\nis other than default (typically TCP ports 860 and 3260).',
      ),
    ),
  }),
)

export type V1ISCSIVolumeSource = v.InferOutput<typeof V1ISCSIVolumeSourceSchema>

export const V1NFSVolumeSourceSchema = v.partial(
  v.object({
    path: v.pipe(
      v.string(),
      v.description(
        'path that is exported by the NFS server.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#nfs',
      ),
    ),
    readOnly: v.pipe(
      v.boolean(),
      v.description(
        'readOnly here will force the NFS export to be mounted with read-only permissions.\nDefaults to false.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#nfs\n+optional',
      ),
    ),
    server: v.pipe(
      v.string(),
      v.description(
        'server is the hostname or IP address of the NFS server.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#nfs',
      ),
    ),
  }),
)

export type V1NFSVolumeSource = v.InferOutput<typeof V1NFSVolumeSourceSchema>

export const V1PersistentVolumeClaimVolumeSourceSchema = v.partial(
  v.object({
    claimName: v.pipe(
      v.string(),
      v.description(
        'claimName is the name of a PersistentVolumeClaim in the same namespace as the pod using this volume.\nMore info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#persistentvolumeclaims',
      ),
    ),
    readOnly: v.pipe(
      v.boolean(),
      v.description(
        'readOnly Will force the ReadOnly setting in VolumeMounts.\nDefault false.\n+optional',
      ),
    ),
  }),
)

export type V1PersistentVolumeClaimVolumeSource = v.InferOutput<
  typeof V1PersistentVolumeClaimVolumeSourceSchema
>

export const V1PhotonPersistentDiskVolumeSourceSchema = v.partial(
  v.object({
    fsType: v.pipe(
      v.string(),
      v.description(
        'fsType is the filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.',
      ),
    ),
    pdID: v.pipe(
      v.string(),
      v.description('pdID is the ID that identifies Photon Controller persistent disk'),
    ),
  }),
)

export type V1PhotonPersistentDiskVolumeSource = v.InferOutput<
  typeof V1PhotonPersistentDiskVolumeSourceSchema
>

export const V1PortworxVolumeSourceSchema = v.partial(
  v.object({
    fsType: v.pipe(
      v.string(),
      v.description(
        'fSType represents the filesystem type to mount\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs". Implicitly inferred to be "ext4" if unspecified.',
      ),
    ),
    readOnly: v.pipe(
      v.boolean(),
      v.description(
        'readOnly defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\n+optional',
      ),
    ),
    volumeID: v.pipe(v.string(), v.description('volumeID uniquely identifies a Portworx volume')),
  }),
)

export type V1PortworxVolumeSource = v.InferOutput<typeof V1PortworxVolumeSourceSchema>

export const V1ClusterTrustBundleProjectionSchema = v.partial(
  v.object({
    labelSelector: v.pipe(
      V1LabelSelectorSchema,
      v.description(
        'Select all ClusterTrustBundles that match this label selector.  Only has\neffect if signerName is set.  Mutually-exclusive with name.  If unset,\ninterpreted as "match nothing".  If set but empty, interpreted as "match\neverything".\n+optional',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'Select a single ClusterTrustBundle by object name.  Mutually-exclusive\nwith signerName and labelSelector.\n+optional',
      ),
    ),
    optional: v.pipe(
      v.boolean(),
      v.description(
        "If true, don't block pod startup if the referenced ClusterTrustBundle(s)\naren't available.  If using name, then the named ClusterTrustBundle is\nallowed not to exist.  If using signerName, then the combination of\nsignerName and labelSelector is allowed to match zero\nClusterTrustBundles.\n+optional",
      ),
    ),
    path: v.pipe(
      v.string(),
      v.description('Relative path from the volume root to write the bundle.'),
    ),
    signerName: v.pipe(
      v.string(),
      v.description(
        'Select all ClusterTrustBundles that match this signer name.\nMutually-exclusive with name.  The contents of all selected\nClusterTrustBundles will be unified and deduplicated.\n+optional',
      ),
    ),
  }),
)

export type V1ClusterTrustBundleProjection = v.InferOutput<
  typeof V1ClusterTrustBundleProjectionSchema
>

export const V1ConfigMapProjectionSchema = v.partial(
  v.object({
    items: v.pipe(
      v.array(V1KeyToPathSchema),
      v.description(
        "items if unspecified, each key-value pair in the Data field of the referenced\nConfigMap will be projected into the volume as a file whose name is the\nkey and content is the value. If specified, the listed keys will be\nprojected into the specified paths, and unlisted keys will not be\npresent. If a key is specified which is not present in the ConfigMap,\nthe volume setup will error unless it is marked optional. Paths must be\nrelative and may not contain the '..' path or start with '..'.\n+optional\n+listType=atomic",
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
      ),
    ),
    optional: v.pipe(
      v.boolean(),
      v.description(
        'optional specify whether the ConfigMap or its keys must be defined\n+optional',
      ),
    ),
  }),
)

export type V1ConfigMapProjection = v.InferOutput<typeof V1ConfigMapProjectionSchema>

export const V1DownwardAPIProjectionSchema = v.partial(
  v.object({
    items: v.pipe(
      v.array(V1DownwardAPIVolumeFileSchema),
      v.description('Items is a list of DownwardAPIVolume file\n+optional\n+listType=atomic'),
    ),
  }),
)

export type V1DownwardAPIProjection = v.InferOutput<typeof V1DownwardAPIProjectionSchema>

export const V1PodCertificateProjectionSchema = v.partial(
  v.object({
    certificateChainPath: v.pipe(
      v.string(),
      v.description(
        'Write the certificate chain at this path in the projected volume.\n\nMost applications should use credentialBundlePath.  When using keyPath\nand certificateChainPath, your application needs to check that the key\nand leaf certificate are consistent, because it is possible to read the\nfiles mid-rotation.\n\n+optional',
      ),
    ),
    credentialBundlePath: v.pipe(
      v.string(),
      v.description(
        "Write the credential bundle at this path in the projected volume.\n\nThe credential bundle is a single file that contains multiple PEM blocks.\nThe first PEM block is a PRIVATE KEY block, containing a PKCS#8 private\nkey.\n\nThe remaining blocks are CERTIFICATE blocks, containing the issued\ncertificate chain from the signer (leaf and any intermediates).\n\nUsing credentialBundlePath lets your Pod's application code make a single\natomic read that retrieves a consistent key and certificate chain.  If you\nproject them to separate files, your application code will need to\nadditionally check that the leaf certificate was issued to the key.\n\n+optional",
      ),
    ),
    keyPath: v.pipe(
      v.string(),
      v.description(
        'Write the key at this path in the projected volume.\n\nMost applications should use credentialBundlePath.  When using keyPath\nand certificateChainPath, your application needs to check that the key\nand leaf certificate are consistent, because it is possible to read the\nfiles mid-rotation.\n\n+optional',
      ),
    ),
    keyType: v.pipe(
      v.string(),
      v.description(
        'The type of keypair Kubelet will generate for the pod.\n\nValid values are "RSA3072", "RSA4096", "ECDSAP256", "ECDSAP384",\n"ECDSAP521", and "ED25519".\n\n+required',
      ),
    ),
    maxExpirationSeconds: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'maxExpirationSeconds is the maximum lifetime permitted for the\ncertificate.\n\nKubelet copies this value verbatim into the PodCertificateRequests it\ngenerates for this projection.\n\nIf omitted, kube-apiserver will set it to 86400(24 hours). kube-apiserver\nwill reject values shorter than 3600 (1 hour).  The maximum allowable\nvalue is 7862400 (91 days).\n\nThe signer implementation is then free to issue a certificate with any\nlifetime *shorter* than MaxExpirationSeconds, but no shorter than 3600\nseconds (1 hour).  This constraint is enforced by kube-apiserver.\n`kubernetes.io` signers will never issue certificates with a lifetime\nlonger than 24 hours.\n\n+optional',
      ),
    ),
    signerName: v.pipe(
      v.string(),
      v.description("Kubelet's generated CSRs will be addressed to this signer.\n\n+required"),
    ),
    userAnnotations: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'userAnnotations allow pod authors to pass additional information to\nthe signer implementation.  Kubernetes does not restrict or validate this\nmetadata in any way.\n\nThese values are copied verbatim into the `spec.unverifiedUserAnnotations` field of\nthe PodCertificateRequest objects that Kubelet creates.\n\nEntries are subject to the same validation as object metadata annotations,\nwith the addition that all keys must be domain-prefixed. No restrictions\nare placed on values, except an overall size limitation on the entire field.\n\nSigners should document the keys and values they support. Signers should\ndeny requests that contain keys they do not recognize.',
      ),
    ),
  }),
)

export type V1PodCertificateProjection = v.InferOutput<typeof V1PodCertificateProjectionSchema>

export const V1SecretProjectionSchema = v.partial(
  v.object({
    items: v.pipe(
      v.array(V1KeyToPathSchema),
      v.description(
        "items if unspecified, each key-value pair in the Data field of the referenced\nSecret will be projected into the volume as a file whose name is the\nkey and content is the value. If specified, the listed keys will be\nprojected into the specified paths, and unlisted keys will not be\npresent. If a key is specified which is not present in the Secret,\nthe volume setup will error unless it is marked optional. Paths must be\nrelative and may not contain the '..' path or start with '..'.\n+optional\n+listType=atomic",
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
      ),
    ),
    optional: v.pipe(
      v.boolean(),
      v.description(
        'optional field specify whether the Secret or its key must be defined\n+optional',
      ),
    ),
  }),
)

export type V1SecretProjection = v.InferOutput<typeof V1SecretProjectionSchema>

export const V1ServiceAccountTokenProjectionSchema = v.partial(
  v.object({
    audience: v.pipe(
      v.string(),
      v.description(
        'audience is the intended audience of the token. A recipient of a token\nmust identify itself with an identifier specified in the audience of the\ntoken, and otherwise should reject the token. The audience defaults to the\nidentifier of the apiserver.\n+optional',
      ),
    ),
    expirationSeconds: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'expirationSeconds is the requested duration of validity of the service\naccount token. As the token approaches expiration, the kubelet volume\nplugin will proactively rotate the service account token. The kubelet will\nstart trying to rotate the token if the token is older than 80 percent of\nits time to live or if the token is older than 24 hours.Defaults to 1 hour\nand must be at least 10 minutes.\n+optional',
      ),
    ),
    path: v.pipe(
      v.string(),
      v.description(
        'path is the path relative to the mount point of the file to project the\ntoken into.',
      ),
    ),
  }),
)

export type V1ServiceAccountTokenProjection = v.InferOutput<
  typeof V1ServiceAccountTokenProjectionSchema
>

export const V1VolumeProjectionSchema = v.partial(
  v.object({
    clusterTrustBundle: v.pipe(
      V1ClusterTrustBundleProjectionSchema,
      v.description(
        'ClusterTrustBundle allows a pod to access the `.spec.trustBundle` field\nof ClusterTrustBundle objects in an auto-updating file.\n\nAlpha, gated by the ClusterTrustBundleProjection feature gate.\n\nClusterTrustBundle objects can either be selected by name, or by the\ncombination of signer name and a label selector.\n\nKubelet performs aggressive normalization of the PEM contents written\ninto the pod filesystem.  Esoteric PEM features such as inter-block\ncomments and block headers are stripped.  Certificates are deduplicated.\nThe ordering of certificates within the file is arbitrary, and Kubelet\nmay change the order over time.\n\n+featureGate=ClusterTrustBundleProjection\n+optional',
      ),
    ),
    configMap: v.pipe(
      V1ConfigMapProjectionSchema,
      v.description('configMap information about the configMap data to project\n+optional'),
    ),
    downwardAPI: v.pipe(
      V1DownwardAPIProjectionSchema,
      v.description('downwardAPI information about the downwardAPI data to project\n+optional'),
    ),
    podCertificate: v.pipe(
      V1PodCertificateProjectionSchema,
      v.description(
        "Projects an auto-rotating credential bundle (private key and certificate\nchain) that the pod can use either as a TLS client or server.\n\nKubelet generates a private key and uses it to send a\nPodCertificateRequest to the named signer.  Once the signer approves the\nrequest and issues a certificate chain, Kubelet writes the key and\ncertificate chain to the pod filesystem.  The pod does not start until\ncertificates have been issued for each podCertificate projected volume\nsource in its spec.\n\nKubelet will begin trying to rotate the certificate at the time indicated\nby the signer using the PodCertificateRequest.Status.BeginRefreshAt\ntimestamp.\n\nKubelet can write a single file, indicated by the credentialBundlePath\nfield, or separate files, indicated by the keyPath and\ncertificateChainPath fields.\n\nThe credential bundle is a single file in PEM format.  The first PEM\nentry is the private key (in PKCS#8 format), and the remaining PEM\nentries are the certificate chain issued by the signer (typically,\nsigners will return their certificate chain in leaf-to-root order).\n\nPrefer using the credential bundle format, since your application code\ncan read it atomically.  If you use keyPath and certificateChainPath,\nyour application must make two separate file reads. If these coincide\nwith a certificate rotation, it is possible that the private key and leaf\ncertificate you read may not correspond to each other.  Your application\nwill need to check for this condition, and re-read until they are\nconsistent.\n\nThe named signer controls chooses the format of the certificate it\nissues; consult the signer implementation's documentation to learn how to\nuse the certificates it issues.\n\n+featureGate=PodCertificateProjection\n+optional",
      ),
    ),
    secret: v.pipe(
      V1SecretProjectionSchema,
      v.description('secret information about the secret data to project\n+optional'),
    ),
    serviceAccountToken: v.pipe(
      V1ServiceAccountTokenProjectionSchema,
      v.description(
        'serviceAccountToken is information about the serviceAccountToken data to project\n+optional',
      ),
    ),
  }),
)

export type V1VolumeProjection = v.InferOutput<typeof V1VolumeProjectionSchema>

export const V1ProjectedVolumeSourceSchema = v.partial(
  v.object({
    defaultMode: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'defaultMode are the mode bits used to set permissions on created files by default.\nMust be an octal value between 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values for mode bits.\nDirectories within the path are not affected by this setting.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set.\n+optional',
      ),
    ),
    sources: v.pipe(
      v.array(V1VolumeProjectionSchema),
      v.description(
        'sources is the list of volume projections. Each entry in this list\nhandles one source.\n+optional\n+listType=atomic',
      ),
    ),
  }),
)

export type V1ProjectedVolumeSource = v.InferOutput<typeof V1ProjectedVolumeSourceSchema>

export const V1QuobyteVolumeSourceSchema = v.partial(
  v.object({
    group: v.pipe(
      v.string(),
      v.description('group to map volume access to\nDefault is no group\n+optional'),
    ),
    readOnly: v.pipe(
      v.boolean(),
      v.description(
        'readOnly here will force the Quobyte volume to be mounted with read-only permissions.\nDefaults to false.\n+optional',
      ),
    ),
    registry: v.pipe(
      v.string(),
      v.description(
        'registry represents a single or multiple Quobyte Registry services\nspecified as a string as host:port pair (multiple entries are separated with commas)\nwhich acts as the central registry for volumes',
      ),
    ),
    tenant: v.pipe(
      v.string(),
      v.description(
        'tenant owning the given Quobyte volume in the Backend\nUsed with dynamically provisioned Quobyte volumes, value is set by the plugin\n+optional',
      ),
    ),
    user: v.pipe(
      v.string(),
      v.description('user to map volume access to\nDefaults to serivceaccount user\n+optional'),
    ),
    volume: v.pipe(
      v.string(),
      v.description(
        'volume is a string that references an already created Quobyte volume by name.',
      ),
    ),
  }),
)

export type V1QuobyteVolumeSource = v.InferOutput<typeof V1QuobyteVolumeSourceSchema>

export const V1RBDVolumeSourceSchema = v.partial(
  v.object({
    fsType: v.pipe(
      v.string(),
      v.description(
        'fsType is the filesystem type of the volume that you want to mount.\nTip: Ensure that the filesystem type is supported by the host operating system.\nExamples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#rbd\nTODO: how do we prevent errors in the filesystem from compromising the machine\n+optional',
      ),
    ),
    image: v.pipe(
      v.string(),
      v.description(
        'image is the rados image name.\nMore info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
      ),
    ),
    keyring: v.pipe(
      v.string(),
      v.description(
        'keyring is the path to key ring for RBDUser.\nDefault is /etc/ceph/keyring.\nMore info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it\n+optional\n+default="/etc/ceph/keyring"',
      ),
    ),
    monitors: v.pipe(
      v.array(v.string()),
      v.description(
        'monitors is a collection of Ceph monitors.\nMore info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it\n+listType=atomic',
      ),
    ),
    pool: v.pipe(
      v.string(),
      v.description(
        'pool is the rados pool name.\nDefault is rbd.\nMore info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it\n+optional\n+default="rbd"',
      ),
    ),
    readOnly: v.pipe(
      v.boolean(),
      v.description(
        'readOnly here will force the ReadOnly setting in VolumeMounts.\nDefaults to false.\nMore info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it\n+optional',
      ),
    ),
    secretRef: v.pipe(
      K8sIoApiCoreV1LocalObjectReferenceSchema,
      v.description(
        'secretRef is name of the authentication secret for RBDUser. If provided\noverrides keyring.\nDefault is nil.\nMore info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it\n+optional',
      ),
    ),
    user: v.pipe(
      v.string(),
      v.description(
        'user is the rados user name.\nDefault is admin.\nMore info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it\n+optional\n+default="admin"',
      ),
    ),
  }),
)

export type V1RBDVolumeSource = v.InferOutput<typeof V1RBDVolumeSourceSchema>

export const V1ScaleIOVolumeSourceSchema = v.partial(
  v.object({
    fsType: v.pipe(
      v.string(),
      v.description(
        'fsType is the filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs".\nDefault is "xfs".\n+optional\n+default="xfs"',
      ),
    ),
    gateway: v.pipe(
      v.string(),
      v.description('gateway is the host address of the ScaleIO API Gateway.'),
    ),
    protectionDomain: v.pipe(
      v.string(),
      v.description(
        'protectionDomain is the name of the ScaleIO Protection Domain for the configured storage.\n+optional',
      ),
    ),
    readOnly: v.pipe(
      v.boolean(),
      v.description(
        'readOnly Defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\n+optional',
      ),
    ),
    secretRef: v.pipe(
      K8sIoApiCoreV1LocalObjectReferenceSchema,
      v.description(
        'secretRef references to the secret for ScaleIO user and other\nsensitive information. If this is not provided, Login operation will fail.',
      ),
    ),
    sslEnabled: v.pipe(
      v.boolean(),
      v.description(
        'sslEnabled Flag enable/disable SSL communication with Gateway, default false\n+optional',
      ),
    ),
    storageMode: v.pipe(
      v.string(),
      v.description(
        'storageMode indicates whether the storage for a volume should be ThickProvisioned or ThinProvisioned.\nDefault is ThinProvisioned.\n+optional\n+default="ThinProvisioned"',
      ),
    ),
    storagePool: v.pipe(
      v.string(),
      v.description(
        'storagePool is the ScaleIO Storage Pool associated with the protection domain.\n+optional',
      ),
    ),
    system: v.pipe(
      v.string(),
      v.description('system is the name of the storage system as configured in ScaleIO.'),
    ),
    volumeName: v.pipe(
      v.string(),
      v.description(
        'volumeName is the name of a volume already created in the ScaleIO system\nthat is associated with this volume source.',
      ),
    ),
  }),
)

export type V1ScaleIOVolumeSource = v.InferOutput<typeof V1ScaleIOVolumeSourceSchema>

export const V1SecretVolumeSourceSchema = v.partial(
  v.object({
    defaultMode: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'defaultMode is Optional: mode bits used to set permissions on created files by default.\nMust be an octal value between 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values\nfor mode bits. Defaults to 0644.\nDirectories within the path are not affected by this setting.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set.\n+optional',
      ),
    ),
    items: v.pipe(
      v.array(V1KeyToPathSchema),
      v.description(
        "items If unspecified, each key-value pair in the Data field of the referenced\nSecret will be projected into the volume as a file whose name is the\nkey and content is the value. If specified, the listed keys will be\nprojected into the specified paths, and unlisted keys will not be\npresent. If a key is specified which is not present in the Secret,\nthe volume setup will error unless it is marked optional. Paths must be\nrelative and may not contain the '..' path or start with '..'.\n+optional\n+listType=atomic",
      ),
    ),
    optional: v.pipe(
      v.boolean(),
      v.description(
        'optional field specify whether the Secret or its keys must be defined\n+optional',
      ),
    ),
    secretName: v.pipe(
      v.string(),
      v.description(
        "secretName is the name of the secret in the pod's namespace to use.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#secret\n+optional",
      ),
    ),
  }),
)

export type V1SecretVolumeSource = v.InferOutput<typeof V1SecretVolumeSourceSchema>

export const V1StorageOSVolumeSourceSchema = v.partial(
  v.object({
    fsType: v.pipe(
      v.string(),
      v.description(
        'fsType is the filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\n+optional',
      ),
    ),
    readOnly: v.pipe(
      v.boolean(),
      v.description(
        'readOnly defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\n+optional',
      ),
    ),
    secretRef: v.pipe(
      K8sIoApiCoreV1LocalObjectReferenceSchema,
      v.description(
        'secretRef specifies the secret to use for obtaining the StorageOS API\ncredentials.  If not specified, default values will be attempted.\n+optional',
      ),
    ),
    volumeName: v.pipe(
      v.string(),
      v.description(
        'volumeName is the human-readable name of the StorageOS volume.  Volume\nnames are only unique within a namespace.',
      ),
    ),
    volumeNamespace: v.pipe(
      v.string(),
      v.description(
        'volumeNamespace specifies the scope of the volume within StorageOS.  If no\nnamespace is specified then the Pod\'s namespace will be used.  This allows the\nKubernetes name scoping to be mirrored within StorageOS for tighter integration.\nSet VolumeName to any name to override the default behaviour.\nSet to "default" if you are not using namespaces within StorageOS.\nNamespaces that do not pre-exist within StorageOS will be created.\n+optional',
      ),
    ),
  }),
)

export type V1StorageOSVolumeSource = v.InferOutput<typeof V1StorageOSVolumeSourceSchema>

export const V1VsphereVirtualDiskVolumeSourceSchema = v.partial(
  v.object({
    fsType: v.pipe(
      v.string(),
      v.description(
        'fsType is filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\n+optional',
      ),
    ),
    storagePolicyID: v.pipe(
      v.string(),
      v.description(
        'storagePolicyID is the storage Policy Based Management (SPBM) profile ID associated with the StoragePolicyName.\n+optional',
      ),
    ),
    storagePolicyName: v.pipe(
      v.string(),
      v.description(
        'storagePolicyName is the storage Policy Based Management (SPBM) profile name.\n+optional',
      ),
    ),
    volumePath: v.pipe(
      v.string(),
      v.description('volumePath is the path that identifies vSphere volume vmdk'),
    ),
  }),
)

export type V1VsphereVirtualDiskVolumeSource = v.InferOutput<
  typeof V1VsphereVirtualDiskVolumeSourceSchema
>

export const V1VolumeSchema = v.partial(
  v.object({
    awsElasticBlockStore: v.pipe(
      V1AWSElasticBlockStoreVolumeSourceSchema,
      v.description(
        "awsElasticBlockStore represents an AWS Disk resource that is attached to a\nkubelet's host machine and then exposed to the pod.\nDeprecated: AWSElasticBlockStore is deprecated. All operations for the in-tree\nawsElasticBlockStore type are redirected to the ebs.csi.aws.com CSI driver.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore\n+optional",
      ),
    ),
    azureDisk: v.pipe(
      V1AzureDiskVolumeSourceSchema,
      v.description(
        'azureDisk represents an Azure Data Disk mount on the host and bind mount to the pod.\nDeprecated: AzureDisk is deprecated. All operations for the in-tree azureDisk type\nare redirected to the disk.csi.azure.com CSI driver.\n+optional',
      ),
    ),
    azureFile: v.pipe(
      V1AzureFileVolumeSourceSchema,
      v.description(
        'azureFile represents an Azure File Service mount on the host and bind mount to the pod.\nDeprecated: AzureFile is deprecated. All operations for the in-tree azureFile type\nare redirected to the file.csi.azure.com CSI driver.\n+optional',
      ),
    ),
    cephfs: v.pipe(
      V1CephFSVolumeSourceSchema,
      v.description(
        "cephFS represents a Ceph FS mount on the host that shares a pod's lifetime.\nDeprecated: CephFS is deprecated and the in-tree cephfs type is no longer supported.\n+optional",
      ),
    ),
    cinder: v.pipe(
      V1CinderVolumeSourceSchema,
      v.description(
        'cinder represents a cinder volume attached and mounted on kubelets host machine.\nDeprecated: Cinder is deprecated. All operations for the in-tree cinder type\nare redirected to the cinder.csi.openstack.org CSI driver.\nMore info: https://examples.k8s.io/mysql-cinder-pd/README.md\n+optional',
      ),
    ),
    configMap: v.pipe(
      V1ConfigMapVolumeSourceSchema,
      v.description('configMap represents a configMap that should populate this volume\n+optional'),
    ),
    csi: v.pipe(
      V1CSIVolumeSourceSchema,
      v.description(
        'csi (Container Storage Interface) represents ephemeral storage that is handled by certain external CSI drivers.\n+optional',
      ),
    ),
    downwardAPI: v.pipe(
      V1DownwardAPIVolumeSourceSchema,
      v.description(
        'downwardAPI represents downward API about the pod that should populate this volume\n+optional',
      ),
    ),
    emptyDir: v.pipe(
      V1EmptyDirVolumeSourceSchema,
      v.description(
        "emptyDir represents a temporary directory that shares a pod's lifetime.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#emptydir\n+optional",
      ),
    ),
    ephemeral: v.pipe(
      V1EphemeralVolumeSourceSchema,
      v.description(
        "ephemeral represents a volume that is handled by a cluster storage driver.\nThe volume's lifecycle is tied to the pod that defines it - it will be created before the pod starts,\nand deleted when the pod is removed.\n\nUse this if:\na) the volume is only needed while the pod runs,\nb) features of normal volumes like restoring from snapshot or capacity\n   tracking are needed,\nc) the storage driver is specified through a storage class, and\nd) the storage driver supports dynamic volume provisioning through\n   a PersistentVolumeClaim (see EphemeralVolumeSource for more\n   information on the connection between this volume type\n   and PersistentVolumeClaim).\n\nUse PersistentVolumeClaim or one of the vendor-specific\nAPIs for volumes that persist for longer than the lifecycle\nof an individual pod.\n\nUse CSI for light-weight local ephemeral volumes if the CSI driver is meant to\nbe used that way - see the documentation of the driver for\nmore information.\n\nA pod can use both types of ephemeral volumes and\npersistent volumes at the same time.\n\n+optional",
      ),
    ),
    fc: v.pipe(
      V1FCVolumeSourceSchema,
      v.description(
        "fc represents a Fibre Channel resource that is attached to a kubelet's host machine and then exposed to the pod.\n+optional",
      ),
    ),
    flexVolume: v.pipe(
      V1FlexVolumeSourceSchema,
      v.description(
        'flexVolume represents a generic volume resource that is\nprovisioned/attached using an exec based plugin.\nDeprecated: FlexVolume is deprecated. Consider using a CSIDriver instead.\n+optional',
      ),
    ),
    flocker: v.pipe(
      V1FlockerVolumeSourceSchema,
      v.description(
        "flocker represents a Flocker volume attached to a kubelet's host machine. This depends on the Flocker control service being running.\nDeprecated: Flocker is deprecated and the in-tree flocker type is no longer supported.\n+optional",
      ),
    ),
    gcePersistentDisk: v.pipe(
      V1GCEPersistentDiskVolumeSourceSchema,
      v.description(
        "gcePersistentDisk represents a GCE Disk resource that is attached to a\nkubelet's host machine and then exposed to the pod.\nDeprecated: GCEPersistentDisk is deprecated. All operations for the in-tree\ngcePersistentDisk type are redirected to the pd.csi.storage.gke.io CSI driver.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk\n+optional",
      ),
    ),
    gitRepo: v.pipe(
      V1GitRepoVolumeSourceSchema,
      v.description(
        "gitRepo represents a git repository at a particular revision.\nDeprecated: GitRepo is deprecated. To provision a container with a git repo, mount an\nEmptyDir into an InitContainer that clones the repo using git, then mount the EmptyDir\ninto the Pod's container.\n+optional",
      ),
    ),
    glusterfs: v.pipe(
      V1GlusterfsVolumeSourceSchema,
      v.description(
        "glusterfs represents a Glusterfs mount on the host that shares a pod's lifetime.\nDeprecated: Glusterfs is deprecated and the in-tree glusterfs type is no longer supported.\n+optional",
      ),
    ),
    hostPath: v.pipe(
      V1HostPathVolumeSourceSchema,
      v.description(
        'hostPath represents a pre-existing file or directory on the host\nmachine that is directly exposed to the container. This is generally\nused for system agents or other privileged things that are allowed\nto see the host machine. Most containers will NOT need this.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#hostpath\n---\nTODO(jonesdl) We need to restrict who can use host directory mounts and who can/can not\nmount host directories as read/write.\n+optional',
      ),
    ),
    image: v.pipe(
      V1ImageVolumeSourceSchema,
      v.description(
        "image represents an OCI object (a container image or artifact) pulled and mounted on the kubelet's host machine.\nThe volume is resolved at pod startup depending on which PullPolicy value is provided:\n\n- Always: the kubelet always attempts to pull the reference. Container creation will fail If the pull fails.\n- Never: the kubelet never pulls the reference and only uses a local image or artifact. Container creation will fail if the reference isn't present.\n- IfNotPresent: the kubelet pulls if the reference isn't already present on disk. Container creation will fail if the reference isn't present and the pull fails.\n\nThe volume gets re-resolved if the pod gets deleted and recreated, which means that new remote content will become available on pod recreation.\nA failure to resolve or pull the image during pod startup will block containers from starting and may add significant latency. Failures will be retried using normal volume backoff and will be reported on the pod reason and message.\nThe types of objects that may be mounted by this volume are defined by the container runtime implementation on a host machine and at minimum must include all valid types supported by the container image field.\nThe OCI object gets mounted in a single directory (spec.containers[*].volumeMounts.mountPath) by merging the manifest layers in the same way as for container images.\nThe volume will be mounted read-only (ro) and non-executable files (noexec).\nSub path mounts for containers are not supported (spec.containers[*].volumeMounts.subpath) before 1.33.\nThe field spec.securityContext.fsGroupChangePolicy has no effect on this volume type.\n+featureGate=ImageVolume\n+optional",
      ),
    ),
    iscsi: v.pipe(
      V1ISCSIVolumeSourceSchema,
      v.description(
        "iscsi represents an ISCSI Disk resource that is attached to a\nkubelet's host machine and then exposed to the pod.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes/#iscsi\n+optional",
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'name of the volume.\nMust be a DNS_LABEL and unique within the pod.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
      ),
    ),
    nfs: v.pipe(
      V1NFSVolumeSourceSchema,
      v.description(
        "nfs represents an NFS mount on the host that shares a pod's lifetime\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#nfs\n+optional",
      ),
    ),
    persistentVolumeClaim: v.pipe(
      V1PersistentVolumeClaimVolumeSourceSchema,
      v.description(
        'persistentVolumeClaimVolumeSource represents a reference to a\nPersistentVolumeClaim in the same namespace.\nMore info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#persistentvolumeclaims\n+optional',
      ),
    ),
    photonPersistentDisk: v.pipe(
      V1PhotonPersistentDiskVolumeSourceSchema,
      v.description(
        'photonPersistentDisk represents a PhotonController persistent disk attached and mounted on kubelets host machine.\nDeprecated: PhotonPersistentDisk is deprecated and the in-tree photonPersistentDisk type is no longer supported.',
      ),
    ),
    portworxVolume: v.pipe(
      V1PortworxVolumeSourceSchema,
      v.description(
        'portworxVolume represents a portworx volume attached and mounted on kubelets host machine.\nDeprecated: PortworxVolume is deprecated. All operations for the in-tree portworxVolume type\nare redirected to the pxd.portworx.com CSI driver when the CSIMigrationPortworx feature-gate\nis on.\n+optional',
      ),
    ),
    projected: v.pipe(
      V1ProjectedVolumeSourceSchema,
      v.description(
        'projected items for all in one resources secrets, configmaps, and downward API',
      ),
    ),
    quobyte: v.pipe(
      V1QuobyteVolumeSourceSchema,
      v.description(
        "quobyte represents a Quobyte mount on the host that shares a pod's lifetime.\nDeprecated: Quobyte is deprecated and the in-tree quobyte type is no longer supported.\n+optional",
      ),
    ),
    rbd: v.pipe(
      V1RBDVolumeSourceSchema,
      v.description(
        "rbd represents a Rados Block Device mount on the host that shares a pod's lifetime.\nDeprecated: RBD is deprecated and the in-tree rbd type is no longer supported.\n+optional",
      ),
    ),
    scaleIO: v.pipe(
      V1ScaleIOVolumeSourceSchema,
      v.description(
        'scaleIO represents a ScaleIO persistent volume attached and mounted on Kubernetes nodes.\nDeprecated: ScaleIO is deprecated and the in-tree scaleIO type is no longer supported.\n+optional',
      ),
    ),
    secret: v.pipe(
      V1SecretVolumeSourceSchema,
      v.description(
        'secret represents a secret that should populate this volume.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#secret\n+optional',
      ),
    ),
    storageos: v.pipe(
      V1StorageOSVolumeSourceSchema,
      v.description(
        'storageOS represents a StorageOS volume attached and mounted on Kubernetes nodes.\nDeprecated: StorageOS is deprecated and the in-tree storageos type is no longer supported.\n+optional',
      ),
    ),
    vsphereVolume: v.pipe(
      V1VsphereVirtualDiskVolumeSourceSchema,
      v.description(
        'vsphereVolume represents a vSphere volume attached and mounted on kubelets host machine.\nDeprecated: VsphereVolume is deprecated. All operations for the in-tree vsphereVolume type\nare redirected to the csi.vsphere.vmware.com CSI driver.\n+optional',
      ),
    ),
  }),
)

export type V1Volume = v.InferOutput<typeof V1VolumeSchema>

export const V1WorkloadReferenceSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description(
        "Name defines the name of the Workload object this Pod belongs to.\nWorkload must be in the same namespace as the Pod.\nIf it doesn't match any existing Workload, the Pod will remain unschedulable\nuntil a Workload object is created and observed by the kube-scheduler.\nIt must be a DNS subdomain.\n\n+required",
      ),
    ),
    podGroup: v.pipe(
      v.string(),
      v.description(
        "PodGroup is the name of the PodGroup within the Workload that this Pod\nbelongs to. If it doesn't match any existing PodGroup within the Workload,\nthe Pod will remain unschedulable until the Workload object is recreated\nand observed by the kube-scheduler. It must be a DNS label.\n\n+required",
      ),
    ),
    podGroupReplicaKey: v.pipe(
      v.string(),
      v.description(
        'PodGroupReplicaKey specifies the replica key of the PodGroup to which this\nPod belongs. It is used to distinguish pods belonging to different replicas\nof the same pod group. The pod group policy is applied separately to each replica.\nWhen set, it must be a DNS label.\n\n+optional',
      ),
    ),
  }),
)

export type V1WorkloadReference = v.InferOutput<typeof V1WorkloadReferenceSchema>

export const V1PodSpecSchema = v.partial(
  v.object({
    activeDeadlineSeconds: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Optional duration in seconds the pod may be active on the node relative to\nStartTime before the system will actively try to mark it failed and kill associated containers.\nValue must be a positive integer.\n+optional',
      ),
    ),
    affinity: v.pipe(
      V1AffinitySchema,
      v.description("If specified, the pod's scheduling constraints\n+optional"),
    ),
    automountServiceAccountToken: v.pipe(
      v.boolean(),
      v.description(
        'AutomountServiceAccountToken indicates whether a service account token should be automatically mounted.\n+optional',
      ),
    ),
    containers: v.pipe(
      v.array(V1ContainerSchema),
      v.description(
        'List of containers belonging to the pod.\nContainers cannot currently be added or removed.\nThere must be at least one container in a Pod.\nCannot be updated.\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name',
      ),
    ),
    dnsConfig: v.pipe(
      V1PodDNSConfigSchema,
      v.description(
        'Specifies the DNS parameters of a pod.\nParameters specified here will be merged to the generated DNS\nconfiguration based on DNSPolicy.\n+optional',
      ),
    ),
    dnsPolicy: v.pipe(
      V1DNSPolicySchema,
      v.description(
        "Set DNS policy for the pod.\nDefaults to \"ClusterFirst\".\nValid values are 'ClusterFirstWithHostNet', 'ClusterFirst', 'Default' or 'None'.\nDNS parameters given in DNSConfig will be merged with the policy selected with DNSPolicy.\nTo have DNS options set along with hostNetwork, you have to specify DNS policy\nexplicitly to 'ClusterFirstWithHostNet'.\n+optional",
      ),
    ),
    enableServiceLinks: v.pipe(
      v.boolean(),
      v.description(
        "EnableServiceLinks indicates whether information about services should be injected into pod's\nenvironment variables, matching the syntax of Docker links.\nOptional: Defaults to true.\n+optional",
      ),
    ),
    ephemeralContainers: v.pipe(
      v.array(V1EphemeralContainerSchema),
      v.description(
        "List of ephemeral containers run in this pod. Ephemeral containers may be run in an existing\npod to perform user-initiated actions such as debugging. This list cannot be specified when\ncreating a pod, and it cannot be modified by updating the pod spec. In order to add an\nephemeral container to an existing pod, use the pod's ephemeralcontainers subresource.\n+optional\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name",
      ),
    ),
    hostAliases: v.pipe(
      v.array(V1HostAliasSchema),
      v.description(
        "HostAliases is an optional list of hosts and IPs that will be injected into the pod's hosts\nfile if specified.\n+optional\n+patchMergeKey=ip\n+patchStrategy=merge\n+listType=map\n+listMapKey=ip",
      ),
    ),
    hostIPC: v.pipe(
      v.boolean(),
      v.description(
        "Use the host's ipc namespace.\nOptional: Default to false.\n+k8s:conversion-gen=false\n+optional",
      ),
    ),
    hostNetwork: v.pipe(
      v.boolean(),
      v.description(
        "Host networking requested for this pod. Use the host's network namespace.\nWhen using HostNetwork you should specify ports so the scheduler is aware.\nWhen `hostNetwork` is true, specified `hostPort` fields in port definitions must match `containerPort`,\nand unspecified `hostPort` fields in port definitions are defaulted to match `containerPort`.\nDefault to false.\n+k8s:conversion-gen=false\n+optional",
      ),
    ),
    hostPID: v.pipe(
      v.boolean(),
      v.description(
        "Use the host's pid namespace.\nOptional: Default to false.\n+k8s:conversion-gen=false\n+optional",
      ),
    ),
    hostUsers: v.pipe(
      v.boolean(),
      v.description(
        "Use the host's user namespace.\nOptional: Default to true.\nIf set to true or not present, the pod will be run in the host user namespace, useful\nfor when the pod needs a feature only available to the host user namespace, such as\nloading a kernel module with CAP_SYS_MODULE.\nWhen set to false, a new userns is created for the pod. Setting false is useful for\nmitigating container breakout vulnerabilities even allowing users to run their\ncontainers as root without actually having root privileges on the host.\nThis field is alpha-level and is only honored by servers that enable the UserNamespacesSupport feature.\n+k8s:conversion-gen=false\n+optional",
      ),
    ),
    hostname: v.pipe(
      v.string(),
      v.description(
        "Specifies the hostname of the Pod\nIf not specified, the pod's hostname will be set to a system-defined value.\n+optional",
      ),
    ),
    hostnameOverride: v.pipe(
      v.string(),
      v.description(
        "HostnameOverride specifies an explicit override for the pod's hostname as perceived by the pod.\nThis field only specifies the pod's hostname and does not affect its DNS records.\nWhen this field is set to a non-empty string:\n- It takes precedence over the values set in `hostname` and `subdomain`.\n- The Pod's hostname will be set to this value.\n- `setHostnameAsFQDN` must be nil or set to false.\n- `hostNetwork` must be set to false.\n\nThis field must be a valid DNS subdomain as defined in RFC 1123 and contain at most 64 characters.\nRequires the HostnameOverride feature gate to be enabled.\n\n+featureGate=HostnameOverride\n+optional",
      ),
    ),
    imagePullSecrets: v.pipe(
      v.array(K8sIoApiCoreV1LocalObjectReferenceSchema),
      v.description(
        'ImagePullSecrets is an optional list of references to secrets in the same namespace to use for pulling any of the images used by this PodSpec.\nIf specified, these secrets will be passed to individual puller implementations for them to use.\nMore info: https://kubernetes.io/docs/concepts/containers/images#specifying-imagepullsecrets-on-a-pod\n+optional\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name',
      ),
    ),
    initContainers: v.pipe(
      v.array(V1ContainerSchema),
      v.description(
        'List of initialization containers belonging to the pod.\nInit containers are executed in order prior to containers being started. If any\ninit container fails, the pod is considered to have failed and is handled according\nto its restartPolicy. The name for an init container or normal container must be\nunique among all containers.\nInit containers may not have Lifecycle actions, Readiness probes, Liveness probes, or Startup probes.\nThe resourceRequirements of an init container are taken into account during scheduling\nby finding the highest request/limit for each resource type, and then using the max of\nthat value or the sum of the normal containers. Limits are applied to init containers\nin a similar fashion.\nInit containers cannot currently be added or removed.\nCannot be updated.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/init-containers/\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name',
      ),
    ),
    nodeName: v.pipe(
      v.string(),
      v.description(
        'NodeName indicates in which node this pod is scheduled.\nIf empty, this pod is a candidate for scheduling by the scheduler defined in schedulerName.\nOnce this field is set, the kubelet for this node becomes responsible for the lifecycle of this pod.\nThis field should not be used to express a desire for the pod to be scheduled on a specific node.\nhttps://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#nodename\n+optional',
      ),
    ),
    nodeSelector: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        "NodeSelector is a selector which must be true for the pod to fit on a node.\nSelector which must match a node's labels for the pod to be scheduled on that node.\nMore info: https://kubernetes.io/docs/concepts/configuration/assign-pod-node/\n+optional\n+mapType=atomic",
      ),
    ),
    os: v.pipe(
      V1PodOSSchema,
      v.description(
        'Specifies the OS of the containers in the pod.\nSome pod and container fields are restricted if this is set.\n\nIf the OS field is set to linux, the following fields must be unset:\n-securityContext.windowsOptions\n\nIf the OS field is set to windows, following fields must be unset:\n- spec.hostPID\n- spec.hostIPC\n- spec.hostUsers\n- spec.resources\n- spec.securityContext.appArmorProfile\n- spec.securityContext.seLinuxOptions\n- spec.securityContext.seccompProfile\n- spec.securityContext.fsGroup\n- spec.securityContext.fsGroupChangePolicy\n- spec.securityContext.sysctls\n- spec.shareProcessNamespace\n- spec.securityContext.runAsUser\n- spec.securityContext.runAsGroup\n- spec.securityContext.supplementalGroups\n- spec.securityContext.supplementalGroupsPolicy\n- spec.containers[*].securityContext.appArmorProfile\n- spec.containers[*].securityContext.seLinuxOptions\n- spec.containers[*].securityContext.seccompProfile\n- spec.containers[*].securityContext.capabilities\n- spec.containers[*].securityContext.readOnlyRootFilesystem\n- spec.containers[*].securityContext.privileged\n- spec.containers[*].securityContext.allowPrivilegeEscalation\n- spec.containers[*].securityContext.procMount\n- spec.containers[*].securityContext.runAsUser\n- spec.containers[*].securityContext.runAsGroup\n+optional',
      ),
    ),
    overhead: v.pipe(
      V1ResourceListSchema,
      v.description(
        'Overhead represents the resource overhead associated with running a pod for a given RuntimeClass.\nThis field will be autopopulated at admission time by the RuntimeClass admission controller. If\nthe RuntimeClass admission controller is enabled, overhead must not be set in Pod create requests.\nThe RuntimeClass admission controller will reject Pod create requests which have the overhead already\nset. If RuntimeClass is configured and selected in the PodSpec, Overhead will be set to the value\ndefined in the corresponding RuntimeClass, otherwise it will remain unset and treated as zero.\nMore info: https://git.k8s.io/enhancements/keps/sig-node/688-pod-overhead/README.md\n+optional',
      ),
    ),
    preemptionPolicy: v.pipe(
      V1PreemptionPolicySchema,
      v.description(
        'PreemptionPolicy is the Policy for preempting pods with lower priority.\nOne of Never, PreemptLowerPriority.\nDefaults to PreemptLowerPriority if unset.\n+optional',
      ),
    ),
    priority: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The priority value. Various system components use this field to find the\npriority of the pod. When Priority Admission Controller is enabled, it\nprevents users from setting this field. The admission controller populates\nthis field from PriorityClassName.\nThe higher the value, the higher the priority.\n+optional',
      ),
    ),
    priorityClassName: v.pipe(
      v.string(),
      v.description(
        'If specified, indicates the pod\'s priority. "system-node-critical" and\n"system-cluster-critical" are two special keywords which indicate the\nhighest priorities with the former being the highest priority. Any other\nname must be defined by creating a PriorityClass object with that name.\nIf not specified, the pod priority will be default or zero if there is no\ndefault.\n+optional',
      ),
    ),
    readinessGates: v.pipe(
      v.array(V1PodReadinessGateSchema),
      v.description(
        'If specified, all readiness gates will be evaluated for pod readiness.\nA pod is ready when all its containers are ready AND\nall conditions specified in the readiness gates have status equal to "True"\nMore info: https://git.k8s.io/enhancements/keps/sig-network/580-pod-readiness-gates\n+optional\n+listType=atomic',
      ),
    ),
    resourceClaims: v.pipe(
      v.array(V1PodResourceClaimSchema),
      v.description(
        'ResourceClaims defines which ResourceClaims must be allocated\nand reserved before the Pod is allowed to start. The resources\nwill be made available to those containers which consume them\nby name.\n\nThis is a stable field but requires that the\nDynamicResourceAllocation feature gate is enabled.\n\nThis field is immutable.\n\n+patchMergeKey=name\n+patchStrategy=merge,retainKeys\n+listType=map\n+listMapKey=name\n+featureGate=DynamicResourceAllocation\n+optional',
      ),
    ),
    resources: v.pipe(
      V1ResourceRequirementsSchema,
      v.description(
        'Resources is the total amount of CPU and Memory resources required by all\ncontainers in the pod. It supports specifying Requests and Limits for\n"cpu", "memory" and "hugepages-" resource names only. ResourceClaims are not supported.\n\nThis field enables fine-grained control over resource allocation for the\nentire pod, allowing resource sharing among containers in a pod.\nTODO: For beta graduation, expand this comment with a detailed explanation.\n\nThis is an alpha field and requires enabling the PodLevelResources feature\ngate.\n\n+featureGate=PodLevelResources\n+optional',
      ),
    ),
    restartPolicy: v.pipe(
      V1RestartPolicySchema,
      v.description(
        'Restart policy for all containers within the pod.\nOne of Always, OnFailure, Never. In some contexts, only a subset of those values may be permitted.\nDefault to Always.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/#restart-policy\n+optional',
      ),
    ),
    runtimeClassName: v.pipe(
      v.string(),
      v.description(
        'RuntimeClassName refers to a RuntimeClass object in the node.k8s.io group, which should be used\nto run this pod.  If no RuntimeClass resource matches the named class, the pod will not be run.\nIf unset or empty, the "legacy" RuntimeClass will be used, which is an implicit class with an\nempty definition that uses the default runtime handler.\nMore info: https://git.k8s.io/enhancements/keps/sig-node/585-runtime-class\n+optional',
      ),
    ),
    schedulerName: v.pipe(
      v.string(),
      v.description(
        'If specified, the pod will be dispatched by specified scheduler.\nIf not specified, the pod will be dispatched by default scheduler.\n+optional',
      ),
    ),
    schedulingGates: v.pipe(
      v.array(V1PodSchedulingGateSchema),
      v.description(
        'SchedulingGates is an opaque list of values that if specified will block scheduling the pod.\nIf schedulingGates is not empty, the pod will stay in the SchedulingGated state and the\nscheduler will not attempt to schedule the pod.\n\nSchedulingGates can only be set at pod creation time, and be removed only afterwards.\n\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name\n+optional',
      ),
    ),
    securityContext: v.pipe(
      V1PodSecurityContextSchema,
      v.description(
        'SecurityContext holds pod-level security attributes and common container settings.\nOptional: Defaults to empty.  See type description for default values of each field.\n+optional',
      ),
    ),
    serviceAccount: v.pipe(
      v.string(),
      v.description(
        'DeprecatedServiceAccount is a deprecated alias for ServiceAccountName.\nDeprecated: Use serviceAccountName instead.\n+k8s:conversion-gen=false\n+optional',
      ),
    ),
    serviceAccountName: v.pipe(
      v.string(),
      v.description(
        'ServiceAccountName is the name of the ServiceAccount to use to run this pod.\nMore info: https://kubernetes.io/docs/tasks/configure-pod-container/configure-service-account/\n+optional',
      ),
    ),
    setHostnameAsFQDN: v.pipe(
      v.boolean(),
      v.description(
        "If true the pod's hostname will be configured as the pod's FQDN, rather than the leaf name (the default).\nIn Linux containers, this means setting the FQDN in the hostname field of the kernel (the nodename field of struct utsname).\nIn Windows containers, this means setting the registry value of hostname for the registry key HKEY_LOCAL_MACHINE\\\\SYSTEM\\\\CurrentControlSet\\\\Services\\\\Tcpip\\\\Parameters to FQDN.\nIf a pod does not have FQDN, this has no effect.\nDefault to false.\n+optional",
      ),
    ),
    shareProcessNamespace: v.pipe(
      v.boolean(),
      v.description(
        'Share a single process namespace between all of the containers in a pod.\nWhen this is set containers will be able to view and signal processes from other containers\nin the same pod, and the first process in each container will not be assigned PID 1.\nHostPID and ShareProcessNamespace cannot both be set.\nOptional: Default to false.\n+k8s:conversion-gen=false\n+optional',
      ),
    ),
    subdomain: v.pipe(
      v.string(),
      v.description(
        'If specified, the fully qualified Pod hostname will be "<hostname>.<subdomain>.<pod namespace>.svc.<cluster domain>".\nIf not specified, the pod will not have a domainname at all.\n+optional',
      ),
    ),
    terminationGracePeriodSeconds: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Optional duration in seconds the pod needs to terminate gracefully. May be decreased in delete request.\nValue must be non-negative integer. The value zero indicates stop immediately via\nthe kill signal (no opportunity to shut down).\nIf this value is nil, the default grace period will be used instead.\nThe grace period is the duration in seconds after the processes running in the pod are sent\na termination signal and the time when the processes are forcibly halted with a kill signal.\nSet this value longer than the expected cleanup time for your process.\nDefaults to 30 seconds.\n+optional',
      ),
    ),
    tolerations: v.pipe(
      v.array(V1TolerationSchema),
      v.description("If specified, the pod's tolerations.\n+optional\n+listType=atomic"),
    ),
    topologySpreadConstraints: v.pipe(
      v.array(V1TopologySpreadConstraintSchema),
      v.description(
        'TopologySpreadConstraints describes how a group of pods ought to spread across topology\ndomains. Scheduler will schedule pods in a way which abides by the constraints.\nAll topologySpreadConstraints are ANDed.\n+optional\n+patchMergeKey=topologyKey\n+patchStrategy=merge\n+listType=map\n+listMapKey=topologyKey\n+listMapKey=whenUnsatisfiable',
      ),
    ),
    volumes: v.pipe(
      v.array(V1VolumeSchema),
      v.description(
        'List of volumes that can be mounted by containers belonging to the pod.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes\n+optional\n+patchMergeKey=name\n+patchStrategy=merge,retainKeys\n+listType=map\n+listMapKey=name',
      ),
    ),
    workloadRef: v.pipe(
      V1WorkloadReferenceSchema,
      v.description(
        'WorkloadRef provides a reference to the Workload object that this Pod belongs to.\nThis field is used by the scheduler to identify the PodGroup and apply the\ncorrect group scheduling policies. The Workload object referenced\nby this field may not exist at the time the Pod is created.\nThis field is immutable, but a Workload object with the same name\nmay be recreated with different policies. Doing this during pod scheduling\nmay result in the placement not conforming to the expected policies.\n\n+featureGate=GenericWorkload\n+optional',
      ),
    ),
  }),
)

export type V1PodSpec = v.InferOutput<typeof V1PodSpecSchema>

export const V1PodTemplateSpecSchema = v.partial(
  v.object({
    metadata: v.pipe(
      V1ObjectMetaSchema,
      v.description(
        "Standard object's metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional",
      ),
    ),
    spec: v.pipe(
      V1PodSpecSchema,
      v.description(
        'Specification of the desired behavior of the pod.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
      ),
    ),
  }),
)

export type V1PodTemplateSpec = v.InferOutput<typeof V1PodTemplateSpecSchema>

export const V1DeploymentSpecSchema = v.partial(
  v.object({
    minReadySeconds: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Minimum number of seconds for which a newly created pod should be ready\nwithout any of its container crashing, for it to be considered available.\nDefaults to 0 (pod will be considered available as soon as it is ready)\n+optional',
      ),
    ),
    paused: v.pipe(
      v.boolean(),
      v.description('Indicates that the deployment is paused.\n+optional'),
    ),
    progressDeadlineSeconds: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The maximum time in seconds for a deployment to make progress before it\nis considered to be failed. The deployment controller will continue to\nprocess failed deployments and a condition with a ProgressDeadlineExceeded\nreason will be surfaced in the deployment status. Note that progress will\nnot be estimated during the time a deployment is paused. Defaults to 600s.',
      ),
    ),
    replicas: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Number of desired pods. This is a pointer to distinguish between explicit\nzero and not specified. Defaults to 1.\n+optional',
      ),
    ),
    revisionHistoryLimit: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The number of old ReplicaSets to retain to allow rollback.\nThis is a pointer to distinguish between explicit zero and not specified.\nDefaults to 10.\n+optional',
      ),
    ),
    selector: v.pipe(
      V1LabelSelectorSchema,
      v.description(
        "Label selector for pods. Existing ReplicaSets whose pods are\nselected by this will be the ones affected by this deployment.\nIt must match the pod template's labels.",
      ),
    ),
    strategy: v.pipe(
      V1DeploymentStrategySchema,
      v.description(
        'The deployment strategy to use to replace existing pods with new ones.\n+optional\n+patchStrategy=retainKeys',
      ),
    ),
    template: v.pipe(
      V1PodTemplateSpecSchema,
      v.description(
        'Template describes the pods that will be created.\nThe only allowed template.spec.restartPolicy value is "Always".',
      ),
    ),
  }),
)

export type V1DeploymentSpec = v.InferOutput<typeof V1DeploymentSpecSchema>

export const V1DeploymentConditionTypeSchema = v.picklist([
  'Available',
  'Progressing',
  'ReplicaFailure',
])

export type V1DeploymentConditionType = v.InferOutput<typeof V1DeploymentConditionTypeSchema>

export const V1DeploymentConditionSchema = v.partial(
  v.object({
    lastTransitionTime: v.pipe(
      v.string(),
      v.description('Last time the condition transitioned from one status to another.'),
    ),
    lastUpdateTime: v.pipe(v.string(), v.description('The last time this condition was updated.')),
    message: v.pipe(
      v.string(),
      v.description('A human readable message indicating details about the transition.'),
    ),
    reason: v.pipe(v.string(), v.description("The reason for the condition's last transition.")),
    status: v.pipe(
      K8sIoApiCoreV1ConditionStatusSchema,
      v.description('Status of the condition, one of True, False, Unknown.'),
    ),
    type: v.pipe(V1DeploymentConditionTypeSchema, v.description('Type of deployment condition.')),
  }),
)

export type V1DeploymentCondition = v.InferOutput<typeof V1DeploymentConditionSchema>

export const V1DeploymentStatusSchema = v.partial(
  v.object({
    availableReplicas: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Total number of available non-terminating pods (ready for at least minReadySeconds) targeted by this deployment.\n+optional',
      ),
    ),
    collisionCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Count of hash collisions for the Deployment. The Deployment controller uses this\nfield as a collision avoidance mechanism when it needs to create the name for the\nnewest ReplicaSet.\n+optional',
      ),
    ),
    conditions: v.pipe(
      v.array(V1DeploymentConditionSchema),
      v.description(
        "Represents the latest available observations of a deployment's current state.\n+patchMergeKey=type\n+patchStrategy=merge\n+listType=map\n+listMapKey=type",
      ),
    ),
    observedGeneration: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The generation observed by the deployment controller.\n+optional'),
    ),
    readyReplicas: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Total number of non-terminating pods targeted by this Deployment with a Ready Condition.\n+optional',
      ),
    ),
    replicas: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Total number of non-terminating pods targeted by this deployment (their labels match the selector).\n+optional',
      ),
    ),
    terminatingReplicas: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Total number of terminating pods targeted by this deployment. Terminating pods have a non-null\n.metadata.deletionTimestamp and have not yet reached the Failed or Succeeded .status.phase.\n\nThis is a beta field and requires enabling DeploymentReplicaSetTerminatingReplicas feature (enabled by default).\n+optional',
      ),
    ),
    unavailableReplicas: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Total number of unavailable pods targeted by this deployment. This is the total number of\npods that are still required for the deployment to have 100% available capacity. They may\neither be pods that are running but not yet available or pods that still have not been created.\n+optional',
      ),
    ),
    updatedReplicas: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Total number of non-terminating pods targeted by this deployment that have the desired template spec.\n+optional',
      ),
    ),
  }),
)

export type V1DeploymentStatus = v.InferOutput<typeof V1DeploymentStatusSchema>

export const V1DeploymentSchema = v.partial(
  v.object({
    apiVersion: v.pipe(
      v.string(),
      v.description(
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
      ),
    ),
    metadata: v.pipe(
      V1ObjectMetaSchema,
      v.description(
        "Standard object's metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional",
      ),
    ),
    spec: v.pipe(
      V1DeploymentSpecSchema,
      v.description('Specification of the desired behavior of the Deployment.\n+optional'),
    ),
    status: v.pipe(
      V1DeploymentStatusSchema,
      v.description('Most recently observed status of the Deployment.\n+optional'),
    ),
  }),
)

export type V1Deployment = v.InferOutput<typeof V1DeploymentSchema>

export const V1ListMetaSchema = v.partial(
  v.object({
    continue: v.pipe(
      v.string(),
      v.description(
        'continue may be set if the user set a limit on the number of items returned, and indicates that\nthe server has more data available. The value is opaque and may be used to issue another request\nto the endpoint that served this list to retrieve the next set of available objects. Continuing a\nconsistent list may not be possible if the server configuration has changed or more than a few\nminutes have passed. The resourceVersion field returned when using this continue value will be\nidentical to the value in the first response, unless you have received this token from an error\nmessage.',
      ),
    ),
    remainingItemCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'remainingItemCount is the number of subsequent items in the list which are not included in this\nlist response. If the list request contained label or field selectors, then the number of\nremaining items is unknown and the field will be left unset and omitted during serialization.\nIf the list is complete (either because it is not chunking or because this is the last chunk),\nthen there are no more remaining items and this field will be left unset and omitted during\nserialization.\nServers older than v1.15 do not set this field.\nThe intended use of the remainingItemCount is *estimating* the size of a collection. Clients\nshould not rely on the remainingItemCount to be set or to be exact.\n+optional',
      ),
    ),
    resourceVersion: v.pipe(
      v.string(),
      v.description(
        "String that identifies the server's internal version of this object that\ncan be used by clients to determine when objects have changed.\nValue must be treated as opaque by clients and passed unmodified back to the server.\nPopulated by the system.\nRead-only.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency\n+optional",
      ),
    ),
    selfLink: v.pipe(
      v.string(),
      v.description(
        'Deprecated: selfLink is a legacy read-only field that is no longer populated by the system.\n+optional',
      ),
    ),
  }),
)

export type V1ListMeta = v.InferOutput<typeof V1ListMetaSchema>

export const KubernetesKubernetesDeploymentListResponseSchema = v.partial(
  v.object({
    apiVersion: v.pipe(
      v.string(),
      v.description(
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
      ),
    ),
    items: v.pipe(v.array(V1DeploymentSchema), v.description('Items is the list of Deployments.')),
    kind: v.pipe(
      v.string(),
      v.description(
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
      ),
    ),
    metadata: v.pipe(V1ListMetaSchema, v.description('Standard list metadata.\n+optional')),
  }),
)

export type KubernetesKubernetesDeploymentListResponse = v.InferOutput<
  typeof KubernetesKubernetesDeploymentListResponseSchema
>

export const KubernetesKubernetesDeploymentResponseSchema = v.partial(
  v.object({
    apiVersion: v.pipe(
      v.string(),
      v.description(
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
      ),
    ),
    metadata: v.pipe(
      V1ObjectMetaSchema,
      v.description(
        "Standard object's metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional",
      ),
    ),
    spec: v.pipe(
      V1DeploymentSpecSchema,
      v.description('Specification of the desired behavior of the Deployment.\n+optional'),
    ),
    status: v.pipe(
      V1DeploymentStatusSchema,
      v.description('Most recently observed status of the Deployment.\n+optional'),
    ),
  }),
)

export type KubernetesKubernetesDeploymentResponse = v.InferOutput<
  typeof KubernetesKubernetesDeploymentResponseSchema
>

export const V1ConfigMapNodeConfigSourceSchema = v.partial(
  v.object({
    kubeletConfigKey: v.pipe(
      v.string(),
      v.description(
        'KubeletConfigKey declares which key of the referenced ConfigMap corresponds to the KubeletConfiguration structure\nThis field is required in all cases.',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'Name is the metadata.name of the referenced ConfigMap.\nThis field is required in all cases.',
      ),
    ),
    namespace: v.pipe(
      v.string(),
      v.description(
        'Namespace is the metadata.namespace of the referenced ConfigMap.\nThis field is required in all cases.',
      ),
    ),
    resourceVersion: v.pipe(
      v.string(),
      v.description(
        'ResourceVersion is the metadata.ResourceVersion of the referenced ConfigMap.\nThis field is forbidden in Node.Spec, and required in Node.Status.\n+optional',
      ),
    ),
    uid: v.pipe(
      v.string(),
      v.description(
        'UID is the metadata.UID of the referenced ConfigMap.\nThis field is forbidden in Node.Spec, and required in Node.Status.\n+optional',
      ),
    ),
  }),
)

export type V1ConfigMapNodeConfigSource = v.InferOutput<typeof V1ConfigMapNodeConfigSourceSchema>

export const V1NodeConfigSourceSchema = v.partial(
  v.object({
    configMap: v.pipe(
      V1ConfigMapNodeConfigSourceSchema,
      v.description("ConfigMap is a reference to a Node's ConfigMap"),
    ),
  }),
)

export type V1NodeConfigSource = v.InferOutput<typeof V1NodeConfigSourceSchema>

export const V1TaintSchema = v.partial(
  v.object({
    effect: v.pipe(
      V1TaintEffectSchema,
      v.description(
        'Required. The effect of the taint on pods\nthat do not tolerate the taint.\nValid effects are NoSchedule, PreferNoSchedule and NoExecute.',
      ),
    ),
    key: v.pipe(v.string(), v.description('Required. The taint key to be applied to a node.')),
    timeAdded: v.pipe(
      v.string(),
      v.description('TimeAdded represents the time at which the taint was added.\n+optional'),
    ),
    value: v.pipe(
      v.string(),
      v.description('The taint value corresponding to the taint key.\n+optional'),
    ),
  }),
)

export type V1Taint = v.InferOutput<typeof V1TaintSchema>

export const V1NodeSpecSchema = v.partial(
  v.object({
    configSource: v.pipe(
      V1NodeConfigSourceSchema,
      v.description(
        "Deprecated: Previously used to specify the source of the node's configuration for the DynamicKubeletConfig feature. This feature is removed.\n+optional",
      ),
    ),
    externalID: v.pipe(
      v.string(),
      v.description(
        'Deprecated. Not all kubelets will set this field. Remove field after 1.13.\nsee: https://issues.k8s.io/61966\n+optional',
      ),
    ),
    podCIDR: v.pipe(
      v.string(),
      v.description('PodCIDR represents the pod IP range assigned to the node.\n+optional'),
    ),
    podCIDRs: v.pipe(
      v.array(v.string()),
      v.description(
        'podCIDRs represents the IP ranges assigned to the node for usage by Pods on that node. If this\nfield is specified, the 0th entry must match the podCIDR field. It may contain at most 1 value for\neach of IPv4 and IPv6.\n+optional\n+patchStrategy=merge\n+listType=set',
      ),
    ),
    providerID: v.pipe(
      v.string(),
      v.description(
        'ID of the node assigned by the cloud provider in the format: <ProviderName>://<ProviderSpecificNodeID>\n+optional',
      ),
    ),
    taints: v.pipe(
      v.array(V1TaintSchema),
      v.description("If specified, the node's taints.\n+optional\n+listType=atomic"),
    ),
    unschedulable: v.pipe(
      v.boolean(),
      v.description(
        'Unschedulable controls node schedulability of new pods. By default, node is schedulable.\nMore info: https://kubernetes.io/docs/concepts/nodes/node/#manual-node-administration\n+optional',
      ),
    ),
  }),
)

export type V1NodeSpec = v.InferOutput<typeof V1NodeSpecSchema>

export const V1NodeAddressTypeSchema = v.picklist([
  'Hostname',
  'InternalIP',
  'ExternalIP',
  'InternalDNS',
  'ExternalDNS',
])

export type V1NodeAddressType = v.InferOutput<typeof V1NodeAddressTypeSchema>

export const V1NodeAddressSchema = v.partial(
  v.object({
    address: v.pipe(v.string(), v.description('The node address.')),
    type: v.pipe(
      V1NodeAddressTypeSchema,
      v.description('Node address type, one of Hostname, ExternalIP or InternalIP.'),
    ),
  }),
)

export type V1NodeAddress = v.InferOutput<typeof V1NodeAddressSchema>

export const V1NodeConditionTypeSchema = v.picklist([
  'Ready',
  'MemoryPressure',
  'DiskPressure',
  'PIDPressure',
  'NetworkUnavailable',
])

export type V1NodeConditionType = v.InferOutput<typeof V1NodeConditionTypeSchema>

export const V1NodeConditionSchema = v.partial(
  v.object({
    lastHeartbeatTime: v.pipe(
      v.string(),
      v.description('Last time we got an update on a given condition.\n+optional'),
    ),
    lastTransitionTime: v.pipe(
      v.string(),
      v.description('Last time the condition transit from one status to another.\n+optional'),
    ),
    message: v.pipe(
      v.string(),
      v.description('Human readable message indicating details about last transition.\n+optional'),
    ),
    reason: v.pipe(
      v.string(),
      v.description("(brief) reason for the condition's last transition.\n+optional"),
    ),
    status: v.pipe(
      K8sIoApiCoreV1ConditionStatusSchema,
      v.description('Status of the condition, one of True, False, Unknown.'),
    ),
    type: v.pipe(V1NodeConditionTypeSchema, v.description('Type of node condition.')),
  }),
)

export type V1NodeCondition = v.InferOutput<typeof V1NodeConditionSchema>

export const V1NodeConfigStatusSchema = v.partial(
  v.object({
    active: v.pipe(
      V1NodeConfigSourceSchema,
      v.description(
        'Active reports the checkpointed config the node is actively using.\nActive will represent either the current version of the Assigned config,\nor the current LastKnownGood config, depending on whether attempting to use the\nAssigned config results in an error.\n+optional',
      ),
    ),
    assigned: v.pipe(
      V1NodeConfigSourceSchema,
      v.description(
        'Assigned reports the checkpointed config the node will try to use.\nWhen Node.Spec.ConfigSource is updated, the node checkpoints the associated\nconfig payload to local disk, along with a record indicating intended\nconfig. The node refers to this record to choose its config checkpoint, and\nreports this record in Assigned. Assigned only updates in the status after\nthe record has been checkpointed to disk. When the Kubelet is restarted,\nit tries to make the Assigned config the Active config by loading and\nvalidating the checkpointed payload identified by Assigned.\n+optional',
      ),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Error describes any problems reconciling the Spec.ConfigSource to the Active config.\nErrors may occur, for example, attempting to checkpoint Spec.ConfigSource to the local Assigned\nrecord, attempting to checkpoint the payload associated with Spec.ConfigSource, attempting\nto load or validate the Assigned config, etc.\nErrors may occur at different points while syncing config. Earlier errors (e.g. download or\ncheckpointing errors) will not result in a rollback to LastKnownGood, and may resolve across\nKubelet retries. Later errors (e.g. loading or validating a checkpointed config) will result in\na rollback to LastKnownGood. In the latter case, it is usually possible to resolve the error\nby fixing the config assigned in Spec.ConfigSource.\nYou can find additional information for debugging by searching the error message in the Kubelet log.\nError is a human-readable description of the error state; machines can check whether or not Error\nis empty, but should not rely on the stability of the Error text across Kubelet versions.\n+optional',
      ),
    ),
    lastKnownGood: v.pipe(
      V1NodeConfigSourceSchema,
      v.description(
        "LastKnownGood reports the checkpointed config the node will fall back to\nwhen it encounters an error attempting to use the Assigned config.\nThe Assigned config becomes the LastKnownGood config when the node determines\nthat the Assigned config is stable and correct.\nThis is currently implemented as a 10-minute soak period starting when the local\nrecord of Assigned config is updated. If the Assigned config is Active at the end\nof this period, it becomes the LastKnownGood. Note that if Spec.ConfigSource is\nreset to nil (use local defaults), the LastKnownGood is also immediately reset to nil,\nbecause the local default config is always assumed good.\nYou should not make assumptions about the node's method of determining config stability\nand correctness, as this may change or become configurable in the future.\n+optional",
      ),
    ),
  }),
)

export type V1NodeConfigStatus = v.InferOutput<typeof V1NodeConfigStatusSchema>

export const V1DaemonEndpointSchema = v.partial(
  v.object({
    Port: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Port number of the given endpoint.'),
    ),
  }),
)

export type V1DaemonEndpoint = v.InferOutput<typeof V1DaemonEndpointSchema>

export const V1NodeDaemonEndpointsSchema = v.partial(
  v.object({
    kubeletEndpoint: v.pipe(
      V1DaemonEndpointSchema,
      v.description('Endpoint on which Kubelet is listening.\n+optional'),
    ),
  }),
)

export type V1NodeDaemonEndpoints = v.InferOutput<typeof V1NodeDaemonEndpointsSchema>

export const V1NodeFeaturesSchema = v.partial(
  v.object({
    supplementalGroupsPolicy: v.pipe(
      v.boolean(),
      v.description(
        'SupplementalGroupsPolicy is set to true if the runtime supports SupplementalGroupsPolicy and ContainerUser.\n+optional',
      ),
    ),
  }),
)

export type V1NodeFeatures = v.InferOutput<typeof V1NodeFeaturesSchema>

export const V1ContainerImageSchema = v.partial(
  v.object({
    names: v.pipe(
      v.array(v.string()),
      v.description(
        'Names by which this image is known.\ne.g. ["kubernetes.example/hyperkube:v1.0.7", "cloud-vendor.registry.example/cloud-vendor/hyperkube:v1.0.7"]\n+optional\n+listType=atomic',
      ),
    ),
    sizeBytes: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The size of the image in bytes.\n+optional'),
    ),
  }),
)

export type V1ContainerImage = v.InferOutput<typeof V1ContainerImageSchema>

export const V1NodeSwapStatusSchema = v.partial(
  v.object({
    capacity: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total amount of swap memory in bytes.\n+optional'),
    ),
  }),
)

export type V1NodeSwapStatus = v.InferOutput<typeof V1NodeSwapStatusSchema>

export const V1NodeSystemInfoSchema = v.partial(
  v.object({
    architecture: v.pipe(v.string(), v.description('The Architecture reported by the node')),
    bootID: v.pipe(v.string(), v.description('Boot ID reported by the node.')),
    containerRuntimeVersion: v.pipe(
      v.string(),
      v.description(
        'ContainerRuntime Version reported by the node through runtime remote API (e.g. containerd://1.4.2).',
      ),
    ),
    kernelVersion: v.pipe(
      v.string(),
      v.description(
        "Kernel Version reported by the node from 'uname -r' (e.g. 3.16.0-0.bpo.4-amd64).",
      ),
    ),
    kubeProxyVersion: v.pipe(
      v.string(),
      v.description('Deprecated: KubeProxy Version reported by the node.'),
    ),
    kubeletVersion: v.pipe(v.string(), v.description('Kubelet Version reported by the node.')),
    machineID: v.pipe(
      v.string(),
      v.description(
        'MachineID reported by the node. For unique machine identification\nin the cluster this field is preferred. Learn more from man(5)\nmachine-id: http://man7.org/linux/man-pages/man5/machine-id.5.html',
      ),
    ),
    operatingSystem: v.pipe(v.string(), v.description('The Operating System reported by the node')),
    osImage: v.pipe(
      v.string(),
      v.description(
        'OS Image reported by the node from /etc/os-release (e.g. Debian GNU/Linux 7 (wheezy)).',
      ),
    ),
    swap: v.pipe(V1NodeSwapStatusSchema, v.description('Swap Info reported by the node.')),
    systemUUID: v.pipe(
      v.string(),
      v.description(
        'SystemUUID reported by the node. For unique machine identification\nMachineID is preferred. This field is specific to Red Hat hosts\nhttps://access.redhat.com/documentation/en-us/red_hat_subscription_management/1/html/rhsm/uuid',
      ),
    ),
  }),
)

export type V1NodeSystemInfo = v.InferOutput<typeof V1NodeSystemInfoSchema>

export const V1NodePhaseSchema = v.picklist(['Pending', 'Running', 'Terminated'])

export type V1NodePhase = v.InferOutput<typeof V1NodePhaseSchema>

export const V1NodeRuntimeHandlerFeaturesSchema = v.partial(
  v.object({
    recursiveReadOnlyMounts: v.pipe(
      v.boolean(),
      v.description(
        'RecursiveReadOnlyMounts is set to true if the runtime handler supports RecursiveReadOnlyMounts.\n+optional',
      ),
    ),
    userNamespaces: v.pipe(
      v.boolean(),
      v.description(
        'UserNamespaces is set to true if the runtime handler supports UserNamespaces, including for volumes.\n+featureGate=UserNamespacesSupport\n+optional',
      ),
    ),
  }),
)

export type V1NodeRuntimeHandlerFeatures = v.InferOutput<typeof V1NodeRuntimeHandlerFeaturesSchema>

export const V1NodeRuntimeHandlerSchema = v.partial(
  v.object({
    features: v.pipe(
      V1NodeRuntimeHandlerFeaturesSchema,
      v.description('Supported features.\n+optional'),
    ),
    name: v.pipe(
      v.string(),
      v.description('Runtime handler name.\nEmpty for the default runtime handler.\n+optional'),
    ),
  }),
)

export type V1NodeRuntimeHandler = v.InferOutput<typeof V1NodeRuntimeHandlerSchema>

export const V1AttachedVolumeSchema = v.partial(
  v.object({
    devicePath: v.pipe(
      v.string(),
      v.description('DevicePath represents the device path where the volume should be available'),
    ),
    name: v.pipe(v.string(), v.description('Name of the attached volume')),
  }),
)

export type V1AttachedVolume = v.InferOutput<typeof V1AttachedVolumeSchema>

export const V1NodeStatusSchema = v.partial(
  v.object({
    addresses: v.pipe(
      v.array(V1NodeAddressSchema),
      v.description(
        "List of addresses reachable to the node.\nQueried from cloud provider, if available.\nMore info: https://kubernetes.io/docs/reference/node/node-status/#addresses\nNote: This field is declared as mergeable, but the merge key is not sufficiently\nunique, which can cause data corruption when it is merged. Callers should instead\nuse a full-replacement patch. See https://pr.k8s.io/79391 for an example.\nConsumers should assume that addresses can change during the\nlifetime of a Node. However, there are some exceptions where this may not\nbe possible, such as Pods that inherit a Node's address in its own status or\nconsumers of the downward API (status.hostIP).\n+optional\n+patchMergeKey=type\n+patchStrategy=merge\n+listType=map\n+listMapKey=type",
      ),
    ),
    allocatable: v.pipe(
      V1ResourceListSchema,
      v.description(
        'Allocatable represents the resources of a node that are available for scheduling.\nDefaults to Capacity.\n+optional',
      ),
    ),
    capacity: v.pipe(
      V1ResourceListSchema,
      v.description(
        'Capacity represents the total resources of a node.\nMore info: https://kubernetes.io/docs/reference/node/node-status/#capacity\n+optional',
      ),
    ),
    conditions: v.pipe(
      v.array(V1NodeConditionSchema),
      v.description(
        'Conditions is an array of current observed node conditions.\nMore info: https://kubernetes.io/docs/reference/node/node-status/#condition\n+optional\n+patchMergeKey=type\n+patchStrategy=merge\n+listType=map\n+listMapKey=type',
      ),
    ),
    config: v.pipe(
      V1NodeConfigStatusSchema,
      v.description(
        'Status of the config assigned to the node via the dynamic Kubelet config feature.\n+optional',
      ),
    ),
    daemonEndpoints: v.pipe(
      V1NodeDaemonEndpointsSchema,
      v.description('Endpoints of daemons running on the Node.\n+optional'),
    ),
    declaredFeatures: v.pipe(
      v.array(v.string()),
      v.description(
        'DeclaredFeatures represents the features related to feature gates that are declared by the node.\n+featureGate=NodeDeclaredFeatures\n+optional\n+listType=atomic',
      ),
    ),
    features: v.pipe(
      V1NodeFeaturesSchema,
      v.description(
        'Features describes the set of features implemented by the CRI implementation.\n+featureGate=SupplementalGroupsPolicy\n+optional',
      ),
    ),
    images: v.pipe(
      v.array(V1ContainerImageSchema),
      v.description('List of container images on this node\n+optional\n+listType=atomic'),
    ),
    nodeInfo: v.pipe(
      V1NodeSystemInfoSchema,
      v.description(
        'Set of ids/uuids to uniquely identify the node.\nMore info: https://kubernetes.io/docs/reference/node/node-status/#info\n+optional',
      ),
    ),
    phase: v.pipe(
      V1NodePhaseSchema,
      v.description(
        'NodePhase is the recently observed lifecycle phase of the node.\nMore info: https://kubernetes.io/docs/concepts/nodes/node/#phase\nThe field is never populated, and now is deprecated.\n+optional',
      ),
    ),
    runtimeHandlers: v.pipe(
      v.array(V1NodeRuntimeHandlerSchema),
      v.description(
        'The available runtime handlers.\n+featureGate=UserNamespacesSupport\n+optional\n+listType=atomic',
      ),
    ),
    volumesAttached: v.pipe(
      v.array(V1AttachedVolumeSchema),
      v.description('List of volumes that are attached to the node.\n+optional\n+listType=atomic'),
    ),
    volumesInUse: v.pipe(
      v.array(v.string()),
      v.description(
        'List of attachable volumes in use (mounted) by the node.\n+optional\n+listType=atomic',
      ),
    ),
  }),
)

export type V1NodeStatus = v.InferOutput<typeof V1NodeStatusSchema>

export const KubernetesKubernetesNodeResponseSchema = v.partial(
  v.object({
    apiVersion: v.pipe(
      v.string(),
      v.description(
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
      ),
    ),
    metadata: v.pipe(
      V1ObjectMetaSchema,
      v.description(
        "Standard object's metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional",
      ),
    ),
    spec: v.pipe(
      V1NodeSpecSchema,
      v.description(
        'Spec defines the behavior of a node.\nhttps://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
      ),
    ),
    status: v.pipe(
      V1NodeStatusSchema,
      v.description(
        'Most recently observed status of the node.\nPopulated by the system.\nRead-only.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
      ),
    ),
  }),
)

export type KubernetesKubernetesNodeResponse = v.InferOutput<
  typeof KubernetesKubernetesNodeResponseSchema
>

export const V1PodConditionSchema = v.partial(
  v.object({
    lastProbeTime: v.pipe(
      v.string(),
      v.description('Last time we probed the condition.\n+optional'),
    ),
    lastTransitionTime: v.pipe(
      v.string(),
      v.description('Last time the condition transitioned from one status to another.\n+optional'),
    ),
    message: v.pipe(
      v.string(),
      v.description('Human-readable message indicating details about last transition.\n+optional'),
    ),
    observedGeneration: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'If set, this represents the .metadata.generation that the pod condition was set based upon.\nThe PodObservedGenerationTracking feature gate must be enabled to use this field.\n+featureGate=PodObservedGenerationTracking\n+optional',
      ),
    ),
    reason: v.pipe(
      v.string(),
      v.description(
        "Unique, one-word, CamelCase reason for the condition's last transition.\n+optional",
      ),
    ),
    status: v.pipe(
      K8sIoApiCoreV1ConditionStatusSchema,
      v.description(
        'Status is the status of the condition.\nCan be True, False, Unknown.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-conditions',
      ),
    ),
    type: v.pipe(
      V1PodConditionTypeSchema,
      v.description(
        'Type is the type of the condition.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-conditions',
      ),
    ),
  }),
)

export type V1PodCondition = v.InferOutput<typeof V1PodConditionSchema>

export const V1ResourceHealthStatusSchema = v.picklist(['Healthy', 'Unhealthy', 'Unknown'])

export type V1ResourceHealthStatus = v.InferOutput<typeof V1ResourceHealthStatusSchema>

export const V1ResourceHealthSchema = v.partial(
  v.object({
    health: v.pipe(
      V1ResourceHealthStatusSchema,
      v.description(
        "Health of the resource.\ncan be one of:\n - Healthy: operates as normal\n - Unhealthy: reported unhealthy. We consider this a temporary health issue\n              since we do not have a mechanism today to distinguish\n              temporary and permanent issues.\n - Unknown: The status cannot be determined.\n            For example, Device Plugin got unregistered and hasn't been re-registered since.\n\nIn future we may want to introduce the PermanentlyUnhealthy Status.",
      ),
    ),
    resourceID: v.pipe(
      v.string(),
      v.description(
        'ResourceID is the unique identifier of the resource. See the ResourceID type for more information.',
      ),
    ),
  }),
)

export type V1ResourceHealth = v.InferOutput<typeof V1ResourceHealthSchema>

export const V1ResourceStatusSchema = v.partial(
  v.object({
    name: v.pipe(
      V1ResourceNameSchema,
      v.description(
        'Name of the resource. Must be unique within the pod and in case of non-DRA resource, match one of the resources from the pod spec.\nFor DRA resources, the value must be "claim:<claim_name>/<request>".\nWhen this status is reported about a container, the "claim_name" and "request" must match one of the claims of this container.\n+required',
      ),
    ),
    resources: v.pipe(
      v.array(V1ResourceHealthSchema),
      v.description(
        'List of unique resources health. Each element in the list contains an unique resource ID and its health.\nAt a minimum, for the lifetime of a Pod, resource ID must uniquely identify the resource allocated to the Pod on the Node.\nIf other Pod on the same Node reports the status with the same resource ID, it must be the same resource they share.\nSee ResourceID type definition for a specific format it has in various use cases.\n+listType=map\n+listMapKey=resourceID',
      ),
    ),
  }),
)

export type V1ResourceStatus = v.InferOutput<typeof V1ResourceStatusSchema>

export const V1ContainerStateRunningSchema = v.partial(
  v.object({
    startedAt: v.pipe(
      v.string(),
      v.description('Time at which the container was last (re-)started\n+optional'),
    ),
  }),
)

export type V1ContainerStateRunning = v.InferOutput<typeof V1ContainerStateRunningSchema>

export const V1ContainerStateTerminatedSchema = v.partial(
  v.object({
    containerID: v.pipe(
      v.string(),
      v.description("Container's ID in the format '<type>://<container_id>'\n+optional"),
    ),
    exitCode: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Exit status from the last termination of the container'),
    ),
    finishedAt: v.pipe(
      v.string(),
      v.description('Time at which the container last terminated\n+optional'),
    ),
    message: v.pipe(
      v.string(),
      v.description('Message regarding the last termination of the container\n+optional'),
    ),
    reason: v.pipe(
      v.string(),
      v.description('(brief) reason from the last termination of the container\n+optional'),
    ),
    signal: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Signal from the last termination of the container\n+optional'),
    ),
    startedAt: v.pipe(
      v.string(),
      v.description('Time at which previous execution of the container started\n+optional'),
    ),
  }),
)

export type V1ContainerStateTerminated = v.InferOutput<typeof V1ContainerStateTerminatedSchema>

export const V1ContainerStateWaitingSchema = v.partial(
  v.object({
    message: v.pipe(
      v.string(),
      v.description('Message regarding why the container is not yet running.\n+optional'),
    ),
    reason: v.pipe(
      v.string(),
      v.description('(brief) reason the container is not yet running.\n+optional'),
    ),
  }),
)

export type V1ContainerStateWaiting = v.InferOutput<typeof V1ContainerStateWaitingSchema>

export const V1ContainerStateSchema = v.partial(
  v.object({
    running: v.pipe(
      V1ContainerStateRunningSchema,
      v.description('Details about a running container\n+optional'),
    ),
    terminated: v.pipe(
      V1ContainerStateTerminatedSchema,
      v.description('Details about a terminated container\n+optional'),
    ),
    waiting: v.pipe(
      V1ContainerStateWaitingSchema,
      v.description('Details about a waiting container\n+optional'),
    ),
  }),
)

export type V1ContainerState = v.InferOutput<typeof V1ContainerStateSchema>

export const V1LinuxContainerUserSchema = v.partial(
  v.object({
    gid: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'GID is the primary gid initially attached to the first process in the container',
      ),
    ),
    supplementalGroups: v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description(
        'SupplementalGroups are the supplemental groups initially attached to the first process in the container\n+optional\n+listType=atomic',
      ),
    ),
    uid: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'UID is the primary uid initially attached to the first process in the container',
      ),
    ),
  }),
)

export type V1LinuxContainerUser = v.InferOutput<typeof V1LinuxContainerUserSchema>

export const V1ContainerUserSchema = v.partial(
  v.object({
    linux: v.pipe(
      V1LinuxContainerUserSchema,
      v.description(
        'Linux holds user identity information initially attached to the first process of the containers in Linux.\nNote that the actual running identity can be changed if the process has enough privilege to do so.\n+optional',
      ),
    ),
  }),
)

export type V1ContainerUser = v.InferOutput<typeof V1ContainerUserSchema>

export const V1VolumeMountStatusSchema = v.partial(
  v.object({
    mountPath: v.pipe(
      v.string(),
      v.description('MountPath corresponds to the original VolumeMount.'),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name corresponds to the name of the original VolumeMount.'),
    ),
    readOnly: v.pipe(
      v.boolean(),
      v.description('ReadOnly corresponds to the original VolumeMount.\n+optional'),
    ),
    recursiveReadOnly: v.pipe(
      V1RecursiveReadOnlyModeSchema,
      v.description(
        'RecursiveReadOnly must be set to Disabled, Enabled, or unspecified (for non-readonly mounts).\nAn IfPossible value in the original VolumeMount must be translated to Disabled or Enabled,\ndepending on the mount result.\n+optional',
      ),
    ),
  }),
)

export type V1VolumeMountStatus = v.InferOutput<typeof V1VolumeMountStatusSchema>

export const V1ContainerStatusSchema = v.partial(
  v.object({
    allocatedResources: v.pipe(
      V1ResourceListSchema,
      v.description(
        'AllocatedResources represents the compute resources allocated for this container by the\nnode. Kubelet sets this value to Container.Resources.Requests upon successful pod admission\nand after successfully admitting desired pod resize.\n+featureGate=InPlacePodVerticalScalingAllocatedStatus\n+optional',
      ),
    ),
    allocatedResourcesStatus: v.pipe(
      v.array(V1ResourceStatusSchema),
      v.description(
        'AllocatedResourcesStatus represents the status of various resources\nallocated for this Pod.\n+featureGate=ResourceHealthStatus\n+optional\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name',
      ),
    ),
    containerID: v.pipe(
      v.string(),
      v.description(
        'ContainerID is the ID of the container in the format \'<type>://<container_id>\'.\nWhere type is a container runtime identifier, returned from Version call of CRI API\n(for example "containerd").\n+optional',
      ),
    ),
    image: v.pipe(
      v.string(),
      v.description(
        'Image is the name of container image that the container is running.\nThe container image may not match the image used in the PodSpec,\nas it may have been resolved by the runtime.\nMore info: https://kubernetes.io/docs/concepts/containers/images.',
      ),
    ),
    imageID: v.pipe(
      v.string(),
      v.description(
        "ImageID is the image ID of the container's image. The image ID may not\nmatch the image ID of the image used in the PodSpec, as it may have been\nresolved by the runtime.",
      ),
    ),
    lastState: v.pipe(
      V1ContainerStateSchema,
      v.description(
        'LastTerminationState holds the last termination state of the container to\nhelp debug container crashes and restarts. This field is not\npopulated if the container is still running and RestartCount is 0.\n+optional',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'Name is a DNS_LABEL representing the unique name of the container.\nEach container in a pod must have a unique name across all container types.\nCannot be updated.',
      ),
    ),
    ready: v.pipe(
      v.boolean(),
      v.description(
        'Ready specifies whether the container is currently passing its readiness check.\nThe value will change as readiness probes keep executing. If no readiness\nprobes are specified, this field defaults to true once the container is\nfully started (see Started field).\n\nThe value is typically used to determine whether a container is ready to\naccept traffic.',
      ),
    ),
    resources: v.pipe(
      V1ResourceRequirementsSchema,
      v.description(
        'Resources represents the compute resource requests and limits that have been successfully\nenacted on the running container after it has been started or has been successfully resized.\n+featureGate=InPlacePodVerticalScaling\n+optional',
      ),
    ),
    restartCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'RestartCount holds the number of times the container has been restarted.\nKubelet makes an effort to always increment the value, but there\nare cases when the state may be lost due to node restarts and then the value\nmay be reset to 0. The value is never negative.',
      ),
    ),
    started: v.pipe(
      v.boolean(),
      v.description(
        'Started indicates whether the container has finished its postStart lifecycle hook\nand passed its startup probe.\nInitialized as false, becomes true after startupProbe is considered\nsuccessful. Resets to false when the container is restarted, or if kubelet\nloses state temporarily. In both cases, startup probes will run again.\nIs always true when no startupProbe is defined and container is running and\nhas passed the postStart lifecycle hook. The null value must be treated the\nsame as false.\n+optional',
      ),
    ),
    state: v.pipe(
      V1ContainerStateSchema,
      v.description("State holds details about the container's current condition.\n+optional"),
    ),
    stopSignal: v.pipe(
      V1SignalSchema,
      v.description(
        'StopSignal reports the effective stop signal for this container\n+featureGate=ContainerStopSignals\n+optional',
      ),
    ),
    user: v.pipe(
      V1ContainerUserSchema,
      v.description(
        'User represents user identity information initially attached to the first process of the container\n+featureGate=SupplementalGroupsPolicy\n+optional',
      ),
    ),
    volumeMounts: v.pipe(
      v.array(V1VolumeMountStatusSchema),
      v.description(
        'Status of volume mounts.\n+optional\n+patchMergeKey=mountPath\n+patchStrategy=merge\n+listType=map\n+listMapKey=mountPath',
      ),
    ),
  }),
)

export type V1ContainerStatus = v.InferOutput<typeof V1ContainerStatusSchema>

export const V1ContainerExtendedResourceRequestSchema = v.partial(
  v.object({
    containerName: v.pipe(
      v.string(),
      v.description('The name of the container requesting resources.'),
    ),
    requestName: v.pipe(
      v.string(),
      v.description(
        'The name of the request in the special ResourceClaim which corresponds to the extended resource.',
      ),
    ),
    resourceName: v.pipe(
      v.string(),
      v.description(
        'The name of the extended resource in that container which gets backed by DRA.',
      ),
    ),
  }),
)

export type V1ContainerExtendedResourceRequest = v.InferOutput<
  typeof V1ContainerExtendedResourceRequestSchema
>

export const V1PodExtendedResourceClaimStatusSchema = v.partial(
  v.object({
    requestMappings: v.pipe(
      v.array(V1ContainerExtendedResourceRequestSchema),
      v.description(
        'RequestMappings identifies the mapping of <container, extended resource backed by DRA> to  device request\nin the generated ResourceClaim.\n+listType=atomic',
      ),
    ),
    resourceClaimName: v.pipe(
      v.string(),
      v.description(
        'ResourceClaimName is the name of the ResourceClaim that was\ngenerated for the Pod in the namespace of the Pod.',
      ),
    ),
  }),
)

export type V1PodExtendedResourceClaimStatus = v.InferOutput<
  typeof V1PodExtendedResourceClaimStatusSchema
>

export const V1HostIPSchema = v.partial(
  v.object({
    ip: v.pipe(v.string(), v.description('IP is the IP address assigned to the host\n+required')),
  }),
)

export type V1HostIP = v.InferOutput<typeof V1HostIPSchema>

export const V1PodPhaseSchema = v.picklist(['Pending', 'Running', 'Succeeded', 'Failed', 'Unknown'])

export type V1PodPhase = v.InferOutput<typeof V1PodPhaseSchema>

export const V1PodIPSchema = v.partial(
  v.object({
    ip: v.pipe(v.string(), v.description('IP is the IP address assigned to the pod\n+required')),
  }),
)

export type V1PodIP = v.InferOutput<typeof V1PodIPSchema>

export const V1PodQOSClassSchema = v.picklist(['Guaranteed', 'Burstable', 'BestEffort'])

export type V1PodQOSClass = v.InferOutput<typeof V1PodQOSClassSchema>

export const V1PodResizeStatusSchema = v.picklist(['InProgress', 'Deferred', 'Infeasible'])

export type V1PodResizeStatus = v.InferOutput<typeof V1PodResizeStatusSchema>

export const V1PodResourceClaimStatusSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description(
        'Name uniquely identifies this resource claim inside the pod.\nThis must match the name of an entry in pod.spec.resourceClaims,\nwhich implies that the string must be a DNS_LABEL.',
      ),
    ),
    resourceClaimName: v.pipe(
      v.string(),
      v.description(
        'ResourceClaimName is the name of the ResourceClaim that was\ngenerated for the Pod in the namespace of the Pod. If this is\nunset, then generating a ResourceClaim was not necessary. The\npod.spec.resourceClaims entry can be ignored in this case.\n\n+optional',
      ),
    ),
  }),
)

export type V1PodResourceClaimStatus = v.InferOutput<typeof V1PodResourceClaimStatusSchema>

export const V1PodStatusSchema = v.partial(
  v.object({
    allocatedResources: v.pipe(
      V1ResourceListSchema,
      v.description(
        'AllocatedResources is the total requests allocated for this pod by the node.\nIf pod-level requests are not set, this will be the total requests aggregated\nacross containers in the pod.\n+featureGate=InPlacePodLevelResourcesVerticalScaling\n+optional',
      ),
    ),
    conditions: v.pipe(
      v.array(V1PodConditionSchema),
      v.description(
        'Current service state of pod.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-conditions\n+optional\n+patchMergeKey=type\n+patchStrategy=merge\n+listType=map\n+listMapKey=type',
      ),
    ),
    containerStatuses: v.pipe(
      v.array(V1ContainerStatusSchema),
      v.description(
        'Statuses of containers in this pod.\nEach container in the pod should have at most one status in this list,\nand all statuses should be for containers in the pod.\nHowever this is not enforced.\nIf a status for a non-existent container is present in the list, or the list has duplicate names,\nthe behavior of various Kubernetes components is not defined and those statuses might be\nignored.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-and-container-status\n+optional\n+listType=atomic',
      ),
    ),
    ephemeralContainerStatuses: v.pipe(
      v.array(V1ContainerStatusSchema),
      v.description(
        'Statuses for any ephemeral containers that have run in this pod.\nEach ephemeral container in the pod should have at most one status in this list,\nand all statuses should be for containers in the pod.\nHowever this is not enforced.\nIf a status for a non-existent container is present in the list, or the list has duplicate names,\nthe behavior of various Kubernetes components is not defined and those statuses might be\nignored.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-and-container-status\n+optional\n+listType=atomic',
      ),
    ),
    extendedResourceClaimStatus: v.pipe(
      V1PodExtendedResourceClaimStatusSchema,
      v.description(
        'Status of extended resource claim backed by DRA.\n+featureGate=DRAExtendedResource\n+optional',
      ),
    ),
    hostIP: v.pipe(
      v.string(),
      v.description(
        'hostIP holds the IP address of the host to which the pod is assigned. Empty if the pod has not started yet.\nA pod can be assigned to a node that has a problem in kubelet which in turns mean that HostIP will\nnot be updated even if there is a node is assigned to pod\n+optional',
      ),
    ),
    hostIPs: v.pipe(
      v.array(V1HostIPSchema),
      v.description(
        'hostIPs holds the IP addresses allocated to the host. If this field is specified, the first entry must\nmatch the hostIP field. This list is empty if the pod has not started yet.\nA pod can be assigned to a node that has a problem in kubelet which in turns means that HostIPs will\nnot be updated even if there is a node is assigned to this pod.\n+optional\n+patchStrategy=merge\n+patchMergeKey=ip\n+listType=atomic',
      ),
    ),
    initContainerStatuses: v.pipe(
      v.array(V1ContainerStatusSchema),
      v.description(
        'Statuses of init containers in this pod. The most recent successful non-restartable\ninit container will have ready = true, the most recently started container will have\nstartTime set.\nEach init container in the pod should have at most one status in this list,\nand all statuses should be for containers in the pod.\nHowever this is not enforced.\nIf a status for a non-existent container is present in the list, or the list has duplicate names,\nthe behavior of various Kubernetes components is not defined and those statuses might be\nignored.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/#pod-and-container-status\n+listType=atomic',
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message indicating details about why the pod is in this condition.\n+optional',
      ),
    ),
    nominatedNodeName: v.pipe(
      v.string(),
      v.description(
        'nominatedNodeName is set only when this pod preempts other pods on the node, but it cannot be\nscheduled right away as preemption victims receive their graceful termination periods.\nThis field does not guarantee that the pod will be scheduled on this node. Scheduler may decide\nto place the pod elsewhere if other nodes become available sooner. Scheduler may also decide to\ngive the resources on this node to a higher priority pod that is created after preemption.\nAs a result, this field may be different than PodSpec.nodeName when the pod is\nscheduled.\n+optional',
      ),
    ),
    observedGeneration: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'If set, this represents the .metadata.generation that the pod status was set based upon.\nThe PodObservedGenerationTracking feature gate must be enabled to use this field.\n+featureGate=PodObservedGenerationTracking\n+optional',
      ),
    ),
    phase: v.pipe(
      V1PodPhaseSchema,
      v.description(
        "The phase of a Pod is a simple, high-level summary of where the Pod is in its lifecycle.\nThe conditions array, the reason and message fields, and the individual container status\narrays contain more detail about the pod's status.\nThere are five possible phase values:\n\nPending: The pod has been accepted by the Kubernetes system, but one or more of the\ncontainer images has not been created. This includes time before being scheduled as\nwell as time spent downloading images over the network, which could take a while.\nRunning: The pod has been bound to a node, and all of the containers have been created.\nAt least one container is still running, or is in the process of starting or restarting.\nSucceeded: All containers in the pod have terminated in success, and will not be restarted.\nFailed: All containers in the pod have terminated, and at least one container has\nterminated in failure. The container either exited with non-zero status or was terminated\nby the system.\nUnknown: For some reason the state of the pod could not be obtained, typically due to an\nerror in communicating with the host of the pod.\n\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-phase\n+optional",
      ),
    ),
    podIP: v.pipe(
      v.string(),
      v.description(
        'podIP address allocated to the pod. Routable at least within the cluster.\nEmpty if not yet allocated.\n+optional',
      ),
    ),
    podIPs: v.pipe(
      v.array(V1PodIPSchema),
      v.description(
        'podIPs holds the IP addresses allocated to the pod. If this field is specified, the 0th entry must\nmatch the podIP field. Pods may be allocated at most 1 value for each of IPv4 and IPv6. This list\nis empty if no IPs have been allocated yet.\n+optional\n+patchStrategy=merge\n+patchMergeKey=ip\n+listType=map\n+listMapKey=ip',
      ),
    ),
    qosClass: v.pipe(
      V1PodQOSClassSchema,
      v.description(
        'The Quality of Service (QOS) classification assigned to the pod based on resource requirements\nSee PodQOSClass type for available QOS classes\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-qos/#quality-of-service-classes\n+optional',
      ),
    ),
    reason: v.pipe(
      v.string(),
      v.description(
        "A brief CamelCase message indicating details about why the pod is in this state.\ne.g. 'Evicted'\n+optional",
      ),
    ),
    resize: v.pipe(
      V1PodResizeStatusSchema,
      v.description(
        'Status of resources resize desired for pod\'s containers.\nIt is empty if no resources resize is pending.\nAny changes to container resources will automatically set this to "Proposed"\nDeprecated: Resize status is moved to two pod conditions PodResizePending and PodResizeInProgress.\nPodResizePending will track states where the spec has been resized, but the Kubelet has not yet allocated the resources.\nPodResizeInProgress will track in-progress resizes, and should be present whenever allocated resources != acknowledged resources.\n+featureGate=InPlacePodVerticalScaling\n+optional',
      ),
    ),
    resourceClaimStatuses: v.pipe(
      v.array(V1PodResourceClaimStatusSchema),
      v.description(
        'Status of resource claims.\n+patchMergeKey=name\n+patchStrategy=merge,retainKeys\n+listType=map\n+listMapKey=name\n+featureGate=DynamicResourceAllocation\n+optional',
      ),
    ),
    resources: v.pipe(
      V1ResourceRequirementsSchema,
      v.description(
        'Resources represents the compute resource requests and limits that have been\napplied at the pod level if pod-level requests or limits are set in\nPodSpec.Resources\n+featureGate=InPlacePodLevelResourcesVerticalScaling\n+optional',
      ),
    ),
    startTime: v.pipe(
      v.string(),
      v.description(
        'RFC 3339 date and time at which the object was acknowledged by the Kubelet.\nThis is before the Kubelet pulled the container image(s) for the pod.\n+optional',
      ),
    ),
  }),
)

export type V1PodStatus = v.InferOutput<typeof V1PodStatusSchema>

export const V1PodSchema = v.partial(
  v.object({
    apiVersion: v.pipe(
      v.string(),
      v.description(
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
      ),
    ),
    metadata: v.pipe(
      V1ObjectMetaSchema,
      v.description(
        "Standard object's metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional",
      ),
    ),
    spec: v.pipe(
      V1PodSpecSchema,
      v.description(
        'Specification of the desired behavior of the pod.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
      ),
    ),
    status: v.pipe(
      V1PodStatusSchema,
      v.description(
        'Most recently observed status of the pod.\nThis data may not be up to date.\nPopulated by the system.\nRead-only.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
      ),
    ),
  }),
)

export type V1Pod = v.InferOutput<typeof V1PodSchema>

export const KubernetesKubernetesPodListResponseSchema = v.partial(
  v.object({
    apiVersion: v.pipe(
      v.string(),
      v.description(
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
      ),
    ),
    items: v.pipe(
      v.array(V1PodSchema),
      v.description(
        'List of pods.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
      ),
    ),
    metadata: v.pipe(
      V1ListMetaSchema,
      v.description(
        'Standard list metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
      ),
    ),
  }),
)

export type KubernetesKubernetesPodListResponse = v.InferOutput<
  typeof KubernetesKubernetesPodListResponseSchema
>

export const V1ReplicaSetSpecSchema = v.partial(
  v.object({
    minReadySeconds: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Minimum number of seconds for which a newly created pod should be ready\nwithout any of its container crashing, for it to be considered available.\nDefaults to 0 (pod will be considered available as soon as it is ready)\n+optional',
      ),
    ),
    replicas: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Replicas is the number of desired pods.\nThis is a pointer to distinguish between explicit zero and unspecified.\nDefaults to 1.\nMore info: https://kubernetes.io/docs/concepts/workloads/controllers/replicaset\n+optional',
      ),
    ),
    selector: v.pipe(
      V1LabelSelectorSchema,
      v.description(
        "Selector is a label query over pods that should match the replica count.\nLabel keys and values that must match in order to be controlled by this replica set.\nIt must match the pod template's labels.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/#label-selectors",
      ),
    ),
    template: v.pipe(
      V1PodTemplateSpecSchema,
      v.description(
        'Template is the object that describes the pod that will be created if\ninsufficient replicas are detected.\nMore info: https://kubernetes.io/docs/concepts/workloads/controllers/replicaset/#pod-template\n+optional',
      ),
    ),
  }),
)

export type V1ReplicaSetSpec = v.InferOutput<typeof V1ReplicaSetSpecSchema>

export const V1ReplicaSetConditionTypeSchema = v.literal('ReplicaFailure')

export type V1ReplicaSetConditionType = v.InferOutput<typeof V1ReplicaSetConditionTypeSchema>

export const V1ReplicaSetConditionSchema = v.partial(
  v.object({
    lastTransitionTime: v.pipe(
      v.string(),
      v.description(
        'The last time the condition transitioned from one status to another.\n+optional',
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human readable message indicating details about the transition.\n+optional'),
    ),
    reason: v.pipe(
      v.string(),
      v.description("The reason for the condition's last transition.\n+optional"),
    ),
    status: v.pipe(
      K8sIoApiCoreV1ConditionStatusSchema,
      v.description('Status of the condition, one of True, False, Unknown.'),
    ),
    type: v.pipe(V1ReplicaSetConditionTypeSchema, v.description('Type of replica set condition.')),
  }),
)

export type V1ReplicaSetCondition = v.InferOutput<typeof V1ReplicaSetConditionSchema>

export const V1ReplicaSetStatusSchema = v.partial(
  v.object({
    availableReplicas: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The number of available non-terminating pods (ready for at least minReadySeconds) for this replica set.\n+optional',
      ),
    ),
    conditions: v.pipe(
      v.array(V1ReplicaSetConditionSchema),
      v.description(
        "Represents the latest available observations of a replica set's current state.\n+optional\n+patchMergeKey=type\n+patchStrategy=merge\n+listType=map\n+listMapKey=type",
      ),
    ),
    fullyLabeledReplicas: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The number of non-terminating pods that have labels matching the labels of the pod template of the replicaset.\n+optional',
      ),
    ),
    observedGeneration: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'ObservedGeneration reflects the generation of the most recently observed ReplicaSet.\n+optional',
      ),
    ),
    readyReplicas: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The number of non-terminating pods targeted by this ReplicaSet with a Ready Condition.\n+optional',
      ),
    ),
    replicas: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Replicas is the most recently observed number of non-terminating pods.\nMore info: https://kubernetes.io/docs/concepts/workloads/controllers/replicaset',
      ),
    ),
    terminatingReplicas: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The number of terminating pods for this replica set. Terminating pods have a non-null .metadata.deletionTimestamp\nand have not yet reached the Failed or Succeeded .status.phase.\n\nThis is a beta field and requires enabling DeploymentReplicaSetTerminatingReplicas feature (enabled by default).\n+optional',
      ),
    ),
  }),
)

export type V1ReplicaSetStatus = v.InferOutput<typeof V1ReplicaSetStatusSchema>

export const V1ReplicaSetSchema = v.partial(
  v.object({
    apiVersion: v.pipe(
      v.string(),
      v.description(
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
      ),
    ),
    metadata: v.pipe(
      V1ObjectMetaSchema,
      v.description(
        "If the Labels of a ReplicaSet are empty, they are defaulted to\nbe the same as the Pod(s) that the ReplicaSet manages.\nStandard object's metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional",
      ),
    ),
    spec: v.pipe(
      V1ReplicaSetSpecSchema,
      v.description(
        'Spec defines the specification of the desired behavior of the ReplicaSet.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
      ),
    ),
    status: v.pipe(
      V1ReplicaSetStatusSchema,
      v.description(
        'Status is the most recently observed status of the ReplicaSet.\nThis data may be out of date by some window of time.\nPopulated by the system.\nRead-only.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
      ),
    ),
  }),
)

export type V1ReplicaSet = v.InferOutput<typeof V1ReplicaSetSchema>

export const KubernetesKubernetesReplicaSetListResponseSchema = v.partial(
  v.object({
    apiVersion: v.pipe(
      v.string(),
      v.description(
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
      ),
    ),
    items: v.pipe(
      v.array(V1ReplicaSetSchema),
      v.description(
        'List of ReplicaSets.\nMore info: https://kubernetes.io/docs/concepts/workloads/controllers/replicaset',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
      ),
    ),
    metadata: v.pipe(
      V1ListMetaSchema,
      v.description(
        'Standard list metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
      ),
    ),
  }),
)

export type KubernetesKubernetesReplicaSetListResponse = v.InferOutput<
  typeof KubernetesKubernetesReplicaSetListResponseSchema
>

export const V1ScopeSelectorOperatorSchema = v.picklist(['In', 'NotIn', 'Exists', 'DoesNotExist'])

export type V1ScopeSelectorOperator = v.InferOutput<typeof V1ScopeSelectorOperatorSchema>

export const V1ResourceQuotaScopeSchema = v.picklist([
  'Terminating',
  'NotTerminating',
  'BestEffort',
  'NotBestEffort',
  'PriorityClass',
  'CrossNamespacePodAffinity',
  'VolumeAttributesClass',
])

export type V1ResourceQuotaScope = v.InferOutput<typeof V1ResourceQuotaScopeSchema>

export const V1ScopedResourceSelectorRequirementSchema = v.partial(
  v.object({
    operator: v.pipe(
      V1ScopeSelectorOperatorSchema,
      v.description(
        "Represents a scope's relationship to a set of values.\nValid operators are In, NotIn, Exists, DoesNotExist.",
      ),
    ),
    scopeName: v.pipe(
      V1ResourceQuotaScopeSchema,
      v.description('The name of the scope that the selector applies to.'),
    ),
    values: v.pipe(
      v.array(v.string()),
      v.description(
        'An array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty.\nThis array is replaced during a strategic merge patch.\n+optional\n+listType=atomic',
      ),
    ),
  }),
)

export type V1ScopedResourceSelectorRequirement = v.InferOutput<
  typeof V1ScopedResourceSelectorRequirementSchema
>

export const V1ScopeSelectorSchema = v.partial(
  v.object({
    matchExpressions: v.pipe(
      v.array(V1ScopedResourceSelectorRequirementSchema),
      v.description(
        'A list of scope selector requirements by scope of the resources.\n+optional\n+listType=atomic',
      ),
    ),
  }),
)

export type V1ScopeSelector = v.InferOutput<typeof V1ScopeSelectorSchema>

export const V1ResourceQuotaSpecSchema = v.partial(
  v.object({
    hard: v.pipe(
      V1ResourceListSchema,
      v.description(
        'hard is the set of desired hard limits for each named resource.\nMore info: https://kubernetes.io/docs/concepts/policy/resource-quotas/\n+optional',
      ),
    ),
    scopeSelector: v.pipe(
      V1ScopeSelectorSchema,
      v.description(
        'scopeSelector is also a collection of filters like scopes that must match each object tracked by a quota\nbut expressed using ScopeSelectorOperator in combination with possible values.\nFor a resource to match, both scopes AND scopeSelector (if specified in spec), must be matched.\n+optional',
      ),
    ),
    scopes: v.pipe(
      v.array(V1ResourceQuotaScopeSchema),
      v.description(
        'A collection of filters that must match each object tracked by a quota.\nIf not specified, the quota matches all objects.\n+optional\n+listType=atomic',
      ),
    ),
  }),
)

export type V1ResourceQuotaSpec = v.InferOutput<typeof V1ResourceQuotaSpecSchema>

export const V1ResourceQuotaStatusSchema = v.partial(
  v.object({
    hard: v.pipe(
      V1ResourceListSchema,
      v.description(
        'Hard is the set of enforced hard limits for each named resource.\nMore info: https://kubernetes.io/docs/concepts/policy/resource-quotas/\n+optional',
      ),
    ),
    used: v.pipe(
      V1ResourceListSchema,
      v.description(
        'Used is the current observed total usage of the resource in the namespace.\n+optional',
      ),
    ),
  }),
)

export type V1ResourceQuotaStatus = v.InferOutput<typeof V1ResourceQuotaStatusSchema>

export const V1ResourceQuotaSchema = v.partial(
  v.object({
    apiVersion: v.pipe(
      v.string(),
      v.description(
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
      ),
    ),
    metadata: v.pipe(
      V1ObjectMetaSchema,
      v.description(
        "Standard object's metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional",
      ),
    ),
    spec: v.pipe(
      V1ResourceQuotaSpecSchema,
      v.description(
        'Spec defines the desired quota.\nhttps://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
      ),
    ),
    status: v.pipe(
      V1ResourceQuotaStatusSchema,
      v.description(
        'Status defines the actual enforced quota and its current usage.\nhttps://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
      ),
    ),
  }),
)

export type V1ResourceQuota = v.InferOutput<typeof V1ResourceQuotaSchema>

export const KubernetesKubernetesResourceQuotaListResponseSchema = v.partial(
  v.object({
    apiVersion: v.pipe(
      v.string(),
      v.description(
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
      ),
    ),
    items: v.pipe(
      v.array(V1ResourceQuotaSchema),
      v.description(
        'Items is a list of ResourceQuota objects.\nMore info: https://kubernetes.io/docs/concepts/policy/resource-quotas/',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
      ),
    ),
    metadata: v.pipe(
      V1ListMetaSchema,
      v.description(
        'Standard list metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
      ),
    ),
  }),
)

export type KubernetesKubernetesResourceQuotaListResponse = v.InferOutput<
  typeof KubernetesKubernetesResourceQuotaListResponseSchema
>

export const KubernetesDescribeResourceResponseSchema = v.partial(
  v.object({ describe: v.string() }),
)

export type KubernetesDescribeResourceResponse = v.InferOutput<
  typeof KubernetesDescribeResourceResponseSchema
>

export const KubernetesDrainNodePayloadSchema = v.partial(
  v.object({
    DeleteEmptyDirData: v.pipe(
      v.boolean(),
      v.description(
        'DeleteEmptyDirData allows eviction of pods using emptyDir volumes, whose data is lost once the pod is deleted.',
      ),
      v.metadata({ examples: [true] }),
    ),
    DisableEviction: v.pipe(
      v.boolean(),
      v.description(
        'DisableEviction forces the use of direct pod deletion instead of the eviction API, ignoring any configured PodDisruptionBudgets.',
      ),
      v.metadata({ examples: [false] }),
    ),
    Force: v.pipe(
      v.boolean(),
      v.description('Force allows deletion of standalone pods not managed by a controller.'),
      v.metadata({ examples: [false] }),
    ),
    GracePeriodSeconds: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "GracePeriodSeconds overrides each pod's termination grace period. -1 uses the pod's own grace period.",
      ),
      v.metadata({ examples: [-1] }),
    ),
    IgnoreDaemonSets: v.pipe(
      v.boolean(),
      v.description(
        'IgnoreDaemonSets skips DaemonSet-managed pods, which would otherwise block the drain.',
      ),
      v.metadata({ examples: [true] }),
    ),
    TimeoutSeconds: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'TimeoutSeconds is the overall time to wait for the drain to complete. Defaults to 60 when omitted.',
      ),
      v.metadata({ examples: [60] }),
    ),
  }),
)

export type KubernetesDrainNodePayload = v.InferOutput<typeof KubernetesDrainNodePayloadSchema>

export const KubernetesKubernetesVersionResponseSchema = v.partial(
  v.object({
    buildDate: v.string(),
    compiler: v.string(),
    emulationMajor: v.pipe(
      v.string(),
      v.description('EmulationMajor is the major version of the emulation version'),
    ),
    emulationMinor: v.pipe(
      v.string(),
      v.description('EmulationMinor is the minor version of the emulation version'),
    ),
    gitCommit: v.string(),
    gitTreeState: v.string(),
    gitVersion: v.string(),
    goVersion: v.string(),
    major: v.pipe(v.string(), v.description('Major is the major version of the binary version')),
    minCompatibilityMajor: v.pipe(
      v.string(),
      v.description(
        'MinCompatibilityMajor is the major version of the minimum compatibility version',
      ),
    ),
    minCompatibilityMinor: v.pipe(
      v.string(),
      v.description(
        'MinCompatibilityMinor is the minor version of the minimum compatibility version',
      ),
    ),
    minor: v.pipe(v.string(), v.description('Minor is the minor version of the binary version')),
    platform: v.string(),
    supportsPodRestart: v.pipe(
      v.boolean(),
      v.description(
        'SupportsPodRestart is true when the cluster exposes the `pods/restart`\nsubresource via API discovery — i.e. the feature gate is enabled and\nthe cluster version is recent enough. This is the authoritative\nsignal for whether Portainer can call the pod-restart endpoint, and\nis preferred over a raw Kubernetes-version comparison.',
      ),
    ),
  }),
)

export type KubernetesKubernetesVersionResponse = v.InferOutput<
  typeof KubernetesKubernetesVersionResponseSchema
>

export const KubernetesManifestDryRunPayloadSchema = v.partial(
  v.object({
    manifests: v.pipe(
      v.array(v.string()),
      v.description(
        'The manifests to validate. Each entry may hold several YAML documents separated by "---".',
      ),
      v.metadata({
        examples: [['apiVersion: v1\nkind: ConfigMap\nmetadata:\n  name: app-config']],
      }),
    ),
    namespace: v.pipe(
      v.string(),
      v.description(
        'The namespace applied to namespaced resources that do not declare one. A resource declaring a different namespace is rejected.',
      ),
      v.metadata({ examples: ['default'] }),
    ),
  }),
)

export type KubernetesManifestDryRunPayload = v.InferOutput<
  typeof KubernetesManifestDryRunPayloadSchema
>

export const KubernetesManifestDryRunResultSchema = v.partial(
  v.object({
    documentIndex: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The zero-based position of the document among the non-empty documents of all manifests. It identifies a document rejected before its resource could be named, such as malformed YAML.',
      ),
      v.metadata({ examples: [0] }),
    ),
    kind: v.pipe(v.string(), v.metadata({ examples: ['ConfigMap'] })),
    message: v.pipe(
      v.string(),
      v.description('The reason the resource was rejected. Empty when the resource passed.'),
    ),
    name: v.pipe(v.string(), v.metadata({ examples: ['app-config'] })),
    namespace: v.pipe(v.string(), v.metadata({ examples: ['default'] })),
    status: v.pipe(
      v.string(),
      v.description('Either "pass" or "fail".'),
      v.metadata({ examples: ['pass'] }),
    ),
  }),
)

export type KubernetesManifestDryRunResult = v.InferOutput<
  typeof KubernetesManifestDryRunResultSchema
>

export const KubernetesManifestDryRunResponseSchema = v.partial(
  v.object({ results: v.array(KubernetesManifestDryRunResultSchema) }),
)

export type KubernetesManifestDryRunResponse = v.InferOutput<
  typeof KubernetesManifestDryRunResponseSchema
>

export const KubernetesNamespacesToggleSystemPayloadSchema = v.partial(
  v.object({
    System: v.pipe(
      v.boolean(),
      v.description('Toggle the system state of this namespace to true or false'),
      v.metadata({ examples: [true] }),
    ),
  }),
)

export type KubernetesNamespacesToggleSystemPayload = v.InferOutput<
  typeof KubernetesNamespacesToggleSystemPayloadSchema
>

export const PortainerLDAPGroupSearchSettingsSchema = v.partial(
  v.object({
    GroupAttribute: v.pipe(
      v.string(),
      v.description('LDAP attribute which denotes the group membership'),
      v.metadata({ examples: ['member'] }),
    ),
    GroupBaseDN: v.pipe(
      v.string(),
      v.description(
        'The distinguished name of the element from which the LDAP server will search for groups',
      ),
      v.metadata({ examples: ['dc=ldap,dc=domain,dc=tld'] }),
    ),
    GroupFilter: v.pipe(
      v.string(),
      v.description('The LDAP search filter used to select group elements, optional'),
      v.metadata({ examples: ['(objectClass=account'] }),
    ),
  }),
)

export type PortainerLDAPGroupSearchSettings = v.InferOutput<
  typeof PortainerLDAPGroupSearchSettingsSchema
>

export const PortainerLDAPSearchSettingsSchema = v.partial(
  v.object({
    BaseDN: v.pipe(
      v.string(),
      v.description(
        'The distinguished name of the element from which the LDAP server will search for users',
      ),
      v.metadata({ examples: ['dc=ldap,dc=domain,dc=tld'] }),
    ),
    Filter: v.pipe(
      v.string(),
      v.description('Optional LDAP search filter used to select user elements'),
      v.metadata({ examples: ['(objectClass=account)'] }),
    ),
    UserNameAttribute: v.pipe(
      v.string(),
      v.description('LDAP attribute which denotes the username'),
      v.metadata({ examples: ['uid'] }),
    ),
  }),
)

export type PortainerLDAPSearchSettings = v.InferOutput<typeof PortainerLDAPSearchSettingsSchema>

export const PortainerTLSConfigurationSchema = v.object({
  TLS: v.pipe(v.boolean(), v.description('Use TLS'), v.metadata({ examples: [true] })),
  TLSCACert: v.optional(
    v.pipe(
      v.string(),
      v.description('Path to the TLS CA certificate file'),
      v.metadata({ examples: ['/data/tls/ca.pem'] }),
    ),
  ),
  TLSCert: v.optional(
    v.pipe(
      v.string(),
      v.description('Path to the TLS client certificate file'),
      v.metadata({ examples: ['/data/tls/cert.pem'] }),
    ),
  ),
  TLSKey: v.optional(
    v.pipe(
      v.string(),
      v.description('Path to the TLS client key file'),
      v.metadata({ examples: ['/data/tls/key.pem'] }),
    ),
  ),
  TLSSkipVerify: v.pipe(
    v.boolean(),
    v.description('Skip the verification of the server TLS certificate'),
    v.metadata({ examples: [false] }),
  ),
})

export type PortainerTLSConfiguration = v.InferOutput<typeof PortainerTLSConfigurationSchema>

export const PortainerLDAPSettingsSchema = v.partial(
  v.object({
    AnonymousMode: v.pipe(
      v.boolean(),
      v.description(
        'Enable this option if the server is configured for Anonymous access. When enabled, ReaderDN and Password will not be used',
      ),
      v.metadata({ examples: [true] }),
    ),
    AutoCreateUsers: v.pipe(
      v.boolean(),
      v.description('Automatically provision users and assign them to matching LDAP group names'),
      v.metadata({ examples: [true] }),
    ),
    GroupSearchSettings: v.array(PortainerLDAPGroupSearchSettingsSchema),
    Password: v.pipe(
      v.string(),
      v.description('Password of the account that will be used to search users'),
      v.metadata({ examples: ['readonly-password'] }),
    ),
    ReaderDN: v.pipe(
      v.string(),
      v.description('Account that will be used to search for users'),
      v.metadata({ examples: ['cn=readonly-account,dc=ldap,dc=domain,dc=tld'] }),
    ),
    SearchSettings: v.array(PortainerLDAPSearchSettingsSchema),
    StartTLS: v.pipe(
      v.boolean(),
      v.description('Whether LDAP connection should use StartTLS'),
      v.metadata({ examples: [true] }),
    ),
    TLSConfig: PortainerTLSConfigurationSchema,
    URL: v.pipe(
      v.string(),
      v.description('URL or IP address of the LDAP server'),
      v.metadata({ examples: ['myldap.domain.tld:389'] }),
    ),
  }),
)

export type PortainerLDAPSettings = v.InferOutput<typeof PortainerLDAPSettingsSchema>

export const LdapCheckPayloadSchema = v.partial(
  v.object({ LDAPSettings: PortainerLDAPSettingsSchema }),
)

export type LdapCheckPayload = v.InferOutput<typeof LdapCheckPayloadSchema>

export const MotdMotdSchema = v.partial(
  v.object({
    ContentLayout: v.record(v.string(), v.string()),
    Hash: v.array(v.pipe(v.number(), v.integer())),
    Message: v.string(),
    Style: v.string(),
    Title: v.string(),
  }),
)

export type MotdMotd = v.InferOutput<typeof MotdMotdSchema>

export const Oauth2AuthStyleSchema = v.union([v.literal(0), v.literal(1), v.literal(2)])

export type Oauth2AuthStyle = v.InferOutput<typeof Oauth2AuthStyleSchema>

export const PlatformContainerPlatformSchema = v.picklist([
  'Docker',
  'Docker Standalone',
  'Docker Swarm',
  'Kubernetes',
  'Podman',
])

export type PlatformContainerPlatform = v.InferOutput<typeof PlatformContainerPlatformSchema>

export const PortainerAPIKeySchema = v.partial(
  v.object({
    dateCreated: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Unix timestamp (UTC) when the API key was created'),
    ),
    description: v.pipe(v.string(), v.metadata({ examples: ['portainer-api-key'] })),
    digest: v.pipe(v.string(), v.description('Digest represents SHA256 hash of the raw API key')),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    lastUsed: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Unix timestamp (UTC) when the API key was last used'),
    ),
    prefix: v.pipe(v.string(), v.description('API key identifier (7 char prefix)')),
    userId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
  }),
)

export type PortainerAPIKey = v.InferOutput<typeof PortainerAPIKeySchema>

export const PortainerSourceStatusSchema = v.union([v.literal(0), v.literal(1), v.literal(2)])

export type PortainerSourceStatus = v.InferOutput<typeof PortainerSourceStatusSchema>

export const PortainerArtifactFileSchema = v.partial(
  v.object({
    hash: v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
    path: v.pipe(v.string(), v.metadata({ examples: ['portainer.yaml'] })),
    pathError: v.string(),
    pathStatus: PortainerSourceStatusSchema,
    ref: v.pipe(v.string(), v.metadata({ examples: ['refs/heads/main'] })),
    refError: v.string(),
    refStatus: PortainerSourceStatusSchema,
    sourceId: v.pipe(v.number(), v.integer()),
  }),
)

export type PortainerArtifactFile = v.InferOutput<typeof PortainerArtifactFileSchema>

export const PortainerArtifactSchema = v.partial(
  v.object({
    edgeGroups: v.array(v.pipe(v.number(), v.integer())),
    edgeStackId: v.pipe(v.number(), v.integer()),
    envGroups: v.array(v.pipe(v.number(), v.integer())),
    envIds: v.array(v.pipe(v.number(), v.integer())),
    files: v.array(PortainerArtifactFileSchema),
    stackId: v.pipe(v.number(), v.integer()),
  }),
)

export type PortainerArtifact = v.InferOutput<typeof PortainerArtifactSchema>

export const PortainerAuthenticationMethodSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
  v.literal(3),
])

export type PortainerAuthenticationMethod = v.InferOutput<
  typeof PortainerAuthenticationMethodSchema
>

export const PortainerAuthorizationsSchema = v.record(v.string(), v.boolean())

export type PortainerAuthorizations = v.InferOutput<typeof PortainerAuthorizationsSchema>

export const PortainerAutoUpdateSettingsSchema = v.partial(
  v.object({
    ForcePullImage: v.pipe(
      v.boolean(),
      v.description('Pull latest image'),
      v.metadata({ examples: [false] }),
    ),
    ForceUpdate: v.pipe(
      v.boolean(),
      v.description('Force update ignores repo changes'),
      v.metadata({ examples: [false] }),
    ),
    Interval: v.pipe(
      v.string(),
      v.description(
        'Auto update interval\nDeprecated: polling interval now lives on the associated Source (Source.Interval).\nKept for DB backwards-compatibility only; new code must not read or write this field.',
      ),
      v.metadata({ examples: ['1m30s'] }),
    ),
    JobID: v.pipe(v.string(), v.description('Autoupdate job id'), v.metadata({ examples: ['15'] })),
    Webhook: v.pipe(
      v.string(),
      v.description('A UUID generated from client'),
      v.metadata({ examples: ['05de31a2-79fa-4644-9c12-faa67e5c49f0'] }),
    ),
  }),
)

export type PortainerAutoUpdateSettings = v.InferOutput<typeof PortainerAutoUpdateSettingsSchema>

export const PortainerAzureCredentialsSchema = v.object({
  ApplicationID: v.pipe(
    v.string(),
    v.description('Azure application ID'),
    v.metadata({ examples: ['eag7cdo9-o09l-9i83-9dO9-f0b23oe78db4'] }),
  ),
  AuthenticationKey: v.pipe(
    v.string(),
    v.description('Azure authentication key'),
    v.metadata({ examples: ['cOrXoK/1D35w8YQ8nH1/8ZGwzz45JIYD5jxHKXEQknk='] }),
  ),
  TenantID: v.pipe(
    v.string(),
    v.description('Azure tenant ID'),
    v.metadata({ examples: ['34ddc78d-4fel-2358-8cc1-df84c8o839f5'] }),
  ),
})

export type PortainerAzureCredentials = v.InferOutput<typeof PortainerAzureCredentialsSchema>

export const PortainerResourceAccessLevelSchema = v.union([v.literal(0), v.literal(1)])

export type PortainerResourceAccessLevel = v.InferOutput<typeof PortainerResourceAccessLevelSchema>

export const PortainerTeamResourceAccessSchema = v.partial(
  v.object({
    AccessLevel: PortainerResourceAccessLevelSchema,
    TeamId: v.pipe(v.number(), v.integer()),
  }),
)

export type PortainerTeamResourceAccess = v.InferOutput<typeof PortainerTeamResourceAccessSchema>

export const PortainerResourceControlTypeSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
  v.literal(3),
  v.literal(4),
  v.literal(5),
  v.literal(6),
  v.literal(7),
  v.literal(8),
  v.literal(9),
])

export type PortainerResourceControlType = v.InferOutput<typeof PortainerResourceControlTypeSchema>

export const PortainerUserResourceAccessSchema = v.partial(
  v.object({
    AccessLevel: PortainerResourceAccessLevelSchema,
    UserId: v.pipe(v.number(), v.integer()),
  }),
)

export type PortainerUserResourceAccess = v.InferOutput<typeof PortainerUserResourceAccessSchema>

export const PortainerResourceControlSchema = v.partial(
  v.object({
    AccessLevel: PortainerResourceAccessLevelSchema,
    AdministratorsOnly: v.pipe(
      v.boolean(),
      v.description('Permit access to resource only to admins'),
      v.metadata({ examples: [true] }),
    ),
    Id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('ResourceControl Identifier'),
      v.metadata({ examples: [1] }),
    ),
    OwnerId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Deprecated fields\nDeprecated in DBVersion == 2'),
    ),
    Public: v.pipe(
      v.boolean(),
      v.description('Permit access to the associated resource to any user'),
      v.metadata({ examples: [true] }),
    ),
    ResourceId: v.pipe(
      v.string(),
      v.description(
        'Docker resource identifier on which access control will be applied.\\\nIn the case of a resource control applied to a stack, use the stack name as identifier',
      ),
      v.metadata({
        examples: ['617c5f22bb9b023d6daab7cba43a57576f83492867bc767d1c59416b065e5f08'],
      }),
    ),
    SubResourceIds: v.pipe(
      v.array(v.string()),
      v.description('List of Docker resources that will inherit this access control'),
      v.metadata({
        examples: [['617c5f22bb9b023d6daab7cba43a57576f83492867bc767d1c59416b065e5f08']],
      }),
    ),
    System: v.boolean(),
    TeamAccesses: v.array(PortainerTeamResourceAccessSchema),
    Type: v.pipe(
      PortainerResourceControlTypeSchema,
      v.description(
        'Type of Docker resource. Valid values are: 1- container, 2 -service\n3 - volume, 4 - secret, 5 - stack, 6 - config or 7 - custom template',
      ),
      v.metadata({ examples: [1] }),
    ),
    UserAccesses: v.array(PortainerUserResourceAccessSchema),
  }),
)

export type PortainerResourceControl = v.InferOutput<typeof PortainerResourceControlSchema>

export const PortainerCustomTemplateSchema = v.partial(
  v.object({
    CreatedByUserId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('User identifier who created this template'),
      v.metadata({ examples: [3] }),
    ),
    Description: v.pipe(
      v.string(),
      v.description('Description of the template'),
      v.metadata({ examples: ['High performance web server'] }),
    ),
    EdgeTemplate: v.pipe(
      v.boolean(),
      v.description('EdgeTemplate indicates if this template purpose for Edge Stack'),
      v.metadata({ examples: [false] }),
    ),
    EntryPoint: v.pipe(
      v.string(),
      v.description('Path to the Stack file'),
      v.metadata({ examples: ['docker-compose.yml'] }),
    ),
    GitConfig: GittypesRepoConfigSchema,
    Id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('CustomTemplate Identifier'),
      v.metadata({ examples: [1] }),
    ),
    IsComposeFormat: v.pipe(
      v.boolean(),
      v.description(
        'IsComposeFormat indicates if the Kubernetes template is created from a Docker Compose file',
      ),
      v.metadata({ examples: [false] }),
    ),
    Logo: v.pipe(
      v.string(),
      v.description("URL of the template's logo"),
      v.metadata({ examples: ['https://portainer.io/img/logo.svg'] }),
    ),
    Note: v.pipe(
      v.string(),
      v.description('A note that will be displayed in the UI. Supports HTML content'),
      v.metadata({ examples: ['This is my <b>custom</b> template'] }),
    ),
    Platform: v.pipe(
      PortainerCustomTemplatePlatformSchema,
      v.description(
        "Platform associated to the template.\nValid values are: 1 - 'linux', 2 - 'windows'",
      ),
      v.metadata({ examples: [1] }),
    ),
    ProjectPath: v.pipe(
      v.string(),
      v.description('Path on disk to the repository hosting the Stack file'),
      v.metadata({ examples: ['/data/custom_template/3'] }),
    ),
    ResourceControl: PortainerResourceControlSchema,
    Title: v.pipe(
      v.string(),
      v.description('Title of the template'),
      v.metadata({ examples: ['Nginx'] }),
    ),
    Type: v.pipe(
      PortainerStackTypeSchema,
      v.description('Type of created stack:\n* 1 - swarm\n* 2 - compose\n* 3 - kubernetes'),
      v.metadata({ examples: [1] }),
    ),
    Variables: v.array(PortainerCustomTemplateVariableDefinitionSchema),
    artifact: PortainerArtifactSchema,
  }),
)

export type PortainerCustomTemplate = v.InferOutput<typeof PortainerCustomTemplateSchema>

export const PortainerDockerSnapshotRawSchema = v.object({})

export type PortainerDockerSnapshotRaw = v.InferOutput<typeof PortainerDockerSnapshotRawSchema>

export const PortainerDockerSnapshotSchema = v.object({
  ContainerCount: v.pipe(v.number(), v.integer()),
  DiagnosticsData: v.optional(PortainerDiagnosticsDataSchema),
  DockerSnapshotRaw: v.optional(PortainerDockerSnapshotRawSchema),
  DockerVersion: v.string(),
  GpuUseAll: v.boolean(),
  GpuUseList: v.optional(v.array(v.string())),
  HealthyContainerCount: v.pipe(v.number(), v.integer()),
  ImageCount: v.pipe(v.number(), v.integer()),
  IsPodman: v.boolean(),
  NodeCount: v.pipe(v.number(), v.integer()),
  PerformanceMetrics: v.optional(PortainerPerformanceMetricsSchema),
  RunningContainerCount: v.pipe(v.number(), v.integer()),
  ServiceCount: v.pipe(v.number(), v.integer()),
  StackCount: v.pipe(v.number(), v.integer()),
  StoppedContainerCount: v.pipe(v.number(), v.integer()),
  Swarm: v.boolean(),
  Time: v.pipe(v.number(), v.integer()),
  TotalCPU: v.pipe(v.number(), v.integer()),
  TotalMemory: v.pipe(v.number(), v.integer()),
  UnhealthyContainerCount: v.pipe(v.number(), v.integer()),
  VolumeCount: v.pipe(v.number(), v.integer()),
})

export type PortainerDockerSnapshot = v.InferOutput<typeof PortainerDockerSnapshotSchema>

export const PortainerEcrDataSchema = v.partial(
  v.object({ Region: v.pipe(v.string(), v.metadata({ examples: ['ap-southeast-2'] })) }),
)

export type PortainerEcrData = v.InferOutput<typeof PortainerEcrDataSchema>

export const PortainerEdgeSchema = v.partial(
  v.object({
    AsyncMode: v.pipe(
      v.boolean(),
      v.description('Deprecated 2.18'),
      v.metadata({ examples: [false] }),
    ),
    CommandInterval: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The command list interval for edge agent - used in edge async mode (in seconds)',
      ),
      v.metadata({ examples: [5] }),
    ),
    PingInterval: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ping interval for edge agent - used in edge async mode (in seconds)'),
      v.metadata({ examples: [5] }),
    ),
    SnapshotInterval: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The snapshot interval for edge agent - used in edge async mode (in seconds)'),
      v.metadata({ examples: [5] }),
    ),
  }),
)

export type PortainerEdge = v.InferOutput<typeof PortainerEdgeSchema>

export const RoarRoarPortainerEndpointIDSchema = v.object({})

export type RoarRoarPortainerEndpointID = v.InferOutput<typeof RoarRoarPortainerEndpointIDSchema>

export const PortainerEdgeGroupSchema = v.partial(
  v.object({
    Dynamic: v.boolean(),
    EndpointIds: RoarRoarPortainerEndpointIDSchema,
    Endpoints: v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('Deprecated: only used for API responses'),
    ),
    Id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('EdgeGroup Identifier'),
      v.metadata({ examples: [1] }),
    ),
    Name: v.string(),
    PartialMatch: v.boolean(),
    TagIds: v.array(v.pipe(v.number(), v.integer())),
  }),
)

export type PortainerEdgeGroup = v.InferOutput<typeof PortainerEdgeGroupSchema>

export const PortainerEdgeJobEndpointMetaSchema = v.partial(
  v.object({ CollectLogs: v.boolean(), LogsStatus: PortainerEdgeJobLogsStatusSchema }),
)

export type PortainerEdgeJobEndpointMeta = v.InferOutput<typeof PortainerEdgeJobEndpointMetaSchema>

export const PortainerEdgeJobSchema = v.partial(
  v.object({
    Created: v.pipe(v.number(), v.integer()),
    CronExpression: v.string(),
    EdgeGroups: v.array(v.pipe(v.number(), v.integer())),
    Endpoints: v.record(v.string(), PortainerEdgeJobEndpointMetaSchema),
    GroupLogsCollection: v.pipe(
      v.record(v.string(), PortainerEdgeJobEndpointMetaSchema),
      v.description('Field used for log collection of Endpoints belonging to EdgeGroups'),
    ),
    Id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('EdgeJob Identifier'),
      v.metadata({ examples: [1] }),
    ),
    Name: v.string(),
    Recurring: v.boolean(),
    ScriptPath: v.string(),
    Version: v.pipe(v.number(), v.integer()),
  }),
)

export type PortainerEdgeJob = v.InferOutput<typeof PortainerEdgeJobSchema>

export const PortainerStackDeploymentInfoSchema = v.partial(
  v.object({
    AdditionalFiles: v.pipe(
      v.array(v.string()),
      v.description('AdditionalFiles are the additional files used for deploying the stack'),
    ),
    ConfigFilePath: v.pipe(
      v.string(),
      v.description(
        'ConfigFilePath is the path to the config file in the git repository used for deploying the stack',
      ),
    ),
    ConfigHash: v.pipe(
      v.string(),
      v.description(
        'ConfigHash is the commit hash of the git repository used for deploying the stack',
      ),
    ),
    FileVersion: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('FileVersion is the version of the stack file, used to detect changes'),
    ),
    ReferenceName: v.pipe(
      v.string(),
      v.description('ReferenceName is the git reference (branch/tag) used for deploying the stack'),
    ),
    RepositoryURL: v.pipe(
      v.string(),
      v.description('RepositoryURL is the git repository URL used for deploying the stack'),
    ),
    SourceID: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('SourceID is the Source used for deploying the stack'),
    ),
    Version: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Version is the version of the stack and also is the deployed version in edge agent',
      ),
    ),
  }),
)

export type PortainerStackDeploymentInfo = v.InferOutput<typeof PortainerStackDeploymentInfoSchema>

export const PortainerEdgeStackStatusDetailsSchema = v.partial(
  v.object({
    Acknowledged: v.boolean(),
    Error: v.boolean(),
    ImagesPulled: v.boolean(),
    Ok: v.boolean(),
    Pending: v.boolean(),
    RemoteUpdateSuccess: v.boolean(),
    Remove: v.boolean(),
  }),
)

export type PortainerEdgeStackStatusDetails = v.InferOutput<
  typeof PortainerEdgeStackStatusDetailsSchema
>

export const PortainerEdgeStackDeploymentStatusSchema = v.partial(
  v.object({
    Error: v.string(),
    RollbackTo: v.pipe(v.pipe(v.number(), v.integer()), v.description('EE only feature')),
    Time: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Type: PortainerEdgeStackStatusTypeSchema,
    Version: v.pipe(v.number(), v.integer()),
  }),
)

export type PortainerEdgeStackDeploymentStatus = v.InferOutput<
  typeof PortainerEdgeStackDeploymentStatusSchema
>

export const PortainerEdgeStackStatusSchema = v.partial(
  v.object({
    DeploymentInfo: v.pipe(PortainerStackDeploymentInfoSchema, v.description('EE only feature')),
    Details: v.pipe(PortainerEdgeStackStatusDetailsSchema, v.description('Deprecated')),
    EndpointID: v.pipe(v.number(), v.integer()),
    Error: v.pipe(v.string(), v.description('Deprecated')),
    ReadyRePullImage: v.pipe(
      v.boolean(),
      v.description(
        'ReadyRePullImage is a flag to indicate whether the auto update is trigger to re-pull image',
      ),
    ),
    Status: v.array(PortainerEdgeStackDeploymentStatusSchema),
    Type: v.pipe(PortainerEdgeStackStatusTypeSchema, v.description('Deprecated')),
  }),
)

export type PortainerEdgeStackStatus = v.InferOutput<typeof PortainerEdgeStackStatusSchema>

export const PortainerEdgeStackSchema = v.partial(
  v.object({
    CreatedBy: v.pipe(
      v.string(),
      v.description('The username which created this stack'),
      v.metadata({ examples: ['admin'] }),
    ),
    CreatedByUserId: v.pipe(
      v.string(),
      v.description('The username id which created this stack'),
      v.metadata({ examples: ['1'] }),
    ),
    CreationDate: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('StatusArray    map[EndpointID][]EdgeStackStatus `json:"StatusArray"`'),
    ),
    DeploymentType: PortainerEdgeStackDeploymentTypeSchema,
    EdgeGroups: v.array(v.pipe(v.number(), v.integer())),
    EntryPoint: v.string(),
    Id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('EdgeStack Identifier'),
      v.metadata({ examples: [1] }),
    ),
    ManifestPath: v.string(),
    Name: v.string(),
    NumDeployments: v.pipe(v.number(), v.integer()),
    ProjectPath: v.string(),
    Status: v.record(v.string(), PortainerEdgeStackStatusSchema),
    UseManifestNamespaces: v.pipe(
      v.boolean(),
      v.description("Uses the manifest's namespaces instead of the default one"),
    ),
    Version: v.pipe(v.number(), v.integer()),
  }),
)

export type PortainerEdgeStack = v.InferOutput<typeof PortainerEdgeStackSchema>

export const PortainerEnvironmentAgentDataSchema = v.partial(
  v.object({ Version: v.pipe(v.string(), v.metadata({ examples: ['1.0.0'] })) }),
)

export type PortainerEnvironmentAgentData = v.InferOutput<
  typeof PortainerEnvironmentAgentDataSchema
>

export const PortainerEnvironmentEdgeSettingsSchema = v.object({
  AsyncMode: v.pipe(
    v.boolean(),
    v.description('Whether the device has been started in edge async mode'),
  ),
  CommandInterval: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The command list interval for edge agent - used in edge async mode [seconds]'),
    v.metadata({ examples: [60] }),
  ),
  PingInterval: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The ping interval for edge agent - used in edge async mode [seconds]'),
    v.metadata({ examples: [60] }),
  ),
  SnapshotInterval: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The snapshot interval for edge agent - used in edge async mode [seconds]'),
    v.metadata({ examples: [60] }),
  ),
})

export type PortainerEnvironmentEdgeSettings = v.InferOutput<
  typeof PortainerEnvironmentEdgeSettingsSchema
>

export const PortainerEndpointSecuritySettingsSchema = v.object({
  allowBindMountsForRegularUsers: v.pipe(
    v.boolean(),
    v.description(
      'Whether non-administrator should be able to use bind mounts when creating containers',
    ),
    v.metadata({ examples: [false] }),
  ),
  allowContainerCapabilitiesForRegularUsers: v.pipe(
    v.boolean(),
    v.description('Whether non-administrator should be able to use container capabilities'),
    v.metadata({ examples: [true] }),
  ),
  allowDeviceMappingForRegularUsers: v.pipe(
    v.boolean(),
    v.description('Whether non-administrator should be able to use device mapping'),
    v.metadata({ examples: [true] }),
  ),
  allowHostNamespaceForRegularUsers: v.pipe(
    v.boolean(),
    v.description('Whether non-administrator should be able to use the host pid'),
    v.metadata({ examples: [true] }),
  ),
  allowPrivilegedModeForRegularUsers: v.pipe(
    v.boolean(),
    v.description(
      'Whether non-administrator should be able to use privileged mode when creating containers',
    ),
    v.metadata({ examples: [false] }),
  ),
  allowSecurityOptForRegularUsers: v.pipe(
    v.boolean(),
    v.description('Whether non-administrator should be able to use security-opt settings'),
    v.metadata({ examples: [true] }),
  ),
  allowStackManagementForRegularUsers: v.pipe(
    v.boolean(),
    v.description('Whether non-administrator should be able to manage stacks'),
    v.metadata({ examples: [true] }),
  ),
  allowSysctlSettingForRegularUsers: v.pipe(
    v.boolean(),
    v.description('Whether non-administrator should be able to use sysctl settings'),
    v.metadata({ examples: [true] }),
  ),
  allowVolumeBrowserForRegularUsers: v.pipe(
    v.boolean(),
    v.description('Whether non-administrator should be able to browse volumes'),
    v.metadata({ examples: [true] }),
  ),
  enableHostManagementFeatures: v.pipe(
    v.boolean(),
    v.description('Whether host management features are enabled'),
    v.metadata({ examples: [true] }),
  ),
})

export type PortainerEndpointSecuritySettings = v.InferOutput<
  typeof PortainerEndpointSecuritySettingsSchema
>

export const PortainerEndpointStatusSchema = v.union([v.literal(0), v.literal(1), v.literal(2)])

export type PortainerEndpointStatus = v.InferOutput<typeof PortainerEndpointStatusSchema>

export const PortainerEndpointSchema = v.object({
  Agent: PortainerEnvironmentAgentDataSchema,
  AzureCredentials: v.optional(PortainerAzureCredentialsSchema),
  ComposeSyntaxMaxVersion: v.pipe(
    v.string(),
    v.description('Maximum version of docker-compose'),
    v.metadata({ examples: ['3.8'] }),
  ),
  ContainerEngine: v.pipe(
    v.string(),
    v.description(
      "ContainerEngine represents the container engine type. This can be 'docker' or 'podman' when interacting directly with these environments, otherwise '' for kubernetes environments.",
    ),
    v.metadata({ examples: ['docker'] }),
  ),
  Edge: PortainerEnvironmentEdgeSettingsSchema,
  EdgeCheckinInterval: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The check in interval for edge agent (in seconds)'),
    v.metadata({ examples: [5] }),
  ),
  EdgeID: v.optional(
    v.pipe(
      v.string(),
      v.description('The identifier of the edge agent associated with this environment(endpoint)'),
    ),
  ),
  EdgeKey: v.pipe(v.string(), v.description('The key which is used to map the agent to Portainer')),
  EnableGPUManagement: v.optional(v.boolean()),
  Gpus: v.optional(v.array(PortainerPairSchema)),
  GroupId: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Environment(Endpoint) group identifier'),
    v.metadata({ examples: [1] }),
  ),
  Heartbeat: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Heartbeat indicates the heartbeat status of an edge environment'),
      v.metadata({ examples: [true] }),
    ),
  ),
  Id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Environment(Endpoint) Identifier'),
    v.metadata({ examples: [1] }),
  ),
  Kubernetes: v.pipe(PortainerKubernetesDataSchema, v.description('Associated Kubernetes data')),
  LastCheckInDate: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('LastCheckInDate mark last check-in date on checkin'),
  ),
  Name: v.pipe(
    v.string(),
    v.description('Environment(Endpoint) name'),
    v.metadata({ examples: ['my-environment'] }),
  ),
  PublicURL: v.pipe(
    v.string(),
    v.description('URL or IP address where exposed containers will be reachable'),
    v.metadata({ examples: ['docker.mydomain.tld:2375'] }),
  ),
  SecuritySettings: v.pipe(
    PortainerEndpointSecuritySettingsSchema,
    v.description('Environment(Endpoint) specific security settings'),
  ),
  Snapshots: v.optional(
    v.pipe(v.array(PortainerDockerSnapshotSchema), v.description('List of snapshots')),
  ),
  Status: v.optional(
    v.pipe(
      PortainerEndpointStatusSchema,
      v.description(
        'The status of the environment(endpoint) (1 - up, 2 - down, 3 - provisioning, 4 - error)',
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  TLSConfig: PortainerTLSConfigurationSchema,
  TagIds: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('List of tag identifiers to which this environment(endpoint) is associated'),
    ),
  ),
  TeamAccessPolicies: v.optional(
    v.pipe(
      PortainerTeamAccessPoliciesSchema,
      v.description('List of team identifiers authorized to connect to this environment(endpoint)'),
    ),
  ),
  Type: v.pipe(
    PortainerEndpointTypeSchema,
    v.description(
      'Environment(Endpoint) environment(endpoint) type. 1 for a Docker environment(endpoint), 2 for an agent on Docker environment(endpoint) or 3 for an Azure environment(endpoint).',
    ),
    v.metadata({ examples: [1] }),
  ),
  URL: v.pipe(
    v.string(),
    v.description('URL or IP address of the Docker host associated to this environment(endpoint)'),
    v.metadata({ examples: ['docker.mydomain.tld:2375'] }),
  ),
  UserAccessPolicies: v.optional(
    v.pipe(
      PortainerUserAccessPoliciesSchema,
      v.description('List of user identifiers authorized to connect to this environment(endpoint)'),
    ),
  ),
  UserTrusted: v.optional(
    v.pipe(v.boolean(), v.description('Whether the device has been trusted or not by the user')),
  ),
})

export type PortainerEndpoint = v.InferOutput<typeof PortainerEndpointSchema>

export const PortainerEndpointGroupSchema = v.object({
  Description: v.pipe(
    v.string(),
    v.description('Description associated to the environment(endpoint) group'),
    v.metadata({ examples: ['Environment(Endpoint) group description'] }),
  ),
  Id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Environment(Endpoint) group Identifier'),
    v.metadata({ examples: [1] }),
  ),
  Name: v.pipe(
    v.string(),
    v.description('Environment(Endpoint) group name'),
    v.metadata({ examples: ['my-environment-group'] }),
  ),
  TagIds: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('List of tags associated to this environment(endpoint) group'),
    ),
  ),
  TeamAccessPolicies: v.optional(PortainerTeamAccessPoliciesSchema),
  UserAccessPolicies: v.optional(PortainerUserAccessPoliciesSchema),
})

export type PortainerEndpointGroup = v.InferOutput<typeof PortainerEndpointGroupSchema>

export const PortainerGithubRegistryDataSchema = v.partial(
  v.object({ OrganisationName: v.string(), UseOrganisation: v.boolean() }),
)

export type PortainerGithubRegistryData = v.InferOutput<typeof PortainerGithubRegistryDataSchema>

export const PortainerGitlabRegistryDataSchema = v.partial(
  v.object({
    InstanceURL: v.string(),
    ProjectId: v.pipe(v.number(), v.integer()),
    ProjectPath: v.string(),
  }),
)

export type PortainerGitlabRegistryData = v.InferOutput<typeof PortainerGitlabRegistryDataSchema>

export const PortainerGlobalDeploymentOptionsSchema = v.partial(
  v.object({ hideStacksFunctionality: v.pipe(v.boolean(), v.metadata({ examples: [false] })) }),
)

export type PortainerGlobalDeploymentOptions = v.InferOutput<
  typeof PortainerGlobalDeploymentOptionsSchema
>

export const PortainerHelmUserRepositorySchema = v.partial(
  v.object({
    Id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Membership Identifier'),
      v.metadata({ examples: [1] }),
    ),
    URL: v.pipe(
      v.string(),
      v.description('Helm repository URL'),
      v.metadata({ examples: ['https://charts.bitnami.com/bitnami'] }),
    ),
    UserId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('User identifier'),
      v.metadata({ examples: [1] }),
    ),
  }),
)

export type PortainerHelmUserRepository = v.InferOutput<typeof PortainerHelmUserRepositorySchema>

export const PortainerInternalAuthSettingsSchema = v.partial(
  v.object({ RequiredPasswordLength: v.pipe(v.number(), v.integer()) }),
)

export type PortainerInternalAuthSettings = v.InferOutput<
  typeof PortainerInternalAuthSettingsSchema
>

export const PortainerK8sNamespaceInfoSchema = v.partial(
  v.object({
    Annotations: v.record(v.string(), v.string()),
    CreationDate: v.string(),
    Id: v.string(),
    IsDefault: v.boolean(),
    IsSystem: v.boolean(),
    Name: v.string(),
    NamespaceOwner: v.string(),
    ResourceQuota: V1ResourceQuotaSchema,
    Status: V1NamespaceStatusSchema,
    UnhealthyEventCount: v.pipe(v.number(), v.integer()),
  }),
)

export type PortainerK8sNamespaceInfo = v.InferOutput<typeof PortainerK8sNamespaceInfoSchema>

export const PortainerK8sNodeLimitsSchema = v.partial(
  v.object({ CPU: v.pipe(v.number(), v.integer()), Memory: v.pipe(v.number(), v.integer()) }),
)

export type PortainerK8sNodeLimits = v.InferOutput<typeof PortainerK8sNodeLimitsSchema>

export const PortainerK8sNodesLimitsSchema = v.record(v.string(), PortainerK8sNodeLimitsSchema)

export type PortainerK8sNodesLimits = v.InferOutput<typeof PortainerK8sNodesLimitsSchema>

export const PortainerMembershipRoleSchema = v.union([v.literal(0), v.literal(1), v.literal(2)])

export type PortainerMembershipRole = v.InferOutput<typeof PortainerMembershipRoleSchema>

export const PortainerOAuthSettingsSchema = v.partial(
  v.object({
    AccessTokenURI: v.string(),
    AuthStyle: Oauth2AuthStyleSchema,
    AuthorizationURI: v.string(),
    ClientID: v.string(),
    ClientSecret: v.string(),
    DefaultTeamID: v.pipe(v.number(), v.integer()),
    KubeSecretKey: v.array(v.pipe(v.number(), v.integer())),
    LogoutURI: v.string(),
    OAuthAutoCreateUsers: v.boolean(),
    RedirectURI: v.string(),
    ResourceURI: v.string(),
    SSO: v.boolean(),
    Scopes: v.string(),
    UserIdentifier: v.string(),
  }),
)

export type PortainerOAuthSettings = v.InferOutput<typeof PortainerOAuthSettingsSchema>

export const PortainerQuayRegistryDataSchema = v.partial(
  v.object({ OrganisationName: v.string(), UseOrganisation: v.boolean() }),
)

export type PortainerQuayRegistryData = v.InferOutput<typeof PortainerQuayRegistryDataSchema>

export const PortainerRegistryTypeSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
  v.literal(3),
  v.literal(4),
  v.literal(5),
  v.literal(6),
  v.literal(7),
  v.literal(8),
])

export type PortainerRegistryType = v.InferOutput<typeof PortainerRegistryTypeSchema>

export const PortainerRegistryManagementConfigurationSchema = v.partial(
  v.object({
    AccessToken: v.string(),
    AccessTokenExpiry: v.pipe(v.number(), v.integer()),
    Authentication: v.boolean(),
    Ecr: PortainerEcrDataSchema,
    Password: v.string(),
    TLSConfig: PortainerTLSConfigurationSchema,
    Type: PortainerRegistryTypeSchema,
    Username: v.string(),
  }),
)

export type PortainerRegistryManagementConfiguration = v.InferOutput<
  typeof PortainerRegistryManagementConfigurationSchema
>

export const PortainerRegistryAccessPoliciesSchema = v.partial(
  v.object({
    Namespaces: v.pipe(
      v.array(v.string()),
      v.description(
        'Kubernetes specific fields (with kubernetes, namespaces have access to a registry, if users/teams have access to the same namespace, they have access to the registry)',
      ),
    ),
    TeamAccessPolicies: PortainerTeamAccessPoliciesSchema,
    UserAccessPolicies: v.pipe(
      PortainerUserAccessPoliciesSchema,
      v.description('Docker specific fields (with docker, users/teams have access to a registry)'),
    ),
  }),
)

export type PortainerRegistryAccessPolicies = v.InferOutput<
  typeof PortainerRegistryAccessPoliciesSchema
>

export const PortainerRegistryAccessesSchema = v.record(
  v.string(),
  PortainerRegistryAccessPoliciesSchema,
)

export type PortainerRegistryAccesses = v.InferOutput<typeof PortainerRegistryAccessesSchema>

export const PortainerRegistrySchema = v.partial(
  v.object({
    AccessToken: v.pipe(v.string(), v.description('Stores temporary access token')),
    AccessTokenExpiry: v.pipe(v.number(), v.integer()),
    Authentication: v.pipe(
      v.boolean(),
      v.description('Is authentication against this registry enabled'),
      v.metadata({ examples: [true] }),
    ),
    AuthorizedTeams: v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('Deprecated in DBVersion == 18'),
    ),
    AuthorizedUsers: v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('Deprecated in DBVersion == 18'),
    ),
    BaseURL: v.pipe(
      v.string(),
      v.description('Base URL, introduced for ProGet registry'),
      v.metadata({ examples: ['registry.mydomain.tld:2375'] }),
    ),
    Ecr: PortainerEcrDataSchema,
    Github: PortainerGithubRegistryDataSchema,
    Gitlab: PortainerGitlabRegistryDataSchema,
    Id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Registry Identifier'),
      v.metadata({ examples: [1] }),
    ),
    ManagementConfiguration: PortainerRegistryManagementConfigurationSchema,
    Name: v.pipe(
      v.string(),
      v.description('Registry Name'),
      v.metadata({ examples: ['my-registry'] }),
    ),
    Password: v.pipe(
      v.string(),
      v.description('Password or SecretAccessKey used to authenticate against this registry'),
      v.metadata({ examples: ['registry_password'] }),
    ),
    Quay: PortainerQuayRegistryDataSchema,
    RegistryAccesses: PortainerRegistryAccessesSchema,
    TeamAccessPolicies: v.pipe(
      PortainerTeamAccessPoliciesSchema,
      v.description('Deprecated in DBVersion == 31'),
    ),
    Type: v.pipe(
      PortainerRegistryTypeSchema,
      v.description(
        'Registry Type (1 - Quay, 2 - Azure, 3 - Custom, 4 - Gitlab, 5 - ProGet, 6 - DockerHub, 7 - ECR)',
      ),
    ),
    URL: v.pipe(
      v.string(),
      v.description('URL or IP address of the Docker registry'),
      v.metadata({ examples: ['registry.mydomain.tld:2375'] }),
    ),
    UserAccessPolicies: v.pipe(
      PortainerUserAccessPoliciesSchema,
      v.description('Deprecated fields\nDeprecated in DBVersion == 31'),
    ),
    Username: v.pipe(
      v.string(),
      v.description('Username or AccessKeyID used to authenticate against this registry'),
      v.metadata({ examples: ['registry user'] }),
    ),
  }),
)

export type PortainerRegistry = v.InferOutput<typeof PortainerRegistrySchema>

export const PortainerRoleSchema = v.partial(
  v.object({
    Authorizations: v.pipe(
      PortainerAuthorizationsSchema,
      v.description('Authorizations associated to a role'),
    ),
    Description: v.pipe(
      v.string(),
      v.description('Role description'),
      v.metadata({ examples: ['Read-only access of all resources in an environment(endpoint)'] }),
    ),
    Id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Role Identifier'),
      v.metadata({ examples: [1] }),
    ),
    Name: v.pipe(v.string(), v.description('Role name'), v.metadata({ examples: ['HelpDesk'] })),
    Priority: v.pipe(v.number(), v.integer()),
  }),
)

export type PortainerRole = v.InferOutput<typeof PortainerRoleSchema>

export const PortainerSSLSettingsSchema = v.partial(
  v.object({
    certPath: v.string(),
    httpEnabled: v.boolean(),
    keyPath: v.string(),
    selfSigned: v.boolean(),
  }),
)

export type PortainerSSLSettings = v.InferOutput<typeof PortainerSSLSettingsSchema>

export const PortainerSettingsSchema = v.partial(
  v.object({
    AgentSecret: v.pipe(v.string(), v.description('Container environment parameter AGENT_SECRET')),
    AllowBindMountsForRegularUsers: v.boolean(),
    AllowContainerCapabilitiesForRegularUsers: v.boolean(),
    AllowDeviceMappingForRegularUsers: v.boolean(),
    AllowHostNamespaceForRegularUsers: v.boolean(),
    AllowPrivilegedModeForRegularUsers: v.boolean(),
    AllowStackManagementForRegularUsers: v.boolean(),
    AllowVolumeBrowserForRegularUsers: v.boolean(),
    AuthenticationMethod: v.pipe(
      PortainerAuthenticationMethodSchema,
      v.description(
        'Active authentication method for the Portainer instance. Valid values are: 1 for internal, 2 for LDAP, or 3 for oauth',
      ),
      v.metadata({ examples: [1] }),
    ),
    BlackListedLabels: v.pipe(
      v.array(PortainerPairSchema),
      v.description(
        'A list of label name & value that will be used to hide containers when querying containers',
      ),
    ),
    DisplayDonationHeader: v.pipe(v.boolean(), v.description('Deprecated fields')),
    DisplayExternalContributors: v.boolean(),
    Edge: PortainerEdgeSchema,
    EdgeAgentCheckinInterval: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The default check in interval for edge agent (in seconds)'),
      v.metadata({ examples: [5] }),
    ),
    EdgePortainerUrl: v.pipe(
      v.string(),
      v.description('EdgePortainerURL is the URL that is exposed to edge agents'),
    ),
    EnableEdgeComputeFeatures: v.pipe(
      v.boolean(),
      v.description('Whether edge compute features are enabled'),
    ),
    EnableHostManagementFeatures: v.pipe(v.boolean(), v.description('Deprecated fields v26')),
    EnforceEdgeID: v.pipe(
      v.boolean(),
      v.description('EnforceEdgeID makes Portainer store the Edge ID instead of accepting anyone'),
      v.metadata({ examples: [false] }),
    ),
    FeatureFlagSettings: v.record(v.string(), v.boolean()),
    ForceSecureCookies: v.pipe(
      v.boolean(),
      v.description(
        'ForceSecureCookies forces the Secure attribute on auth cookies regardless of detected scheme.\nEnable when Portainer runs behind a TLS-terminating proxy.',
      ),
      v.metadata({ examples: [false] }),
    ),
    GlobalDeploymentOptions: v.pipe(
      PortainerGlobalDeploymentOptionsSchema,
      v.description('Deployment options for encouraging git ops workflows'),
    ),
    HelmRepositoryURL: v.pipe(
      v.string(),
      v.description('Helm repository URL, defaults to "https://charts.bitnami.com/bitnami"'),
      v.metadata({ examples: ['https://charts.bitnami.com/bitnami'] }),
    ),
    InternalAuthSettings: PortainerInternalAuthSettingsSchema,
    IsDockerDesktopExtension: v.boolean(),
    KubeconfigExpiry: v.pipe(
      v.string(),
      v.description('The expiry of a Kubeconfig'),
      v.metadata({ examples: ['24h'] }),
    ),
    KubectlShellImage: v.pipe(
      v.string(),
      v.description('KubectlImage, defaults to portainer/kubectl-shell'),
      v.metadata({ examples: ['portainer/kubectl-shell'] }),
    ),
    LDAPSettings: PortainerLDAPSettingsSchema,
    LogoURL: v.pipe(
      v.string(),
      v.description(
        'URL to a logo that will be displayed on the login page as well as on top of the sidebar. Will use default Portainer logo when value is empty string',
      ),
      v.metadata({ examples: ['https://mycompany.mydomain.tld/logo.png'] }),
    ),
    OAuthSettings: PortainerOAuthSettingsSchema,
    SnapshotInterval: v.pipe(
      v.string(),
      v.description('The interval in which environment(endpoint) snapshots are created'),
      v.metadata({ examples: ['5m'] }),
    ),
    TemplatesURL: v.pipe(
      v.string(),
      v.description(
        'URL to the templates that will be displayed in the UI when navigating to App Templates',
      ),
      v.metadata({
        examples: ['https://raw.githubusercontent.com/portainer/templates/master/templates.json'],
      }),
    ),
    TrustOnFirstConnect: v.pipe(
      v.boolean(),
      v.description(
        'TrustOnFirstConnect makes Portainer accepting edge agent connection by default',
      ),
      v.metadata({ examples: [false] }),
    ),
    UserSessionTimeout: v.pipe(
      v.string(),
      v.description('The duration of a user session'),
      v.metadata({ examples: ['5m'] }),
    ),
  }),
)

export type PortainerSettings = v.InferOutput<typeof PortainerSettingsSchema>

export const PortainerSourceTypeSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
  v.literal(3),
])

export type PortainerSourceType = v.InferOutput<typeof PortainerSourceTypeSchema>

export const PortainerSourceSchema = v.partial(
  v.object({
    administratorsOnly: v.boolean(),
    git: GittypesGitSourceSchema,
    helm: PortainerHelmConfigSchema,
    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    interval: v.pipe(v.string(), v.metadata({ examples: ['5m'] })),
    lastSync: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1587399600] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['my-source'] })),
    ownerID: v.pipe(v.number(), v.integer()),
    public: v.boolean(),
    registry: PortainerRegistrySchema,
    status: PortainerSourceStatusSchema,
    statusError: v.string(),
    teamAccesses: v.array(v.pipe(v.number(), v.integer())),
    type: v.pipe(PortainerSourceTypeSchema, v.metadata({ examples: [1] })),
    userAccesses: v.array(v.pipe(v.number(), v.integer())),
  }),
)

export type PortainerSource = v.InferOutput<typeof PortainerSourceSchema>

export const PortainerStackStatusSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
  v.literal(3),
  v.literal(4),
])

export type PortainerStackStatus = v.InferOutput<typeof PortainerStackStatusSchema>

export const PortainerStackDeploymentStatusSchema = v.partial(
  v.object({
    Message: v.pipe(v.string(), v.description('populated on Error entries')),
    Status: PortainerStackStatusSchema,
    Time: v.pipe(v.number(), v.integer()),
  }),
)

export type PortainerStackDeploymentStatus = v.InferOutput<
  typeof PortainerStackDeploymentStatusSchema
>

export const PortainerStackOptionSchema = v.partial(
  v.object({
    HelmAtomic: v.pipe(
      v.boolean(),
      v.description(
        'Enable atomic rollback on failure (Helm --atomic flag for Kubernetes Helm stacks)',
      ),
      v.metadata({ examples: [false] }),
    ),
    Prune: v.pipe(
      v.boolean(),
      v.description('Prune services that are no longer referenced'),
      v.metadata({ examples: [false] }),
    ),
  }),
)

export type PortainerStackOption = v.InferOutput<typeof PortainerStackOptionSchema>

export const PortainerStackSchema = v.partial(
  v.object({
    AdditionalFiles: v.pipe(
      v.array(v.string()),
      v.description('Only applies when deploying stack with multiple files'),
    ),
    AutoUpdate: v.pipe(
      PortainerAutoUpdateSettingsSchema,
      v.description('The GitOps update settings of a git stack'),
    ),
    CreatedBy: v.pipe(
      v.string(),
      v.description('The username which created this stack'),
      v.metadata({ examples: ['admin'] }),
    ),
    CreationDate: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The date in unix time when stack was created'),
      v.metadata({ examples: [1587399600] }),
    ),
    CurrentDeploymentInfo: v.pipe(
      PortainerStackDeploymentInfoSchema,
      v.description(
        'CurrentDeploymentInfo records the git repository state at the time of the last actual deployment.',
      ),
    ),
    DeploymentStartStatus: v.pipe(
      PortainerStackStatusSchema,
      v.description(
        'DeploymentStartStatus is the stack status captured when the current\ndeployment starts. It is used by deployment logic during the current\ndeployment attempt and is cleared/replaced when a new deployment begins.',
      ),
      v.metadata({ examples: [1] }),
    ),
    DeploymentStatus: v.pipe(
      v.array(PortainerStackDeploymentStatusSchema),
      v.description(
        'DeploymentStatus records the status progression of the current deployment.\nCleared when a new deployment starts.',
      ),
    ),
    EndpointId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Environment(Endpoint) identifier. Reference the environment(endpoint) that will be used for deployment',
      ),
      v.metadata({ examples: [1] }),
    ),
    EntryPoint: v.pipe(
      v.string(),
      v.description(
        'EntryPoint is the path to the config file relative to the project root.\nNOTE: For git stacks this mirrors GitConfig.ConfigFilePath and the two are kept in sync\nby stackUpdateGit. The deploy command builder (compose_unpacker_cmd_builder) uses this\nfield directly; Kubernetes deploy and git clone operations use GitConfig.ConfigFilePath.',
      ),
      v.metadata({ examples: ['docker-compose.yml'] }),
    ),
    Env: v.pipe(
      v.array(PortainerPairSchema),
      v.description('A list of environment(endpoint) variables used during stack deployment'),
    ),
    FromAppTemplate: v.pipe(
      v.boolean(),
      v.description('Whether the stack is from a app template'),
      v.metadata({ examples: [false] }),
    ),
    GitConfig: v.pipe(
      GittypesRepoConfigSchema,
      v.description(
        'GitConfig is the git repository configuration for git-backed stacks.\nDeprecated: loaded from Source via WorkflowID; kept for DB backwards-compatibility only.\nNon-migration code must not read or write this field; use Source records instead.',
      ),
    ),
    Id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Stack Identifier'),
      v.metadata({ examples: [1] }),
    ),
    Name: v.pipe(v.string(), v.description('Stack name'), v.metadata({ examples: ['myStack'] })),
    Namespace: v.pipe(
      v.string(),
      v.description('Kubernetes namespace if stack is a kube application'),
      v.metadata({ examples: ['default'] }),
    ),
    Option: v.pipe(PortainerStackOptionSchema, v.description('The stack deployment option')),
    ProjectPath: v.pipe(
      v.string(),
      v.description('Path on disk to the repository hosting the Stack file'),
      v.metadata({ examples: ['/data/compose/myStack_jpofkc0i9uo9wtx1zesuk649w'] }),
    ),
    ResourceControl: PortainerResourceControlSchema,
    Status: v.pipe(
      PortainerStackStatusSchema,
      v.description('Stack status (1 - active, 2 - inactive, 3 - deploying, 4 - error)'),
      v.metadata({ examples: [1] }),
    ),
    SwarmId: v.pipe(
      v.string(),
      v.description('Cluster identifier of the Swarm cluster where the stack is deployed'),
      v.metadata({ examples: ['jpofkc0i9uo9wtx1zesuk649w'] }),
    ),
    Type: v.pipe(
      PortainerStackTypeSchema,
      v.description('Stack type. 1 for a Swarm stack, 2 for a Compose stack'),
      v.metadata({ examples: [2] }),
    ),
    UpdateDate: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The date in unix time when stack was last updated'),
      v.metadata({ examples: [1587399600] }),
    ),
    UpdatedBy: v.pipe(
      v.string(),
      v.description('The username which last updated this stack'),
      v.metadata({ examples: ['bob'] }),
    ),
    WorkflowID: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('WorkflowID is the ID of the Workflow that owns the Source for this stack.'),
    ),
  }),
)

export type PortainerStack = v.InferOutput<typeof PortainerStackSchema>

export const PortainerTagSchema = v.partial(
  v.object({
    EndpointGroups: v.pipe(
      v.record(v.string(), v.boolean()),
      v.description('A set of environment(endpoint) group ids that have this tag'),
    ),
    Endpoints: v.pipe(
      v.record(v.string(), v.boolean()),
      v.description('A set of environment(endpoint) ids that have this tag'),
    ),
    ID: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Tag identifier'),
      v.metadata({ examples: [1] }),
    ),
    Name: v.pipe(v.string(), v.description('Tag name'), v.metadata({ examples: ['org/acme'] })),
  }),
)

export type PortainerTag = v.InferOutput<typeof PortainerTagSchema>

export const PortainerTeamSchema = v.partial(
  v.object({
    DenyPortainerAccess: v.pipe(
      v.boolean(),
      v.description('Whether members of this team are denied access to Portainer itself (EE only)'),
      v.metadata({ examples: [false] }),
    ),
    Id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Team Identifier'),
      v.metadata({ examples: [1] }),
    ),
    Name: v.pipe(v.string(), v.description('Team name'), v.metadata({ examples: ['developers'] })),
  }),
)

export type PortainerTeam = v.InferOutput<typeof PortainerTeamSchema>

export const PortainerTeamMembershipSchema = v.partial(
  v.object({
    Id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Membership Identifier'),
      v.metadata({ examples: [1] }),
    ),
    Role: v.pipe(
      PortainerMembershipRoleSchema,
      v.description('Team role (1 for team leader and 2 for team member)'),
      v.metadata({ examples: [1] }),
    ),
    TeamID: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Team identifier'),
      v.metadata({ examples: [1] }),
    ),
    UserID: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('User identifier'),
      v.metadata({ examples: [1] }),
    ),
  }),
)

export type PortainerTeamMembership = v.InferOutput<typeof PortainerTeamMembershipSchema>

export const PortainerTemplateEnvSelectSchema = v.partial(
  v.object({
    default: v.pipe(
      v.boolean(),
      v.description('Will set this choice as the default choice'),
      v.metadata({ examples: [false] }),
    ),
    text: v.pipe(
      v.string(),
      v.description('Some text that will displayed as a choice'),
      v.metadata({ examples: ['text value'] }),
    ),
    value: v.pipe(
      v.string(),
      v.description('A value that will be associated to the choice'),
      v.metadata({ examples: ['value'] }),
    ),
  }),
)

export type PortainerTemplateEnvSelect = v.InferOutput<typeof PortainerTemplateEnvSelectSchema>

export const PortainerTemplateEnvSchema = v.partial(
  v.object({
    default: v.pipe(
      v.string(),
      v.description('Default value that will be set for the variable'),
      v.metadata({ examples: ['default_value'] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Content of the tooltip that will be generated in the UI'),
      v.metadata({ examples: ['MySQL root account password'] }),
    ),
    label: v.pipe(
      v.string(),
      v.description('Text for the label that will be generated in the UI'),
      v.metadata({ examples: ['Root password'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('name of the environment(endpoint) variable'),
      v.metadata({ examples: ['MYSQL_ROOT_PASSWORD'] }),
    ),
    preset: v.pipe(
      v.boolean(),
      v.description('If set to true, will not generate any input for this variable in the UI'),
      v.metadata({ examples: [false] }),
    ),
    select: v.pipe(
      v.array(PortainerTemplateEnvSelectSchema),
      v.description('A list of name/value that will be used to generate a dropdown in the UI'),
    ),
  }),
)

export type PortainerTemplateEnv = v.InferOutput<typeof PortainerTemplateEnvSchema>

export const PortainerTemplateRepositorySchema = v.partial(
  v.object({
    stackfile: v.pipe(
      v.string(),
      v.description('Path to the stack file inside the git repository'),
      v.metadata({ examples: ['./subfolder/docker-compose.yml'] }),
    ),
    url: v.pipe(
      v.string(),
      v.description(
        'URL of a git repository used to deploy a stack template. Mandatory for a Swarm/Compose stack template',
      ),
      v.metadata({ examples: ['https://github.com/portainer/portainer-compose'] }),
    ),
  }),
)

export type PortainerTemplateRepository = v.InferOutput<typeof PortainerTemplateRepositorySchema>

export const PortainerTemplateTypeSchema = v.union([
  v.literal(0),
  v.literal(1),
  v.literal(2),
  v.literal(3),
])

export type PortainerTemplateType = v.InferOutput<typeof PortainerTemplateTypeSchema>

export const PortainerTemplateVolumeSchema = v.partial(
  v.object({
    bind: v.pipe(v.string(), v.description('Path on the host'), v.metadata({ examples: ['/tmp'] })),
    container: v.pipe(
      v.string(),
      v.description('Path inside the container'),
      v.metadata({ examples: ['/data'] }),
    ),
    readonly: v.pipe(
      v.boolean(),
      v.description('Whether the volume used should be readonly'),
      v.metadata({ examples: [true] }),
    ),
  }),
)

export type PortainerTemplateVolume = v.InferOutput<typeof PortainerTemplateVolumeSchema>

export const PortainerTemplateSchema = v.partial(
  v.object({
    administrator_only: v.pipe(
      v.boolean(),
      v.description('Whether the template should be available to administrators only'),
      v.metadata({ examples: [true] }),
    ),
    categories: v.pipe(
      v.array(v.string()),
      v.description('A list of categories associated to the template'),
      v.metadata({ examples: [['database']] }),
    ),
    command: v.pipe(
      v.string(),
      v.description('The command that will be executed in a container template'),
      v.metadata({ examples: ['ls -lah'] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Description of the template'),
      v.metadata({ examples: ['High performance web server'] }),
    ),
    env: v.pipe(
      v.array(PortainerTemplateEnvSchema),
      v.description(
        'A list of environment(endpoint) variables used during the template deployment',
      ),
    ),
    hostname: v.pipe(
      v.string(),
      v.description('Container hostname'),
      v.metadata({ examples: ['mycontainer'] }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Mandatory container/stack fields\nTemplate Identifier'),
      v.metadata({ examples: [1] }),
    ),
    image: v.pipe(
      v.string(),
      v.description(
        'Mandatory container fields\nImage associated to a container template. Mandatory for a container template',
      ),
      v.metadata({ examples: ['nginx:latest'] }),
    ),
    interactive: v.pipe(
      v.boolean(),
      v.description(
        'Whether the container should be started in\ninteractive mode (-i -t equivalent on the CLI)',
      ),
      v.metadata({ examples: [true] }),
    ),
    labels: v.pipe(v.array(PortainerPairSchema), v.description('Container labels')),
    logo: v.pipe(
      v.string(),
      v.description("URL of the template's logo"),
      v.metadata({ examples: ['https://portainer.io/img/logo.svg'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'Optional stack/container fields\nDefault name for the stack/container to be used on deployment',
      ),
      v.metadata({ examples: ['mystackname'] }),
    ),
    network: v.pipe(
      v.string(),
      v.description(
        'Name of a network that will be used on container deployment if it exists inside the environment(endpoint)',
      ),
      v.metadata({ examples: ['mynet'] }),
    ),
    note: v.pipe(
      v.string(),
      v.description('A note that will be displayed in the UI. Supports HTML content'),
      v.metadata({ examples: ['This is my <b>custom</b> template'] }),
    ),
    platform: v.pipe(
      v.string(),
      v.description(
        "Platform associated to the template.\nValid values are: 'linux', 'windows' or leave empty for multi-platform",
      ),
      v.metadata({ examples: ['linux'] }),
    ),
    ports: v.pipe(
      v.array(v.string()),
      v.description('A list of ports exposed by the container'),
      v.metadata({ examples: [['8080:80/tcp']] }),
    ),
    privileged: v.pipe(
      v.boolean(),
      v.description('Whether the container should be started in privileged mode'),
      v.metadata({ examples: [true] }),
    ),
    registry: v.pipe(
      v.string(),
      v.description(
        'Optional container fields\nThe URL of a registry associated to the image for a container template',
      ),
      v.metadata({ examples: ['quay.io'] }),
    ),
    repository: v.pipe(PortainerTemplateRepositorySchema, v.description('Mandatory stack fields')),
    restart_policy: v.pipe(
      v.string(),
      v.description('Container restart policy'),
      v.metadata({ examples: ['on-failure'] }),
    ),
    stackFile: v.pipe(
      v.string(),
      v.description('Mandatory Edge stack fields\nStack file used for this template'),
    ),
    title: v.pipe(
      v.string(),
      v.description('Title of the template'),
      v.metadata({ examples: ['Nginx'] }),
    ),
    type: v.pipe(
      PortainerTemplateTypeSchema,
      v.description(
        'Template type. Valid values are: 1 (container), 2 (Swarm stack), 3 (Compose stack), 4 (Compose edge stack)',
      ),
      v.metadata({ examples: [1] }),
    ),
    volumes: v.pipe(
      v.array(PortainerTemplateVolumeSchema),
      v.description('A list of volumes used during the container template deployment'),
    ),
  }),
)

export type PortainerTemplate = v.InferOutput<typeof PortainerTemplateSchema>

export const PortainerUserRoleSchema = v.union([v.literal(0), v.literal(1), v.literal(2)])

export type PortainerUserRole = v.InferOutput<typeof PortainerUserRoleSchema>

export const PortainerUserThemeSettingsSchema = v.partial(
  v.object({
    color: v.pipe(
      v.picklist(['dark', 'light', 'highcontrast', 'auto', '']),
      v.description('Color represents the color theme of the UI'),
      v.metadata({ examples: ['dark'] }),
    ),
  }),
)

export type PortainerUserThemeSettings = v.InferOutput<typeof PortainerUserThemeSettingsSchema>

export const PortainerUserSchema = v.object({
  Id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('User Identifier'),
    v.metadata({ examples: [1] }),
  ),
  Role: v.pipe(
    PortainerUserRoleSchema,
    v.description('User role (1 for administrator account and 2 for regular account)'),
    v.metadata({ examples: [1] }),
  ),
  ThemeSettings: v.optional(PortainerUserThemeSettingsSchema),
  TokenIssueAt: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] }))),
  UseCache: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
  Username: v.pipe(v.string(), v.metadata({ examples: ['bob'] })),
})

export type PortainerUser = v.InferOutput<typeof PortainerUserSchema>

export const PortainerWebhookTypeSchema = v.union([v.literal(0), v.literal(1)])

export type PortainerWebhookType = v.InferOutput<typeof PortainerWebhookTypeSchema>

export const PortainerWebhookSchema = v.partial(
  v.object({
    EndpointId: v.pipe(v.number(), v.integer()),
    Id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Webhook Identifier'),
      v.metadata({ examples: [1] }),
    ),
    RegistryId: v.pipe(v.number(), v.integer()),
    ResourceId: v.string(),
    Token: v.string(),
    Type: v.pipe(PortainerWebhookTypeSchema, v.description('Type of webhook (1 - service)')),
  }),
)

export type PortainerWebhook = v.InferOutput<typeof PortainerWebhookSchema>

export const RegistriesRegistryConfigurePayloadSchema = v.object({
  Authentication: v.pipe(
    v.boolean(),
    v.description('Is authentication against this registry enabled'),
    v.metadata({ examples: [false] }),
  ),
  Password: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Password used to authenticate against this registry. required when Authentication is true',
      ),
      v.metadata({ examples: ['registry_password'] }),
    ),
  ),
  Region: v.optional(v.pipe(v.string(), v.description('ECR region'))),
  TLS: v.optional(v.pipe(v.boolean(), v.description('Use TLS'), v.metadata({ examples: [true] }))),
  TLSCACertFile: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('The TLS CA certificate file'),
    ),
  ),
  TLSCertFile: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('The TLS client certificate file'),
    ),
  ),
  TLSKeyFile: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('The TLS client key file'),
    ),
  ),
  TLSSkipVerify: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Skip the verification of the server TLS certificate'),
      v.metadata({ examples: [false] }),
    ),
  ),
  Username: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Username used to authenticate against this registry. Required when Authentication is true',
      ),
      v.metadata({ examples: ['registry_user'] }),
    ),
  ),
})

export type RegistriesRegistryConfigurePayload = v.InferOutput<
  typeof RegistriesRegistryConfigurePayloadSchema
>

export const RegistriesRegistryCreatePayloadSchema = v.object({
  Authentication: v.pipe(
    v.boolean(),
    v.description('Is authentication against this registry enabled'),
    v.metadata({ examples: [false] }),
  ),
  BaseURL: v.optional(
    v.pipe(
      v.string(),
      v.description('BaseURL required for ProGet registry'),
      v.metadata({ examples: ['registry.mydomain.tld:2375'] }),
    ),
  ),
  Ecr: v.optional(
    v.pipe(PortainerEcrDataSchema, v.description('ECR specific details, required when type = 7')),
  ),
  Gitlab: v.optional(
    v.pipe(
      PortainerGitlabRegistryDataSchema,
      v.description('Gitlab specific details, required when type = 4'),
    ),
  ),
  Name: v.pipe(
    v.string(),
    v.description('Name that will be used to identify this registry'),
    v.metadata({ examples: ['my-registry'] }),
  ),
  Password: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Password used to authenticate against this registry. required when Authentication is true',
      ),
      v.metadata({ examples: ['registry_password'] }),
    ),
  ),
  Quay: v.optional(
    v.pipe(
      PortainerQuayRegistryDataSchema,
      v.description('Quay specific details, required when type = 1'),
    ),
  ),
  TLS: v.optional(v.pipe(v.boolean(), v.description('Use TLS'), v.metadata({ examples: [true] }))),
  Type: v.pipe(
    PortainerRegistryTypeSchema,
    v.description(
      'Registry Type. Valid values are:\n\t1 (Quay.io),\n\t2 (Azure container registry),\n\t3 (custom registry),\n\t4 (Gitlab registry),\n\t5 (ProGet registry),\n\t6 (DockerHub)\n\t7 (ECR)',
    ),
    v.metadata({ examples: [1] }),
  ),
  URL: v.pipe(
    v.string(),
    v.description('URL or IP address of the Docker registry'),
    v.metadata({ examples: ['registry.mydomain.tld:2375/feed'] }),
  ),
  Username: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Username used to authenticate against this registry. Required when Authentication is true',
      ),
      v.metadata({ examples: ['registry_user'] }),
    ),
  ),
})

export type RegistriesRegistryCreatePayload = v.InferOutput<
  typeof RegistriesRegistryCreatePayloadSchema
>

export const RegistriesRegistryPingPayloadSchema = v.object({
  Password: v.optional(
    v.pipe(
      v.string(),
      v.description('Password used to authenticate against this registry'),
      v.metadata({ examples: ['registry_password'] }),
    ),
  ),
  TLS: v.optional(v.pipe(v.boolean(), v.description('Use TLS'), v.metadata({ examples: [true] }))),
  Type: v.pipe(
    PortainerRegistryTypeSchema,
    v.description(
      'Registry Type. Valid values are:\n\t1 (Quay.io),\n\t2 (Azure container registry),\n\t3 (custom registry),\n\t4 (Gitlab registry),\n\t5 (ProGet registry),\n\t6 (DockerHub)\n\t7 (ECR)\n\t8 (Github registry)',
    ),
    v.metadata({ examples: [6] }),
  ),
  URL: v.pipe(
    v.string(),
    v.description('URL or IP address of the Docker registry'),
    v.metadata({ examples: ['registry-1.docker.io'] }),
  ),
  Username: v.optional(
    v.pipe(
      v.string(),
      v.description('Username used to authenticate against this registry'),
      v.metadata({ examples: ['registry_user'] }),
    ),
  ),
})

export type RegistriesRegistryPingPayload = v.InferOutput<
  typeof RegistriesRegistryPingPayloadSchema
>

export const RegistriesRegistryPingResponseSchema = v.partial(
  v.object({
    message: v.pipe(
      v.string(),
      v.description('Message provides details about the connection test result'),
      v.metadata({ examples: ['Registry connection successful'] }),
    ),
    success: v.pipe(
      v.boolean(),
      v.description('Success indicates if the registry connection was successful'),
      v.metadata({ examples: [true] }),
    ),
  }),
)

export type RegistriesRegistryPingResponse = v.InferOutput<
  typeof RegistriesRegistryPingResponseSchema
>

export const RegistriesRegistryUpdatePayloadSchema = v.object({
  Authentication: v.pipe(
    v.boolean(),
    v.description('Is authentication against this registry enabled'),
    v.metadata({ examples: [false] }),
  ),
  BaseURL: v.optional(
    v.pipe(
      v.string(),
      v.description('BaseURL is used for quay registry'),
      v.metadata({ examples: ['registry.mydomain.tld:2375'] }),
    ),
  ),
  Ecr: v.optional(v.pipe(PortainerEcrDataSchema, v.description('ECR data'))),
  Name: v.pipe(
    v.string(),
    v.description('Name that will be used to identify this registry'),
    v.metadata({ examples: ['my-registry'] }),
  ),
  Password: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Password used to authenticate against this registry. required when Authentication is true',
      ),
      v.metadata({ examples: ['registry_password'] }),
    ),
  ),
  Quay: v.optional(v.pipe(PortainerQuayRegistryDataSchema, v.description('Quay data'))),
  RegistryAccesses: v.optional(
    v.pipe(PortainerRegistryAccessesSchema, v.description('Registry access control')),
  ),
  URL: v.pipe(
    v.string(),
    v.description('URL or IP address of the Docker registry'),
    v.metadata({ examples: ['registry.mydomain.tld:2375'] }),
  ),
  Username: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Username used to authenticate against this registry. Required when Authentication is true',
      ),
      v.metadata({ examples: ['registry_user'] }),
    ),
  ),
})

export type RegistriesRegistryUpdatePayload = v.InferOutput<
  typeof RegistriesRegistryUpdatePayloadSchema
>

export const ReleaseFileSchema = v.partial(
  v.object({
    data: v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('Data is the template as byte data.'),
    ),
    name: v.pipe(v.string(), v.description('Name is the path-like name of the template.')),
  }),
)

export type ReleaseFile = v.InferOutput<typeof ReleaseFileSchema>

export const ReleaseDependencySchema = v.partial(
  v.object({
    alias: v.pipe(v.string(), v.description('Alias usable alias to be used for the chart')),
    condition: v.pipe(
      v.string(),
      v.description(
        'A yaml path that resolves to a boolean, used for enabling/disabling charts (e.g. subchart1.enabled )',
      ),
    ),
    enabled: v.pipe(
      v.boolean(),
      v.description('Enabled bool determines if chart should be loaded'),
    ),
    'import-values': v.pipe(
      v.array(v.any()),
      v.description(
        'ImportValues holds the mapping of source values to parent key to be imported. Each item can be a\nstring or pair of child/parent sublist items.',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        "Name is the name of the dependency.\n\nThis must mach the name in the dependency's Chart.yaml.",
      ),
    ),
    repository: v.pipe(
      v.string(),
      v.description(
        'The URL to the repository.\n\nAppending `index.yaml` to this string should result in a URL that can be\nused to fetch the repository index.',
      ),
    ),
    tags: v.pipe(
      v.array(v.string()),
      v.description('Tags can be used to group charts for enabling/disabling together'),
    ),
    version: v.pipe(
      v.string(),
      v.description(
        'Version is the version (range) of this chart.\n\nA lock file will always produce a single version, while a dependency\nmay contain a semantic version range.',
      ),
    ),
  }),
)

export type ReleaseDependency = v.InferOutput<typeof ReleaseDependencySchema>

export const ReleaseLockSchema = v.partial(
  v.object({
    dependencies: v.pipe(
      v.array(ReleaseDependencySchema),
      v.description('Dependencies is the list of dependencies that this lock file has locked.'),
    ),
    digest: v.pipe(
      v.string(),
      v.description('Digest is a hash of the dependencies in Chart.yaml.'),
    ),
    generated: v.pipe(
      v.string(),
      v.description('Generated is the date the lock file was last generated.'),
    ),
  }),
)

export type ReleaseLock = v.InferOutput<typeof ReleaseLockSchema>

export const ReleaseMaintainerSchema = v.partial(
  v.object({
    email: v.pipe(
      v.string(),
      v.description('Email is an optional email address to contact the named maintainer'),
    ),
    name: v.pipe(v.string(), v.description('Name is a user name or organization name')),
    url: v.pipe(
      v.string(),
      v.description('URL is an optional URL to an address for the named maintainer'),
    ),
  }),
)

export type ReleaseMaintainer = v.InferOutput<typeof ReleaseMaintainerSchema>

export const ReleaseMetadataSchema = v.partial(
  v.object({
    annotations: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Annotations are additional mappings uninterpreted by Helm,\nmade available for inspection by other applications.',
      ),
    ),
    apiVersion: v.pipe(v.string(), v.description('The API Version of this chart. Required.')),
    appVersion: v.pipe(
      v.string(),
      v.description('The version of the application enclosed inside of this chart.'),
    ),
    condition: v.pipe(v.string(), v.description('The condition to check to enable chart')),
    dependencies: v.pipe(
      v.array(ReleaseDependencySchema),
      v.description('Dependencies are a list of dependencies for a chart.'),
    ),
    deprecated: v.pipe(v.boolean(), v.description('Whether or not this chart is deprecated')),
    description: v.pipe(v.string(), v.description('A one-sentence description of the chart')),
    home: v.pipe(
      v.string(),
      v.description('The URL to a relevant project page, git repo, or contact person'),
    ),
    icon: v.pipe(v.string(), v.description('The URL to an icon file.')),
    keywords: v.pipe(v.array(v.string()), v.description('A list of string keywords')),
    kubeVersion: v.pipe(
      v.string(),
      v.description(
        'KubeVersion is a SemVer constraint specifying the version of Kubernetes required.',
      ),
    ),
    maintainers: v.pipe(
      v.array(ReleaseMaintainerSchema),
      v.description('A list of name and URL/email address combinations for the maintainer(s)'),
    ),
    name: v.pipe(v.string(), v.description('The name of the chart. Required.')),
    sources: v.pipe(
      v.array(v.string()),
      v.description('Source is the URL to the source code of this chart'),
    ),
    tags: v.pipe(v.string(), v.description('The tags to check to enable chart')),
    type: v.pipe(v.string(), v.description('Specifies the chart type: application or library')),
    version: v.pipe(
      v.string(),
      v.description('A SemVer 2 conformant version string of the chart. Required.'),
    ),
  }),
)

export type ReleaseMetadata = v.InferOutput<typeof ReleaseMetadataSchema>

export const ReleaseChartSchema = v.partial(
  v.object({
    files: v.pipe(
      v.array(ReleaseFileSchema),
      v.description(
        'Files are miscellaneous files in a chart archive,\ne.g. README, LICENSE, etc.',
      ),
    ),
    lock: v.pipe(ReleaseLockSchema, v.description('Lock is the contents of Chart.lock.')),
    metadata: v.pipe(
      ReleaseMetadataSchema,
      v.description('Metadata is the contents of the Chartfile.'),
    ),
    schema: v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('Schema is an optional JSON schema for imposing structure on Values'),
    ),
    templates: v.pipe(v.array(ReleaseFileSchema), v.description('Templates for this chart.')),
    values: v.pipe(
      v.record(v.string(), v.any()),
      v.description('Values are default config for this chart.'),
    ),
  }),
)

export type ReleaseChart = v.InferOutput<typeof ReleaseChartSchema>

export const ReleaseChartReferenceSchema = v.partial(
  v.object({
    chartPath: v.string(),
    registryID: v.pipe(v.number(), v.integer()),
    repoURL: v.string(),
  }),
)

export type ReleaseChartReference = v.InferOutput<typeof ReleaseChartReferenceSchema>

export const UnstructuredUnstructuredSchema = v.partial(
  v.object({
    Object: v.pipe(
      v.any(),
      v.description(
        'Object is a JSON compatible map with string, float, int, bool, []interface{}, or\nmap[string]interface{}\nchildren.',
      ),
    ),
  }),
)

export type UnstructuredUnstructured = v.InferOutput<typeof UnstructuredUnstructuredSchema>

export const ReleaseInfoSchema = v.partial(
  v.object({
    deleted: v.pipe(v.string(), v.description('Deleted tracks when this object was deleted.')),
    description: v.pipe(
      v.string(),
      v.description('Description is human-friendly "log entry" about this release.'),
    ),
    first_deployed: v.pipe(
      v.string(),
      v.description('FirstDeployed is when the release was first deployed.'),
    ),
    last_deployed: v.pipe(
      v.string(),
      v.description('LastDeployed is when the release was last deployed.'),
    ),
    notes: v.pipe(
      v.string(),
      v.description('Contains the rendered templates/NOTES.txt if available'),
    ),
    resources: v.pipe(
      v.array(UnstructuredUnstructuredSchema),
      v.description('Resources is the list of resources that are part of the release'),
    ),
    status: v.pipe(v.string(), v.description('Status is the current state of the release')),
  }),
)

export type ReleaseInfo = v.InferOutput<typeof ReleaseInfoSchema>

export const ReleaseValuesSchema = v.partial(
  v.object({ computedValues: v.string(), userSuppliedValues: v.string() }),
)

export type ReleaseValues = v.InferOutput<typeof ReleaseValuesSchema>

export const ReleaseReleaseSchema = v.partial(
  v.object({
    appVersion: v.pipe(v.string(), v.description('AppVersion is the app version of the release.')),
    chart: v.pipe(ReleaseChartSchema, v.description('Chart is the chart that was released.')),
    chartReference: v.pipe(
      ReleaseChartReferenceSchema,
      v.description('ChartReference are the labels that are used to identify the chart source.'),
    ),
    config: v.pipe(
      v.record(v.string(), v.any()),
      v.description(
        'Config is the set of extra Values added to the chart.\nThese values override the default values inside of the chart.',
      ),
    ),
    hooks: v.pipe(
      v.array(GithubComPortainerPortainerPkgLibhelmReleaseHookSchema),
      v.description('Hooks are all of the hooks declared for this release.'),
    ),
    info: v.pipe(ReleaseInfoSchema, v.description('Info provides information about a release')),
    manifest: v.pipe(
      v.string(),
      v.description('Manifest is the string representation of the rendered template.'),
    ),
    name: v.pipe(v.string(), v.description('Name is the name of the release')),
    namespace: v.pipe(
      v.string(),
      v.description('Namespace is the kubernetes namespace of the release.'),
    ),
    stackID: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'StackID is the ID of the Portainer stack associated with this release (if using GitOps)',
      ),
    ),
    values: v.pipe(
      ReleaseValuesSchema,
      v.description('Values are the values used to deploy the chart.'),
    ),
    version: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Version is an int which represents the revision of the release.'),
    ),
  }),
)

export type ReleaseRelease = v.InferOutput<typeof ReleaseReleaseSchema>

export const ReleaseReleaseElementSchema = v.partial(
  v.object({
    appVersion: v.string(),
    chart: v.string(),
    name: v.string(),
    namespace: v.string(),
    revision: v.string(),
    status: v.string(),
    updated: v.string(),
  }),
)

export type ReleaseReleaseElement = v.InferOutput<typeof ReleaseReleaseElementSchema>

export const ResourcecontrolsResourceControlCreatePayloadSchema = v.object({
  AdministratorsOnly: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Permit access to resource only to admins'),
      v.metadata({ examples: [true] }),
    ),
  ),
  Public: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Permit access to the associated resource to any user'),
      v.metadata({ examples: [true] }),
    ),
  ),
  ResourceID: v.pipe(
    v.string(),
    v.metadata({ examples: ['617c5f22bb9b023d6daab7cba43a57576f83492867bc767d1c59416b065e5f08'] }),
  ),
  SubResourceIDs: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('List of Docker resources that will inherit this access control'),
      v.metadata({
        examples: [['617c5f22bb9b023d6daab7cba43a57576f83492867bc767d1c59416b065e5f08']],
      }),
    ),
  ),
  Teams: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('List of team identifiers with access to the associated resource'),
      v.metadata({ examples: [[56, 7]] }),
    ),
  ),
  Type: v.pipe(
    PortainerResourceControlTypeSchema,
    v.description(
      'Type of Resource. Valid values are: 1 - container, 2 - service\n3 - volume, 4 - network, 5 - secret, 6 - stack, 7 - config, 8 - custom template, 9 - azure-container-group',
    ),
    v.metadata({ examples: [1] }),
  ),
  Users: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('List of user identifiers with access to the associated resource'),
      v.metadata({ examples: [[1, 4]] }),
    ),
  ),
})

export type ResourcecontrolsResourceControlCreatePayload = v.InferOutput<
  typeof ResourcecontrolsResourceControlCreatePayloadSchema
>

export const ResourcecontrolsResourceControlUpdatePayloadSchema = v.partial(
  v.object({
    AdministratorsOnly: v.pipe(
      v.boolean(),
      v.description('Permit access to resource only to admins'),
      v.metadata({ examples: [true] }),
    ),
    Public: v.pipe(
      v.boolean(),
      v.description('Permit access to the associated resource to any user'),
      v.metadata({ examples: [true] }),
    ),
    Teams: v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('List of team identifiers with access to the associated resource'),
      v.metadata({ examples: [[7]] }),
    ),
    Users: v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('List of user identifiers with access to the associated resource'),
      v.metadata({ examples: [[4]] }),
    ),
  }),
)

export type ResourcecontrolsResourceControlUpdatePayload = v.InferOutput<
  typeof ResourcecontrolsResourceControlUpdatePayloadSchema
>

export const SettingsPublicSettingsResponseSchema = v.object({
  AuthenticationMethod: v.optional(
    v.pipe(
      PortainerAuthenticationMethodSchema,
      v.description(
        'Active authentication method for the Portainer instance. Valid values are: 1 for internal, 2 for LDAP, or 3 for oauth',
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  Edge: v.optional(
    v.partial(
      v.object({
        CheckinInterval: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The check in interval for edge agent (in seconds) - used in non async mode [seconds]',
          ),
          v.metadata({ examples: [60] }),
        ),
        CommandInterval: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The command list interval for edge agent - used in edge async mode [seconds]',
          ),
          v.metadata({ examples: [60] }),
        ),
        PingInterval: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The ping interval for edge agent - used in edge async mode [seconds]'),
          v.metadata({ examples: [60] }),
        ),
        SnapshotInterval: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The snapshot interval for edge agent - used in edge async mode [seconds]'),
          v.metadata({ examples: [60] }),
        ),
      }),
    ),
  ),
  EnableEdgeComputeFeatures: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Whether edge compute features are enabled'),
      v.metadata({ examples: [true] }),
    ),
  ),
  Features: v.optional(
    v.pipe(v.record(v.string(), v.boolean()), v.description('Supported feature flags')),
  ),
  GlobalDeploymentOptions: v.optional(
    v.pipe(
      PortainerGlobalDeploymentOptionsSchema,
      v.description('Deployment options for encouraging deployment as code'),
    ),
  ),
  IsDockerDesktopExtension: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  KubeconfigExpiry: v.pipe(
    v.optional(v.string(), '0'),
    v.description('The expiry of a Kubeconfig'),
    v.metadata({ examples: ['24h'] }),
  ),
  LogoURL: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'URL to a logo that will be displayed on the login page as well as on top of the sidebar. Will use default Portainer logo when value is empty string',
      ),
      v.metadata({ examples: ['https://mycompany.mydomain.tld/logo.png'] }),
    ),
  ),
  OAuthLoginURI: v.optional(
    v.pipe(
      v.string(),
      v.description('The URL used for oauth login'),
      v.metadata({ examples: ['https://gitlab.com/oauth'] }),
    ),
  ),
  OAuthLogoutURI: v.optional(
    v.pipe(
      v.string(),
      v.description('The URL used for oauth logout'),
      v.metadata({ examples: ['https://gitlab.com/oauth/logout'] }),
    ),
  ),
  RequiredPasswordLength: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The minimum required length for a password of any user when using internal auth mode',
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  RequiresSetupToken: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Whether the setup wizard must send the X-Setup-Token header for admin init / restore',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  TeamSync: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Whether team sync is enabled'),
      v.metadata({ examples: [true] }),
    ),
  ),
})

export type SettingsPublicSettingsResponse = v.InferOutput<
  typeof SettingsPublicSettingsResponseSchema
>

export const SettingsSettingsUpdatePayloadSchema = v.object({
  AuthenticationMethod: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Active authentication method for the Portainer instance. Valid values are: 1 for internal, 2 for LDAP, or 3 for oauth',
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  BlackListedLabels: v.optional(
    v.pipe(
      v.array(PortainerPairSchema),
      v.description(
        'A list of label name & value that will be used to hide containers when querying containers',
      ),
    ),
  ),
  EdgeAgentCheckinInterval: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [5] })),
  ),
  EdgePortainerURL: v.optional(
    v.pipe(v.string(), v.description('EdgePortainerURL is the URL that is exposed to edge agents')),
  ),
  EnableEdgeComputeFeatures: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Whether edge compute features are enabled'),
      v.metadata({ examples: [true] }),
    ),
  ),
  EnforceEdgeID: v.optional(
    v.pipe(
      v.boolean(),
      v.description('EnforceEdgeID makes Portainer store the Edge ID instead of accepting anyone'),
      v.metadata({ examples: [false] }),
    ),
  ),
  ForceSecureCookies: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'ForceSecureCookies forces the Secure attribute on auth cookies regardless of the detected scheme',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  GlobalDeploymentOptions: v.optional(
    v.pipe(
      PortainerGlobalDeploymentOptionsSchema,
      v.description('Deployment options for encouraging deployment as code'),
    ),
  ),
  HelmRepositoryURL: v.optional(
    v.pipe(
      v.string(),
      v.description('Helm repository URL'),
      v.metadata({ examples: ['https://charts.bitnami.com/bitnami'] }),
    ),
  ),
  InternalAuthSettings: v.optional(PortainerInternalAuthSettingsSchema),
  KubeconfigExpiry: v.pipe(
    v.optional(v.string(), '0'),
    v.description('The expiry of a Kubeconfig'),
    v.metadata({ examples: ['24h'] }),
  ),
  KubectlShellImage: v.optional(
    v.pipe(
      v.string(),
      v.description('Kubectl Shell Image'),
      v.metadata({ examples: ['portainer/kubectl-shell:latest'] }),
    ),
  ),
  LDAPSettings: v.optional(PortainerLDAPSettingsSchema),
  LogoURL: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'URL to a logo that will be displayed on the login page as well as on top of the sidebar. Will use default Portainer logo when value is empty string',
      ),
      v.metadata({ examples: ['https://mycompany.mydomain.tld/logo.png'] }),
    ),
  ),
  OAuthSettings: v.optional(PortainerOAuthSettingsSchema),
  SnapshotInterval: v.optional(
    v.pipe(
      v.string(),
      v.description('The interval in which environment(endpoint) snapshots are created'),
      v.metadata({ examples: ['5m'] }),
    ),
  ),
  TemplatesURL: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'URL to the templates that will be displayed in the UI when navigating to App Templates',
      ),
      v.metadata({
        examples: ['https://raw.githubusercontent.com/portainer/templates/master/templates.json'],
      }),
    ),
  ),
  TrustOnFirstConnect: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'TrustOnFirstConnect makes Portainer accepting edge agent connection by default',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  UserSessionTimeout: v.optional(
    v.pipe(
      v.string(),
      v.description('The duration of a user session'),
      v.metadata({ examples: ['5m'] }),
    ),
  ),
})

export type SettingsSettingsUpdatePayload = v.InferOutput<
  typeof SettingsSettingsUpdatePayloadSchema
>

export const SourcesConnectionTestResultSchema = v.partial(
  v.object({ error: v.string(), success: v.boolean() }),
)

export type SourcesConnectionTestResult = v.InferOutput<typeof SourcesConnectionTestResultSchema>

export const SourcesGitAuthenticationPayloadSchema = v.partial(
  v.object({ password: v.string(), username: v.string() }),
)

export type SourcesGitAuthenticationPayload = v.InferOutput<
  typeof SourcesGitAuthenticationPayloadSchema
>

export const SourcesGitAuthenticationUpdatePayloadSchema = v.partial(
  v.object({ password: v.string(), username: v.string() }),
)

export type SourcesGitAuthenticationUpdatePayload = v.InferOutput<
  typeof SourcesGitAuthenticationUpdatePayloadSchema
>

export const SourcesGitSourceCreatePayloadSchema = v.object({
  administratorsOnly: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
  authentication: v.optional(SourcesGitAuthenticationPayloadSchema),
  interval: v.optional(v.string()),
  name: v.optional(v.string()),
  public: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
  teamAccesses: v.optional(v.array(v.pipe(v.number(), v.integer()))),
  tlsSkipVerify: v.optional(v.boolean()),
  url: v.string(),
  userAccesses: v.optional(v.array(v.pipe(v.number(), v.integer()))),
})

export type SourcesGitSourceCreatePayload = v.InferOutput<
  typeof SourcesGitSourceCreatePayloadSchema
>

export const SourcesGitSourceUpdatePayloadSchema = v.partial(
  v.object({
    authentication: SourcesGitAuthenticationUpdatePayloadSchema,
    interval: v.string(),
    name: v.string(),
    tlsSkipVerify: v.boolean(),
    url: v.string(),
  }),
)

export type SourcesGitSourceUpdatePayload = v.InferOutput<
  typeof SourcesGitSourceUpdatePayloadSchema
>

export const WorkflowsStatusSchema = v.picklist([
  'healthy',
  'syncing',
  'error',
  'paused',
  'unknown',
])

export type WorkflowsStatus = v.InferOutput<typeof WorkflowsStatusSchema>

export const SourcesSourceTypeSchema = v.picklist(['git', 'helm', 'oci'])

export type SourcesSourceType = v.InferOutput<typeof SourcesSourceTypeSchema>

export const SourcesSourceSchema = v.object({
  environments: v.optional(v.pipe(v.number(), v.integer())),
  error: v.optional(v.string()),
  id: v.pipe(v.number(), v.integer()),
  interval: v.optional(v.pipe(v.string(), v.metadata({ examples: ['5m'] }))),
  lastSync: v.optional(v.pipe(v.number(), v.integer())),
  name: v.string(),
  status: WorkflowsStatusSchema,
  type: SourcesSourceTypeSchema,
  url: v.string(),
  usedBy: v.optional(v.pipe(v.number(), v.integer())),
})

export type SourcesSource = v.InferOutput<typeof SourcesSourceSchema>

export const SourcesSourceAccessSchema = v.partial(
  v.object({
    public: v.boolean(),
    teams: v.array(v.pipe(v.number(), v.integer())),
    users: v.array(v.pipe(v.number(), v.integer())),
  }),
)

export type SourcesSourceAccess = v.InferOutput<typeof SourcesSourceAccessSchema>

export const SourcesSourceAccessUpdatePayloadSchema = v.partial(
  v.object({
    public: v.boolean(),
    teams: v.array(v.pipe(v.number(), v.integer())),
    users: v.array(v.pipe(v.number(), v.integer())),
  }),
)

export type SourcesSourceAccessUpdatePayload = v.InferOutput<
  typeof SourcesSourceAccessUpdatePayloadSchema
>

export const SourcesGitAuthInfoSchema = v.partial(v.object({ username: v.string() }))

export type SourcesGitAuthInfo = v.InferOutput<typeof SourcesGitAuthInfoSchema>

export const SourcesConnectionInfoSchema = v.partial(
  v.object({ authentication: SourcesGitAuthInfoSchema, tlsSkipVerify: v.boolean() }),
)

export type SourcesConnectionInfo = v.InferOutput<typeof SourcesConnectionInfoSchema>

export const SourcesSourceDetailSchema = v.object({
  access: v.optional(SourcesSourceAccessSchema),
  connection: SourcesConnectionInfoSchema,
  error: v.optional(v.string()),
  id: v.pipe(v.number(), v.integer()),
  interval: v.optional(v.pipe(v.string(), v.metadata({ examples: ['5m'] }))),
  lastSync: v.optional(v.pipe(v.number(), v.integer())),
  name: v.string(),
  status: WorkflowsStatusSchema,
  type: SourcesSourceTypeSchema,
  url: v.string(),
})

export type SourcesSourceDetail = v.InferOutput<typeof SourcesSourceDetailSchema>

export const SourcesStatusSchema = v.picklist(['unknown', 'healthy', 'error'])

export type SourcesStatus = v.InferOutput<typeof SourcesStatusSchema>

export const WorkflowsDeploymentPlatformSchema = v.picklist([
  'dockerStandalone',
  'dockerSwarm',
  'kubernetes',
])

export type WorkflowsDeploymentPlatform = v.InferOutput<typeof WorkflowsDeploymentPlatformSchema>

export const WorkflowsWorkflowPhaseStatusSchema = v.partial(
  v.object({ error: v.string(), status: WorkflowsStatusSchema }),
)

export type WorkflowsWorkflowPhaseStatus = v.InferOutput<typeof WorkflowsWorkflowPhaseStatusSchema>

export const WorkflowsWorkflowStatusObjectSchema = v.partial(
  v.object({
    artifact: WorkflowsWorkflowPhaseStatusSchema,
    source: WorkflowsWorkflowPhaseStatusSchema,
    target: WorkflowsWorkflowPhaseStatusSchema,
  }),
)

export type WorkflowsWorkflowStatusObject = v.InferOutput<
  typeof WorkflowsWorkflowStatusObjectSchema
>

export const WorkflowsTargetSchema = v.partial(
  v.object({
    edgeGroupIds: v.array(v.pipe(v.number(), v.integer())),
    endpointId: v.pipe(v.number(), v.integer()),
    groupStatus: v.record(v.string(), WorkflowsStatusSchema),
    namespace: v.string(),
    resolvedEndpointIds: v.array(v.pipe(v.number(), v.integer())),
  }),
)

export type WorkflowsTarget = v.InferOutput<typeof WorkflowsTargetSchema>

export const WorkflowsTypeSchema = v.picklist(['stack', 'edgeStack'])

export type WorkflowsType = v.InferOutput<typeof WorkflowsTypeSchema>

export const SourcesWorkflowSchema = v.object({
  creationDate: v.optional(v.pipe(v.number(), v.integer())),
  gitConfig: v.optional(GittypesRepoConfigSchema),
  id: v.pipe(v.number(), v.integer()),
  lastSyncDate: v.optional(v.pipe(v.number(), v.integer())),
  name: v.string(),
  platform: WorkflowsDeploymentPlatformSchema,
  sourceId: v.optional(v.pipe(v.number(), v.integer())),
  status: WorkflowsWorkflowStatusObjectSchema,
  target: WorkflowsTargetSchema,
  type: WorkflowsTypeSchema,
})

export type SourcesWorkflow = v.InferOutput<typeof SourcesWorkflowSchema>

export const SslSslUpdatePayloadSchema = v.partial(
  v.object({
    Cert: v.pipe(v.string(), v.description('SSL Certificates')),
    HTTPEnabled: v.boolean(),
    Key: v.string(),
  }),
)

export type SslSslUpdatePayload = v.InferOutput<typeof SslSslUpdatePayloadSchema>

export const StacksComposeStackFromFileContentPayloadSchema = v.object({
  Env: v.optional(
    v.pipe(
      v.array(PortainerPairSchema),
      v.description('A list of environment variables used during stack deployment'),
    ),
  ),
  FromAppTemplate: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Whether the stack is from a app template'),
      v.metadata({ examples: [false] }),
    ),
  ),
  Name: v.pipe(
    v.string(),
    v.description('Name of the stack'),
    v.metadata({ examples: ['myStack'] }),
  ),
  StackFileContent: v.pipe(
    v.string(),
    v.description('Content of the Stack file'),
    v.metadata({ examples: ['version: 3\n services:\n web:\n image:nginx'] }),
  ),
})

export type StacksComposeStackFromFileContentPayload = v.InferOutput<
  typeof StacksComposeStackFromFileContentPayloadSchema
>

export const StacksComposeStackFromGitRepositoryPayloadSchema = v.object({
  AdditionalFiles: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('Applicable when deploying with multiple stack files'),
      v.metadata({ examples: [['[nz.compose.yml', ' uat.compose.yml]']] }),
    ),
  ),
  AutoUpdate: v.optional(
    v.pipe(
      PortainerAutoUpdateSettingsSchema,
      v.description('Optional GitOps update configuration'),
    ),
  ),
  ComposeFile: v.pipe(
    v.optional(v.string(), 'docker-compose.yml'),
    v.description('Path to the Stack file inside the Git repository'),
    v.metadata({ examples: ['docker-compose.yml'] }),
  ),
  Env: v.optional(
    v.pipe(
      v.array(PortainerPairSchema),
      v.description('A list of environment variables used during stack deployment'),
    ),
  ),
  FromAppTemplate: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Whether the stack is from a app template'),
      v.metadata({ examples: [false] }),
    ),
  ),
  Name: v.pipe(
    v.string(),
    v.description('Name of the stack'),
    v.metadata({ examples: ['myStack'] }),
  ),
  RepositoryAuthentication: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
      ),
      v.metadata({ examples: [true] }),
    ),
  ),
  RepositoryPassword: v.optional(
    v.pipe(
      v.string(),
      v.description('Deprecated: use SourceID instead. Password used in basic authentication.'),
      v.metadata({ examples: ['myGitPassword'] }),
    ),
  ),
  RepositoryReferenceName: v.optional(
    v.pipe(
      v.string(),
      v.description('Reference name of a Git repository hosting the Stack file'),
      v.metadata({ examples: ['refs/heads/master'] }),
    ),
  ),
  RepositoryURL: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
      ),
      v.metadata({ examples: ['https://github.com/openfaas/faas'] }),
    ),
  ),
  RepositoryUsername: v.optional(
    v.pipe(
      v.string(),
      v.description('Deprecated: use SourceID instead. Username used in basic authentication.'),
      v.metadata({ examples: ['myGitUsername'] }),
    ),
  ),
  SourceID: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  TLSSkipVerify: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
})

export type StacksComposeStackFromGitRepositoryPayload = v.InferOutput<
  typeof StacksComposeStackFromGitRepositoryPayloadSchema
>

export const StacksCreateKubernetesStackResponseSchema = v.partial(v.object({ Output: v.string() }))

export type StacksCreateKubernetesStackResponse = v.InferOutput<
  typeof StacksCreateKubernetesStackResponseSchema
>

export const StacksKubernetesGitDeploymentPayloadSchema = v.partial(
  v.object({
    AdditionalFiles: v.array(v.string()),
    AutoUpdate: PortainerAutoUpdateSettingsSchema,
    ComposeFormat: v.boolean(),
    ManifestFile: v.string(),
    Namespace: v.string(),
    RepositoryAuthentication: v.pipe(
      v.boolean(),
      v.description(
        'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
      ),
    ),
    RepositoryPassword: v.pipe(
      v.string(),
      v.description('Deprecated: use SourceID instead. Password used in basic authentication.'),
    ),
    RepositoryReferenceName: v.pipe(
      v.string(),
      v.description(
        'Deprecated: use SourceID instead. Reference name of a Git repository hosting the Stack file.',
      ),
    ),
    RepositoryURL: v.pipe(
      v.string(),
      v.description(
        'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
      ),
    ),
    RepositoryUsername: v.pipe(
      v.string(),
      v.description('Deprecated: use SourceID instead. Username used in basic authentication.'),
    ),
    SourceID: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
      ),
      v.metadata({ examples: [1] }),
    ),
    StackName: v.string(),
    TLSSkipVerify: v.pipe(
      v.boolean(),
      v.description(
        'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
      ),
      v.metadata({ examples: [false] }),
    ),
  }),
)

export type StacksKubernetesGitDeploymentPayload = v.InferOutput<
  typeof StacksKubernetesGitDeploymentPayloadSchema
>

export const StacksKubernetesManifestURLDeploymentPayloadSchema = v.partial(
  v.object({
    ComposeFormat: v.boolean(),
    ManifestURL: v.string(),
    Namespace: v.string(),
    StackName: v.string(),
  }),
)

export type StacksKubernetesManifestURLDeploymentPayload = v.InferOutput<
  typeof StacksKubernetesManifestURLDeploymentPayloadSchema
>

export const StacksKubernetesStringDeploymentPayloadSchema = v.partial(
  v.object({
    ComposeFormat: v.boolean(),
    FromAppTemplate: v.pipe(
      v.boolean(),
      v.description('Whether the stack is from a app template'),
      v.metadata({ examples: [false] }),
    ),
    Namespace: v.string(),
    StackFileContent: v.string(),
    StackName: v.string(),
  }),
)

export type StacksKubernetesStringDeploymentPayload = v.InferOutput<
  typeof StacksKubernetesStringDeploymentPayloadSchema
>

export const StacksStackFileResponseSchema = v.partial(
  v.object({
    StackFileContent: v.pipe(
      v.string(),
      v.description('Content of the Stack file'),
      v.metadata({ examples: ['version: 3\n services:\n web:\n image:nginx'] }),
    ),
  }),
)

export type StacksStackFileResponse = v.InferOutput<typeof StacksStackFileResponseSchema>

export const StacksStackGitRedeployPayloadSchema = v.partial(
  v.object({
    Env: v.array(PortainerPairSchema),
    Prune: v.boolean(),
    PullImage: v.pipe(
      v.boolean(),
      v.description(
        'Deprecated(2.36): use RepullImageAndRedeploy instead for cleaner responsibility\nForce a pulling to current image with the original tag though the image is already the latest',
      ),
      v.metadata({ examples: [false] }),
    ),
    RepositoryAuthentication: v.pipe(
      v.boolean(),
      v.description(
        'When true and RepositoryPassword is non-empty, stored credentials are replaced.',
      ),
    ),
    RepositoryPassword: v.pipe(
      v.string(),
      v.description(
        'Non-empty value (with RepositoryAuthentication=true) replaces stored credentials; leave blank to keep them.',
      ),
    ),
    RepositoryReferenceName: v.string(),
    RepositoryUsername: v.string(),
    RepullImageAndRedeploy: v.pipe(
      v.boolean(),
      v.description(
        'RepullImageAndRedeploy indicates whether to force repulling images and redeploying the stack',
      ),
    ),
    StackName: v.string(),
  }),
)

export type StacksStackGitRedeployPayload = v.InferOutput<
  typeof StacksStackGitRedeployPayloadSchema
>

export const StacksStackGitUpdatePayloadSchema = v.partial(
  v.object({
    AdditionalFiles: v.array(v.string()),
    AutoUpdate: PortainerAutoUpdateSettingsSchema,
    ConfigFilePath: v.string(),
    Env: v.array(PortainerPairSchema),
    Prune: v.boolean(),
    RepositoryAuthentication: v.pipe(
      v.boolean(),
      v.description(
        'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
      ),
    ),
    RepositoryPassword: v.pipe(
      v.string(),
      v.description('Deprecated: use SourceID instead. Password used in basic authentication.'),
    ),
    RepositoryReferenceName: v.string(),
    RepositoryURL: v.pipe(
      v.string(),
      v.description(
        'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
      ),
    ),
    RepositoryUsername: v.pipe(
      v.string(),
      v.description('Deprecated: use SourceID instead. Username used in basic authentication.'),
    ),
    SourceID: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
      ),
    ),
    TLSSkipVerify: v.pipe(
      v.boolean(),
      v.description(
        'Deprecated: use SourceID instead. Skip TLS verification when cloning the Git repository.',
      ),
    ),
  }),
)

export type StacksStackGitUpdatePayload = v.InferOutput<typeof StacksStackGitUpdatePayloadSchema>

export const StacksStackMigratePayloadSchema = v.object({
  EndpointID: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'Environment(Endpoint) identifier of the target environment(endpoint) where the stack will be relocated',
    ),
    v.metadata({ examples: [2] }),
  ),
  Name: v.optional(
    v.pipe(
      v.string(),
      v.description('If provided will rename the migrated stack'),
      v.metadata({ examples: ['new-stack'] }),
    ),
  ),
  SwarmID: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Swarm cluster identifier, must match the identifier of the cluster where the stack will be relocated',
      ),
      v.metadata({ examples: ['jpofkc0i9uo9wtx1zesuk649w'] }),
    ),
  ),
})

export type StacksStackMigratePayload = v.InferOutput<typeof StacksStackMigratePayloadSchema>

export const StacksStackResponseSchema = v.partial(
  v.object({
    AdditionalFiles: v.pipe(
      v.array(v.string()),
      v.description('Only applies when deploying stack with multiple files'),
    ),
    AutoUpdate: v.pipe(
      PortainerAutoUpdateSettingsSchema,
      v.description('The GitOps update settings of a git stack'),
    ),
    CreatedBy: v.pipe(
      v.string(),
      v.description('The username which created this stack'),
      v.metadata({ examples: ['admin'] }),
    ),
    CreationDate: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The date in unix time when stack was created'),
      v.metadata({ examples: [1587399600] }),
    ),
    CurrentDeploymentInfo: v.pipe(
      PortainerStackDeploymentInfoSchema,
      v.description(
        'CurrentDeploymentInfo records the git repository state at the time of the last actual deployment.',
      ),
    ),
    DeploymentStartStatus: v.pipe(
      PortainerStackStatusSchema,
      v.description(
        'DeploymentStartStatus is the stack status captured when the current\ndeployment starts. It is used by deployment logic during the current\ndeployment attempt and is cleared/replaced when a new deployment begins.',
      ),
      v.metadata({ examples: [1] }),
    ),
    DeploymentStatus: v.pipe(
      v.array(PortainerStackDeploymentStatusSchema),
      v.description(
        'DeploymentStatus records the status progression of the current deployment.\nCleared when a new deployment starts.',
      ),
    ),
    EndpointId: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Environment(Endpoint) identifier. Reference the environment(endpoint) that will be used for deployment',
      ),
      v.metadata({ examples: [1] }),
    ),
    EntryPoint: v.pipe(
      v.string(),
      v.description(
        'EntryPoint is the path to the config file relative to the project root.\nNOTE: For git stacks this mirrors GitConfig.ConfigFilePath and the two are kept in sync\nby stackUpdateGit. The deploy command builder (compose_unpacker_cmd_builder) uses this\nfield directly; Kubernetes deploy and git clone operations use GitConfig.ConfigFilePath.',
      ),
      v.metadata({ examples: ['docker-compose.yml'] }),
    ),
    Env: v.pipe(
      v.array(PortainerPairSchema),
      v.description('A list of environment(endpoint) variables used during stack deployment'),
    ),
    FromAppTemplate: v.pipe(
      v.boolean(),
      v.description('Whether the stack is from a app template'),
      v.metadata({ examples: [false] }),
    ),
    GitConfig: v.pipe(
      GittypesRepoConfigSchema,
      v.description(
        'GitConfig is the git repository configuration for git-backed stacks.\nDeprecated: loaded from Source via WorkflowID; kept for DB backwards-compatibility only.\nNon-migration code must not read or write this field; use Source records instead.',
      ),
    ),
    GitSourceId: v.pipe(v.number(), v.integer()),
    Id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Stack Identifier'),
      v.metadata({ examples: [1] }),
    ),
    Name: v.pipe(v.string(), v.description('Stack name'), v.metadata({ examples: ['myStack'] })),
    Namespace: v.pipe(
      v.string(),
      v.description('Kubernetes namespace if stack is a kube application'),
      v.metadata({ examples: ['default'] }),
    ),
    Option: v.pipe(PortainerStackOptionSchema, v.description('The stack deployment option')),
    ProjectPath: v.pipe(
      v.string(),
      v.description('Path on disk to the repository hosting the Stack file'),
      v.metadata({ examples: ['/data/compose/myStack_jpofkc0i9uo9wtx1zesuk649w'] }),
    ),
    ResourceControl: PortainerResourceControlSchema,
    Status: v.pipe(
      PortainerStackStatusSchema,
      v.description('Stack status (1 - active, 2 - inactive, 3 - deploying, 4 - error)'),
      v.metadata({ examples: [1] }),
    ),
    SwarmId: v.pipe(
      v.string(),
      v.description('Cluster identifier of the Swarm cluster where the stack is deployed'),
      v.metadata({ examples: ['jpofkc0i9uo9wtx1zesuk649w'] }),
    ),
    Type: v.pipe(
      PortainerStackTypeSchema,
      v.description('Stack type. 1 for a Swarm stack, 2 for a Compose stack'),
      v.metadata({ examples: [2] }),
    ),
    UpdateDate: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The date in unix time when stack was last updated'),
      v.metadata({ examples: [1587399600] }),
    ),
    UpdatedBy: v.pipe(
      v.string(),
      v.description('The username which last updated this stack'),
      v.metadata({ examples: ['bob'] }),
    ),
    WorkflowID: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('WorkflowID is the ID of the Workflow that owns the Source for this stack.'),
    ),
  }),
)

export type StacksStackResponse = v.InferOutput<typeof StacksStackResponseSchema>

export const StacksSwarmStackFromFileContentPayloadSchema = v.object({
  Env: v.optional(
    v.pipe(
      v.array(PortainerPairSchema),
      v.description('A list of environment variables used during stack deployment'),
    ),
  ),
  FromAppTemplate: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Whether the stack is from a app template'),
      v.metadata({ examples: [false] }),
    ),
  ),
  Name: v.pipe(
    v.string(),
    v.description('Name of the stack'),
    v.metadata({ examples: ['myStack'] }),
  ),
  StackFileContent: v.pipe(
    v.string(),
    v.description('Content of the Stack file'),
    v.metadata({ examples: ['version: 3\n services:\n web:\n image:nginx'] }),
  ),
  SwarmID: v.pipe(
    v.string(),
    v.description('Swarm cluster identifier'),
    v.metadata({ examples: ['jpofkc0i9uo9wtx1zesuk649w'] }),
  ),
})

export type StacksSwarmStackFromFileContentPayload = v.InferOutput<
  typeof StacksSwarmStackFromFileContentPayloadSchema
>

export const StacksSwarmStackFromGitRepositoryPayloadSchema = v.object({
  AdditionalFiles: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('Applicable when deploying with multiple stack files'),
      v.metadata({ examples: [['[nz.compose.yml', ' uat.compose.yml]']] }),
    ),
  ),
  AutoUpdate: v.optional(
    v.pipe(
      PortainerAutoUpdateSettingsSchema,
      v.description('Optional GitOps update configuration'),
    ),
  ),
  ComposeFile: v.pipe(
    v.optional(v.string(), 'docker-compose.yml'),
    v.description('Path to the Stack file inside the Git repository'),
    v.metadata({ examples: ['docker-compose.yml'] }),
  ),
  Env: v.optional(
    v.pipe(
      v.array(PortainerPairSchema),
      v.description('A list of environment variables used during stack deployment'),
    ),
  ),
  FromAppTemplate: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Whether the stack is from a app template'),
      v.metadata({ examples: [false] }),
    ),
  ),
  Name: v.pipe(
    v.string(),
    v.description('Name of the stack'),
    v.metadata({ examples: ['myStack'] }),
  ),
  RepositoryAuthentication: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
      ),
      v.metadata({ examples: [true] }),
    ),
  ),
  RepositoryPassword: v.optional(
    v.pipe(
      v.string(),
      v.description('Deprecated: use SourceID instead. Password used in basic authentication.'),
      v.metadata({ examples: ['myGitPassword'] }),
    ),
  ),
  RepositoryReferenceName: v.optional(
    v.pipe(
      v.string(),
      v.description('Reference name of a Git repository hosting the Stack file'),
      v.metadata({ examples: ['refs/heads/master'] }),
    ),
  ),
  RepositoryURL: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
      ),
      v.metadata({ examples: ['https://github.com/openfaas/faas'] }),
    ),
  ),
  RepositoryUsername: v.optional(
    v.pipe(
      v.string(),
      v.description('Deprecated: use SourceID instead. Username used in basic authentication.'),
      v.metadata({ examples: ['myGitUsername'] }),
    ),
  ),
  SourceID: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  SwarmID: v.pipe(
    v.string(),
    v.description('Swarm cluster identifier'),
    v.metadata({ examples: ['jpofkc0i9uo9wtx1zesuk649w'] }),
  ),
  TLSSkipVerify: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
})

export type StacksSwarmStackFromGitRepositoryPayload = v.InferOutput<
  typeof StacksSwarmStackFromGitRepositoryPayloadSchema
>

export const StacksUpdateSwarmStackPayloadSchema = v.partial(
  v.object({
    Env: v.pipe(
      v.array(PortainerPairSchema),
      v.description('A list of environment(endpoint) variables used during stack deployment'),
    ),
    Prune: v.pipe(
      v.boolean(),
      v.description('Prune services that are no longer referenced'),
      v.metadata({ examples: [true] }),
    ),
    PullImage: v.pipe(
      v.boolean(),
      v.description(
        'Deprecated(2.36): use RepullImageAndRedeploy instead for cleaner responsibility\nForce a pulling to current image with the original tag though the image is already the latest',
      ),
      v.metadata({ examples: [false] }),
    ),
    RepullImageAndRedeploy: v.pipe(
      v.boolean(),
      v.description(
        'RepullImageAndRedeploy indicates whether to force repulling images and redeploying the stack',
      ),
    ),
    StackFileContent: v.pipe(
      v.string(),
      v.description('New content of the Stack file'),
      v.metadata({ examples: ['version: 3\n services:\n web:\n image:nginx'] }),
    ),
  }),
)

export type StacksUpdateSwarmStackPayload = v.InferOutput<
  typeof StacksUpdateSwarmStackPayloadSchema
>

export const SwarmServiceUpdateResponseSchema = v.partial(
  v.object({ Warnings: v.pipe(v.array(v.string()), v.description('Optional warning messages')) }),
)

export type SwarmServiceUpdateResponse = v.InferOutput<typeof SwarmServiceUpdateResponseSchema>

export const SystemNodesCountResponseSchema = v.partial(
  v.object({ nodes: v.pipe(v.number(), v.integer()) }),
)

export type SystemNodesCountResponse = v.InferOutput<typeof SystemNodesCountResponseSchema>

export const SystemStatusSchema = v.partial(
  v.object({
    InstanceID: v.pipe(
      v.string(),
      v.description('Server Instance ID'),
      v.metadata({ examples: ['299ab403-70a8-4c05-92f7-bf7a994d50df'] }),
    ),
    Version: v.pipe(
      v.string(),
      v.description('Portainer API version'),
      v.metadata({ examples: ['2.0.0'] }),
    ),
  }),
)

export type SystemStatus = v.InferOutput<typeof SystemStatusSchema>

export const SystemSystemInfoResponseSchema = v.partial(
  v.object({
    agents: v.pipe(v.number(), v.integer()),
    edgeAgents: v.pipe(v.number(), v.integer()),
    platform: PlatformContainerPlatformSchema,
  }),
)

export type SystemSystemInfoResponse = v.InferOutput<typeof SystemSystemInfoResponseSchema>

export const SystemVersionResponseSchema = v.partial(
  v.object({
    Build: BuildBuildInfoSchema,
    DatabaseVersion: v.string(),
    Dependencies: BuildDependenciesInfoSchema,
    LatestVersion: v.pipe(
      v.string(),
      v.description('The latest version available'),
      v.metadata({ examples: ['2.0.0'] }),
    ),
    Runtime: BuildRuntimeInfoSchema,
    ServerEdition: v.pipe(v.string(), v.metadata({ examples: ['CE/EE'] })),
    ServerVersion: v.string(),
    UpdateAvailable: v.pipe(
      v.boolean(),
      v.description('Whether portainer has an update available'),
      v.metadata({ examples: [false] }),
    ),
    VersionSupport: v.pipe(v.string(), v.metadata({ examples: ['STS/LTS'] })),
  }),
)

export type SystemVersionResponse = v.InferOutput<typeof SystemVersionResponseSchema>

export const TagsTagCreatePayloadSchema = v.object({
  Name: v.pipe(v.string(), v.metadata({ examples: ['org/acme'] })),
})

export type TagsTagCreatePayload = v.InferOutput<typeof TagsTagCreatePayloadSchema>

export const TeammembershipsTeamMembershipCreatePayloadSchema = v.object({
  Role: v.pipe(
    v.union([v.literal(1), v.literal(2)]),
    v.description('Role for the user inside the team (1 for leader and 2 for regular member)'),
    v.metadata({ examples: [1] }),
  ),
  TeamID: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Team identifier'),
    v.metadata({ examples: [1] }),
  ),
  UserID: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('User identifier'),
    v.metadata({ examples: [1] }),
  ),
})

export type TeammembershipsTeamMembershipCreatePayload = v.InferOutput<
  typeof TeammembershipsTeamMembershipCreatePayloadSchema
>

export const TeammembershipsTeamMembershipUpdatePayloadSchema = v.object({
  Role: v.pipe(
    v.union([v.literal(1), v.literal(2)]),
    v.description('Role for the user inside the team (1 for leader and 2 for regular member)'),
    v.metadata({ examples: [1] }),
  ),
  TeamID: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Team identifier'),
    v.metadata({ examples: [1] }),
  ),
  UserID: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('User identifier'),
    v.metadata({ examples: [1] }),
  ),
})

export type TeammembershipsTeamMembershipUpdatePayload = v.InferOutput<
  typeof TeammembershipsTeamMembershipUpdatePayloadSchema
>

export const TeamsTeamCreatePayloadSchema = v.object({
  Name: v.pipe(v.string(), v.description('Name'), v.metadata({ examples: ['developers'] })),
  TeamLeaders: v.optional(
    v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('TeamLeaders'),
      v.metadata({ examples: [[3, 5]] }),
    ),
  ),
})

export type TeamsTeamCreatePayload = v.InferOutput<typeof TeamsTeamCreatePayloadSchema>

export const TeamsTeamUpdatePayloadSchema = v.partial(
  v.object({
    Name: v.pipe(v.string(), v.description('Name'), v.metadata({ examples: ['developers'] })),
  }),
)

export type TeamsTeamUpdatePayload = v.InferOutput<typeof TeamsTeamUpdatePayloadSchema>

export const TemplatesFileResponseSchema = v.partial(
  v.object({
    FileContent: v.pipe(
      v.string(),
      v.description('The requested file content'),
      v.metadata({ examples: ['version:2'] }),
    ),
  }),
)

export type TemplatesFileResponse = v.InferOutput<typeof TemplatesFileResponseSchema>

export const TemplatesListResponseSchema = v.partial(
  v.object({ templates: v.array(PortainerTemplateSchema), version: v.string() }),
)

export type TemplatesListResponse = v.InferOutput<typeof TemplatesListResponseSchema>

export const UsersAccessLocationSchema = v.picklist(['environment', 'environmentGroup'])

export type UsersAccessLocation = v.InferOutput<typeof UsersAccessLocationSchema>

export const UsersEffectiveAccessEntrySchema = v.partial(
  v.object({
    accessLocation: UsersAccessLocationSchema,
    endpointId: v.pipe(v.number(), v.integer()),
    endpointName: v.string(),
    groupId: v.pipe(v.number(), v.integer()),
    groupName: v.string(),
    roleId: v.pipe(v.number(), v.integer()),
    roleName: v.string(),
    rolePriority: v.pipe(v.number(), v.integer()),
    teamId: v.pipe(v.number(), v.integer()),
    teamName: v.string(),
  }),
)

export type UsersEffectiveAccessEntry = v.InferOutput<typeof UsersEffectiveAccessEntrySchema>

export const UsersAccessTokenResponseSchema = v.partial(
  v.object({ apiKey: PortainerAPIKeySchema, rawAPIKey: v.string() }),
)

export type UsersAccessTokenResponse = v.InferOutput<typeof UsersAccessTokenResponseSchema>

export const UsersAddHelmRepoUrlPayloadSchema = v.partial(v.object({ url: v.string() }))

export type UsersAddHelmRepoUrlPayload = v.InferOutput<typeof UsersAddHelmRepoUrlPayloadSchema>

export const UsersAdminInitPayloadSchema = v.object({
  Password: v.pipe(
    v.string(),
    v.description('Password for the admin user'),
    v.metadata({ examples: ['admin-password'] }),
  ),
  Username: v.pipe(
    v.string(),
    v.description('Username for the admin user'),
    v.metadata({ examples: ['admin'] }),
  ),
})

export type UsersAdminInitPayload = v.InferOutput<typeof UsersAdminInitPayloadSchema>

export const UsersHelmUserRepositoryResponseSchema = v.partial(
  v.object({
    GlobalRepository: v.string(),
    UserRepositories: v.array(PortainerHelmUserRepositorySchema),
  }),
)

export type UsersHelmUserRepositoryResponse = v.InferOutput<
  typeof UsersHelmUserRepositoryResponseSchema
>

export const UsersThemePayloadSchema = v.partial(
  v.object({
    color: v.pipe(
      v.picklist(['dark', 'light', 'highcontrast', 'auto']),
      v.description('Color represents the color theme of the UI'),
      v.metadata({ examples: ['dark'] }),
    ),
  }),
)

export type UsersThemePayload = v.InferOutput<typeof UsersThemePayloadSchema>

export const UsersUserAccessTokenCreatePayloadSchema = v.object({
  description: v.pipe(v.string(), v.metadata({ examples: ['github-api-key'] })),
  password: v.pipe(v.string(), v.metadata({ examples: ['password'] })),
})

export type UsersUserAccessTokenCreatePayload = v.InferOutput<
  typeof UsersUserAccessTokenCreatePayloadSchema
>

export const UsersUserCreatePayloadSchema = v.object({
  Password: v.pipe(v.string(), v.metadata({ examples: ['cg9Wgky3'] })),
  Role: v.pipe(
    v.union([v.literal(1), v.literal(2)]),
    v.description('User role (1 for administrator account and 2 for regular account)'),
    v.metadata({ examples: [2] }),
  ),
  Username: v.pipe(v.string(), v.metadata({ examples: ['bob'] })),
})

export type UsersUserCreatePayload = v.InferOutput<typeof UsersUserCreatePayloadSchema>

export const UsersUserUpdatePasswordPayloadSchema = v.object({
  NewPassword: v.pipe(
    v.string(),
    v.description('New Password'),
    v.metadata({ examples: ['new_passwd'] }),
  ),
  Password: v.pipe(
    v.string(),
    v.description('Current Password'),
    v.metadata({ examples: ['passwd'] }),
  ),
})

export type UsersUserUpdatePasswordPayload = v.InferOutput<
  typeof UsersUserUpdatePasswordPayloadSchema
>

export const UsersUserUpdatePayloadSchema = v.object({
  NewPassword: v.pipe(v.string(), v.metadata({ examples: ['asfj2emv'] })),
  Password: v.pipe(v.string(), v.metadata({ examples: ['cg9Wgky3'] })),
  Role: v.pipe(
    v.union([v.literal(1), v.literal(2)]),
    v.description('User role (1 for administrator account and 2 for regular account)'),
    v.metadata({ examples: [2] }),
  ),
  Theme: v.optional(UsersThemePayloadSchema),
  UseCache: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
  Username: v.pipe(v.string(), v.metadata({ examples: ['bob'] })),
})

export type UsersUserUpdatePayload = v.InferOutput<typeof UsersUserUpdatePayloadSchema>

export const V1beta1ContainerMetricsSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('Container name corresponding to the one from pod.spec.containers.'),
    ),
    usage: v.pipe(
      V1ResourceListSchema,
      v.description('The memory usage is the memory working set.'),
    ),
  }),
)

export type V1beta1ContainerMetrics = v.InferOutput<typeof V1beta1ContainerMetricsSchema>

export const V1beta1NodeMetricsSchema = v.partial(
  v.object({
    apiVersion: v.pipe(
      v.string(),
      v.description(
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
      ),
    ),
    metadata: v.pipe(
      V1ObjectMetaSchema,
      v.description(
        "Standard object's metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional",
      ),
    ),
    timestamp: v.pipe(
      v.string(),
      v.description(
        'The following fields define time interval from which metrics were\ncollected from the interval [Timestamp-Window, Timestamp].',
      ),
    ),
    usage: v.pipe(
      V1ResourceListSchema,
      v.description('The memory usage is the memory working set.'),
    ),
    window: v.string(),
  }),
)

export type V1beta1NodeMetrics = v.InferOutput<typeof V1beta1NodeMetricsSchema>

export const V1beta1NodeMetricsListSchema = v.partial(
  v.object({
    apiVersion: v.pipe(
      v.string(),
      v.description(
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
      ),
    ),
    items: v.pipe(v.array(V1beta1NodeMetricsSchema), v.description('List of node metrics.')),
    kind: v.pipe(
      v.string(),
      v.description(
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
      ),
    ),
    metadata: v.pipe(
      V1ListMetaSchema,
      v.description(
        'Standard list metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      ),
    ),
  }),
)

export type V1beta1NodeMetricsList = v.InferOutput<typeof V1beta1NodeMetricsListSchema>

export const V1beta1PodMetricsSchema = v.partial(
  v.object({
    apiVersion: v.pipe(
      v.string(),
      v.description(
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
      ),
    ),
    containers: v.pipe(
      v.array(V1beta1ContainerMetricsSchema),
      v.description(
        'Metrics for all containers are collected within the same time window.\n+listType=atomic',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
      ),
    ),
    metadata: v.pipe(
      V1ObjectMetaSchema,
      v.description(
        "Standard object's metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional",
      ),
    ),
    timestamp: v.pipe(
      v.string(),
      v.description(
        'The following fields define time interval from which metrics were\ncollected from the interval [Timestamp-Window, Timestamp].',
      ),
    ),
    window: v.string(),
  }),
)

export type V1beta1PodMetrics = v.InferOutput<typeof V1beta1PodMetricsSchema>

export const V1beta1PodMetricsListSchema = v.partial(
  v.object({
    apiVersion: v.pipe(
      v.string(),
      v.description(
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
      ),
    ),
    items: v.pipe(v.array(V1beta1PodMetricsSchema), v.description('List of pod metrics.')),
    kind: v.pipe(
      v.string(),
      v.description(
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
      ),
    ),
    metadata: v.pipe(
      V1ListMetaSchema,
      v.description(
        'Standard list metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      ),
    ),
  }),
)

export type V1beta1PodMetricsList = v.InferOutput<typeof V1beta1PodMetricsListSchema>

export const WebhooksWebhookCreatePayloadSchema = v.partial(
  v.object({
    EndpointID: v.pipe(v.number(), v.integer()),
    RegistryID: v.pipe(v.number(), v.integer()),
    ResourceID: v.string(),
    WebhookType: v.pipe(PortainerWebhookTypeSchema, v.description('Type of webhook (1 - service)')),
  }),
)

export type WebhooksWebhookCreatePayload = v.InferOutput<typeof WebhooksWebhookCreatePayloadSchema>

export const WebhooksWebhookUpdatePayloadSchema = v.partial(
  v.object({ RegistryID: v.pipe(v.number(), v.integer()) }),
)

export type WebhooksWebhookUpdatePayload = v.InferOutput<typeof WebhooksWebhookUpdatePayloadSchema>

export const WorkflowsArtifactFileDetailSchema = v.partial(
  v.object({
    hash: v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
    path: v.pipe(v.string(), v.metadata({ examples: ['portainer.yaml'] })),
    pathError: v.string(),
    pathStatus: SourcesStatusSchema,
    ref: v.pipe(v.string(), v.metadata({ examples: ['refs/heads/main'] })),
    refError: v.string(),
    refStatus: SourcesStatusSchema,
    sourceId: v.pipe(v.number(), v.integer()),
  }),
)

export type WorkflowsArtifactFileDetail = v.InferOutput<typeof WorkflowsArtifactFileDetailSchema>

export const WorkflowsArtifactDetailSchema = v.object({
  autoUpdate: v.optional(PortainerAutoUpdateSettingsSchema),
  creationDate: v.optional(v.pipe(v.number(), v.integer())),
  files: v.optional(v.array(WorkflowsArtifactFileDetailSchema)),
  id: v.pipe(v.number(), v.integer()),
  lastSyncDate: v.optional(v.pipe(v.number(), v.integer())),
  name: v.string(),
  platform: v.optional(WorkflowsDeploymentPlatformSchema),
  status: v.optional(WorkflowsWorkflowStatusObjectSchema),
  target: v.optional(WorkflowsTargetSchema),
  type: WorkflowsTypeSchema,
})

export type WorkflowsArtifactDetail = v.InferOutput<typeof WorkflowsArtifactDetailSchema>

export const WorkflowsStatusSummarySchema = v.partial(
  v.object({
    error: v.pipe(v.number(), v.integer()),
    healthy: v.pipe(v.number(), v.integer()),
    paused: v.pipe(v.number(), v.integer()),
    syncing: v.pipe(v.number(), v.integer()),
    unknown: v.pipe(v.number(), v.integer()),
  }),
)

export type WorkflowsStatusSummary = v.InferOutput<typeof WorkflowsStatusSummarySchema>

export const WorkflowsWorkflowSchema = v.object({
  artifacts: v.optional(v.array(WorkflowsArtifactDetailSchema)),
  creationDate: v.optional(v.pipe(v.number(), v.integer())),
  id: v.pipe(v.number(), v.integer()),
  lastSyncDate: v.optional(v.pipe(v.number(), v.integer())),
  name: v.string(),
  status: WorkflowsWorkflowStatusObjectSchema,
})

export type WorkflowsWorkflow = v.InferOutput<typeof WorkflowsWorkflowSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-API-KEY', type: 'apiKey' }
export const JwtSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const KubernetesK8sDeploymentWriteRequestRequestBody = {
  content: { 'application/json': { schema: KubernetesK8sDeploymentWriteRequestSchema } },
  description: 'Deployment definition',
  required: true,
}
export const KubernetesK8sIngressControllerArrayRequestBody = {
  content: { 'application/json': { schema: v.array(KubernetesK8sIngressControllerSchema) } },
  description: 'Ingress controllers',
  required: true,
}
export const EndpointsEndpointDeleteBatchPayloadRequestBody = {
  content: { 'application/json': { schema: EndpointsEndpointDeleteBatchPayloadSchema } },
  description:
    'List of environments to delete, with optional deleteCluster flag to clean-up associated resources (cloud environments only)',
  required: true,
}
export const KubernetesK8sNamespaceDetailsRequestBody = {
  content: { 'application/json': { schema: KubernetesK8sNamespaceDetailsSchema } },
  description: 'Namespace details',
  required: true,
}
export const KubernetesK8sConfigMapWriteRequestRequestBody = {
  content: { 'application/json': { schema: KubernetesK8sConfigMapWriteRequestSchema } },
  description: 'ConfigMap definition',
  required: true,
}
export const KubernetesK8sIngressInfoRequestBody = {
  content: { 'application/json': { schema: KubernetesK8sIngressInfoSchema } },
  description: 'Ingress details',
  required: true,
}
export const KubernetesK8sSecretWriteRequestRequestBody = {
  content: { 'application/json': { schema: KubernetesK8sSecretWriteRequestSchema } },
  description: 'Secret definition',
  required: true,
}
export const KubernetesK8sServiceInfoRequestBody = {
  content: { 'application/json': { schema: KubernetesK8sServiceInfoSchema } },
  description: 'Service definition',
  required: true,
}

export const postAuthHandler = defineHandler({
  json: AuthAuthenticatePayloadSchema,
  response: AuthAuthenticateResponseSchema,
})

export const postAuthLogoutHandler = defineHandler({})

export const postAuthOauthValidateHandler = defineHandler({
  json: AuthOauthPayloadSchema,
  response: AuthAuthenticateResponseSchema,
})

export const postBackupHandler = defineHandler({ json: BackupBackupPayloadSchema })

export const getCustomTemplatesHandler = defineHandler({
  query: v.object({
    type: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3)]),
        ),
      ),
    ),
    edge: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: v.array(PortainerCustomTemplateSchema),
})

export const getCustomTemplatesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: PortainerCustomTemplateSchema,
})

export const putCustomTemplatesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: CustomtemplatesCustomTemplateUpdatePayloadSchema,
  response: PortainerCustomTemplateSchema,
})

export const deleteCustomTemplatesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getCustomTemplatesIdFileHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: CustomtemplatesFileResponseSchema,
})

export const putCustomTemplatesIdGitFetchHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: CustomtemplatesFileResponseSchema,
})

export const postCustomTemplatesCreateFileHandler = defineHandler({
  form: v.object({
    Title: v.pipe(v.string(), v.description('Title of the template')),
    Description: v.pipe(v.string(), v.description('Description of the template')),
    Note: v.pipe(
      v.string(),
      v.description('A note that will be displayed in the UI. Supports HTML content'),
    ),
    Platform: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', enum: [1, 2] }),
        v.transform((input) => Number(input)),
        v.union([v.literal(1), v.literal(2)]),
      ),
      v.description("Platform associated to the template (1 - 'linux', 2 - 'windows')"),
    ),
    Type: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', enum: [1, 2, 3] }),
        v.transform((input) => Number(input)),
        v.union([v.literal(1), v.literal(2), v.literal(3)]),
      ),
      v.description('Type of created stack (1 - swarm, 2 - compose, 3 - kubernetes)'),
    ),
    File: v.pipe(v.file(), v.description('File')),
    Logo: v.optional(v.pipe(v.string(), v.description("URL of the template's logo"))),
    Variables: v.optional(
      v.pipe(v.string(), v.description('A json array of variables definitions')),
    ),
  }),
  response: PortainerCustomTemplateSchema,
})

export const postCustomTemplatesCreateRepositoryHandler = defineHandler({
  json: CustomtemplatesCustomTemplateFromGitRepositoryPayloadSchema,
  response: PortainerCustomTemplateSchema,
})

export const postCustomTemplatesCreateStringHandler = defineHandler({
  json: CustomtemplatesCustomTemplateFromFileContentPayloadSchema,
  response: PortainerCustomTemplateSchema,
})

export const getDockerEnvironmentIdContainersContainerIdGpusHandler = defineHandler({
  param: v.object({
    environmentId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    containerId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: ContainersContainerGpusResponseSchema,
})

export const getDockerEnvironmentIdDashboardHandler = defineHandler({
  param: v.object({
    environmentId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: DockerDashboardResponseSchema,
})

export const getDockerEnvironmentIdImagesHandler = defineHandler({
  param: v.object({
    environmentId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      withUsage: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(ImagesImageResponseSchema),
})

export const getEdgeGroupsHandler = defineHandler({
  response: v.array(EdgegroupsDecoratedEdgeGroupSchema),
})

export const postEdgeGroupsHandler = defineHandler({
  json: EdgegroupsEdgeGroupCreatePayloadSchema,
  response: PortainerEdgeGroupSchema,
})

export const getEdgeGroupsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: PortainerEdgeGroupSchema,
})

export const putEdgeGroupsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: EdgegroupsEdgeGroupUpdatePayloadSchema,
  response: PortainerEdgeGroupSchema,
})

export const deleteEdgeGroupsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getEdgeJobsHandler = defineHandler({ response: v.array(PortainerEdgeJobSchema) })

export const getEdgeJobsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: PortainerEdgeJobSchema,
})

export const putEdgeJobsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: EdgejobsEdgeJobUpdatePayloadSchema,
  response: PortainerEdgeJobSchema,
})

export const deleteEdgeJobsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getEdgeJobsIdFileHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: EdgejobsEdgeJobFileResponseSchema,
})

export const getEdgeJobsIdTasksHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.array(EdgejobsTaskContainerSchema),
})

export const getEdgeJobsIdTasksTaskIDLogsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    taskID: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: EdgejobsFileResponseSchema,
})

export const postEdgeJobsIdTasksTaskIDLogsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    taskID: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const deleteEdgeJobsIdTasksTaskIDLogsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    taskID: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const postEdgeJobsCreateFileHandler = defineHandler({
  form: v.object({
    file: v.pipe(v.file(), v.description('Content of the Stack file')),
    Name: v.pipe(v.string(), v.description('Name of the stack')),
    CronExpression: v.pipe(v.string(), v.description('A cron expression to schedule this job')),
    EdgeGroups: v.pipe(v.string(), v.description('JSON stringified array of Edge Groups ids')),
    Endpoints: v.pipe(v.string(), v.description('JSON stringified array of Environment ids')),
    Recurring: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('If recurring'),
      ),
    ),
  }),
  response: PortainerEdgeGroupSchema,
})

export const postEdgeJobsCreateStringHandler = defineHandler({
  json: EdgejobsEdgeJobCreateFromFileContentPayloadSchema,
  response: PortainerEdgeGroupSchema,
})

export const getEdgeStacksHandler = defineHandler({
  query: v.partial(
    v.object({
      summarizeStatuses: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(PortainerEdgeStackSchema),
})

export const getEdgeStacksIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: PortainerEdgeStackSchema,
})

export const putEdgeStacksIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: EdgestacksUpdateEdgeStackPayloadSchema,
  response: PortainerEdgeStackSchema,
})

export const deleteEdgeStacksIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getEdgeStacksIdFileHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: EdgestacksStackFileResponseSchema,
})

export const putEdgeStacksIdStatusHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: EdgestacksUpdateStatusPayloadSchema,
  response: PortainerEdgeStackSchema,
})

export const postEdgeStacksCreateFileHandler = defineHandler({
  query: v.partial(v.object({ dryrun: v.string() })),
  form: v.object({
    Name: v.pipe(
      v.string(),
      v.description(
        'Name of the stack. it must only consist of lowercase alphanumeric characters, hyphens, or underscores as well as start with a letter or number',
      ),
    ),
    file: v.pipe(v.file(), v.description('Content of the Stack file')),
    EdgeGroups: v.pipe(v.string(), v.description('JSON stringified array of Edge Groups ids')),
    DeploymentType: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.description("deploy type 0 - 'compose', 1 - 'kubernetes'"),
    ),
    Registries: v.optional(
      v.pipe(
        v.string(),
        v.description('JSON stringified array of Registry ids to use for this stack'),
      ),
    ),
    UseManifestNamespaces: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          "Uses the manifest's namespaces instead of the default one, relevant only for kube environments",
        ),
      ),
    ),
    PrePullImage: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Pre Pull image'),
      ),
    ),
    RetryDeploy: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Retry deploy'),
      ),
    ),
  }),
  response: PortainerEdgeStackSchema,
})

export const postEdgeStacksCreateRepositoryHandler = defineHandler({
  query: v.partial(v.object({ dryrun: v.string() })),
  json: EdgestacksEdgeStackFromGitRepositoryPayloadSchema,
  response: PortainerEdgeStackSchema,
})

export const postEdgeStacksCreateStringHandler = defineHandler({
  query: v.partial(v.object({ dryrun: v.string() })),
  json: EdgestacksEdgeStackFromStringPayloadSchema,
  response: PortainerEdgeStackSchema,
})

export const getEndpointGroupsHandler = defineHandler({
  query: v.partial(
    v.object({
      size: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(EndpointgroupsEndpointGroupResponseSchema),
})

export const postEndpointGroupsHandler = defineHandler({
  json: EndpointgroupsEndpointGroupCreatePayloadSchema,
  response: PortainerEndpointGroupSchema,
})

export const getEndpointGroupsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      size: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: EndpointgroupsEndpointGroupResponseSchema,
})

export const putEndpointGroupsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: EndpointgroupsEndpointGroupUpdatePayloadSchema,
  response: PortainerEndpointGroupSchema,
})

export const deleteEndpointGroupsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const putEndpointGroupsIdEndpointsEndpointIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    endpointId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const deleteEndpointGroupsIdEndpointsEndpointIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    endpointId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getEndpointsHandler = defineHandler({
  query: v.partial(
    v.object({
      start: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.picklist([
        'Name',
        'Group',
        'Status',
        'LastCheckIn',
        'EdgeID',
        'PlatformType',
        'Health',
        'Id',
      ]),
      order: v.string(),
      search: v.string(),
      groupIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      ),
      status: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      ),
      types: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4, 5, 6, 7] }),
            v.transform((input) => Number(input)),
            v.union([
              v.literal(0),
              v.literal(1),
              v.literal(2),
              v.literal(3),
              v.literal(4),
              v.literal(5),
              v.literal(6),
              v.literal(7),
            ]),
          ),
        ),
      ),
      platformTypes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
          ),
        ),
      ),
      outdated: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      excludeGroupIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      ),
      tagIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      ),
      tagsPartialMatch: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      endpointIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      ),
      excludeIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      ),
      agentVersions: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      edgeAsync: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      edgeDeviceUntrusted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      edgeCheckInPassedSeconds: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      excludeSnapshots: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      name: v.string(),
      edgeStackId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      edgeStackStatus: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13] }),
        v.transform((input) => Number(input)),
        v.union([
          v.literal(0),
          v.literal(1),
          v.literal(2),
          v.literal(3),
          v.literal(4),
          v.literal(5),
          v.literal(6),
          v.literal(7),
          v.literal(8),
          v.literal(9),
          v.literal(10),
          v.literal(11),
          v.literal(12),
          v.literal(13),
        ]),
      ),
      edgeGroupIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      ),
      excludeEdgeGroupIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      ),
    }),
  ),
  response: v.array(PortainerEndpointSchema),
})

export const postEndpointsHandler = defineHandler({
  form: v.object({
    Name: v.pipe(
      v.string(),
      v.description(
        'Name that will be used to identify this environment(endpoint) (example: my-environment)',
      ),
    ),
    EndpointCreationType: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4, 5] }),
        v.transform((input) => Number(input)),
        v.union([
          v.literal(0),
          v.literal(1),
          v.literal(2),
          v.literal(3),
          v.literal(4),
          v.literal(5),
        ]),
      ),
      v.description(
        'Environment(Endpoint) type. Value must be one of: 1 (Local Docker environment), 2 (Agent environment), 3 (Azure environment), 4 (Edge agent environment) or 5 (Local Kubernetes Environment)',
      ),
    ),
    ContainerEngine: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Container engine used by the environment(endpoint). Value must be one of: 'docker' or 'podman'",
        ),
      ),
    ),
    URL: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'URL or IP address of a Docker host (example: docker.mydomain.tld:2375). Defaults to local if not specified (Linux: /var/run/docker.sock, Windows: //./pipe/docker_engine). Cannot be empty if EndpointCreationType is set to 4 (Edge agent environment)',
        ),
      ),
    ),
    PublicURL: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'URL or IP address where exposed containers will be reachable. Defaults to URL if not specified (example: docker.mydomain.tld:2375)',
        ),
      ),
    ),
    GroupID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'Environment(Endpoint) group identifier. If not specified will default to 1 (unassigned).',
        ),
      ),
    ),
    TLS: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Require TLS to connect against this environment(endpoint). Must be true if EndpointCreationType is set to 2 (Agent environment)',
        ),
      ),
    ),
    TLSSkipVerify: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Skip server verification when using TLS. Must be true if EndpointCreationType is set to 2 (Agent environment)',
        ),
      ),
    ),
    TLSSkipClientVerify: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Skip client verification when using TLS. Must be true if EndpointCreationType is set to 2 (Agent environment)',
        ),
      ),
    ),
    TLSCACertFile: v.optional(v.pipe(v.file(), v.description('TLS CA certificate file'))),
    TLSCertFile: v.optional(v.pipe(v.file(), v.description('TLS client certificate file'))),
    TLSKeyFile: v.optional(v.pipe(v.file(), v.description('TLS client key file'))),
    AzureApplicationID: v.optional(
      v.pipe(
        v.string(),
        v.description('Azure application ID. Required if environment(endpoint) type is set to 3'),
      ),
    ),
    AzureTenantID: v.optional(
      v.pipe(
        v.string(),
        v.description('Azure tenant ID. Required if environment(endpoint) type is set to 3'),
      ),
    ),
    AzureAuthenticationKey: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Azure authentication key. Required if environment(endpoint) type is set to 3',
        ),
      ),
    ),
    TagIds: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'JSON-parsable array of tag identifiers to which this environment(endpoint) is associated',
        ),
      ),
    ),
    EdgeCheckinInterval: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('The check in interval for edge agent (in seconds)'),
      ),
    ),
    EdgeTunnelServerAddress: v.optional(
      v.pipe(
        v.string(),
        v.description('URL or IP address that will be used to establish a reverse tunnel'),
      ),
    ),
    Gpus: v.optional(
      v.pipe(
        v.string(),
        v.description('List of GPUs - json stringified array of {name, value} structs'),
      ),
    ),
  }),
  response: PortainerEndpointSchema,
})

export const deleteEndpointsHandler = defineHandler({
  json: EndpointsEndpointDeleteBatchPayloadSchema,
  response: EndpointsEndpointDeleteBatchPartialResponseSchema,
})

export const getEndpointsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      excludeSnapshot: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: PortainerEndpointSchema,
})

export const putEndpointsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: EndpointsEndpointUpdatePayloadSchema,
  response: PortainerEndpointSchema,
})

export const deleteEndpointsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const putEndpointsIdAssociationHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const postEndpointsIdDockerV2BrowsePutHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(v.object({ volumeID: v.string() })),
  form: v.object({
    Path: v.pipe(v.string(), v.description('The destination path to upload the file to')),
    file: v.pipe(v.file(), v.description('The file to upload')),
  }),
})

export const getEndpointsIdDockerhubRegistryIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    registryId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: EndpointsDockerhubStatusResponseSchema,
})

export const postEndpointsIdEdgeJobsJobIDLogsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    jobID: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getEndpointsIdEdgeStacksStackIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    stackId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: EdgeStackPayloadSchema,
})

export const getEndpointsIdEdgeStatusHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const putEndpointsIdForceupdateserviceHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: EndpointsForceUpdateServicePayloadSchema,
  response: SwarmServiceUpdateResponseSchema,
})

export const getEndpointsIdKubernetesHelmHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(v.object({ namespace: v.string(), filter: v.string(), selector: v.string() })),
  response: v.array(ReleaseReleaseElementSchema),
})

export const postEndpointsIdKubernetesHelmHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      dryRun: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: HelmInstallChartPayloadSchema,
  response: ReleaseReleaseSchema,
})

export const getEndpointsIdKubernetesHelmReleaseHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    release: v.string(),
  }),
  query: v.partial(
    v.object({
      namespace: v.string(),
      showResources: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      revision: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: ReleaseReleaseSchema,
})

export const deleteEndpointsIdKubernetesHelmReleaseHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    release: v.string(),
  }),
  query: v.partial(v.object({ namespace: v.string() })),
})

export const getEndpointsIdKubernetesHelmReleaseHistoryHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    release: v.string(),
  }),
  query: v.partial(v.object({ namespace: v.string() })),
  response: v.array(ReleaseReleaseSchema),
})

export const postEndpointsIdKubernetesHelmReleaseRollbackHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    release: v.string(),
  }),
  query: v.partial(
    v.object({
      namespace: v.string(),
      revision: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      wait: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      waitForJobs: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      recreate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      force: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      timeout: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: ReleaseReleaseSchema,
})

export const getEndpointsIdRegistriesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(v.object({ namespace: v.string() })),
  response: v.array(PortainerRegistrySchema),
})

export const putEndpointsIdRegistriesRegistryIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    registryId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: EndpointsRegistryAccessPayloadSchema,
})

export const putEndpointsIdSettingsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: EndpointsEndpointSettingsUpdatePayloadSchema,
  response: PortainerEndpointSchema,
})

export const postEndpointsIdSnapshotHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const postEndpointsDeleteHandler = defineHandler({
  json: EndpointsEndpointDeleteBatchPayloadSchema,
  response: EndpointsEndpointDeleteBatchPartialResponseSchema,
})

export const postEndpointsGlobalKeyHandler = defineHandler({})

export const putEndpointsRelationsHandler = defineHandler({
  json: EndpointsEndpointUpdateRelationsPayloadSchema,
})

export const postEndpointsSnapshotHandler = defineHandler({})

export const getEndpointsSummaryHandler = defineHandler({
  response: EndpointsEnvironmentSummaryCountsResponseSchema,
})

export const postGitopsRepoFilePreviewHandler = defineHandler({
  json: GitopsRepositoryFilePreviewPayloadSchema,
  response: GitopsFileResponseSchema,
})

export const getGitopsSourcesHandler = defineHandler({
  query: v.partial(
    v.object({
      search: v.string(),
      sort: v.string(),
      order: v.string(),
      start: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      status: v.string(),
      type: v.picklist(['git', 'helm', 'oci']),
    }),
  ),
  response: v.array(SourcesSourceSchema),
})

export const getGitopsSourcesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: SourcesSourceDetailSchema,
})

export const putGitopsSourcesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: SourcesGitSourceUpdatePayloadSchema,
  response: PortainerSourceSchema,
})

export const deleteGitopsSourcesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const putGitopsSourcesIdAccessHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: SourcesSourceAccessUpdatePayloadSchema,
  response: PortainerSourceSchema,
})

export const postGitopsSourcesIdTestHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: SourcesGitSourceUpdatePayloadSchema,
  response: SourcesConnectionTestResultSchema,
})

export const getGitopsSourcesIdWorkflowsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.array(SourcesWorkflowSchema),
})

export const postGitopsSourcesGitHandler = defineHandler({
  json: SourcesGitSourceCreatePayloadSchema,
  response: PortainerSourceSchema,
})

export const getGitopsSourcesSummaryHandler = defineHandler({
  response: WorkflowsStatusSummarySchema,
})

export const postGitopsSourcesTestHandler = defineHandler({
  json: SourcesGitSourceCreatePayloadSchema,
  response: SourcesConnectionTestResultSchema,
})

export const getGitopsWorkflowsHandler = defineHandler({
  query: v.partial(
    v.object({
      search: v.string(),
      sort: v.picklist(['name', 'status', 'creationDate', 'lastSyncDate']),
      order: v.picklist(['asc', 'desc']),
      start: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      endpointIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      ),
      status: v.picklist(['healthy', 'syncing', 'error', 'paused', 'unknown']),
      type: v.literal('stack'),
      platform: v.picklist(['dockerStandalone', 'dockerSwarm', 'kubernetes']),
    }),
  ),
  response: v.array(WorkflowsWorkflowSchema),
})

export const getGitopsWorkflowsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: WorkflowsWorkflowSchema,
})

export const getGitopsWorkflowsSummaryHandler = defineHandler({
  response: WorkflowsStatusSummarySchema,
})

export const getKubernetesIdApplicationsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({ namespace: v.string(), nodeName: v.string() }),
  response: v.array(KubernetesK8sApplicationSchema),
})

export const getKubernetesIdApplicationsCountHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.pipe(v.number(), v.integer()),
})

export const postKubernetesIdClusterRoleBindingsDeleteHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.array(v.string()),
})

export const postKubernetesIdClusterRolesDeleteHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.array(v.string()),
})

export const getKubernetesIdClusterrolebindingsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.array(KubernetesK8sClusterRoleBindingSchema),
})

export const getKubernetesIdClusterrolesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.array(KubernetesK8sClusterRoleSchema),
})

export const getKubernetesIdConfigmapsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    isUsed: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
  }),
  response: v.array(KubernetesK8sConfigMapSchema),
})

export const getKubernetesIdConfigmapsCountHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.pipe(v.number(), v.integer()),
})

export const getKubernetesIdCronJobsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.array(KubernetesK8sCronJobSchema),
})

export const postKubernetesIdCronJobsDeleteHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: KubernetesK8sCronJobDeleteRequestsSchema,
})

export const getKubernetesIdDashboardHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.array(KubernetesK8sDashboardSchema),
})

export const getKubernetesIdDeploymentsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(v.object({ labelSelector: v.string(), fieldSelector: v.string() })),
  response: KubernetesKubernetesDeploymentListResponseSchema,
})

export const getKubernetesIdDescribeHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({ name: v.string(), kind: v.string(), namespace: v.optional(v.string()) }),
  response: KubernetesDescribeResourceResponseSchema,
})

export const getKubernetesIdEventsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(v.object({ resourceId: v.string() })),
  response: v.array(KubernetesK8sEventSchema),
})

export const getKubernetesIdIngressclassesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.array(KubernetesK8sIngressClassSchema),
})

export const getKubernetesIdIngresscontrollersHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      allowedOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(KubernetesK8sIngressControllerSchema),
})

export const putKubernetesIdIngresscontrollersHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.array(KubernetesK8sIngressControllerSchema),
})

export const getKubernetesIdIngressesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      withServices: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(KubernetesK8sIngressInfoSchema),
})

export const getKubernetesIdIngressesCountHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.pipe(v.number(), v.integer()),
})

export const postKubernetesIdIngressesDeleteHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: KubernetesK8sIngressDeleteRequestsSchema,
})

export const getKubernetesIdJobsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      includeCronJobChildren: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(KubernetesK8sJobSchema),
})

export const postKubernetesIdJobsDeleteHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: KubernetesK8sJobDeleteRequestsSchema,
})

export const postKubernetesIdManifestsDryRunHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: KubernetesManifestDryRunPayloadSchema,
  response: KubernetesManifestDryRunResponseSchema,
})

export const getKubernetesIdMaxResourceLimitsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: PortainerK8sNodesLimitsSchema,
})

export const getKubernetesIdMetricsApplicationsResourcesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({ node: v.string() }),
  response: KubernetesK8sApplicationResourceSchema,
})

export const getKubernetesIdMetricsNodesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: V1beta1NodeMetricsListSchema,
})

export const getKubernetesIdMetricsNodesNameHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    name: v.string(),
  }),
  response: V1beta1NodeMetricsSchema,
})

export const getKubernetesIdMetricsPodsNamespaceNameHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
    name: v.string(),
  }),
  response: V1beta1PodMetricsSchema,
})

export const getKubernetesIdMetricsPodsNamespaceNamespaceHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
  }),
  response: V1beta1PodMetricsListSchema,
})

export const getKubernetesIdNamespacesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      withResourceQuota: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      withUnhealthyEvents: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(PortainerK8sNamespaceInfoSchema),
})

export const putKubernetesIdNamespacesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
  }),
  json: KubernetesK8sNamespaceDetailsSchema,
  response: PortainerK8sNamespaceInfoSchema,
})

export const postKubernetesIdNamespacesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: KubernetesK8sNamespaceDetailsSchema,
  response: KubernetesKubernetesCreateNamespaceResponseSchema,
})

export const deleteKubernetesIdNamespacesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.array(v.string()),
})

export const getKubernetesIdNamespacesNamespaceHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
  }),
  query: v.partial(
    v.object({
      withResourceQuota: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: PortainerK8sNamespaceInfoSchema,
})

export const putKubernetesIdNamespacesNamespaceHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
  }),
  json: KubernetesK8sNamespaceDetailsSchema,
  response: PortainerK8sNamespaceInfoSchema,
})

export const postKubernetesIdNamespacesNamespaceConfigmapsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
  }),
  json: KubernetesK8sConfigMapWriteRequestSchema,
  response: KubernetesK8sConfigMapSchema,
})

export const getKubernetesIdNamespacesNamespaceConfigmapsConfigmapHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
    configmap: v.string(),
  }),
  response: KubernetesK8sConfigMapSchema,
})

export const putKubernetesIdNamespacesNamespaceConfigmapsConfigmapHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
    configmap: v.string(),
  }),
  json: KubernetesK8sConfigMapWriteRequestSchema,
  response: KubernetesK8sConfigMapSchema,
})

export const deleteKubernetesIdNamespacesNamespaceConfigmapsConfigmapHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
    configmap: v.string(),
  }),
})

export const getKubernetesIdNamespacesNamespaceDeploymentsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
  }),
  query: v.partial(v.object({ labelSelector: v.string(), fieldSelector: v.string() })),
  response: KubernetesKubernetesDeploymentListResponseSchema,
})

export const postKubernetesIdNamespacesNamespaceDeploymentsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
  }),
  json: KubernetesK8sDeploymentWriteRequestSchema,
  response: KubernetesKubernetesDeploymentResponseSchema,
})

export const getKubernetesIdNamespacesNamespaceDeploymentsNameHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
    name: v.string(),
  }),
  response: KubernetesKubernetesDeploymentResponseSchema,
})

export const putKubernetesIdNamespacesNamespaceDeploymentsNameHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
    name: v.string(),
  }),
  json: KubernetesK8sDeploymentWriteRequestSchema,
  response: KubernetesKubernetesDeploymentResponseSchema,
})

export const deleteKubernetesIdNamespacesNamespaceDeploymentsNameHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
    name: v.string(),
  }),
})

export const patchKubernetesIdNamespacesNamespaceDeploymentsNameHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
    name: v.string(),
  }),
  json: KubernetesK8sDeploymentPatchRequestSchema,
  response: KubernetesKubernetesDeploymentResponseSchema,
})

export const postKubernetesIdNamespacesNamespaceDeploymentsNameRollbackHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
    name: v.string(),
  }),
  json: KubernetesK8sDeploymentRollbackRequestSchema,
  response: KubernetesKubernetesDeploymentResponseSchema,
})

export const putKubernetesIdNamespacesNamespaceDeploymentsNameScaleHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
    name: v.string(),
  }),
  json: KubernetesK8sDeploymentScaleRequestSchema,
  response: KubernetesKubernetesDeploymentResponseSchema,
})

export const getKubernetesIdNamespacesNamespaceEventsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
  }),
  query: v.partial(v.object({ resourceId: v.string() })),
  response: v.array(KubernetesK8sEventSchema),
})

export const getKubernetesIdNamespacesNamespaceIngresscontrollersHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
  }),
  response: v.array(KubernetesK8sIngressControllerSchema),
})

export const putKubernetesIdNamespacesNamespaceIngresscontrollersHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
  }),
  json: v.array(KubernetesK8sIngressControllerSchema),
})

export const getKubernetesIdNamespacesNamespaceIngressesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
  }),
  response: v.array(KubernetesK8sIngressInfoSchema),
})

export const putKubernetesIdNamespacesNamespaceIngressesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
  }),
  json: KubernetesK8sIngressInfoSchema,
})

export const postKubernetesIdNamespacesNamespaceIngressesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
  }),
  json: KubernetesK8sIngressInfoSchema,
})

export const getKubernetesIdNamespacesNamespaceIngressesIngressHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
    ingress: v.string(),
  }),
  response: KubernetesK8sIngressInfoSchema,
})

export const getKubernetesIdNamespacesNamespacePersistentVolumeClaimsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
  }),
  response: v.array(KubernetesK8sPersistentVolumeClaimSchema),
})

export const postKubernetesIdNamespacesNamespacePersistentVolumeClaimsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
  }),
  json: KubernetesK8sPersistentVolumeClaimCreateRequestSchema,
  response: KubernetesK8sPersistentVolumeClaimSchema,
})

export const getKubernetesIdNamespacesNamespacePersistentVolumeClaimsNameHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
    name: v.string(),
  }),
  response: KubernetesK8sPersistentVolumeClaimSchema,
})

export const getKubernetesIdNamespacesNamespacePodsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
  }),
  query: v.partial(v.object({ labelSelector: v.string(), fieldSelector: v.string() })),
  response: KubernetesKubernetesPodListResponseSchema,
})

export const deleteKubernetesIdNamespacesNamespacePodsNameHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
    name: v.string(),
  }),
})

export const getKubernetesIdNamespacesNamespacePodsNameLogHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
    name: v.string(),
  }),
  query: v.partial(
    v.object({
      container: v.string(),
      tailLines: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sinceSeconds: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      timestamps: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      previous: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      follow: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const postKubernetesIdNamespacesNamespacePodsNameRestartHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
    name: v.string(),
  }),
})

export const getKubernetesIdNamespacesNamespaceReplicasetsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
  }),
  query: v.partial(
    v.object({ deployment: v.string(), labelSelector: v.string(), fieldSelector: v.string() }),
  ),
  response: KubernetesKubernetesReplicaSetListResponseSchema,
})

export const getKubernetesIdNamespacesNamespaceResourceQuotasHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
  }),
  response: KubernetesKubernetesResourceQuotaListResponseSchema,
})

export const postKubernetesIdNamespacesNamespaceSecretsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
  }),
  json: KubernetesK8sSecretWriteRequestSchema,
  response: KubernetesK8sSecretSchema,
})

export const getKubernetesIdNamespacesNamespaceSecretsSecretHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
    secret: v.string(),
  }),
  response: KubernetesK8sSecretSchema,
})

export const putKubernetesIdNamespacesNamespaceSecretsSecretHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
    secret: v.string(),
  }),
  json: KubernetesK8sSecretWriteRequestSchema,
  response: KubernetesK8sSecretSchema,
})

export const deleteKubernetesIdNamespacesNamespaceSecretsSecretHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
    secret: v.string(),
  }),
})

export const getKubernetesIdNamespacesNamespaceServiceAccountsNameHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
    name: v.string(),
  }),
  response: KubernetesK8sServiceAccountSchema,
})

export const putKubernetesIdNamespacesNamespaceServiceAccountsNameImagePullSecretsHandler =
  defineHandler({
    param: v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      namespace: v.string(),
      name: v.string(),
    }),
    json: KubernetesK8sServiceAccountImagePullSecretsUpdatePayloadSchema,
  })

export const getKubernetesIdNamespacesNamespaceServicesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
  }),
  response: v.array(KubernetesK8sServiceInfoSchema),
})

export const putKubernetesIdNamespacesNamespaceServicesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
  }),
  json: KubernetesK8sServiceInfoSchema,
})

export const postKubernetesIdNamespacesNamespaceServicesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
  }),
  json: KubernetesK8sServiceInfoSchema,
})

export const putKubernetesIdNamespacesNamespaceSystemHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
  }),
  json: KubernetesNamespacesToggleSystemPayloadSchema,
})

export const getKubernetesIdNamespacesNamespaceVolumesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
  }),
  query: v.partial(
    v.object({
      withApplications: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.record(v.string(), KubernetesK8sVolumeInfoSchema),
})

export const getKubernetesIdNamespacesCountHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.pipe(v.number(), v.integer()),
})

export const getKubernetesIdNodesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.array(KubernetesKubernetesNodeResponseSchema),
})

export const postKubernetesIdNodesNameDrainHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    name: v.string(),
  }),
  json: KubernetesDrainNodePayloadSchema,
})

export const getKubernetesIdNodesLimitsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: PortainerK8sNodesLimitsSchema,
})

export const getKubernetesIdPersistentVolumeClaimsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.array(KubernetesK8sPersistentVolumeClaimSchema),
})

export const postKubernetesIdPersistentVolumeClaimsDeleteHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.array(KubernetesK8sVolumeDeleteRequestSchema),
})

export const putKubernetesIdPersistentVolumeClaimsResizeHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: KubernetesK8sPVCResizeRequestSchema,
})

export const getKubernetesIdPersistentVolumesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.array(KubernetesK8sPersistentVolumeSchema),
})

export const getKubernetesIdPersistentVolumesNameHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    name: v.string(),
  }),
  response: KubernetesK8sPersistentVolumeSchema,
})

export const postKubernetesIdPersistentVolumesDeleteHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.array(v.string()),
})

export const putKubernetesIdPersistentVolumesReclaimPolicyHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: KubernetesK8sPVReclaimPolicyRequestSchema,
})

export const getKubernetesIdPodsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(v.object({ labelSelector: v.string(), fieldSelector: v.string() })),
  response: KubernetesKubernetesPodListResponseSchema,
})

export const getKubernetesIdRbacEnabledHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.boolean(),
})

export const postKubernetesIdRoleBindingsDeleteHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: KubernetesK8sRoleBindingDeleteRequestsSchema,
})

export const getKubernetesIdRolebindingsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.array(KubernetesK8sRoleBindingSchema),
})

export const getKubernetesIdRolesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.array(KubernetesK8sRoleSchema),
})

export const postKubernetesIdRolesDeleteHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: KubernetesK8sRoleDeleteRequestsSchema,
})

export const getKubernetesIdSecretsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    isUsed: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
  }),
  response: v.array(KubernetesK8sSecretSchema),
})

export const getKubernetesIdSecretsCountHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.pipe(v.number(), v.integer()),
})

export const postKubernetesIdServiceAccountsDeleteHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: KubernetesK8sServiceAccountDeleteRequestsSchema,
})

export const getKubernetesIdServiceaccountsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.array(KubernetesK8sServiceAccountSchema),
})

export const getKubernetesIdServicesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      withApplications: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(KubernetesK8sServiceInfoSchema),
})

export const getKubernetesIdServicesCountHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.pipe(v.number(), v.integer()),
})

export const postKubernetesIdServicesDeleteHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: KubernetesK8sServiceDeleteRequestsSchema,
})

export const getKubernetesIdStorageClassesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.array(KubernetesK8sStorageClassSchema),
})

export const getKubernetesIdStorageClassesNameHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    name: v.string(),
  }),
  response: KubernetesK8sStorageClassSchema,
})

export const putKubernetesIdStorageClassesNameDefaultHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    name: v.string(),
  }),
})

export const postKubernetesIdStorageClassesDeleteHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.array(v.string()),
})

export const getKubernetesIdVersionHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: KubernetesKubernetesVersionResponseSchema,
})

export const getKubernetesIdVolumesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      withApplications: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.record(v.string(), KubernetesK8sVolumeInfoSchema),
})

export const getKubernetesIdVolumesNamespaceVolumeHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
    volume: v.string(),
  }),
  response: KubernetesK8sVolumeInfoSchema,
})

export const getKubernetesIdVolumesCountHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.pipe(v.number(), v.integer()),
})

export const getKubernetesConfigHandler = defineHandler({
  query: v.partial(
    v.object({
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      ),
      excludeIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      ),
    }),
  ),
  response: v.any(),
})

export const postLdapCheckHandler = defineHandler({ json: LdapCheckPayloadSchema })

export const getMotdHandler = defineHandler({ response: MotdMotdSchema })

export const getRegistriesHandler = defineHandler({ response: v.array(PortainerRegistrySchema) })

export const postRegistriesHandler = defineHandler({
  json: RegistriesRegistryCreatePayloadSchema,
  response: PortainerRegistrySchema,
})

export const getRegistriesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: PortainerRegistrySchema,
})

export const putRegistriesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: RegistriesRegistryUpdatePayloadSchema,
  response: PortainerRegistrySchema,
})

export const deleteRegistriesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const postRegistriesIdConfigureHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: RegistriesRegistryConfigurePayloadSchema,
})

export const postRegistriesPingHandler = defineHandler({
  json: RegistriesRegistryPingPayloadSchema,
  response: RegistriesRegistryPingResponseSchema,
})

export const postResourceControlsHandler = defineHandler({
  json: ResourcecontrolsResourceControlCreatePayloadSchema,
  response: PortainerResourceControlSchema,
})

export const putResourceControlsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: ResourcecontrolsResourceControlUpdatePayloadSchema,
  response: PortainerResourceControlSchema,
})

export const deleteResourceControlsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const postRestoreHandler = defineHandler({
  header: v.partial(v.object({ 'x-setup-token': v.string() })),
  json: BackupRestorePayloadSchema,
})

export const getRolesHandler = defineHandler({ response: v.array(PortainerRoleSchema) })

export const getSettingsHandler = defineHandler({ response: PortainerSettingsSchema })

export const putSettingsHandler = defineHandler({
  json: SettingsSettingsUpdatePayloadSchema,
  response: PortainerSettingsSchema,
})

export const getSettingsPublicHandler = defineHandler({
  response: SettingsPublicSettingsResponseSchema,
})

export const getSslHandler = defineHandler({ response: PortainerSSLSettingsSchema })

export const putSslHandler = defineHandler({ json: SslSslUpdatePayloadSchema })

export const getStacksHandler = defineHandler({
  query: v.partial(v.object({ filters: v.string() })),
})

export const getStacksIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: StacksStackResponseSchema,
})

export const putStacksIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      endpointId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  json: StacksUpdateSwarmStackPayloadSchema,
  response: PortainerStackSchema,
})

export const deleteStacksIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    external: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    endpointId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const putStacksIdAssociateHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    endpointId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    swarmId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    orphanedRunning: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
  }),
  response: PortainerStackSchema,
})

export const getStacksIdFileHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: StacksStackFileResponseSchema,
})

export const postStacksIdGitHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      endpointId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  json: StacksStackGitUpdatePayloadSchema,
  response: StacksStackResponseSchema,
})

export const putStacksIdGitRedeployHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      endpointId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  json: StacksStackGitRedeployPayloadSchema,
  response: PortainerStackSchema,
})

export const postStacksIdMigrateHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: StacksStackMigratePayloadSchema,
  response: PortainerStackSchema,
})

export const postStacksIdStartHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    endpointId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const postStacksIdStopHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    endpointId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const postStacksCreateKubernetesRepositoryHandler = defineHandler({
  query: v.object({
    endpointId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: StacksKubernetesGitDeploymentPayloadSchema,
  response: StacksCreateKubernetesStackResponseSchema,
})

export const postStacksCreateKubernetesStringHandler = defineHandler({
  query: v.object({
    endpointId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: StacksKubernetesStringDeploymentPayloadSchema,
  response: StacksCreateKubernetesStackResponseSchema,
})

export const postStacksCreateKubernetesUrlHandler = defineHandler({
  query: v.object({
    endpointId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: StacksKubernetesManifestURLDeploymentPayloadSchema,
  response: StacksCreateKubernetesStackResponseSchema,
})

export const postStacksCreateStandaloneFileHandler = defineHandler({
  query: v.object({
    endpointId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  form: v.object({
    Name: v.pipe(v.string(), v.description('Name of the stack')),
    Env: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Environment variables passed during deployment, represented as a JSON array [{'name': 'name', 'value': 'value'}].",
        ),
      ),
    ),
    file: v.optional(v.pipe(v.file(), v.description('Stack file'))),
  }),
  response: PortainerStackSchema,
})

export const postStacksCreateStandaloneRepositoryHandler = defineHandler({
  query: v.object({
    endpointId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: StacksComposeStackFromGitRepositoryPayloadSchema,
  response: PortainerStackSchema,
})

export const postStacksCreateStandaloneStringHandler = defineHandler({
  query: v.object({
    endpointId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: StacksComposeStackFromFileContentPayloadSchema,
  response: PortainerStackSchema,
})

export const postStacksCreateSwarmFileHandler = defineHandler({
  query: v.object({
    endpointId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  form: v.partial(
    v.object({
      Name: v.pipe(v.string(), v.description('Name of the stack')),
      SwarmID: v.pipe(v.string(), v.description('Swarm cluster identifier.')),
      Env: v.pipe(
        v.string(),
        v.description(
          "Environment variables passed during deployment, represented as a JSON array [{'name': 'name', 'value': 'value'}]. Optional",
        ),
      ),
      file: v.pipe(v.file(), v.description('Stack file')),
    }),
  ),
  response: PortainerStackSchema,
})

export const postStacksCreateSwarmRepositoryHandler = defineHandler({
  query: v.object({
    endpointId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: StacksSwarmStackFromGitRepositoryPayloadSchema,
  response: PortainerStackSchema,
})

export const postStacksCreateSwarmStringHandler = defineHandler({
  query: v.object({
    endpointId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: StacksSwarmStackFromFileContentPayloadSchema,
  response: PortainerStackSchema,
})

export const deleteStacksNameNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    external: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    endpointId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const postStacksWebhooksWebhookIDHandler = defineHandler({
  param: v.object({ webhookID: v.string() }),
})

export const getStatusHandler = defineHandler({ response: SystemStatusSchema })

export const getSystemInfoHandler = defineHandler({ response: SystemSystemInfoResponseSchema })

export const getSystemNodesHandler = defineHandler({ response: SystemNodesCountResponseSchema })

export const getSystemStatusHandler = defineHandler({ response: SystemStatusSchema })

export const postSystemUpgradeHandler = defineHandler({ response: SystemStatusSchema })

export const getSystemVersionHandler = defineHandler({ response: SystemVersionResponseSchema })

export const getTagsHandler = defineHandler({ response: v.array(PortainerTagSchema) })

export const postTagsHandler = defineHandler({
  json: TagsTagCreatePayloadSchema,
  response: PortainerTagSchema,
})

export const deleteTagsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getTeamMembershipsHandler = defineHandler({
  response: v.array(PortainerTeamMembershipSchema),
})

export const postTeamMembershipsHandler = defineHandler({
  json: TeammembershipsTeamMembershipCreatePayloadSchema,
  response: PortainerTeamMembershipSchema,
})

export const putTeamMembershipsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: TeammembershipsTeamMembershipUpdatePayloadSchema,
  response: PortainerTeamMembershipSchema,
})

export const deleteTeamMembershipsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getTeamsHandler = defineHandler({
  query: v.partial(
    v.object({
      onlyLedTeams: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      environmentId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(PortainerTeamSchema),
})

export const postTeamsHandler = defineHandler({
  json: TeamsTeamCreatePayloadSchema,
  response: PortainerTeamSchema,
})

export const getTeamsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: PortainerTeamSchema,
})

export const putTeamsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: TeamsTeamUpdatePayloadSchema,
  response: PortainerTeamSchema,
})

export const deleteTeamsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getTeamsIdMembershipsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.array(PortainerTeamMembershipSchema),
})

export const getTemplatesHandler = defineHandler({ response: TemplatesListResponseSchema })

export const postTemplatesIdFileHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: TemplatesFileResponseSchema,
})

export const getTemplatesHelmHandler = defineHandler({
  query: v.object({
    repo: v.string(),
    chart: v.optional(v.string()),
    useCache: v.optional(v.string()),
  }),
  response: v.string(),
})

export const getTemplatesHelmCommandHandler = defineHandler({
  param: v.object({ command: v.string() }),
  query: v.object({
    repo: v.optional(v.string()),
    chart: v.string(),
    version: v.optional(v.string()),
  }),
})

export const postUploadTlsCertificateHandler = defineHandler({
  param: v.object({ certificate: v.picklist(['ca', 'cert', 'key']) }),
  form: v.object({
    folder: v.pipe(
      v.string(),
      v.description('Folder where the TLS file will be stored. Will be created if not existing'),
    ),
    file: v.pipe(v.file(), v.description('The file to upload')),
  }),
})

export const getUsersHandler = defineHandler({
  query: v.partial(
    v.object({
      environmentId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(PortainerUserSchema),
})

export const postUsersHandler = defineHandler({
  json: UsersUserCreatePayloadSchema,
  response: PortainerUserSchema,
})

export const getUsersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: PortainerUserSchema,
})

export const putUsersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: UsersUserUpdatePayloadSchema,
  response: PortainerUserSchema,
})

export const deleteUsersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getUsersIdEffectiveAccessHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.array(UsersEffectiveAccessEntrySchema),
})

export const getUsersIdHelmRepositoriesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: UsersHelmUserRepositoryResponseSchema,
})

export const postUsersIdHelmRepositoriesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: UsersAddHelmRepoUrlPayloadSchema,
  response: PortainerHelmUserRepositorySchema,
})

export const deleteUsersIdHelmRepositoriesRepositoryIDHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    repositoryID: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getUsersIdMembershipsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: PortainerTeamMembershipSchema,
})

export const putUsersIdPasswdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: UsersUserUpdatePasswordPayloadSchema,
})

export const getUsersIdTokensHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.array(PortainerAPIKeySchema),
})

export const postUsersIdTokensHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: UsersUserAccessTokenCreatePayloadSchema,
  response: UsersAccessTokenResponseSchema,
})

export const deleteUsersIdTokensKeyIDHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    keyID: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getUsersAdminCheckHandler = defineHandler({})

export const postUsersAdminInitHandler = defineHandler({
  header: v.partial(v.object({ 'x-setup-token': v.string() })),
  json: UsersAdminInitPayloadSchema,
  response: PortainerUserSchema,
})

export const getUsersMeHandler = defineHandler({ response: PortainerUserSchema })

export const getWebhooksHandler = defineHandler({
  query: v.partial(v.object({ filters: v.string() })),
  response: v.array(PortainerWebhookSchema),
})

export const postWebhooksHandler = defineHandler({
  json: WebhooksWebhookCreatePayloadSchema,
  response: PortainerWebhookSchema,
})

export const putWebhooksIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WebhooksWebhookUpdatePayloadSchema,
  response: PortainerWebhookSchema,
})

export const postWebhooksIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const deleteWebhooksIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getWebsocketAttachHandler = defineHandler({
  query: v.object({
    endpointId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    nodeName: v.optional(v.string()),
  }),
})

export const getWebsocketExecHandler = defineHandler({
  query: v.object({
    endpointId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    nodeName: v.optional(v.string()),
  }),
})

export const getWebsocketKubernetesShellHandler = defineHandler({
  query: v.object({
    endpointId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getWebsocketPodHandler = defineHandler({
  query: v.object({
    endpointId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    namespace: v.string(),
    podName: v.string(),
    containerName: v.string(),
    command: v.string(),
  }),
})
