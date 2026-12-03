import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const AuthAuthenticatePayloadSchema = Type.Object(
  {
    Password: Type.String({ description: 'Password', examples: ['mypassword'] }),
    Username: Type.String({ description: 'Username', examples: ['admin'] }),
  },
  { ref: 'auth.authenticatePayload' },
)

export type AuthAuthenticatePayload = Static<typeof AuthAuthenticatePayloadSchema>

export const AuthAuthenticateResponseSchema = Type.Object(
  {
    jwt: Type.Optional(
      Type.String({
        description: 'JWT token used to authenticate against the API',
        examples: [
          'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789abcdefghijklmnopqrstuvwxyzAB',
        ],
      }),
    ),
  },
  { ref: 'auth.authenticateResponse' },
)

export type AuthAuthenticateResponse = Static<typeof AuthAuthenticateResponseSchema>

export const AuthOauthPayloadSchema = Type.Object(
  { Code: Type.Optional(Type.String({ description: 'OAuth code returned from OAuth Provided' })) },
  { ref: 'auth.oauthPayload' },
)

export type AuthOauthPayload = Static<typeof AuthOauthPayloadSchema>

export const BackupBackupPayloadSchema = Type.Object(
  { Password: Type.Optional(Type.String()) },
  { ref: 'backup.backupPayload' },
)

export type BackupBackupPayload = Static<typeof BackupBackupPayloadSchema>

export const BackupRestorePayloadSchema = Type.Object(
  {
    FileContent: Type.Optional(Type.Array(Type.Integer())),
    FileName: Type.Optional(Type.String()),
    Password: Type.Optional(Type.String()),
  },
  { ref: 'backup.restorePayload' },
)

export type BackupRestorePayload = Static<typeof BackupRestorePayloadSchema>

export const BuildBuildInfoSchema = Type.Object(
  {
    BuildNumber: Type.Optional(Type.String()),
    GitCommit: Type.Optional(Type.String()),
    GoVersion: Type.Optional(Type.String()),
    ImageTag: Type.Optional(Type.String()),
    NodejsVersion: Type.Optional(Type.String()),
    PnpmVersion: Type.Optional(Type.String()),
    WebpackVersion: Type.Optional(Type.String()),
  },
  { ref: 'build.BuildInfo' },
)

export type BuildBuildInfo = Static<typeof BuildBuildInfoSchema>

export const BuildDependenciesInfoSchema = Type.Object(
  {
    ComposeVersion: Type.Optional(Type.String()),
    DockerVersion: Type.Optional(Type.String()),
    HelmVersion: Type.Optional(Type.String()),
    KubectlVersion: Type.Optional(Type.String()),
  },
  { ref: 'build.DependenciesInfo' },
)

export type BuildDependenciesInfo = Static<typeof BuildDependenciesInfoSchema>

export const BuildRuntimeInfoSchema = Type.Object(
  { Env: Type.Optional(Type.Array(Type.String())) },
  { ref: 'build.RuntimeInfo' },
)

export type BuildRuntimeInfo = Static<typeof BuildRuntimeInfoSchema>

export const ContainersContainerGpusResponseSchema = Type.Object(
  { gpus: Type.Optional(Type.String()) },
  { ref: 'containers.containerGpusResponse' },
)

export type ContainersContainerGpusResponse = Static<typeof ContainersContainerGpusResponseSchema>

export const PortainerCustomTemplatePlatformSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2)],
  { ref: 'portainer.CustomTemplatePlatform' },
)

export type PortainerCustomTemplatePlatform = Static<typeof PortainerCustomTemplatePlatformSchema>

export const PortainerStackTypeSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)],
  { ref: 'portainer.StackType' },
)

export type PortainerStackType = Static<typeof PortainerStackTypeSchema>

export const PortainerCustomTemplateVariableDefinitionSchema = Type.Object(
  {
    defaultValue: Type.Optional(Type.String({ examples: ['default value'] })),
    description: Type.Optional(Type.String({ examples: ['Description'] })),
    label: Type.Optional(Type.String({ examples: ['My Variable'] })),
    name: Type.Optional(Type.String({ examples: ['MY_VAR'] })),
  },
  { ref: 'portainer.CustomTemplateVariableDefinition' },
)

export type PortainerCustomTemplateVariableDefinition = Static<
  typeof PortainerCustomTemplateVariableDefinitionSchema
>

export const CustomtemplatesCustomTemplateFromFileContentPayloadSchema = Type.Object(
  {
    Description: Type.String({
      description: 'Description of the template',
      examples: ['High performance web server'],
    }),
    EdgeTemplate: Type.Optional(
      Type.Boolean({
        description: 'EdgeTemplate indicates if this template purpose for Edge Stack',
        examples: [false],
      }),
    ),
    FileContent: Type.String({ description: 'Content of stack file' }),
    Logo: Type.Optional(
      Type.String({
        description: "URL of the template's logo",
        examples: ['https://portainer.io/img/logo.svg'],
      }),
    ),
    Note: Type.Optional(
      Type.String({
        description: 'A note that will be displayed in the UI. Supports HTML content',
        examples: ['This is my <b>custom</b> template'],
      }),
    ),
    Platform: Type.Optional(PortainerCustomTemplatePlatformSchema),
    Title: Type.String({ description: 'Title of the template', examples: ['Nginx'] }),
    Type: PortainerStackTypeSchema,
    Variables: Type.Optional(
      Type.Array(PortainerCustomTemplateVariableDefinitionSchema, {
        description: 'Definitions of variables in the stack file',
      }),
    ),
  },
  { ref: 'customtemplates.customTemplateFromFileContentPayload' },
)

export type CustomtemplatesCustomTemplateFromFileContentPayload = Static<
  typeof CustomtemplatesCustomTemplateFromFileContentPayloadSchema
>

export const CustomtemplatesCustomTemplateFromGitRepositoryPayloadSchema = Type.Object(
  {
    ComposeFilePathInRepository: Type.Optional(
      Type.String({
        description: 'Path to the Stack file inside the Git repository',
        examples: ['docker-compose.yml'],
        default: 'docker-compose.yml',
      }),
    ),
    Description: Type.String({
      description: 'Description of the template',
      examples: ['High performance web server'],
    }),
    EdgeTemplate: Type.Optional(
      Type.Boolean({
        description: 'EdgeTemplate indicates if this template purpose for Edge Stack',
        examples: [false],
      }),
    ),
    IsComposeFormat: Type.Optional(
      Type.Boolean({
        description:
          'IsComposeFormat indicates if the Kubernetes template is created from a Docker Compose file',
        examples: [false],
      }),
    ),
    Logo: Type.Optional(
      Type.String({
        description: "URL of the template's logo",
        examples: ['https://portainer.io/img/logo.svg'],
      }),
    ),
    Note: Type.Optional(
      Type.String({
        description: 'A note that will be displayed in the UI. Supports HTML content',
        examples: ['This is my <b>custom</b> template'],
      }),
    ),
    Platform: Type.Optional(PortainerCustomTemplatePlatformSchema),
    RepositoryAuthentication: Type.Optional(
      Type.Boolean({
        description:
          'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
        examples: [true],
      }),
    ),
    RepositoryPassword: Type.Optional(
      Type.String({
        description:
          'Deprecated: use SourceID instead. Password used in basic authentication. Required when RepositoryAuthentication is true.',
        examples: ['myGitPassword'],
      }),
    ),
    RepositoryReferenceName: Type.Optional(
      Type.String({
        description: 'Reference name of a Git repository hosting the Stack file',
        examples: ['refs/heads/master'],
      }),
    ),
    RepositoryURL: Type.Optional(
      Type.String({
        description:
          'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
        examples: ['https://github.com/openfaas/faas'],
      }),
    ),
    RepositoryUsername: Type.Optional(
      Type.String({
        description:
          'Deprecated: use SourceID instead. Username used in basic authentication. Required when RepositoryAuthentication is true.',
        examples: ['myGitUsername'],
      }),
    ),
    SourceID: Type.Integer({
      description:
        'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
      examples: [1],
    }),
    TLSSkipVerify: Type.Optional(
      Type.Boolean({
        description:
          'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
        examples: [false],
      }),
    ),
    Title: Type.String({ description: 'Title of the template', examples: ['Nginx'] }),
    Type: PortainerStackTypeSchema,
    Variables: Type.Optional(
      Type.Array(PortainerCustomTemplateVariableDefinitionSchema, {
        description: 'Definitions of variables in the stack file',
      }),
    ),
  },
  { ref: 'customtemplates.customTemplateFromGitRepositoryPayload' },
)

export type CustomtemplatesCustomTemplateFromGitRepositoryPayload = Static<
  typeof CustomtemplatesCustomTemplateFromGitRepositoryPayloadSchema
>

export const CustomtemplatesCustomTemplateUpdatePayloadSchema = Type.Object(
  {
    ComposeFilePathInRepository: Type.Optional(
      Type.String({
        description: 'Path to the Stack file inside the Git repository',
        examples: ['docker-compose.yml'],
        default: 'docker-compose.yml',
      }),
    ),
    Description: Type.String({
      description: 'Description of the template',
      examples: ['High performance web server'],
    }),
    EdgeTemplate: Type.Optional(
      Type.Boolean({
        description: 'EdgeTemplate indicates if this template purpose for Edge Stack',
        examples: [false],
      }),
    ),
    FileContent: Type.String({ description: 'Content of stack file' }),
    IsComposeFormat: Type.Optional(
      Type.Boolean({
        description:
          'IsComposeFormat indicates if the Kubernetes template is created from a Docker Compose file',
        examples: [false],
      }),
    ),
    Logo: Type.Optional(
      Type.String({
        description: "URL of the template's logo",
        examples: ['https://portainer.io/img/logo.svg'],
      }),
    ),
    Note: Type.Optional(
      Type.String({
        description: 'A note that will be displayed in the UI. Supports HTML content',
        examples: ['This is my <b>custom</b> template'],
      }),
    ),
    Platform: Type.Optional(PortainerCustomTemplatePlatformSchema),
    RepositoryAuthentication: Type.Optional(
      Type.Boolean({
        description:
          'Deprecated: use SourceID instead. Use authentication to clone the Git repository.',
        examples: [true],
      }),
    ),
    RepositoryPassword: Type.Optional(
      Type.String({
        description:
          'Deprecated: use SourceID instead. Password used in basic authentication or token used in token authentication. Required when RepositoryAuthentication is true.',
        examples: ['myGitPassword'],
      }),
    ),
    RepositoryReferenceName: Type.Optional(
      Type.String({
        description: 'Reference name of a Git repository hosting the Stack file',
        examples: ['refs/heads/master'],
      }),
    ),
    RepositoryURL: Type.Optional(
      Type.String({
        description:
          'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
        examples: ['https://github.com/openfaas/faas'],
      }),
    ),
    RepositoryUsername: Type.Optional(
      Type.String({
        description:
          'Deprecated: use SourceID instead. Username used in basic authentication. Required when RepositoryAuthentication is true.',
        examples: ['myGitUsername'],
      }),
    ),
    SourceID: Type.Optional(
      Type.Integer({
        description:
          'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
        examples: [1],
      }),
    ),
    TLSSkipVerify: Type.Optional(
      Type.Boolean({
        description:
          'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
        examples: [false],
      }),
    ),
    Title: Type.String({ description: 'Title of the template', examples: ['Nginx'] }),
    Type: PortainerStackTypeSchema,
    Variables: Type.Optional(
      Type.Array(PortainerCustomTemplateVariableDefinitionSchema, {
        description: 'Definitions of variables in the stack file',
      }),
    ),
  },
  { ref: 'customtemplates.customTemplateUpdatePayload' },
)

export type CustomtemplatesCustomTemplateUpdatePayload = Static<
  typeof CustomtemplatesCustomTemplateUpdatePayloadSchema
>

export const CustomtemplatesFileResponseSchema = Type.Object(
  { FileContent: Type.Optional(Type.String()) },
  { ref: 'customtemplates.fileResponse' },
)

export type CustomtemplatesFileResponse = Static<typeof CustomtemplatesFileResponseSchema>

export const StatsContainerStatsSchema = Type.Object(
  {
    healthy: Type.Optional(Type.Integer()),
    running: Type.Optional(Type.Integer()),
    stopped: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
    unhealthy: Type.Optional(Type.Integer()),
  },
  { ref: 'stats.ContainerStats' },
)

export type StatsContainerStats = Static<typeof StatsContainerStatsSchema>

export const DockerImagesCountersSchema = Type.Object(
  { size: Type.Optional(Type.Integer()), total: Type.Optional(Type.Integer()) },
  { ref: 'docker.imagesCounters' },
)

export type DockerImagesCounters = Static<typeof DockerImagesCountersSchema>

export const DockerDashboardResponseSchema = Type.Object(
  {
    containers: Type.Optional(StatsContainerStatsSchema),
    images: Type.Optional(DockerImagesCountersSchema),
    networks: Type.Optional(Type.Integer()),
    services: Type.Optional(Type.Integer()),
    stacks: Type.Optional(Type.Integer()),
    volumes: Type.Optional(Type.Integer()),
  },
  { ref: 'docker.dashboardResponse' },
)

export type DockerDashboardResponse = Static<typeof DockerDashboardResponseSchema>

export const EdgeDeployerOptionsPayloadSchema = Type.Object(
  {
    ForceRecreate: Type.Optional(
      Type.Boolean({
        description:
          'ForceRecreate is a flag indicating if the agent must force the redeployment of the stack.\nThis field is only used when the Force Redeployment is triggered.\nOnce the stack is redeployed, this field will be reset to false.\nFor standard edge agent, this field is used in agent side\nFor async edge agent, this field is used in both agent side and server side.\nThis flag drives `docker compose up --force-recreate` option',
      }),
    ),
    Prune: Type.Optional(
      Type.Boolean({
        description:
          'Prune is a flag indicating if the agent must prune the containers or not when creating/updating an edge stack\nThis flag drives `docker compose up --remove-orphans` and `docker stack up --prune` options\nUsed only for EE',
      }),
    ),
    RemoveVolumes: Type.Optional(
      Type.Boolean({
        description:
          'RemoveVolumes is a flag indicating if the agent must remove the named volumes declared\nin the compose file and anonymouse volumes attached to containers\nThis flag drives `docker compose down --volumes` option\nUsed only for EE',
      }),
    ),
  },
  { ref: 'edge.DeployerOptionsPayload' },
)

export type EdgeDeployerOptionsPayload = Static<typeof EdgeDeployerOptionsPayloadSchema>

export const EdgeRegistryCredentialsSchema = Type.Object(
  {
    Secret: Type.Optional(Type.String()),
    ServerURL: Type.Optional(Type.String()),
    Username: Type.Optional(Type.String()),
  },
  { ref: 'edge.RegistryCredentials' },
)

export type EdgeRegistryCredentials = Static<typeof EdgeRegistryCredentialsSchema>

export const FilesystemDirEntrySchema = Type.Object(
  {
    Content: Type.Optional(Type.String()),
    IsFile: Type.Optional(Type.Boolean()),
    Name: Type.Optional(Type.String()),
    Permissions: Type.Optional(Type.Integer()),
  },
  { ref: 'filesystem.DirEntry' },
)

export type FilesystemDirEntry = Static<typeof FilesystemDirEntrySchema>

export const PortainerPairSchema = Type.Object(
  { name: Type.String({ examples: ['name'] }), value: Type.String({ examples: ['value'] }) },
  { ref: 'portainer.Pair' },
)

export type PortainerPair = Static<typeof PortainerPairSchema>

export const PortainerHelmConfigSchema = Type.Object(
  {
    Atomic: Type.Optional(
      Type.Boolean({
        description:
          'Atomic enables automatic rollback on deployment failure (equivalent to helm --atomic).\nUsed by both git repo and Helm repository deployments.',
        examples: [true],
      }),
    ),
    ChartName: Type.Optional(
      Type.String({
        description:
          'ChartName is the name of the Helm chart within the repository.\nRequired for Helm repository deployments.',
        examples: ['nginx'],
      }),
    ),
    ChartPath: Type.Optional(
      Type.String({
        description:
          'ChartPath is the path to a Helm chart folder within the cloned git repository.\nUsed exclusively for git repo helm deployments. Mutually exclusive with ChartURL.',
        examples: ['charts/my-app'],
      }),
    ),
    ChartURL: Type.Optional(
      Type.String({
        description:
          'ChartURL is the URL of a Helm chart repository.\nUsed exclusively for Helm repository deployments. Mutually exclusive with ChartPath.',
        examples: ['https://charts.bitnami.com/bitnami'],
      }),
    ),
    ChartVersion: Type.Optional(
      Type.String({
        description:
          'ChartVersion is the version of the Helm chart to deploy. Empty means latest.\nUsed exclusively for Helm repository deployments.',
        examples: ['15.0.0'],
      }),
    ),
    Namespace: Type.Optional(
      Type.String({
        description:
          'Namespace is the Kubernetes namespace to deploy the Helm chart into.\nUsed by both git repo and Helm repository deployments.',
        examples: ['default'],
      }),
    ),
    Timeout: Type.Optional(
      Type.String({
        description:
          'Timeout sets the deadline for Helm operations (equivalent to helm --timeout, e.g. "5m0s").\nUsed by both git repo and Helm repository deployments.',
        examples: ['5m0s'],
      }),
    ),
    ValuesFiles: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'ValuesFiles is a list of relative paths to Helm values YAML files within the cloned git repository.\nUsed exclusively for git repo helm deployments.',
        examples: [["['values/prod.yaml'", " 'values/secrets.yaml']"]],
      }),
    ),
    ValuesInline: Type.Optional(
      Type.String({
        description:
          'ValuesInline is the inline YAML string of Helm values.\nUsed exclusively for Helm repository deployments.',
        examples: ['replicaCount: 2'],
      }),
    ),
  },
  { ref: 'portainer.HelmConfig' },
)

export type PortainerHelmConfig = Static<typeof PortainerHelmConfigSchema>

export const EdgeStackPayloadSchema = Type.Object(
  {
    AlwaysCloneGitRepoForRelativePath: Type.Optional(
      Type.Boolean({
        description:
          'AlwaysCloneGitRepoForRelativePath is a flag indicating if the agent must always clone the git repository for relative path.\nThis field is only valid when SupportRelativePath is true.\nUsed only for EE',
      }),
    ),
    CreatedBy: Type.Optional(
      Type.String({
        description:
          'CreatedBy is the username that created this stack\nUsed for adding labels to Kubernetes manifests',
      }),
    ),
    CreatedByUserId: Type.Optional(
      Type.String({
        description:
          'CreatedByUserId is the user ID that created this stack\nUsed for adding labels to Kubernetes manifests',
      }),
    ),
    DeployerOptionsPayload: Type.Optional(EdgeDeployerOptionsPayloadSchema),
    DirEntries: Type.Optional(
      Type.Array(FilesystemDirEntrySchema, { description: 'Content of stack folder' }),
    ),
    EdgeUpdateID: Type.Optional(
      Type.Integer({
        description:
          'EdgeUpdateID is the ID of the edge update related to this stack.\nUsed only for EE',
      }),
    ),
    EntryFileName: Type.Optional(Type.String({ description: 'Name of the stack entry file' })),
    EnvVars: Type.Optional(
      Type.Array(PortainerPairSchema, {
        description:
          'Used only for EE\nEnvVars is a list of environment variables to inject into the stack',
      }),
    ),
    FilesystemPath: Type.Optional(Type.String({ description: 'Mount point for relative path' })),
    ForceUpdate: Type.Optional(
      Type.Boolean({
        description:
          'ForceUpdate is a flag indicating if the agent must force the update of the stack.\nUsed only for EE',
      }),
    ),
    HelmConfig: Type.Optional(PortainerHelmConfigSchema),
    ID: Type.Optional(Type.Integer({ description: 'ID of the stack' })),
    Name: Type.Optional(Type.String({ description: 'Name of the stack' })),
    Namespace: Type.Optional(
      Type.String({
        description:
          'Namespace to use for kubernetes stack. Keep empty to use the manifest namespace.',
      }),
    ),
    PrePullImage: Type.Optional(
      Type.Boolean({
        description:
          'PrePullImage is a flag indicating if the agent must pull the image before deploying the stack.\nUsed only for EE',
      }),
    ),
    RePullImage: Type.Optional(
      Type.Boolean({
        description:
          'RePullImage is a flag indicating if the agent must pull the image if it is already present on the node.\nUsed only for EE',
      }),
    ),
    ReadyRePullImage: Type.Optional(
      Type.Boolean({
        description:
          'Used only for EE async edge agent\nReadyRePullImage is a flag to indicate whether the auto update is trigger to re-pull image\nDeprecated(2.36): use DeployerOptionsPayload.ForceRecreate instead',
      }),
    ),
    RegistryCredentials: Type.Optional(
      Type.Array(EdgeRegistryCredentialsSchema, {
        description:
          'RegistryCredentials holds the credentials for a Docker registry.\nUsed only for EE',
      }),
    ),
    RetryDeploy: Type.Optional(
      Type.Boolean({
        description:
          'RetryDeploy is a flag indicating if the agent must retry to deploy the stack if it fails.\nUsed only for EE',
      }),
    ),
    RetryPeriod: Type.Optional(
      Type.Integer({
        description:
          'RetryPeriod specifies the duration, in seconds, for which the agent should continue attempting to deploy the stack after a failure\nUsed only for EE',
      }),
    ),
    RollbackTo: Type.Optional(
      Type.Integer({
        description:
          'RollbackTo specifies the stack file version to rollback to (only support to rollback to the last version currently)',
      }),
    ),
    StackFileContent: Type.Optional(
      Type.String({
        description:
          'Content of the stack file (for compatibility to agent version less than 2.19.0)',
      }),
    ),
    SupportPerDeviceConfigs: Type.Optional(
      Type.Boolean({ description: 'Whether the edge stack supports per device configs' }),
    ),
    SupportRelativePath: Type.Optional(Type.Boolean({ description: 'Is relative path supported' })),
    Version: Type.Optional(Type.Integer({ description: 'Version of the stack file' })),
  },
  { ref: 'edge.StackPayload' },
)

export type EdgeStackPayload = Static<typeof EdgeStackPayloadSchema>

export const PortainerEndpointTypeSchema = Type.Union(
  [
    Type.Literal(0),
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
    Type.Literal(6),
    Type.Literal(7),
  ],
  { ref: 'portainer.EndpointType' },
)

export type PortainerEndpointType = Static<typeof PortainerEndpointTypeSchema>

export const EdgegroupsDecoratedEdgeGroupSchema = Type.Object(
  {
    Dynamic: Type.Optional(Type.Boolean()),
    EndpointIds: Type.Optional(
      Type.Integer({ description: 'Shadow to avoid exposing in the API' }),
    ),
    EndpointTypes: Type.Optional(Type.Array(PortainerEndpointTypeSchema)),
    Endpoints: Type.Optional(
      Type.Array(Type.Integer(), { description: 'Deprecated: only used for API responses' }),
    ),
    HasEdgeJob: Type.Optional(Type.Boolean()),
    HasEdgeStack: Type.Optional(Type.Boolean()),
    Id: Type.Optional(Type.Integer({ description: 'EdgeGroup Identifier', examples: [1] })),
    Name: Type.Optional(Type.String()),
    PartialMatch: Type.Optional(Type.Boolean()),
    TagIds: Type.Optional(Type.Array(Type.Integer())),
    TrustedEndpoints: Type.Optional(Type.Array(Type.Integer())),
  },
  { ref: 'edgegroups.decoratedEdgeGroup' },
)

export type EdgegroupsDecoratedEdgeGroup = Static<typeof EdgegroupsDecoratedEdgeGroupSchema>

export const EdgegroupsEdgeGroupCreatePayloadSchema = Type.Object(
  {
    Dynamic: Type.Optional(Type.Boolean()),
    Endpoints: Type.Optional(Type.Array(Type.Integer())),
    Name: Type.Optional(Type.String()),
    PartialMatch: Type.Optional(Type.Boolean()),
    TagIDs: Type.Optional(Type.Array(Type.Integer())),
  },
  { ref: 'edgegroups.edgeGroupCreatePayload' },
)

export type EdgegroupsEdgeGroupCreatePayload = Static<typeof EdgegroupsEdgeGroupCreatePayloadSchema>

export const EdgegroupsEdgeGroupUpdatePayloadSchema = Type.Object(
  {
    Dynamic: Type.Optional(Type.Boolean()),
    Endpoints: Type.Optional(Type.Array(Type.Integer())),
    Name: Type.Optional(Type.String()),
    PartialMatch: Type.Optional(Type.Boolean()),
    TagIDs: Type.Optional(Type.Array(Type.Integer())),
  },
  { ref: 'edgegroups.edgeGroupUpdatePayload' },
)

export type EdgegroupsEdgeGroupUpdatePayload = Static<typeof EdgegroupsEdgeGroupUpdatePayloadSchema>

export const EdgejobsEdgeJobCreateFromFileContentPayloadSchema = Type.Object(
  {
    CronExpression: Type.Optional(Type.String()),
    EdgeGroups: Type.Optional(Type.Array(Type.Integer())),
    Endpoints: Type.Optional(Type.Array(Type.Integer())),
    FileContent: Type.Optional(Type.String()),
    Name: Type.Optional(Type.String()),
    Recurring: Type.Optional(Type.Boolean()),
  },
  { ref: 'edgejobs.edgeJobCreateFromFileContentPayload' },
)

export type EdgejobsEdgeJobCreateFromFileContentPayload = Static<
  typeof EdgejobsEdgeJobCreateFromFileContentPayloadSchema
>

export const EdgejobsEdgeJobFileResponseSchema = Type.Object(
  { FileContent: Type.Optional(Type.String()) },
  { ref: 'edgejobs.edgeJobFileResponse' },
)

export type EdgejobsEdgeJobFileResponse = Static<typeof EdgejobsEdgeJobFileResponseSchema>

export const EdgejobsEdgeJobUpdatePayloadSchema = Type.Object(
  {
    CronExpression: Type.Optional(Type.String()),
    EdgeGroups: Type.Optional(Type.Array(Type.Integer())),
    Endpoints: Type.Optional(Type.Array(Type.Integer())),
    FileContent: Type.Optional(Type.String()),
    Name: Type.Optional(Type.String()),
    Recurring: Type.Optional(Type.Boolean()),
  },
  { ref: 'edgejobs.edgeJobUpdatePayload' },
)

export type EdgejobsEdgeJobUpdatePayload = Static<typeof EdgejobsEdgeJobUpdatePayloadSchema>

export const EdgejobsFileResponseSchema = Type.Object(
  { FileContent: Type.Optional(Type.String()) },
  { ref: 'edgejobs.fileResponse' },
)

export type EdgejobsFileResponse = Static<typeof EdgejobsFileResponseSchema>

export const PortainerEdgeJobLogsStatusSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)],
  { ref: 'portainer.EdgeJobLogsStatus' },
)

export type PortainerEdgeJobLogsStatus = Static<typeof PortainerEdgeJobLogsStatusSchema>

export const EdgejobsTaskContainerSchema = Type.Object(
  {
    EndpointId: Type.Optional(Type.Integer()),
    EndpointName: Type.Optional(Type.String()),
    Id: Type.Optional(Type.String()),
    LogsStatus: Type.Optional(PortainerEdgeJobLogsStatusSchema),
  },
  { ref: 'edgejobs.taskContainer' },
)

export type EdgejobsTaskContainer = Static<typeof EdgejobsTaskContainerSchema>

export const PortainerEdgeStackDeploymentTypeSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1)],
  { ref: 'portainer.EdgeStackDeploymentType' },
)

export type PortainerEdgeStackDeploymentType = Static<typeof PortainerEdgeStackDeploymentTypeSchema>

export const EdgestacksEdgeStackFromGitRepositoryPayloadSchema = Type.Object(
  {
    DeploymentType: Type.Optional(PortainerEdgeStackDeploymentTypeSchema),
    EdgeGroups: Type.Array(Type.Integer(), {
      description: 'List of identifiers of EdgeGroups',
      examples: [[1]],
    }),
    FilePathInRepository: Type.Optional(
      Type.String({
        description: 'Path to the Stack file inside the Git repository',
        examples: ['docker-compose.yml'],
        default: 'docker-compose.yml',
      }),
    ),
    Name: Type.String({
      description:
        'Name of the stack\nMax length: 255\nName must only contains lowercase characters, numbers, hyphens, or underscores\nName must start with a lowercase character or number\nExample: stack-name or stack_123 or stackName',
      examples: ['stack-name'],
    }),
    Registries: Type.Optional(
      Type.Array(Type.Integer(), { description: 'List of Registries to use for this stack' }),
    ),
    RepositoryAuthentication: Type.Optional(
      Type.Boolean({
        description:
          'Deprecated: Use SourceID instead. Use basic authentication to clone the Git repository.',
        examples: [true],
      }),
    ),
    RepositoryPassword: Type.Optional(
      Type.String({
        description: 'Deprecated: Use SourceID instead. Password used in basic authentication.',
        examples: ['myGitPassword'],
      }),
    ),
    RepositoryReferenceName: Type.Optional(
      Type.String({
        description: 'Reference name of a Git repository hosting the Stack file',
        examples: ['refs/heads/master'],
      }),
    ),
    RepositoryURL: Type.Optional(
      Type.String({
        description:
          'Deprecated: Use SourceID instead. URL of a Git repository hosting the Stack file.',
        examples: ['https://github.com/openfaas/faas'],
      }),
    ),
    RepositoryUsername: Type.Optional(
      Type.String({
        description: 'Deprecated: Use SourceID instead. Username used in basic authentication.',
        examples: ['myGitUsername'],
      }),
    ),
    SourceID: Type.Optional(
      Type.Integer({
        description:
          'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
        examples: [1],
      }),
    ),
    TLSSkipVerify: Type.Optional(
      Type.Boolean({
        description:
          'Deprecated: Use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
        examples: [false],
      }),
    ),
    UseManifestNamespaces: Type.Optional(
      Type.Boolean({ description: "Uses the manifest's namespaces instead of the default one" }),
    ),
  },
  { ref: 'edgestacks.edgeStackFromGitRepositoryPayload' },
)

export type EdgestacksEdgeStackFromGitRepositoryPayload = Static<
  typeof EdgestacksEdgeStackFromGitRepositoryPayloadSchema
>

export const EdgestacksEdgeStackFromStringPayloadSchema = Type.Object(
  {
    DeploymentType: Type.Optional(PortainerEdgeStackDeploymentTypeSchema),
    EdgeGroups: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'List of identifiers of EdgeGroups',
        examples: [[1]],
      }),
    ),
    Name: Type.String({
      description:
        'Name of the stack\nMax length: 255\nName must only contains lowercase characters, numbers, hyphens, or underscores\nName must start with a lowercase character or number\nExample: stack-name or stack_123 or stackName',
      examples: ['stack-name'],
    }),
    Registries: Type.Optional(
      Type.Array(Type.Integer(), { description: 'List of Registries to use for this stack' }),
    ),
    StackFileContent: Type.String({
      description: 'Content of the Stack file',
      examples: ['version: 3\n services:\n web:\n image:nginx'],
    }),
    UseManifestNamespaces: Type.Optional(
      Type.Boolean({ description: "Uses the manifest's namespaces instead of the default one" }),
    ),
  },
  { ref: 'edgestacks.edgeStackFromStringPayload' },
)

export type EdgestacksEdgeStackFromStringPayload = Static<
  typeof EdgestacksEdgeStackFromStringPayloadSchema
>

export const EdgestacksStackFileResponseSchema = Type.Object(
  { StackFileContent: Type.Optional(Type.String()) },
  { ref: 'edgestacks.stackFileResponse' },
)

export type EdgestacksStackFileResponse = Static<typeof EdgestacksStackFileResponseSchema>

export const EdgestacksUpdateEdgeStackPayloadSchema = Type.Object(
  {
    DeploymentType: Type.Optional(PortainerEdgeStackDeploymentTypeSchema),
    EdgeGroups: Type.Optional(Type.Array(Type.Integer())),
    StackFileContent: Type.Optional(Type.String()),
    UpdateVersion: Type.Optional(Type.Boolean()),
    UseManifestNamespaces: Type.Optional(
      Type.Boolean({ description: "Uses the manifest's namespaces instead of the default one" }),
    ),
  },
  { ref: 'edgestacks.updateEdgeStackPayload' },
)

export type EdgestacksUpdateEdgeStackPayload = Static<typeof EdgestacksUpdateEdgeStackPayloadSchema>

export const PortainerEdgeStackStatusTypeSchema = Type.Union(
  [
    Type.Literal(0),
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
    Type.Literal(6),
    Type.Literal(7),
    Type.Literal(8),
    Type.Literal(9),
    Type.Literal(10),
    Type.Literal(11),
    Type.Literal(12),
    Type.Literal(13),
  ],
  { ref: 'portainer.EdgeStackStatusType' },
)

export type PortainerEdgeStackStatusType = Static<typeof PortainerEdgeStackStatusTypeSchema>

export const EdgestacksUpdateStatusPayloadSchema = Type.Object(
  {
    EndpointID: Type.Optional(Type.Integer()),
    Error: Type.Optional(Type.String()),
    Status: Type.Optional(PortainerEdgeStackStatusTypeSchema),
    Time: Type.Optional(Type.Integer()),
    Version: Type.Optional(Type.Integer()),
  },
  { ref: 'edgestacks.updateStatusPayload' },
)

export type EdgestacksUpdateStatusPayload = Static<typeof EdgestacksUpdateStatusPayloadSchema>

export const EndpointedgeEdgeJobResponseSchema = Type.Object(
  {
    CollectLogs: Type.Optional(
      Type.Boolean({ description: 'Whether to collect logs', examples: [true] }),
    ),
    CronExpression: Type.Optional(
      Type.String({
        description: 'A cron expression to schedule this job',
        examples: ['* * * * *'],
      }),
    ),
    Id: Type.Optional(Type.Integer({ description: 'EdgeJob Identifier', examples: [2] })),
    Script: Type.Optional(Type.String({ description: 'Script to run', examples: ['echo hello'] })),
    Version: Type.Optional(Type.Integer({ description: 'Version of this EdgeJob', examples: [2] })),
  },
  { ref: 'endpointedge.edgeJobResponse' },
)

export type EndpointedgeEdgeJobResponse = Static<typeof EndpointedgeEdgeJobResponseSchema>

export const EndpointedgeStackStatusResponseSchema = Type.Object(
  {
    ID: Type.Optional(Type.Integer({ description: 'EdgeStack Identifier', examples: [1] })),
    Version: Type.Optional(Type.Integer({ description: 'Version of this stack', examples: [3] })),
  },
  { ref: 'endpointedge.stackStatusResponse' },
)

export type EndpointedgeStackStatusResponse = Static<typeof EndpointedgeStackStatusResponseSchema>

export const EndpointedgeEndpointEdgeStatusInspectResponseSchema = Type.Object(
  {
    checkin: Type.Optional(
      Type.Integer({ description: 'The current value of CheckinInterval', examples: [5] }),
    ),
    credentials: Type.Optional(Type.String()),
    port: Type.Optional(Type.Integer({ description: 'The tunnel port', examples: [8732] })),
    schedules: Type.Optional(
      Type.Array(EndpointedgeEdgeJobResponseSchema, {
        description: 'List of requests for jobs to run on the environment(endpoint)',
      }),
    ),
    stacks: Type.Optional(
      Type.Array(EndpointedgeStackStatusResponseSchema, {
        description: 'List of stacks to be deployed on the environments(endpoints)',
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'Status represents the environment(endpoint) status',
        examples: ['REQUIRED'],
      }),
    ),
  },
  { ref: 'endpointedge.endpointEdgeStatusInspectResponse' },
)

export type EndpointedgeEndpointEdgeStatusInspectResponse = Static<
  typeof EndpointedgeEndpointEdgeStatusInspectResponseSchema
>

export const PortainerAccessPolicySchema = Type.Object(
  {
    Namespaces: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Namespaces is a list of namespaces that this access policy applies to. Only used for namespaced level roles',
      }),
    ),
    RoleId: Type.Integer({
      description:
        'Role identifier. Reference the role that will be associated to this access policy',
      examples: [1],
    }),
  },
  { ref: 'portainer.AccessPolicy' },
)

export type PortainerAccessPolicy = Static<typeof PortainerAccessPolicySchema>

export const PortainerTeamAccessPoliciesSchema = Type.Record(
  Type.String(),
  PortainerAccessPolicySchema,
  { ref: 'portainer.TeamAccessPolicies' },
)

export type PortainerTeamAccessPolicies = Static<typeof PortainerTeamAccessPoliciesSchema>

export const EndpointgroupsEndpointGroupTypeInfoSchema = Type.Object(
  {
    Docker: Type.Integer(),
    Kubernetes: Type.Integer(),
    Mixed: Type.Boolean(),
    Podman: Type.Integer(),
  },
  { ref: 'endpointgroups.EndpointGroupTypeInfo' },
)

export type EndpointgroupsEndpointGroupTypeInfo = Static<
  typeof EndpointgroupsEndpointGroupTypeInfoSchema
>

export const PortainerUserAccessPoliciesSchema = Type.Record(
  Type.String(),
  PortainerAccessPolicySchema,
  { ref: 'portainer.UserAccessPolicies' },
)

export type PortainerUserAccessPolicies = Static<typeof PortainerUserAccessPoliciesSchema>

export const EndpointgroupsEndpointGroupResponseSchema = Type.Object(
  {
    Description: Type.String({
      description: 'Description associated to the environment(endpoint) group',
      examples: ['Environment(Endpoint) group description'],
    }),
    Id: Type.Integer({ description: 'Environment(Endpoint) group Identifier', examples: [1] }),
    Name: Type.String({
      description: 'Environment(Endpoint) group name',
      examples: ['my-environment-group'],
    }),
    TagIds: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'List of tags associated to this environment(endpoint) group',
      }),
    ),
    TeamAccessPolicies: Type.Optional(PortainerTeamAccessPoliciesSchema),
    Total: Type.Optional(Type.Integer()),
    TypeInfo: Type.Optional(EndpointgroupsEndpointGroupTypeInfoSchema),
    UserAccessPolicies: Type.Optional(PortainerUserAccessPoliciesSchema),
  },
  { ref: 'endpointgroups.EndpointGroupResponse' },
)

export type EndpointgroupsEndpointGroupResponse = Static<
  typeof EndpointgroupsEndpointGroupResponseSchema
>

export const EndpointgroupsEndpointGroupCreatePayloadSchema = Type.Object(
  {
    AssociatedEndpoints: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'List of environment(endpoint) identifiers that will be part of this group',
        examples: [[1, 3]],
      }),
    ),
    Description: Type.Optional(
      Type.String({
        description: 'Environment(Endpoint) group description',
        examples: ['description'],
      }),
    ),
    Name: Type.String({
      description: 'Environment(Endpoint) group name',
      examples: ['my-environment-group'],
    }),
    TagIDs: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'List of tag identifiers to which this environment(endpoint) group is associated',
        examples: [[1, 2]],
      }),
    ),
  },
  { ref: 'endpointgroups.endpointGroupCreatePayload' },
)

export type EndpointgroupsEndpointGroupCreatePayload = Static<
  typeof EndpointgroupsEndpointGroupCreatePayloadSchema
>

export const EndpointgroupsEndpointGroupUpdatePayloadSchema = Type.Object(
  {
    AssociatedEndpoints: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'List of environment(endpoint) identifiers that will be part of this group',
        examples: [[1, 3]],
      }),
    ),
    Description: Type.Optional(
      Type.String({
        description: 'Environment(Endpoint) group description',
        examples: ['description'],
      }),
    ),
    Name: Type.Optional(
      Type.String({
        description: 'Environment(Endpoint) group name',
        examples: ['my-environment-group'],
      }),
    ),
    TagIDs: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'List of tag identifiers associated to the environment(endpoint) group',
        examples: [[3, 4]],
      }),
    ),
    TeamAccessPolicies: Type.Optional(PortainerTeamAccessPoliciesSchema),
    UserAccessPolicies: Type.Optional(PortainerUserAccessPoliciesSchema),
  },
  { ref: 'endpointgroups.endpointGroupUpdatePayload' },
)

export type EndpointgroupsEndpointGroupUpdatePayload = Static<
  typeof EndpointgroupsEndpointGroupUpdatePayloadSchema
>

export const EndpointsGroupCountSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer()),
    groupID: Type.Optional(Type.Integer()),
    groupName: Type.Optional(Type.String()),
  },
  { ref: 'endpoints.groupCount' },
)

export type EndpointsGroupCount = Static<typeof EndpointsGroupCountSchema>

export const EndpointsHealthCountsSchema = Type.Object(
  {
    down: Type.Optional(Type.Integer()),
    heartbeat: Type.Optional(Type.Integer()),
    outdated: Type.Optional(Type.Integer()),
    up: Type.Optional(Type.Integer()),
  },
  { ref: 'endpoints.healthCounts' },
)

export type EndpointsHealthCounts = Static<typeof EndpointsHealthCountsSchema>

export const EndpointsPlatformCountsSchema = Type.Object(
  {
    azure: Type.Optional(Type.Integer()),
    docker: Type.Optional(Type.Integer()),
    kubernetes: Type.Optional(Type.Integer()),
    podman: Type.Optional(Type.Integer()),
  },
  { ref: 'endpoints.platformCounts' },
)

export type EndpointsPlatformCounts = Static<typeof EndpointsPlatformCountsSchema>

export const EndpointsEnvironmentSummaryCountsResponseSchema = Type.Object(
  {
    byGroup: Type.Optional(Type.Array(EndpointsGroupCountSchema)),
    byHealth: Type.Optional(EndpointsHealthCountsSchema),
    byPlatformType: Type.Optional(EndpointsPlatformCountsSchema),
    down: Type.Optional(Type.Integer()),
    outdated: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
    unassigned: Type.Optional(Type.Integer()),
    up: Type.Optional(Type.Integer()),
  },
  { ref: 'endpoints.EnvironmentSummaryCountsResponse' },
)

export type EndpointsEnvironmentSummaryCountsResponse = Static<
  typeof EndpointsEnvironmentSummaryCountsResponseSchema
>

export const EndpointsDockerhubStatusResponseSchema = Type.Object(
  {
    limit: Type.Optional(Type.Integer({ description: 'Daily limit' })),
    remaining: Type.Optional(Type.Integer({ description: 'Remaiming images to pull' })),
  },
  { ref: 'endpoints.dockerhubStatusResponse' },
)

export type EndpointsDockerhubStatusResponse = Static<typeof EndpointsDockerhubStatusResponseSchema>

export const EndpointsEndpointCreateGlobalKeyResponseSchema = Type.Object(
  { endpointID: Type.Optional(Type.Integer()) },
  { ref: 'endpoints.endpointCreateGlobalKeyResponse' },
)

export type EndpointsEndpointCreateGlobalKeyResponse = Static<
  typeof EndpointsEndpointCreateGlobalKeyResponseSchema
>

export const EndpointsEndpointDeleteBatchPartialResponseSchema = Type.Object(
  {
    deleted: Type.Optional(Type.Array(Type.Integer())),
    errors: Type.Optional(Type.Array(Type.Integer())),
  },
  { ref: 'endpoints.endpointDeleteBatchPartialResponse' },
)

export type EndpointsEndpointDeleteBatchPartialResponse = Static<
  typeof EndpointsEndpointDeleteBatchPartialResponseSchema
>

export const EndpointsEndpointDeleteRequestSchema = Type.Object(
  { deleteCluster: Type.Optional(Type.Boolean()), id: Type.Optional(Type.Integer()) },
  { ref: 'endpoints.endpointDeleteRequest' },
)

export type EndpointsEndpointDeleteRequest = Static<typeof EndpointsEndpointDeleteRequestSchema>

export const EndpointsEndpointDeleteBatchPayloadSchema = Type.Object(
  { endpoints: Type.Optional(Type.Array(EndpointsEndpointDeleteRequestSchema)) },
  { ref: 'endpoints.endpointDeleteBatchPayload' },
)

export type EndpointsEndpointDeleteBatchPayload = Static<
  typeof EndpointsEndpointDeleteBatchPayloadSchema
>

export const EndpointsEndpointSettingsUpdatePayloadSchema = Type.Object(
  {
    allowBindMountsForRegularUsers: Type.Optional(
      Type.Boolean({
        description:
          'Whether non-administrator should be able to use bind mounts when creating containers',
        examples: [false],
      }),
    ),
    allowContainerCapabilitiesForRegularUsers: Type.Optional(
      Type.Boolean({
        description: 'Whether non-administrator should be able to use container capabilities',
        examples: [true],
      }),
    ),
    allowDeviceMappingForRegularUsers: Type.Optional(
      Type.Boolean({
        description: 'Whether non-administrator should be able to use device mapping',
        examples: [true],
      }),
    ),
    allowHostNamespaceForRegularUsers: Type.Optional(
      Type.Boolean({
        description: 'Whether non-administrator should be able to use the host pid',
        examples: [true],
      }),
    ),
    allowPrivilegedModeForRegularUsers: Type.Optional(
      Type.Boolean({
        description:
          'Whether non-administrator should be able to use privileged mode when creating containers',
        examples: [false],
      }),
    ),
    allowSecurityOptForRegularUsers: Type.Optional(
      Type.Boolean({
        description: 'Whether non-administrator should be able to use security-opt settings',
        examples: [true],
      }),
    ),
    allowStackManagementForRegularUsers: Type.Optional(
      Type.Boolean({
        description: 'Whether non-administrator should be able to manage stacks',
        examples: [true],
      }),
    ),
    allowSysctlSettingForRegularUsers: Type.Optional(
      Type.Boolean({
        description: 'Whether non-administrator should be able to use sysctl settings',
        examples: [true],
      }),
    ),
    allowVolumeBrowserForRegularUsers: Type.Optional(
      Type.Boolean({
        description: 'Whether non-administrator should be able to browse volumes',
        examples: [true],
      }),
    ),
    enableGPUManagement: Type.Optional(Type.Boolean({ examples: [false] })),
    enableHostManagementFeatures: Type.Optional(
      Type.Boolean({
        description: 'Whether host management features are enabled',
        examples: [true],
      }),
    ),
    gpus: Type.Optional(Type.Array(PortainerPairSchema)),
  },
  { ref: 'endpoints.endpointSettingsUpdatePayload' },
)

export type EndpointsEndpointSettingsUpdatePayload = Static<
  typeof EndpointsEndpointSettingsUpdatePayloadSchema
>

export const PortainerKubernetesIngressClassConfigSchema = Type.Object(
  {
    Blocked: Type.Optional(Type.Boolean()),
    BlockedNamespaces: Type.Optional(Type.Array(Type.String())),
    Name: Type.String(),
    Type: Type.String(),
  },
  { ref: 'portainer.KubernetesIngressClassConfig' },
)

export type PortainerKubernetesIngressClassConfig = Static<
  typeof PortainerKubernetesIngressClassConfigSchema
>

export const PortainerKubernetesStorageClassConfigSchema = Type.Object(
  {
    AccessModes: Type.Optional(Type.Array(Type.String())),
    AllowVolumeExpansion: Type.Boolean(),
    Name: Type.String(),
    Provisioner: Type.String(),
  },
  { ref: 'portainer.KubernetesStorageClassConfig' },
)

export type PortainerKubernetesStorageClassConfig = Static<
  typeof PortainerKubernetesStorageClassConfigSchema
>

export const PortainerKubernetesConfigurationSchema = Type.Object(
  {
    AllowNoneIngressClass: Type.Boolean(),
    EnableResourceOverCommit: Type.Optional(Type.Boolean()),
    IngressAvailabilityPerNamespace: Type.Boolean(),
    IngressClasses: Type.Optional(Type.Array(PortainerKubernetesIngressClassConfigSchema)),
    ResourceOverCommitPercentage: Type.Optional(Type.Integer()),
    RestrictDefaultNamespace: Type.Optional(Type.Boolean()),
    StorageClasses: Type.Optional(Type.Array(PortainerKubernetesStorageClassConfigSchema)),
    UseLoadBalancer: Type.Optional(Type.Boolean()),
    UseServerMetrics: Type.Optional(Type.Boolean()),
  },
  { ref: 'portainer.KubernetesConfiguration' },
)

export type PortainerKubernetesConfiguration = Static<typeof PortainerKubernetesConfigurationSchema>

export const PortainerKubernetesFlagsSchema = Type.Object(
  {
    GPUOperator: Type.Optional(Type.Boolean()),
    IsServerIngressClassDetected: Type.Boolean(),
    IsServerMetricsDetected: Type.Boolean(),
    IsServerStorageDetected: Type.Boolean(),
  },
  { ref: 'portainer.KubernetesFlags' },
)

export type PortainerKubernetesFlags = Static<typeof PortainerKubernetesFlagsSchema>

export const PortainerDiagnosticsDataSchema = Type.Object(
  {
    DNS: Type.Optional(Type.Record(Type.String(), Type.String())),
    Log: Type.Optional(Type.String()),
    Proxy: Type.Optional(Type.Record(Type.String(), Type.String())),
    Telnet: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  { ref: 'portainer.DiagnosticsData' },
)

export type PortainerDiagnosticsData = Static<typeof PortainerDiagnosticsDataSchema>

export const PortainerPerformanceMetricsSchema = Type.Object(
  {
    CPUUsage: Type.Optional(Type.Number()),
    DiskUsage: Type.Optional(Type.Number()),
    MemoryUsage: Type.Optional(Type.Number()),
    NetworkUsage: Type.Optional(Type.Number()),
  },
  { ref: 'portainer.PerformanceMetrics' },
)

export type PortainerPerformanceMetrics = Static<typeof PortainerPerformanceMetricsSchema>

export const PortainerKubernetesSnapshotSchema = Type.Object(
  {
    ClusterType: Type.Optional(Type.String()),
    DiagnosticsData: Type.Optional(PortainerDiagnosticsDataSchema),
    GPUNodeCount: Type.Optional(Type.Integer()),
    KubernetesVersion: Type.String(),
    NodeCount: Type.Integer(),
    PerformanceMetrics: Type.Optional(PortainerPerformanceMetricsSchema),
    Time: Type.Integer(),
    TotalCPU: Type.Integer(),
    TotalGPU: Type.Optional(Type.Record(Type.String(), Type.Integer())),
    TotalMemory: Type.Integer(),
  },
  { ref: 'portainer.KubernetesSnapshot' },
)

export type PortainerKubernetesSnapshot = Static<typeof PortainerKubernetesSnapshotSchema>

export const PortainerKubernetesDataSchema = Type.Object(
  {
    Configuration: PortainerKubernetesConfigurationSchema,
    Flags: PortainerKubernetesFlagsSchema,
    Snapshots: Type.Optional(Type.Array(PortainerKubernetesSnapshotSchema)),
  },
  { ref: 'portainer.KubernetesData' },
)

export type PortainerKubernetesData = Static<typeof PortainerKubernetesDataSchema>

export const EndpointsEndpointUpdatePayloadSchema = Type.Object(
  {
    AzureApplicationID: Type.Optional(
      Type.String({
        description: 'Azure application ID',
        examples: ['eag7cdo9-o09l-9i83-9dO9-f0b23oe78db4'],
      }),
    ),
    AzureAuthenticationKey: Type.Optional(
      Type.String({
        description: 'Azure authentication key',
        examples: ['cOrXoK/1D35w8YQ8nH1/8ZGwzz45JIYD5jxHKXEQknk='],
      }),
    ),
    AzureTenantID: Type.Optional(
      Type.String({
        description: 'Azure tenant ID',
        examples: ['34ddc78d-4fel-2358-8cc1-df84c8o839f5'],
      }),
    ),
    EdgeCheckinInterval: Type.Optional(
      Type.Integer({
        description: 'The check in interval for edge agent (in seconds)',
        examples: [5],
      }),
    ),
    Gpus: Type.Optional(Type.Array(PortainerPairSchema, { description: 'GPUs information' })),
    GroupID: Type.Optional(Type.Integer({ description: 'Group identifier', examples: [1] })),
    Kubernetes: Type.Optional(PortainerKubernetesDataSchema),
    Name: Type.Optional(
      Type.String({
        description: 'Name that will be used to identify this environment(endpoint)',
        examples: ['my-environment'],
      }),
    ),
    PublicURL: Type.Optional(
      Type.String({
        description:
          'URL or IP address where exposed containers will be reachable.\\\nDefaults to URL if not specified',
        examples: ['docker.mydomain.tld:2375'],
      }),
    ),
    Status: Type.Optional(
      Type.Integer({
        description: 'The status of the environment(endpoint) (1 - up, 2 - down)',
        examples: [1],
      }),
    ),
    TLS: Type.Optional(
      Type.Boolean({
        description: 'Require TLS to connect against this environment(endpoint)',
        examples: [true],
      }),
    ),
    TLSSkipClientVerify: Type.Optional(
      Type.Boolean({ description: 'Skip client verification when using TLS', examples: [false] }),
    ),
    TLSSkipVerify: Type.Optional(
      Type.Boolean({ description: 'Skip server verification when using TLS', examples: [false] }),
    ),
    TagIDs: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'List of tag identifiers to which this environment(endpoint) is associated',
        examples: [[1, 2]],
      }),
    ),
    TeamAccessPolicies: Type.Optional(PortainerTeamAccessPoliciesSchema),
    URL: Type.Optional(
      Type.String({
        description: 'URL or IP address of a Docker host',
        examples: ['docker.mydomain.tld:2375'],
      }),
    ),
    UserAccessPolicies: Type.Optional(PortainerUserAccessPoliciesSchema),
  },
  { ref: 'endpoints.endpointUpdatePayload' },
)

export type EndpointsEndpointUpdatePayload = Static<typeof EndpointsEndpointUpdatePayloadSchema>

export const EndpointsEndpointUpdateRelationsPayloadSchema = Type.Object(
  {
    Relations: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object({
          EdgeGroups: Type.Optional(Type.Array(Type.Integer())),
          Group: Type.Optional(Type.Integer()),
          Tags: Type.Optional(Type.Array(Type.Integer())),
        }),
      ),
    ),
  },
  { ref: 'endpoints.endpointUpdateRelationsPayload' },
)

export type EndpointsEndpointUpdateRelationsPayload = Static<
  typeof EndpointsEndpointUpdateRelationsPayloadSchema
>

export const EndpointsForceUpdateServicePayloadSchema = Type.Object(
  {
    PullImage: Type.Optional(
      Type.Boolean({ description: 'PullImage if true will pull the image' }),
    ),
    ServiceID: Type.Optional(Type.String({ description: 'ServiceId to update' })),
  },
  { ref: 'endpoints.forceUpdateServicePayload' },
)

export type EndpointsForceUpdateServicePayload = Static<
  typeof EndpointsForceUpdateServicePayloadSchema
>

export const EndpointsRegistryAccessPayloadSchema = Type.Object(
  {
    Namespaces: Type.Optional(Type.Array(Type.String())),
    TeamAccessPolicies: Type.Optional(PortainerTeamAccessPoliciesSchema),
    UserAccessPolicies: Type.Optional(PortainerUserAccessPoliciesSchema),
  },
  { ref: 'endpoints.registryAccessPayload' },
)

export type EndpointsRegistryAccessPayload = Static<typeof EndpointsRegistryAccessPayloadSchema>

export const ReleaseHookExecutionSchema = Type.Object(
  {
    completed_at: Type.Optional(
      Type.String({ description: 'CompletedAt indicates the date/time this hook was completed.' }),
    ),
    phase: Type.Optional(
      Type.String({ description: 'Phase indicates whether the hook completed successfully' }),
    ),
    started_at: Type.Optional(
      Type.String({ description: 'StartedAt indicates the date/time this hook was started' }),
    ),
  },
  { ref: 'release.HookExecution' },
)

export type ReleaseHookExecution = Static<typeof ReleaseHookExecutionSchema>

export const GithubComPortainerPortainerPkgLibhelmReleaseHookSchema = Type.Object(
  {
    delete_policies: Type.Optional(
      Type.Array(Type.String(), {
        description: 'DeletePolicies are the policies that indicate when to delete the hook',
      }),
    ),
    events: Type.Optional(
      Type.Array(Type.String(), { description: 'Events are the events that this hook fires on.' }),
    ),
    kind: Type.Optional(Type.String({ description: 'Kind is the Kubernetes kind.' })),
    last_run: Type.Optional(ReleaseHookExecutionSchema),
    manifest: Type.Optional(Type.String({ description: 'Manifest is the manifest contents.' })),
    name: Type.Optional(Type.String()),
    path: Type.Optional(
      Type.String({ description: 'Path is the chart-relative path to the template.' }),
    ),
    weight: Type.Optional(
      Type.Integer({
        description: 'Weight indicates the sort order for execution among similar Hook type',
      }),
    ),
  },
  { ref: 'github_com_portainer_portainer_pkg_libhelm_release.Hook' },
)

export type GithubComPortainerPortainerPkgLibhelmReleaseHook = Static<
  typeof GithubComPortainerPortainerPkgLibhelmReleaseHookSchema
>

export const GitopsFileResponseSchema = Type.Object(
  { FileContent: Type.Optional(Type.String()) },
  { ref: 'gitops.fileResponse' },
)

export type GitopsFileResponse = Static<typeof GitopsFileResponseSchema>

export const GitopsRepositoryFilePreviewPayloadSchema = Type.Object(
  {
    password: Type.Optional(
      Type.String({
        description: 'Password for git authentication.\nDeprecated: use SourceID instead',
        examples: ['myGitPassword'],
      }),
    ),
    reference: Type.Optional(Type.String({ examples: ['refs/heads/master'] })),
    repository: Type.Optional(
      Type.String({
        description: 'URL of a Git repository to preview.\nDeprecated: use SourceID instead',
        examples: ['https://github.com/openfaas/faas'],
      }),
    ),
    sourceID: Type.Optional(
      Type.Integer({
        description:
          'SourceID resolves URL and auth from the stored Source record.\nWhen set, the inline Repository/Username/Password/TLSSkipVerify fields are ignored.',
        examples: [1],
      }),
    ),
    targetFile: Type.Optional(
      Type.String({
        description: 'Path to file whose content will be read',
        examples: ['docker-compose.yml'],
      }),
    ),
    tlsSkipVerify: Type.Optional(
      Type.Boolean({
        description:
          'TLSSkipVerify skips SSL verification when cloning the Git repository.\nDeprecated: use SourceID instead',
        examples: [false],
      }),
    ),
    username: Type.Optional(
      Type.String({
        description: 'Username for git authentication.\nDeprecated: use SourceID instead',
        examples: ['myGitUsername'],
      }),
    ),
  },
  { ref: 'gitops.repositoryFilePreviewPayload' },
)

export type GitopsRepositoryFilePreviewPayload = Static<
  typeof GitopsRepositoryFilePreviewPayloadSchema
>

export const GittypesGitAuthenticationSchema = Type.Object(
  {
    AuthorizationType: Type.Optional(Type.Integer()),
    GitCredentialID: Type.Optional(Type.Integer({ examples: [0] })),
    Password: Type.Optional(Type.String()),
    Provider: Type.Optional(Type.Integer()),
    Username: Type.Optional(Type.String()),
  },
  { ref: 'gittypes.GitAuthentication' },
)

export type GittypesGitAuthentication = Static<typeof GittypesGitAuthenticationSchema>

export const GittypesGitSourceSchema = Type.Object(
  {
    Authentication: Type.Optional(GittypesGitAuthenticationSchema),
    TLSSkipVerify: Type.Optional(Type.Boolean({ examples: [false] })),
    URL: Type.Optional(Type.String({ examples: ['https://github.com/portainer/portainer.git'] })),
  },
  { ref: 'gittypes.GitSource' },
)

export type GittypesGitSource = Static<typeof GittypesGitSourceSchema>

export const GittypesRepoConfigSchema = Type.Object(
  {
    Authentication: Type.Optional(GittypesGitAuthenticationSchema),
    ConfigFilePath: Type.Optional(
      Type.String({
        description:
          'ConfigFilePath is the path to the config file within the repository.\nNOTE: For stacks, this mirrors Stack.EntryPoint and the two are kept in sync by stackUpdateGit.',
        examples: ['docker-compose.yml'],
      }),
    ),
    ConfigHash: Type.Optional(
      Type.String({
        description: 'Repository hash',
        examples: ['bc4c183d756879ea4d173315338110b31004b8e0'],
      }),
    ),
    ReferenceName: Type.Optional(
      Type.String({ description: 'The reference name', examples: ['refs/heads/branch_name'] }),
    ),
    TLSSkipVerify: Type.Optional(
      Type.Boolean({
        description: 'TLSSkipVerify skips SSL verification when cloning the Git repository',
        examples: [false],
      }),
    ),
    URL: Type.Optional(
      Type.String({
        description: 'The repo url',
        examples: ['https://github.com/portainer/portainer.git'],
      }),
    ),
  },
  { ref: 'gittypes.RepoConfig' },
)

export type GittypesRepoConfig = Static<typeof GittypesRepoConfigSchema>

export const HelmInstallChartPayloadSchema = Type.Object(
  {
    atomic: Type.Optional(Type.Boolean()),
    chart: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    namespace: Type.Optional(Type.String()),
    repo: Type.Optional(Type.String()),
    values: Type.Optional(Type.String()),
    version: Type.Optional(Type.String()),
  },
  { ref: 'helm.installChartPayload' },
)

export type HelmInstallChartPayload = Static<typeof HelmInstallChartPayloadSchema>

export const ImagesImageResponseSchema = Type.Object(
  {
    created: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.String()),
    nodeName: Type.Optional(Type.String()),
    size: Type.Optional(Type.Integer()),
    tags: Type.Optional(Type.Array(Type.String())),
    used: Type.Optional(
      Type.Boolean({
        description:
          'Used is true if the image is used by at least one container\nsupplied only when withUsage is true',
      }),
    ),
  },
  { ref: 'images.ImageResponse' },
)

export type ImagesImageResponse = Static<typeof ImagesImageResponseSchema>

export const IntstrTypeSchema = Type.Union([Type.Literal(0), Type.Literal(1)], {
  ref: 'intstr.Type',
})

export type IntstrType = Static<typeof IntstrTypeSchema>

export const IntstrIntOrStringSchema = Type.Object(
  {
    IntVal: Type.Optional(Type.Integer()),
    StrVal: Type.Optional(Type.String()),
    Type: Type.Optional(IntstrTypeSchema),
  },
  { ref: 'intstr.IntOrString' },
)

export type IntstrIntOrString = Static<typeof IntstrIntOrStringSchema>

export const K8sIoApiCoreV1ConditionStatusSchema = Type.Union(
  [Type.Literal('True'), Type.Literal('False'), Type.Literal('Unknown')],
  { ref: 'k8s_io_api_core_v1.ConditionStatus' },
)

export type K8sIoApiCoreV1ConditionStatus = Static<typeof K8sIoApiCoreV1ConditionStatusSchema>

export const K8sIoApiCoreV1HTTPHeaderSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The header field name.\nThis will be canonicalized upon output, so case-variant names will be understood as the same header.',
      }),
    ),
    value: Type.Optional(Type.String({ description: 'The header field value' })),
  },
  { ref: 'k8s_io_api_core_v1.HTTPHeader' },
)

export type K8sIoApiCoreV1HTTPHeader = Static<typeof K8sIoApiCoreV1HTTPHeaderSchema>

export const K8sIoApiCoreV1LocalObjectReferenceSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
      }),
    ),
  },
  { ref: 'k8s_io_api_core_v1.LocalObjectReference' },
)

export type K8sIoApiCoreV1LocalObjectReference = Static<
  typeof K8sIoApiCoreV1LocalObjectReferenceSchema
>

export const K8sIoApiCoreV1ObjectReferenceSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({ description: 'API version of the referent.\n+optional' }),
    ),
    fieldPath: Type.Optional(
      Type.String({
        description:
          'If referring to a piece of an object instead of an entire object, this string\nshould contain a valid JSON/Go field access statement, such as desiredState.manifest.containers[2].\nFor example, if the object reference is to a container within a pod, this would take on a value like:\n"spec.containers{name}" (where "name" refers to the name of the container that triggered\nthe event) or if no container name is specified "spec.containers[2]" (container with\nindex 2 in this pod). This syntax is chosen only to have some well-defined way of\nreferencing a part of an object.\nTODO: this design is not final and this field is subject to change in the future.\n+optional',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind of the referent.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the referent.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional',
      }),
    ),
    namespace: Type.Optional(
      Type.String({
        description:
          'Namespace of the referent.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/\n+optional',
      }),
    ),
    resourceVersion: Type.Optional(
      Type.String({
        description:
          'Specific resourceVersion to which this reference is made, if any.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency\n+optional',
      }),
    ),
    uid: Type.Optional(
      Type.String({
        description:
          'UID of the referent.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#uids\n+optional',
      }),
    ),
  },
  { ref: 'k8s_io_api_core_v1.ObjectReference' },
)

export type K8sIoApiCoreV1ObjectReference = Static<typeof K8sIoApiCoreV1ObjectReferenceSchema>

export const K8sIoApiCoreV1ResourceClaimSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Name must match the name of one entry in pod.spec.resourceClaims of\nthe Pod where this field is used. It makes that resource available\ninside a container.',
      }),
    ),
    request: Type.Optional(
      Type.String({
        description:
          'Request is the name chosen for a request in the referenced claim.\nIf empty, everything from the claim is made available, otherwise\nonly the result of this request.\n\n+optional',
      }),
    ),
  },
  { ref: 'k8s_io_api_core_v1.ResourceClaim' },
)

export type K8sIoApiCoreV1ResourceClaim = Static<typeof K8sIoApiCoreV1ResourceClaimSchema>

export const K8sIoApiRbacV1SubjectSchema = Type.Object(
  {
    apiGroup: Type.Optional(
      Type.String({
        description:
          'APIGroup holds the API group of the referenced subject.\nDefaults to "" for ServiceAccount subjects.\nDefaults to "rbac.authorization.k8s.io" for User and Group subjects.\n+optional',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind of object being referenced. Values defined by this API group are "User", "Group", and "ServiceAccount".\nIf the Authorizer does not recognized the kind value, the Authorizer should report an error.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Name of the object being referenced.\n+required\n+k8s:required',
      }),
    ),
    namespace: Type.Optional(
      Type.String({
        description:
          'Namespace of the referenced object.  If the object kind is non-namespace, such as "User" or "Group", and this value is not empty\nthe Authorizer should report an error.\n+optional',
      }),
    ),
  },
  { ref: 'k8s_io_api_rbac_v1.Subject' },
)

export type K8sIoApiRbacV1Subject = Static<typeof K8sIoApiRbacV1SubjectSchema>

export const KubernetesConfigurationSchema = Type.Object(
  {
    ConfigurationOwner: Type.Optional(Type.String()),
    Data: Type.Optional(Type.Record(Type.String(), Type.Any())),
    Kind: Type.Optional(Type.String()),
  },
  { ref: 'kubernetes.Configuration' },
)

export type KubernetesConfiguration = Static<typeof KubernetesConfigurationSchema>

export const KubernetesCustomResourceMetadataSchema = Type.Object(
  {
    apiVersion: Type.Optional(Type.String()),
    kind: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    plural: Type.Optional(Type.String()),
    scope: Type.Optional(Type.String()),
  },
  { ref: 'kubernetes.CustomResourceMetadata' },
)

export type KubernetesCustomResourceMetadata = Static<typeof KubernetesCustomResourceMetadataSchema>

export const KubernetesTLSInfoSchema = Type.Object(
  { hosts: Type.Optional(Type.Array(Type.String())) },
  { ref: 'kubernetes.TLSInfo' },
)

export type KubernetesTLSInfo = Static<typeof KubernetesTLSInfoSchema>

export const KubernetesIngressRuleSchema = Type.Object(
  {
    Host: Type.Optional(Type.String()),
    IP: Type.Optional(Type.String()),
    Path: Type.Optional(Type.String()),
    TLS: Type.Optional(Type.Array(KubernetesTLSInfoSchema)),
  },
  { ref: 'kubernetes.IngressRule' },
)

export type KubernetesIngressRule = Static<typeof KubernetesIngressRuleSchema>

export const KubernetesMetadataSchema = Type.Object(
  {
    annotations: Type.Optional(Type.Record(Type.String(), Type.String())),
    labels: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  { ref: 'kubernetes.Metadata' },
)

export type KubernetesMetadata = Static<typeof KubernetesMetadataSchema>

export const KubernetesK8sApplicationResourceSchema = Type.Object(
  {
    CpuLimit: Type.Optional(Type.Number()),
    CpuRequest: Type.Optional(Type.Number()),
    MemoryLimit: Type.Optional(Type.Integer()),
    MemoryRequest: Type.Optional(Type.Integer()),
  },
  { ref: 'kubernetes.K8sApplicationResource' },
)

export type KubernetesK8sApplicationResource = Static<typeof KubernetesK8sApplicationResourceSchema>

export const KubernetesPodSchema = Type.Object(
  {
    ContainerName: Type.Optional(Type.String()),
    CreationDate: Type.Optional(Type.String()),
    Image: Type.Optional(Type.String()),
    ImagePullPolicy: Type.Optional(Type.String()),
    Name: Type.Optional(Type.String()),
    NodeName: Type.Optional(Type.String()),
    PodIP: Type.Optional(Type.String()),
    Resource: Type.Optional(KubernetesK8sApplicationResourceSchema),
    Status: Type.Optional(Type.String()),
    Uid: Type.Optional(Type.String()),
  },
  { ref: 'kubernetes.Pod' },
)

export type KubernetesPod = Static<typeof KubernetesPodSchema>

export const KubernetesPublishedPortSchema = Type.Object(
  {
    IngressRules: Type.Optional(Type.Array(KubernetesIngressRuleSchema)),
    Port: Type.Optional(Type.Integer()),
  },
  { ref: 'kubernetes.PublishedPort' },
)

export type KubernetesPublishedPort = Static<typeof KubernetesPublishedPortSchema>

export const KubernetesK8sApplicationSchema = Type.Object(
  {
    Annotations: Type.Optional(Type.Record(Type.String(), Type.String())),
    ApplicationOwner: Type.Optional(Type.String()),
    ApplicationType: Type.Optional(Type.String()),
    Configurations: Type.Optional(Type.Array(KubernetesConfigurationSchema)),
    Containers: Type.Optional(Type.Array(Type.Any())),
    CreationDate: Type.Optional(Type.String()),
    CustomResourceMetadata: Type.Optional(KubernetesCustomResourceMetadataSchema),
    DeploymentType: Type.Optional(Type.String()),
    Id: Type.Optional(Type.String()),
    Image: Type.Optional(Type.String()),
    Kind: Type.Optional(Type.String()),
    Labels: Type.Optional(Type.Record(Type.String(), Type.String())),
    LoadBalancerIPAddress: Type.Optional(Type.String()),
    MatchLabels: Type.Optional(Type.Record(Type.String(), Type.String())),
    Metadata: Type.Optional(KubernetesMetadataSchema),
    Name: Type.Optional(Type.String()),
    Namespace: Type.Optional(Type.String()),
    Pods: Type.Optional(Type.Array(KubernetesPodSchema)),
    PublishedPorts: Type.Optional(Type.Array(KubernetesPublishedPortSchema)),
    Resource: Type.Optional(KubernetesK8sApplicationResourceSchema),
    ResourcePool: Type.Optional(Type.String()),
    RunningPodsCount: Type.Optional(Type.Integer()),
    ServiceId: Type.Optional(Type.String()),
    ServiceName: Type.Optional(Type.String()),
    ServiceType: Type.Optional(Type.String()),
    StackId: Type.Optional(Type.String()),
    StackKind: Type.Optional(Type.String()),
    StackName: Type.Optional(Type.String()),
    Status: Type.Optional(Type.String()),
    TotalPodsCount: Type.Optional(Type.Integer()),
    Uid: Type.Optional(Type.String()),
  },
  { ref: 'kubernetes.K8sApplication' },
)

export type KubernetesK8sApplication = Static<typeof KubernetesK8sApplicationSchema>

export const KubernetesK8sClusterRoleSchema = Type.Object(
  {
    creationDate: Type.Optional(Type.String()),
    isSystem: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.String()),
    uid: Type.Optional(Type.String()),
  },
  { ref: 'kubernetes.K8sClusterRole' },
)

export type KubernetesK8sClusterRole = Static<typeof KubernetesK8sClusterRoleSchema>

export const V1RoleRefSchema = Type.Object(
  {
    apiGroup: Type.Optional(
      Type.String({ description: 'APIGroup is the group for the resource being referenced' }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'Kind is the type of resource being referenced' }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Name is the name of resource being referenced\n+required\n+k8s:required',
      }),
    ),
  },
  { ref: 'v1.RoleRef' },
)

export type V1RoleRef = Static<typeof V1RoleRefSchema>

export const KubernetesK8sClusterRoleBindingSchema = Type.Object(
  {
    creationDate: Type.Optional(Type.String()),
    isSystem: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.String()),
    namespace: Type.Optional(Type.String()),
    roleRef: Type.Optional(V1RoleRefSchema),
    subjects: Type.Optional(Type.Array(K8sIoApiRbacV1SubjectSchema)),
    uid: Type.Optional(Type.String()),
  },
  { ref: 'kubernetes.K8sClusterRoleBinding' },
)

export type KubernetesK8sClusterRoleBinding = Static<typeof KubernetesK8sClusterRoleBindingSchema>

export const KubernetesK8sConfigurationOwnerResourceSchema = Type.Object(
  {
    Id: Type.Optional(Type.String()),
    Name: Type.Optional(Type.String()),
    ResourceKind: Type.Optional(Type.String()),
  },
  { ref: 'kubernetes.K8sConfigurationOwnerResource' },
)

export type KubernetesK8sConfigurationOwnerResource = Static<
  typeof KubernetesK8sConfigurationOwnerResourceSchema
>

export const KubernetesK8sConfigMapSchema = Type.Object(
  {
    Annotations: Type.Optional(Type.Record(Type.String(), Type.String())),
    ConfigurationOwner: Type.Optional(Type.String()),
    ConfigurationOwnerId: Type.Optional(Type.String()),
    ConfigurationOwners: Type.Optional(Type.Array(KubernetesK8sConfigurationOwnerResourceSchema)),
    CreationDate: Type.Optional(Type.String()),
    Data: Type.Optional(Type.Record(Type.String(), Type.String())),
    IsUsed: Type.Optional(Type.Boolean()),
    Labels: Type.Optional(Type.Record(Type.String(), Type.String())),
    Name: Type.Optional(Type.String()),
    Namespace: Type.Optional(Type.String()),
    UID: Type.Optional(Type.String()),
  },
  { ref: 'kubernetes.K8sConfigMap' },
)

export type KubernetesK8sConfigMap = Static<typeof KubernetesK8sConfigMapSchema>

export const KubernetesK8sConfigMapWriteRequestSchema = Type.Object(
  {
    Annotations: Type.Optional(Type.Record(Type.String(), Type.String())),
    Data: Type.Optional(Type.Record(Type.String(), Type.String())),
    Labels: Type.Optional(Type.Record(Type.String(), Type.String())),
    Name: Type.Optional(Type.String()),
  },
  { ref: 'kubernetes.K8sConfigMapWriteRequest' },
)

export type KubernetesK8sConfigMapWriteRequest = Static<
  typeof KubernetesK8sConfigMapWriteRequestSchema
>

export const KubernetesK8sSecretKeyRefSchema = Type.Object(
  { key: Type.Optional(Type.String()), name: Type.Optional(Type.String()) },
  { ref: 'kubernetes.K8sSecretKeyRef' },
)

export type KubernetesK8sSecretKeyRef = Static<typeof KubernetesK8sSecretKeyRefSchema>

export const KubernetesK8sEnvVarSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    secretRef: Type.Optional(KubernetesK8sSecretKeyRefSchema),
    value: Type.Optional(Type.String()),
  },
  { ref: 'kubernetes.K8sEnvVar' },
)

export type KubernetesK8sEnvVar = Static<typeof KubernetesK8sEnvVarSchema>

export const KubernetesK8sContainerPortSchema = Type.Object(
  {
    containerPort: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    protocol: Type.Optional(Type.String()),
  },
  { ref: 'kubernetes.K8sContainerPort' },
)

export type KubernetesK8sContainerPort = Static<typeof KubernetesK8sContainerPortSchema>

export const KubernetesK8sResourceRequirementsSchema = Type.Object(
  {
    limits: Type.Optional(Type.Record(Type.String(), Type.String())),
    requests: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  { ref: 'kubernetes.K8sResourceRequirements' },
)

export type KubernetesK8sResourceRequirements = Static<
  typeof KubernetesK8sResourceRequirementsSchema
>

export const KubernetesK8sVolumeMountSchema = Type.Object(
  {
    mountPath: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    readOnly: Type.Optional(Type.Boolean()),
    subPath: Type.Optional(Type.String()),
  },
  { ref: 'kubernetes.K8sVolumeMount' },
)

export type KubernetesK8sVolumeMount = Static<typeof KubernetesK8sVolumeMountSchema>

export const KubernetesK8sContainerSchema = Type.Object(
  {
    args: Type.Optional(Type.Array(Type.String())),
    command: Type.Optional(Type.Array(Type.String())),
    env: Type.Optional(Type.Array(KubernetesK8sEnvVarSchema)),
    envFromSecrets: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'EnvFromSecrets names secrets whose keys are all exposed as environment\nvariables.',
      }),
    ),
    image: Type.Optional(Type.String()),
    imagePullPolicy: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    ports: Type.Optional(Type.Array(KubernetesK8sContainerPortSchema)),
    resources: Type.Optional(KubernetesK8sResourceRequirementsSchema),
    volumeMounts: Type.Optional(Type.Array(KubernetesK8sVolumeMountSchema)),
    workingDir: Type.Optional(Type.String()),
  },
  { ref: 'kubernetes.K8sContainer' },
)

export type KubernetesK8sContainer = Static<typeof KubernetesK8sContainerSchema>

export const V1ConfigMapKeySelectorSchema = Type.Object(
  {
    key: Type.Optional(Type.String({ description: 'The key to select.' })),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
      }),
    ),
    optional: Type.Optional(
      Type.Boolean({
        description: 'Specify whether the ConfigMap or its key must be defined\n+optional',
      }),
    ),
  },
  { ref: 'v1.ConfigMapKeySelector' },
)

export type V1ConfigMapKeySelector = Static<typeof V1ConfigMapKeySelectorSchema>

export const V1ObjectFieldSelectorSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'Version of the schema the FieldPath is written in terms of, defaults to "v1".\n+optional',
      }),
    ),
    fieldPath: Type.Optional(
      Type.String({ description: 'Path of the field to select in the specified API version.' }),
    ),
  },
  { ref: 'v1.ObjectFieldSelector' },
)

export type V1ObjectFieldSelector = Static<typeof V1ObjectFieldSelectorSchema>

export const V1FileKeySelectorSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({
        description:
          "The key within the env file. An invalid key will prevent the pod from starting.\nThe keys defined within a source may consist of any printable ASCII characters except '='.\nDuring Alpha stage of the EnvFiles feature gate, the key size is limited to 128 characters.\n+required",
      }),
    ),
    optional: Type.Optional(
      Type.Boolean({
        description:
          "Specify whether the file or its key must be defined. If the file or key\ndoes not exist, then the env var is not published.\nIf optional is set to true and the specified key does not exist,\nthe environment variable will not be set in the Pod's containers.\n\nIf optional is set to false and the specified key does not exist,\nan error will be returned during Pod creation.\n+optional\n+default=false",
      }),
    ),
    path: Type.Optional(
      Type.String({
        description:
          "The path within the volume from which to select the file.\nMust be relative and may not contain the '..' path or start with '..'.\n+required",
      }),
    ),
    volumeName: Type.Optional(
      Type.String({
        description: 'The name of the volume mount containing the env file.\n+required',
      }),
    ),
  },
  { ref: 'v1.FileKeySelector' },
)

export type V1FileKeySelector = Static<typeof V1FileKeySelectorSchema>

export const ResourceQuantitySchema = Type.Object(
  {
    Format: Type.Optional(
      Type.Union([
        Type.Literal('DecimalExponent'),
        Type.Literal('BinarySI'),
        Type.Literal('DecimalSI'),
      ]),
    ),
  },
  { ref: 'resource.Quantity' },
)

export type ResourceQuantity = Static<typeof ResourceQuantitySchema>

export const V1ResourceFieldSelectorSchema = Type.Object(
  {
    containerName: Type.Optional(
      Type.String({
        description: 'Container name: required for volumes, optional for env vars\n+optional',
      }),
    ),
    divisor: Type.Optional(ResourceQuantitySchema),
    resource: Type.Optional(Type.String({ description: 'Required: resource to select' })),
  },
  { ref: 'v1.ResourceFieldSelector' },
)

export type V1ResourceFieldSelector = Static<typeof V1ResourceFieldSelectorSchema>

export const V1SecretKeySelectorSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({
        description: 'The key of the secret to select from.  Must be a valid secret key.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
      }),
    ),
    optional: Type.Optional(
      Type.Boolean({
        description: 'Specify whether the Secret or its key must be defined\n+optional',
      }),
    ),
  },
  { ref: 'v1.SecretKeySelector' },
)

export type V1SecretKeySelector = Static<typeof V1SecretKeySelectorSchema>

export const V1EnvVarSourceSchema = Type.Object(
  {
    configMapKeyRef: Type.Optional(V1ConfigMapKeySelectorSchema),
    fieldRef: Type.Optional(V1ObjectFieldSelectorSchema),
    fileKeyRef: Type.Optional(V1FileKeySelectorSchema),
    resourceFieldRef: Type.Optional(V1ResourceFieldSelectorSchema),
    secretKeyRef: Type.Optional(V1SecretKeySelectorSchema),
  },
  { ref: 'v1.EnvVarSource' },
)

export type V1EnvVarSource = Static<typeof V1EnvVarSourceSchema>

export const V1EnvVarSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          "Name of the environment variable.\nMay consist of any printable ASCII characters except '='.",
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'Variable references $(VAR_NAME) are expanded\nusing the previously defined environment variables in the container and\nany service environment variables. If a variable cannot be resolved,\nthe reference in the input string will be unchanged. Double $$ are reduced\nto a single $, which allows for escaping the $(VAR_NAME) syntax: i.e.\n"$$(VAR_NAME)" will produce the string literal "$(VAR_NAME)".\nEscaped references will never be expanded, regardless of whether the variable\nexists or not.\nDefaults to "".\n+optional',
      }),
    ),
    valueFrom: Type.Optional(V1EnvVarSourceSchema),
  },
  { ref: 'v1.EnvVar' },
)

export type V1EnvVar = Static<typeof V1EnvVarSchema>

export const V1ConfigMapEnvSourceSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
      }),
    ),
    optional: Type.Optional(
      Type.Boolean({ description: 'Specify whether the ConfigMap must be defined\n+optional' }),
    ),
  },
  { ref: 'v1.ConfigMapEnvSource' },
)

export type V1ConfigMapEnvSource = Static<typeof V1ConfigMapEnvSourceSchema>

export const V1SecretEnvSourceSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
      }),
    ),
    optional: Type.Optional(
      Type.Boolean({ description: 'Specify whether the Secret must be defined\n+optional' }),
    ),
  },
  { ref: 'v1.SecretEnvSource' },
)

export type V1SecretEnvSource = Static<typeof V1SecretEnvSourceSchema>

export const V1EnvFromSourceSchema = Type.Object(
  {
    configMapRef: Type.Optional(V1ConfigMapEnvSourceSchema),
    prefix: Type.Optional(
      Type.String({
        description:
          "Optional text to prepend to the name of each environment variable.\nMay consist of any printable ASCII characters except '='.\n+optional",
      }),
    ),
    secretRef: Type.Optional(V1SecretEnvSourceSchema),
  },
  { ref: 'v1.EnvFromSource' },
)

export type V1EnvFromSource = Static<typeof V1EnvFromSourceSchema>

export const V1PullPolicySchema = Type.Union(
  [Type.Literal('Always'), Type.Literal('Never'), Type.Literal('IfNotPresent')],
  { ref: 'v1.PullPolicy' },
)

export type V1PullPolicy = Static<typeof V1PullPolicySchema>

export const V1ExecActionSchema = Type.Object(
  {
    command: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Command is the command line to execute inside the container, the working directory for the\ncommand  is root ('/') in the container's filesystem. The command is simply exec'd, it is\nnot run inside a shell, so traditional shell instructions ('|', etc) won't work. To use\na shell, you need to explicitly call out to that shell.\nExit status of 0 is treated as live/healthy and non-zero is unhealthy.\n+optional\n+listType=atomic",
      }),
    ),
  },
  { ref: 'v1.ExecAction' },
)

export type V1ExecAction = Static<typeof V1ExecActionSchema>

export const V1URISchemeSchema = Type.Union([Type.Literal('HTTP'), Type.Literal('HTTPS')], {
  ref: 'v1.URIScheme',
})

export type V1URIScheme = Static<typeof V1URISchemeSchema>

export const V1HTTPGetActionSchema = Type.Object(
  {
    host: Type.Optional(
      Type.String({
        description:
          'Host name to connect to, defaults to the pod IP. You probably want to set\n"Host" in httpHeaders instead.\n+optional',
      }),
    ),
    httpHeaders: Type.Optional(
      Type.Array(K8sIoApiCoreV1HTTPHeaderSchema, {
        description:
          'Custom headers to set in the request. HTTP allows repeated headers.\n+optional\n+listType=atomic',
      }),
    ),
    path: Type.Optional(
      Type.String({ description: 'Path to access on the HTTP server.\n+optional' }),
    ),
    port: Type.Optional(IntstrIntOrStringSchema),
    scheme: Type.Optional(V1URISchemeSchema),
  },
  { ref: 'v1.HTTPGetAction' },
)

export type V1HTTPGetAction = Static<typeof V1HTTPGetActionSchema>

export const V1SleepActionSchema = Type.Object(
  {
    seconds: Type.Optional(
      Type.Integer({ description: 'Seconds is the number of seconds to sleep.' }),
    ),
  },
  { ref: 'v1.SleepAction' },
)

export type V1SleepAction = Static<typeof V1SleepActionSchema>

export const V1TCPSocketActionSchema = Type.Object(
  {
    host: Type.Optional(
      Type.String({
        description: 'Optional: Host name to connect to, defaults to the pod IP.\n+optional',
      }),
    ),
    port: Type.Optional(IntstrIntOrStringSchema),
  },
  { ref: 'v1.TCPSocketAction' },
)

export type V1TCPSocketAction = Static<typeof V1TCPSocketActionSchema>

export const V1LifecycleHandlerSchema = Type.Object(
  {
    exec: Type.Optional(V1ExecActionSchema),
    httpGet: Type.Optional(V1HTTPGetActionSchema),
    sleep: Type.Optional(V1SleepActionSchema),
    tcpSocket: Type.Optional(V1TCPSocketActionSchema),
  },
  { ref: 'v1.LifecycleHandler' },
)

export type V1LifecycleHandler = Static<typeof V1LifecycleHandlerSchema>

export const V1SignalSchema = Type.Union(
  [
    Type.Literal('SIGABRT'),
    Type.Literal('SIGALRM'),
    Type.Literal('SIGBUS'),
    Type.Literal('SIGCHLD'),
    Type.Literal('SIGCLD'),
    Type.Literal('SIGCONT'),
    Type.Literal('SIGFPE'),
    Type.Literal('SIGHUP'),
    Type.Literal('SIGILL'),
    Type.Literal('SIGINT'),
    Type.Literal('SIGIO'),
    Type.Literal('SIGIOT'),
    Type.Literal('SIGKILL'),
    Type.Literal('SIGPIPE'),
    Type.Literal('SIGPOLL'),
    Type.Literal('SIGPROF'),
    Type.Literal('SIGPWR'),
    Type.Literal('SIGQUIT'),
    Type.Literal('SIGSEGV'),
    Type.Literal('SIGSTKFLT'),
    Type.Literal('SIGSTOP'),
    Type.Literal('SIGSYS'),
    Type.Literal('SIGTERM'),
    Type.Literal('SIGTRAP'),
    Type.Literal('SIGTSTP'),
    Type.Literal('SIGTTIN'),
    Type.Literal('SIGTTOU'),
    Type.Literal('SIGURG'),
    Type.Literal('SIGUSR1'),
    Type.Literal('SIGUSR2'),
    Type.Literal('SIGVTALRM'),
    Type.Literal('SIGWINCH'),
    Type.Literal('SIGXCPU'),
    Type.Literal('SIGXFSZ'),
    Type.Literal('SIGRTMIN'),
    Type.Literal('SIGRTMIN+1'),
    Type.Literal('SIGRTMIN+2'),
    Type.Literal('SIGRTMIN+3'),
    Type.Literal('SIGRTMIN+4'),
    Type.Literal('SIGRTMIN+5'),
    Type.Literal('SIGRTMIN+6'),
    Type.Literal('SIGRTMIN+7'),
    Type.Literal('SIGRTMIN+8'),
    Type.Literal('SIGRTMIN+9'),
    Type.Literal('SIGRTMIN+10'),
    Type.Literal('SIGRTMIN+11'),
    Type.Literal('SIGRTMIN+12'),
    Type.Literal('SIGRTMIN+13'),
    Type.Literal('SIGRTMIN+14'),
    Type.Literal('SIGRTMIN+15'),
    Type.Literal('SIGRTMAX-14'),
    Type.Literal('SIGRTMAX-13'),
    Type.Literal('SIGRTMAX-12'),
    Type.Literal('SIGRTMAX-11'),
    Type.Literal('SIGRTMAX-10'),
    Type.Literal('SIGRTMAX-9'),
    Type.Literal('SIGRTMAX-8'),
    Type.Literal('SIGRTMAX-7'),
    Type.Literal('SIGRTMAX-6'),
    Type.Literal('SIGRTMAX-5'),
    Type.Literal('SIGRTMAX-4'),
    Type.Literal('SIGRTMAX-3'),
    Type.Literal('SIGRTMAX-2'),
    Type.Literal('SIGRTMAX-1'),
    Type.Literal('SIGRTMAX'),
  ],
  { ref: 'v1.Signal' },
)

export type V1Signal = Static<typeof V1SignalSchema>

export const V1LifecycleSchema = Type.Object(
  {
    postStart: Type.Optional(V1LifecycleHandlerSchema),
    preStop: Type.Optional(V1LifecycleHandlerSchema),
    stopSignal: Type.Optional(V1SignalSchema),
  },
  { ref: 'v1.Lifecycle' },
)

export type V1Lifecycle = Static<typeof V1LifecycleSchema>

export const V1GRPCActionSchema = Type.Object(
  {
    port: Type.Optional(
      Type.Integer({
        description: 'Port number of the gRPC service. Number must be in the range 1 to 65535.',
      }),
    ),
    service: Type.Optional(
      Type.String({
        description:
          'Service is the name of the service to place in the gRPC HealthCheckRequest\n(see https://github.com/grpc/grpc/blob/master/doc/health-checking.md).\n\nIf this is not specified, the default behavior is defined by gRPC.\n+optional\n+default=""',
      }),
    ),
  },
  { ref: 'v1.GRPCAction' },
)

export type V1GRPCAction = Static<typeof V1GRPCActionSchema>

export const V1ProbeSchema = Type.Object(
  {
    exec: Type.Optional(V1ExecActionSchema),
    failureThreshold: Type.Optional(
      Type.Integer({
        description:
          'Minimum consecutive failures for the probe to be considered failed after having succeeded.\nDefaults to 3. Minimum value is 1.\n+optional',
      }),
    ),
    grpc: Type.Optional(V1GRPCActionSchema),
    httpGet: Type.Optional(V1HTTPGetActionSchema),
    initialDelaySeconds: Type.Optional(
      Type.Integer({
        description:
          'Number of seconds after the container has started before liveness probes are initiated.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes\n+optional',
      }),
    ),
    periodSeconds: Type.Optional(
      Type.Integer({
        description:
          'How often (in seconds) to perform the probe.\nDefault to 10 seconds. Minimum value is 1.\n+optional',
      }),
    ),
    successThreshold: Type.Optional(
      Type.Integer({
        description:
          'Minimum consecutive successes for the probe to be considered successful after having failed.\nDefaults to 1. Must be 1 for liveness and startup. Minimum value is 1.\n+optional',
      }),
    ),
    tcpSocket: Type.Optional(V1TCPSocketActionSchema),
    terminationGracePeriodSeconds: Type.Optional(
      Type.Integer({
        description:
          "Optional duration in seconds the pod needs to terminate gracefully upon probe failure.\nThe grace period is the duration in seconds after the processes running in the pod are sent\na termination signal and the time when the processes are forcibly halted with a kill signal.\nSet this value longer than the expected cleanup time for your process.\nIf this value is nil, the pod's terminationGracePeriodSeconds will be used. Otherwise, this\nvalue overrides the value provided by the pod spec.\nValue must be non-negative integer. The value zero indicates stop immediately via\nthe kill signal (no opportunity to shut down).\nThis is a beta field and requires enabling ProbeTerminationGracePeriod feature gate.\nMinimum value is 1. spec.terminationGracePeriodSeconds is used if unset.\n+optional",
      }),
    ),
    timeoutSeconds: Type.Optional(
      Type.Integer({
        description:
          'Number of seconds after which the probe times out.\nDefaults to 1 second. Minimum value is 1.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes\n+optional',
      }),
    ),
  },
  { ref: 'v1.Probe' },
)

export type V1Probe = Static<typeof V1ProbeSchema>

export const V1ProtocolSchema = Type.Union(
  [Type.Literal('TCP'), Type.Literal('UDP'), Type.Literal('SCTP')],
  { ref: 'v1.Protocol' },
)

export type V1Protocol = Static<typeof V1ProtocolSchema>

export const V1ContainerPortSchema = Type.Object(
  {
    containerPort: Type.Optional(
      Type.Integer({
        description:
          "Number of port to expose on the pod's IP address.\nThis must be a valid port number, 0 < x < 65536.",
      }),
    ),
    hostIP: Type.Optional(
      Type.String({ description: 'What host IP to bind the external port to.\n+optional' }),
    ),
    hostPort: Type.Optional(
      Type.Integer({
        description:
          'Number of port to expose on the host.\nIf specified, this must be a valid port number, 0 < x < 65536.\nIf HostNetwork is specified, this must match ContainerPort.\nMost containers do not need this.\n+optional',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'If specified, this must be an IANA_SVC_NAME and unique within the pod. Each\nnamed port in a pod must have a unique name. Name for the port that can be\nreferred to by services.\n+optional',
      }),
    ),
    protocol: Type.Optional(V1ProtocolSchema),
  },
  { ref: 'v1.ContainerPort' },
)

export type V1ContainerPort = Static<typeof V1ContainerPortSchema>

export const V1ResourceNameSchema = Type.Union(
  [
    Type.Literal('cpu'),
    Type.Literal('memory'),
    Type.Literal('storage'),
    Type.Literal('ephemeral-storage'),
    Type.Literal('pods'),
    Type.Literal('services'),
    Type.Literal('replicationcontrollers'),
    Type.Literal('resourcequotas'),
    Type.Literal('secrets'),
    Type.Literal('configmaps'),
    Type.Literal('persistentvolumeclaims'),
    Type.Literal('services.nodeports'),
    Type.Literal('services.loadbalancers'),
    Type.Literal('requests.cpu'),
    Type.Literal('requests.memory'),
    Type.Literal('requests.storage'),
    Type.Literal('requests.ephemeral-storage'),
    Type.Literal('limits.cpu'),
    Type.Literal('limits.memory'),
    Type.Literal('limits.ephemeral-storage'),
  ],
  { ref: 'v1.ResourceName' },
)

export type V1ResourceName = Static<typeof V1ResourceNameSchema>

export const V1ResourceResizeRestartPolicySchema = Type.Union(
  [Type.Literal('NotRequired'), Type.Literal('RestartContainer')],
  { ref: 'v1.ResourceResizeRestartPolicy' },
)

export type V1ResourceResizeRestartPolicy = Static<typeof V1ResourceResizeRestartPolicySchema>

export const V1ContainerResizePolicySchema = Type.Object(
  {
    resourceName: Type.Optional(V1ResourceNameSchema),
    restartPolicy: Type.Optional(V1ResourceResizeRestartPolicySchema),
  },
  { ref: 'v1.ContainerResizePolicy' },
)

export type V1ContainerResizePolicy = Static<typeof V1ContainerResizePolicySchema>

export const V1ResourceListSchema = Type.Record(Type.String(), ResourceQuantitySchema, {
  ref: 'v1.ResourceList',
})

export type V1ResourceList = Static<typeof V1ResourceListSchema>

export const V1ResourceRequirementsSchema = Type.Object(
  {
    claims: Type.Optional(
      Type.Array(K8sIoApiCoreV1ResourceClaimSchema, {
        description:
          'Claims lists the names of resources, defined in spec.resourceClaims,\nthat are used by this container.\n\nThis field depends on the\nDynamicResourceAllocation feature gate.\n\nThis field is immutable. It can only be set for containers.\n\n+listType=map\n+listMapKey=name\n+featureGate=DynamicResourceAllocation\n+optional',
      }),
    ),
    limits: Type.Optional(V1ResourceListSchema),
    requests: Type.Optional(V1ResourceListSchema),
  },
  { ref: 'v1.ResourceRequirements' },
)

export type V1ResourceRequirements = Static<typeof V1ResourceRequirementsSchema>

export const V1ContainerRestartPolicySchema = Type.Union(
  [Type.Literal('Always'), Type.Literal('Never'), Type.Literal('OnFailure')],
  { ref: 'v1.ContainerRestartPolicy' },
)

export type V1ContainerRestartPolicy = Static<typeof V1ContainerRestartPolicySchema>

export const V1ContainerRestartRuleActionSchema = Type.Union(
  [Type.Literal('Restart'), Type.Literal('RestartAllContainers')],
  { ref: 'v1.ContainerRestartRuleAction' },
)

export type V1ContainerRestartRuleAction = Static<typeof V1ContainerRestartRuleActionSchema>

export const V1ContainerRestartRuleOnExitCodesOperatorSchema = Type.Union(
  [Type.Literal('In'), Type.Literal('NotIn')],
  { ref: 'v1.ContainerRestartRuleOnExitCodesOperator' },
)

export type V1ContainerRestartRuleOnExitCodesOperator = Static<
  typeof V1ContainerRestartRuleOnExitCodesOperatorSchema
>

export const V1ContainerRestartRuleOnExitCodesSchema = Type.Object(
  {
    operator: Type.Optional(V1ContainerRestartRuleOnExitCodesOperatorSchema),
    values: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'Specifies the set of values to check for container exit codes.\nAt most 255 elements are allowed.\n+optional\n+listType=set',
      }),
    ),
  },
  { ref: 'v1.ContainerRestartRuleOnExitCodes' },
)

export type V1ContainerRestartRuleOnExitCodes = Static<
  typeof V1ContainerRestartRuleOnExitCodesSchema
>

export const V1ContainerRestartRuleSchema = Type.Object(
  {
    action: Type.Optional(V1ContainerRestartRuleActionSchema),
    exitCodes: Type.Optional(V1ContainerRestartRuleOnExitCodesSchema),
  },
  { ref: 'v1.ContainerRestartRule' },
)

export type V1ContainerRestartRule = Static<typeof V1ContainerRestartRuleSchema>

export const V1AppArmorProfileTypeSchema = Type.Union(
  [Type.Literal('Unconfined'), Type.Literal('RuntimeDefault'), Type.Literal('Localhost')],
  { ref: 'v1.AppArmorProfileType' },
)

export type V1AppArmorProfileType = Static<typeof V1AppArmorProfileTypeSchema>

export const V1AppArmorProfileSchema = Type.Object(
  {
    localhostProfile: Type.Optional(
      Type.String({
        description:
          'localhostProfile indicates a profile loaded on the node that should be used.\nThe profile must be preconfigured on the node to work.\nMust match the loaded name of the profile.\nMust be set if and only if type is "Localhost".\n+optional',
      }),
    ),
    type: Type.Optional(V1AppArmorProfileTypeSchema),
  },
  { ref: 'v1.AppArmorProfile' },
)

export type V1AppArmorProfile = Static<typeof V1AppArmorProfileSchema>

export const V1CapabilitiesSchema = Type.Object(
  {
    add: Type.Optional(
      Type.Array(Type.String(), { description: 'Added capabilities\n+optional\n+listType=atomic' }),
    ),
    drop: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Removed capabilities\n+optional\n+listType=atomic',
      }),
    ),
  },
  { ref: 'v1.Capabilities' },
)

export type V1Capabilities = Static<typeof V1CapabilitiesSchema>

export const V1ProcMountTypeSchema = Type.Union(
  [Type.Literal('Default'), Type.Literal('Unmasked')],
  { ref: 'v1.ProcMountType' },
)

export type V1ProcMountType = Static<typeof V1ProcMountTypeSchema>

export const V1SELinuxOptionsSchema = Type.Object(
  {
    level: Type.Optional(
      Type.String({
        description: 'Level is SELinux level label that applies to the container.\n+optional',
      }),
    ),
    role: Type.Optional(
      Type.String({
        description: 'Role is a SELinux role label that applies to the container.\n+optional',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'Type is a SELinux type label that applies to the container.\n+optional',
      }),
    ),
    user: Type.Optional(
      Type.String({
        description: 'User is a SELinux user label that applies to the container.\n+optional',
      }),
    ),
  },
  { ref: 'v1.SELinuxOptions' },
)

export type V1SELinuxOptions = Static<typeof V1SELinuxOptionsSchema>

export const V1SeccompProfileTypeSchema = Type.Union(
  [Type.Literal('Unconfined'), Type.Literal('RuntimeDefault'), Type.Literal('Localhost')],
  { ref: 'v1.SeccompProfileType' },
)

export type V1SeccompProfileType = Static<typeof V1SeccompProfileTypeSchema>

export const V1SeccompProfileSchema = Type.Object(
  {
    localhostProfile: Type.Optional(
      Type.String({
        description:
          'localhostProfile indicates a profile defined in a file on the node should be used.\nThe profile must be preconfigured on the node to work.\nMust be a descending path, relative to the kubelet\'s configured seccomp profile location.\nMust be set if type is "Localhost". Must NOT be set for any other type.\n+optional',
      }),
    ),
    type: Type.Optional(V1SeccompProfileTypeSchema),
  },
  { ref: 'v1.SeccompProfile' },
)

export type V1SeccompProfile = Static<typeof V1SeccompProfileSchema>

export const V1WindowsSecurityContextOptionsSchema = Type.Object(
  {
    gmsaCredentialSpec: Type.Optional(
      Type.String({
        description:
          'GMSACredentialSpec is where the GMSA admission webhook\n(https://github.com/kubernetes-sigs/windows-gmsa) inlines the contents of the\nGMSA credential spec named by the GMSACredentialSpecName field.\n+optional',
      }),
    ),
    gmsaCredentialSpecName: Type.Optional(
      Type.String({
        description:
          'GMSACredentialSpecName is the name of the GMSA credential spec to use.\n+optional',
      }),
    ),
    hostProcess: Type.Optional(
      Type.Boolean({
        description:
          "HostProcess determines if a container should be run as a 'Host Process' container.\nAll of a Pod's containers must have the same effective HostProcess value\n(it is not allowed to have a mix of HostProcess containers and non-HostProcess containers).\nIn addition, if HostProcess is true then HostNetwork must also be set to true.\n+optional",
      }),
    ),
    runAsUserName: Type.Optional(
      Type.String({
        description:
          'The UserName in Windows to run the entrypoint of the container process.\nDefaults to the user specified in image metadata if unspecified.\nMay also be set in PodSecurityContext. If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence.\n+optional',
      }),
    ),
  },
  { ref: 'v1.WindowsSecurityContextOptions' },
)

export type V1WindowsSecurityContextOptions = Static<typeof V1WindowsSecurityContextOptionsSchema>

export const V1SecurityContextSchema = Type.Object(
  {
    allowPrivilegeEscalation: Type.Optional(
      Type.Boolean({
        description:
          'AllowPrivilegeEscalation controls whether a process can gain more\nprivileges than its parent process. This bool directly controls if\nthe no_new_privs flag will be set on the container process.\nAllowPrivilegeEscalation is true always when the container is:\n1) run as Privileged\n2) has CAP_SYS_ADMIN\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
      }),
    ),
    appArmorProfile: Type.Optional(V1AppArmorProfileSchema),
    capabilities: Type.Optional(V1CapabilitiesSchema),
    privileged: Type.Optional(
      Type.Boolean({
        description:
          'Run container in privileged mode.\nProcesses in privileged containers are essentially equivalent to root on the host.\nDefaults to false.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
      }),
    ),
    procMount: Type.Optional(V1ProcMountTypeSchema),
    readOnlyRootFilesystem: Type.Optional(
      Type.Boolean({
        description:
          'Whether this container has a read-only root filesystem.\nDefault is false.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
      }),
    ),
    runAsGroup: Type.Optional(
      Type.Integer({
        description:
          'The GID to run the entrypoint of the container process.\nUses runtime default if unset.\nMay also be set in PodSecurityContext.  If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
      }),
    ),
    runAsNonRoot: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that the container must run as a non-root user.\nIf true, the Kubelet will validate the image at runtime to ensure that it\ndoes not run as UID 0 (root) and fail to start the container if it does.\nIf unset or false, no such validation will be performed.\nMay also be set in PodSecurityContext.  If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence.\n+optional',
      }),
    ),
    runAsUser: Type.Optional(
      Type.Integer({
        description:
          'The UID to run the entrypoint of the container process.\nDefaults to user specified in image metadata if unspecified.\nMay also be set in PodSecurityContext.  If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
      }),
    ),
    seLinuxOptions: Type.Optional(V1SELinuxOptionsSchema),
    seccompProfile: Type.Optional(V1SeccompProfileSchema),
    windowsOptions: Type.Optional(V1WindowsSecurityContextOptionsSchema),
  },
  { ref: 'v1.SecurityContext' },
)

export type V1SecurityContext = Static<typeof V1SecurityContextSchema>

export const V1TerminationMessagePolicySchema = Type.Union(
  [Type.Literal('File'), Type.Literal('FallbackToLogsOnError')],
  { ref: 'v1.TerminationMessagePolicy' },
)

export type V1TerminationMessagePolicy = Static<typeof V1TerminationMessagePolicySchema>

export const V1VolumeDeviceSchema = Type.Object(
  {
    devicePath: Type.Optional(
      Type.String({
        description:
          'devicePath is the path inside of the container that the device will be mapped to.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'name must match the name of a persistentVolumeClaim in the pod',
      }),
    ),
  },
  { ref: 'v1.VolumeDevice' },
)

export type V1VolumeDevice = Static<typeof V1VolumeDeviceSchema>

export const V1MountPropagationModeSchema = Type.Union(
  [Type.Literal('None'), Type.Literal('HostToContainer'), Type.Literal('Bidirectional')],
  { ref: 'v1.MountPropagationMode' },
)

export type V1MountPropagationMode = Static<typeof V1MountPropagationModeSchema>

export const V1RecursiveReadOnlyModeSchema = Type.Union(
  [Type.Literal('Disabled'), Type.Literal('IfPossible'), Type.Literal('Enabled')],
  { ref: 'v1.RecursiveReadOnlyMode' },
)

export type V1RecursiveReadOnlyMode = Static<typeof V1RecursiveReadOnlyModeSchema>

export const V1VolumeMountSchema = Type.Object(
  {
    mountPath: Type.Optional(
      Type.String({
        description:
          "Path within the container at which the volume should be mounted.  Must\nnot contain ':'.",
      }),
    ),
    mountPropagation: Type.Optional(V1MountPropagationModeSchema),
    name: Type.Optional(Type.String({ description: 'This must match the Name of a Volume.' })),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'Mounted read-only if true, read-write otherwise (false or unspecified).\nDefaults to false.\n+optional',
      }),
    ),
    recursiveReadOnly: Type.Optional(V1RecursiveReadOnlyModeSchema),
    subPath: Type.Optional(
      Type.String({
        description:
          'Path within the volume from which the container\'s volume should be mounted.\nDefaults to "" (volume\'s root).\n+optional',
      }),
    ),
    subPathExpr: Type.Optional(
      Type.String({
        description:
          "Expanded path within the volume from which the container's volume should be mounted.\nBehaves similarly to SubPath but environment variable references $(VAR_NAME) are expanded using the container's environment.\nDefaults to \"\" (volume's root).\nSubPathExpr and SubPath are mutually exclusive.\n+optional",
      }),
    ),
  },
  { ref: 'v1.VolumeMount' },
)

export type V1VolumeMount = Static<typeof V1VolumeMountSchema>

export const V1ContainerSchema = Type.Object(
  {
    args: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Arguments to the entrypoint.\nThe container image\'s CMD is used if this is not provided.\nVariable references $(VAR_NAME) are expanded using the container\'s environment. If a variable\ncannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced\nto a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will\nproduce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless\nof whether the variable exists or not. Cannot be updated.\nMore info: https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#running-a-command-in-a-shell\n+optional\n+listType=atomic',
      }),
    ),
    command: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Entrypoint array. Not executed within a shell.\nThe container image\'s ENTRYPOINT is used if this is not provided.\nVariable references $(VAR_NAME) are expanded using the container\'s environment. If a variable\ncannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced\nto a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will\nproduce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless\nof whether the variable exists or not. Cannot be updated.\nMore info: https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#running-a-command-in-a-shell\n+optional\n+listType=atomic',
      }),
    ),
    env: Type.Optional(
      Type.Array(V1EnvVarSchema, {
        description:
          'List of environment variables to set in the container.\nCannot be updated.\n+optional\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name',
      }),
    ),
    envFrom: Type.Optional(
      Type.Array(V1EnvFromSourceSchema, {
        description:
          "List of sources to populate environment variables in the container.\nThe keys defined within a source may consist of any printable ASCII characters except '='.\nWhen a key exists in multiple\nsources, the value associated with the last source will take precedence.\nValues defined by an Env with a duplicate key will take precedence.\nCannot be updated.\n+optional\n+listType=atomic",
      }),
    ),
    image: Type.Optional(
      Type.String({
        description:
          'Container image name.\nMore info: https://kubernetes.io/docs/concepts/containers/images\nThis field is optional to allow higher level config management to default or override\ncontainer images in workload controllers like Deployments and StatefulSets.\n+optional',
      }),
    ),
    imagePullPolicy: Type.Optional(V1PullPolicySchema),
    lifecycle: Type.Optional(V1LifecycleSchema),
    livenessProbe: Type.Optional(V1ProbeSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the container specified as a DNS_LABEL.\nEach container in a pod must have a unique name (DNS_LABEL).\nCannot be updated.',
      }),
    ),
    ports: Type.Optional(
      Type.Array(V1ContainerPortSchema, {
        description:
          'List of ports to expose from the container. Not specifying a port here\nDOES NOT prevent that port from being exposed. Any port which is\nlistening on the default "0.0.0.0" address inside a container will be\naccessible from the network.\nModifying this array with strategic merge patch may corrupt the data.\nFor more information See https://github.com/kubernetes/kubernetes/issues/108255.\nCannot be updated.\n+optional\n+patchMergeKey=containerPort\n+patchStrategy=merge\n+listType=map\n+listMapKey=containerPort\n+listMapKey=protocol',
      }),
    ),
    readinessProbe: Type.Optional(V1ProbeSchema),
    resizePolicy: Type.Optional(
      Type.Array(V1ContainerResizePolicySchema, {
        description:
          'Resources resize policy for the container.\nThis field cannot be set on ephemeral containers.\n+featureGate=InPlacePodVerticalScaling\n+optional\n+listType=atomic',
      }),
    ),
    resources: Type.Optional(V1ResourceRequirementsSchema),
    restartPolicy: Type.Optional(V1ContainerRestartPolicySchema),
    restartPolicyRules: Type.Optional(
      Type.Array(V1ContainerRestartRuleSchema, {
        description:
          "Represents a list of rules to be checked to determine if the\ncontainer should be restarted on exit. The rules are evaluated in\norder. Once a rule matches a container exit condition, the remaining\nrules are ignored. If no rule matches the container exit condition,\nthe Container-level restart policy determines the whether the container\nis restarted or not. Constraints on the rules:\n- At most 20 rules are allowed.\n- Rules can have the same action.\n- Identical rules are not forbidden in validations.\nWhen rules are specified, container MUST set RestartPolicy explicitly\neven it if matches the Pod's RestartPolicy.\n+featureGate=ContainerRestartRules\n+optional\n+listType=atomic",
      }),
    ),
    securityContext: Type.Optional(V1SecurityContextSchema),
    startupProbe: Type.Optional(V1ProbeSchema),
    stdin: Type.Optional(
      Type.Boolean({
        description:
          'Whether this container should allocate a buffer for stdin in the container runtime. If this\nis not set, reads from stdin in the container will always result in EOF.\nDefault is false.\n+optional',
      }),
    ),
    stdinOnce: Type.Optional(
      Type.Boolean({
        description:
          'Whether the container runtime should close the stdin channel after it has been opened by\na single attach. When stdin is true the stdin stream will remain open across multiple attach\nsessions. If stdinOnce is set to true, stdin is opened on container start, is empty until the\nfirst client attaches to stdin, and then remains open and accepts data until the client disconnects,\nat which time stdin is closed and remains closed until the container is restarted. If this\nflag is false, a container processes that reads from stdin will never receive an EOF.\nDefault is false\n+optional',
      }),
    ),
    terminationMessagePath: Type.Optional(
      Type.String({
        description:
          "Optional: Path at which the file to which the container's termination message\nwill be written is mounted into the container's filesystem.\nMessage written is intended to be brief final status, such as an assertion failure message.\nWill be truncated by the node if greater than 4096 bytes. The total message length across\nall containers will be limited to 12kb.\nDefaults to /dev/termination-log.\nCannot be updated.\n+optional",
      }),
    ),
    terminationMessagePolicy: Type.Optional(V1TerminationMessagePolicySchema),
    tty: Type.Optional(
      Type.Boolean({
        description:
          "Whether this container should allocate a TTY for itself, also requires 'stdin' to be true.\nDefault is false.\n+optional",
      }),
    ),
    volumeDevices: Type.Optional(
      Type.Array(V1VolumeDeviceSchema, {
        description:
          'volumeDevices is the list of block devices to be used by the container.\n+patchMergeKey=devicePath\n+patchStrategy=merge\n+listType=map\n+listMapKey=devicePath\n+optional',
      }),
    ),
    volumeMounts: Type.Optional(
      Type.Array(V1VolumeMountSchema, {
        description:
          "Pod volumes to mount into the container's filesystem.\nCannot be updated.\n+optional\n+patchMergeKey=mountPath\n+patchStrategy=merge\n+listType=map\n+listMapKey=mountPath",
      }),
    ),
    workingDir: Type.Optional(
      Type.String({
        description:
          "Container's working directory.\nIf not specified, the container runtime's default will be used, which\nmight be configured in the container image.\nCannot be updated.\n+optional",
      }),
    ),
  },
  { ref: 'v1.Container' },
)

export type V1Container = Static<typeof V1ContainerSchema>

export const KubernetesK8sJobSchema = Type.Object(
  {
    BackoffLimit: Type.Optional(Type.Integer()),
    Command: Type.Optional(Type.String()),
    Completions: Type.Optional(Type.Integer()),
    Container: Type.Optional(V1ContainerSchema),
    Duration: Type.Optional(Type.String()),
    FailedReason: Type.Optional(Type.String()),
    FinishTime: Type.Optional(Type.String()),
    Id: Type.Optional(Type.String()),
    IsSystem: Type.Optional(Type.Boolean()),
    Name: Type.Optional(Type.String()),
    Namespace: Type.Optional(Type.String()),
    PodName: Type.Optional(Type.String()),
    StartTime: Type.Optional(Type.String()),
    Status: Type.Optional(Type.String()),
  },
  { ref: 'kubernetes.K8sJob' },
)

export type KubernetesK8sJob = Static<typeof KubernetesK8sJobSchema>

export const KubernetesK8sCronJobSchema = Type.Object(
  {
    Command: Type.Optional(Type.String()),
    Id: Type.Optional(Type.String()),
    IsSystem: Type.Optional(Type.Boolean()),
    Jobs: Type.Optional(Type.Array(KubernetesK8sJobSchema)),
    Name: Type.Optional(Type.String()),
    Namespace: Type.Optional(Type.String()),
    Schedule: Type.Optional(Type.String()),
    Suspend: Type.Optional(Type.Boolean()),
    Timezone: Type.Optional(Type.String()),
  },
  { ref: 'kubernetes.K8sCronJob' },
)

export type KubernetesK8sCronJob = Static<typeof KubernetesK8sCronJobSchema>

export const KubernetesK8sCronJobDeleteRequestsSchema = Type.Record(
  Type.String(),
  Type.Array(Type.String()),
  { ref: 'kubernetes.K8sCronJobDeleteRequests' },
)

export type KubernetesK8sCronJobDeleteRequests = Static<
  typeof KubernetesK8sCronJobDeleteRequestsSchema
>

export const KubernetesK8sDashboardSchema = Type.Object(
  {
    applicationsCount: Type.Optional(Type.Integer()),
    configMapsCount: Type.Optional(Type.Integer()),
    ingressesCount: Type.Optional(Type.Integer()),
    namespacesCount: Type.Optional(Type.Integer()),
    secretsCount: Type.Optional(Type.Integer()),
    servicesCount: Type.Optional(Type.Integer()),
    volumesCount: Type.Optional(Type.Integer()),
  },
  { ref: 'kubernetes.K8sDashboard' },
)

export type KubernetesK8sDashboard = Static<typeof KubernetesK8sDashboardSchema>

export const KubernetesK8sDeploymentPatchRequestSchema = Type.Object(
  {
    annotations: Type.Optional(Type.Record(Type.String(), Type.String())),
    podAnnotations: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  { ref: 'kubernetes.K8sDeploymentPatchRequest' },
)

export type KubernetesK8sDeploymentPatchRequest = Static<
  typeof KubernetesK8sDeploymentPatchRequestSchema
>

export const KubernetesK8sDeploymentRollbackRequestSchema = Type.Object(
  { revision: Type.Optional(Type.Integer()) },
  { ref: 'kubernetes.K8sDeploymentRollbackRequest' },
)

export type KubernetesK8sDeploymentRollbackRequest = Static<
  typeof KubernetesK8sDeploymentRollbackRequestSchema
>

export const KubernetesK8sDeploymentScaleRequestSchema = Type.Object(
  { replicas: Type.Optional(Type.Integer()) },
  { ref: 'kubernetes.K8sDeploymentScaleRequest' },
)

export type KubernetesK8sDeploymentScaleRequest = Static<
  typeof KubernetesK8sDeploymentScaleRequestSchema
>

export const KubernetesK8sPodVolumeSchema = Type.Object(
  { claimName: Type.Optional(Type.String()), name: Type.Optional(Type.String()) },
  { ref: 'kubernetes.K8sPodVolume' },
)

export type KubernetesK8sPodVolume = Static<typeof KubernetesK8sPodVolumeSchema>

export const KubernetesK8sPodTemplateSchema = Type.Object(
  {
    annotations: Type.Optional(Type.Record(Type.String(), Type.String())),
    containers: Type.Optional(Type.Array(KubernetesK8sContainerSchema)),
    labels: Type.Optional(Type.Record(Type.String(), Type.String())),
    volumes: Type.Optional(Type.Array(KubernetesK8sPodVolumeSchema)),
  },
  { ref: 'kubernetes.K8sPodTemplate' },
)

export type KubernetesK8sPodTemplate = Static<typeof KubernetesK8sPodTemplateSchema>

export const KubernetesK8sDeploymentWriteRequestSchema = Type.Object(
  {
    annotations: Type.Optional(Type.Record(Type.String(), Type.String())),
    labels: Type.Optional(Type.Record(Type.String(), Type.String())),
    name: Type.Optional(Type.String()),
    pod: Type.Optional(KubernetesK8sPodTemplateSchema),
    replicas: Type.Optional(Type.Integer()),
    selector: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Selector matches the pods this deployment owns. It is immutable once the\ndeployment exists, so it is only read on create.',
      }),
    ),
  },
  { ref: 'kubernetes.K8sDeploymentWriteRequest' },
)

export type KubernetesK8sDeploymentWriteRequest = Static<
  typeof KubernetesK8sDeploymentWriteRequestSchema
>

export const KubernetesK8sEventInvolvedObjectSchema = Type.Object(
  {
    kind: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    namespace: Type.Optional(Type.String()),
    uid: Type.Optional(Type.String()),
  },
  { ref: 'kubernetes.K8sEventInvolvedObject' },
)

export type KubernetesK8sEventInvolvedObject = Static<typeof KubernetesK8sEventInvolvedObjectSchema>

export const KubernetesK8sEventSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer()),
    eventTime: Type.Optional(Type.String()),
    firstTimestamp: Type.Optional(Type.String()),
    involvedObject: Type.Optional(KubernetesK8sEventInvolvedObjectSchema),
    kind: Type.Optional(Type.String()),
    lastTimestamp: Type.Optional(Type.String()),
    message: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    namespace: Type.Optional(Type.String()),
    reason: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    uid: Type.Optional(Type.String()),
  },
  { ref: 'kubernetes.K8sEvent' },
)

export type KubernetesK8sEvent = Static<typeof KubernetesK8sEventSchema>

export const KubernetesK8sIngressClassSchema = Type.Object(
  {
    Annotations: Type.Optional(Type.Record(Type.String(), Type.String())),
    Controller: Type.Optional(Type.String()),
    IsDefault: Type.Optional(Type.Boolean()),
    Name: Type.Optional(Type.String()),
  },
  { ref: 'kubernetes.K8sIngressClass' },
)

export type KubernetesK8sIngressClass = Static<typeof KubernetesK8sIngressClassSchema>

export const KubernetesK8sIngressControllerSchema = Type.Object(
  {
    Availability: Type.Optional(Type.Boolean()),
    ClassName: Type.Optional(Type.String()),
    Name: Type.Optional(Type.String()),
    New: Type.Optional(Type.Boolean()),
    Type: Type.Optional(Type.String()),
    Used: Type.Optional(Type.Boolean()),
  },
  { ref: 'kubernetes.K8sIngressController' },
)

export type KubernetesK8sIngressController = Static<typeof KubernetesK8sIngressControllerSchema>

export const KubernetesK8sIngressDeleteRequestsSchema = Type.Record(
  Type.String(),
  Type.Array(Type.String()),
  { ref: 'kubernetes.K8sIngressDeleteRequests' },
)

export type KubernetesK8sIngressDeleteRequests = Static<
  typeof KubernetesK8sIngressDeleteRequestsSchema
>

export const KubernetesK8sIngressPathSchema = Type.Object(
  {
    HasService: Type.Optional(Type.Boolean()),
    Host: Type.Optional(Type.String()),
    IngressName: Type.Optional(Type.String()),
    Path: Type.Optional(Type.String()),
    PathType: Type.Optional(Type.String()),
    Port: Type.Optional(Type.Integer()),
    PortName: Type.Optional(Type.String()),
    ServiceName: Type.Optional(Type.String()),
  },
  { ref: 'kubernetes.K8sIngressPath' },
)

export type KubernetesK8sIngressPath = Static<typeof KubernetesK8sIngressPathSchema>

export const KubernetesK8sIngressTLSSchema = Type.Object(
  { Hosts: Type.Optional(Type.Array(Type.String())), SecretName: Type.Optional(Type.String()) },
  { ref: 'kubernetes.K8sIngressTLS' },
)

export type KubernetesK8sIngressTLS = Static<typeof KubernetesK8sIngressTLSSchema>

export const KubernetesK8sIngressInfoSchema = Type.Object(
  {
    Annotations: Type.Optional(Type.Record(Type.String(), Type.String())),
    ClassName: Type.Optional(Type.String()),
    CreationDate: Type.Optional(Type.String()),
    Hosts: Type.Optional(Type.Array(Type.String())),
    Labels: Type.Optional(Type.Record(Type.String(), Type.String())),
    Name: Type.Optional(Type.String()),
    Namespace: Type.Optional(Type.String()),
    Paths: Type.Optional(Type.Array(KubernetesK8sIngressPathSchema)),
    TLS: Type.Optional(Type.Array(KubernetesK8sIngressTLSSchema)),
    Type: Type.Optional(Type.String()),
    UID: Type.Optional(Type.String()),
  },
  { ref: 'kubernetes.K8sIngressInfo' },
)

export type KubernetesK8sIngressInfo = Static<typeof KubernetesK8sIngressInfoSchema>

export const KubernetesK8sJobDeleteRequestsSchema = Type.Record(
  Type.String(),
  Type.Array(Type.String()),
  { ref: 'kubernetes.K8sJobDeleteRequests' },
)

export type KubernetesK8sJobDeleteRequests = Static<typeof KubernetesK8sJobDeleteRequestsSchema>

export const KubernetesK8sResourceQuotaSchema = Type.Object(
  {
    cpu: Type.Optional(Type.String()),
    enabled: Type.Optional(Type.Boolean()),
    memory: Type.Optional(Type.String()),
  },
  { ref: 'kubernetes.K8sResourceQuota' },
)

export type KubernetesK8sResourceQuota = Static<typeof KubernetesK8sResourceQuotaSchema>

export const KubernetesK8sNamespaceDetailsSchema = Type.Object(
  {
    Annotations: Type.Optional(Type.Record(Type.String(), Type.String())),
    Name: Type.Optional(Type.String()),
    Owner: Type.Optional(Type.String()),
    ResourceQuota: Type.Optional(KubernetesK8sResourceQuotaSchema),
  },
  { ref: 'kubernetes.K8sNamespaceDetails' },
)

export type KubernetesK8sNamespaceDetails = Static<typeof KubernetesK8sNamespaceDetailsSchema>

export const KubernetesK8sPVCResizeRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    namespace: Type.Optional(Type.String()),
    newSize: Type.Optional(Type.String()),
  },
  { ref: 'kubernetes.K8sPVCResizeRequest' },
)

export type KubernetesK8sPVCResizeRequest = Static<typeof KubernetesK8sPVCResizeRequestSchema>

export const V1PersistentVolumeReclaimPolicySchema = Type.Union(
  [Type.Literal('Recycle'), Type.Literal('Delete'), Type.Literal('Retain')],
  { ref: 'v1.PersistentVolumeReclaimPolicy' },
)

export type V1PersistentVolumeReclaimPolicy = Static<typeof V1PersistentVolumeReclaimPolicySchema>

export const KubernetesK8sPVReclaimPolicyRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    reclaimPolicy: Type.Optional(V1PersistentVolumeReclaimPolicySchema),
  },
  { ref: 'kubernetes.K8sPVReclaimPolicyRequest' },
)

export type KubernetesK8sPVReclaimPolicyRequest = Static<
  typeof KubernetesK8sPVReclaimPolicyRequestSchema
>

export const V1SecretReferenceSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'name is unique within a namespace to reference a secret resource.\n+optional',
      }),
    ),
    namespace: Type.Optional(
      Type.String({
        description:
          'namespace defines the space within which the secret name must be unique.\n+optional',
      }),
    ),
  },
  { ref: 'v1.SecretReference' },
)

export type V1SecretReference = Static<typeof V1SecretReferenceSchema>

export const V1CSIPersistentVolumeSourceSchema = Type.Object(
  {
    controllerExpandSecretRef: Type.Optional(V1SecretReferenceSchema),
    controllerPublishSecretRef: Type.Optional(V1SecretReferenceSchema),
    driver: Type.Optional(
      Type.String({
        description: 'driver is the name of the driver to use for this volume.\nRequired.',
      }),
    ),
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType to mount. Must be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs".\n+optional',
      }),
    ),
    nodeExpandSecretRef: Type.Optional(V1SecretReferenceSchema),
    nodePublishSecretRef: Type.Optional(V1SecretReferenceSchema),
    nodeStageSecretRef: Type.Optional(V1SecretReferenceSchema),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly value to pass to ControllerPublishVolumeRequest.\nDefaults to false (read/write).\n+optional',
      }),
    ),
    volumeAttributes: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'volumeAttributes of the volume to publish.\n+optional',
      }),
    ),
    volumeHandle: Type.Optional(
      Type.String({
        description:
          'volumeHandle is the unique volume name returned by the CSI volume\nplugin’s CreateVolume to refer to the volume on all subsequent calls.\nRequired.',
      }),
    ),
  },
  { ref: 'v1.CSIPersistentVolumeSource' },
)

export type V1CSIPersistentVolumeSource = Static<typeof V1CSIPersistentVolumeSourceSchema>

export const V1PersistentVolumeAccessModeSchema = Type.Union(
  [
    Type.Literal('ReadWriteOnce'),
    Type.Literal('ReadOnlyMany'),
    Type.Literal('ReadWriteMany'),
    Type.Literal('ReadWriteOncePod'),
  ],
  { ref: 'v1.PersistentVolumeAccessMode' },
)

export type V1PersistentVolumeAccessMode = Static<typeof V1PersistentVolumeAccessModeSchema>

export const V1PersistentVolumePhaseSchema = Type.Union(
  [
    Type.Literal('Pending'),
    Type.Literal('Available'),
    Type.Literal('Bound'),
    Type.Literal('Released'),
    Type.Literal('Failed'),
  ],
  { ref: 'v1.PersistentVolumePhase' },
)

export type V1PersistentVolumePhase = Static<typeof V1PersistentVolumePhaseSchema>

export const V1PersistentVolumeModeSchema = Type.Union(
  [Type.Literal('Block'), Type.Literal('Filesystem')],
  { ref: 'v1.PersistentVolumeMode' },
)

export type V1PersistentVolumeMode = Static<typeof V1PersistentVolumeModeSchema>

export const KubernetesK8sPersistentVolumeSchema = Type.Object(
  {
    accessModes: Type.Optional(Type.Array(Type.String())),
    annotations: Type.Optional(Type.Record(Type.String(), Type.String())),
    capacity: Type.Optional(V1ResourceListSchema),
    claimRef: Type.Optional(K8sIoApiCoreV1ObjectReferenceSchema),
    creationDate: Type.Optional(Type.String()),
    csi: Type.Optional(V1CSIPersistentVolumeSourceSchema),
    humanReadableAccessModes: Type.Optional(Type.Array(V1PersistentVolumeAccessModeSchema)),
    labels: Type.Optional(Type.Record(Type.String(), Type.String())),
    name: Type.Optional(Type.String()),
    persistentVolumeReclaimPolicy: Type.Optional(V1PersistentVolumeReclaimPolicySchema),
    status: Type.Optional(V1PersistentVolumePhaseSchema),
    storageClassName: Type.Optional(Type.String()),
    volumeMode: Type.Optional(V1PersistentVolumeModeSchema),
  },
  { ref: 'kubernetes.K8sPersistentVolume' },
)

export type KubernetesK8sPersistentVolume = Static<typeof KubernetesK8sPersistentVolumeSchema>

export const V1PersistentVolumeClaimPhaseSchema = Type.Union(
  [Type.Literal('Pending'), Type.Literal('Bound'), Type.Literal('Lost')],
  { ref: 'v1.PersistentVolumeClaimPhase' },
)

export type V1PersistentVolumeClaimPhase = Static<typeof V1PersistentVolumeClaimPhaseSchema>

export const KubernetesK8sPersistentVolumeClaimSchema = Type.Object(
  {
    accessModes: Type.Optional(Type.Array(Type.String())),
    allowVolumeExpansion: Type.Optional(Type.Boolean()),
    creationDate: Type.Optional(Type.String()),
    humanReadableAccessModes: Type.Optional(Type.Array(V1PersistentVolumeAccessModeSchema)),
    id: Type.Optional(Type.String()),
    labels: Type.Optional(Type.Record(Type.String(), Type.String())),
    name: Type.Optional(Type.String()),
    namespace: Type.Optional(Type.String()),
    owningApplications: Type.Optional(Type.Array(KubernetesK8sApplicationSchema)),
    phase: Type.Optional(V1PersistentVolumeClaimPhaseSchema),
    resourcesRequests: Type.Optional(V1ResourceListSchema),
    storage: Type.Optional(Type.Integer()),
    storageClass: Type.Optional(Type.String()),
    storageRequest: Type.Optional(Type.String()),
    volumeMode: Type.Optional(V1PersistentVolumeModeSchema),
    volumeName: Type.Optional(Type.String()),
  },
  { ref: 'kubernetes.K8sPersistentVolumeClaim' },
)

export type KubernetesK8sPersistentVolumeClaim = Static<
  typeof KubernetesK8sPersistentVolumeClaimSchema
>

export const KubernetesK8sPersistentVolumeClaimCreateRequestSchema = Type.Object(
  {
    accessModes: Type.Optional(Type.Array(V1PersistentVolumeAccessModeSchema)),
    annotations: Type.Optional(Type.Record(Type.String(), Type.String())),
    labels: Type.Optional(Type.Record(Type.String(), Type.String())),
    name: Type.Optional(Type.String()),
    storage: Type.Optional(Type.String()),
    storageClass: Type.Optional(Type.String()),
    volumeMode: Type.Optional(V1PersistentVolumeModeSchema),
  },
  { ref: 'kubernetes.K8sPersistentVolumeClaimCreateRequest' },
)

export type KubernetesK8sPersistentVolumeClaimCreateRequest = Static<
  typeof KubernetesK8sPersistentVolumeClaimCreateRequestSchema
>

export const KubernetesK8sRoleSchema = Type.Object(
  {
    creationDate: Type.Optional(Type.String()),
    isSystem: Type.Optional(
      Type.Boolean({
        description:
          'isSystem is true if prefixed with "system:" or exists in the kube-system namespace\nor is one of the portainer roles',
      }),
    ),
    name: Type.Optional(Type.String()),
    namespace: Type.Optional(Type.String()),
    uid: Type.Optional(Type.String()),
  },
  { ref: 'kubernetes.K8sRole' },
)

export type KubernetesK8sRole = Static<typeof KubernetesK8sRoleSchema>

export const KubernetesK8sRoleBindingSchema = Type.Object(
  {
    creationDate: Type.Optional(Type.String()),
    isSystem: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.String()),
    namespace: Type.Optional(Type.String()),
    roleRef: Type.Optional(V1RoleRefSchema),
    subjects: Type.Optional(Type.Array(K8sIoApiRbacV1SubjectSchema)),
    uid: Type.Optional(Type.String()),
  },
  { ref: 'kubernetes.K8sRoleBinding' },
)

export type KubernetesK8sRoleBinding = Static<typeof KubernetesK8sRoleBindingSchema>

export const KubernetesK8sRoleBindingDeleteRequestsSchema = Type.Record(
  Type.String(),
  Type.Array(Type.String()),
  { ref: 'kubernetes.K8sRoleBindingDeleteRequests' },
)

export type KubernetesK8sRoleBindingDeleteRequests = Static<
  typeof KubernetesK8sRoleBindingDeleteRequestsSchema
>

export const KubernetesK8sRoleDeleteRequestsSchema = Type.Record(
  Type.String(),
  Type.Array(Type.String()),
  { ref: 'kubernetes.K8sRoleDeleteRequests' },
)

export type KubernetesK8sRoleDeleteRequests = Static<typeof KubernetesK8sRoleDeleteRequestsSchema>

export const KubernetesK8sSecretSchema = Type.Object(
  {
    Annotations: Type.Optional(Type.Record(Type.String(), Type.String())),
    ConfigurationOwner: Type.Optional(Type.String()),
    ConfigurationOwnerId: Type.Optional(Type.String()),
    ConfigurationOwners: Type.Optional(Type.Array(KubernetesK8sConfigurationOwnerResourceSchema)),
    CreationDate: Type.Optional(Type.String()),
    Data: Type.Optional(Type.Record(Type.String(), Type.String())),
    IsUsed: Type.Optional(Type.Boolean()),
    Labels: Type.Optional(Type.Record(Type.String(), Type.String())),
    Name: Type.Optional(Type.String()),
    Namespace: Type.Optional(Type.String()),
    SecretType: Type.Optional(Type.String()),
    UID: Type.Optional(Type.String()),
  },
  { ref: 'kubernetes.K8sSecret' },
)

export type KubernetesK8sSecret = Static<typeof KubernetesK8sSecretSchema>

export const KubernetesK8sSecretWriteRequestSchema = Type.Object(
  {
    Annotations: Type.Optional(Type.Record(Type.String(), Type.String())),
    Data: Type.Optional(Type.Record(Type.String(), Type.String())),
    Labels: Type.Optional(Type.Record(Type.String(), Type.String())),
    Name: Type.Optional(Type.String()),
    SecretType: Type.Optional(Type.String()),
  },
  { ref: 'kubernetes.K8sSecretWriteRequest' },
)

export type KubernetesK8sSecretWriteRequest = Static<typeof KubernetesK8sSecretWriteRequestSchema>

export const KubernetesK8sServiceAccountSchema = Type.Object(
  {
    annotations: Type.Optional(Type.Record(Type.String(), Type.String())),
    automountServiceAccountToken: Type.Optional(Type.Boolean()),
    creationDate: Type.Optional(Type.String()),
    imagePullSecrets: Type.Optional(Type.Array(K8sIoApiCoreV1LocalObjectReferenceSchema)),
    isSystem: Type.Optional(Type.Boolean()),
    labels: Type.Optional(Type.Record(Type.String(), Type.String())),
    name: Type.Optional(Type.String()),
    namespace: Type.Optional(Type.String()),
    uid: Type.Optional(Type.String()),
  },
  { ref: 'kubernetes.K8sServiceAccount' },
)

export type KubernetesK8sServiceAccount = Static<typeof KubernetesK8sServiceAccountSchema>

export const KubernetesK8sServiceAccountDeleteRequestsSchema = Type.Record(
  Type.String(),
  Type.Array(Type.String()),
  { ref: 'kubernetes.K8sServiceAccountDeleteRequests' },
)

export type KubernetesK8sServiceAccountDeleteRequests = Static<
  typeof KubernetesK8sServiceAccountDeleteRequestsSchema
>

export const KubernetesK8sServiceAccountImagePullSecretsUpdatePayloadSchema = Type.Object(
  { secretNames: Type.Optional(Type.Array(Type.String())) },
  { ref: 'kubernetes.K8sServiceAccountImagePullSecretsUpdatePayload' },
)

export type KubernetesK8sServiceAccountImagePullSecretsUpdatePayload = Static<
  typeof KubernetesK8sServiceAccountImagePullSecretsUpdatePayloadSchema
>

export const KubernetesK8sServiceDeleteRequestsSchema = Type.Record(
  Type.String(),
  Type.Array(Type.String()),
  { ref: 'kubernetes.K8sServiceDeleteRequests' },
)

export type KubernetesK8sServiceDeleteRequests = Static<
  typeof KubernetesK8sServiceDeleteRequestsSchema
>

export const KubernetesK8sServiceIngressSchema = Type.Object(
  { Hostname: Type.Optional(Type.String()), IP: Type.Optional(Type.String()) },
  { ref: 'kubernetes.K8sServiceIngress' },
)

export type KubernetesK8sServiceIngress = Static<typeof KubernetesK8sServiceIngressSchema>

export const KubernetesK8sServicePortSchema = Type.Object(
  {
    Name: Type.Optional(Type.String()),
    NodePort: Type.Optional(Type.Integer()),
    Port: Type.Optional(Type.Integer()),
    Protocol: Type.Optional(Type.String()),
    TargetPort: Type.Optional(Type.String()),
  },
  { ref: 'kubernetes.K8sServicePort' },
)

export type KubernetesK8sServicePort = Static<typeof KubernetesK8sServicePortSchema>

export const KubernetesK8sServiceInfoSchema = Type.Object(
  {
    AllocateLoadBalancerNodePorts: Type.Optional(Type.Boolean()),
    Annotations: Type.Optional(Type.Record(Type.String(), Type.String())),
    Applications: Type.Optional(
      Type.Array(KubernetesK8sApplicationSchema, { description: 'serviceList screen' }),
    ),
    ClusterIPs: Type.Optional(Type.Array(Type.String())),
    CreationDate: Type.Optional(Type.String()),
    ExternalIPs: Type.Optional(Type.Array(Type.String())),
    ExternalName: Type.Optional(Type.String()),
    IngressStatus: Type.Optional(Type.Array(KubernetesK8sServiceIngressSchema)),
    Labels: Type.Optional(Type.Record(Type.String(), Type.String())),
    Name: Type.Optional(Type.String()),
    Namespace: Type.Optional(Type.String()),
    Ports: Type.Optional(Type.Array(KubernetesK8sServicePortSchema)),
    Selector: Type.Optional(Type.Record(Type.String(), Type.String())),
    Type: Type.Optional(Type.String()),
    UID: Type.Optional(Type.String()),
  },
  { ref: 'kubernetes.K8sServiceInfo' },
)

export type KubernetesK8sServiceInfo = Static<typeof KubernetesK8sServiceInfoSchema>

export const KubernetesK8sStorageClassSchema = Type.Object(
  {
    allowVolumeExpansion: Type.Optional(Type.Boolean()),
    annotations: Type.Optional(Type.Record(Type.String(), Type.String())),
    creationDate: Type.Optional(Type.String()),
    isDefault: Type.Optional(Type.Boolean()),
    labels: Type.Optional(Type.Record(Type.String(), Type.String())),
    mountOptions: Type.Optional(Type.Array(Type.String())),
    name: Type.Optional(Type.String()),
    parameters: Type.Optional(Type.Record(Type.String(), Type.String())),
    provisioner: Type.Optional(Type.String()),
    reclaimPolicy: Type.Optional(V1PersistentVolumeReclaimPolicySchema),
  },
  { ref: 'kubernetes.K8sStorageClass' },
)

export type KubernetesK8sStorageClass = Static<typeof KubernetesK8sStorageClassSchema>

export const KubernetesK8sVolumeDeleteRequestSchema = Type.Object(
  { name: Type.Optional(Type.String()), namespace: Type.Optional(Type.String()) },
  { ref: 'kubernetes.K8sVolumeDeleteRequest' },
)

export type KubernetesK8sVolumeDeleteRequest = Static<typeof KubernetesK8sVolumeDeleteRequestSchema>

export const KubernetesK8sVolumeInfoSchema = Type.Object(
  {
    persistentVolume: Type.Optional(KubernetesK8sPersistentVolumeSchema),
    persistentVolumeClaim: Type.Optional(KubernetesK8sPersistentVolumeClaimSchema),
    storageClass: Type.Optional(KubernetesK8sStorageClassSchema),
  },
  { ref: 'kubernetes.K8sVolumeInfo' },
)

export type KubernetesK8sVolumeInfo = Static<typeof KubernetesK8sVolumeInfoSchema>

export const V1FieldsV1Schema = Type.Object({}, { ref: 'v1.FieldsV1' })

export type V1FieldsV1 = Static<typeof V1FieldsV1Schema>

export const V1ManagedFieldsOperationTypeSchema = Type.Union(
  [Type.Literal('Apply'), Type.Literal('Update')],
  { ref: 'v1.ManagedFieldsOperationType' },
)

export type V1ManagedFieldsOperationType = Static<typeof V1ManagedFieldsOperationTypeSchema>

export const V1ManagedFieldsEntrySchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the version of this resource that this field set\napplies to. The format is "group/version" just like the top-level\nAPIVersion field. It is necessary to track the version of a field\nset because it cannot be automatically converted.',
      }),
    ),
    fieldsType: Type.Optional(
      Type.String({
        description:
          'FieldsType is the discriminator for the different fields format and version.\nThere is currently only one possible value: "FieldsV1"',
      }),
    ),
    fieldsV1: Type.Optional(V1FieldsV1Schema),
    manager: Type.Optional(
      Type.String({
        description: 'Manager is an identifier of the workflow managing these fields.',
      }),
    ),
    operation: Type.Optional(V1ManagedFieldsOperationTypeSchema),
    subresource: Type.Optional(
      Type.String({
        description:
          'Subresource is the name of the subresource used to update that object, or\nempty string if the object was updated through the main resource. The\nvalue of this field is used to distinguish between managers, even if they\nshare the same name. For example, a status update will be distinct from a\nregular update using the same manager name.\nNote that the APIVersion field is not related to the Subresource field and\nit always corresponds to the version of the main resource.',
      }),
    ),
    time: Type.Optional(
      Type.String({
        description:
          'Time is the timestamp of when the ManagedFields entry was added. The\ntimestamp will also be updated if a field is added, the manager\nchanges any of the owned fields value or removes a field. The\ntimestamp does not update when a field is removed from the entry\nbecause another manager took it over.\n+optional',
      }),
    ),
  },
  { ref: 'v1.ManagedFieldsEntry' },
)

export type V1ManagedFieldsEntry = Static<typeof V1ManagedFieldsEntrySchema>

export const V1OwnerReferenceSchema = Type.Object(
  {
    apiVersion: Type.Optional(Type.String({ description: 'API version of the referent.' })),
    blockOwnerDeletion: Type.Optional(
      Type.Boolean({
        description:
          'If true, AND if the owner has the "foregroundDeletion" finalizer, then\nthe owner cannot be deleted from the key-value store until this\nreference is removed.\nSee https://kubernetes.io/docs/concepts/architecture/garbage-collection/#foreground-deletion\nfor how the garbage collector interacts with this field and enforces the foreground deletion.\nDefaults to false.\nTo set this field, a user needs "delete" permission of the owner,\notherwise 422 (Unprocessable Entity) will be returned.\n+optional',
      }),
    ),
    controller: Type.Optional(
      Type.Boolean({
        description: 'If true, this reference points to the managing controller.\n+optional',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind of the referent.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the referent.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#names',
      }),
    ),
    uid: Type.Optional(
      Type.String({
        description:
          'UID of the referent.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids',
      }),
    ),
  },
  { ref: 'v1.OwnerReference' },
)

export type V1OwnerReference = Static<typeof V1OwnerReferenceSchema>

export const V1ObjectMetaSchema = Type.Object(
  {
    annotations: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Annotations is an unstructured key value map stored with a resource that may be\nset by external tools to store and retrieve arbitrary metadata. They are not\nqueryable and should be preserved when modifying objects.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/annotations\n+optional',
      }),
    ),
    creationTimestamp: Type.Optional(
      Type.String({
        description:
          'CreationTimestamp is a timestamp representing the server time when this object was\ncreated. It is not guaranteed to be set in happens-before order across separate operations.\nClients may not set this value. It is represented in RFC3339 form and is in UTC.\n\nPopulated by the system.\nRead-only.\nNull for lists.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional',
      }),
    ),
    deletionGracePeriodSeconds: Type.Optional(
      Type.Integer({
        description:
          'Number of seconds allowed for this object to gracefully terminate before\nit will be removed from the system. Only set when deletionTimestamp is also set.\nMay only be shortened.\nRead-only.\n+optional',
      }),
    ),
    deletionTimestamp: Type.Optional(
      Type.String({
        description:
          'DeletionTimestamp is RFC 3339 date and time at which this resource will be deleted. This\nfield is set by the server when a graceful deletion is requested by the user, and is not\ndirectly settable by a client. The resource is expected to be deleted (no longer visible\nfrom resource lists, and not reachable by name) after the time in this field, once the\nfinalizers list is empty. As long as the finalizers list contains items, deletion is blocked.\nOnce the deletionTimestamp is set, this value may not be unset or be set further into the\nfuture, although it may be shortened or the resource may be deleted prior to this time.\nFor example, a user may request that a pod is deleted in 30 seconds. The Kubelet will react\nby sending a graceful termination signal to the containers in the pod. After that 30 seconds,\nthe Kubelet will send a hard termination signal (SIGKILL) to the container and after cleanup,\nremove the pod from the API. In the presence of network partitions, this object may still\nexist after this timestamp, until an administrator or automated process can determine the\nresource is fully terminated.\nIf not set, graceful deletion of the object has not been requested.\n\nPopulated by the system when a graceful deletion is requested.\nRead-only.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional',
      }),
    ),
    finalizers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Must be empty before the object is deleted from the registry. Each entry\nis an identifier for the responsible component that will remove the entry\nfrom the list. If the deletionTimestamp of the object is non-nil, entries\nin this list can only be removed.\nFinalizers may be processed and removed in any order.  Order is NOT enforced\nbecause it introduces significant risk of stuck finalizers.\nfinalizers is a shared field, any actor with permission can reorder it.\nIf the finalizer list is processed in order, then this can lead to a situation\nin which the component responsible for the first finalizer in the list is\nwaiting for a signal (field value, external system, or other) produced by a\ncomponent responsible for a finalizer later in the list, resulting in a deadlock.\nWithout enforced ordering finalizers are free to order amongst themselves and\nare not vulnerable to ordering changes in the list.\n+optional\n+patchStrategy=merge\n+listType=set',
      }),
    ),
    generateName: Type.Optional(
      Type.String({
        description:
          'GenerateName is an optional prefix, used by the server, to generate a unique\nname ONLY IF the Name field has not been provided.\nIf this field is used, the name returned to the client will be different\nthan the name passed. This value will also be combined with a unique suffix.\nThe provided value has the same validation rules as the Name field,\nand may be truncated by the length of the suffix required to make the value\nunique on the server.\n\nIf this field is specified and the generated name exists, the server will return a 409.\n\nApplied only if Name is not specified.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#idempotency\n+optional',
      }),
    ),
    generation: Type.Optional(
      Type.Integer({
        description:
          'A sequence number representing a specific generation of the desired state.\nPopulated by the system. Read-only.\n+optional',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Map of string keys and values that can be used to organize and categorize\n(scope and select) objects. May match selectors of replication controllers\nand services.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels\n+optional',
      }),
    ),
    managedFields: Type.Optional(
      Type.Array(V1ManagedFieldsEntrySchema, {
        description:
          "ManagedFields maps workflow-id and version to the set of fields\nthat are managed by that workflow. This is mostly for internal\nhousekeeping, and users typically shouldn't need to set or\nunderstand this field. A workflow can be the user's name, a\ncontroller's name, or the name of a specific apply path like\n\"ci-cd\". The set of fields is always in the version that the\nworkflow used when modifying the object.\n\n+optional\n+listType=atomic",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name must be unique within a namespace. Is required when creating resources, although\nsome resources may allow a client to request the generation of an appropriate name\nautomatically. Name is primarily intended for creation idempotence and configuration\ndefinition.\nCannot be updated.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#names\n+optional',
      }),
    ),
    namespace: Type.Optional(
      Type.String({
        description:
          'Namespace defines the space within which each name must be unique. An empty namespace is\nequivalent to the "default" namespace, but "default" is the canonical representation.\nNot all objects are required to be scoped to a namespace - the value of this field for\nthose objects will be empty.\n\nMust be a DNS_LABEL.\nCannot be updated.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces\n+optional',
      }),
    ),
    ownerReferences: Type.Optional(
      Type.Array(V1OwnerReferenceSchema, {
        description:
          'List of objects depended by this object. If ALL objects in the list have\nbeen deleted, this object will be garbage collected. If this object is managed by a controller,\nthen an entry in this list will point to this controller, with the controller field set to true.\nThere cannot be more than one managing controller.\n+optional\n+patchMergeKey=uid\n+patchStrategy=merge\n+listType=map\n+listMapKey=uid',
      }),
    ),
    resourceVersion: Type.Optional(
      Type.String({
        description:
          'An opaque value that represents the internal version of this object that can\nbe used by clients to determine when objects have changed. May be used for optimistic\nconcurrency, change detection, and the watch operation on a resource or set of resources.\nClients must treat these values as opaque and passed unmodified back to the server.\nThey may only be valid for a particular resource or set of resources.\n\nPopulated by the system.\nRead-only.\nValue must be treated as opaque by clients and .\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency\n+optional',
      }),
    ),
    selfLink: Type.Optional(
      Type.String({
        description:
          'Deprecated: selfLink is a legacy read-only field that is no longer populated by the system.\n+optional',
      }),
    ),
    uid: Type.Optional(
      Type.String({
        description:
          'UID is the unique in time and space value for this object. It is typically generated by\nthe server on successful creation of a resource and is not allowed to change on PUT\noperations.\n\nPopulated by the system.\nRead-only.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids\n+optional',
      }),
    ),
  },
  { ref: 'v1.ObjectMeta' },
)

export type V1ObjectMeta = Static<typeof V1ObjectMetaSchema>

export const V1FinalizerNameSchema = Type.Literal('kubernetes', { ref: 'v1.FinalizerName' })

export type V1FinalizerName = Static<typeof V1FinalizerNameSchema>

export const V1NamespaceSpecSchema = Type.Object(
  {
    finalizers: Type.Optional(
      Type.Array(V1FinalizerNameSchema, {
        description:
          'Finalizers is an opaque list of values that must be empty to permanently remove object from storage.\nMore info: https://kubernetes.io/docs/tasks/administer-cluster/namespaces/\n+optional\n+listType=atomic',
      }),
    ),
  },
  { ref: 'v1.NamespaceSpec' },
)

export type V1NamespaceSpec = Static<typeof V1NamespaceSpecSchema>

export const V1NamespaceConditionTypeSchema = Type.Union(
  [
    Type.Literal('NamespaceDeletionDiscoveryFailure'),
    Type.Literal('NamespaceDeletionContentFailure'),
    Type.Literal('NamespaceDeletionGroupVersionParsingFailure'),
    Type.Literal('NamespaceContentRemaining'),
    Type.Literal('NamespaceFinalizersRemaining'),
  ],
  { ref: 'v1.NamespaceConditionType' },
)

export type V1NamespaceConditionType = Static<typeof V1NamespaceConditionTypeSchema>

export const V1NamespaceConditionSchema = Type.Object(
  {
    lastTransitionTime: Type.Optional(
      Type.String({
        description: 'Last time the condition transitioned from one status to another.\n+optional',
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'Human-readable message indicating details about last transition.\n+optional',
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          "Unique, one-word, CamelCase reason for the condition's last transition.\n+optional",
      }),
    ),
    status: Type.Optional(K8sIoApiCoreV1ConditionStatusSchema),
    type: Type.Optional(V1NamespaceConditionTypeSchema),
  },
  { ref: 'v1.NamespaceCondition' },
)

export type V1NamespaceCondition = Static<typeof V1NamespaceConditionSchema>

export const V1NamespacePhaseSchema = Type.Union(
  [Type.Literal('Active'), Type.Literal('Terminating')],
  { ref: 'v1.NamespacePhase' },
)

export type V1NamespacePhase = Static<typeof V1NamespacePhaseSchema>

export const V1NamespaceStatusSchema = Type.Object(
  {
    conditions: Type.Optional(
      Type.Array(V1NamespaceConditionSchema, {
        description:
          "Represents the latest available observations of a namespace's current state.\n+optional\n+patchMergeKey=type\n+patchStrategy=merge\n+listType=map\n+listMapKey=type",
      }),
    ),
    phase: Type.Optional(V1NamespacePhaseSchema),
  },
  { ref: 'v1.NamespaceStatus' },
)

export type V1NamespaceStatus = Static<typeof V1NamespaceStatusSchema>

export const KubernetesKubernetesCreateNamespaceResponseSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
      }),
    ),
    metadata: Type.Optional(V1ObjectMetaSchema),
    spec: Type.Optional(V1NamespaceSpecSchema),
    status: Type.Optional(V1NamespaceStatusSchema),
  },
  { ref: 'kubernetes.KubernetesCreateNamespaceResponse' },
)

export type KubernetesKubernetesCreateNamespaceResponse = Static<
  typeof KubernetesKubernetesCreateNamespaceResponseSchema
>

export const V1LabelSelectorOperatorSchema = Type.Union(
  [Type.Literal('In'), Type.Literal('NotIn'), Type.Literal('Exists'), Type.Literal('DoesNotExist')],
  { ref: 'v1.LabelSelectorOperator' },
)

export type V1LabelSelectorOperator = Static<typeof V1LabelSelectorOperatorSchema>

export const V1LabelSelectorRequirementSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({ description: 'key is the label key that the selector applies to.' }),
    ),
    operator: Type.Optional(V1LabelSelectorOperatorSchema),
    values: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'values is an array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. This array is replaced during a strategic\nmerge patch.\n+optional\n+listType=atomic',
      }),
    ),
  },
  { ref: 'v1.LabelSelectorRequirement' },
)

export type V1LabelSelectorRequirement = Static<typeof V1LabelSelectorRequirementSchema>

export const V1LabelSelectorSchema = Type.Object(
  {
    matchExpressions: Type.Optional(
      Type.Array(V1LabelSelectorRequirementSchema, {
        description:
          'matchExpressions is a list of label selector requirements. The requirements are ANDed.\n+optional\n+listType=atomic',
      }),
    ),
    matchLabels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels\nmap is equivalent to an element of matchExpressions, whose key field is "key", the\noperator is "In", and the values array contains only "value". The requirements are ANDed.\n+optional',
      }),
    ),
  },
  { ref: 'v1.LabelSelector' },
)

export type V1LabelSelector = Static<typeof V1LabelSelectorSchema>

export const V1RollingUpdateDeploymentSchema = Type.Object(
  {
    maxSurge: Type.Optional(IntstrIntOrStringSchema),
    maxUnavailable: Type.Optional(IntstrIntOrStringSchema),
  },
  { ref: 'v1.RollingUpdateDeployment' },
)

export type V1RollingUpdateDeployment = Static<typeof V1RollingUpdateDeploymentSchema>

export const V1DeploymentStrategyTypeSchema = Type.Union(
  [Type.Literal('Recreate'), Type.Literal('RollingUpdate')],
  { ref: 'v1.DeploymentStrategyType' },
)

export type V1DeploymentStrategyType = Static<typeof V1DeploymentStrategyTypeSchema>

export const V1DeploymentStrategySchema = Type.Object(
  {
    rollingUpdate: Type.Optional(V1RollingUpdateDeploymentSchema),
    type: Type.Optional(V1DeploymentStrategyTypeSchema),
  },
  { ref: 'v1.DeploymentStrategy' },
)

export type V1DeploymentStrategy = Static<typeof V1DeploymentStrategySchema>

export const V1NodeSelectorOperatorSchema = Type.Union(
  [
    Type.Literal('In'),
    Type.Literal('NotIn'),
    Type.Literal('Exists'),
    Type.Literal('DoesNotExist'),
    Type.Literal('Gt'),
    Type.Literal('Lt'),
  ],
  { ref: 'v1.NodeSelectorOperator' },
)

export type V1NodeSelectorOperator = Static<typeof V1NodeSelectorOperatorSchema>

export const V1NodeSelectorRequirementSchema = Type.Object(
  {
    key: Type.Optional(Type.String({ description: 'The label key that the selector applies to.' })),
    operator: Type.Optional(V1NodeSelectorOperatorSchema),
    values: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'An array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. If the operator is Gt or Lt, the values\narray must have a single element, which will be interpreted as an integer.\nThis array is replaced during a strategic merge patch.\n+optional\n+listType=atomic',
      }),
    ),
  },
  { ref: 'v1.NodeSelectorRequirement' },
)

export type V1NodeSelectorRequirement = Static<typeof V1NodeSelectorRequirementSchema>

export const V1NodeSelectorTermSchema = Type.Object(
  {
    matchExpressions: Type.Optional(
      Type.Array(V1NodeSelectorRequirementSchema, {
        description:
          "A list of node selector requirements by node's labels.\n+optional\n+listType=atomic",
      }),
    ),
    matchFields: Type.Optional(
      Type.Array(V1NodeSelectorRequirementSchema, {
        description:
          "A list of node selector requirements by node's fields.\n+optional\n+listType=atomic",
      }),
    ),
  },
  { ref: 'v1.NodeSelectorTerm' },
)

export type V1NodeSelectorTerm = Static<typeof V1NodeSelectorTermSchema>

export const V1PreferredSchedulingTermSchema = Type.Object(
  {
    preference: Type.Optional(V1NodeSelectorTermSchema),
    weight: Type.Optional(
      Type.Integer({
        description:
          'Weight associated with matching the corresponding nodeSelectorTerm, in the range 1-100.',
      }),
    ),
  },
  { ref: 'v1.PreferredSchedulingTerm' },
)

export type V1PreferredSchedulingTerm = Static<typeof V1PreferredSchedulingTermSchema>

export const V1NodeSelectorSchema = Type.Object(
  {
    nodeSelectorTerms: Type.Optional(
      Type.Array(V1NodeSelectorTermSchema, {
        description:
          'Required. A list of node selector terms. The terms are ORed.\n+listType=atomic',
      }),
    ),
  },
  { ref: 'v1.NodeSelector' },
)

export type V1NodeSelector = Static<typeof V1NodeSelectorSchema>

export const V1NodeAffinitySchema = Type.Object(
  {
    preferredDuringSchedulingIgnoredDuringExecution: Type.Optional(
      Type.Array(V1PreferredSchedulingTermSchema, {
        description:
          'The scheduler will prefer to schedule pods to nodes that satisfy\nthe affinity expressions specified by this field, but it may choose\na node that violates one or more of the expressions. The node that is\nmost preferred is the one with the greatest sum of weights, i.e.\nfor each node that meets all of the scheduling requirements (resource\nrequest, requiredDuringScheduling affinity expressions, etc.),\ncompute a sum by iterating through the elements of this field and adding\n"weight" to the sum if the node matches the corresponding matchExpressions; the\nnode(s) with the highest sum are the most preferred.\n+optional\n+listType=atomic',
      }),
    ),
    requiredDuringSchedulingIgnoredDuringExecution: Type.Optional(V1NodeSelectorSchema),
  },
  { ref: 'v1.NodeAffinity' },
)

export type V1NodeAffinity = Static<typeof V1NodeAffinitySchema>

export const V1PodAffinityTermSchema = Type.Object(
  {
    labelSelector: Type.Optional(V1LabelSelectorSchema),
    matchLabelKeys: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "MatchLabelKeys is a set of pod label keys to select which pods will\nbe taken into consideration. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are merged with `labelSelector` as `key in (value)`\nto select the group of existing pods which pods will be taken into consideration\nfor the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming\npod labels will be ignored. The default value is empty.\nThe same key is forbidden to exist in both matchLabelKeys and labelSelector.\nAlso, matchLabelKeys cannot be set when labelSelector isn't set.\n\n+listType=atomic\n+optional",
      }),
    ),
    mismatchLabelKeys: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "MismatchLabelKeys is a set of pod label keys to select which pods will\nbe taken into consideration. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are merged with `labelSelector` as `key notin (value)`\nto select the group of existing pods which pods will be taken into consideration\nfor the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming\npod labels will be ignored. The default value is empty.\nThe same key is forbidden to exist in both mismatchLabelKeys and labelSelector.\nAlso, mismatchLabelKeys cannot be set when labelSelector isn't set.\n\n+listType=atomic\n+optional",
      }),
    ),
    namespaceSelector: Type.Optional(V1LabelSelectorSchema),
    namespaces: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'namespaces specifies a static list of namespace names that the term applies to.\nThe term is applied to the union of the namespaces listed in this field\nand the ones selected by namespaceSelector.\nnull or empty namespaces list and null namespaceSelector means "this pod\'s namespace".\n+optional\n+listType=atomic',
      }),
    ),
    topologyKey: Type.Optional(
      Type.String({
        description:
          'This pod should be co-located (affinity) or not co-located (anti-affinity) with the pods matching\nthe labelSelector in the specified namespaces, where co-located is defined as running on a node\nwhose value of the label with key topologyKey matches that of any node on which any of the\nselected pods is running.\nEmpty topologyKey is not allowed.',
      }),
    ),
  },
  { ref: 'v1.PodAffinityTerm' },
)

export type V1PodAffinityTerm = Static<typeof V1PodAffinityTermSchema>

export const V1WeightedPodAffinityTermSchema = Type.Object(
  {
    podAffinityTerm: Type.Optional(V1PodAffinityTermSchema),
    weight: Type.Optional(
      Type.Integer({
        description:
          'weight associated with matching the corresponding podAffinityTerm,\nin the range 1-100.',
      }),
    ),
  },
  { ref: 'v1.WeightedPodAffinityTerm' },
)

export type V1WeightedPodAffinityTerm = Static<typeof V1WeightedPodAffinityTermSchema>

export const V1PodAffinitySchema = Type.Object(
  {
    preferredDuringSchedulingIgnoredDuringExecution: Type.Optional(
      Type.Array(V1WeightedPodAffinityTermSchema, {
        description:
          'The scheduler will prefer to schedule pods to nodes that satisfy\nthe affinity expressions specified by this field, but it may choose\na node that violates one or more of the expressions. The node that is\nmost preferred is the one with the greatest sum of weights, i.e.\nfor each node that meets all of the scheduling requirements (resource\nrequest, requiredDuringScheduling affinity expressions, etc.),\ncompute a sum by iterating through the elements of this field and adding\n"weight" to the sum if the node has pods which matches the corresponding podAffinityTerm; the\nnode(s) with the highest sum are the most preferred.\n+optional\n+listType=atomic',
      }),
    ),
    requiredDuringSchedulingIgnoredDuringExecution: Type.Optional(
      Type.Array(V1PodAffinityTermSchema, {
        description:
          'If the affinity requirements specified by this field are not met at\nscheduling time, the pod will not be scheduled onto the node.\nIf the affinity requirements specified by this field cease to be met\nat some point during pod execution (e.g. due to a pod label update), the\nsystem may or may not try to eventually evict the pod from its node.\nWhen there are multiple elements, the lists of nodes corresponding to each\npodAffinityTerm are intersected, i.e. all terms must be satisfied.\n+optional\n+listType=atomic',
      }),
    ),
  },
  { ref: 'v1.PodAffinity' },
)

export type V1PodAffinity = Static<typeof V1PodAffinitySchema>

export const V1PodAntiAffinitySchema = Type.Object(
  {
    preferredDuringSchedulingIgnoredDuringExecution: Type.Optional(
      Type.Array(V1WeightedPodAffinityTermSchema, {
        description:
          'The scheduler will prefer to schedule pods to nodes that satisfy\nthe anti-affinity expressions specified by this field, but it may choose\na node that violates one or more of the expressions. The node that is\nmost preferred is the one with the greatest sum of weights, i.e.\nfor each node that meets all of the scheduling requirements (resource\nrequest, requiredDuringScheduling anti-affinity expressions, etc.),\ncompute a sum by iterating through the elements of this field and subtracting\n"weight" from the sum if the node has pods which matches the corresponding podAffinityTerm; the\nnode(s) with the highest sum are the most preferred.\n+optional\n+listType=atomic',
      }),
    ),
    requiredDuringSchedulingIgnoredDuringExecution: Type.Optional(
      Type.Array(V1PodAffinityTermSchema, {
        description:
          'If the anti-affinity requirements specified by this field are not met at\nscheduling time, the pod will not be scheduled onto the node.\nIf the anti-affinity requirements specified by this field cease to be met\nat some point during pod execution (e.g. due to a pod label update), the\nsystem may or may not try to eventually evict the pod from its node.\nWhen there are multiple elements, the lists of nodes corresponding to each\npodAffinityTerm are intersected, i.e. all terms must be satisfied.\n+optional\n+listType=atomic',
      }),
    ),
  },
  { ref: 'v1.PodAntiAffinity' },
)

export type V1PodAntiAffinity = Static<typeof V1PodAntiAffinitySchema>

export const V1AffinitySchema = Type.Object(
  {
    nodeAffinity: Type.Optional(V1NodeAffinitySchema),
    podAffinity: Type.Optional(V1PodAffinitySchema),
    podAntiAffinity: Type.Optional(V1PodAntiAffinitySchema),
  },
  { ref: 'v1.Affinity' },
)

export type V1Affinity = Static<typeof V1AffinitySchema>

export const V1PodDNSConfigOptionSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: "Name is this DNS resolver option's name.\nRequired." }),
    ),
    value: Type.Optional(
      Type.String({ description: "Value is this DNS resolver option's value.\n+optional" }),
    ),
  },
  { ref: 'v1.PodDNSConfigOption' },
)

export type V1PodDNSConfigOption = Static<typeof V1PodDNSConfigOptionSchema>

export const V1PodDNSConfigSchema = Type.Object(
  {
    nameservers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of DNS name server IP addresses.\nThis will be appended to the base nameservers generated from DNSPolicy.\nDuplicated nameservers will be removed.\n+optional\n+listType=atomic',
      }),
    ),
    options: Type.Optional(
      Type.Array(V1PodDNSConfigOptionSchema, {
        description:
          'A list of DNS resolver options.\nThis will be merged with the base options generated from DNSPolicy.\nDuplicated entries will be removed. Resolution options given in Options\nwill override those that appear in the base DNSPolicy.\n+optional\n+listType=atomic',
      }),
    ),
    searches: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of DNS search domains for host-name lookup.\nThis will be appended to the base search paths generated from DNSPolicy.\nDuplicated search paths will be removed.\n+optional\n+listType=atomic',
      }),
    ),
  },
  { ref: 'v1.PodDNSConfig' },
)

export type V1PodDNSConfig = Static<typeof V1PodDNSConfigSchema>

export const V1DNSPolicySchema = Type.Union(
  [
    Type.Literal('ClusterFirstWithHostNet'),
    Type.Literal('ClusterFirst'),
    Type.Literal('Default'),
    Type.Literal('None'),
  ],
  { ref: 'v1.DNSPolicy' },
)

export type V1DNSPolicy = Static<typeof V1DNSPolicySchema>

export const V1EphemeralContainerSchema = Type.Object(
  {
    args: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Arguments to the entrypoint.\nThe image\'s CMD is used if this is not provided.\nVariable references $(VAR_NAME) are expanded using the container\'s environment. If a variable\ncannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced\nto a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will\nproduce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless\nof whether the variable exists or not. Cannot be updated.\nMore info: https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#running-a-command-in-a-shell\n+optional\n+listType=atomic',
      }),
    ),
    command: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Entrypoint array. Not executed within a shell.\nThe image\'s ENTRYPOINT is used if this is not provided.\nVariable references $(VAR_NAME) are expanded using the container\'s environment. If a variable\ncannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced\nto a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will\nproduce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless\nof whether the variable exists or not. Cannot be updated.\nMore info: https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#running-a-command-in-a-shell\n+optional\n+listType=atomic',
      }),
    ),
    env: Type.Optional(
      Type.Array(V1EnvVarSchema, {
        description:
          'List of environment variables to set in the container.\nCannot be updated.\n+optional\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name',
      }),
    ),
    envFrom: Type.Optional(
      Type.Array(V1EnvFromSourceSchema, {
        description:
          "List of sources to populate environment variables in the container.\nThe keys defined within a source may consist of any printable ASCII characters except '='.\nWhen a key exists in multiple\nsources, the value associated with the last source will take precedence.\nValues defined by an Env with a duplicate key will take precedence.\nCannot be updated.\n+optional\n+listType=atomic",
      }),
    ),
    image: Type.Optional(
      Type.String({
        description:
          'Container image name.\nMore info: https://kubernetes.io/docs/concepts/containers/images',
      }),
    ),
    imagePullPolicy: Type.Optional(V1PullPolicySchema),
    lifecycle: Type.Optional(V1LifecycleSchema),
    livenessProbe: Type.Optional(V1ProbeSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the ephemeral container specified as a DNS_LABEL.\nThis name must be unique among all containers, init containers and ephemeral containers.',
      }),
    ),
    ports: Type.Optional(
      Type.Array(V1ContainerPortSchema, {
        description:
          'Ports are not allowed for ephemeral containers.\n+optional\n+patchMergeKey=containerPort\n+patchStrategy=merge\n+listType=map\n+listMapKey=containerPort\n+listMapKey=protocol',
      }),
    ),
    readinessProbe: Type.Optional(V1ProbeSchema),
    resizePolicy: Type.Optional(
      Type.Array(V1ContainerResizePolicySchema, {
        description:
          'Resources resize policy for the container.\n+featureGate=InPlacePodVerticalScaling\n+optional\n+listType=atomic',
      }),
    ),
    resources: Type.Optional(V1ResourceRequirementsSchema),
    restartPolicy: Type.Optional(V1ContainerRestartPolicySchema),
    restartPolicyRules: Type.Optional(
      Type.Array(V1ContainerRestartRuleSchema, {
        description:
          'Represents a list of rules to be checked to determine if the\ncontainer should be restarted on exit. You cannot set this field on\nephemeral containers.\n+featureGate=ContainerRestartRules\n+optional\n+listType=atomic',
      }),
    ),
    securityContext: Type.Optional(V1SecurityContextSchema),
    startupProbe: Type.Optional(V1ProbeSchema),
    stdin: Type.Optional(
      Type.Boolean({
        description:
          'Whether this container should allocate a buffer for stdin in the container runtime. If this\nis not set, reads from stdin in the container will always result in EOF.\nDefault is false.\n+optional',
      }),
    ),
    stdinOnce: Type.Optional(
      Type.Boolean({
        description:
          'Whether the container runtime should close the stdin channel after it has been opened by\na single attach. When stdin is true the stdin stream will remain open across multiple attach\nsessions. If stdinOnce is set to true, stdin is opened on container start, is empty until the\nfirst client attaches to stdin, and then remains open and accepts data until the client disconnects,\nat which time stdin is closed and remains closed until the container is restarted. If this\nflag is false, a container processes that reads from stdin will never receive an EOF.\nDefault is false\n+optional',
      }),
    ),
    targetContainerName: Type.Optional(
      Type.String({
        description:
          'If set, the name of the container from PodSpec that this ephemeral container targets.\nThe ephemeral container will be run in the namespaces (IPC, PID, etc) of this container.\nIf not set then the ephemeral container uses the namespaces configured in the Pod spec.\n\nThe container runtime must implement support for this feature. If the runtime does not\nsupport namespace targeting then the result of setting this field is undefined.\n+optional',
      }),
    ),
    terminationMessagePath: Type.Optional(
      Type.String({
        description:
          "Optional: Path at which the file to which the container's termination message\nwill be written is mounted into the container's filesystem.\nMessage written is intended to be brief final status, such as an assertion failure message.\nWill be truncated by the node if greater than 4096 bytes. The total message length across\nall containers will be limited to 12kb.\nDefaults to /dev/termination-log.\nCannot be updated.\n+optional",
      }),
    ),
    terminationMessagePolicy: Type.Optional(V1TerminationMessagePolicySchema),
    tty: Type.Optional(
      Type.Boolean({
        description:
          "Whether this container should allocate a TTY for itself, also requires 'stdin' to be true.\nDefault is false.\n+optional",
      }),
    ),
    volumeDevices: Type.Optional(
      Type.Array(V1VolumeDeviceSchema, {
        description:
          'volumeDevices is the list of block devices to be used by the container.\n+patchMergeKey=devicePath\n+patchStrategy=merge\n+listType=map\n+listMapKey=devicePath\n+optional',
      }),
    ),
    volumeMounts: Type.Optional(
      Type.Array(V1VolumeMountSchema, {
        description:
          "Pod volumes to mount into the container's filesystem. Subpath mounts are not allowed for ephemeral containers.\nCannot be updated.\n+optional\n+patchMergeKey=mountPath\n+patchStrategy=merge\n+listType=map\n+listMapKey=mountPath",
      }),
    ),
    workingDir: Type.Optional(
      Type.String({
        description:
          "Container's working directory.\nIf not specified, the container runtime's default will be used, which\nmight be configured in the container image.\nCannot be updated.\n+optional",
      }),
    ),
  },
  { ref: 'v1.EphemeralContainer' },
)

export type V1EphemeralContainer = Static<typeof V1EphemeralContainerSchema>

export const V1HostAliasSchema = Type.Object(
  {
    hostnames: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Hostnames for the above IP address.\n+listType=atomic',
      }),
    ),
    ip: Type.Optional(
      Type.String({ description: 'IP address of the host file entry.\n+required' }),
    ),
  },
  { ref: 'v1.HostAlias' },
)

export type V1HostAlias = Static<typeof V1HostAliasSchema>

export const V1OSNameSchema = Type.Union([Type.Literal('linux'), Type.Literal('windows')], {
  ref: 'v1.OSName',
})

export type V1OSName = Static<typeof V1OSNameSchema>

export const V1PodOSSchema = Type.Object(
  { name: Type.Optional(V1OSNameSchema) },
  { ref: 'v1.PodOS' },
)

export type V1PodOS = Static<typeof V1PodOSSchema>

export const V1PreemptionPolicySchema = Type.Union(
  [Type.Literal('PreemptLowerPriority'), Type.Literal('Never')],
  { ref: 'v1.PreemptionPolicy' },
)

export type V1PreemptionPolicy = Static<typeof V1PreemptionPolicySchema>

export const V1PodConditionTypeSchema = Type.Union(
  [
    Type.Literal('ContainersReady'),
    Type.Literal('Initialized'),
    Type.Literal('Ready'),
    Type.Literal('PodScheduled'),
    Type.Literal('DisruptionTarget'),
    Type.Literal('PodReadyToStartContainers'),
    Type.Literal('PodResizePending'),
    Type.Literal('PodResizeInProgress'),
    Type.Literal('AllContainersRestarting'),
  ],
  { ref: 'v1.PodConditionType' },
)

export type V1PodConditionType = Static<typeof V1PodConditionTypeSchema>

export const V1PodReadinessGateSchema = Type.Object(
  { conditionType: Type.Optional(V1PodConditionTypeSchema) },
  { ref: 'v1.PodReadinessGate' },
)

export type V1PodReadinessGate = Static<typeof V1PodReadinessGateSchema>

export const V1PodResourceClaimSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Name uniquely identifies this resource claim inside the pod.\nThis must be a DNS_LABEL.',
      }),
    ),
    resourceClaimName: Type.Optional(
      Type.String({
        description:
          'ResourceClaimName is the name of a ResourceClaim object in the same\nnamespace as this pod.\n\nExactly one of ResourceClaimName and ResourceClaimTemplateName must\nbe set.',
      }),
    ),
    resourceClaimTemplateName: Type.Optional(
      Type.String({
        description:
          'ResourceClaimTemplateName is the name of a ResourceClaimTemplate\nobject in the same namespace as this pod.\n\nThe template will be used to create a new ResourceClaim, which will\nbe bound to this pod. When this pod is deleted, the ResourceClaim\nwill also be deleted. The pod name and resource name, along with a\ngenerated component, will be used to form a unique name for the\nResourceClaim, which will be recorded in pod.status.resourceClaimStatuses.\n\nThis field is immutable and no changes will be made to the\ncorresponding ResourceClaim by the control plane after creating the\nResourceClaim.\n\nExactly one of ResourceClaimName and ResourceClaimTemplateName must\nbe set.',
      }),
    ),
  },
  { ref: 'v1.PodResourceClaim' },
)

export type V1PodResourceClaim = Static<typeof V1PodResourceClaimSchema>

export const V1RestartPolicySchema = Type.Union(
  [Type.Literal('Always'), Type.Literal('OnFailure'), Type.Literal('Never')],
  { ref: 'v1.RestartPolicy' },
)

export type V1RestartPolicy = Static<typeof V1RestartPolicySchema>

export const V1PodSchedulingGateSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Name of the scheduling gate.\nEach scheduling gate must have a unique name field.',
      }),
    ),
  },
  { ref: 'v1.PodSchedulingGate' },
)

export type V1PodSchedulingGate = Static<typeof V1PodSchedulingGateSchema>

export const V1PodFSGroupChangePolicySchema = Type.Union(
  [Type.Literal('OnRootMismatch'), Type.Literal('Always')],
  { ref: 'v1.PodFSGroupChangePolicy' },
)

export type V1PodFSGroupChangePolicy = Static<typeof V1PodFSGroupChangePolicySchema>

export const V1PodSELinuxChangePolicySchema = Type.Union(
  [Type.Literal('Recursive'), Type.Literal('MountOption')],
  { ref: 'v1.PodSELinuxChangePolicy' },
)

export type V1PodSELinuxChangePolicy = Static<typeof V1PodSELinuxChangePolicySchema>

export const V1SupplementalGroupsPolicySchema = Type.Union(
  [Type.Literal('Merge'), Type.Literal('Strict')],
  { ref: 'v1.SupplementalGroupsPolicy' },
)

export type V1SupplementalGroupsPolicy = Static<typeof V1SupplementalGroupsPolicySchema>

export const V1SysctlSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name of a property to set' })),
    value: Type.Optional(Type.String({ description: 'Value of a property to set' })),
  },
  { ref: 'v1.Sysctl' },
)

export type V1Sysctl = Static<typeof V1SysctlSchema>

export const V1PodSecurityContextSchema = Type.Object(
  {
    appArmorProfile: Type.Optional(V1AppArmorProfileSchema),
    fsGroup: Type.Optional(
      Type.Integer({
        description:
          "A special supplemental group that applies to all containers in a pod.\nSome volume types allow the Kubelet to change the ownership of that volume\nto be owned by the pod:\n\n1. The owning GID will be the FSGroup\n2. The setgid bit is set (new files created in the volume will be owned by FSGroup)\n3. The permission bits are OR'd with rw-rw----\n\nIf unset, the Kubelet will not modify the ownership and permissions of any volume.\nNote that this field cannot be set when spec.os.name is windows.\n+optional",
      }),
    ),
    fsGroupChangePolicy: Type.Optional(V1PodFSGroupChangePolicySchema),
    runAsGroup: Type.Optional(
      Type.Integer({
        description:
          'The GID to run the entrypoint of the container process.\nUses runtime default if unset.\nMay also be set in SecurityContext.  If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence\nfor that container.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
      }),
    ),
    runAsNonRoot: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that the container must run as a non-root user.\nIf true, the Kubelet will validate the image at runtime to ensure that it\ndoes not run as UID 0 (root) and fail to start the container if it does.\nIf unset or false, no such validation will be performed.\nMay also be set in SecurityContext.  If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence.\n+optional',
      }),
    ),
    runAsUser: Type.Optional(
      Type.Integer({
        description:
          'The UID to run the entrypoint of the container process.\nDefaults to user specified in image metadata if unspecified.\nMay also be set in SecurityContext.  If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence\nfor that container.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
      }),
    ),
    seLinuxChangePolicy: Type.Optional(V1PodSELinuxChangePolicySchema),
    seLinuxOptions: Type.Optional(V1SELinuxOptionsSchema),
    seccompProfile: Type.Optional(V1SeccompProfileSchema),
    supplementalGroups: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          "A list of groups applied to the first process run in each container, in\naddition to the container's primary GID and fsGroup (if specified).  If\nthe SupplementalGroupsPolicy feature is enabled, the\nsupplementalGroupsPolicy field determines whether these are in addition\nto or instead of any group memberships defined in the container image.\nIf unspecified, no additional groups are added, though group memberships\ndefined in the container image may still be used, depending on the\nsupplementalGroupsPolicy field.\nNote that this field cannot be set when spec.os.name is windows.\n+optional\n+listType=atomic",
      }),
    ),
    supplementalGroupsPolicy: Type.Optional(V1SupplementalGroupsPolicySchema),
    sysctls: Type.Optional(
      Type.Array(V1SysctlSchema, {
        description:
          'Sysctls hold a list of namespaced sysctls used for the pod. Pods with unsupported\nsysctls (by the container runtime) might fail to launch.\nNote that this field cannot be set when spec.os.name is windows.\n+optional\n+listType=atomic',
      }),
    ),
    windowsOptions: Type.Optional(V1WindowsSecurityContextOptionsSchema),
  },
  { ref: 'v1.PodSecurityContext' },
)

export type V1PodSecurityContext = Static<typeof V1PodSecurityContextSchema>

export const V1TaintEffectSchema = Type.Union(
  [Type.Literal('NoSchedule'), Type.Literal('PreferNoSchedule'), Type.Literal('NoExecute')],
  { ref: 'v1.TaintEffect' },
)

export type V1TaintEffect = Static<typeof V1TaintEffectSchema>

export const V1TolerationOperatorSchema = Type.Union(
  [Type.Literal('Exists'), Type.Literal('Equal'), Type.Literal('Lt'), Type.Literal('Gt')],
  { ref: 'v1.TolerationOperator' },
)

export type V1TolerationOperator = Static<typeof V1TolerationOperatorSchema>

export const V1TolerationSchema = Type.Object(
  {
    effect: Type.Optional(V1TaintEffectSchema),
    key: Type.Optional(
      Type.String({
        description:
          'Key is the taint key that the toleration applies to. Empty means match all taint keys.\nIf the key is empty, operator must be Exists; this combination means to match all values and all keys.\n+optional',
      }),
    ),
    operator: Type.Optional(V1TolerationOperatorSchema),
    tolerationSeconds: Type.Optional(
      Type.Integer({
        description:
          'TolerationSeconds represents the period of time the toleration (which must be\nof effect NoExecute, otherwise this field is ignored) tolerates the taint. By default,\nit is not set, which means tolerate the taint forever (do not evict). Zero and\nnegative values will be treated as 0 (evict immediately) by the system.\n+optional',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'Value is the taint value the toleration matches to.\nIf the operator is Exists, the value should be empty, otherwise just a regular string.\n+optional',
      }),
    ),
  },
  { ref: 'v1.Toleration' },
)

export type V1Toleration = Static<typeof V1TolerationSchema>

export const V1NodeInclusionPolicySchema = Type.Union(
  [Type.Literal('Ignore'), Type.Literal('Honor')],
  { ref: 'v1.NodeInclusionPolicy' },
)

export type V1NodeInclusionPolicy = Static<typeof V1NodeInclusionPolicySchema>

export const V1UnsatisfiableConstraintActionSchema = Type.Union(
  [Type.Literal('DoNotSchedule'), Type.Literal('ScheduleAnyway')],
  { ref: 'v1.UnsatisfiableConstraintAction' },
)

export type V1UnsatisfiableConstraintAction = Static<typeof V1UnsatisfiableConstraintActionSchema>

export const V1TopologySpreadConstraintSchema = Type.Object(
  {
    labelSelector: Type.Optional(V1LabelSelectorSchema),
    matchLabelKeys: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "MatchLabelKeys is a set of pod label keys to select the pods over which\nspreading will be calculated. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are ANDed with labelSelector\nto select the group of existing pods over which spreading will be calculated\nfor the incoming pod. The same key is forbidden to exist in both MatchLabelKeys and LabelSelector.\nMatchLabelKeys cannot be set when LabelSelector isn't set.\nKeys that don't exist in the incoming pod labels will\nbe ignored. A null or empty list means only match against labelSelector.\n\nThis is a beta field and requires the MatchLabelKeysInPodTopologySpread feature gate to be enabled (enabled by default).\n+listType=atomic\n+optional",
      }),
    ),
    maxSkew: Type.Optional(
      Type.Integer({
        description:
          "MaxSkew describes the degree to which pods may be unevenly distributed.\nWhen `whenUnsatisfiable=DoNotSchedule`, it is the maximum permitted difference\nbetween the number of matching pods in the target topology and the global minimum.\nThe global minimum is the minimum number of matching pods in an eligible domain\nor zero if the number of eligible domains is less than MinDomains.\nFor example, in a 3-zone cluster, MaxSkew is set to 1, and pods with the same\nlabelSelector spread as 2/2/1:\nIn this case, the global minimum is 1.\n+-------+-------+-------+\n| zone1 | zone2 | zone3 |\n+-------+-------+-------+\n|  P P  |  P P  |   P   |\n+-------+-------+-------+\n- if MaxSkew is 1, incoming pod can only be scheduled to zone3 to become 2/2/2;\nscheduling it onto zone1(zone2) would make the ActualSkew(3-1) on zone1(zone2)\nviolate MaxSkew(1).\n- if MaxSkew is 2, incoming pod can be scheduled onto any zone.\nWhen `whenUnsatisfiable=ScheduleAnyway`, it is used to give higher precedence\nto topologies that satisfy it.\nIt's a required field. Default value is 1 and 0 is not allowed.",
      }),
    ),
    minDomains: Type.Optional(
      Type.Integer({
        description:
          'MinDomains indicates a minimum number of eligible domains.\nWhen the number of eligible domains with matching topology keys is less than minDomains,\nPod Topology Spread treats "global minimum" as 0, and then the calculation of Skew is performed.\nAnd when the number of eligible domains with matching topology keys equals or greater than minDomains,\nthis value has no effect on scheduling.\nAs a result, when the number of eligible domains is less than minDomains,\nscheduler won\'t schedule more than maxSkew Pods to those domains.\nIf value is nil, the constraint behaves as if MinDomains is equal to 1.\nValid values are integers greater than 0.\nWhen value is not nil, WhenUnsatisfiable must be DoNotSchedule.\n\nFor example, in a 3-zone cluster, MaxSkew is set to 2, MinDomains is set to 5 and pods with the same\nlabelSelector spread as 2/2/2:\n+-------+-------+-------+\n| zone1 | zone2 | zone3 |\n+-------+-------+-------+\n|  P P  |  P P  |  P P  |\n+-------+-------+-------+\nThe number of domains is less than 5(MinDomains), so "global minimum" is treated as 0.\nIn this situation, new pod with the same labelSelector cannot be scheduled,\nbecause computed skew will be 3(3 - 0) if new Pod is scheduled to any of the three zones,\nit will violate MaxSkew.\n+optional',
      }),
    ),
    nodeAffinityPolicy: Type.Optional(V1NodeInclusionPolicySchema),
    nodeTaintsPolicy: Type.Optional(V1NodeInclusionPolicySchema),
    topologyKey: Type.Optional(
      Type.String({
        description:
          'TopologyKey is the key of node labels. Nodes that have a label with this key\nand identical values are considered to be in the same topology.\nWe consider each <key, value> as a "bucket", and try to put balanced number\nof pods into each bucket.\nWe define a domain as a particular instance of a topology.\nAlso, we define an eligible domain as a domain whose nodes meet the requirements of\nnodeAffinityPolicy and nodeTaintsPolicy.\ne.g. If TopologyKey is "kubernetes.io/hostname", each Node is a domain of that topology.\nAnd, if TopologyKey is "topology.kubernetes.io/zone", each zone is a domain of that topology.\nIt\'s a required field.',
      }),
    ),
    whenUnsatisfiable: Type.Optional(V1UnsatisfiableConstraintActionSchema),
  },
  { ref: 'v1.TopologySpreadConstraint' },
)

export type V1TopologySpreadConstraint = Static<typeof V1TopologySpreadConstraintSchema>

export const V1AWSElasticBlockStoreVolumeSourceSchema = Type.Object(
  {
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType is the filesystem type of the volume that you want to mount.\nTip: Ensure that the filesystem type is supported by the host operating system.\nExamples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore\nTODO: how do we prevent errors in the filesystem from compromising the machine\n+optional',
      }),
    ),
    partition: Type.Optional(
      Type.Integer({
        description:
          'partition is the partition in the volume that you want to mount.\nIf omitted, the default is to mount by volume name.\nExamples: For volume /dev/sda1, you specify the partition as "1".\nSimilarly, the volume partition for /dev/sda is "0" (or you can leave the property empty).\n+optional',
      }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly value true will force the readOnly setting in VolumeMounts.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore\n+optional',
      }),
    ),
    volumeID: Type.Optional(
      Type.String({
        description:
          'volumeID is unique ID of the persistent disk resource in AWS (Amazon EBS volume).\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore',
      }),
    ),
  },
  { ref: 'v1.AWSElasticBlockStoreVolumeSource' },
)

export type V1AWSElasticBlockStoreVolumeSource = Static<
  typeof V1AWSElasticBlockStoreVolumeSourceSchema
>

export const V1AzureDataDiskCachingModeSchema = Type.Union(
  [Type.Literal('None'), Type.Literal('ReadOnly'), Type.Literal('ReadWrite')],
  { ref: 'v1.AzureDataDiskCachingMode' },
)

export type V1AzureDataDiskCachingMode = Static<typeof V1AzureDataDiskCachingModeSchema>

export const V1AzureDataDiskKindSchema = Type.Union(
  [Type.Literal('Shared'), Type.Literal('Dedicated'), Type.Literal('Managed')],
  { ref: 'v1.AzureDataDiskKind' },
)

export type V1AzureDataDiskKind = Static<typeof V1AzureDataDiskKindSchema>

export const V1AzureDiskVolumeSourceSchema = Type.Object(
  {
    cachingMode: Type.Optional(V1AzureDataDiskCachingModeSchema),
    diskName: Type.Optional(
      Type.String({ description: 'diskName is the Name of the data disk in the blob storage' }),
    ),
    diskURI: Type.Optional(
      Type.String({ description: 'diskURI is the URI of data disk in the blob storage' }),
    ),
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType is Filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\n+optional\n+default="ext4"',
      }),
    ),
    kind: Type.Optional(V1AzureDataDiskKindSchema),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly Defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\n+optional\n+default=false',
      }),
    ),
  },
  { ref: 'v1.AzureDiskVolumeSource' },
)

export type V1AzureDiskVolumeSource = Static<typeof V1AzureDiskVolumeSourceSchema>

export const V1AzureFileVolumeSourceSchema = Type.Object(
  {
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\n+optional',
      }),
    ),
    secretName: Type.Optional(
      Type.String({
        description:
          'secretName is the  name of secret that contains Azure Storage Account Name and Key',
      }),
    ),
    shareName: Type.Optional(Type.String({ description: 'shareName is the azure share Name' })),
  },
  { ref: 'v1.AzureFileVolumeSource' },
)

export type V1AzureFileVolumeSource = Static<typeof V1AzureFileVolumeSourceSchema>

export const V1CephFSVolumeSourceSchema = Type.Object(
  {
    monitors: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'monitors is Required: Monitors is a collection of Ceph monitors\nMore info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it\n+listType=atomic',
      }),
    ),
    path: Type.Optional(
      Type.String({
        description:
          'path is Optional: Used as the mounted root, rather than the full Ceph tree, default is /\n+optional',
      }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly is Optional: Defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\nMore info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it\n+optional',
      }),
    ),
    secretFile: Type.Optional(
      Type.String({
        description:
          'secretFile is Optional: SecretFile is the path to key ring for User, default is /etc/ceph/user.secret\nMore info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it\n+optional',
      }),
    ),
    secretRef: Type.Optional(K8sIoApiCoreV1LocalObjectReferenceSchema),
    user: Type.Optional(
      Type.String({
        description:
          'user is optional: User is the rados user name, default is admin\nMore info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it\n+optional',
      }),
    ),
  },
  { ref: 'v1.CephFSVolumeSource' },
)

export type V1CephFSVolumeSource = Static<typeof V1CephFSVolumeSourceSchema>

export const V1CinderVolumeSourceSchema = Type.Object(
  {
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType is the filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nExamples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\nMore info: https://examples.k8s.io/mysql-cinder-pd/README.md\n+optional',
      }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\nMore info: https://examples.k8s.io/mysql-cinder-pd/README.md\n+optional',
      }),
    ),
    secretRef: Type.Optional(K8sIoApiCoreV1LocalObjectReferenceSchema),
    volumeID: Type.Optional(
      Type.String({
        description:
          'volumeID used to identify the volume in cinder.\nMore info: https://examples.k8s.io/mysql-cinder-pd/README.md',
      }),
    ),
  },
  { ref: 'v1.CinderVolumeSource' },
)

export type V1CinderVolumeSource = Static<typeof V1CinderVolumeSourceSchema>

export const V1KeyToPathSchema = Type.Object(
  {
    key: Type.Optional(Type.String({ description: 'key is the key to project.' })),
    mode: Type.Optional(
      Type.Integer({
        description:
          'mode is Optional: mode bits used to set permissions on this file.\nMust be an octal value between 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values for mode bits.\nIf not specified, the volume defaultMode will be used.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set.\n+optional',
      }),
    ),
    path: Type.Optional(
      Type.String({
        description:
          "path is the relative path of the file to map the key to.\nMay not be an absolute path.\nMay not contain the path element '..'.\nMay not start with the string '..'.",
      }),
    ),
  },
  { ref: 'v1.KeyToPath' },
)

export type V1KeyToPath = Static<typeof V1KeyToPathSchema>

export const V1ConfigMapVolumeSourceSchema = Type.Object(
  {
    defaultMode: Type.Optional(
      Type.Integer({
        description:
          'defaultMode is optional: mode bits used to set permissions on created files by default.\nMust be an octal value between 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values for mode bits.\nDefaults to 0644.\nDirectories within the path are not affected by this setting.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set.\n+optional',
      }),
    ),
    items: Type.Optional(
      Type.Array(V1KeyToPathSchema, {
        description:
          "items if unspecified, each key-value pair in the Data field of the referenced\nConfigMap will be projected into the volume as a file whose name is the\nkey and content is the value. If specified, the listed keys will be\nprojected into the specified paths, and unlisted keys will not be\npresent. If a key is specified which is not present in the ConfigMap,\nthe volume setup will error unless it is marked optional. Paths must be\nrelative and may not contain the '..' path or start with '..'.\n+optional\n+listType=atomic",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
      }),
    ),
    optional: Type.Optional(
      Type.Boolean({
        description:
          'optional specify whether the ConfigMap or its keys must be defined\n+optional',
      }),
    ),
  },
  { ref: 'v1.ConfigMapVolumeSource' },
)

export type V1ConfigMapVolumeSource = Static<typeof V1ConfigMapVolumeSourceSchema>

export const V1CSIVolumeSourceSchema = Type.Object(
  {
    driver: Type.Optional(
      Type.String({
        description:
          'driver is the name of the CSI driver that handles this volume.\nConsult with your admin for the correct name as registered in the cluster.',
      }),
    ),
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType to mount. Ex. "ext4", "xfs", "ntfs".\nIf not provided, the empty value is passed to the associated CSI driver\nwhich will determine the default filesystem to apply.\n+optional',
      }),
    ),
    nodePublishSecretRef: Type.Optional(K8sIoApiCoreV1LocalObjectReferenceSchema),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly specifies a read-only configuration for the volume.\nDefaults to false (read/write).\n+optional',
      }),
    ),
    volumeAttributes: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          "volumeAttributes stores driver-specific properties that are passed to the CSI\ndriver. Consult your driver's documentation for supported values.\n+optional",
      }),
    ),
  },
  { ref: 'v1.CSIVolumeSource' },
)

export type V1CSIVolumeSource = Static<typeof V1CSIVolumeSourceSchema>

export const V1DownwardAPIVolumeFileSchema = Type.Object(
  {
    fieldRef: Type.Optional(V1ObjectFieldSelectorSchema),
    mode: Type.Optional(
      Type.Integer({
        description:
          'Optional: mode bits used to set permissions on this file, must be an octal value\nbetween 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values for mode bits.\nIf not specified, the volume defaultMode will be used.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set.\n+optional',
      }),
    ),
    path: Type.Optional(
      Type.String({
        description:
          "Required: Path is  the relative path name of the file to be created. Must not be absolute or contain the '..' path. Must be utf-8 encoded. The first item of the relative path must not start with '..'",
      }),
    ),
    resourceFieldRef: Type.Optional(V1ResourceFieldSelectorSchema),
  },
  { ref: 'v1.DownwardAPIVolumeFile' },
)

export type V1DownwardAPIVolumeFile = Static<typeof V1DownwardAPIVolumeFileSchema>

export const V1DownwardAPIVolumeSourceSchema = Type.Object(
  {
    defaultMode: Type.Optional(
      Type.Integer({
        description:
          'Optional: mode bits to use on created files by default. Must be a\nOptional: mode bits used to set permissions on created files by default.\nMust be an octal value between 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values for mode bits.\nDefaults to 0644.\nDirectories within the path are not affected by this setting.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set.\n+optional',
      }),
    ),
    items: Type.Optional(
      Type.Array(V1DownwardAPIVolumeFileSchema, {
        description: 'Items is a list of downward API volume file\n+optional\n+listType=atomic',
      }),
    ),
  },
  { ref: 'v1.DownwardAPIVolumeSource' },
)

export type V1DownwardAPIVolumeSource = Static<typeof V1DownwardAPIVolumeSourceSchema>

export const V1StorageMediumSchema = Type.Union(
  [Type.Literal(''), Type.Literal('Memory'), Type.Literal('HugePages'), Type.Literal('HugePages-')],
  { ref: 'v1.StorageMedium' },
)

export type V1StorageMedium = Static<typeof V1StorageMediumSchema>

export const V1EmptyDirVolumeSourceSchema = Type.Object(
  {
    medium: Type.Optional(V1StorageMediumSchema),
    sizeLimit: Type.Optional(ResourceQuantitySchema),
  },
  { ref: 'v1.EmptyDirVolumeSource' },
)

export type V1EmptyDirVolumeSource = Static<typeof V1EmptyDirVolumeSourceSchema>

export const V1TypedLocalObjectReferenceSchema = Type.Object(
  {
    apiGroup: Type.Optional(
      Type.String({
        description:
          'APIGroup is the group for the resource being referenced.\nIf APIGroup is not specified, the specified Kind must be in the core API group.\nFor any other third-party types, APIGroup is required.\n+optional',
      }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'Kind is the type of resource being referenced' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name is the name of resource being referenced' }),
    ),
  },
  { ref: 'v1.TypedLocalObjectReference' },
)

export type V1TypedLocalObjectReference = Static<typeof V1TypedLocalObjectReferenceSchema>

export const V1TypedObjectReferenceSchema = Type.Object(
  {
    apiGroup: Type.Optional(
      Type.String({
        description:
          'APIGroup is the group for the resource being referenced.\nIf APIGroup is not specified, the specified Kind must be in the core API group.\nFor any other third-party types, APIGroup is required.\n+optional',
      }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'Kind is the type of resource being referenced' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name is the name of resource being referenced' }),
    ),
    namespace: Type.Optional(
      Type.String({
        description:
          "Namespace is the namespace of resource being referenced\nNote that when a namespace is specified, a gateway.networking.k8s.io/ReferenceGrant object is required in the referent namespace to allow that namespace's owner to accept the reference. See the ReferenceGrant documentation for details.\n(Alpha) This field requires the CrossNamespaceVolumeDataSource feature gate to be enabled.\n+featureGate=CrossNamespaceVolumeDataSource\n+optional",
      }),
    ),
  },
  { ref: 'v1.TypedObjectReference' },
)

export type V1TypedObjectReference = Static<typeof V1TypedObjectReferenceSchema>

export const V1VolumeResourceRequirementsSchema = Type.Object(
  { limits: Type.Optional(V1ResourceListSchema), requests: Type.Optional(V1ResourceListSchema) },
  { ref: 'v1.VolumeResourceRequirements' },
)

export type V1VolumeResourceRequirements = Static<typeof V1VolumeResourceRequirementsSchema>

export const V1PersistentVolumeClaimSpecSchema = Type.Object(
  {
    accessModes: Type.Optional(
      Type.Array(V1PersistentVolumeAccessModeSchema, {
        description:
          'accessModes contains the desired access modes the volume should have.\nMore info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#access-modes-1\n+optional\n+listType=atomic',
      }),
    ),
    dataSource: Type.Optional(V1TypedLocalObjectReferenceSchema),
    dataSourceRef: Type.Optional(V1TypedObjectReferenceSchema),
    resources: Type.Optional(V1VolumeResourceRequirementsSchema),
    selector: Type.Optional(V1LabelSelectorSchema),
    storageClassName: Type.Optional(
      Type.String({
        description:
          'storageClassName is the name of the StorageClass required by the claim.\nMore info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#class-1\n+optional',
      }),
    ),
    volumeAttributesClassName: Type.Optional(
      Type.String({
        description:
          'volumeAttributesClassName may be used to set the VolumeAttributesClass used by this claim.\nIf specified, the CSI driver will create or update the volume with the attributes defined\nin the corresponding VolumeAttributesClass. This has a different purpose than storageClassName,\nit can be changed after the claim is created. An empty string or nil value indicates that no\nVolumeAttributesClass will be applied to the claim. If the claim enters an Infeasible error state,\nthis field can be reset to its previous value (including nil) to cancel the modification.\nIf the resource referred to by volumeAttributesClass does not exist, this PersistentVolumeClaim will be\nset to a Pending state, as reflected by the modifyVolumeStatus field, until such as a resource\nexists.\nMore info: https://kubernetes.io/docs/concepts/storage/volume-attributes-classes/\n+featureGate=VolumeAttributesClass\n+optional',
      }),
    ),
    volumeMode: Type.Optional(V1PersistentVolumeModeSchema),
    volumeName: Type.Optional(
      Type.String({
        description:
          'volumeName is the binding reference to the PersistentVolume backing this claim.\n+optional',
      }),
    ),
  },
  { ref: 'v1.PersistentVolumeClaimSpec' },
)

export type V1PersistentVolumeClaimSpec = Static<typeof V1PersistentVolumeClaimSpecSchema>

export const V1PersistentVolumeClaimTemplateSchema = Type.Object(
  {
    metadata: Type.Optional(V1ObjectMetaSchema),
    spec: Type.Optional(V1PersistentVolumeClaimSpecSchema),
  },
  { ref: 'v1.PersistentVolumeClaimTemplate' },
)

export type V1PersistentVolumeClaimTemplate = Static<typeof V1PersistentVolumeClaimTemplateSchema>

export const V1EphemeralVolumeSourceSchema = Type.Object(
  { volumeClaimTemplate: Type.Optional(V1PersistentVolumeClaimTemplateSchema) },
  { ref: 'v1.EphemeralVolumeSource' },
)

export type V1EphemeralVolumeSource = Static<typeof V1EphemeralVolumeSourceSchema>

export const V1FCVolumeSourceSchema = Type.Object(
  {
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType is the filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\nTODO: how do we prevent errors in the filesystem from compromising the machine\n+optional',
      }),
    ),
    lun: Type.Optional(
      Type.Integer({ description: 'lun is Optional: FC target lun number\n+optional' }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly is Optional: Defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\n+optional',
      }),
    ),
    targetWWNs: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'targetWWNs is Optional: FC target worldwide names (WWNs)\n+optional\n+listType=atomic',
      }),
    ),
    wwids: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'wwids Optional: FC volume world wide identifiers (wwids)\nEither wwids or combination of targetWWNs and lun must be set, but not both simultaneously.\n+optional\n+listType=atomic',
      }),
    ),
  },
  { ref: 'v1.FCVolumeSource' },
)

export type V1FCVolumeSource = Static<typeof V1FCVolumeSourceSchema>

export const V1FlexVolumeSourceSchema = Type.Object(
  {
    driver: Type.Optional(
      Type.String({ description: 'driver is the name of the driver to use for this volume.' }),
    ),
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType is the filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs". The default filesystem depends on FlexVolume script.\n+optional',
      }),
    ),
    options: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'options is Optional: this field holds extra command options if any.\n+optional',
      }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly is Optional: defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\n+optional',
      }),
    ),
    secretRef: Type.Optional(K8sIoApiCoreV1LocalObjectReferenceSchema),
  },
  { ref: 'v1.FlexVolumeSource' },
)

export type V1FlexVolumeSource = Static<typeof V1FlexVolumeSourceSchema>

export const V1FlockerVolumeSourceSchema = Type.Object(
  {
    datasetName: Type.Optional(
      Type.String({
        description:
          'datasetName is Name of the dataset stored as metadata -> name on the dataset for Flocker\nshould be considered as deprecated\n+optional',
      }),
    ),
    datasetUUID: Type.Optional(
      Type.String({
        description:
          'datasetUUID is the UUID of the dataset. This is unique identifier of a Flocker dataset\n+optional',
      }),
    ),
  },
  { ref: 'v1.FlockerVolumeSource' },
)

export type V1FlockerVolumeSource = Static<typeof V1FlockerVolumeSourceSchema>

export const V1GCEPersistentDiskVolumeSourceSchema = Type.Object(
  {
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType is filesystem type of the volume that you want to mount.\nTip: Ensure that the filesystem type is supported by the host operating system.\nExamples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk\nTODO: how do we prevent errors in the filesystem from compromising the machine\n+optional',
      }),
    ),
    partition: Type.Optional(
      Type.Integer({
        description:
          'partition is the partition in the volume that you want to mount.\nIf omitted, the default is to mount by volume name.\nExamples: For volume /dev/sda1, you specify the partition as "1".\nSimilarly, the volume partition for /dev/sda is "0" (or you can leave the property empty).\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk\n+optional',
      }),
    ),
    pdName: Type.Optional(
      Type.String({
        description:
          'pdName is unique name of the PD resource in GCE. Used to identify the disk in GCE.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk',
      }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly here will force the ReadOnly setting in VolumeMounts.\nDefaults to false.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk\n+optional',
      }),
    ),
  },
  { ref: 'v1.GCEPersistentDiskVolumeSource' },
)

export type V1GCEPersistentDiskVolumeSource = Static<typeof V1GCEPersistentDiskVolumeSourceSchema>

export const V1GitRepoVolumeSourceSchema = Type.Object(
  {
    directory: Type.Optional(
      Type.String({
        description:
          "directory is the target directory name.\nMust not contain or start with '..'.  If '.' is supplied, the volume directory will be the\ngit repository.  Otherwise, if specified, the volume will contain the git repository in\nthe subdirectory with the given name.\n+optional",
      }),
    ),
    repository: Type.Optional(Type.String({ description: 'repository is the URL' })),
    revision: Type.Optional(
      Type.String({
        description: 'revision is the commit hash for the specified revision.\n+optional',
      }),
    ),
  },
  { ref: 'v1.GitRepoVolumeSource' },
)

export type V1GitRepoVolumeSource = Static<typeof V1GitRepoVolumeSourceSchema>

export const V1GlusterfsVolumeSourceSchema = Type.Object(
  {
    endpoints: Type.Optional(
      Type.String({
        description: 'endpoints is the endpoint name that details Glusterfs topology.',
      }),
    ),
    path: Type.Optional(
      Type.String({
        description:
          'path is the Glusterfs volume path.\nMore info: https://examples.k8s.io/volumes/glusterfs/README.md#create-a-pod',
      }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly here will force the Glusterfs volume to be mounted with read-only permissions.\nDefaults to false.\nMore info: https://examples.k8s.io/volumes/glusterfs/README.md#create-a-pod\n+optional',
      }),
    ),
  },
  { ref: 'v1.GlusterfsVolumeSource' },
)

export type V1GlusterfsVolumeSource = Static<typeof V1GlusterfsVolumeSourceSchema>

export const V1HostPathTypeSchema = Type.Union(
  [
    Type.Literal(''),
    Type.Literal('DirectoryOrCreate'),
    Type.Literal('Directory'),
    Type.Literal('FileOrCreate'),
    Type.Literal('File'),
    Type.Literal('Socket'),
    Type.Literal('CharDevice'),
    Type.Literal('BlockDevice'),
  ],
  { ref: 'v1.HostPathType' },
)

export type V1HostPathType = Static<typeof V1HostPathTypeSchema>

export const V1HostPathVolumeSourceSchema = Type.Object(
  {
    path: Type.Optional(
      Type.String({
        description:
          'path of the directory on the host.\nIf the path is a symlink, it will follow the link to the real path.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#hostpath',
      }),
    ),
    type: Type.Optional(V1HostPathTypeSchema),
  },
  { ref: 'v1.HostPathVolumeSource' },
)

export type V1HostPathVolumeSource = Static<typeof V1HostPathVolumeSourceSchema>

export const V1ImageVolumeSourceSchema = Type.Object(
  {
    pullPolicy: Type.Optional(V1PullPolicySchema),
    reference: Type.Optional(
      Type.String({
        description:
          'Required: Image or artifact reference to be used.\nBehaves in the same way as pod.spec.containers[*].image.\nPull secrets will be assembled in the same way as for the container image by looking up node credentials, SA image pull secrets, and pod spec image pull secrets.\nMore info: https://kubernetes.io/docs/concepts/containers/images\nThis field is optional to allow higher level config management to default or override\ncontainer images in workload controllers like Deployments and StatefulSets.\n+optional',
      }),
    ),
  },
  { ref: 'v1.ImageVolumeSource' },
)

export type V1ImageVolumeSource = Static<typeof V1ImageVolumeSourceSchema>

export const V1ISCSIVolumeSourceSchema = Type.Object(
  {
    chapAuthDiscovery: Type.Optional(
      Type.Boolean({
        description:
          'chapAuthDiscovery defines whether support iSCSI Discovery CHAP authentication\n+optional',
      }),
    ),
    chapAuthSession: Type.Optional(
      Type.Boolean({
        description:
          'chapAuthSession defines whether support iSCSI Session CHAP authentication\n+optional',
      }),
    ),
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType is the filesystem type of the volume that you want to mount.\nTip: Ensure that the filesystem type is supported by the host operating system.\nExamples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#iscsi\nTODO: how do we prevent errors in the filesystem from compromising the machine\n+optional',
      }),
    ),
    initiatorName: Type.Optional(
      Type.String({
        description:
          'initiatorName is the custom iSCSI Initiator Name.\nIf initiatorName is specified with iscsiInterface simultaneously, new iSCSI interface\n<target portal>:<volume name> will be created for the connection.\n+optional',
      }),
    ),
    iqn: Type.Optional(Type.String({ description: 'iqn is the target iSCSI Qualified Name.' })),
    iscsiInterface: Type.Optional(
      Type.String({
        description:
          'iscsiInterface is the interface Name that uses an iSCSI transport.\nDefaults to \'default\' (tcp).\n+optional\n+default="default"',
      }),
    ),
    lun: Type.Optional(Type.Integer({ description: 'lun represents iSCSI Target Lun number.' })),
    portals: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'portals is the iSCSI Target Portal List. The portal is either an IP or ip_addr:port if the port\nis other than default (typically TCP ports 860 and 3260).\n+optional\n+listType=atomic',
      }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly here will force the ReadOnly setting in VolumeMounts.\nDefaults to false.\n+optional',
      }),
    ),
    secretRef: Type.Optional(K8sIoApiCoreV1LocalObjectReferenceSchema),
    targetPortal: Type.Optional(
      Type.String({
        description:
          'targetPortal is iSCSI Target Portal. The Portal is either an IP or ip_addr:port if the port\nis other than default (typically TCP ports 860 and 3260).',
      }),
    ),
  },
  { ref: 'v1.ISCSIVolumeSource' },
)

export type V1ISCSIVolumeSource = Static<typeof V1ISCSIVolumeSourceSchema>

export const V1NFSVolumeSourceSchema = Type.Object(
  {
    path: Type.Optional(
      Type.String({
        description:
          'path that is exported by the NFS server.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#nfs',
      }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly here will force the NFS export to be mounted with read-only permissions.\nDefaults to false.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#nfs\n+optional',
      }),
    ),
    server: Type.Optional(
      Type.String({
        description:
          'server is the hostname or IP address of the NFS server.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#nfs',
      }),
    ),
  },
  { ref: 'v1.NFSVolumeSource' },
)

export type V1NFSVolumeSource = Static<typeof V1NFSVolumeSourceSchema>

export const V1PersistentVolumeClaimVolumeSourceSchema = Type.Object(
  {
    claimName: Type.Optional(
      Type.String({
        description:
          'claimName is the name of a PersistentVolumeClaim in the same namespace as the pod using this volume.\nMore info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#persistentvolumeclaims',
      }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly Will force the ReadOnly setting in VolumeMounts.\nDefault false.\n+optional',
      }),
    ),
  },
  { ref: 'v1.PersistentVolumeClaimVolumeSource' },
)

export type V1PersistentVolumeClaimVolumeSource = Static<
  typeof V1PersistentVolumeClaimVolumeSourceSchema
>

export const V1PhotonPersistentDiskVolumeSourceSchema = Type.Object(
  {
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType is the filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.',
      }),
    ),
    pdID: Type.Optional(
      Type.String({
        description: 'pdID is the ID that identifies Photon Controller persistent disk',
      }),
    ),
  },
  { ref: 'v1.PhotonPersistentDiskVolumeSource' },
)

export type V1PhotonPersistentDiskVolumeSource = Static<
  typeof V1PhotonPersistentDiskVolumeSourceSchema
>

export const V1PortworxVolumeSourceSchema = Type.Object(
  {
    fsType: Type.Optional(
      Type.String({
        description:
          'fSType represents the filesystem type to mount\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs". Implicitly inferred to be "ext4" if unspecified.',
      }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\n+optional',
      }),
    ),
    volumeID: Type.Optional(
      Type.String({ description: 'volumeID uniquely identifies a Portworx volume' }),
    ),
  },
  { ref: 'v1.PortworxVolumeSource' },
)

export type V1PortworxVolumeSource = Static<typeof V1PortworxVolumeSourceSchema>

export const V1ClusterTrustBundleProjectionSchema = Type.Object(
  {
    labelSelector: Type.Optional(V1LabelSelectorSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Select a single ClusterTrustBundle by object name.  Mutually-exclusive\nwith signerName and labelSelector.\n+optional',
      }),
    ),
    optional: Type.Optional(
      Type.Boolean({
        description:
          "If true, don't block pod startup if the referenced ClusterTrustBundle(s)\naren't available.  If using name, then the named ClusterTrustBundle is\nallowed not to exist.  If using signerName, then the combination of\nsignerName and labelSelector is allowed to match zero\nClusterTrustBundles.\n+optional",
      }),
    ),
    path: Type.Optional(
      Type.String({ description: 'Relative path from the volume root to write the bundle.' }),
    ),
    signerName: Type.Optional(
      Type.String({
        description:
          'Select all ClusterTrustBundles that match this signer name.\nMutually-exclusive with name.  The contents of all selected\nClusterTrustBundles will be unified and deduplicated.\n+optional',
      }),
    ),
  },
  { ref: 'v1.ClusterTrustBundleProjection' },
)

export type V1ClusterTrustBundleProjection = Static<typeof V1ClusterTrustBundleProjectionSchema>

export const V1ConfigMapProjectionSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(V1KeyToPathSchema, {
        description:
          "items if unspecified, each key-value pair in the Data field of the referenced\nConfigMap will be projected into the volume as a file whose name is the\nkey and content is the value. If specified, the listed keys will be\nprojected into the specified paths, and unlisted keys will not be\npresent. If a key is specified which is not present in the ConfigMap,\nthe volume setup will error unless it is marked optional. Paths must be\nrelative and may not contain the '..' path or start with '..'.\n+optional\n+listType=atomic",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
      }),
    ),
    optional: Type.Optional(
      Type.Boolean({
        description:
          'optional specify whether the ConfigMap or its keys must be defined\n+optional',
      }),
    ),
  },
  { ref: 'v1.ConfigMapProjection' },
)

export type V1ConfigMapProjection = Static<typeof V1ConfigMapProjectionSchema>

export const V1DownwardAPIProjectionSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(V1DownwardAPIVolumeFileSchema, {
        description: 'Items is a list of DownwardAPIVolume file\n+optional\n+listType=atomic',
      }),
    ),
  },
  { ref: 'v1.DownwardAPIProjection' },
)

export type V1DownwardAPIProjection = Static<typeof V1DownwardAPIProjectionSchema>

export const V1PodCertificateProjectionSchema = Type.Object(
  {
    certificateChainPath: Type.Optional(
      Type.String({
        description:
          'Write the certificate chain at this path in the projected volume.\n\nMost applications should use credentialBundlePath.  When using keyPath\nand certificateChainPath, your application needs to check that the key\nand leaf certificate are consistent, because it is possible to read the\nfiles mid-rotation.\n\n+optional',
      }),
    ),
    credentialBundlePath: Type.Optional(
      Type.String({
        description:
          "Write the credential bundle at this path in the projected volume.\n\nThe credential bundle is a single file that contains multiple PEM blocks.\nThe first PEM block is a PRIVATE KEY block, containing a PKCS#8 private\nkey.\n\nThe remaining blocks are CERTIFICATE blocks, containing the issued\ncertificate chain from the signer (leaf and any intermediates).\n\nUsing credentialBundlePath lets your Pod's application code make a single\natomic read that retrieves a consistent key and certificate chain.  If you\nproject them to separate files, your application code will need to\nadditionally check that the leaf certificate was issued to the key.\n\n+optional",
      }),
    ),
    keyPath: Type.Optional(
      Type.String({
        description:
          'Write the key at this path in the projected volume.\n\nMost applications should use credentialBundlePath.  When using keyPath\nand certificateChainPath, your application needs to check that the key\nand leaf certificate are consistent, because it is possible to read the\nfiles mid-rotation.\n\n+optional',
      }),
    ),
    keyType: Type.Optional(
      Type.String({
        description:
          'The type of keypair Kubelet will generate for the pod.\n\nValid values are "RSA3072", "RSA4096", "ECDSAP256", "ECDSAP384",\n"ECDSAP521", and "ED25519".\n\n+required',
      }),
    ),
    maxExpirationSeconds: Type.Optional(
      Type.Integer({
        description:
          'maxExpirationSeconds is the maximum lifetime permitted for the\ncertificate.\n\nKubelet copies this value verbatim into the PodCertificateRequests it\ngenerates for this projection.\n\nIf omitted, kube-apiserver will set it to 86400(24 hours). kube-apiserver\nwill reject values shorter than 3600 (1 hour).  The maximum allowable\nvalue is 7862400 (91 days).\n\nThe signer implementation is then free to issue a certificate with any\nlifetime *shorter* than MaxExpirationSeconds, but no shorter than 3600\nseconds (1 hour).  This constraint is enforced by kube-apiserver.\n`kubernetes.io` signers will never issue certificates with a lifetime\nlonger than 24 hours.\n\n+optional',
      }),
    ),
    signerName: Type.Optional(
      Type.String({
        description: "Kubelet's generated CSRs will be addressed to this signer.\n\n+required",
      }),
    ),
    userAnnotations: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'userAnnotations allow pod authors to pass additional information to\nthe signer implementation.  Kubernetes does not restrict or validate this\nmetadata in any way.\n\nThese values are copied verbatim into the `spec.unverifiedUserAnnotations` field of\nthe PodCertificateRequest objects that Kubelet creates.\n\nEntries are subject to the same validation as object metadata annotations,\nwith the addition that all keys must be domain-prefixed. No restrictions\nare placed on values, except an overall size limitation on the entire field.\n\nSigners should document the keys and values they support. Signers should\ndeny requests that contain keys they do not recognize.',
      }),
    ),
  },
  { ref: 'v1.PodCertificateProjection' },
)

export type V1PodCertificateProjection = Static<typeof V1PodCertificateProjectionSchema>

export const V1SecretProjectionSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(V1KeyToPathSchema, {
        description:
          "items if unspecified, each key-value pair in the Data field of the referenced\nSecret will be projected into the volume as a file whose name is the\nkey and content is the value. If specified, the listed keys will be\nprojected into the specified paths, and unlisted keys will not be\npresent. If a key is specified which is not present in the Secret,\nthe volume setup will error unless it is marked optional. Paths must be\nrelative and may not contain the '..' path or start with '..'.\n+optional\n+listType=atomic",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
      }),
    ),
    optional: Type.Optional(
      Type.Boolean({
        description:
          'optional field specify whether the Secret or its key must be defined\n+optional',
      }),
    ),
  },
  { ref: 'v1.SecretProjection' },
)

export type V1SecretProjection = Static<typeof V1SecretProjectionSchema>

export const V1ServiceAccountTokenProjectionSchema = Type.Object(
  {
    audience: Type.Optional(
      Type.String({
        description:
          'audience is the intended audience of the token. A recipient of a token\nmust identify itself with an identifier specified in the audience of the\ntoken, and otherwise should reject the token. The audience defaults to the\nidentifier of the apiserver.\n+optional',
      }),
    ),
    expirationSeconds: Type.Optional(
      Type.Integer({
        description:
          'expirationSeconds is the requested duration of validity of the service\naccount token. As the token approaches expiration, the kubelet volume\nplugin will proactively rotate the service account token. The kubelet will\nstart trying to rotate the token if the token is older than 80 percent of\nits time to live or if the token is older than 24 hours.Defaults to 1 hour\nand must be at least 10 minutes.\n+optional',
      }),
    ),
    path: Type.Optional(
      Type.String({
        description:
          'path is the path relative to the mount point of the file to project the\ntoken into.',
      }),
    ),
  },
  { ref: 'v1.ServiceAccountTokenProjection' },
)

export type V1ServiceAccountTokenProjection = Static<typeof V1ServiceAccountTokenProjectionSchema>

export const V1VolumeProjectionSchema = Type.Object(
  {
    clusterTrustBundle: Type.Optional(V1ClusterTrustBundleProjectionSchema),
    configMap: Type.Optional(V1ConfigMapProjectionSchema),
    downwardAPI: Type.Optional(V1DownwardAPIProjectionSchema),
    podCertificate: Type.Optional(V1PodCertificateProjectionSchema),
    secret: Type.Optional(V1SecretProjectionSchema),
    serviceAccountToken: Type.Optional(V1ServiceAccountTokenProjectionSchema),
  },
  { ref: 'v1.VolumeProjection' },
)

export type V1VolumeProjection = Static<typeof V1VolumeProjectionSchema>

export const V1ProjectedVolumeSourceSchema = Type.Object(
  {
    defaultMode: Type.Optional(
      Type.Integer({
        description:
          'defaultMode are the mode bits used to set permissions on created files by default.\nMust be an octal value between 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values for mode bits.\nDirectories within the path are not affected by this setting.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set.\n+optional',
      }),
    ),
    sources: Type.Optional(
      Type.Array(V1VolumeProjectionSchema, {
        description:
          'sources is the list of volume projections. Each entry in this list\nhandles one source.\n+optional\n+listType=atomic',
      }),
    ),
  },
  { ref: 'v1.ProjectedVolumeSource' },
)

export type V1ProjectedVolumeSource = Static<typeof V1ProjectedVolumeSourceSchema>

export const V1QuobyteVolumeSourceSchema = Type.Object(
  {
    group: Type.Optional(
      Type.String({ description: 'group to map volume access to\nDefault is no group\n+optional' }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly here will force the Quobyte volume to be mounted with read-only permissions.\nDefaults to false.\n+optional',
      }),
    ),
    registry: Type.Optional(
      Type.String({
        description:
          'registry represents a single or multiple Quobyte Registry services\nspecified as a string as host:port pair (multiple entries are separated with commas)\nwhich acts as the central registry for volumes',
      }),
    ),
    tenant: Type.Optional(
      Type.String({
        description:
          'tenant owning the given Quobyte volume in the Backend\nUsed with dynamically provisioned Quobyte volumes, value is set by the plugin\n+optional',
      }),
    ),
    user: Type.Optional(
      Type.String({
        description: 'user to map volume access to\nDefaults to serivceaccount user\n+optional',
      }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'volume is a string that references an already created Quobyte volume by name.',
      }),
    ),
  },
  { ref: 'v1.QuobyteVolumeSource' },
)

export type V1QuobyteVolumeSource = Static<typeof V1QuobyteVolumeSourceSchema>

export const V1RBDVolumeSourceSchema = Type.Object(
  {
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType is the filesystem type of the volume that you want to mount.\nTip: Ensure that the filesystem type is supported by the host operating system.\nExamples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#rbd\nTODO: how do we prevent errors in the filesystem from compromising the machine\n+optional',
      }),
    ),
    image: Type.Optional(
      Type.String({
        description:
          'image is the rados image name.\nMore info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
      }),
    ),
    keyring: Type.Optional(
      Type.String({
        description:
          'keyring is the path to key ring for RBDUser.\nDefault is /etc/ceph/keyring.\nMore info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it\n+optional\n+default="/etc/ceph/keyring"',
      }),
    ),
    monitors: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'monitors is a collection of Ceph monitors.\nMore info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it\n+listType=atomic',
      }),
    ),
    pool: Type.Optional(
      Type.String({
        description:
          'pool is the rados pool name.\nDefault is rbd.\nMore info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it\n+optional\n+default="rbd"',
      }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly here will force the ReadOnly setting in VolumeMounts.\nDefaults to false.\nMore info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it\n+optional',
      }),
    ),
    secretRef: Type.Optional(K8sIoApiCoreV1LocalObjectReferenceSchema),
    user: Type.Optional(
      Type.String({
        description:
          'user is the rados user name.\nDefault is admin.\nMore info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it\n+optional\n+default="admin"',
      }),
    ),
  },
  { ref: 'v1.RBDVolumeSource' },
)

export type V1RBDVolumeSource = Static<typeof V1RBDVolumeSourceSchema>

export const V1ScaleIOVolumeSourceSchema = Type.Object(
  {
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType is the filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs".\nDefault is "xfs".\n+optional\n+default="xfs"',
      }),
    ),
    gateway: Type.Optional(
      Type.String({ description: 'gateway is the host address of the ScaleIO API Gateway.' }),
    ),
    protectionDomain: Type.Optional(
      Type.String({
        description:
          'protectionDomain is the name of the ScaleIO Protection Domain for the configured storage.\n+optional',
      }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly Defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\n+optional',
      }),
    ),
    secretRef: Type.Optional(K8sIoApiCoreV1LocalObjectReferenceSchema),
    sslEnabled: Type.Optional(
      Type.Boolean({
        description:
          'sslEnabled Flag enable/disable SSL communication with Gateway, default false\n+optional',
      }),
    ),
    storageMode: Type.Optional(
      Type.String({
        description:
          'storageMode indicates whether the storage for a volume should be ThickProvisioned or ThinProvisioned.\nDefault is ThinProvisioned.\n+optional\n+default="ThinProvisioned"',
      }),
    ),
    storagePool: Type.Optional(
      Type.String({
        description:
          'storagePool is the ScaleIO Storage Pool associated with the protection domain.\n+optional',
      }),
    ),
    system: Type.Optional(
      Type.String({
        description: 'system is the name of the storage system as configured in ScaleIO.',
      }),
    ),
    volumeName: Type.Optional(
      Type.String({
        description:
          'volumeName is the name of a volume already created in the ScaleIO system\nthat is associated with this volume source.',
      }),
    ),
  },
  { ref: 'v1.ScaleIOVolumeSource' },
)

export type V1ScaleIOVolumeSource = Static<typeof V1ScaleIOVolumeSourceSchema>

export const V1SecretVolumeSourceSchema = Type.Object(
  {
    defaultMode: Type.Optional(
      Type.Integer({
        description:
          'defaultMode is Optional: mode bits used to set permissions on created files by default.\nMust be an octal value between 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values\nfor mode bits. Defaults to 0644.\nDirectories within the path are not affected by this setting.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set.\n+optional',
      }),
    ),
    items: Type.Optional(
      Type.Array(V1KeyToPathSchema, {
        description:
          "items If unspecified, each key-value pair in the Data field of the referenced\nSecret will be projected into the volume as a file whose name is the\nkey and content is the value. If specified, the listed keys will be\nprojected into the specified paths, and unlisted keys will not be\npresent. If a key is specified which is not present in the Secret,\nthe volume setup will error unless it is marked optional. Paths must be\nrelative and may not contain the '..' path or start with '..'.\n+optional\n+listType=atomic",
      }),
    ),
    optional: Type.Optional(
      Type.Boolean({
        description:
          'optional field specify whether the Secret or its keys must be defined\n+optional',
      }),
    ),
    secretName: Type.Optional(
      Type.String({
        description:
          "secretName is the name of the secret in the pod's namespace to use.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#secret\n+optional",
      }),
    ),
  },
  { ref: 'v1.SecretVolumeSource' },
)

export type V1SecretVolumeSource = Static<typeof V1SecretVolumeSourceSchema>

export const V1StorageOSVolumeSourceSchema = Type.Object(
  {
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType is the filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\n+optional',
      }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\n+optional',
      }),
    ),
    secretRef: Type.Optional(K8sIoApiCoreV1LocalObjectReferenceSchema),
    volumeName: Type.Optional(
      Type.String({
        description:
          'volumeName is the human-readable name of the StorageOS volume.  Volume\nnames are only unique within a namespace.',
      }),
    ),
    volumeNamespace: Type.Optional(
      Type.String({
        description:
          'volumeNamespace specifies the scope of the volume within StorageOS.  If no\nnamespace is specified then the Pod\'s namespace will be used.  This allows the\nKubernetes name scoping to be mirrored within StorageOS for tighter integration.\nSet VolumeName to any name to override the default behaviour.\nSet to "default" if you are not using namespaces within StorageOS.\nNamespaces that do not pre-exist within StorageOS will be created.\n+optional',
      }),
    ),
  },
  { ref: 'v1.StorageOSVolumeSource' },
)

export type V1StorageOSVolumeSource = Static<typeof V1StorageOSVolumeSourceSchema>

export const V1VsphereVirtualDiskVolumeSourceSchema = Type.Object(
  {
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType is filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\n+optional',
      }),
    ),
    storagePolicyID: Type.Optional(
      Type.String({
        description:
          'storagePolicyID is the storage Policy Based Management (SPBM) profile ID associated with the StoragePolicyName.\n+optional',
      }),
    ),
    storagePolicyName: Type.Optional(
      Type.String({
        description:
          'storagePolicyName is the storage Policy Based Management (SPBM) profile name.\n+optional',
      }),
    ),
    volumePath: Type.Optional(
      Type.String({ description: 'volumePath is the path that identifies vSphere volume vmdk' }),
    ),
  },
  { ref: 'v1.VsphereVirtualDiskVolumeSource' },
)

export type V1VsphereVirtualDiskVolumeSource = Static<typeof V1VsphereVirtualDiskVolumeSourceSchema>

export const V1VolumeSchema = Type.Object(
  {
    awsElasticBlockStore: Type.Optional(V1AWSElasticBlockStoreVolumeSourceSchema),
    azureDisk: Type.Optional(V1AzureDiskVolumeSourceSchema),
    azureFile: Type.Optional(V1AzureFileVolumeSourceSchema),
    cephfs: Type.Optional(V1CephFSVolumeSourceSchema),
    cinder: Type.Optional(V1CinderVolumeSourceSchema),
    configMap: Type.Optional(V1ConfigMapVolumeSourceSchema),
    csi: Type.Optional(V1CSIVolumeSourceSchema),
    downwardAPI: Type.Optional(V1DownwardAPIVolumeSourceSchema),
    emptyDir: Type.Optional(V1EmptyDirVolumeSourceSchema),
    ephemeral: Type.Optional(V1EphemeralVolumeSourceSchema),
    fc: Type.Optional(V1FCVolumeSourceSchema),
    flexVolume: Type.Optional(V1FlexVolumeSourceSchema),
    flocker: Type.Optional(V1FlockerVolumeSourceSchema),
    gcePersistentDisk: Type.Optional(V1GCEPersistentDiskVolumeSourceSchema),
    gitRepo: Type.Optional(V1GitRepoVolumeSourceSchema),
    glusterfs: Type.Optional(V1GlusterfsVolumeSourceSchema),
    hostPath: Type.Optional(V1HostPathVolumeSourceSchema),
    image: Type.Optional(V1ImageVolumeSourceSchema),
    iscsi: Type.Optional(V1ISCSIVolumeSourceSchema),
    name: Type.Optional(
      Type.String({
        description:
          'name of the volume.\nMust be a DNS_LABEL and unique within the pod.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
      }),
    ),
    nfs: Type.Optional(V1NFSVolumeSourceSchema),
    persistentVolumeClaim: Type.Optional(V1PersistentVolumeClaimVolumeSourceSchema),
    photonPersistentDisk: Type.Optional(V1PhotonPersistentDiskVolumeSourceSchema),
    portworxVolume: Type.Optional(V1PortworxVolumeSourceSchema),
    projected: Type.Optional(V1ProjectedVolumeSourceSchema),
    quobyte: Type.Optional(V1QuobyteVolumeSourceSchema),
    rbd: Type.Optional(V1RBDVolumeSourceSchema),
    scaleIO: Type.Optional(V1ScaleIOVolumeSourceSchema),
    secret: Type.Optional(V1SecretVolumeSourceSchema),
    storageos: Type.Optional(V1StorageOSVolumeSourceSchema),
    vsphereVolume: Type.Optional(V1VsphereVirtualDiskVolumeSourceSchema),
  },
  { ref: 'v1.Volume' },
)

export type V1Volume = Static<typeof V1VolumeSchema>

export const V1WorkloadReferenceSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          "Name defines the name of the Workload object this Pod belongs to.\nWorkload must be in the same namespace as the Pod.\nIf it doesn't match any existing Workload, the Pod will remain unschedulable\nuntil a Workload object is created and observed by the kube-scheduler.\nIt must be a DNS subdomain.\n\n+required",
      }),
    ),
    podGroup: Type.Optional(
      Type.String({
        description:
          "PodGroup is the name of the PodGroup within the Workload that this Pod\nbelongs to. If it doesn't match any existing PodGroup within the Workload,\nthe Pod will remain unschedulable until the Workload object is recreated\nand observed by the kube-scheduler. It must be a DNS label.\n\n+required",
      }),
    ),
    podGroupReplicaKey: Type.Optional(
      Type.String({
        description:
          'PodGroupReplicaKey specifies the replica key of the PodGroup to which this\nPod belongs. It is used to distinguish pods belonging to different replicas\nof the same pod group. The pod group policy is applied separately to each replica.\nWhen set, it must be a DNS label.\n\n+optional',
      }),
    ),
  },
  { ref: 'v1.WorkloadReference' },
)

export type V1WorkloadReference = Static<typeof V1WorkloadReferenceSchema>

export const V1PodSpecSchema = Type.Object(
  {
    activeDeadlineSeconds: Type.Optional(
      Type.Integer({
        description:
          'Optional duration in seconds the pod may be active on the node relative to\nStartTime before the system will actively try to mark it failed and kill associated containers.\nValue must be a positive integer.\n+optional',
      }),
    ),
    affinity: Type.Optional(V1AffinitySchema),
    automountServiceAccountToken: Type.Optional(
      Type.Boolean({
        description:
          'AutomountServiceAccountToken indicates whether a service account token should be automatically mounted.\n+optional',
      }),
    ),
    containers: Type.Optional(
      Type.Array(V1ContainerSchema, {
        description:
          'List of containers belonging to the pod.\nContainers cannot currently be added or removed.\nThere must be at least one container in a Pod.\nCannot be updated.\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name',
      }),
    ),
    dnsConfig: Type.Optional(V1PodDNSConfigSchema),
    dnsPolicy: Type.Optional(V1DNSPolicySchema),
    enableServiceLinks: Type.Optional(
      Type.Boolean({
        description:
          "EnableServiceLinks indicates whether information about services should be injected into pod's\nenvironment variables, matching the syntax of Docker links.\nOptional: Defaults to true.\n+optional",
      }),
    ),
    ephemeralContainers: Type.Optional(
      Type.Array(V1EphemeralContainerSchema, {
        description:
          "List of ephemeral containers run in this pod. Ephemeral containers may be run in an existing\npod to perform user-initiated actions such as debugging. This list cannot be specified when\ncreating a pod, and it cannot be modified by updating the pod spec. In order to add an\nephemeral container to an existing pod, use the pod's ephemeralcontainers subresource.\n+optional\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name",
      }),
    ),
    hostAliases: Type.Optional(
      Type.Array(V1HostAliasSchema, {
        description:
          "HostAliases is an optional list of hosts and IPs that will be injected into the pod's hosts\nfile if specified.\n+optional\n+patchMergeKey=ip\n+patchStrategy=merge\n+listType=map\n+listMapKey=ip",
      }),
    ),
    hostIPC: Type.Optional(
      Type.Boolean({
        description:
          "Use the host's ipc namespace.\nOptional: Default to false.\n+k8s:conversion-gen=false\n+optional",
      }),
    ),
    hostNetwork: Type.Optional(
      Type.Boolean({
        description:
          "Host networking requested for this pod. Use the host's network namespace.\nWhen using HostNetwork you should specify ports so the scheduler is aware.\nWhen `hostNetwork` is true, specified `hostPort` fields in port definitions must match `containerPort`,\nand unspecified `hostPort` fields in port definitions are defaulted to match `containerPort`.\nDefault to false.\n+k8s:conversion-gen=false\n+optional",
      }),
    ),
    hostPID: Type.Optional(
      Type.Boolean({
        description:
          "Use the host's pid namespace.\nOptional: Default to false.\n+k8s:conversion-gen=false\n+optional",
      }),
    ),
    hostUsers: Type.Optional(
      Type.Boolean({
        description:
          "Use the host's user namespace.\nOptional: Default to true.\nIf set to true or not present, the pod will be run in the host user namespace, useful\nfor when the pod needs a feature only available to the host user namespace, such as\nloading a kernel module with CAP_SYS_MODULE.\nWhen set to false, a new userns is created for the pod. Setting false is useful for\nmitigating container breakout vulnerabilities even allowing users to run their\ncontainers as root without actually having root privileges on the host.\nThis field is alpha-level and is only honored by servers that enable the UserNamespacesSupport feature.\n+k8s:conversion-gen=false\n+optional",
      }),
    ),
    hostname: Type.Optional(
      Type.String({
        description:
          "Specifies the hostname of the Pod\nIf not specified, the pod's hostname will be set to a system-defined value.\n+optional",
      }),
    ),
    hostnameOverride: Type.Optional(
      Type.String({
        description:
          "HostnameOverride specifies an explicit override for the pod's hostname as perceived by the pod.\nThis field only specifies the pod's hostname and does not affect its DNS records.\nWhen this field is set to a non-empty string:\n- It takes precedence over the values set in `hostname` and `subdomain`.\n- The Pod's hostname will be set to this value.\n- `setHostnameAsFQDN` must be nil or set to false.\n- `hostNetwork` must be set to false.\n\nThis field must be a valid DNS subdomain as defined in RFC 1123 and contain at most 64 characters.\nRequires the HostnameOverride feature gate to be enabled.\n\n+featureGate=HostnameOverride\n+optional",
      }),
    ),
    imagePullSecrets: Type.Optional(
      Type.Array(K8sIoApiCoreV1LocalObjectReferenceSchema, {
        description:
          'ImagePullSecrets is an optional list of references to secrets in the same namespace to use for pulling any of the images used by this PodSpec.\nIf specified, these secrets will be passed to individual puller implementations for them to use.\nMore info: https://kubernetes.io/docs/concepts/containers/images#specifying-imagepullsecrets-on-a-pod\n+optional\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name',
      }),
    ),
    initContainers: Type.Optional(
      Type.Array(V1ContainerSchema, {
        description:
          'List of initialization containers belonging to the pod.\nInit containers are executed in order prior to containers being started. If any\ninit container fails, the pod is considered to have failed and is handled according\nto its restartPolicy. The name for an init container or normal container must be\nunique among all containers.\nInit containers may not have Lifecycle actions, Readiness probes, Liveness probes, or Startup probes.\nThe resourceRequirements of an init container are taken into account during scheduling\nby finding the highest request/limit for each resource type, and then using the max of\nthat value or the sum of the normal containers. Limits are applied to init containers\nin a similar fashion.\nInit containers cannot currently be added or removed.\nCannot be updated.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/init-containers/\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name',
      }),
    ),
    nodeName: Type.Optional(
      Type.String({
        description:
          'NodeName indicates in which node this pod is scheduled.\nIf empty, this pod is a candidate for scheduling by the scheduler defined in schedulerName.\nOnce this field is set, the kubelet for this node becomes responsible for the lifecycle of this pod.\nThis field should not be used to express a desire for the pod to be scheduled on a specific node.\nhttps://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#nodename\n+optional',
      }),
    ),
    nodeSelector: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          "NodeSelector is a selector which must be true for the pod to fit on a node.\nSelector which must match a node's labels for the pod to be scheduled on that node.\nMore info: https://kubernetes.io/docs/concepts/configuration/assign-pod-node/\n+optional\n+mapType=atomic",
      }),
    ),
    os: Type.Optional(V1PodOSSchema),
    overhead: Type.Optional(V1ResourceListSchema),
    preemptionPolicy: Type.Optional(V1PreemptionPolicySchema),
    priority: Type.Optional(
      Type.Integer({
        description:
          'The priority value. Various system components use this field to find the\npriority of the pod. When Priority Admission Controller is enabled, it\nprevents users from setting this field. The admission controller populates\nthis field from PriorityClassName.\nThe higher the value, the higher the priority.\n+optional',
      }),
    ),
    priorityClassName: Type.Optional(
      Type.String({
        description:
          'If specified, indicates the pod\'s priority. "system-node-critical" and\n"system-cluster-critical" are two special keywords which indicate the\nhighest priorities with the former being the highest priority. Any other\nname must be defined by creating a PriorityClass object with that name.\nIf not specified, the pod priority will be default or zero if there is no\ndefault.\n+optional',
      }),
    ),
    readinessGates: Type.Optional(
      Type.Array(V1PodReadinessGateSchema, {
        description:
          'If specified, all readiness gates will be evaluated for pod readiness.\nA pod is ready when all its containers are ready AND\nall conditions specified in the readiness gates have status equal to "True"\nMore info: https://git.k8s.io/enhancements/keps/sig-network/580-pod-readiness-gates\n+optional\n+listType=atomic',
      }),
    ),
    resourceClaims: Type.Optional(
      Type.Array(V1PodResourceClaimSchema, {
        description:
          'ResourceClaims defines which ResourceClaims must be allocated\nand reserved before the Pod is allowed to start. The resources\nwill be made available to those containers which consume them\nby name.\n\nThis is a stable field but requires that the\nDynamicResourceAllocation feature gate is enabled.\n\nThis field is immutable.\n\n+patchMergeKey=name\n+patchStrategy=merge,retainKeys\n+listType=map\n+listMapKey=name\n+featureGate=DynamicResourceAllocation\n+optional',
      }),
    ),
    resources: Type.Optional(V1ResourceRequirementsSchema),
    restartPolicy: Type.Optional(V1RestartPolicySchema),
    runtimeClassName: Type.Optional(
      Type.String({
        description:
          'RuntimeClassName refers to a RuntimeClass object in the node.k8s.io group, which should be used\nto run this pod.  If no RuntimeClass resource matches the named class, the pod will not be run.\nIf unset or empty, the "legacy" RuntimeClass will be used, which is an implicit class with an\nempty definition that uses the default runtime handler.\nMore info: https://git.k8s.io/enhancements/keps/sig-node/585-runtime-class\n+optional',
      }),
    ),
    schedulerName: Type.Optional(
      Type.String({
        description:
          'If specified, the pod will be dispatched by specified scheduler.\nIf not specified, the pod will be dispatched by default scheduler.\n+optional',
      }),
    ),
    schedulingGates: Type.Optional(
      Type.Array(V1PodSchedulingGateSchema, {
        description:
          'SchedulingGates is an opaque list of values that if specified will block scheduling the pod.\nIf schedulingGates is not empty, the pod will stay in the SchedulingGated state and the\nscheduler will not attempt to schedule the pod.\n\nSchedulingGates can only be set at pod creation time, and be removed only afterwards.\n\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name\n+optional',
      }),
    ),
    securityContext: Type.Optional(V1PodSecurityContextSchema),
    serviceAccount: Type.Optional(
      Type.String({
        description:
          'DeprecatedServiceAccount is a deprecated alias for ServiceAccountName.\nDeprecated: Use serviceAccountName instead.\n+k8s:conversion-gen=false\n+optional',
      }),
    ),
    serviceAccountName: Type.Optional(
      Type.String({
        description:
          'ServiceAccountName is the name of the ServiceAccount to use to run this pod.\nMore info: https://kubernetes.io/docs/tasks/configure-pod-container/configure-service-account/\n+optional',
      }),
    ),
    setHostnameAsFQDN: Type.Optional(
      Type.Boolean({
        description:
          "If true the pod's hostname will be configured as the pod's FQDN, rather than the leaf name (the default).\nIn Linux containers, this means setting the FQDN in the hostname field of the kernel (the nodename field of struct utsname).\nIn Windows containers, this means setting the registry value of hostname for the registry key HKEY_LOCAL_MACHINE\\\\SYSTEM\\\\CurrentControlSet\\\\Services\\\\Tcpip\\\\Parameters to FQDN.\nIf a pod does not have FQDN, this has no effect.\nDefault to false.\n+optional",
      }),
    ),
    shareProcessNamespace: Type.Optional(
      Type.Boolean({
        description:
          'Share a single process namespace between all of the containers in a pod.\nWhen this is set containers will be able to view and signal processes from other containers\nin the same pod, and the first process in each container will not be assigned PID 1.\nHostPID and ShareProcessNamespace cannot both be set.\nOptional: Default to false.\n+k8s:conversion-gen=false\n+optional',
      }),
    ),
    subdomain: Type.Optional(
      Type.String({
        description:
          'If specified, the fully qualified Pod hostname will be "<hostname>.<subdomain>.<pod namespace>.svc.<cluster domain>".\nIf not specified, the pod will not have a domainname at all.\n+optional',
      }),
    ),
    terminationGracePeriodSeconds: Type.Optional(
      Type.Integer({
        description:
          'Optional duration in seconds the pod needs to terminate gracefully. May be decreased in delete request.\nValue must be non-negative integer. The value zero indicates stop immediately via\nthe kill signal (no opportunity to shut down).\nIf this value is nil, the default grace period will be used instead.\nThe grace period is the duration in seconds after the processes running in the pod are sent\na termination signal and the time when the processes are forcibly halted with a kill signal.\nSet this value longer than the expected cleanup time for your process.\nDefaults to 30 seconds.\n+optional',
      }),
    ),
    tolerations: Type.Optional(
      Type.Array(V1TolerationSchema, {
        description: "If specified, the pod's tolerations.\n+optional\n+listType=atomic",
      }),
    ),
    topologySpreadConstraints: Type.Optional(
      Type.Array(V1TopologySpreadConstraintSchema, {
        description:
          'TopologySpreadConstraints describes how a group of pods ought to spread across topology\ndomains. Scheduler will schedule pods in a way which abides by the constraints.\nAll topologySpreadConstraints are ANDed.\n+optional\n+patchMergeKey=topologyKey\n+patchStrategy=merge\n+listType=map\n+listMapKey=topologyKey\n+listMapKey=whenUnsatisfiable',
      }),
    ),
    volumes: Type.Optional(
      Type.Array(V1VolumeSchema, {
        description:
          'List of volumes that can be mounted by containers belonging to the pod.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes\n+optional\n+patchMergeKey=name\n+patchStrategy=merge,retainKeys\n+listType=map\n+listMapKey=name',
      }),
    ),
    workloadRef: Type.Optional(V1WorkloadReferenceSchema),
  },
  { ref: 'v1.PodSpec' },
)

export type V1PodSpec = Static<typeof V1PodSpecSchema>

export const V1PodTemplateSpecSchema = Type.Object(
  { metadata: Type.Optional(V1ObjectMetaSchema), spec: Type.Optional(V1PodSpecSchema) },
  { ref: 'v1.PodTemplateSpec' },
)

export type V1PodTemplateSpec = Static<typeof V1PodTemplateSpecSchema>

export const V1DeploymentSpecSchema = Type.Object(
  {
    minReadySeconds: Type.Optional(
      Type.Integer({
        description:
          'Minimum number of seconds for which a newly created pod should be ready\nwithout any of its container crashing, for it to be considered available.\nDefaults to 0 (pod will be considered available as soon as it is ready)\n+optional',
      }),
    ),
    paused: Type.Optional(
      Type.Boolean({ description: 'Indicates that the deployment is paused.\n+optional' }),
    ),
    progressDeadlineSeconds: Type.Optional(
      Type.Integer({
        description:
          'The maximum time in seconds for a deployment to make progress before it\nis considered to be failed. The deployment controller will continue to\nprocess failed deployments and a condition with a ProgressDeadlineExceeded\nreason will be surfaced in the deployment status. Note that progress will\nnot be estimated during the time a deployment is paused. Defaults to 600s.',
      }),
    ),
    replicas: Type.Optional(
      Type.Integer({
        description:
          'Number of desired pods. This is a pointer to distinguish between explicit\nzero and not specified. Defaults to 1.\n+optional',
      }),
    ),
    revisionHistoryLimit: Type.Optional(
      Type.Integer({
        description:
          'The number of old ReplicaSets to retain to allow rollback.\nThis is a pointer to distinguish between explicit zero and not specified.\nDefaults to 10.\n+optional',
      }),
    ),
    selector: Type.Optional(V1LabelSelectorSchema),
    strategy: Type.Optional(V1DeploymentStrategySchema),
    template: Type.Optional(V1PodTemplateSpecSchema),
  },
  { ref: 'v1.DeploymentSpec' },
)

export type V1DeploymentSpec = Static<typeof V1DeploymentSpecSchema>

export const V1DeploymentConditionTypeSchema = Type.Union(
  [Type.Literal('Available'), Type.Literal('Progressing'), Type.Literal('ReplicaFailure')],
  { ref: 'v1.DeploymentConditionType' },
)

export type V1DeploymentConditionType = Static<typeof V1DeploymentConditionTypeSchema>

export const V1DeploymentConditionSchema = Type.Object(
  {
    lastTransitionTime: Type.Optional(
      Type.String({
        description: 'Last time the condition transitioned from one status to another.',
      }),
    ),
    lastUpdateTime: Type.Optional(
      Type.String({ description: 'The last time this condition was updated.' }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A human readable message indicating details about the transition.',
      }),
    ),
    reason: Type.Optional(
      Type.String({ description: "The reason for the condition's last transition." }),
    ),
    status: Type.Optional(K8sIoApiCoreV1ConditionStatusSchema),
    type: Type.Optional(V1DeploymentConditionTypeSchema),
  },
  { ref: 'v1.DeploymentCondition' },
)

export type V1DeploymentCondition = Static<typeof V1DeploymentConditionSchema>

export const V1DeploymentStatusSchema = Type.Object(
  {
    availableReplicas: Type.Optional(
      Type.Integer({
        description:
          'Total number of available non-terminating pods (ready for at least minReadySeconds) targeted by this deployment.\n+optional',
      }),
    ),
    collisionCount: Type.Optional(
      Type.Integer({
        description:
          'Count of hash collisions for the Deployment. The Deployment controller uses this\nfield as a collision avoidance mechanism when it needs to create the name for the\nnewest ReplicaSet.\n+optional',
      }),
    ),
    conditions: Type.Optional(
      Type.Array(V1DeploymentConditionSchema, {
        description:
          "Represents the latest available observations of a deployment's current state.\n+patchMergeKey=type\n+patchStrategy=merge\n+listType=map\n+listMapKey=type",
      }),
    ),
    observedGeneration: Type.Optional(
      Type.Integer({
        description: 'The generation observed by the deployment controller.\n+optional',
      }),
    ),
    readyReplicas: Type.Optional(
      Type.Integer({
        description:
          'Total number of non-terminating pods targeted by this Deployment with a Ready Condition.\n+optional',
      }),
    ),
    replicas: Type.Optional(
      Type.Integer({
        description:
          'Total number of non-terminating pods targeted by this deployment (their labels match the selector).\n+optional',
      }),
    ),
    terminatingReplicas: Type.Optional(
      Type.Integer({
        description:
          'Total number of terminating pods targeted by this deployment. Terminating pods have a non-null\n.metadata.deletionTimestamp and have not yet reached the Failed or Succeeded .status.phase.\n\nThis is a beta field and requires enabling DeploymentReplicaSetTerminatingReplicas feature (enabled by default).\n+optional',
      }),
    ),
    unavailableReplicas: Type.Optional(
      Type.Integer({
        description:
          'Total number of unavailable pods targeted by this deployment. This is the total number of\npods that are still required for the deployment to have 100% available capacity. They may\neither be pods that are running but not yet available or pods that still have not been created.\n+optional',
      }),
    ),
    updatedReplicas: Type.Optional(
      Type.Integer({
        description:
          'Total number of non-terminating pods targeted by this deployment that have the desired template spec.\n+optional',
      }),
    ),
  },
  { ref: 'v1.DeploymentStatus' },
)

export type V1DeploymentStatus = Static<typeof V1DeploymentStatusSchema>

export const V1DeploymentSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
      }),
    ),
    metadata: Type.Optional(V1ObjectMetaSchema),
    spec: Type.Optional(V1DeploymentSpecSchema),
    status: Type.Optional(V1DeploymentStatusSchema),
  },
  { ref: 'v1.Deployment' },
)

export type V1Deployment = Static<typeof V1DeploymentSchema>

export const V1ListMetaSchema = Type.Object(
  {
    continue: Type.Optional(
      Type.String({
        description:
          'continue may be set if the user set a limit on the number of items returned, and indicates that\nthe server has more data available. The value is opaque and may be used to issue another request\nto the endpoint that served this list to retrieve the next set of available objects. Continuing a\nconsistent list may not be possible if the server configuration has changed or more than a few\nminutes have passed. The resourceVersion field returned when using this continue value will be\nidentical to the value in the first response, unless you have received this token from an error\nmessage.',
      }),
    ),
    remainingItemCount: Type.Optional(
      Type.Integer({
        description:
          'remainingItemCount is the number of subsequent items in the list which are not included in this\nlist response. If the list request contained label or field selectors, then the number of\nremaining items is unknown and the field will be left unset and omitted during serialization.\nIf the list is complete (either because it is not chunking or because this is the last chunk),\nthen there are no more remaining items and this field will be left unset and omitted during\nserialization.\nServers older than v1.15 do not set this field.\nThe intended use of the remainingItemCount is *estimating* the size of a collection. Clients\nshould not rely on the remainingItemCount to be set or to be exact.\n+optional',
      }),
    ),
    resourceVersion: Type.Optional(
      Type.String({
        description:
          "String that identifies the server's internal version of this object that\ncan be used by clients to determine when objects have changed.\nValue must be treated as opaque by clients and passed unmodified back to the server.\nPopulated by the system.\nRead-only.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency\n+optional",
      }),
    ),
    selfLink: Type.Optional(
      Type.String({
        description:
          'Deprecated: selfLink is a legacy read-only field that is no longer populated by the system.\n+optional',
      }),
    ),
  },
  { ref: 'v1.ListMeta' },
)

export type V1ListMeta = Static<typeof V1ListMetaSchema>

export const KubernetesKubernetesDeploymentListResponseSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
      }),
    ),
    items: Type.Optional(
      Type.Array(V1DeploymentSchema, { description: 'Items is the list of Deployments.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
      }),
    ),
    metadata: Type.Optional(V1ListMetaSchema),
  },
  { ref: 'kubernetes.KubernetesDeploymentListResponse' },
)

export type KubernetesKubernetesDeploymentListResponse = Static<
  typeof KubernetesKubernetesDeploymentListResponseSchema
>

export const KubernetesKubernetesDeploymentResponseSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
      }),
    ),
    metadata: Type.Optional(V1ObjectMetaSchema),
    spec: Type.Optional(V1DeploymentSpecSchema),
    status: Type.Optional(V1DeploymentStatusSchema),
  },
  { ref: 'kubernetes.KubernetesDeploymentResponse' },
)

export type KubernetesKubernetesDeploymentResponse = Static<
  typeof KubernetesKubernetesDeploymentResponseSchema
>

export const V1ConfigMapNodeConfigSourceSchema = Type.Object(
  {
    kubeletConfigKey: Type.Optional(
      Type.String({
        description:
          'KubeletConfigKey declares which key of the referenced ConfigMap corresponds to the KubeletConfiguration structure\nThis field is required in all cases.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name is the metadata.name of the referenced ConfigMap.\nThis field is required in all cases.',
      }),
    ),
    namespace: Type.Optional(
      Type.String({
        description:
          'Namespace is the metadata.namespace of the referenced ConfigMap.\nThis field is required in all cases.',
      }),
    ),
    resourceVersion: Type.Optional(
      Type.String({
        description:
          'ResourceVersion is the metadata.ResourceVersion of the referenced ConfigMap.\nThis field is forbidden in Node.Spec, and required in Node.Status.\n+optional',
      }),
    ),
    uid: Type.Optional(
      Type.String({
        description:
          'UID is the metadata.UID of the referenced ConfigMap.\nThis field is forbidden in Node.Spec, and required in Node.Status.\n+optional',
      }),
    ),
  },
  { ref: 'v1.ConfigMapNodeConfigSource' },
)

export type V1ConfigMapNodeConfigSource = Static<typeof V1ConfigMapNodeConfigSourceSchema>

export const V1NodeConfigSourceSchema = Type.Object(
  { configMap: Type.Optional(V1ConfigMapNodeConfigSourceSchema) },
  { ref: 'v1.NodeConfigSource' },
)

export type V1NodeConfigSource = Static<typeof V1NodeConfigSourceSchema>

export const V1TaintSchema = Type.Object(
  {
    effect: Type.Optional(V1TaintEffectSchema),
    key: Type.Optional(
      Type.String({ description: 'Required. The taint key to be applied to a node.' }),
    ),
    timeAdded: Type.Optional(
      Type.String({
        description: 'TimeAdded represents the time at which the taint was added.\n+optional',
      }),
    ),
    value: Type.Optional(
      Type.String({ description: 'The taint value corresponding to the taint key.\n+optional' }),
    ),
  },
  { ref: 'v1.Taint' },
)

export type V1Taint = Static<typeof V1TaintSchema>

export const V1NodeSpecSchema = Type.Object(
  {
    configSource: Type.Optional(V1NodeConfigSourceSchema),
    externalID: Type.Optional(
      Type.String({
        description:
          'Deprecated. Not all kubelets will set this field. Remove field after 1.13.\nsee: https://issues.k8s.io/61966\n+optional',
      }),
    ),
    podCIDR: Type.Optional(
      Type.String({
        description: 'PodCIDR represents the pod IP range assigned to the node.\n+optional',
      }),
    ),
    podCIDRs: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'podCIDRs represents the IP ranges assigned to the node for usage by Pods on that node. If this\nfield is specified, the 0th entry must match the podCIDR field. It may contain at most 1 value for\neach of IPv4 and IPv6.\n+optional\n+patchStrategy=merge\n+listType=set',
      }),
    ),
    providerID: Type.Optional(
      Type.String({
        description:
          'ID of the node assigned by the cloud provider in the format: <ProviderName>://<ProviderSpecificNodeID>\n+optional',
      }),
    ),
    taints: Type.Optional(
      Type.Array(V1TaintSchema, {
        description: "If specified, the node's taints.\n+optional\n+listType=atomic",
      }),
    ),
    unschedulable: Type.Optional(
      Type.Boolean({
        description:
          'Unschedulable controls node schedulability of new pods. By default, node is schedulable.\nMore info: https://kubernetes.io/docs/concepts/nodes/node/#manual-node-administration\n+optional',
      }),
    ),
  },
  { ref: 'v1.NodeSpec' },
)

export type V1NodeSpec = Static<typeof V1NodeSpecSchema>

export const V1NodeAddressTypeSchema = Type.Union(
  [
    Type.Literal('Hostname'),
    Type.Literal('InternalIP'),
    Type.Literal('ExternalIP'),
    Type.Literal('InternalDNS'),
    Type.Literal('ExternalDNS'),
  ],
  { ref: 'v1.NodeAddressType' },
)

export type V1NodeAddressType = Static<typeof V1NodeAddressTypeSchema>

export const V1NodeAddressSchema = Type.Object(
  {
    address: Type.Optional(Type.String({ description: 'The node address.' })),
    type: Type.Optional(V1NodeAddressTypeSchema),
  },
  { ref: 'v1.NodeAddress' },
)

export type V1NodeAddress = Static<typeof V1NodeAddressSchema>

export const V1NodeConditionTypeSchema = Type.Union(
  [
    Type.Literal('Ready'),
    Type.Literal('MemoryPressure'),
    Type.Literal('DiskPressure'),
    Type.Literal('PIDPressure'),
    Type.Literal('NetworkUnavailable'),
  ],
  { ref: 'v1.NodeConditionType' },
)

export type V1NodeConditionType = Static<typeof V1NodeConditionTypeSchema>

export const V1NodeConditionSchema = Type.Object(
  {
    lastHeartbeatTime: Type.Optional(
      Type.String({ description: 'Last time we got an update on a given condition.\n+optional' }),
    ),
    lastTransitionTime: Type.Optional(
      Type.String({
        description: 'Last time the condition transit from one status to another.\n+optional',
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'Human readable message indicating details about last transition.\n+optional',
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description: "(brief) reason for the condition's last transition.\n+optional",
      }),
    ),
    status: Type.Optional(K8sIoApiCoreV1ConditionStatusSchema),
    type: Type.Optional(V1NodeConditionTypeSchema),
  },
  { ref: 'v1.NodeCondition' },
)

export type V1NodeCondition = Static<typeof V1NodeConditionSchema>

export const V1NodeConfigStatusSchema = Type.Object(
  {
    active: Type.Optional(V1NodeConfigSourceSchema),
    assigned: Type.Optional(V1NodeConfigSourceSchema),
    error: Type.Optional(
      Type.String({
        description:
          'Error describes any problems reconciling the Spec.ConfigSource to the Active config.\nErrors may occur, for example, attempting to checkpoint Spec.ConfigSource to the local Assigned\nrecord, attempting to checkpoint the payload associated with Spec.ConfigSource, attempting\nto load or validate the Assigned config, etc.\nErrors may occur at different points while syncing config. Earlier errors (e.g. download or\ncheckpointing errors) will not result in a rollback to LastKnownGood, and may resolve across\nKubelet retries. Later errors (e.g. loading or validating a checkpointed config) will result in\na rollback to LastKnownGood. In the latter case, it is usually possible to resolve the error\nby fixing the config assigned in Spec.ConfigSource.\nYou can find additional information for debugging by searching the error message in the Kubelet log.\nError is a human-readable description of the error state; machines can check whether or not Error\nis empty, but should not rely on the stability of the Error text across Kubelet versions.\n+optional',
      }),
    ),
    lastKnownGood: Type.Optional(V1NodeConfigSourceSchema),
  },
  { ref: 'v1.NodeConfigStatus' },
)

export type V1NodeConfigStatus = Static<typeof V1NodeConfigStatusSchema>

export const V1DaemonEndpointSchema = Type.Object(
  { Port: Type.Optional(Type.Integer({ description: 'Port number of the given endpoint.' })) },
  { ref: 'v1.DaemonEndpoint' },
)

export type V1DaemonEndpoint = Static<typeof V1DaemonEndpointSchema>

export const V1NodeDaemonEndpointsSchema = Type.Object(
  { kubeletEndpoint: Type.Optional(V1DaemonEndpointSchema) },
  { ref: 'v1.NodeDaemonEndpoints' },
)

export type V1NodeDaemonEndpoints = Static<typeof V1NodeDaemonEndpointsSchema>

export const V1NodeFeaturesSchema = Type.Object(
  {
    supplementalGroupsPolicy: Type.Optional(
      Type.Boolean({
        description:
          'SupplementalGroupsPolicy is set to true if the runtime supports SupplementalGroupsPolicy and ContainerUser.\n+optional',
      }),
    ),
  },
  { ref: 'v1.NodeFeatures' },
)

export type V1NodeFeatures = Static<typeof V1NodeFeaturesSchema>

export const V1ContainerImageSchema = Type.Object(
  {
    names: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Names by which this image is known.\ne.g. ["kubernetes.example/hyperkube:v1.0.7", "cloud-vendor.registry.example/cloud-vendor/hyperkube:v1.0.7"]\n+optional\n+listType=atomic',
      }),
    ),
    sizeBytes: Type.Optional(
      Type.Integer({ description: 'The size of the image in bytes.\n+optional' }),
    ),
  },
  { ref: 'v1.ContainerImage' },
)

export type V1ContainerImage = Static<typeof V1ContainerImageSchema>

export const V1NodeSwapStatusSchema = Type.Object(
  {
    capacity: Type.Optional(
      Type.Integer({ description: 'Total amount of swap memory in bytes.\n+optional' }),
    ),
  },
  { ref: 'v1.NodeSwapStatus' },
)

export type V1NodeSwapStatus = Static<typeof V1NodeSwapStatusSchema>

export const V1NodeSystemInfoSchema = Type.Object(
  {
    architecture: Type.Optional(
      Type.String({ description: 'The Architecture reported by the node' }),
    ),
    bootID: Type.Optional(Type.String({ description: 'Boot ID reported by the node.' })),
    containerRuntimeVersion: Type.Optional(
      Type.String({
        description:
          'ContainerRuntime Version reported by the node through runtime remote API (e.g. containerd://1.4.2).',
      }),
    ),
    kernelVersion: Type.Optional(
      Type.String({
        description:
          "Kernel Version reported by the node from 'uname -r' (e.g. 3.16.0-0.bpo.4-amd64).",
      }),
    ),
    kubeProxyVersion: Type.Optional(
      Type.String({ description: 'Deprecated: KubeProxy Version reported by the node.' }),
    ),
    kubeletVersion: Type.Optional(
      Type.String({ description: 'Kubelet Version reported by the node.' }),
    ),
    machineID: Type.Optional(
      Type.String({
        description:
          'MachineID reported by the node. For unique machine identification\nin the cluster this field is preferred. Learn more from man(5)\nmachine-id: http://man7.org/linux/man-pages/man5/machine-id.5.html',
      }),
    ),
    operatingSystem: Type.Optional(
      Type.String({ description: 'The Operating System reported by the node' }),
    ),
    osImage: Type.Optional(
      Type.String({
        description:
          'OS Image reported by the node from /etc/os-release (e.g. Debian GNU/Linux 7 (wheezy)).',
      }),
    ),
    swap: Type.Optional(V1NodeSwapStatusSchema),
    systemUUID: Type.Optional(
      Type.String({
        description:
          'SystemUUID reported by the node. For unique machine identification\nMachineID is preferred. This field is specific to Red Hat hosts\nhttps://access.redhat.com/documentation/en-us/red_hat_subscription_management/1/html/rhsm/uuid',
      }),
    ),
  },
  { ref: 'v1.NodeSystemInfo' },
)

export type V1NodeSystemInfo = Static<typeof V1NodeSystemInfoSchema>

export const V1NodePhaseSchema = Type.Union(
  [Type.Literal('Pending'), Type.Literal('Running'), Type.Literal('Terminated')],
  { ref: 'v1.NodePhase' },
)

export type V1NodePhase = Static<typeof V1NodePhaseSchema>

export const V1NodeRuntimeHandlerFeaturesSchema = Type.Object(
  {
    recursiveReadOnlyMounts: Type.Optional(
      Type.Boolean({
        description:
          'RecursiveReadOnlyMounts is set to true if the runtime handler supports RecursiveReadOnlyMounts.\n+optional',
      }),
    ),
    userNamespaces: Type.Optional(
      Type.Boolean({
        description:
          'UserNamespaces is set to true if the runtime handler supports UserNamespaces, including for volumes.\n+featureGate=UserNamespacesSupport\n+optional',
      }),
    ),
  },
  { ref: 'v1.NodeRuntimeHandlerFeatures' },
)

export type V1NodeRuntimeHandlerFeatures = Static<typeof V1NodeRuntimeHandlerFeaturesSchema>

export const V1NodeRuntimeHandlerSchema = Type.Object(
  {
    features: Type.Optional(V1NodeRuntimeHandlerFeaturesSchema),
    name: Type.Optional(
      Type.String({
        description: 'Runtime handler name.\nEmpty for the default runtime handler.\n+optional',
      }),
    ),
  },
  { ref: 'v1.NodeRuntimeHandler' },
)

export type V1NodeRuntimeHandler = Static<typeof V1NodeRuntimeHandlerSchema>

export const V1AttachedVolumeSchema = Type.Object(
  {
    devicePath: Type.Optional(
      Type.String({
        description: 'DevicePath represents the device path where the volume should be available',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of the attached volume' })),
  },
  { ref: 'v1.AttachedVolume' },
)

export type V1AttachedVolume = Static<typeof V1AttachedVolumeSchema>

export const V1NodeStatusSchema = Type.Object(
  {
    addresses: Type.Optional(
      Type.Array(V1NodeAddressSchema, {
        description:
          "List of addresses reachable to the node.\nQueried from cloud provider, if available.\nMore info: https://kubernetes.io/docs/reference/node/node-status/#addresses\nNote: This field is declared as mergeable, but the merge key is not sufficiently\nunique, which can cause data corruption when it is merged. Callers should instead\nuse a full-replacement patch. See https://pr.k8s.io/79391 for an example.\nConsumers should assume that addresses can change during the\nlifetime of a Node. However, there are some exceptions where this may not\nbe possible, such as Pods that inherit a Node's address in its own status or\nconsumers of the downward API (status.hostIP).\n+optional\n+patchMergeKey=type\n+patchStrategy=merge\n+listType=map\n+listMapKey=type",
      }),
    ),
    allocatable: Type.Optional(V1ResourceListSchema),
    capacity: Type.Optional(V1ResourceListSchema),
    conditions: Type.Optional(
      Type.Array(V1NodeConditionSchema, {
        description:
          'Conditions is an array of current observed node conditions.\nMore info: https://kubernetes.io/docs/reference/node/node-status/#condition\n+optional\n+patchMergeKey=type\n+patchStrategy=merge\n+listType=map\n+listMapKey=type',
      }),
    ),
    config: Type.Optional(V1NodeConfigStatusSchema),
    daemonEndpoints: Type.Optional(V1NodeDaemonEndpointsSchema),
    declaredFeatures: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'DeclaredFeatures represents the features related to feature gates that are declared by the node.\n+featureGate=NodeDeclaredFeatures\n+optional\n+listType=atomic',
      }),
    ),
    features: Type.Optional(V1NodeFeaturesSchema),
    images: Type.Optional(
      Type.Array(V1ContainerImageSchema, {
        description: 'List of container images on this node\n+optional\n+listType=atomic',
      }),
    ),
    nodeInfo: Type.Optional(V1NodeSystemInfoSchema),
    phase: Type.Optional(V1NodePhaseSchema),
    runtimeHandlers: Type.Optional(
      Type.Array(V1NodeRuntimeHandlerSchema, {
        description:
          'The available runtime handlers.\n+featureGate=UserNamespacesSupport\n+optional\n+listType=atomic',
      }),
    ),
    volumesAttached: Type.Optional(
      Type.Array(V1AttachedVolumeSchema, {
        description: 'List of volumes that are attached to the node.\n+optional\n+listType=atomic',
      }),
    ),
    volumesInUse: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of attachable volumes in use (mounted) by the node.\n+optional\n+listType=atomic',
      }),
    ),
  },
  { ref: 'v1.NodeStatus' },
)

export type V1NodeStatus = Static<typeof V1NodeStatusSchema>

export const KubernetesKubernetesNodeResponseSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
      }),
    ),
    metadata: Type.Optional(V1ObjectMetaSchema),
    spec: Type.Optional(V1NodeSpecSchema),
    status: Type.Optional(V1NodeStatusSchema),
  },
  { ref: 'kubernetes.KubernetesNodeResponse' },
)

export type KubernetesKubernetesNodeResponse = Static<typeof KubernetesKubernetesNodeResponseSchema>

export const V1PodConditionSchema = Type.Object(
  {
    lastProbeTime: Type.Optional(
      Type.String({ description: 'Last time we probed the condition.\n+optional' }),
    ),
    lastTransitionTime: Type.Optional(
      Type.String({
        description: 'Last time the condition transitioned from one status to another.\n+optional',
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'Human-readable message indicating details about last transition.\n+optional',
      }),
    ),
    observedGeneration: Type.Optional(
      Type.Integer({
        description:
          'If set, this represents the .metadata.generation that the pod condition was set based upon.\nThe PodObservedGenerationTracking feature gate must be enabled to use this field.\n+featureGate=PodObservedGenerationTracking\n+optional',
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          "Unique, one-word, CamelCase reason for the condition's last transition.\n+optional",
      }),
    ),
    status: Type.Optional(K8sIoApiCoreV1ConditionStatusSchema),
    type: Type.Optional(V1PodConditionTypeSchema),
  },
  { ref: 'v1.PodCondition' },
)

export type V1PodCondition = Static<typeof V1PodConditionSchema>

export const V1ResourceHealthStatusSchema = Type.Union(
  [Type.Literal('Healthy'), Type.Literal('Unhealthy'), Type.Literal('Unknown')],
  { ref: 'v1.ResourceHealthStatus' },
)

export type V1ResourceHealthStatus = Static<typeof V1ResourceHealthStatusSchema>

export const V1ResourceHealthSchema = Type.Object(
  {
    health: Type.Optional(V1ResourceHealthStatusSchema),
    resourceID: Type.Optional(
      Type.String({
        description:
          'ResourceID is the unique identifier of the resource. See the ResourceID type for more information.',
      }),
    ),
  },
  { ref: 'v1.ResourceHealth' },
)

export type V1ResourceHealth = Static<typeof V1ResourceHealthSchema>

export const V1ResourceStatusSchema = Type.Object(
  {
    name: Type.Optional(V1ResourceNameSchema),
    resources: Type.Optional(
      Type.Array(V1ResourceHealthSchema, {
        description:
          'List of unique resources health. Each element in the list contains an unique resource ID and its health.\nAt a minimum, for the lifetime of a Pod, resource ID must uniquely identify the resource allocated to the Pod on the Node.\nIf other Pod on the same Node reports the status with the same resource ID, it must be the same resource they share.\nSee ResourceID type definition for a specific format it has in various use cases.\n+listType=map\n+listMapKey=resourceID',
      }),
    ),
  },
  { ref: 'v1.ResourceStatus' },
)

export type V1ResourceStatus = Static<typeof V1ResourceStatusSchema>

export const V1ContainerStateRunningSchema = Type.Object(
  {
    startedAt: Type.Optional(
      Type.String({ description: 'Time at which the container was last (re-)started\n+optional' }),
    ),
  },
  { ref: 'v1.ContainerStateRunning' },
)

export type V1ContainerStateRunning = Static<typeof V1ContainerStateRunningSchema>

export const V1ContainerStateTerminatedSchema = Type.Object(
  {
    containerID: Type.Optional(
      Type.String({
        description: "Container's ID in the format '<type>://<container_id>'\n+optional",
      }),
    ),
    exitCode: Type.Optional(
      Type.Integer({ description: 'Exit status from the last termination of the container' }),
    ),
    finishedAt: Type.Optional(
      Type.String({ description: 'Time at which the container last terminated\n+optional' }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'Message regarding the last termination of the container\n+optional',
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description: '(brief) reason from the last termination of the container\n+optional',
      }),
    ),
    signal: Type.Optional(
      Type.Integer({ description: 'Signal from the last termination of the container\n+optional' }),
    ),
    startedAt: Type.Optional(
      Type.String({
        description: 'Time at which previous execution of the container started\n+optional',
      }),
    ),
  },
  { ref: 'v1.ContainerStateTerminated' },
)

export type V1ContainerStateTerminated = Static<typeof V1ContainerStateTerminatedSchema>

export const V1ContainerStateWaitingSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({
        description: 'Message regarding why the container is not yet running.\n+optional',
      }),
    ),
    reason: Type.Optional(
      Type.String({ description: '(brief) reason the container is not yet running.\n+optional' }),
    ),
  },
  { ref: 'v1.ContainerStateWaiting' },
)

export type V1ContainerStateWaiting = Static<typeof V1ContainerStateWaitingSchema>

export const V1ContainerStateSchema = Type.Object(
  {
    running: Type.Optional(V1ContainerStateRunningSchema),
    terminated: Type.Optional(V1ContainerStateTerminatedSchema),
    waiting: Type.Optional(V1ContainerStateWaitingSchema),
  },
  { ref: 'v1.ContainerState' },
)

export type V1ContainerState = Static<typeof V1ContainerStateSchema>

export const V1LinuxContainerUserSchema = Type.Object(
  {
    gid: Type.Optional(
      Type.Integer({
        description:
          'GID is the primary gid initially attached to the first process in the container',
      }),
    ),
    supplementalGroups: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'SupplementalGroups are the supplemental groups initially attached to the first process in the container\n+optional\n+listType=atomic',
      }),
    ),
    uid: Type.Optional(
      Type.Integer({
        description:
          'UID is the primary uid initially attached to the first process in the container',
      }),
    ),
  },
  { ref: 'v1.LinuxContainerUser' },
)

export type V1LinuxContainerUser = Static<typeof V1LinuxContainerUserSchema>

export const V1ContainerUserSchema = Type.Object(
  { linux: Type.Optional(V1LinuxContainerUserSchema) },
  { ref: 'v1.ContainerUser' },
)

export type V1ContainerUser = Static<typeof V1ContainerUserSchema>

export const V1VolumeMountStatusSchema = Type.Object(
  {
    mountPath: Type.Optional(
      Type.String({ description: 'MountPath corresponds to the original VolumeMount.' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name corresponds to the name of the original VolumeMount.' }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({ description: 'ReadOnly corresponds to the original VolumeMount.\n+optional' }),
    ),
    recursiveReadOnly: Type.Optional(V1RecursiveReadOnlyModeSchema),
  },
  { ref: 'v1.VolumeMountStatus' },
)

export type V1VolumeMountStatus = Static<typeof V1VolumeMountStatusSchema>

export const V1ContainerStatusSchema = Type.Object(
  {
    allocatedResources: Type.Optional(V1ResourceListSchema),
    allocatedResourcesStatus: Type.Optional(
      Type.Array(V1ResourceStatusSchema, {
        description:
          'AllocatedResourcesStatus represents the status of various resources\nallocated for this Pod.\n+featureGate=ResourceHealthStatus\n+optional\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name',
      }),
    ),
    containerID: Type.Optional(
      Type.String({
        description:
          'ContainerID is the ID of the container in the format \'<type>://<container_id>\'.\nWhere type is a container runtime identifier, returned from Version call of CRI API\n(for example "containerd").\n+optional',
      }),
    ),
    image: Type.Optional(
      Type.String({
        description:
          'Image is the name of container image that the container is running.\nThe container image may not match the image used in the PodSpec,\nas it may have been resolved by the runtime.\nMore info: https://kubernetes.io/docs/concepts/containers/images.',
      }),
    ),
    imageID: Type.Optional(
      Type.String({
        description:
          "ImageID is the image ID of the container's image. The image ID may not\nmatch the image ID of the image used in the PodSpec, as it may have been\nresolved by the runtime.",
      }),
    ),
    lastState: Type.Optional(V1ContainerStateSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Name is a DNS_LABEL representing the unique name of the container.\nEach container in a pod must have a unique name across all container types.\nCannot be updated.',
      }),
    ),
    ready: Type.Optional(
      Type.Boolean({
        description:
          'Ready specifies whether the container is currently passing its readiness check.\nThe value will change as readiness probes keep executing. If no readiness\nprobes are specified, this field defaults to true once the container is\nfully started (see Started field).\n\nThe value is typically used to determine whether a container is ready to\naccept traffic.',
      }),
    ),
    resources: Type.Optional(V1ResourceRequirementsSchema),
    restartCount: Type.Optional(
      Type.Integer({
        description:
          'RestartCount holds the number of times the container has been restarted.\nKubelet makes an effort to always increment the value, but there\nare cases when the state may be lost due to node restarts and then the value\nmay be reset to 0. The value is never negative.',
      }),
    ),
    started: Type.Optional(
      Type.Boolean({
        description:
          'Started indicates whether the container has finished its postStart lifecycle hook\nand passed its startup probe.\nInitialized as false, becomes true after startupProbe is considered\nsuccessful. Resets to false when the container is restarted, or if kubelet\nloses state temporarily. In both cases, startup probes will run again.\nIs always true when no startupProbe is defined and container is running and\nhas passed the postStart lifecycle hook. The null value must be treated the\nsame as false.\n+optional',
      }),
    ),
    state: Type.Optional(V1ContainerStateSchema),
    stopSignal: Type.Optional(V1SignalSchema),
    user: Type.Optional(V1ContainerUserSchema),
    volumeMounts: Type.Optional(
      Type.Array(V1VolumeMountStatusSchema, {
        description:
          'Status of volume mounts.\n+optional\n+patchMergeKey=mountPath\n+patchStrategy=merge\n+listType=map\n+listMapKey=mountPath',
      }),
    ),
  },
  { ref: 'v1.ContainerStatus' },
)

export type V1ContainerStatus = Static<typeof V1ContainerStatusSchema>

export const V1ContainerExtendedResourceRequestSchema = Type.Object(
  {
    containerName: Type.Optional(
      Type.String({ description: 'The name of the container requesting resources.' }),
    ),
    requestName: Type.Optional(
      Type.String({
        description:
          'The name of the request in the special ResourceClaim which corresponds to the extended resource.',
      }),
    ),
    resourceName: Type.Optional(
      Type.String({
        description:
          'The name of the extended resource in that container which gets backed by DRA.',
      }),
    ),
  },
  { ref: 'v1.ContainerExtendedResourceRequest' },
)

export type V1ContainerExtendedResourceRequest = Static<
  typeof V1ContainerExtendedResourceRequestSchema
>

export const V1PodExtendedResourceClaimStatusSchema = Type.Object(
  {
    requestMappings: Type.Optional(
      Type.Array(V1ContainerExtendedResourceRequestSchema, {
        description:
          'RequestMappings identifies the mapping of <container, extended resource backed by DRA> to  device request\nin the generated ResourceClaim.\n+listType=atomic',
      }),
    ),
    resourceClaimName: Type.Optional(
      Type.String({
        description:
          'ResourceClaimName is the name of the ResourceClaim that was\ngenerated for the Pod in the namespace of the Pod.',
      }),
    ),
  },
  { ref: 'v1.PodExtendedResourceClaimStatus' },
)

export type V1PodExtendedResourceClaimStatus = Static<typeof V1PodExtendedResourceClaimStatusSchema>

export const V1HostIPSchema = Type.Object(
  {
    ip: Type.Optional(
      Type.String({ description: 'IP is the IP address assigned to the host\n+required' }),
    ),
  },
  { ref: 'v1.HostIP' },
)

export type V1HostIP = Static<typeof V1HostIPSchema>

export const V1PodPhaseSchema = Type.Union(
  [
    Type.Literal('Pending'),
    Type.Literal('Running'),
    Type.Literal('Succeeded'),
    Type.Literal('Failed'),
    Type.Literal('Unknown'),
  ],
  { ref: 'v1.PodPhase' },
)

export type V1PodPhase = Static<typeof V1PodPhaseSchema>

export const V1PodIPSchema = Type.Object(
  {
    ip: Type.Optional(
      Type.String({ description: 'IP is the IP address assigned to the pod\n+required' }),
    ),
  },
  { ref: 'v1.PodIP' },
)

export type V1PodIP = Static<typeof V1PodIPSchema>

export const V1PodQOSClassSchema = Type.Union(
  [Type.Literal('Guaranteed'), Type.Literal('Burstable'), Type.Literal('BestEffort')],
  { ref: 'v1.PodQOSClass' },
)

export type V1PodQOSClass = Static<typeof V1PodQOSClassSchema>

export const V1PodResizeStatusSchema = Type.Union(
  [Type.Literal('InProgress'), Type.Literal('Deferred'), Type.Literal('Infeasible')],
  { ref: 'v1.PodResizeStatus' },
)

export type V1PodResizeStatus = Static<typeof V1PodResizeStatusSchema>

export const V1PodResourceClaimStatusSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Name uniquely identifies this resource claim inside the pod.\nThis must match the name of an entry in pod.spec.resourceClaims,\nwhich implies that the string must be a DNS_LABEL.',
      }),
    ),
    resourceClaimName: Type.Optional(
      Type.String({
        description:
          'ResourceClaimName is the name of the ResourceClaim that was\ngenerated for the Pod in the namespace of the Pod. If this is\nunset, then generating a ResourceClaim was not necessary. The\npod.spec.resourceClaims entry can be ignored in this case.\n\n+optional',
      }),
    ),
  },
  { ref: 'v1.PodResourceClaimStatus' },
)

export type V1PodResourceClaimStatus = Static<typeof V1PodResourceClaimStatusSchema>

export const V1PodStatusSchema = Type.Object(
  {
    allocatedResources: Type.Optional(V1ResourceListSchema),
    conditions: Type.Optional(
      Type.Array(V1PodConditionSchema, {
        description:
          'Current service state of pod.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-conditions\n+optional\n+patchMergeKey=type\n+patchStrategy=merge\n+listType=map\n+listMapKey=type',
      }),
    ),
    containerStatuses: Type.Optional(
      Type.Array(V1ContainerStatusSchema, {
        description:
          'Statuses of containers in this pod.\nEach container in the pod should have at most one status in this list,\nand all statuses should be for containers in the pod.\nHowever this is not enforced.\nIf a status for a non-existent container is present in the list, or the list has duplicate names,\nthe behavior of various Kubernetes components is not defined and those statuses might be\nignored.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-and-container-status\n+optional\n+listType=atomic',
      }),
    ),
    ephemeralContainerStatuses: Type.Optional(
      Type.Array(V1ContainerStatusSchema, {
        description:
          'Statuses for any ephemeral containers that have run in this pod.\nEach ephemeral container in the pod should have at most one status in this list,\nand all statuses should be for containers in the pod.\nHowever this is not enforced.\nIf a status for a non-existent container is present in the list, or the list has duplicate names,\nthe behavior of various Kubernetes components is not defined and those statuses might be\nignored.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-and-container-status\n+optional\n+listType=atomic',
      }),
    ),
    extendedResourceClaimStatus: Type.Optional(V1PodExtendedResourceClaimStatusSchema),
    hostIP: Type.Optional(
      Type.String({
        description:
          'hostIP holds the IP address of the host to which the pod is assigned. Empty if the pod has not started yet.\nA pod can be assigned to a node that has a problem in kubelet which in turns mean that HostIP will\nnot be updated even if there is a node is assigned to pod\n+optional',
      }),
    ),
    hostIPs: Type.Optional(
      Type.Array(V1HostIPSchema, {
        description:
          'hostIPs holds the IP addresses allocated to the host. If this field is specified, the first entry must\nmatch the hostIP field. This list is empty if the pod has not started yet.\nA pod can be assigned to a node that has a problem in kubelet which in turns means that HostIPs will\nnot be updated even if there is a node is assigned to this pod.\n+optional\n+patchStrategy=merge\n+patchMergeKey=ip\n+listType=atomic',
      }),
    ),
    initContainerStatuses: Type.Optional(
      Type.Array(V1ContainerStatusSchema, {
        description:
          'Statuses of init containers in this pod. The most recent successful non-restartable\ninit container will have ready = true, the most recently started container will have\nstartTime set.\nEach init container in the pod should have at most one status in this list,\nand all statuses should be for containers in the pod.\nHowever this is not enforced.\nIf a status for a non-existent container is present in the list, or the list has duplicate names,\nthe behavior of various Kubernetes components is not defined and those statuses might be\nignored.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/#pod-and-container-status\n+listType=atomic',
      }),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A human readable message indicating details about why the pod is in this condition.\n+optional',
      }),
    ),
    nominatedNodeName: Type.Optional(
      Type.String({
        description:
          'nominatedNodeName is set only when this pod preempts other pods on the node, but it cannot be\nscheduled right away as preemption victims receive their graceful termination periods.\nThis field does not guarantee that the pod will be scheduled on this node. Scheduler may decide\nto place the pod elsewhere if other nodes become available sooner. Scheduler may also decide to\ngive the resources on this node to a higher priority pod that is created after preemption.\nAs a result, this field may be different than PodSpec.nodeName when the pod is\nscheduled.\n+optional',
      }),
    ),
    observedGeneration: Type.Optional(
      Type.Integer({
        description:
          'If set, this represents the .metadata.generation that the pod status was set based upon.\nThe PodObservedGenerationTracking feature gate must be enabled to use this field.\n+featureGate=PodObservedGenerationTracking\n+optional',
      }),
    ),
    phase: Type.Optional(V1PodPhaseSchema),
    podIP: Type.Optional(
      Type.String({
        description:
          'podIP address allocated to the pod. Routable at least within the cluster.\nEmpty if not yet allocated.\n+optional',
      }),
    ),
    podIPs: Type.Optional(
      Type.Array(V1PodIPSchema, {
        description:
          'podIPs holds the IP addresses allocated to the pod. If this field is specified, the 0th entry must\nmatch the podIP field. Pods may be allocated at most 1 value for each of IPv4 and IPv6. This list\nis empty if no IPs have been allocated yet.\n+optional\n+patchStrategy=merge\n+patchMergeKey=ip\n+listType=map\n+listMapKey=ip',
      }),
    ),
    qosClass: Type.Optional(V1PodQOSClassSchema),
    reason: Type.Optional(
      Type.String({
        description:
          "A brief CamelCase message indicating details about why the pod is in this state.\ne.g. 'Evicted'\n+optional",
      }),
    ),
    resize: Type.Optional(V1PodResizeStatusSchema),
    resourceClaimStatuses: Type.Optional(
      Type.Array(V1PodResourceClaimStatusSchema, {
        description:
          'Status of resource claims.\n+patchMergeKey=name\n+patchStrategy=merge,retainKeys\n+listType=map\n+listMapKey=name\n+featureGate=DynamicResourceAllocation\n+optional',
      }),
    ),
    resources: Type.Optional(V1ResourceRequirementsSchema),
    startTime: Type.Optional(
      Type.String({
        description:
          'RFC 3339 date and time at which the object was acknowledged by the Kubelet.\nThis is before the Kubelet pulled the container image(s) for the pod.\n+optional',
      }),
    ),
  },
  { ref: 'v1.PodStatus' },
)

export type V1PodStatus = Static<typeof V1PodStatusSchema>

export const V1PodSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
      }),
    ),
    metadata: Type.Optional(V1ObjectMetaSchema),
    spec: Type.Optional(V1PodSpecSchema),
    status: Type.Optional(V1PodStatusSchema),
  },
  { ref: 'v1.Pod' },
)

export type V1Pod = Static<typeof V1PodSchema>

export const KubernetesKubernetesPodListResponseSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
      }),
    ),
    items: Type.Optional(
      Type.Array(V1PodSchema, {
        description:
          'List of pods.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
      }),
    ),
    metadata: Type.Optional(V1ListMetaSchema),
  },
  { ref: 'kubernetes.KubernetesPodListResponse' },
)

export type KubernetesKubernetesPodListResponse = Static<
  typeof KubernetesKubernetesPodListResponseSchema
>

export const V1ReplicaSetSpecSchema = Type.Object(
  {
    minReadySeconds: Type.Optional(
      Type.Integer({
        description:
          'Minimum number of seconds for which a newly created pod should be ready\nwithout any of its container crashing, for it to be considered available.\nDefaults to 0 (pod will be considered available as soon as it is ready)\n+optional',
      }),
    ),
    replicas: Type.Optional(
      Type.Integer({
        description:
          'Replicas is the number of desired pods.\nThis is a pointer to distinguish between explicit zero and unspecified.\nDefaults to 1.\nMore info: https://kubernetes.io/docs/concepts/workloads/controllers/replicaset\n+optional',
      }),
    ),
    selector: Type.Optional(V1LabelSelectorSchema),
    template: Type.Optional(V1PodTemplateSpecSchema),
  },
  { ref: 'v1.ReplicaSetSpec' },
)

export type V1ReplicaSetSpec = Static<typeof V1ReplicaSetSpecSchema>

export const V1ReplicaSetConditionTypeSchema = Type.Literal('ReplicaFailure', {
  ref: 'v1.ReplicaSetConditionType',
})

export type V1ReplicaSetConditionType = Static<typeof V1ReplicaSetConditionTypeSchema>

export const V1ReplicaSetConditionSchema = Type.Object(
  {
    lastTransitionTime: Type.Optional(
      Type.String({
        description:
          'The last time the condition transitioned from one status to another.\n+optional',
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A human readable message indicating details about the transition.\n+optional',
      }),
    ),
    reason: Type.Optional(
      Type.String({ description: "The reason for the condition's last transition.\n+optional" }),
    ),
    status: Type.Optional(K8sIoApiCoreV1ConditionStatusSchema),
    type: Type.Optional(V1ReplicaSetConditionTypeSchema),
  },
  { ref: 'v1.ReplicaSetCondition' },
)

export type V1ReplicaSetCondition = Static<typeof V1ReplicaSetConditionSchema>

export const V1ReplicaSetStatusSchema = Type.Object(
  {
    availableReplicas: Type.Optional(
      Type.Integer({
        description:
          'The number of available non-terminating pods (ready for at least minReadySeconds) for this replica set.\n+optional',
      }),
    ),
    conditions: Type.Optional(
      Type.Array(V1ReplicaSetConditionSchema, {
        description:
          "Represents the latest available observations of a replica set's current state.\n+optional\n+patchMergeKey=type\n+patchStrategy=merge\n+listType=map\n+listMapKey=type",
      }),
    ),
    fullyLabeledReplicas: Type.Optional(
      Type.Integer({
        description:
          'The number of non-terminating pods that have labels matching the labels of the pod template of the replicaset.\n+optional',
      }),
    ),
    observedGeneration: Type.Optional(
      Type.Integer({
        description:
          'ObservedGeneration reflects the generation of the most recently observed ReplicaSet.\n+optional',
      }),
    ),
    readyReplicas: Type.Optional(
      Type.Integer({
        description:
          'The number of non-terminating pods targeted by this ReplicaSet with a Ready Condition.\n+optional',
      }),
    ),
    replicas: Type.Optional(
      Type.Integer({
        description:
          'Replicas is the most recently observed number of non-terminating pods.\nMore info: https://kubernetes.io/docs/concepts/workloads/controllers/replicaset',
      }),
    ),
    terminatingReplicas: Type.Optional(
      Type.Integer({
        description:
          'The number of terminating pods for this replica set. Terminating pods have a non-null .metadata.deletionTimestamp\nand have not yet reached the Failed or Succeeded .status.phase.\n\nThis is a beta field and requires enabling DeploymentReplicaSetTerminatingReplicas feature (enabled by default).\n+optional',
      }),
    ),
  },
  { ref: 'v1.ReplicaSetStatus' },
)

export type V1ReplicaSetStatus = Static<typeof V1ReplicaSetStatusSchema>

export const V1ReplicaSetSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
      }),
    ),
    metadata: Type.Optional(V1ObjectMetaSchema),
    spec: Type.Optional(V1ReplicaSetSpecSchema),
    status: Type.Optional(V1ReplicaSetStatusSchema),
  },
  { ref: 'v1.ReplicaSet' },
)

export type V1ReplicaSet = Static<typeof V1ReplicaSetSchema>

export const KubernetesKubernetesReplicaSetListResponseSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
      }),
    ),
    items: Type.Optional(
      Type.Array(V1ReplicaSetSchema, {
        description:
          'List of ReplicaSets.\nMore info: https://kubernetes.io/docs/concepts/workloads/controllers/replicaset',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
      }),
    ),
    metadata: Type.Optional(V1ListMetaSchema),
  },
  { ref: 'kubernetes.KubernetesReplicaSetListResponse' },
)

export type KubernetesKubernetesReplicaSetListResponse = Static<
  typeof KubernetesKubernetesReplicaSetListResponseSchema
>

export const V1ScopeSelectorOperatorSchema = Type.Union(
  [Type.Literal('In'), Type.Literal('NotIn'), Type.Literal('Exists'), Type.Literal('DoesNotExist')],
  { ref: 'v1.ScopeSelectorOperator' },
)

export type V1ScopeSelectorOperator = Static<typeof V1ScopeSelectorOperatorSchema>

export const V1ResourceQuotaScopeSchema = Type.Union(
  [
    Type.Literal('Terminating'),
    Type.Literal('NotTerminating'),
    Type.Literal('BestEffort'),
    Type.Literal('NotBestEffort'),
    Type.Literal('PriorityClass'),
    Type.Literal('CrossNamespacePodAffinity'),
    Type.Literal('VolumeAttributesClass'),
  ],
  { ref: 'v1.ResourceQuotaScope' },
)

export type V1ResourceQuotaScope = Static<typeof V1ResourceQuotaScopeSchema>

export const V1ScopedResourceSelectorRequirementSchema = Type.Object(
  {
    operator: Type.Optional(V1ScopeSelectorOperatorSchema),
    scopeName: Type.Optional(V1ResourceQuotaScopeSchema),
    values: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'An array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty.\nThis array is replaced during a strategic merge patch.\n+optional\n+listType=atomic',
      }),
    ),
  },
  { ref: 'v1.ScopedResourceSelectorRequirement' },
)

export type V1ScopedResourceSelectorRequirement = Static<
  typeof V1ScopedResourceSelectorRequirementSchema
>

export const V1ScopeSelectorSchema = Type.Object(
  {
    matchExpressions: Type.Optional(
      Type.Array(V1ScopedResourceSelectorRequirementSchema, {
        description:
          'A list of scope selector requirements by scope of the resources.\n+optional\n+listType=atomic',
      }),
    ),
  },
  { ref: 'v1.ScopeSelector' },
)

export type V1ScopeSelector = Static<typeof V1ScopeSelectorSchema>

export const V1ResourceQuotaSpecSchema = Type.Object(
  {
    hard: Type.Optional(V1ResourceListSchema),
    scopeSelector: Type.Optional(V1ScopeSelectorSchema),
    scopes: Type.Optional(
      Type.Array(V1ResourceQuotaScopeSchema, {
        description:
          'A collection of filters that must match each object tracked by a quota.\nIf not specified, the quota matches all objects.\n+optional\n+listType=atomic',
      }),
    ),
  },
  { ref: 'v1.ResourceQuotaSpec' },
)

export type V1ResourceQuotaSpec = Static<typeof V1ResourceQuotaSpecSchema>

export const V1ResourceQuotaStatusSchema = Type.Object(
  { hard: Type.Optional(V1ResourceListSchema), used: Type.Optional(V1ResourceListSchema) },
  { ref: 'v1.ResourceQuotaStatus' },
)

export type V1ResourceQuotaStatus = Static<typeof V1ResourceQuotaStatusSchema>

export const V1ResourceQuotaSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
      }),
    ),
    metadata: Type.Optional(V1ObjectMetaSchema),
    spec: Type.Optional(V1ResourceQuotaSpecSchema),
    status: Type.Optional(V1ResourceQuotaStatusSchema),
  },
  { ref: 'v1.ResourceQuota' },
)

export type V1ResourceQuota = Static<typeof V1ResourceQuotaSchema>

export const KubernetesKubernetesResourceQuotaListResponseSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
      }),
    ),
    items: Type.Optional(
      Type.Array(V1ResourceQuotaSchema, {
        description:
          'Items is a list of ResourceQuota objects.\nMore info: https://kubernetes.io/docs/concepts/policy/resource-quotas/',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
      }),
    ),
    metadata: Type.Optional(V1ListMetaSchema),
  },
  { ref: 'kubernetes.KubernetesResourceQuotaListResponse' },
)

export type KubernetesKubernetesResourceQuotaListResponse = Static<
  typeof KubernetesKubernetesResourceQuotaListResponseSchema
>

export const KubernetesDescribeResourceResponseSchema = Type.Object(
  { describe: Type.Optional(Type.String()) },
  { ref: 'kubernetes.describeResourceResponse' },
)

export type KubernetesDescribeResourceResponse = Static<
  typeof KubernetesDescribeResourceResponseSchema
>

export const KubernetesDrainNodePayloadSchema = Type.Object(
  {
    DeleteEmptyDirData: Type.Optional(
      Type.Boolean({
        description:
          'DeleteEmptyDirData allows eviction of pods using emptyDir volumes, whose data is lost once the pod is deleted.',
        examples: [true],
      }),
    ),
    DisableEviction: Type.Optional(
      Type.Boolean({
        description:
          'DisableEviction forces the use of direct pod deletion instead of the eviction API, ignoring any configured PodDisruptionBudgets.',
        examples: [false],
      }),
    ),
    Force: Type.Optional(
      Type.Boolean({
        description: 'Force allows deletion of standalone pods not managed by a controller.',
        examples: [false],
      }),
    ),
    GracePeriodSeconds: Type.Optional(
      Type.Integer({
        description:
          "GracePeriodSeconds overrides each pod's termination grace period. -1 uses the pod's own grace period.",
        examples: [-1],
      }),
    ),
    IgnoreDaemonSets: Type.Optional(
      Type.Boolean({
        description:
          'IgnoreDaemonSets skips DaemonSet-managed pods, which would otherwise block the drain.',
        examples: [true],
      }),
    ),
    TimeoutSeconds: Type.Optional(
      Type.Integer({
        description:
          'TimeoutSeconds is the overall time to wait for the drain to complete. Defaults to 60 when omitted.',
        examples: [60],
      }),
    ),
  },
  { ref: 'kubernetes.drainNodePayload' },
)

export type KubernetesDrainNodePayload = Static<typeof KubernetesDrainNodePayloadSchema>

export const KubernetesKubernetesVersionResponseSchema = Type.Object(
  {
    buildDate: Type.Optional(Type.String()),
    compiler: Type.Optional(Type.String()),
    emulationMajor: Type.Optional(
      Type.String({ description: 'EmulationMajor is the major version of the emulation version' }),
    ),
    emulationMinor: Type.Optional(
      Type.String({ description: 'EmulationMinor is the minor version of the emulation version' }),
    ),
    gitCommit: Type.Optional(Type.String()),
    gitTreeState: Type.Optional(Type.String()),
    gitVersion: Type.Optional(Type.String()),
    goVersion: Type.Optional(Type.String()),
    major: Type.Optional(
      Type.String({ description: 'Major is the major version of the binary version' }),
    ),
    minCompatibilityMajor: Type.Optional(
      Type.String({
        description:
          'MinCompatibilityMajor is the major version of the minimum compatibility version',
      }),
    ),
    minCompatibilityMinor: Type.Optional(
      Type.String({
        description:
          'MinCompatibilityMinor is the minor version of the minimum compatibility version',
      }),
    ),
    minor: Type.Optional(
      Type.String({ description: 'Minor is the minor version of the binary version' }),
    ),
    platform: Type.Optional(Type.String()),
    supportsPodRestart: Type.Optional(
      Type.Boolean({
        description:
          'SupportsPodRestart is true when the cluster exposes the `pods/restart`\nsubresource via API discovery — i.e. the feature gate is enabled and\nthe cluster version is recent enough. This is the authoritative\nsignal for whether Portainer can call the pod-restart endpoint, and\nis preferred over a raw Kubernetes-version comparison.',
      }),
    ),
  },
  { ref: 'kubernetes.kubernetesVersionResponse' },
)

export type KubernetesKubernetesVersionResponse = Static<
  typeof KubernetesKubernetesVersionResponseSchema
>

export const KubernetesManifestDryRunPayloadSchema = Type.Object(
  {
    manifests: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The manifests to validate. Each entry may hold several YAML documents separated by "---".',
        examples: [['apiVersion: v1\nkind: ConfigMap\nmetadata:\n  name: app-config']],
      }),
    ),
    namespace: Type.Optional(
      Type.String({
        description:
          'The namespace applied to namespaced resources that do not declare one. A resource declaring a different namespace is rejected.',
        examples: ['default'],
      }),
    ),
  },
  { ref: 'kubernetes.manifestDryRunPayload' },
)

export type KubernetesManifestDryRunPayload = Static<typeof KubernetesManifestDryRunPayloadSchema>

export const KubernetesManifestDryRunResultSchema = Type.Object(
  {
    documentIndex: Type.Optional(
      Type.Integer({
        description:
          'The zero-based position of the document among the non-empty documents of all manifests. It identifies a document rejected before its resource could be named, such as malformed YAML.',
        examples: [0],
      }),
    ),
    kind: Type.Optional(Type.String({ examples: ['ConfigMap'] })),
    message: Type.Optional(
      Type.String({
        description: 'The reason the resource was rejected. Empty when the resource passed.',
      }),
    ),
    name: Type.Optional(Type.String({ examples: ['app-config'] })),
    namespace: Type.Optional(Type.String({ examples: ['default'] })),
    status: Type.Optional(
      Type.String({ description: 'Either "pass" or "fail".', examples: ['pass'] }),
    ),
  },
  { ref: 'kubernetes.manifestDryRunResult' },
)

export type KubernetesManifestDryRunResult = Static<typeof KubernetesManifestDryRunResultSchema>

export const KubernetesManifestDryRunResponseSchema = Type.Object(
  { results: Type.Optional(Type.Array(KubernetesManifestDryRunResultSchema)) },
  { ref: 'kubernetes.manifestDryRunResponse' },
)

export type KubernetesManifestDryRunResponse = Static<typeof KubernetesManifestDryRunResponseSchema>

export const KubernetesNamespacesToggleSystemPayloadSchema = Type.Object(
  {
    System: Type.Optional(
      Type.Boolean({
        description: 'Toggle the system state of this namespace to true or false',
        examples: [true],
      }),
    ),
  },
  { ref: 'kubernetes.namespacesToggleSystemPayload' },
)

export type KubernetesNamespacesToggleSystemPayload = Static<
  typeof KubernetesNamespacesToggleSystemPayloadSchema
>

export const PortainerLDAPGroupSearchSettingsSchema = Type.Object(
  {
    GroupAttribute: Type.Optional(
      Type.String({
        description: 'LDAP attribute which denotes the group membership',
        examples: ['member'],
      }),
    ),
    GroupBaseDN: Type.Optional(
      Type.String({
        description:
          'The distinguished name of the element from which the LDAP server will search for groups',
        examples: ['dc=ldap,dc=domain,dc=tld'],
      }),
    ),
    GroupFilter: Type.Optional(
      Type.String({
        description: 'The LDAP search filter used to select group elements, optional',
        examples: ['(objectClass=account'],
      }),
    ),
  },
  { ref: 'portainer.LDAPGroupSearchSettings' },
)

export type PortainerLDAPGroupSearchSettings = Static<typeof PortainerLDAPGroupSearchSettingsSchema>

export const PortainerLDAPSearchSettingsSchema = Type.Object(
  {
    BaseDN: Type.Optional(
      Type.String({
        description:
          'The distinguished name of the element from which the LDAP server will search for users',
        examples: ['dc=ldap,dc=domain,dc=tld'],
      }),
    ),
    Filter: Type.Optional(
      Type.String({
        description: 'Optional LDAP search filter used to select user elements',
        examples: ['(objectClass=account)'],
      }),
    ),
    UserNameAttribute: Type.Optional(
      Type.String({ description: 'LDAP attribute which denotes the username', examples: ['uid'] }),
    ),
  },
  { ref: 'portainer.LDAPSearchSettings' },
)

export type PortainerLDAPSearchSettings = Static<typeof PortainerLDAPSearchSettingsSchema>

export const PortainerTLSConfigurationSchema = Type.Object(
  {
    TLS: Type.Boolean({ description: 'Use TLS', examples: [true] }),
    TLSCACert: Type.Optional(
      Type.String({
        description: 'Path to the TLS CA certificate file',
        examples: ['/data/tls/ca.pem'],
      }),
    ),
    TLSCert: Type.Optional(
      Type.String({
        description: 'Path to the TLS client certificate file',
        examples: ['/data/tls/cert.pem'],
      }),
    ),
    TLSKey: Type.Optional(
      Type.String({
        description: 'Path to the TLS client key file',
        examples: ['/data/tls/key.pem'],
      }),
    ),
    TLSSkipVerify: Type.Boolean({
      description: 'Skip the verification of the server TLS certificate',
      examples: [false],
    }),
  },
  { ref: 'portainer.TLSConfiguration' },
)

export type PortainerTLSConfiguration = Static<typeof PortainerTLSConfigurationSchema>

export const PortainerLDAPSettingsSchema = Type.Object(
  {
    AnonymousMode: Type.Optional(
      Type.Boolean({
        description:
          'Enable this option if the server is configured for Anonymous access. When enabled, ReaderDN and Password will not be used',
        examples: [true],
      }),
    ),
    AutoCreateUsers: Type.Optional(
      Type.Boolean({
        description: 'Automatically provision users and assign them to matching LDAP group names',
        examples: [true],
      }),
    ),
    GroupSearchSettings: Type.Optional(Type.Array(PortainerLDAPGroupSearchSettingsSchema)),
    Password: Type.Optional(
      Type.String({
        description: 'Password of the account that will be used to search users',
        examples: ['readonly-password'],
      }),
    ),
    ReaderDN: Type.Optional(
      Type.String({
        description: 'Account that will be used to search for users',
        examples: ['cn=readonly-account,dc=ldap,dc=domain,dc=tld'],
      }),
    ),
    SearchSettings: Type.Optional(Type.Array(PortainerLDAPSearchSettingsSchema)),
    StartTLS: Type.Optional(
      Type.Boolean({
        description: 'Whether LDAP connection should use StartTLS',
        examples: [true],
      }),
    ),
    TLSConfig: Type.Optional(PortainerTLSConfigurationSchema),
    URL: Type.Optional(
      Type.String({
        description: 'URL or IP address of the LDAP server',
        examples: ['myldap.domain.tld:389'],
      }),
    ),
  },
  { ref: 'portainer.LDAPSettings' },
)

export type PortainerLDAPSettings = Static<typeof PortainerLDAPSettingsSchema>

export const LdapCheckPayloadSchema = Type.Object(
  { LDAPSettings: Type.Optional(PortainerLDAPSettingsSchema) },
  { ref: 'ldap.checkPayload' },
)

export type LdapCheckPayload = Static<typeof LdapCheckPayloadSchema>

export const MotdMotdSchema = Type.Object(
  {
    ContentLayout: Type.Optional(Type.Record(Type.String(), Type.String())),
    Hash: Type.Optional(Type.Array(Type.Integer())),
    Message: Type.Optional(Type.String()),
    Style: Type.Optional(Type.String()),
    Title: Type.Optional(Type.String()),
  },
  { ref: 'motd.Motd' },
)

export type MotdMotd = Static<typeof MotdMotdSchema>

export const Oauth2AuthStyleSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2)],
  { ref: 'oauth2.AuthStyle' },
)

export type Oauth2AuthStyle = Static<typeof Oauth2AuthStyleSchema>

export const PlatformContainerPlatformSchema = Type.Union(
  [
    Type.Literal('Docker'),
    Type.Literal('Docker Standalone'),
    Type.Literal('Docker Swarm'),
    Type.Literal('Kubernetes'),
    Type.Literal('Podman'),
  ],
  { ref: 'platform.ContainerPlatform' },
)

export type PlatformContainerPlatform = Static<typeof PlatformContainerPlatformSchema>

export const PortainerAPIKeySchema = Type.Object(
  {
    dateCreated: Type.Optional(
      Type.Integer({ description: 'Unix timestamp (UTC) when the API key was created' }),
    ),
    description: Type.Optional(Type.String({ examples: ['portainer-api-key'] })),
    digest: Type.Optional(
      Type.String({ description: 'Digest represents SHA256 hash of the raw API key' }),
    ),
    id: Type.Optional(Type.Integer({ examples: [1] })),
    lastUsed: Type.Optional(
      Type.Integer({ description: 'Unix timestamp (UTC) when the API key was last used' }),
    ),
    prefix: Type.Optional(Type.String({ description: 'API key identifier (7 char prefix)' })),
    userId: Type.Optional(Type.Integer({ examples: [1] })),
  },
  { ref: 'portainer.APIKey' },
)

export type PortainerAPIKey = Static<typeof PortainerAPIKeySchema>

export const PortainerSourceStatusSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2)],
  { ref: 'portainer.SourceStatus' },
)

export type PortainerSourceStatus = Static<typeof PortainerSourceStatusSchema>

export const PortainerArtifactFileSchema = Type.Object(
  {
    hash: Type.Optional(Type.String({ examples: ['abc123'] })),
    path: Type.Optional(Type.String({ examples: ['portainer.yaml'] })),
    pathError: Type.Optional(Type.String()),
    pathStatus: Type.Optional(PortainerSourceStatusSchema),
    ref: Type.Optional(Type.String({ examples: ['refs/heads/main'] })),
    refError: Type.Optional(Type.String()),
    refStatus: Type.Optional(PortainerSourceStatusSchema),
    sourceId: Type.Optional(Type.Integer()),
  },
  { ref: 'portainer.ArtifactFile' },
)

export type PortainerArtifactFile = Static<typeof PortainerArtifactFileSchema>

export const PortainerArtifactSchema = Type.Object(
  {
    edgeGroups: Type.Optional(Type.Array(Type.Integer())),
    edgeStackId: Type.Optional(Type.Integer()),
    envGroups: Type.Optional(Type.Array(Type.Integer())),
    envIds: Type.Optional(Type.Array(Type.Integer())),
    files: Type.Optional(Type.Array(PortainerArtifactFileSchema)),
    stackId: Type.Optional(Type.Integer()),
  },
  { ref: 'portainer.Artifact' },
)

export type PortainerArtifact = Static<typeof PortainerArtifactSchema>

export const PortainerAuthenticationMethodSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)],
  { ref: 'portainer.AuthenticationMethod' },
)

export type PortainerAuthenticationMethod = Static<typeof PortainerAuthenticationMethodSchema>

export const PortainerAuthorizationsSchema = Type.Record(Type.String(), Type.Boolean(), {
  ref: 'portainer.Authorizations',
})

export type PortainerAuthorizations = Static<typeof PortainerAuthorizationsSchema>

export const PortainerAutoUpdateSettingsSchema = Type.Object(
  {
    ForcePullImage: Type.Optional(
      Type.Boolean({ description: 'Pull latest image', examples: [false] }),
    ),
    ForceUpdate: Type.Optional(
      Type.Boolean({ description: 'Force update ignores repo changes', examples: [false] }),
    ),
    Interval: Type.Optional(
      Type.String({
        description:
          'Auto update interval\nDeprecated: polling interval now lives on the associated Source (Source.Interval).\nKept for DB backwards-compatibility only; new code must not read or write this field.',
        examples: ['1m30s'],
      }),
    ),
    JobID: Type.Optional(Type.String({ description: 'Autoupdate job id', examples: ['15'] })),
    Webhook: Type.Optional(
      Type.String({
        description: 'A UUID generated from client',
        examples: ['05de31a2-79fa-4644-9c12-faa67e5c49f0'],
      }),
    ),
  },
  { ref: 'portainer.AutoUpdateSettings' },
)

export type PortainerAutoUpdateSettings = Static<typeof PortainerAutoUpdateSettingsSchema>

export const PortainerAzureCredentialsSchema = Type.Object(
  {
    ApplicationID: Type.String({
      description: 'Azure application ID',
      examples: ['eag7cdo9-o09l-9i83-9dO9-f0b23oe78db4'],
    }),
    AuthenticationKey: Type.String({
      description: 'Azure authentication key',
      examples: ['cOrXoK/1D35w8YQ8nH1/8ZGwzz45JIYD5jxHKXEQknk='],
    }),
    TenantID: Type.String({
      description: 'Azure tenant ID',
      examples: ['34ddc78d-4fel-2358-8cc1-df84c8o839f5'],
    }),
  },
  { ref: 'portainer.AzureCredentials' },
)

export type PortainerAzureCredentials = Static<typeof PortainerAzureCredentialsSchema>

export const PortainerResourceAccessLevelSchema = Type.Union([Type.Literal(0), Type.Literal(1)], {
  ref: 'portainer.ResourceAccessLevel',
})

export type PortainerResourceAccessLevel = Static<typeof PortainerResourceAccessLevelSchema>

export const PortainerTeamResourceAccessSchema = Type.Object(
  {
    AccessLevel: Type.Optional(PortainerResourceAccessLevelSchema),
    TeamId: Type.Optional(Type.Integer()),
  },
  { ref: 'portainer.TeamResourceAccess' },
)

export type PortainerTeamResourceAccess = Static<typeof PortainerTeamResourceAccessSchema>

export const PortainerResourceControlTypeSchema = Type.Union(
  [
    Type.Literal(0),
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
    Type.Literal(6),
    Type.Literal(7),
    Type.Literal(8),
    Type.Literal(9),
  ],
  { ref: 'portainer.ResourceControlType' },
)

export type PortainerResourceControlType = Static<typeof PortainerResourceControlTypeSchema>

export const PortainerUserResourceAccessSchema = Type.Object(
  {
    AccessLevel: Type.Optional(PortainerResourceAccessLevelSchema),
    UserId: Type.Optional(Type.Integer()),
  },
  { ref: 'portainer.UserResourceAccess' },
)

export type PortainerUserResourceAccess = Static<typeof PortainerUserResourceAccessSchema>

export const PortainerResourceControlSchema = Type.Object(
  {
    AccessLevel: Type.Optional(PortainerResourceAccessLevelSchema),
    AdministratorsOnly: Type.Optional(
      Type.Boolean({ description: 'Permit access to resource only to admins', examples: [true] }),
    ),
    Id: Type.Optional(Type.Integer({ description: 'ResourceControl Identifier', examples: [1] })),
    OwnerId: Type.Optional(
      Type.Integer({ description: 'Deprecated fields\nDeprecated in DBVersion == 2' }),
    ),
    Public: Type.Optional(
      Type.Boolean({
        description: 'Permit access to the associated resource to any user',
        examples: [true],
      }),
    ),
    ResourceId: Type.Optional(
      Type.String({
        description:
          'Docker resource identifier on which access control will be applied.\\\nIn the case of a resource control applied to a stack, use the stack name as identifier',
        examples: ['617c5f22bb9b023d6daab7cba43a57576f83492867bc767d1c59416b065e5f08'],
      }),
    ),
    SubResourceIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of Docker resources that will inherit this access control',
        examples: [['617c5f22bb9b023d6daab7cba43a57576f83492867bc767d1c59416b065e5f08']],
      }),
    ),
    System: Type.Optional(Type.Boolean()),
    TeamAccesses: Type.Optional(Type.Array(PortainerTeamResourceAccessSchema)),
    Type: Type.Optional(PortainerResourceControlTypeSchema),
    UserAccesses: Type.Optional(Type.Array(PortainerUserResourceAccessSchema)),
  },
  { ref: 'portainer.ResourceControl' },
)

export type PortainerResourceControl = Static<typeof PortainerResourceControlSchema>

export const PortainerCustomTemplateSchema = Type.Object(
  {
    CreatedByUserId: Type.Optional(
      Type.Integer({ description: 'User identifier who created this template', examples: [3] }),
    ),
    Description: Type.Optional(
      Type.String({
        description: 'Description of the template',
        examples: ['High performance web server'],
      }),
    ),
    EdgeTemplate: Type.Optional(
      Type.Boolean({
        description: 'EdgeTemplate indicates if this template purpose for Edge Stack',
        examples: [false],
      }),
    ),
    EntryPoint: Type.Optional(
      Type.String({ description: 'Path to the Stack file', examples: ['docker-compose.yml'] }),
    ),
    GitConfig: Type.Optional(GittypesRepoConfigSchema),
    Id: Type.Optional(Type.Integer({ description: 'CustomTemplate Identifier', examples: [1] })),
    IsComposeFormat: Type.Optional(
      Type.Boolean({
        description:
          'IsComposeFormat indicates if the Kubernetes template is created from a Docker Compose file',
        examples: [false],
      }),
    ),
    Logo: Type.Optional(
      Type.String({
        description: "URL of the template's logo",
        examples: ['https://portainer.io/img/logo.svg'],
      }),
    ),
    Note: Type.Optional(
      Type.String({
        description: 'A note that will be displayed in the UI. Supports HTML content',
        examples: ['This is my <b>custom</b> template'],
      }),
    ),
    Platform: Type.Optional(PortainerCustomTemplatePlatformSchema),
    ProjectPath: Type.Optional(
      Type.String({
        description: 'Path on disk to the repository hosting the Stack file',
        examples: ['/data/custom_template/3'],
      }),
    ),
    ResourceControl: Type.Optional(PortainerResourceControlSchema),
    Title: Type.Optional(
      Type.String({ description: 'Title of the template', examples: ['Nginx'] }),
    ),
    Type: Type.Optional(PortainerStackTypeSchema),
    Variables: Type.Optional(Type.Array(PortainerCustomTemplateVariableDefinitionSchema)),
    artifact: Type.Optional(PortainerArtifactSchema),
  },
  { ref: 'portainer.CustomTemplate' },
)

export type PortainerCustomTemplate = Static<typeof PortainerCustomTemplateSchema>

export const PortainerDockerSnapshotRawSchema = Type.Object(
  {},
  { ref: 'portainer.DockerSnapshotRaw' },
)

export type PortainerDockerSnapshotRaw = Static<typeof PortainerDockerSnapshotRawSchema>

export const PortainerDockerSnapshotSchema = Type.Object(
  {
    ContainerCount: Type.Integer(),
    DiagnosticsData: Type.Optional(PortainerDiagnosticsDataSchema),
    DockerSnapshotRaw: Type.Optional(PortainerDockerSnapshotRawSchema),
    DockerVersion: Type.String(),
    GpuUseAll: Type.Boolean(),
    GpuUseList: Type.Optional(Type.Array(Type.String())),
    HealthyContainerCount: Type.Integer(),
    ImageCount: Type.Integer(),
    IsPodman: Type.Boolean(),
    NodeCount: Type.Integer(),
    PerformanceMetrics: Type.Optional(PortainerPerformanceMetricsSchema),
    RunningContainerCount: Type.Integer(),
    ServiceCount: Type.Integer(),
    StackCount: Type.Integer(),
    StoppedContainerCount: Type.Integer(),
    Swarm: Type.Boolean(),
    Time: Type.Integer(),
    TotalCPU: Type.Integer(),
    TotalMemory: Type.Integer(),
    UnhealthyContainerCount: Type.Integer(),
    VolumeCount: Type.Integer(),
  },
  { ref: 'portainer.DockerSnapshot' },
)

export type PortainerDockerSnapshot = Static<typeof PortainerDockerSnapshotSchema>

export const PortainerEcrDataSchema = Type.Object(
  { Region: Type.Optional(Type.String({ examples: ['ap-southeast-2'] })) },
  { ref: 'portainer.EcrData' },
)

export type PortainerEcrData = Static<typeof PortainerEcrDataSchema>

export const PortainerEdgeSchema = Type.Object(
  {
    AsyncMode: Type.Optional(Type.Boolean({ description: 'Deprecated 2.18', examples: [false] })),
    CommandInterval: Type.Optional(
      Type.Integer({
        description:
          'The command list interval for edge agent - used in edge async mode (in seconds)',
        examples: [5],
      }),
    ),
    PingInterval: Type.Optional(
      Type.Integer({
        description: 'The ping interval for edge agent - used in edge async mode (in seconds)',
        examples: [5],
      }),
    ),
    SnapshotInterval: Type.Optional(
      Type.Integer({
        description: 'The snapshot interval for edge agent - used in edge async mode (in seconds)',
        examples: [5],
      }),
    ),
  },
  { ref: 'portainer.Edge' },
)

export type PortainerEdge = Static<typeof PortainerEdgeSchema>

export const RoarRoarPortainerEndpointIDSchema = Type.Object(
  {},
  { ref: 'roar.Roar-portainer_EndpointID' },
)

export type RoarRoarPortainerEndpointID = Static<typeof RoarRoarPortainerEndpointIDSchema>

export const PortainerEdgeGroupSchema = Type.Object(
  {
    Dynamic: Type.Optional(Type.Boolean()),
    EndpointIds: Type.Optional(RoarRoarPortainerEndpointIDSchema),
    Endpoints: Type.Optional(
      Type.Array(Type.Integer(), { description: 'Deprecated: only used for API responses' }),
    ),
    Id: Type.Optional(Type.Integer({ description: 'EdgeGroup Identifier', examples: [1] })),
    Name: Type.Optional(Type.String()),
    PartialMatch: Type.Optional(Type.Boolean()),
    TagIds: Type.Optional(Type.Array(Type.Integer())),
  },
  { ref: 'portainer.EdgeGroup' },
)

export type PortainerEdgeGroup = Static<typeof PortainerEdgeGroupSchema>

export const PortainerEdgeJobEndpointMetaSchema = Type.Object(
  {
    CollectLogs: Type.Optional(Type.Boolean()),
    LogsStatus: Type.Optional(PortainerEdgeJobLogsStatusSchema),
  },
  { ref: 'portainer.EdgeJobEndpointMeta' },
)

export type PortainerEdgeJobEndpointMeta = Static<typeof PortainerEdgeJobEndpointMetaSchema>

export const PortainerEdgeJobSchema = Type.Object(
  {
    Created: Type.Optional(Type.Integer()),
    CronExpression: Type.Optional(Type.String()),
    EdgeGroups: Type.Optional(Type.Array(Type.Integer())),
    Endpoints: Type.Optional(Type.Record(Type.String(), PortainerEdgeJobEndpointMetaSchema)),
    GroupLogsCollection: Type.Optional(
      Type.Record(Type.String(), PortainerEdgeJobEndpointMetaSchema, {
        description: 'Field used for log collection of Endpoints belonging to EdgeGroups',
      }),
    ),
    Id: Type.Optional(Type.Integer({ description: 'EdgeJob Identifier', examples: [1] })),
    Name: Type.Optional(Type.String()),
    Recurring: Type.Optional(Type.Boolean()),
    ScriptPath: Type.Optional(Type.String()),
    Version: Type.Optional(Type.Integer()),
  },
  { ref: 'portainer.EdgeJob' },
)

export type PortainerEdgeJob = Static<typeof PortainerEdgeJobSchema>

export const PortainerStackDeploymentInfoSchema = Type.Object(
  {
    AdditionalFiles: Type.Optional(
      Type.Array(Type.String(), {
        description: 'AdditionalFiles are the additional files used for deploying the stack',
      }),
    ),
    ConfigFilePath: Type.Optional(
      Type.String({
        description:
          'ConfigFilePath is the path to the config file in the git repository used for deploying the stack',
      }),
    ),
    ConfigHash: Type.Optional(
      Type.String({
        description:
          'ConfigHash is the commit hash of the git repository used for deploying the stack',
      }),
    ),
    FileVersion: Type.Optional(
      Type.Integer({
        description: 'FileVersion is the version of the stack file, used to detect changes',
      }),
    ),
    ReferenceName: Type.Optional(
      Type.String({
        description: 'ReferenceName is the git reference (branch/tag) used for deploying the stack',
      }),
    ),
    RepositoryURL: Type.Optional(
      Type.String({
        description: 'RepositoryURL is the git repository URL used for deploying the stack',
      }),
    ),
    SourceID: Type.Optional(
      Type.Integer({ description: 'SourceID is the Source used for deploying the stack' }),
    ),
    Version: Type.Optional(
      Type.Integer({
        description:
          'Version is the version of the stack and also is the deployed version in edge agent',
      }),
    ),
  },
  { ref: 'portainer.StackDeploymentInfo' },
)

export type PortainerStackDeploymentInfo = Static<typeof PortainerStackDeploymentInfoSchema>

export const PortainerEdgeStackStatusDetailsSchema = Type.Object(
  {
    Acknowledged: Type.Optional(Type.Boolean()),
    Error: Type.Optional(Type.Boolean()),
    ImagesPulled: Type.Optional(Type.Boolean()),
    Ok: Type.Optional(Type.Boolean()),
    Pending: Type.Optional(Type.Boolean()),
    RemoteUpdateSuccess: Type.Optional(Type.Boolean()),
    Remove: Type.Optional(Type.Boolean()),
  },
  { ref: 'portainer.EdgeStackStatusDetails' },
)

export type PortainerEdgeStackStatusDetails = Static<typeof PortainerEdgeStackStatusDetailsSchema>

export const PortainerEdgeStackDeploymentStatusSchema = Type.Object(
  {
    Error: Type.Optional(Type.String()),
    RollbackTo: Type.Optional(Type.Integer({ description: 'EE only feature' })),
    Time: Type.Optional(Type.Integer()),
    Type: Type.Optional(PortainerEdgeStackStatusTypeSchema),
    Version: Type.Optional(Type.Integer()),
  },
  { ref: 'portainer.EdgeStackDeploymentStatus' },
)

export type PortainerEdgeStackDeploymentStatus = Static<
  typeof PortainerEdgeStackDeploymentStatusSchema
>

export const PortainerEdgeStackStatusSchema = Type.Object(
  {
    DeploymentInfo: Type.Optional(PortainerStackDeploymentInfoSchema),
    Details: Type.Optional(PortainerEdgeStackStatusDetailsSchema),
    EndpointID: Type.Optional(Type.Integer()),
    Error: Type.Optional(Type.String({ description: 'Deprecated' })),
    ReadyRePullImage: Type.Optional(
      Type.Boolean({
        description:
          'ReadyRePullImage is a flag to indicate whether the auto update is trigger to re-pull image',
      }),
    ),
    Status: Type.Optional(Type.Array(PortainerEdgeStackDeploymentStatusSchema)),
    Type: Type.Optional(PortainerEdgeStackStatusTypeSchema),
  },
  { ref: 'portainer.EdgeStackStatus' },
)

export type PortainerEdgeStackStatus = Static<typeof PortainerEdgeStackStatusSchema>

export const PortainerEdgeStackSchema = Type.Object(
  {
    CreatedBy: Type.Optional(
      Type.String({ description: 'The username which created this stack', examples: ['admin'] }),
    ),
    CreatedByUserId: Type.Optional(
      Type.String({ description: 'The username id which created this stack', examples: ['1'] }),
    ),
    CreationDate: Type.Optional(
      Type.Integer({
        description: 'StatusArray    map[EndpointID][]EdgeStackStatus `json:"StatusArray"`',
      }),
    ),
    DeploymentType: Type.Optional(PortainerEdgeStackDeploymentTypeSchema),
    EdgeGroups: Type.Optional(Type.Array(Type.Integer())),
    EntryPoint: Type.Optional(Type.String()),
    Id: Type.Optional(Type.Integer({ description: 'EdgeStack Identifier', examples: [1] })),
    ManifestPath: Type.Optional(Type.String()),
    Name: Type.Optional(Type.String()),
    NumDeployments: Type.Optional(Type.Integer()),
    ProjectPath: Type.Optional(Type.String()),
    Status: Type.Optional(Type.Record(Type.String(), PortainerEdgeStackStatusSchema)),
    UseManifestNamespaces: Type.Optional(
      Type.Boolean({ description: "Uses the manifest's namespaces instead of the default one" }),
    ),
    Version: Type.Optional(Type.Integer()),
  },
  { ref: 'portainer.EdgeStack' },
)

export type PortainerEdgeStack = Static<typeof PortainerEdgeStackSchema>

export const PortainerEnvironmentAgentDataSchema = Type.Object(
  { Version: Type.Optional(Type.String({ examples: ['1.0.0'] })) },
  { ref: 'portainer.EnvironmentAgentData' },
)

export type PortainerEnvironmentAgentData = Static<typeof PortainerEnvironmentAgentDataSchema>

export const PortainerEnvironmentEdgeSettingsSchema = Type.Object(
  {
    AsyncMode: Type.Boolean({
      description: 'Whether the device has been started in edge async mode',
    }),
    CommandInterval: Type.Integer({
      description: 'The command list interval for edge agent - used in edge async mode [seconds]',
      examples: [60],
    }),
    PingInterval: Type.Integer({
      description: 'The ping interval for edge agent - used in edge async mode [seconds]',
      examples: [60],
    }),
    SnapshotInterval: Type.Integer({
      description: 'The snapshot interval for edge agent - used in edge async mode [seconds]',
      examples: [60],
    }),
  },
  { ref: 'portainer.EnvironmentEdgeSettings' },
)

export type PortainerEnvironmentEdgeSettings = Static<typeof PortainerEnvironmentEdgeSettingsSchema>

export const PortainerEndpointSecuritySettingsSchema = Type.Object(
  {
    allowBindMountsForRegularUsers: Type.Boolean({
      description:
        'Whether non-administrator should be able to use bind mounts when creating containers',
      examples: [false],
    }),
    allowContainerCapabilitiesForRegularUsers: Type.Boolean({
      description: 'Whether non-administrator should be able to use container capabilities',
      examples: [true],
    }),
    allowDeviceMappingForRegularUsers: Type.Boolean({
      description: 'Whether non-administrator should be able to use device mapping',
      examples: [true],
    }),
    allowHostNamespaceForRegularUsers: Type.Boolean({
      description: 'Whether non-administrator should be able to use the host pid',
      examples: [true],
    }),
    allowPrivilegedModeForRegularUsers: Type.Boolean({
      description:
        'Whether non-administrator should be able to use privileged mode when creating containers',
      examples: [false],
    }),
    allowSecurityOptForRegularUsers: Type.Boolean({
      description: 'Whether non-administrator should be able to use security-opt settings',
      examples: [true],
    }),
    allowStackManagementForRegularUsers: Type.Boolean({
      description: 'Whether non-administrator should be able to manage stacks',
      examples: [true],
    }),
    allowSysctlSettingForRegularUsers: Type.Boolean({
      description: 'Whether non-administrator should be able to use sysctl settings',
      examples: [true],
    }),
    allowVolumeBrowserForRegularUsers: Type.Boolean({
      description: 'Whether non-administrator should be able to browse volumes',
      examples: [true],
    }),
    enableHostManagementFeatures: Type.Boolean({
      description: 'Whether host management features are enabled',
      examples: [true],
    }),
  },
  { ref: 'portainer.EndpointSecuritySettings' },
)

export type PortainerEndpointSecuritySettings = Static<
  typeof PortainerEndpointSecuritySettingsSchema
>

export const PortainerEndpointStatusSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2)],
  { ref: 'portainer.EndpointStatus' },
)

export type PortainerEndpointStatus = Static<typeof PortainerEndpointStatusSchema>

export const PortainerEndpointSchema = Type.Object(
  {
    Agent: PortainerEnvironmentAgentDataSchema,
    AzureCredentials: Type.Optional(PortainerAzureCredentialsSchema),
    ComposeSyntaxMaxVersion: Type.String({
      description: 'Maximum version of docker-compose',
      examples: ['3.8'],
    }),
    ContainerEngine: Type.String({
      description:
        "ContainerEngine represents the container engine type. This can be 'docker' or 'podman' when interacting directly with these environments, otherwise '' for kubernetes environments.",
      examples: ['docker'],
    }),
    Edge: PortainerEnvironmentEdgeSettingsSchema,
    EdgeCheckinInterval: Type.Integer({
      description: 'The check in interval for edge agent (in seconds)',
      examples: [5],
    }),
    EdgeID: Type.Optional(
      Type.String({
        description: 'The identifier of the edge agent associated with this environment(endpoint)',
      }),
    ),
    EdgeKey: Type.String({ description: 'The key which is used to map the agent to Portainer' }),
    EnableGPUManagement: Type.Optional(Type.Boolean()),
    Gpus: Type.Optional(Type.Array(PortainerPairSchema)),
    GroupId: Type.Integer({ description: 'Environment(Endpoint) group identifier', examples: [1] }),
    Heartbeat: Type.Optional(
      Type.Boolean({
        description: 'Heartbeat indicates the heartbeat status of an edge environment',
        examples: [true],
      }),
    ),
    Id: Type.Integer({ description: 'Environment(Endpoint) Identifier', examples: [1] }),
    Kubernetes: PortainerKubernetesDataSchema,
    LastCheckInDate: Type.Integer({
      description: 'LastCheckInDate mark last check-in date on checkin',
    }),
    Name: Type.String({ description: 'Environment(Endpoint) name', examples: ['my-environment'] }),
    PublicURL: Type.String({
      description: 'URL or IP address where exposed containers will be reachable',
      examples: ['docker.mydomain.tld:2375'],
    }),
    SecuritySettings: PortainerEndpointSecuritySettingsSchema,
    Snapshots: Type.Optional(
      Type.Array(PortainerDockerSnapshotSchema, { description: 'List of snapshots' }),
    ),
    Status: Type.Optional(PortainerEndpointStatusSchema),
    TLSConfig: PortainerTLSConfigurationSchema,
    TagIds: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'List of tag identifiers to which this environment(endpoint) is associated',
      }),
    ),
    TeamAccessPolicies: Type.Optional(PortainerTeamAccessPoliciesSchema),
    Type: PortainerEndpointTypeSchema,
    URL: Type.String({
      description: 'URL or IP address of the Docker host associated to this environment(endpoint)',
      examples: ['docker.mydomain.tld:2375'],
    }),
    UserAccessPolicies: Type.Optional(PortainerUserAccessPoliciesSchema),
    UserTrusted: Type.Optional(
      Type.Boolean({ description: 'Whether the device has been trusted or not by the user' }),
    ),
  },
  { ref: 'portainer.Endpoint' },
)

export type PortainerEndpoint = Static<typeof PortainerEndpointSchema>

export const PortainerEndpointGroupSchema = Type.Object(
  {
    Description: Type.String({
      description: 'Description associated to the environment(endpoint) group',
      examples: ['Environment(Endpoint) group description'],
    }),
    Id: Type.Integer({ description: 'Environment(Endpoint) group Identifier', examples: [1] }),
    Name: Type.String({
      description: 'Environment(Endpoint) group name',
      examples: ['my-environment-group'],
    }),
    TagIds: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'List of tags associated to this environment(endpoint) group',
      }),
    ),
    TeamAccessPolicies: Type.Optional(PortainerTeamAccessPoliciesSchema),
    UserAccessPolicies: Type.Optional(PortainerUserAccessPoliciesSchema),
  },
  { ref: 'portainer.EndpointGroup' },
)

export type PortainerEndpointGroup = Static<typeof PortainerEndpointGroupSchema>

export const PortainerGithubRegistryDataSchema = Type.Object(
  {
    OrganisationName: Type.Optional(Type.String()),
    UseOrganisation: Type.Optional(Type.Boolean()),
  },
  { ref: 'portainer.GithubRegistryData' },
)

export type PortainerGithubRegistryData = Static<typeof PortainerGithubRegistryDataSchema>

export const PortainerGitlabRegistryDataSchema = Type.Object(
  {
    InstanceURL: Type.Optional(Type.String()),
    ProjectId: Type.Optional(Type.Integer()),
    ProjectPath: Type.Optional(Type.String()),
  },
  { ref: 'portainer.GitlabRegistryData' },
)

export type PortainerGitlabRegistryData = Static<typeof PortainerGitlabRegistryDataSchema>

export const PortainerGlobalDeploymentOptionsSchema = Type.Object(
  { hideStacksFunctionality: Type.Optional(Type.Boolean({ examples: [false] })) },
  { ref: 'portainer.GlobalDeploymentOptions' },
)

export type PortainerGlobalDeploymentOptions = Static<typeof PortainerGlobalDeploymentOptionsSchema>

export const PortainerHelmUserRepositorySchema = Type.Object(
  {
    Id: Type.Optional(Type.Integer({ description: 'Membership Identifier', examples: [1] })),
    URL: Type.Optional(
      Type.String({
        description: 'Helm repository URL',
        examples: ['https://charts.bitnami.com/bitnami'],
      }),
    ),
    UserId: Type.Optional(Type.Integer({ description: 'User identifier', examples: [1] })),
  },
  { ref: 'portainer.HelmUserRepository' },
)

export type PortainerHelmUserRepository = Static<typeof PortainerHelmUserRepositorySchema>

export const PortainerInternalAuthSettingsSchema = Type.Object(
  { RequiredPasswordLength: Type.Optional(Type.Integer()) },
  { ref: 'portainer.InternalAuthSettings' },
)

export type PortainerInternalAuthSettings = Static<typeof PortainerInternalAuthSettingsSchema>

export const PortainerK8sNamespaceInfoSchema = Type.Object(
  {
    Annotations: Type.Optional(Type.Record(Type.String(), Type.String())),
    CreationDate: Type.Optional(Type.String()),
    Id: Type.Optional(Type.String()),
    IsDefault: Type.Optional(Type.Boolean()),
    IsSystem: Type.Optional(Type.Boolean()),
    Name: Type.Optional(Type.String()),
    NamespaceOwner: Type.Optional(Type.String()),
    ResourceQuota: Type.Optional(V1ResourceQuotaSchema),
    Status: Type.Optional(V1NamespaceStatusSchema),
    UnhealthyEventCount: Type.Optional(Type.Integer()),
  },
  { ref: 'portainer.K8sNamespaceInfo' },
)

export type PortainerK8sNamespaceInfo = Static<typeof PortainerK8sNamespaceInfoSchema>

export const PortainerK8sNodeLimitsSchema = Type.Object(
  { CPU: Type.Optional(Type.Integer()), Memory: Type.Optional(Type.Integer()) },
  { ref: 'portainer.K8sNodeLimits' },
)

export type PortainerK8sNodeLimits = Static<typeof PortainerK8sNodeLimitsSchema>

export const PortainerK8sNodesLimitsSchema = Type.Record(
  Type.String(),
  PortainerK8sNodeLimitsSchema,
  { ref: 'portainer.K8sNodesLimits' },
)

export type PortainerK8sNodesLimits = Static<typeof PortainerK8sNodesLimitsSchema>

export const PortainerMembershipRoleSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2)],
  { ref: 'portainer.MembershipRole' },
)

export type PortainerMembershipRole = Static<typeof PortainerMembershipRoleSchema>

export const PortainerOAuthSettingsSchema = Type.Object(
  {
    AccessTokenURI: Type.Optional(Type.String()),
    AuthStyle: Type.Optional(Oauth2AuthStyleSchema),
    AuthorizationURI: Type.Optional(Type.String()),
    ClientID: Type.Optional(Type.String()),
    ClientSecret: Type.Optional(Type.String()),
    DefaultTeamID: Type.Optional(Type.Integer()),
    KubeSecretKey: Type.Optional(Type.Array(Type.Integer())),
    LogoutURI: Type.Optional(Type.String()),
    OAuthAutoCreateUsers: Type.Optional(Type.Boolean()),
    RedirectURI: Type.Optional(Type.String()),
    ResourceURI: Type.Optional(Type.String()),
    SSO: Type.Optional(Type.Boolean()),
    Scopes: Type.Optional(Type.String()),
    UserIdentifier: Type.Optional(Type.String()),
  },
  { ref: 'portainer.OAuthSettings' },
)

export type PortainerOAuthSettings = Static<typeof PortainerOAuthSettingsSchema>

export const PortainerQuayRegistryDataSchema = Type.Object(
  {
    OrganisationName: Type.Optional(Type.String()),
    UseOrganisation: Type.Optional(Type.Boolean()),
  },
  { ref: 'portainer.QuayRegistryData' },
)

export type PortainerQuayRegistryData = Static<typeof PortainerQuayRegistryDataSchema>

export const PortainerRegistryTypeSchema = Type.Union(
  [
    Type.Literal(0),
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
    Type.Literal(6),
    Type.Literal(7),
    Type.Literal(8),
  ],
  { ref: 'portainer.RegistryType' },
)

export type PortainerRegistryType = Static<typeof PortainerRegistryTypeSchema>

export const PortainerRegistryManagementConfigurationSchema = Type.Object(
  {
    AccessToken: Type.Optional(Type.String()),
    AccessTokenExpiry: Type.Optional(Type.Integer()),
    Authentication: Type.Optional(Type.Boolean()),
    Ecr: Type.Optional(PortainerEcrDataSchema),
    Password: Type.Optional(Type.String()),
    TLSConfig: Type.Optional(PortainerTLSConfigurationSchema),
    Type: Type.Optional(PortainerRegistryTypeSchema),
    Username: Type.Optional(Type.String()),
  },
  { ref: 'portainer.RegistryManagementConfiguration' },
)

export type PortainerRegistryManagementConfiguration = Static<
  typeof PortainerRegistryManagementConfigurationSchema
>

export const PortainerRegistryAccessPoliciesSchema = Type.Object(
  {
    Namespaces: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Kubernetes specific fields (with kubernetes, namespaces have access to a registry, if users/teams have access to the same namespace, they have access to the registry)',
      }),
    ),
    TeamAccessPolicies: Type.Optional(PortainerTeamAccessPoliciesSchema),
    UserAccessPolicies: Type.Optional(PortainerUserAccessPoliciesSchema),
  },
  { ref: 'portainer.RegistryAccessPolicies' },
)

export type PortainerRegistryAccessPolicies = Static<typeof PortainerRegistryAccessPoliciesSchema>

export const PortainerRegistryAccessesSchema = Type.Record(
  Type.String(),
  PortainerRegistryAccessPoliciesSchema,
  { ref: 'portainer.RegistryAccesses' },
)

export type PortainerRegistryAccesses = Static<typeof PortainerRegistryAccessesSchema>

export const PortainerRegistrySchema = Type.Object(
  {
    AccessToken: Type.Optional(Type.String({ description: 'Stores temporary access token' })),
    AccessTokenExpiry: Type.Optional(Type.Integer()),
    Authentication: Type.Optional(
      Type.Boolean({
        description: 'Is authentication against this registry enabled',
        examples: [true],
      }),
    ),
    AuthorizedTeams: Type.Optional(
      Type.Array(Type.Integer(), { description: 'Deprecated in DBVersion == 18' }),
    ),
    AuthorizedUsers: Type.Optional(
      Type.Array(Type.Integer(), { description: 'Deprecated in DBVersion == 18' }),
    ),
    BaseURL: Type.Optional(
      Type.String({
        description: 'Base URL, introduced for ProGet registry',
        examples: ['registry.mydomain.tld:2375'],
      }),
    ),
    Ecr: Type.Optional(PortainerEcrDataSchema),
    Github: Type.Optional(PortainerGithubRegistryDataSchema),
    Gitlab: Type.Optional(PortainerGitlabRegistryDataSchema),
    Id: Type.Optional(Type.Integer({ description: 'Registry Identifier', examples: [1] })),
    ManagementConfiguration: Type.Optional(PortainerRegistryManagementConfigurationSchema),
    Name: Type.Optional(Type.String({ description: 'Registry Name', examples: ['my-registry'] })),
    Password: Type.Optional(
      Type.String({
        description: 'Password or SecretAccessKey used to authenticate against this registry',
        examples: ['registry_password'],
      }),
    ),
    Quay: Type.Optional(PortainerQuayRegistryDataSchema),
    RegistryAccesses: Type.Optional(PortainerRegistryAccessesSchema),
    TeamAccessPolicies: Type.Optional(PortainerTeamAccessPoliciesSchema),
    Type: Type.Optional(PortainerRegistryTypeSchema),
    URL: Type.Optional(
      Type.String({
        description: 'URL or IP address of the Docker registry',
        examples: ['registry.mydomain.tld:2375'],
      }),
    ),
    UserAccessPolicies: Type.Optional(PortainerUserAccessPoliciesSchema),
    Username: Type.Optional(
      Type.String({
        description: 'Username or AccessKeyID used to authenticate against this registry',
        examples: ['registry user'],
      }),
    ),
  },
  { ref: 'portainer.Registry' },
)

export type PortainerRegistry = Static<typeof PortainerRegistrySchema>

export const PortainerRoleSchema = Type.Object(
  {
    Authorizations: Type.Optional(PortainerAuthorizationsSchema),
    Description: Type.Optional(
      Type.String({
        description: 'Role description',
        examples: ['Read-only access of all resources in an environment(endpoint)'],
      }),
    ),
    Id: Type.Optional(Type.Integer({ description: 'Role Identifier', examples: [1] })),
    Name: Type.Optional(Type.String({ description: 'Role name', examples: ['HelpDesk'] })),
    Priority: Type.Optional(Type.Integer()),
  },
  { ref: 'portainer.Role' },
)

export type PortainerRole = Static<typeof PortainerRoleSchema>

export const PortainerSSLSettingsSchema = Type.Object(
  {
    certPath: Type.Optional(Type.String()),
    httpEnabled: Type.Optional(Type.Boolean()),
    keyPath: Type.Optional(Type.String()),
    selfSigned: Type.Optional(Type.Boolean()),
  },
  { ref: 'portainer.SSLSettings' },
)

export type PortainerSSLSettings = Static<typeof PortainerSSLSettingsSchema>

export const PortainerSettingsSchema = Type.Object(
  {
    AgentSecret: Type.Optional(
      Type.String({ description: 'Container environment parameter AGENT_SECRET' }),
    ),
    AllowBindMountsForRegularUsers: Type.Optional(Type.Boolean()),
    AllowContainerCapabilitiesForRegularUsers: Type.Optional(Type.Boolean()),
    AllowDeviceMappingForRegularUsers: Type.Optional(Type.Boolean()),
    AllowHostNamespaceForRegularUsers: Type.Optional(Type.Boolean()),
    AllowPrivilegedModeForRegularUsers: Type.Optional(Type.Boolean()),
    AllowStackManagementForRegularUsers: Type.Optional(Type.Boolean()),
    AllowVolumeBrowserForRegularUsers: Type.Optional(Type.Boolean()),
    AuthenticationMethod: Type.Optional(PortainerAuthenticationMethodSchema),
    BlackListedLabels: Type.Optional(
      Type.Array(PortainerPairSchema, {
        description:
          'A list of label name & value that will be used to hide containers when querying containers',
      }),
    ),
    DisplayDonationHeader: Type.Optional(Type.Boolean({ description: 'Deprecated fields' })),
    DisplayExternalContributors: Type.Optional(Type.Boolean()),
    Edge: Type.Optional(PortainerEdgeSchema),
    EdgeAgentCheckinInterval: Type.Optional(
      Type.Integer({
        description: 'The default check in interval for edge agent (in seconds)',
        examples: [5],
      }),
    ),
    EdgePortainerUrl: Type.Optional(
      Type.String({ description: 'EdgePortainerURL is the URL that is exposed to edge agents' }),
    ),
    EnableEdgeComputeFeatures: Type.Optional(
      Type.Boolean({ description: 'Whether edge compute features are enabled' }),
    ),
    EnableHostManagementFeatures: Type.Optional(
      Type.Boolean({ description: 'Deprecated fields v26' }),
    ),
    EnforceEdgeID: Type.Optional(
      Type.Boolean({
        description: 'EnforceEdgeID makes Portainer store the Edge ID instead of accepting anyone',
        examples: [false],
      }),
    ),
    FeatureFlagSettings: Type.Optional(Type.Record(Type.String(), Type.Boolean())),
    ForceSecureCookies: Type.Optional(
      Type.Boolean({
        description:
          'ForceSecureCookies forces the Secure attribute on auth cookies regardless of detected scheme.\nEnable when Portainer runs behind a TLS-terminating proxy.',
        examples: [false],
      }),
    ),
    GlobalDeploymentOptions: Type.Optional(PortainerGlobalDeploymentOptionsSchema),
    HelmRepositoryURL: Type.Optional(
      Type.String({
        description: 'Helm repository URL, defaults to "https://charts.bitnami.com/bitnami"',
        examples: ['https://charts.bitnami.com/bitnami'],
      }),
    ),
    InternalAuthSettings: Type.Optional(PortainerInternalAuthSettingsSchema),
    IsDockerDesktopExtension: Type.Optional(Type.Boolean()),
    KubeconfigExpiry: Type.Optional(
      Type.String({ description: 'The expiry of a Kubeconfig', examples: ['24h'] }),
    ),
    KubectlShellImage: Type.Optional(
      Type.String({
        description: 'KubectlImage, defaults to portainer/kubectl-shell',
        examples: ['portainer/kubectl-shell'],
      }),
    ),
    LDAPSettings: Type.Optional(PortainerLDAPSettingsSchema),
    LogoURL: Type.Optional(
      Type.String({
        description:
          'URL to a logo that will be displayed on the login page as well as on top of the sidebar. Will use default Portainer logo when value is empty string',
        examples: ['https://mycompany.mydomain.tld/logo.png'],
      }),
    ),
    OAuthSettings: Type.Optional(PortainerOAuthSettingsSchema),
    SnapshotInterval: Type.Optional(
      Type.String({
        description: 'The interval in which environment(endpoint) snapshots are created',
        examples: ['5m'],
      }),
    ),
    TemplatesURL: Type.Optional(
      Type.String({
        description:
          'URL to the templates that will be displayed in the UI when navigating to App Templates',
        examples: ['https://raw.githubusercontent.com/portainer/templates/master/templates.json'],
      }),
    ),
    TrustOnFirstConnect: Type.Optional(
      Type.Boolean({
        description:
          'TrustOnFirstConnect makes Portainer accepting edge agent connection by default',
        examples: [false],
      }),
    ),
    UserSessionTimeout: Type.Optional(
      Type.String({ description: 'The duration of a user session', examples: ['5m'] }),
    ),
  },
  { ref: 'portainer.Settings' },
)

export type PortainerSettings = Static<typeof PortainerSettingsSchema>

export const PortainerSourceTypeSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)],
  { ref: 'portainer.SourceType' },
)

export type PortainerSourceType = Static<typeof PortainerSourceTypeSchema>

export const PortainerSourceSchema = Type.Object(
  {
    administratorsOnly: Type.Optional(Type.Boolean()),
    git: Type.Optional(GittypesGitSourceSchema),
    helm: Type.Optional(PortainerHelmConfigSchema),
    id: Type.Optional(Type.Integer({ examples: [1] })),
    interval: Type.Optional(Type.String({ examples: ['5m'] })),
    lastSync: Type.Optional(Type.Integer({ examples: [1587399600] })),
    name: Type.Optional(Type.String({ examples: ['my-source'] })),
    ownerID: Type.Optional(Type.Integer()),
    public: Type.Optional(Type.Boolean()),
    registry: Type.Optional(PortainerRegistrySchema),
    status: Type.Optional(PortainerSourceStatusSchema),
    statusError: Type.Optional(Type.String()),
    teamAccesses: Type.Optional(Type.Array(Type.Integer())),
    type: Type.Optional(PortainerSourceTypeSchema),
    userAccesses: Type.Optional(Type.Array(Type.Integer())),
  },
  { ref: 'portainer.Source' },
)

export type PortainerSource = Static<typeof PortainerSourceSchema>

export const PortainerStackStatusSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)],
  { ref: 'portainer.StackStatus' },
)

export type PortainerStackStatus = Static<typeof PortainerStackStatusSchema>

export const PortainerStackDeploymentStatusSchema = Type.Object(
  {
    Message: Type.Optional(Type.String({ description: 'populated on Error entries' })),
    Status: Type.Optional(PortainerStackStatusSchema),
    Time: Type.Optional(Type.Integer()),
  },
  { ref: 'portainer.StackDeploymentStatus' },
)

export type PortainerStackDeploymentStatus = Static<typeof PortainerStackDeploymentStatusSchema>

export const PortainerStackOptionSchema = Type.Object(
  {
    HelmAtomic: Type.Optional(
      Type.Boolean({
        description:
          'Enable atomic rollback on failure (Helm --atomic flag for Kubernetes Helm stacks)',
        examples: [false],
      }),
    ),
    Prune: Type.Optional(
      Type.Boolean({
        description: 'Prune services that are no longer referenced',
        examples: [false],
      }),
    ),
  },
  { ref: 'portainer.StackOption' },
)

export type PortainerStackOption = Static<typeof PortainerStackOptionSchema>

export const PortainerStackSchema = Type.Object(
  {
    AdditionalFiles: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Only applies when deploying stack with multiple files',
      }),
    ),
    AutoUpdate: Type.Optional(PortainerAutoUpdateSettingsSchema),
    CreatedBy: Type.Optional(
      Type.String({ description: 'The username which created this stack', examples: ['admin'] }),
    ),
    CreationDate: Type.Optional(
      Type.Integer({
        description: 'The date in unix time when stack was created',
        examples: [1587399600],
      }),
    ),
    CurrentDeploymentInfo: Type.Optional(PortainerStackDeploymentInfoSchema),
    DeploymentStartStatus: Type.Optional(PortainerStackStatusSchema),
    DeploymentStatus: Type.Optional(
      Type.Array(PortainerStackDeploymentStatusSchema, {
        description:
          'DeploymentStatus records the status progression of the current deployment.\nCleared when a new deployment starts.',
      }),
    ),
    EndpointId: Type.Optional(
      Type.Integer({
        description:
          'Environment(Endpoint) identifier. Reference the environment(endpoint) that will be used for deployment',
        examples: [1],
      }),
    ),
    EntryPoint: Type.Optional(
      Type.String({
        description:
          'EntryPoint is the path to the config file relative to the project root.\nNOTE: For git stacks this mirrors GitConfig.ConfigFilePath and the two are kept in sync\nby stackUpdateGit. The deploy command builder (compose_unpacker_cmd_builder) uses this\nfield directly; Kubernetes deploy and git clone operations use GitConfig.ConfigFilePath.',
        examples: ['docker-compose.yml'],
      }),
    ),
    Env: Type.Optional(
      Type.Array(PortainerPairSchema, {
        description: 'A list of environment(endpoint) variables used during stack deployment',
      }),
    ),
    FromAppTemplate: Type.Optional(
      Type.Boolean({ description: 'Whether the stack is from a app template', examples: [false] }),
    ),
    GitConfig: Type.Optional(GittypesRepoConfigSchema),
    Id: Type.Optional(Type.Integer({ description: 'Stack Identifier', examples: [1] })),
    Name: Type.Optional(Type.String({ description: 'Stack name', examples: ['myStack'] })),
    Namespace: Type.Optional(
      Type.String({
        description: 'Kubernetes namespace if stack is a kube application',
        examples: ['default'],
      }),
    ),
    Option: Type.Optional(PortainerStackOptionSchema),
    ProjectPath: Type.Optional(
      Type.String({
        description: 'Path on disk to the repository hosting the Stack file',
        examples: ['/data/compose/myStack_jpofkc0i9uo9wtx1zesuk649w'],
      }),
    ),
    ResourceControl: Type.Optional(PortainerResourceControlSchema),
    Status: Type.Optional(PortainerStackStatusSchema),
    SwarmId: Type.Optional(
      Type.String({
        description: 'Cluster identifier of the Swarm cluster where the stack is deployed',
        examples: ['jpofkc0i9uo9wtx1zesuk649w'],
      }),
    ),
    Type: Type.Optional(PortainerStackTypeSchema),
    UpdateDate: Type.Optional(
      Type.Integer({
        description: 'The date in unix time when stack was last updated',
        examples: [1587399600],
      }),
    ),
    UpdatedBy: Type.Optional(
      Type.String({ description: 'The username which last updated this stack', examples: ['bob'] }),
    ),
    WorkflowID: Type.Optional(
      Type.Integer({
        description: 'WorkflowID is the ID of the Workflow that owns the Source for this stack.',
      }),
    ),
  },
  { ref: 'portainer.Stack' },
)

export type PortainerStack = Static<typeof PortainerStackSchema>

export const PortainerTagSchema = Type.Object(
  {
    EndpointGroups: Type.Optional(
      Type.Record(Type.String(), Type.Boolean(), {
        description: 'A set of environment(endpoint) group ids that have this tag',
      }),
    ),
    Endpoints: Type.Optional(
      Type.Record(Type.String(), Type.Boolean(), {
        description: 'A set of environment(endpoint) ids that have this tag',
      }),
    ),
    ID: Type.Optional(Type.Integer({ description: 'Tag identifier', examples: [1] })),
    Name: Type.Optional(Type.String({ description: 'Tag name', examples: ['org/acme'] })),
  },
  { ref: 'portainer.Tag' },
)

export type PortainerTag = Static<typeof PortainerTagSchema>

export const PortainerTeamSchema = Type.Object(
  {
    DenyPortainerAccess: Type.Optional(
      Type.Boolean({
        description: 'Whether members of this team are denied access to Portainer itself (EE only)',
        examples: [false],
      }),
    ),
    Id: Type.Optional(Type.Integer({ description: 'Team Identifier', examples: [1] })),
    Name: Type.Optional(Type.String({ description: 'Team name', examples: ['developers'] })),
  },
  { ref: 'portainer.Team' },
)

export type PortainerTeam = Static<typeof PortainerTeamSchema>

export const PortainerTeamMembershipSchema = Type.Object(
  {
    Id: Type.Optional(Type.Integer({ description: 'Membership Identifier', examples: [1] })),
    Role: Type.Optional(PortainerMembershipRoleSchema),
    TeamID: Type.Optional(Type.Integer({ description: 'Team identifier', examples: [1] })),
    UserID: Type.Optional(Type.Integer({ description: 'User identifier', examples: [1] })),
  },
  { ref: 'portainer.TeamMembership' },
)

export type PortainerTeamMembership = Static<typeof PortainerTeamMembershipSchema>

export const PortainerTemplateEnvSelectSchema = Type.Object(
  {
    default: Type.Optional(
      Type.Boolean({
        description: 'Will set this choice as the default choice',
        examples: [false],
      }),
    ),
    text: Type.Optional(
      Type.String({
        description: 'Some text that will displayed as a choice',
        examples: ['text value'],
      }),
    ),
    value: Type.Optional(
      Type.String({
        description: 'A value that will be associated to the choice',
        examples: ['value'],
      }),
    ),
  },
  { ref: 'portainer.TemplateEnvSelect' },
)

export type PortainerTemplateEnvSelect = Static<typeof PortainerTemplateEnvSelectSchema>

export const PortainerTemplateEnvSchema = Type.Object(
  {
    default: Type.Optional(
      Type.String({
        description: 'Default value that will be set for the variable',
        examples: ['default_value'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Content of the tooltip that will be generated in the UI',
        examples: ['MySQL root account password'],
      }),
    ),
    label: Type.Optional(
      Type.String({
        description: 'Text for the label that will be generated in the UI',
        examples: ['Root password'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'name of the environment(endpoint) variable',
        examples: ['MYSQL_ROOT_PASSWORD'],
      }),
    ),
    preset: Type.Optional(
      Type.Boolean({
        description: 'If set to true, will not generate any input for this variable in the UI',
        examples: [false],
      }),
    ),
    select: Type.Optional(
      Type.Array(PortainerTemplateEnvSelectSchema, {
        description: 'A list of name/value that will be used to generate a dropdown in the UI',
      }),
    ),
  },
  { ref: 'portainer.TemplateEnv' },
)

export type PortainerTemplateEnv = Static<typeof PortainerTemplateEnvSchema>

export const PortainerTemplateRepositorySchema = Type.Object(
  {
    stackfile: Type.Optional(
      Type.String({
        description: 'Path to the stack file inside the git repository',
        examples: ['./subfolder/docker-compose.yml'],
      }),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'URL of a git repository used to deploy a stack template. Mandatory for a Swarm/Compose stack template',
        examples: ['https://github.com/portainer/portainer-compose'],
      }),
    ),
  },
  { ref: 'portainer.TemplateRepository' },
)

export type PortainerTemplateRepository = Static<typeof PortainerTemplateRepositorySchema>

export const PortainerTemplateTypeSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)],
  { ref: 'portainer.TemplateType' },
)

export type PortainerTemplateType = Static<typeof PortainerTemplateTypeSchema>

export const PortainerTemplateVolumeSchema = Type.Object(
  {
    bind: Type.Optional(Type.String({ description: 'Path on the host', examples: ['/tmp'] })),
    container: Type.Optional(
      Type.String({ description: 'Path inside the container', examples: ['/data'] }),
    ),
    readonly: Type.Optional(
      Type.Boolean({ description: 'Whether the volume used should be readonly', examples: [true] }),
    ),
  },
  { ref: 'portainer.TemplateVolume' },
)

export type PortainerTemplateVolume = Static<typeof PortainerTemplateVolumeSchema>

export const PortainerTemplateSchema = Type.Object(
  {
    administrator_only: Type.Optional(
      Type.Boolean({
        description: 'Whether the template should be available to administrators only',
        examples: [true],
      }),
    ),
    categories: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of categories associated to the template',
        examples: [['database']],
      }),
    ),
    command: Type.Optional(
      Type.String({
        description: 'The command that will be executed in a container template',
        examples: ['ls -lah'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Description of the template',
        examples: ['High performance web server'],
      }),
    ),
    env: Type.Optional(
      Type.Array(PortainerTemplateEnvSchema, {
        description:
          'A list of environment(endpoint) variables used during the template deployment',
      }),
    ),
    hostname: Type.Optional(
      Type.String({ description: 'Container hostname', examples: ['mycontainer'] }),
    ),
    id: Type.Optional(
      Type.Integer({
        description: 'Mandatory container/stack fields\nTemplate Identifier',
        examples: [1],
      }),
    ),
    image: Type.Optional(
      Type.String({
        description:
          'Mandatory container fields\nImage associated to a container template. Mandatory for a container template',
        examples: ['nginx:latest'],
      }),
    ),
    interactive: Type.Optional(
      Type.Boolean({
        description:
          'Whether the container should be started in\ninteractive mode (-i -t equivalent on the CLI)',
        examples: [true],
      }),
    ),
    labels: Type.Optional(Type.Array(PortainerPairSchema, { description: 'Container labels' })),
    logo: Type.Optional(
      Type.String({
        description: "URL of the template's logo",
        examples: ['https://portainer.io/img/logo.svg'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Optional stack/container fields\nDefault name for the stack/container to be used on deployment',
        examples: ['mystackname'],
      }),
    ),
    network: Type.Optional(
      Type.String({
        description:
          'Name of a network that will be used on container deployment if it exists inside the environment(endpoint)',
        examples: ['mynet'],
      }),
    ),
    note: Type.Optional(
      Type.String({
        description: 'A note that will be displayed in the UI. Supports HTML content',
        examples: ['This is my <b>custom</b> template'],
      }),
    ),
    platform: Type.Optional(
      Type.String({
        description:
          "Platform associated to the template.\nValid values are: 'linux', 'windows' or leave empty for multi-platform",
        examples: ['linux'],
      }),
    ),
    ports: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of ports exposed by the container',
        examples: [['8080:80/tcp']],
      }),
    ),
    privileged: Type.Optional(
      Type.Boolean({
        description: 'Whether the container should be started in privileged mode',
        examples: [true],
      }),
    ),
    registry: Type.Optional(
      Type.String({
        description:
          'Optional container fields\nThe URL of a registry associated to the image for a container template',
        examples: ['quay.io'],
      }),
    ),
    repository: Type.Optional(PortainerTemplateRepositorySchema),
    restart_policy: Type.Optional(
      Type.String({ description: 'Container restart policy', examples: ['on-failure'] }),
    ),
    stackFile: Type.Optional(
      Type.String({
        description: 'Mandatory Edge stack fields\nStack file used for this template',
      }),
    ),
    title: Type.Optional(
      Type.String({ description: 'Title of the template', examples: ['Nginx'] }),
    ),
    type: Type.Optional(PortainerTemplateTypeSchema),
    volumes: Type.Optional(
      Type.Array(PortainerTemplateVolumeSchema, {
        description: 'A list of volumes used during the container template deployment',
      }),
    ),
  },
  { ref: 'portainer.Template' },
)

export type PortainerTemplate = Static<typeof PortainerTemplateSchema>

export const PortainerUserRoleSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2)],
  { ref: 'portainer.UserRole' },
)

export type PortainerUserRole = Static<typeof PortainerUserRoleSchema>

export const PortainerUserThemeSettingsSchema = Type.Object(
  {
    color: Type.Optional(
      Type.Union(
        [
          Type.Literal('dark'),
          Type.Literal('light'),
          Type.Literal('highcontrast'),
          Type.Literal('auto'),
          Type.Literal(''),
        ],
        { description: 'Color represents the color theme of the UI', examples: ['dark'] },
      ),
    ),
  },
  { ref: 'portainer.UserThemeSettings' },
)

export type PortainerUserThemeSettings = Static<typeof PortainerUserThemeSettingsSchema>

export const PortainerUserSchema = Type.Object(
  {
    Id: Type.Integer({ description: 'User Identifier', examples: [1] }),
    Role: PortainerUserRoleSchema,
    ThemeSettings: Type.Optional(PortainerUserThemeSettingsSchema),
    TokenIssueAt: Type.Optional(Type.Integer({ examples: [1] })),
    UseCache: Type.Optional(Type.Boolean({ examples: [true] })),
    Username: Type.String({ examples: ['bob'] }),
  },
  { ref: 'portainer.User' },
)

export type PortainerUser = Static<typeof PortainerUserSchema>

export const PortainerWebhookTypeSchema = Type.Union([Type.Literal(0), Type.Literal(1)], {
  ref: 'portainer.WebhookType',
})

export type PortainerWebhookType = Static<typeof PortainerWebhookTypeSchema>

export const PortainerWebhookSchema = Type.Object(
  {
    EndpointId: Type.Optional(Type.Integer()),
    Id: Type.Optional(Type.Integer({ description: 'Webhook Identifier', examples: [1] })),
    RegistryId: Type.Optional(Type.Integer()),
    ResourceId: Type.Optional(Type.String()),
    Token: Type.Optional(Type.String()),
    Type: Type.Optional(PortainerWebhookTypeSchema),
  },
  { ref: 'portainer.Webhook' },
)

export type PortainerWebhook = Static<typeof PortainerWebhookSchema>

export const RegistriesRegistryConfigurePayloadSchema = Type.Object(
  {
    Authentication: Type.Boolean({
      description: 'Is authentication against this registry enabled',
      examples: [false],
    }),
    Password: Type.Optional(
      Type.String({
        description:
          'Password used to authenticate against this registry. required when Authentication is true',
        examples: ['registry_password'],
      }),
    ),
    Region: Type.Optional(Type.String({ description: 'ECR region' })),
    TLS: Type.Optional(Type.Boolean({ description: 'Use TLS', examples: [true] })),
    TLSCACertFile: Type.Optional(
      Type.Array(Type.Integer(), { description: 'The TLS CA certificate file' }),
    ),
    TLSCertFile: Type.Optional(
      Type.Array(Type.Integer(), { description: 'The TLS client certificate file' }),
    ),
    TLSKeyFile: Type.Optional(
      Type.Array(Type.Integer(), { description: 'The TLS client key file' }),
    ),
    TLSSkipVerify: Type.Optional(
      Type.Boolean({
        description: 'Skip the verification of the server TLS certificate',
        examples: [false],
      }),
    ),
    Username: Type.Optional(
      Type.String({
        description:
          'Username used to authenticate against this registry. Required when Authentication is true',
        examples: ['registry_user'],
      }),
    ),
  },
  { ref: 'registries.registryConfigurePayload' },
)

export type RegistriesRegistryConfigurePayload = Static<
  typeof RegistriesRegistryConfigurePayloadSchema
>

export const RegistriesRegistryCreatePayloadSchema = Type.Object(
  {
    Authentication: Type.Boolean({
      description: 'Is authentication against this registry enabled',
      examples: [false],
    }),
    BaseURL: Type.Optional(
      Type.String({
        description: 'BaseURL required for ProGet registry',
        examples: ['registry.mydomain.tld:2375'],
      }),
    ),
    Ecr: Type.Optional(PortainerEcrDataSchema),
    Gitlab: Type.Optional(PortainerGitlabRegistryDataSchema),
    Name: Type.String({
      description: 'Name that will be used to identify this registry',
      examples: ['my-registry'],
    }),
    Password: Type.Optional(
      Type.String({
        description:
          'Password used to authenticate against this registry. required when Authentication is true',
        examples: ['registry_password'],
      }),
    ),
    Quay: Type.Optional(PortainerQuayRegistryDataSchema),
    TLS: Type.Optional(Type.Boolean({ description: 'Use TLS', examples: [true] })),
    Type: PortainerRegistryTypeSchema,
    URL: Type.String({
      description: 'URL or IP address of the Docker registry',
      examples: ['registry.mydomain.tld:2375/feed'],
    }),
    Username: Type.Optional(
      Type.String({
        description:
          'Username used to authenticate against this registry. Required when Authentication is true',
        examples: ['registry_user'],
      }),
    ),
  },
  { ref: 'registries.registryCreatePayload' },
)

export type RegistriesRegistryCreatePayload = Static<typeof RegistriesRegistryCreatePayloadSchema>

export const RegistriesRegistryPingPayloadSchema = Type.Object(
  {
    Password: Type.Optional(
      Type.String({
        description: 'Password used to authenticate against this registry',
        examples: ['registry_password'],
      }),
    ),
    TLS: Type.Optional(Type.Boolean({ description: 'Use TLS', examples: [true] })),
    Type: PortainerRegistryTypeSchema,
    URL: Type.String({
      description: 'URL or IP address of the Docker registry',
      examples: ['registry-1.docker.io'],
    }),
    Username: Type.Optional(
      Type.String({
        description: 'Username used to authenticate against this registry',
        examples: ['registry_user'],
      }),
    ),
  },
  { ref: 'registries.registryPingPayload' },
)

export type RegistriesRegistryPingPayload = Static<typeof RegistriesRegistryPingPayloadSchema>

export const RegistriesRegistryPingResponseSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({
        description: 'Message provides details about the connection test result',
        examples: ['Registry connection successful'],
      }),
    ),
    success: Type.Optional(
      Type.Boolean({
        description: 'Success indicates if the registry connection was successful',
        examples: [true],
      }),
    ),
  },
  { ref: 'registries.registryPingResponse' },
)

export type RegistriesRegistryPingResponse = Static<typeof RegistriesRegistryPingResponseSchema>

export const RegistriesRegistryUpdatePayloadSchema = Type.Object(
  {
    Authentication: Type.Boolean({
      description: 'Is authentication against this registry enabled',
      examples: [false],
    }),
    BaseURL: Type.Optional(
      Type.String({
        description: 'BaseURL is used for quay registry',
        examples: ['registry.mydomain.tld:2375'],
      }),
    ),
    Ecr: Type.Optional(PortainerEcrDataSchema),
    Name: Type.String({
      description: 'Name that will be used to identify this registry',
      examples: ['my-registry'],
    }),
    Password: Type.Optional(
      Type.String({
        description:
          'Password used to authenticate against this registry. required when Authentication is true',
        examples: ['registry_password'],
      }),
    ),
    Quay: Type.Optional(PortainerQuayRegistryDataSchema),
    RegistryAccesses: Type.Optional(PortainerRegistryAccessesSchema),
    URL: Type.String({
      description: 'URL or IP address of the Docker registry',
      examples: ['registry.mydomain.tld:2375'],
    }),
    Username: Type.Optional(
      Type.String({
        description:
          'Username used to authenticate against this registry. Required when Authentication is true',
        examples: ['registry_user'],
      }),
    ),
  },
  { ref: 'registries.registryUpdatePayload' },
)

export type RegistriesRegistryUpdatePayload = Static<typeof RegistriesRegistryUpdatePayloadSchema>

export const ReleaseFileSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(Type.Integer(), { description: 'Data is the template as byte data.' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name is the path-like name of the template.' }),
    ),
  },
  { ref: 'release.File' },
)

export type ReleaseFile = Static<typeof ReleaseFileSchema>

export const ReleaseDependencySchema = Type.Object(
  {
    alias: Type.Optional(
      Type.String({ description: 'Alias usable alias to be used for the chart' }),
    ),
    condition: Type.Optional(
      Type.String({
        description:
          'A yaml path that resolves to a boolean, used for enabling/disabling charts (e.g. subchart1.enabled )',
      }),
    ),
    enabled: Type.Optional(
      Type.Boolean({ description: 'Enabled bool determines if chart should be loaded' }),
    ),
    'import-values': Type.Optional(
      Type.Array(Type.Any(), {
        description:
          'ImportValues holds the mapping of source values to parent key to be imported. Each item can be a\nstring or pair of child/parent sublist items.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "Name is the name of the dependency.\n\nThis must mach the name in the dependency's Chart.yaml.",
      }),
    ),
    repository: Type.Optional(
      Type.String({
        description:
          'The URL to the repository.\n\nAppending `index.yaml` to this string should result in a URL that can be\nused to fetch the repository index.',
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Tags can be used to group charts for enabling/disabling together',
      }),
    ),
    version: Type.Optional(
      Type.String({
        description:
          'Version is the version (range) of this chart.\n\nA lock file will always produce a single version, while a dependency\nmay contain a semantic version range.',
      }),
    ),
  },
  { ref: 'release.Dependency' },
)

export type ReleaseDependency = Static<typeof ReleaseDependencySchema>

export const ReleaseLockSchema = Type.Object(
  {
    dependencies: Type.Optional(
      Type.Array(ReleaseDependencySchema, {
        description: 'Dependencies is the list of dependencies that this lock file has locked.',
      }),
    ),
    digest: Type.Optional(
      Type.String({ description: 'Digest is a hash of the dependencies in Chart.yaml.' }),
    ),
    generated: Type.Optional(
      Type.String({ description: 'Generated is the date the lock file was last generated.' }),
    ),
  },
  { ref: 'release.Lock' },
)

export type ReleaseLock = Static<typeof ReleaseLockSchema>

export const ReleaseMaintainerSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({
        description: 'Email is an optional email address to contact the named maintainer',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name is a user name or organization name' })),
    url: Type.Optional(
      Type.String({ description: 'URL is an optional URL to an address for the named maintainer' }),
    ),
  },
  { ref: 'release.Maintainer' },
)

export type ReleaseMaintainer = Static<typeof ReleaseMaintainerSchema>

export const ReleaseMetadataSchema = Type.Object(
  {
    annotations: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Annotations are additional mappings uninterpreted by Helm,\nmade available for inspection by other applications.',
      }),
    ),
    apiVersion: Type.Optional(
      Type.String({ description: 'The API Version of this chart. Required.' }),
    ),
    appVersion: Type.Optional(
      Type.String({ description: 'The version of the application enclosed inside of this chart.' }),
    ),
    condition: Type.Optional(
      Type.String({ description: 'The condition to check to enable chart' }),
    ),
    dependencies: Type.Optional(
      Type.Array(ReleaseDependencySchema, {
        description: 'Dependencies are a list of dependencies for a chart.',
      }),
    ),
    deprecated: Type.Optional(
      Type.Boolean({ description: 'Whether or not this chart is deprecated' }),
    ),
    description: Type.Optional(
      Type.String({ description: 'A one-sentence description of the chart' }),
    ),
    home: Type.Optional(
      Type.String({
        description: 'The URL to a relevant project page, git repo, or contact person',
      }),
    ),
    icon: Type.Optional(Type.String({ description: 'The URL to an icon file.' })),
    keywords: Type.Optional(
      Type.Array(Type.String(), { description: 'A list of string keywords' }),
    ),
    kubeVersion: Type.Optional(
      Type.String({
        description:
          'KubeVersion is a SemVer constraint specifying the version of Kubernetes required.',
      }),
    ),
    maintainers: Type.Optional(
      Type.Array(ReleaseMaintainerSchema, {
        description: 'A list of name and URL/email address combinations for the maintainer(s)',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the chart. Required.' })),
    sources: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Source is the URL to the source code of this chart',
      }),
    ),
    tags: Type.Optional(Type.String({ description: 'The tags to check to enable chart' })),
    type: Type.Optional(
      Type.String({ description: 'Specifies the chart type: application or library' }),
    ),
    version: Type.Optional(
      Type.String({ description: 'A SemVer 2 conformant version string of the chart. Required.' }),
    ),
  },
  { ref: 'release.Metadata' },
)

export type ReleaseMetadata = Static<typeof ReleaseMetadataSchema>

export const ReleaseChartSchema = Type.Object(
  {
    files: Type.Optional(
      Type.Array(ReleaseFileSchema, {
        description:
          'Files are miscellaneous files in a chart archive,\ne.g. README, LICENSE, etc.',
      }),
    ),
    lock: Type.Optional(ReleaseLockSchema),
    metadata: Type.Optional(ReleaseMetadataSchema),
    schema: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'Schema is an optional JSON schema for imposing structure on Values',
      }),
    ),
    templates: Type.Optional(
      Type.Array(ReleaseFileSchema, { description: 'Templates for this chart.' }),
    ),
    values: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description: 'Values are default config for this chart.',
      }),
    ),
  },
  { ref: 'release.Chart' },
)

export type ReleaseChart = Static<typeof ReleaseChartSchema>

export const ReleaseChartReferenceSchema = Type.Object(
  {
    chartPath: Type.Optional(Type.String()),
    registryID: Type.Optional(Type.Integer()),
    repoURL: Type.Optional(Type.String()),
  },
  { ref: 'release.ChartReference' },
)

export type ReleaseChartReference = Static<typeof ReleaseChartReferenceSchema>

export const UnstructuredUnstructuredSchema = Type.Object(
  {
    Object: Type.Optional(
      Type.Any({
        description:
          'Object is a JSON compatible map with string, float, int, bool, []interface{}, or\nmap[string]interface{}\nchildren.',
      }),
    ),
  },
  { ref: 'unstructured.Unstructured' },
)

export type UnstructuredUnstructured = Static<typeof UnstructuredUnstructuredSchema>

export const ReleaseInfoSchema = Type.Object(
  {
    deleted: Type.Optional(
      Type.String({ description: 'Deleted tracks when this object was deleted.' }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Description is human-friendly "log entry" about this release.' }),
    ),
    first_deployed: Type.Optional(
      Type.String({ description: 'FirstDeployed is when the release was first deployed.' }),
    ),
    last_deployed: Type.Optional(
      Type.String({ description: 'LastDeployed is when the release was last deployed.' }),
    ),
    notes: Type.Optional(
      Type.String({ description: 'Contains the rendered templates/NOTES.txt if available' }),
    ),
    resources: Type.Optional(
      Type.Array(UnstructuredUnstructuredSchema, {
        description: 'Resources is the list of resources that are part of the release',
      }),
    ),
    status: Type.Optional(
      Type.String({ description: 'Status is the current state of the release' }),
    ),
  },
  { ref: 'release.Info' },
)

export type ReleaseInfo = Static<typeof ReleaseInfoSchema>

export const ReleaseValuesSchema = Type.Object(
  {
    computedValues: Type.Optional(Type.String()),
    userSuppliedValues: Type.Optional(Type.String()),
  },
  { ref: 'release.Values' },
)

export type ReleaseValues = Static<typeof ReleaseValuesSchema>

export const ReleaseReleaseSchema = Type.Object(
  {
    appVersion: Type.Optional(
      Type.String({ description: 'AppVersion is the app version of the release.' }),
    ),
    chart: Type.Optional(ReleaseChartSchema),
    chartReference: Type.Optional(ReleaseChartReferenceSchema),
    config: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          'Config is the set of extra Values added to the chart.\nThese values override the default values inside of the chart.',
      }),
    ),
    hooks: Type.Optional(
      Type.Array(GithubComPortainerPortainerPkgLibhelmReleaseHookSchema, {
        description: 'Hooks are all of the hooks declared for this release.',
      }),
    ),
    info: Type.Optional(ReleaseInfoSchema),
    manifest: Type.Optional(
      Type.String({
        description: 'Manifest is the string representation of the rendered template.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name is the name of the release' })),
    namespace: Type.Optional(
      Type.String({ description: 'Namespace is the kubernetes namespace of the release.' }),
    ),
    stackID: Type.Optional(
      Type.Integer({
        description:
          'StackID is the ID of the Portainer stack associated with this release (if using GitOps)',
      }),
    ),
    values: Type.Optional(ReleaseValuesSchema),
    version: Type.Optional(
      Type.Integer({
        description: 'Version is an int which represents the revision of the release.',
      }),
    ),
  },
  { ref: 'release.Release' },
)

export type ReleaseRelease = Static<typeof ReleaseReleaseSchema>

export const ReleaseReleaseElementSchema = Type.Object(
  {
    appVersion: Type.Optional(Type.String()),
    chart: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    namespace: Type.Optional(Type.String()),
    revision: Type.Optional(Type.String()),
    status: Type.Optional(Type.String()),
    updated: Type.Optional(Type.String()),
  },
  { ref: 'release.ReleaseElement' },
)

export type ReleaseReleaseElement = Static<typeof ReleaseReleaseElementSchema>

export const ResourcecontrolsResourceControlCreatePayloadSchema = Type.Object(
  {
    AdministratorsOnly: Type.Optional(
      Type.Boolean({ description: 'Permit access to resource only to admins', examples: [true] }),
    ),
    Public: Type.Optional(
      Type.Boolean({
        description: 'Permit access to the associated resource to any user',
        examples: [true],
      }),
    ),
    ResourceID: Type.String({
      examples: ['617c5f22bb9b023d6daab7cba43a57576f83492867bc767d1c59416b065e5f08'],
    }),
    SubResourceIDs: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of Docker resources that will inherit this access control',
        examples: [['617c5f22bb9b023d6daab7cba43a57576f83492867bc767d1c59416b065e5f08']],
      }),
    ),
    Teams: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'List of team identifiers with access to the associated resource',
        examples: [[56, 7]],
      }),
    ),
    Type: PortainerResourceControlTypeSchema,
    Users: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'List of user identifiers with access to the associated resource',
        examples: [[1, 4]],
      }),
    ),
  },
  { ref: 'resourcecontrols.resourceControlCreatePayload' },
)

export type ResourcecontrolsResourceControlCreatePayload = Static<
  typeof ResourcecontrolsResourceControlCreatePayloadSchema
>

export const ResourcecontrolsResourceControlUpdatePayloadSchema = Type.Object(
  {
    AdministratorsOnly: Type.Optional(
      Type.Boolean({ description: 'Permit access to resource only to admins', examples: [true] }),
    ),
    Public: Type.Optional(
      Type.Boolean({
        description: 'Permit access to the associated resource to any user',
        examples: [true],
      }),
    ),
    Teams: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'List of team identifiers with access to the associated resource',
        examples: [[7]],
      }),
    ),
    Users: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'List of user identifiers with access to the associated resource',
        examples: [[4]],
      }),
    ),
  },
  { ref: 'resourcecontrols.resourceControlUpdatePayload' },
)

export type ResourcecontrolsResourceControlUpdatePayload = Static<
  typeof ResourcecontrolsResourceControlUpdatePayloadSchema
>

export const SettingsPublicSettingsResponseSchema = Type.Object(
  {
    AuthenticationMethod: Type.Optional(PortainerAuthenticationMethodSchema),
    Edge: Type.Optional(
      Type.Object({
        CheckinInterval: Type.Optional(
          Type.Integer({
            description:
              'The check in interval for edge agent (in seconds) - used in non async mode [seconds]',
            examples: [60],
          }),
        ),
        CommandInterval: Type.Optional(
          Type.Integer({
            description:
              'The command list interval for edge agent - used in edge async mode [seconds]',
            examples: [60],
          }),
        ),
        PingInterval: Type.Optional(
          Type.Integer({
            description: 'The ping interval for edge agent - used in edge async mode [seconds]',
            examples: [60],
          }),
        ),
        SnapshotInterval: Type.Optional(
          Type.Integer({
            description: 'The snapshot interval for edge agent - used in edge async mode [seconds]',
            examples: [60],
          }),
        ),
      }),
    ),
    EnableEdgeComputeFeatures: Type.Optional(
      Type.Boolean({ description: 'Whether edge compute features are enabled', examples: [true] }),
    ),
    Features: Type.Optional(
      Type.Record(Type.String(), Type.Boolean(), { description: 'Supported feature flags' }),
    ),
    GlobalDeploymentOptions: Type.Optional(PortainerGlobalDeploymentOptionsSchema),
    IsDockerDesktopExtension: Type.Optional(Type.Boolean({ examples: [false] })),
    KubeconfigExpiry: Type.Optional(
      Type.String({ description: 'The expiry of a Kubeconfig', examples: ['24h'], default: '0' }),
    ),
    LogoURL: Type.Optional(
      Type.String({
        description:
          'URL to a logo that will be displayed on the login page as well as on top of the sidebar. Will use default Portainer logo when value is empty string',
        examples: ['https://mycompany.mydomain.tld/logo.png'],
      }),
    ),
    OAuthLoginURI: Type.Optional(
      Type.String({
        description: 'The URL used for oauth login',
        examples: ['https://gitlab.com/oauth'],
      }),
    ),
    OAuthLogoutURI: Type.Optional(
      Type.String({
        description: 'The URL used for oauth logout',
        examples: ['https://gitlab.com/oauth/logout'],
      }),
    ),
    RequiredPasswordLength: Type.Optional(
      Type.Integer({
        description:
          'The minimum required length for a password of any user when using internal auth mode',
        examples: [1],
      }),
    ),
    RequiresSetupToken: Type.Optional(
      Type.Boolean({
        description:
          'Whether the setup wizard must send the X-Setup-Token header for admin init / restore',
        examples: [false],
      }),
    ),
    TeamSync: Type.Optional(
      Type.Boolean({ description: 'Whether team sync is enabled', examples: [true] }),
    ),
  },
  { ref: 'settings.publicSettingsResponse' },
)

export type SettingsPublicSettingsResponse = Static<typeof SettingsPublicSettingsResponseSchema>

export const SettingsSettingsUpdatePayloadSchema = Type.Object(
  {
    AuthenticationMethod: Type.Optional(
      Type.Integer({
        description:
          'Active authentication method for the Portainer instance. Valid values are: 1 for internal, 2 for LDAP, or 3 for oauth',
        examples: [1],
      }),
    ),
    BlackListedLabels: Type.Optional(
      Type.Array(PortainerPairSchema, {
        description:
          'A list of label name & value that will be used to hide containers when querying containers',
      }),
    ),
    EdgeAgentCheckinInterval: Type.Optional(Type.Integer({ examples: [5] })),
    EdgePortainerURL: Type.Optional(
      Type.String({ description: 'EdgePortainerURL is the URL that is exposed to edge agents' }),
    ),
    EnableEdgeComputeFeatures: Type.Optional(
      Type.Boolean({ description: 'Whether edge compute features are enabled', examples: [true] }),
    ),
    EnforceEdgeID: Type.Optional(
      Type.Boolean({
        description: 'EnforceEdgeID makes Portainer store the Edge ID instead of accepting anyone',
        examples: [false],
      }),
    ),
    ForceSecureCookies: Type.Optional(
      Type.Boolean({
        description:
          'ForceSecureCookies forces the Secure attribute on auth cookies regardless of the detected scheme',
        examples: [false],
      }),
    ),
    GlobalDeploymentOptions: Type.Optional(PortainerGlobalDeploymentOptionsSchema),
    HelmRepositoryURL: Type.Optional(
      Type.String({
        description: 'Helm repository URL',
        examples: ['https://charts.bitnami.com/bitnami'],
      }),
    ),
    InternalAuthSettings: Type.Optional(PortainerInternalAuthSettingsSchema),
    KubeconfigExpiry: Type.Optional(
      Type.String({ description: 'The expiry of a Kubeconfig', examples: ['24h'], default: '0' }),
    ),
    KubectlShellImage: Type.Optional(
      Type.String({
        description: 'Kubectl Shell Image',
        examples: ['portainer/kubectl-shell:latest'],
      }),
    ),
    LDAPSettings: Type.Optional(PortainerLDAPSettingsSchema),
    LogoURL: Type.Optional(
      Type.String({
        description:
          'URL to a logo that will be displayed on the login page as well as on top of the sidebar. Will use default Portainer logo when value is empty string',
        examples: ['https://mycompany.mydomain.tld/logo.png'],
      }),
    ),
    OAuthSettings: Type.Optional(PortainerOAuthSettingsSchema),
    SnapshotInterval: Type.Optional(
      Type.String({
        description: 'The interval in which environment(endpoint) snapshots are created',
        examples: ['5m'],
      }),
    ),
    TemplatesURL: Type.Optional(
      Type.String({
        description:
          'URL to the templates that will be displayed in the UI when navigating to App Templates',
        examples: ['https://raw.githubusercontent.com/portainer/templates/master/templates.json'],
      }),
    ),
    TrustOnFirstConnect: Type.Optional(
      Type.Boolean({
        description:
          'TrustOnFirstConnect makes Portainer accepting edge agent connection by default',
        examples: [false],
      }),
    ),
    UserSessionTimeout: Type.Optional(
      Type.String({ description: 'The duration of a user session', examples: ['5m'] }),
    ),
  },
  { ref: 'settings.settingsUpdatePayload' },
)

export type SettingsSettingsUpdatePayload = Static<typeof SettingsSettingsUpdatePayloadSchema>

export const SourcesConnectionTestResultSchema = Type.Object(
  { error: Type.Optional(Type.String()), success: Type.Optional(Type.Boolean()) },
  { ref: 'sources.ConnectionTestResult' },
)

export type SourcesConnectionTestResult = Static<typeof SourcesConnectionTestResultSchema>

export const SourcesGitAuthenticationPayloadSchema = Type.Object(
  { password: Type.Optional(Type.String()), username: Type.Optional(Type.String()) },
  { ref: 'sources.GitAuthenticationPayload' },
)

export type SourcesGitAuthenticationPayload = Static<typeof SourcesGitAuthenticationPayloadSchema>

export const SourcesGitAuthenticationUpdatePayloadSchema = Type.Object(
  { password: Type.Optional(Type.String()), username: Type.Optional(Type.String()) },
  { ref: 'sources.GitAuthenticationUpdatePayload' },
)

export type SourcesGitAuthenticationUpdatePayload = Static<
  typeof SourcesGitAuthenticationUpdatePayloadSchema
>

export const SourcesGitSourceCreatePayloadSchema = Type.Object(
  {
    administratorsOnly: Type.Optional(Type.Boolean({ examples: [true] })),
    authentication: Type.Optional(SourcesGitAuthenticationPayloadSchema),
    interval: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    public: Type.Optional(Type.Boolean({ examples: [true] })),
    teamAccesses: Type.Optional(Type.Array(Type.Integer())),
    tlsSkipVerify: Type.Optional(Type.Boolean()),
    url: Type.String(),
    userAccesses: Type.Optional(Type.Array(Type.Integer())),
  },
  { ref: 'sources.GitSourceCreatePayload' },
)

export type SourcesGitSourceCreatePayload = Static<typeof SourcesGitSourceCreatePayloadSchema>

export const SourcesGitSourceUpdatePayloadSchema = Type.Object(
  {
    authentication: Type.Optional(SourcesGitAuthenticationUpdatePayloadSchema),
    interval: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    tlsSkipVerify: Type.Optional(Type.Boolean()),
    url: Type.Optional(Type.String()),
  },
  { ref: 'sources.GitSourceUpdatePayload' },
)

export type SourcesGitSourceUpdatePayload = Static<typeof SourcesGitSourceUpdatePayloadSchema>

export const WorkflowsStatusSchema = Type.Union(
  [
    Type.Literal('healthy'),
    Type.Literal('syncing'),
    Type.Literal('error'),
    Type.Literal('paused'),
    Type.Literal('unknown'),
  ],
  { ref: 'workflows.Status' },
)

export type WorkflowsStatus = Static<typeof WorkflowsStatusSchema>

export const SourcesSourceTypeSchema = Type.Union(
  [Type.Literal('git'), Type.Literal('helm'), Type.Literal('oci')],
  { ref: 'sources.SourceType' },
)

export type SourcesSourceType = Static<typeof SourcesSourceTypeSchema>

export const SourcesSourceSchema = Type.Object(
  {
    environments: Type.Optional(Type.Integer()),
    error: Type.Optional(Type.String()),
    id: Type.Integer(),
    interval: Type.Optional(Type.String({ examples: ['5m'] })),
    lastSync: Type.Optional(Type.Integer()),
    name: Type.String(),
    status: WorkflowsStatusSchema,
    type: SourcesSourceTypeSchema,
    url: Type.String(),
    usedBy: Type.Optional(Type.Integer()),
  },
  { ref: 'sources.Source' },
)

export type SourcesSource = Static<typeof SourcesSourceSchema>

export const SourcesSourceAccessSchema = Type.Object(
  {
    public: Type.Optional(Type.Boolean()),
    teams: Type.Optional(Type.Array(Type.Integer())),
    users: Type.Optional(Type.Array(Type.Integer())),
  },
  { ref: 'sources.SourceAccess' },
)

export type SourcesSourceAccess = Static<typeof SourcesSourceAccessSchema>

export const SourcesSourceAccessUpdatePayloadSchema = Type.Object(
  {
    public: Type.Optional(Type.Boolean()),
    teams: Type.Optional(Type.Array(Type.Integer())),
    users: Type.Optional(Type.Array(Type.Integer())),
  },
  { ref: 'sources.SourceAccessUpdatePayload' },
)

export type SourcesSourceAccessUpdatePayload = Static<typeof SourcesSourceAccessUpdatePayloadSchema>

export const SourcesGitAuthInfoSchema = Type.Object(
  { username: Type.Optional(Type.String()) },
  { ref: 'sources.gitAuthInfo' },
)

export type SourcesGitAuthInfo = Static<typeof SourcesGitAuthInfoSchema>

export const SourcesConnectionInfoSchema = Type.Object(
  {
    authentication: Type.Optional(SourcesGitAuthInfoSchema),
    tlsSkipVerify: Type.Optional(Type.Boolean()),
  },
  { ref: 'sources.connectionInfo' },
)

export type SourcesConnectionInfo = Static<typeof SourcesConnectionInfoSchema>

export const SourcesSourceDetailSchema = Type.Object(
  {
    access: Type.Optional(SourcesSourceAccessSchema),
    connection: SourcesConnectionInfoSchema,
    error: Type.Optional(Type.String()),
    id: Type.Integer(),
    interval: Type.Optional(Type.String({ examples: ['5m'] })),
    lastSync: Type.Optional(Type.Integer()),
    name: Type.String(),
    status: WorkflowsStatusSchema,
    type: SourcesSourceTypeSchema,
    url: Type.String(),
  },
  { ref: 'sources.SourceDetail' },
)

export type SourcesSourceDetail = Static<typeof SourcesSourceDetailSchema>

export const SourcesStatusSchema = Type.Union(
  [Type.Literal('unknown'), Type.Literal('healthy'), Type.Literal('error')],
  { ref: 'sources.Status' },
)

export type SourcesStatus = Static<typeof SourcesStatusSchema>

export const WorkflowsDeploymentPlatformSchema = Type.Union(
  [Type.Literal('dockerStandalone'), Type.Literal('dockerSwarm'), Type.Literal('kubernetes')],
  { ref: 'workflows.DeploymentPlatform' },
)

export type WorkflowsDeploymentPlatform = Static<typeof WorkflowsDeploymentPlatformSchema>

export const WorkflowsWorkflowPhaseStatusSchema = Type.Object(
  { error: Type.Optional(Type.String()), status: Type.Optional(WorkflowsStatusSchema) },
  { ref: 'workflows.WorkflowPhaseStatus' },
)

export type WorkflowsWorkflowPhaseStatus = Static<typeof WorkflowsWorkflowPhaseStatusSchema>

export const WorkflowsWorkflowStatusObjectSchema = Type.Object(
  {
    artifact: Type.Optional(WorkflowsWorkflowPhaseStatusSchema),
    source: Type.Optional(WorkflowsWorkflowPhaseStatusSchema),
    target: Type.Optional(WorkflowsWorkflowPhaseStatusSchema),
  },
  { ref: 'workflows.WorkflowStatusObject' },
)

export type WorkflowsWorkflowStatusObject = Static<typeof WorkflowsWorkflowStatusObjectSchema>

export const WorkflowsTargetSchema = Type.Object(
  {
    edgeGroupIds: Type.Optional(Type.Array(Type.Integer())),
    endpointId: Type.Optional(Type.Integer()),
    groupStatus: Type.Optional(Type.Record(Type.String(), WorkflowsStatusSchema)),
    namespace: Type.Optional(Type.String()),
    resolvedEndpointIds: Type.Optional(Type.Array(Type.Integer())),
  },
  { ref: 'workflows.Target' },
)

export type WorkflowsTarget = Static<typeof WorkflowsTargetSchema>

export const WorkflowsTypeSchema = Type.Union([Type.Literal('stack'), Type.Literal('edgeStack')], {
  ref: 'workflows.Type',
})

export type WorkflowsType = Static<typeof WorkflowsTypeSchema>

export const SourcesWorkflowSchema = Type.Object(
  {
    creationDate: Type.Optional(Type.Integer()),
    gitConfig: Type.Optional(GittypesRepoConfigSchema),
    id: Type.Integer(),
    lastSyncDate: Type.Optional(Type.Integer()),
    name: Type.String(),
    platform: WorkflowsDeploymentPlatformSchema,
    sourceId: Type.Optional(Type.Integer()),
    status: WorkflowsWorkflowStatusObjectSchema,
    target: WorkflowsTargetSchema,
    type: WorkflowsTypeSchema,
  },
  { ref: 'sources.Workflow' },
)

export type SourcesWorkflow = Static<typeof SourcesWorkflowSchema>

export const SslSslUpdatePayloadSchema = Type.Object(
  {
    Cert: Type.Optional(Type.String({ description: 'SSL Certificates' })),
    HTTPEnabled: Type.Optional(Type.Boolean()),
    Key: Type.Optional(Type.String()),
  },
  { ref: 'ssl.sslUpdatePayload' },
)

export type SslSslUpdatePayload = Static<typeof SslSslUpdatePayloadSchema>

export const StacksComposeStackFromFileContentPayloadSchema = Type.Object(
  {
    Env: Type.Optional(
      Type.Array(PortainerPairSchema, {
        description: 'A list of environment variables used during stack deployment',
      }),
    ),
    FromAppTemplate: Type.Optional(
      Type.Boolean({ description: 'Whether the stack is from a app template', examples: [false] }),
    ),
    Name: Type.String({ description: 'Name of the stack', examples: ['myStack'] }),
    StackFileContent: Type.String({
      description: 'Content of the Stack file',
      examples: ['version: 3\n services:\n web:\n image:nginx'],
    }),
  },
  { ref: 'stacks.composeStackFromFileContentPayload' },
)

export type StacksComposeStackFromFileContentPayload = Static<
  typeof StacksComposeStackFromFileContentPayloadSchema
>

export const StacksComposeStackFromGitRepositoryPayloadSchema = Type.Object(
  {
    AdditionalFiles: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Applicable when deploying with multiple stack files',
        examples: [['[nz.compose.yml', ' uat.compose.yml]']],
      }),
    ),
    AutoUpdate: Type.Optional(PortainerAutoUpdateSettingsSchema),
    ComposeFile: Type.Optional(
      Type.String({
        description: 'Path to the Stack file inside the Git repository',
        examples: ['docker-compose.yml'],
        default: 'docker-compose.yml',
      }),
    ),
    Env: Type.Optional(
      Type.Array(PortainerPairSchema, {
        description: 'A list of environment variables used during stack deployment',
      }),
    ),
    FromAppTemplate: Type.Optional(
      Type.Boolean({ description: 'Whether the stack is from a app template', examples: [false] }),
    ),
    Name: Type.String({ description: 'Name of the stack', examples: ['myStack'] }),
    RepositoryAuthentication: Type.Optional(
      Type.Boolean({
        description:
          'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
        examples: [true],
      }),
    ),
    RepositoryPassword: Type.Optional(
      Type.String({
        description: 'Deprecated: use SourceID instead. Password used in basic authentication.',
        examples: ['myGitPassword'],
      }),
    ),
    RepositoryReferenceName: Type.Optional(
      Type.String({
        description: 'Reference name of a Git repository hosting the Stack file',
        examples: ['refs/heads/master'],
      }),
    ),
    RepositoryURL: Type.Optional(
      Type.String({
        description:
          'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
        examples: ['https://github.com/openfaas/faas'],
      }),
    ),
    RepositoryUsername: Type.Optional(
      Type.String({
        description: 'Deprecated: use SourceID instead. Username used in basic authentication.',
        examples: ['myGitUsername'],
      }),
    ),
    SourceID: Type.Optional(
      Type.Integer({
        description:
          'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
        examples: [1],
      }),
    ),
    TLSSkipVerify: Type.Optional(
      Type.Boolean({
        description:
          'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
        examples: [false],
      }),
    ),
  },
  { ref: 'stacks.composeStackFromGitRepositoryPayload' },
)

export type StacksComposeStackFromGitRepositoryPayload = Static<
  typeof StacksComposeStackFromGitRepositoryPayloadSchema
>

export const StacksCreateKubernetesStackResponseSchema = Type.Object(
  { Output: Type.Optional(Type.String()) },
  { ref: 'stacks.createKubernetesStackResponse' },
)

export type StacksCreateKubernetesStackResponse = Static<
  typeof StacksCreateKubernetesStackResponseSchema
>

export const StacksKubernetesGitDeploymentPayloadSchema = Type.Object(
  {
    AdditionalFiles: Type.Optional(Type.Array(Type.String())),
    AutoUpdate: Type.Optional(PortainerAutoUpdateSettingsSchema),
    ComposeFormat: Type.Optional(Type.Boolean()),
    ManifestFile: Type.Optional(Type.String()),
    Namespace: Type.Optional(Type.String()),
    RepositoryAuthentication: Type.Optional(
      Type.Boolean({
        description:
          'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
      }),
    ),
    RepositoryPassword: Type.Optional(
      Type.String({
        description: 'Deprecated: use SourceID instead. Password used in basic authentication.',
      }),
    ),
    RepositoryReferenceName: Type.Optional(
      Type.String({
        description:
          'Deprecated: use SourceID instead. Reference name of a Git repository hosting the Stack file.',
      }),
    ),
    RepositoryURL: Type.Optional(
      Type.String({
        description:
          'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
      }),
    ),
    RepositoryUsername: Type.Optional(
      Type.String({
        description: 'Deprecated: use SourceID instead. Username used in basic authentication.',
      }),
    ),
    SourceID: Type.Optional(
      Type.Integer({
        description:
          'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
        examples: [1],
      }),
    ),
    StackName: Type.Optional(Type.String()),
    TLSSkipVerify: Type.Optional(
      Type.Boolean({
        description:
          'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
        examples: [false],
      }),
    ),
  },
  { ref: 'stacks.kubernetesGitDeploymentPayload' },
)

export type StacksKubernetesGitDeploymentPayload = Static<
  typeof StacksKubernetesGitDeploymentPayloadSchema
>

export const StacksKubernetesManifestURLDeploymentPayloadSchema = Type.Object(
  {
    ComposeFormat: Type.Optional(Type.Boolean()),
    ManifestURL: Type.Optional(Type.String()),
    Namespace: Type.Optional(Type.String()),
    StackName: Type.Optional(Type.String()),
  },
  { ref: 'stacks.kubernetesManifestURLDeploymentPayload' },
)

export type StacksKubernetesManifestURLDeploymentPayload = Static<
  typeof StacksKubernetesManifestURLDeploymentPayloadSchema
>

export const StacksKubernetesStringDeploymentPayloadSchema = Type.Object(
  {
    ComposeFormat: Type.Optional(Type.Boolean()),
    FromAppTemplate: Type.Optional(
      Type.Boolean({ description: 'Whether the stack is from a app template', examples: [false] }),
    ),
    Namespace: Type.Optional(Type.String()),
    StackFileContent: Type.Optional(Type.String()),
    StackName: Type.Optional(Type.String()),
  },
  { ref: 'stacks.kubernetesStringDeploymentPayload' },
)

export type StacksKubernetesStringDeploymentPayload = Static<
  typeof StacksKubernetesStringDeploymentPayloadSchema
>

export const StacksStackFileResponseSchema = Type.Object(
  {
    StackFileContent: Type.Optional(
      Type.String({
        description: 'Content of the Stack file',
        examples: ['version: 3\n services:\n web:\n image:nginx'],
      }),
    ),
  },
  { ref: 'stacks.stackFileResponse' },
)

export type StacksStackFileResponse = Static<typeof StacksStackFileResponseSchema>

export const StacksStackGitRedeployPayloadSchema = Type.Object(
  {
    Env: Type.Optional(Type.Array(PortainerPairSchema)),
    Prune: Type.Optional(Type.Boolean()),
    PullImage: Type.Optional(
      Type.Boolean({
        description:
          'Deprecated(2.36): use RepullImageAndRedeploy instead for cleaner responsibility\nForce a pulling to current image with the original tag though the image is already the latest',
        examples: [false],
      }),
    ),
    RepositoryAuthentication: Type.Optional(
      Type.Boolean({
        description:
          'When true and RepositoryPassword is non-empty, stored credentials are replaced.',
      }),
    ),
    RepositoryPassword: Type.Optional(
      Type.String({
        description:
          'Non-empty value (with RepositoryAuthentication=true) replaces stored credentials; leave blank to keep them.',
      }),
    ),
    RepositoryReferenceName: Type.Optional(Type.String()),
    RepositoryUsername: Type.Optional(Type.String()),
    RepullImageAndRedeploy: Type.Optional(
      Type.Boolean({
        description:
          'RepullImageAndRedeploy indicates whether to force repulling images and redeploying the stack',
      }),
    ),
    StackName: Type.Optional(Type.String()),
  },
  { ref: 'stacks.stackGitRedeployPayload' },
)

export type StacksStackGitRedeployPayload = Static<typeof StacksStackGitRedeployPayloadSchema>

export const StacksStackGitUpdatePayloadSchema = Type.Object(
  {
    AdditionalFiles: Type.Optional(Type.Array(Type.String())),
    AutoUpdate: Type.Optional(PortainerAutoUpdateSettingsSchema),
    ConfigFilePath: Type.Optional(Type.String()),
    Env: Type.Optional(Type.Array(PortainerPairSchema)),
    Prune: Type.Optional(Type.Boolean()),
    RepositoryAuthentication: Type.Optional(
      Type.Boolean({
        description:
          'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
      }),
    ),
    RepositoryPassword: Type.Optional(
      Type.String({
        description: 'Deprecated: use SourceID instead. Password used in basic authentication.',
      }),
    ),
    RepositoryReferenceName: Type.Optional(Type.String()),
    RepositoryURL: Type.Optional(
      Type.String({
        description:
          'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
      }),
    ),
    RepositoryUsername: Type.Optional(
      Type.String({
        description: 'Deprecated: use SourceID instead. Username used in basic authentication.',
      }),
    ),
    SourceID: Type.Optional(
      Type.Integer({
        description:
          'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
      }),
    ),
    TLSSkipVerify: Type.Optional(
      Type.Boolean({
        description:
          'Deprecated: use SourceID instead. Skip TLS verification when cloning the Git repository.',
      }),
    ),
  },
  { ref: 'stacks.stackGitUpdatePayload' },
)

export type StacksStackGitUpdatePayload = Static<typeof StacksStackGitUpdatePayloadSchema>

export const StacksStackMigratePayloadSchema = Type.Object(
  {
    EndpointID: Type.Integer({
      description:
        'Environment(Endpoint) identifier of the target environment(endpoint) where the stack will be relocated',
      examples: [2],
    }),
    Name: Type.Optional(
      Type.String({
        description: 'If provided will rename the migrated stack',
        examples: ['new-stack'],
      }),
    ),
    SwarmID: Type.Optional(
      Type.String({
        description:
          'Swarm cluster identifier, must match the identifier of the cluster where the stack will be relocated',
        examples: ['jpofkc0i9uo9wtx1zesuk649w'],
      }),
    ),
  },
  { ref: 'stacks.stackMigratePayload' },
)

export type StacksStackMigratePayload = Static<typeof StacksStackMigratePayloadSchema>

export const StacksStackResponseSchema = Type.Object(
  {
    AdditionalFiles: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Only applies when deploying stack with multiple files',
      }),
    ),
    AutoUpdate: Type.Optional(PortainerAutoUpdateSettingsSchema),
    CreatedBy: Type.Optional(
      Type.String({ description: 'The username which created this stack', examples: ['admin'] }),
    ),
    CreationDate: Type.Optional(
      Type.Integer({
        description: 'The date in unix time when stack was created',
        examples: [1587399600],
      }),
    ),
    CurrentDeploymentInfo: Type.Optional(PortainerStackDeploymentInfoSchema),
    DeploymentStartStatus: Type.Optional(PortainerStackStatusSchema),
    DeploymentStatus: Type.Optional(
      Type.Array(PortainerStackDeploymentStatusSchema, {
        description:
          'DeploymentStatus records the status progression of the current deployment.\nCleared when a new deployment starts.',
      }),
    ),
    EndpointId: Type.Optional(
      Type.Integer({
        description:
          'Environment(Endpoint) identifier. Reference the environment(endpoint) that will be used for deployment',
        examples: [1],
      }),
    ),
    EntryPoint: Type.Optional(
      Type.String({
        description:
          'EntryPoint is the path to the config file relative to the project root.\nNOTE: For git stacks this mirrors GitConfig.ConfigFilePath and the two are kept in sync\nby stackUpdateGit. The deploy command builder (compose_unpacker_cmd_builder) uses this\nfield directly; Kubernetes deploy and git clone operations use GitConfig.ConfigFilePath.',
        examples: ['docker-compose.yml'],
      }),
    ),
    Env: Type.Optional(
      Type.Array(PortainerPairSchema, {
        description: 'A list of environment(endpoint) variables used during stack deployment',
      }),
    ),
    FromAppTemplate: Type.Optional(
      Type.Boolean({ description: 'Whether the stack is from a app template', examples: [false] }),
    ),
    GitConfig: Type.Optional(GittypesRepoConfigSchema),
    GitSourceId: Type.Optional(Type.Integer()),
    Id: Type.Optional(Type.Integer({ description: 'Stack Identifier', examples: [1] })),
    Name: Type.Optional(Type.String({ description: 'Stack name', examples: ['myStack'] })),
    Namespace: Type.Optional(
      Type.String({
        description: 'Kubernetes namespace if stack is a kube application',
        examples: ['default'],
      }),
    ),
    Option: Type.Optional(PortainerStackOptionSchema),
    ProjectPath: Type.Optional(
      Type.String({
        description: 'Path on disk to the repository hosting the Stack file',
        examples: ['/data/compose/myStack_jpofkc0i9uo9wtx1zesuk649w'],
      }),
    ),
    ResourceControl: Type.Optional(PortainerResourceControlSchema),
    Status: Type.Optional(PortainerStackStatusSchema),
    SwarmId: Type.Optional(
      Type.String({
        description: 'Cluster identifier of the Swarm cluster where the stack is deployed',
        examples: ['jpofkc0i9uo9wtx1zesuk649w'],
      }),
    ),
    Type: Type.Optional(PortainerStackTypeSchema),
    UpdateDate: Type.Optional(
      Type.Integer({
        description: 'The date in unix time when stack was last updated',
        examples: [1587399600],
      }),
    ),
    UpdatedBy: Type.Optional(
      Type.String({ description: 'The username which last updated this stack', examples: ['bob'] }),
    ),
    WorkflowID: Type.Optional(
      Type.Integer({
        description: 'WorkflowID is the ID of the Workflow that owns the Source for this stack.',
      }),
    ),
  },
  { ref: 'stacks.stackResponse' },
)

export type StacksStackResponse = Static<typeof StacksStackResponseSchema>

export const StacksSwarmStackFromFileContentPayloadSchema = Type.Object(
  {
    Env: Type.Optional(
      Type.Array(PortainerPairSchema, {
        description: 'A list of environment variables used during stack deployment',
      }),
    ),
    FromAppTemplate: Type.Optional(
      Type.Boolean({ description: 'Whether the stack is from a app template', examples: [false] }),
    ),
    Name: Type.String({ description: 'Name of the stack', examples: ['myStack'] }),
    StackFileContent: Type.String({
      description: 'Content of the Stack file',
      examples: ['version: 3\n services:\n web:\n image:nginx'],
    }),
    SwarmID: Type.String({
      description: 'Swarm cluster identifier',
      examples: ['jpofkc0i9uo9wtx1zesuk649w'],
    }),
  },
  { ref: 'stacks.swarmStackFromFileContentPayload' },
)

export type StacksSwarmStackFromFileContentPayload = Static<
  typeof StacksSwarmStackFromFileContentPayloadSchema
>

export const StacksSwarmStackFromGitRepositoryPayloadSchema = Type.Object(
  {
    AdditionalFiles: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Applicable when deploying with multiple stack files',
        examples: [['[nz.compose.yml', ' uat.compose.yml]']],
      }),
    ),
    AutoUpdate: Type.Optional(PortainerAutoUpdateSettingsSchema),
    ComposeFile: Type.Optional(
      Type.String({
        description: 'Path to the Stack file inside the Git repository',
        examples: ['docker-compose.yml'],
        default: 'docker-compose.yml',
      }),
    ),
    Env: Type.Optional(
      Type.Array(PortainerPairSchema, {
        description: 'A list of environment variables used during stack deployment',
      }),
    ),
    FromAppTemplate: Type.Optional(
      Type.Boolean({ description: 'Whether the stack is from a app template', examples: [false] }),
    ),
    Name: Type.String({ description: 'Name of the stack', examples: ['myStack'] }),
    RepositoryAuthentication: Type.Optional(
      Type.Boolean({
        description:
          'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
        examples: [true],
      }),
    ),
    RepositoryPassword: Type.Optional(
      Type.String({
        description: 'Deprecated: use SourceID instead. Password used in basic authentication.',
        examples: ['myGitPassword'],
      }),
    ),
    RepositoryReferenceName: Type.Optional(
      Type.String({
        description: 'Reference name of a Git repository hosting the Stack file',
        examples: ['refs/heads/master'],
      }),
    ),
    RepositoryURL: Type.Optional(
      Type.String({
        description:
          'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
        examples: ['https://github.com/openfaas/faas'],
      }),
    ),
    RepositoryUsername: Type.Optional(
      Type.String({
        description: 'Deprecated: use SourceID instead. Username used in basic authentication.',
        examples: ['myGitUsername'],
      }),
    ),
    SourceID: Type.Optional(
      Type.Integer({
        description:
          'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
        examples: [1],
      }),
    ),
    SwarmID: Type.String({
      description: 'Swarm cluster identifier',
      examples: ['jpofkc0i9uo9wtx1zesuk649w'],
    }),
    TLSSkipVerify: Type.Optional(
      Type.Boolean({
        description:
          'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
        examples: [false],
      }),
    ),
  },
  { ref: 'stacks.swarmStackFromGitRepositoryPayload' },
)

export type StacksSwarmStackFromGitRepositoryPayload = Static<
  typeof StacksSwarmStackFromGitRepositoryPayloadSchema
>

export const StacksUpdateSwarmStackPayloadSchema = Type.Object(
  {
    Env: Type.Optional(
      Type.Array(PortainerPairSchema, {
        description: 'A list of environment(endpoint) variables used during stack deployment',
      }),
    ),
    Prune: Type.Optional(
      Type.Boolean({
        description: 'Prune services that are no longer referenced',
        examples: [true],
      }),
    ),
    PullImage: Type.Optional(
      Type.Boolean({
        description:
          'Deprecated(2.36): use RepullImageAndRedeploy instead for cleaner responsibility\nForce a pulling to current image with the original tag though the image is already the latest',
        examples: [false],
      }),
    ),
    RepullImageAndRedeploy: Type.Optional(
      Type.Boolean({
        description:
          'RepullImageAndRedeploy indicates whether to force repulling images and redeploying the stack',
      }),
    ),
    StackFileContent: Type.Optional(
      Type.String({
        description: 'New content of the Stack file',
        examples: ['version: 3\n services:\n web:\n image:nginx'],
      }),
    ),
  },
  { ref: 'stacks.updateSwarmStackPayload' },
)

export type StacksUpdateSwarmStackPayload = Static<typeof StacksUpdateSwarmStackPayloadSchema>

export const SwarmServiceUpdateResponseSchema = Type.Object(
  {
    Warnings: Type.Optional(
      Type.Array(Type.String(), { description: 'Optional warning messages' }),
    ),
  },
  { ref: 'swarm.ServiceUpdateResponse' },
)

export type SwarmServiceUpdateResponse = Static<typeof SwarmServiceUpdateResponseSchema>

export const SystemNodesCountResponseSchema = Type.Object(
  { nodes: Type.Optional(Type.Integer()) },
  { ref: 'system.nodesCountResponse' },
)

export type SystemNodesCountResponse = Static<typeof SystemNodesCountResponseSchema>

export const SystemStatusSchema = Type.Object(
  {
    InstanceID: Type.Optional(
      Type.String({
        description: 'Server Instance ID',
        examples: ['299ab403-70a8-4c05-92f7-bf7a994d50df'],
      }),
    ),
    Version: Type.Optional(
      Type.String({ description: 'Portainer API version', examples: ['2.0.0'] }),
    ),
  },
  { ref: 'system.status' },
)

export type SystemStatus = Static<typeof SystemStatusSchema>

export const SystemSystemInfoResponseSchema = Type.Object(
  {
    agents: Type.Optional(Type.Integer()),
    edgeAgents: Type.Optional(Type.Integer()),
    platform: Type.Optional(PlatformContainerPlatformSchema),
  },
  { ref: 'system.systemInfoResponse' },
)

export type SystemSystemInfoResponse = Static<typeof SystemSystemInfoResponseSchema>

export const SystemVersionResponseSchema = Type.Object(
  {
    Build: Type.Optional(BuildBuildInfoSchema),
    DatabaseVersion: Type.Optional(Type.String()),
    Dependencies: Type.Optional(BuildDependenciesInfoSchema),
    LatestVersion: Type.Optional(
      Type.String({ description: 'The latest version available', examples: ['2.0.0'] }),
    ),
    Runtime: Type.Optional(BuildRuntimeInfoSchema),
    ServerEdition: Type.Optional(Type.String({ examples: ['CE/EE'] })),
    ServerVersion: Type.Optional(Type.String()),
    UpdateAvailable: Type.Optional(
      Type.Boolean({ description: 'Whether portainer has an update available', examples: [false] }),
    ),
    VersionSupport: Type.Optional(Type.String({ examples: ['STS/LTS'] })),
  },
  { ref: 'system.versionResponse' },
)

export type SystemVersionResponse = Static<typeof SystemVersionResponseSchema>

export const TagsTagCreatePayloadSchema = Type.Object(
  { Name: Type.String({ examples: ['org/acme'] }) },
  { ref: 'tags.tagCreatePayload' },
)

export type TagsTagCreatePayload = Static<typeof TagsTagCreatePayloadSchema>

export const TeammembershipsTeamMembershipCreatePayloadSchema = Type.Object(
  {
    Role: Type.Union([Type.Literal(1), Type.Literal(2)], {
      description: 'Role for the user inside the team (1 for leader and 2 for regular member)',
      examples: [1],
    }),
    TeamID: Type.Integer({ description: 'Team identifier', examples: [1] }),
    UserID: Type.Integer({ description: 'User identifier', examples: [1] }),
  },
  { ref: 'teammemberships.teamMembershipCreatePayload' },
)

export type TeammembershipsTeamMembershipCreatePayload = Static<
  typeof TeammembershipsTeamMembershipCreatePayloadSchema
>

export const TeammembershipsTeamMembershipUpdatePayloadSchema = Type.Object(
  {
    Role: Type.Union([Type.Literal(1), Type.Literal(2)], {
      description: 'Role for the user inside the team (1 for leader and 2 for regular member)',
      examples: [1],
    }),
    TeamID: Type.Integer({ description: 'Team identifier', examples: [1] }),
    UserID: Type.Integer({ description: 'User identifier', examples: [1] }),
  },
  { ref: 'teammemberships.teamMembershipUpdatePayload' },
)

export type TeammembershipsTeamMembershipUpdatePayload = Static<
  typeof TeammembershipsTeamMembershipUpdatePayloadSchema
>

export const TeamsTeamCreatePayloadSchema = Type.Object(
  {
    Name: Type.String({ description: 'Name', examples: ['developers'] }),
    TeamLeaders: Type.Optional(
      Type.Array(Type.Integer(), { description: 'TeamLeaders', examples: [[3, 5]] }),
    ),
  },
  { ref: 'teams.teamCreatePayload' },
)

export type TeamsTeamCreatePayload = Static<typeof TeamsTeamCreatePayloadSchema>

export const TeamsTeamUpdatePayloadSchema = Type.Object(
  { Name: Type.Optional(Type.String({ description: 'Name', examples: ['developers'] })) },
  { ref: 'teams.teamUpdatePayload' },
)

export type TeamsTeamUpdatePayload = Static<typeof TeamsTeamUpdatePayloadSchema>

export const TemplatesFileResponseSchema = Type.Object(
  {
    FileContent: Type.Optional(
      Type.String({ description: 'The requested file content', examples: ['version:2'] }),
    ),
  },
  { ref: 'templates.fileResponse' },
)

export type TemplatesFileResponse = Static<typeof TemplatesFileResponseSchema>

export const TemplatesListResponseSchema = Type.Object(
  {
    templates: Type.Optional(Type.Array(PortainerTemplateSchema)),
    version: Type.Optional(Type.String()),
  },
  { ref: 'templates.listResponse' },
)

export type TemplatesListResponse = Static<typeof TemplatesListResponseSchema>

export const UsersAccessLocationSchema = Type.Union(
  [Type.Literal('environment'), Type.Literal('environmentGroup')],
  { ref: 'users.AccessLocation' },
)

export type UsersAccessLocation = Static<typeof UsersAccessLocationSchema>

export const UsersEffectiveAccessEntrySchema = Type.Object(
  {
    accessLocation: Type.Optional(UsersAccessLocationSchema),
    endpointId: Type.Optional(Type.Integer()),
    endpointName: Type.Optional(Type.String()),
    groupId: Type.Optional(Type.Integer()),
    groupName: Type.Optional(Type.String()),
    roleId: Type.Optional(Type.Integer()),
    roleName: Type.Optional(Type.String()),
    rolePriority: Type.Optional(Type.Integer()),
    teamId: Type.Optional(Type.Integer()),
    teamName: Type.Optional(Type.String()),
  },
  { ref: 'users.EffectiveAccessEntry' },
)

export type UsersEffectiveAccessEntry = Static<typeof UsersEffectiveAccessEntrySchema>

export const UsersAccessTokenResponseSchema = Type.Object(
  { apiKey: Type.Optional(PortainerAPIKeySchema), rawAPIKey: Type.Optional(Type.String()) },
  { ref: 'users.accessTokenResponse' },
)

export type UsersAccessTokenResponse = Static<typeof UsersAccessTokenResponseSchema>

export const UsersAddHelmRepoUrlPayloadSchema = Type.Object(
  { url: Type.Optional(Type.String()) },
  { ref: 'users.addHelmRepoUrlPayload' },
)

export type UsersAddHelmRepoUrlPayload = Static<typeof UsersAddHelmRepoUrlPayloadSchema>

export const UsersAdminInitPayloadSchema = Type.Object(
  {
    Password: Type.String({
      description: 'Password for the admin user',
      examples: ['admin-password'],
    }),
    Username: Type.String({ description: 'Username for the admin user', examples: ['admin'] }),
  },
  { ref: 'users.adminInitPayload' },
)

export type UsersAdminInitPayload = Static<typeof UsersAdminInitPayloadSchema>

export const UsersHelmUserRepositoryResponseSchema = Type.Object(
  {
    GlobalRepository: Type.Optional(Type.String()),
    UserRepositories: Type.Optional(Type.Array(PortainerHelmUserRepositorySchema)),
  },
  { ref: 'users.helmUserRepositoryResponse' },
)

export type UsersHelmUserRepositoryResponse = Static<typeof UsersHelmUserRepositoryResponseSchema>

export const UsersThemePayloadSchema = Type.Object(
  {
    color: Type.Optional(
      Type.Union(
        [
          Type.Literal('dark'),
          Type.Literal('light'),
          Type.Literal('highcontrast'),
          Type.Literal('auto'),
        ],
        { description: 'Color represents the color theme of the UI', examples: ['dark'] },
      ),
    ),
  },
  { ref: 'users.themePayload' },
)

export type UsersThemePayload = Static<typeof UsersThemePayloadSchema>

export const UsersUserAccessTokenCreatePayloadSchema = Type.Object(
  {
    description: Type.String({ examples: ['github-api-key'] }),
    password: Type.String({ examples: ['password'] }),
  },
  { ref: 'users.userAccessTokenCreatePayload' },
)

export type UsersUserAccessTokenCreatePayload = Static<
  typeof UsersUserAccessTokenCreatePayloadSchema
>

export const UsersUserCreatePayloadSchema = Type.Object(
  {
    Password: Type.String({ examples: ['cg9Wgky3'] }),
    Role: Type.Union([Type.Literal(1), Type.Literal(2)], {
      description: 'User role (1 for administrator account and 2 for regular account)',
      examples: [2],
    }),
    Username: Type.String({ examples: ['bob'] }),
  },
  { ref: 'users.userCreatePayload' },
)

export type UsersUserCreatePayload = Static<typeof UsersUserCreatePayloadSchema>

export const UsersUserUpdatePasswordPayloadSchema = Type.Object(
  {
    NewPassword: Type.String({ description: 'New Password', examples: ['new_passwd'] }),
    Password: Type.String({ description: 'Current Password', examples: ['passwd'] }),
  },
  { ref: 'users.userUpdatePasswordPayload' },
)

export type UsersUserUpdatePasswordPayload = Static<typeof UsersUserUpdatePasswordPayloadSchema>

export const UsersUserUpdatePayloadSchema = Type.Object(
  {
    NewPassword: Type.String({ examples: ['asfj2emv'] }),
    Password: Type.String({ examples: ['cg9Wgky3'] }),
    Role: Type.Union([Type.Literal(1), Type.Literal(2)], {
      description: 'User role (1 for administrator account and 2 for regular account)',
      examples: [2],
    }),
    Theme: Type.Optional(UsersThemePayloadSchema),
    UseCache: Type.Boolean({ examples: [true] }),
    Username: Type.String({ examples: ['bob'] }),
  },
  { ref: 'users.userUpdatePayload' },
)

export type UsersUserUpdatePayload = Static<typeof UsersUserUpdatePayloadSchema>

export const V1beta1ContainerMetricsSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'Container name corresponding to the one from pod.spec.containers.',
      }),
    ),
    usage: Type.Optional(V1ResourceListSchema),
  },
  { ref: 'v1beta1.ContainerMetrics' },
)

export type V1beta1ContainerMetrics = Static<typeof V1beta1ContainerMetricsSchema>

export const V1beta1NodeMetricsSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
      }),
    ),
    metadata: Type.Optional(V1ObjectMetaSchema),
    timestamp: Type.Optional(
      Type.String({
        description:
          'The following fields define time interval from which metrics were\ncollected from the interval [Timestamp-Window, Timestamp].',
      }),
    ),
    usage: Type.Optional(V1ResourceListSchema),
    window: Type.Optional(Type.String()),
  },
  { ref: 'v1beta1.NodeMetrics' },
)

export type V1beta1NodeMetrics = Static<typeof V1beta1NodeMetricsSchema>

export const V1beta1NodeMetricsListSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
      }),
    ),
    items: Type.Optional(
      Type.Array(V1beta1NodeMetricsSchema, { description: 'List of node metrics.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
      }),
    ),
    metadata: Type.Optional(V1ListMetaSchema),
  },
  { ref: 'v1beta1.NodeMetricsList' },
)

export type V1beta1NodeMetricsList = Static<typeof V1beta1NodeMetricsListSchema>

export const V1beta1PodMetricsSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
      }),
    ),
    containers: Type.Optional(
      Type.Array(V1beta1ContainerMetricsSchema, {
        description:
          'Metrics for all containers are collected within the same time window.\n+listType=atomic',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
      }),
    ),
    metadata: Type.Optional(V1ObjectMetaSchema),
    timestamp: Type.Optional(
      Type.String({
        description:
          'The following fields define time interval from which metrics were\ncollected from the interval [Timestamp-Window, Timestamp].',
      }),
    ),
    window: Type.Optional(Type.String()),
  },
  { ref: 'v1beta1.PodMetrics' },
)

export type V1beta1PodMetrics = Static<typeof V1beta1PodMetricsSchema>

export const V1beta1PodMetricsListSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
      }),
    ),
    items: Type.Optional(
      Type.Array(V1beta1PodMetricsSchema, { description: 'List of pod metrics.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
      }),
    ),
    metadata: Type.Optional(V1ListMetaSchema),
  },
  { ref: 'v1beta1.PodMetricsList' },
)

export type V1beta1PodMetricsList = Static<typeof V1beta1PodMetricsListSchema>

export const WebhooksWebhookCreatePayloadSchema = Type.Object(
  {
    EndpointID: Type.Optional(Type.Integer()),
    RegistryID: Type.Optional(Type.Integer()),
    ResourceID: Type.Optional(Type.String()),
    WebhookType: Type.Optional(PortainerWebhookTypeSchema),
  },
  { ref: 'webhooks.webhookCreatePayload' },
)

export type WebhooksWebhookCreatePayload = Static<typeof WebhooksWebhookCreatePayloadSchema>

export const WebhooksWebhookUpdatePayloadSchema = Type.Object(
  { RegistryID: Type.Optional(Type.Integer()) },
  { ref: 'webhooks.webhookUpdatePayload' },
)

export type WebhooksWebhookUpdatePayload = Static<typeof WebhooksWebhookUpdatePayloadSchema>

export const WorkflowsArtifactFileDetailSchema = Type.Object(
  {
    hash: Type.Optional(Type.String({ examples: ['abc123'] })),
    path: Type.Optional(Type.String({ examples: ['portainer.yaml'] })),
    pathError: Type.Optional(Type.String()),
    pathStatus: Type.Optional(SourcesStatusSchema),
    ref: Type.Optional(Type.String({ examples: ['refs/heads/main'] })),
    refError: Type.Optional(Type.String()),
    refStatus: Type.Optional(SourcesStatusSchema),
    sourceId: Type.Optional(Type.Integer()),
  },
  { ref: 'workflows.ArtifactFileDetail' },
)

export type WorkflowsArtifactFileDetail = Static<typeof WorkflowsArtifactFileDetailSchema>

export const WorkflowsArtifactDetailSchema = Type.Object(
  {
    autoUpdate: Type.Optional(PortainerAutoUpdateSettingsSchema),
    creationDate: Type.Optional(Type.Integer()),
    files: Type.Optional(Type.Array(WorkflowsArtifactFileDetailSchema)),
    id: Type.Integer(),
    lastSyncDate: Type.Optional(Type.Integer()),
    name: Type.String(),
    platform: Type.Optional(WorkflowsDeploymentPlatformSchema),
    status: Type.Optional(WorkflowsWorkflowStatusObjectSchema),
    target: Type.Optional(WorkflowsTargetSchema),
    type: WorkflowsTypeSchema,
  },
  { ref: 'workflows.ArtifactDetail' },
)

export type WorkflowsArtifactDetail = Static<typeof WorkflowsArtifactDetailSchema>

export const WorkflowsStatusSummarySchema = Type.Object(
  {
    error: Type.Optional(Type.Integer()),
    healthy: Type.Optional(Type.Integer()),
    paused: Type.Optional(Type.Integer()),
    syncing: Type.Optional(Type.Integer()),
    unknown: Type.Optional(Type.Integer()),
  },
  { ref: 'workflows.StatusSummary' },
)

export type WorkflowsStatusSummary = Static<typeof WorkflowsStatusSummarySchema>

export const WorkflowsWorkflowSchema = Type.Object(
  {
    artifacts: Type.Optional(Type.Array(WorkflowsArtifactDetailSchema)),
    creationDate: Type.Optional(Type.Integer()),
    id: Type.Integer(),
    lastSyncDate: Type.Optional(Type.Integer()),
    name: Type.String(),
    status: WorkflowsWorkflowStatusObjectSchema,
  },
  { ref: 'workflows.Workflow' },
)

export type WorkflowsWorkflow = Static<typeof WorkflowsWorkflowSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-API-KEY', type: 'apiKey' }
export const JwtSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const KubernetesK8sDeploymentWriteRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(KubernetesK8sDeploymentWriteRequestSchema)),
    },
  },
  description: 'Deployment definition',
  required: true,
}
export const KubernetesK8sIngressControllerArrayRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Array(KubernetesK8sIngressControllerSchema))),
    },
  },
  description: 'Ingress controllers',
  required: true,
}
export const EndpointsEndpointDeleteBatchPayloadRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(EndpointsEndpointDeleteBatchPayloadSchema)),
    },
  },
  description:
    'List of environments to delete, with optional deleteCluster flag to clean-up associated resources (cloud environments only)',
  required: true,
}
export const KubernetesK8sNamespaceDetailsRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(KubernetesK8sNamespaceDetailsSchema)),
    },
  },
  description: 'Namespace details',
  required: true,
}
export const KubernetesK8sConfigMapWriteRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(KubernetesK8sConfigMapWriteRequestSchema)),
    },
  },
  description: 'ConfigMap definition',
  required: true,
}
export const KubernetesK8sIngressInfoRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(KubernetesK8sIngressInfoSchema)) },
  },
  description: 'Ingress details',
  required: true,
}
export const KubernetesK8sSecretWriteRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(KubernetesK8sSecretWriteRequestSchema)),
    },
  },
  description: 'Secret definition',
  required: true,
}
export const KubernetesK8sServiceInfoRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(KubernetesK8sServiceInfoSchema)) },
  },
  description: 'Service definition',
  required: true,
}
