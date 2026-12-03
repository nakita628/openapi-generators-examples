import { t } from 'elysia'

export const AuthAuthenticatePayloadSchema = t.Object({
  Password: t.String({ example: 'mypassword', description: 'Password' }),
  Username: t.String({ example: 'admin', description: 'Username' }),
})

export const AuthAuthenticateResponseSchema = t.Object({
  jwt: t.Optional(
    t.String({
      example:
        'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789abcdefghijklmnopqrstuvwxyzAB',
      description: 'JWT token used to authenticate against the API',
    }),
  ),
})

export const AuthOauthPayloadSchema = t.Object({
  Code: t.Optional(t.String({ description: 'OAuth code returned from OAuth Provided' })),
})

export const BackupBackupPayloadSchema = t.Object({ Password: t.Optional(t.String()) })

export const BackupRestorePayloadSchema = t.Object({
  FileContent: t.Optional(
    t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ),
  FileName: t.Optional(t.String()),
  Password: t.Optional(t.String()),
})

export const BuildBuildInfoSchema = t.Object({
  BuildNumber: t.Optional(t.String()),
  GitCommit: t.Optional(t.String()),
  GoVersion: t.Optional(t.String()),
  ImageTag: t.Optional(t.String()),
  NodejsVersion: t.Optional(t.String()),
  PnpmVersion: t.Optional(t.String()),
  WebpackVersion: t.Optional(t.String()),
})

export const BuildDependenciesInfoSchema = t.Object({
  ComposeVersion: t.Optional(t.String()),
  DockerVersion: t.Optional(t.String()),
  HelmVersion: t.Optional(t.String()),
  KubectlVersion: t.Optional(t.String()),
})

export const BuildRuntimeInfoSchema = t.Object({ Env: t.Optional(t.Array(t.String())) })

export const ContainersContainerGpusResponseSchema = t.Object({ gpus: t.Optional(t.String()) })

export const PortainerCustomTemplatePlatformSchema = t.UnionEnum([0, 1, 2], { default: undefined })

export const PortainerStackTypeSchema = t.UnionEnum([0, 1, 2, 3], { default: undefined })

export const PortainerCustomTemplateVariableDefinitionSchema = t.Object({
  defaultValue: t.Optional(t.String({ example: 'default value' })),
  description: t.Optional(t.String({ example: 'Description' })),
  label: t.Optional(t.String({ example: 'My Variable' })),
  name: t.Optional(t.String({ example: 'MY_VAR' })),
})

export const CustomtemplatesCustomTemplateFromFileContentPayloadSchema = t.Object({
  Description: t.String({
    example: 'High performance web server',
    description: 'Description of the template',
  }),
  EdgeTemplate: t.Optional(
    t.Boolean({
      example: false,
      description: 'EdgeTemplate indicates if this template purpose for Edge Stack',
    }),
  ),
  FileContent: t.String({ description: 'Content of stack file' }),
  Logo: t.Optional(
    t.String({
      example: 'https://portainer.io/img/logo.svg',
      description: "URL of the template's logo",
    }),
  ),
  Note: t.Optional(
    t.String({
      example: 'This is my <b>custom</b> template',
      description: 'A note that will be displayed in the UI. Supports HTML content',
    }),
  ),
  Platform: t.Optional(PortainerCustomTemplatePlatformSchema),
  Title: t.String({ example: 'Nginx', description: 'Title of the template' }),
  Type: PortainerStackTypeSchema,
  Variables: t.Optional(
    t.Array(PortainerCustomTemplateVariableDefinitionSchema, {
      description: 'Definitions of variables in the stack file',
    }),
  ),
})

export const CustomtemplatesCustomTemplateFromGitRepositoryPayloadSchema = t.Object({
  ComposeFilePathInRepository: t.Optional(
    t.String({
      example: 'docker-compose.yml',
      description: 'Path to the Stack file inside the Git repository',
      default: 'docker-compose.yml',
    }),
  ),
  Description: t.String({
    example: 'High performance web server',
    description: 'Description of the template',
  }),
  EdgeTemplate: t.Optional(
    t.Boolean({
      example: false,
      description: 'EdgeTemplate indicates if this template purpose for Edge Stack',
    }),
  ),
  IsComposeFormat: t.Optional(
    t.Boolean({
      example: false,
      description:
        'IsComposeFormat indicates if the Kubernetes template is created from a Docker Compose file',
    }),
  ),
  Logo: t.Optional(
    t.String({
      example: 'https://portainer.io/img/logo.svg',
      description: "URL of the template's logo",
    }),
  ),
  Note: t.Optional(
    t.String({
      example: 'This is my <b>custom</b> template',
      description: 'A note that will be displayed in the UI. Supports HTML content',
    }),
  ),
  Platform: t.Optional(PortainerCustomTemplatePlatformSchema),
  RepositoryAuthentication: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
    }),
  ),
  RepositoryPassword: t.Optional(
    t.String({
      example: 'myGitPassword',
      description:
        'Deprecated: use SourceID instead. Password used in basic authentication. Required when RepositoryAuthentication is true.',
    }),
  ),
  RepositoryReferenceName: t.Optional(
    t.String({
      example: 'refs/heads/master',
      description: 'Reference name of a Git repository hosting the Stack file',
    }),
  ),
  RepositoryURL: t.Optional(
    t.String({
      example: 'https://github.com/openfaas/faas',
      description:
        'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
    }),
  ),
  RepositoryUsername: t.Optional(
    t.String({
      example: 'myGitUsername',
      description:
        'Deprecated: use SourceID instead. Username used in basic authentication. Required when RepositoryAuthentication is true.',
    }),
  ),
  SourceID: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description:
      'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
  }),
  TLSSkipVerify: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
    }),
  ),
  Title: t.String({ example: 'Nginx', description: 'Title of the template' }),
  Type: PortainerStackTypeSchema,
  Variables: t.Optional(
    t.Array(PortainerCustomTemplateVariableDefinitionSchema, {
      description: 'Definitions of variables in the stack file',
    }),
  ),
})

export const CustomtemplatesCustomTemplateUpdatePayloadSchema = t.Object({
  ComposeFilePathInRepository: t.Optional(
    t.String({
      example: 'docker-compose.yml',
      description: 'Path to the Stack file inside the Git repository',
      default: 'docker-compose.yml',
    }),
  ),
  Description: t.String({
    example: 'High performance web server',
    description: 'Description of the template',
  }),
  EdgeTemplate: t.Optional(
    t.Boolean({
      example: false,
      description: 'EdgeTemplate indicates if this template purpose for Edge Stack',
    }),
  ),
  FileContent: t.String({ description: 'Content of stack file' }),
  IsComposeFormat: t.Optional(
    t.Boolean({
      example: false,
      description:
        'IsComposeFormat indicates if the Kubernetes template is created from a Docker Compose file',
    }),
  ),
  Logo: t.Optional(
    t.String({
      example: 'https://portainer.io/img/logo.svg',
      description: "URL of the template's logo",
    }),
  ),
  Note: t.Optional(
    t.String({
      example: 'This is my <b>custom</b> template',
      description: 'A note that will be displayed in the UI. Supports HTML content',
    }),
  ),
  Platform: t.Optional(PortainerCustomTemplatePlatformSchema),
  RepositoryAuthentication: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Deprecated: use SourceID instead. Use authentication to clone the Git repository.',
    }),
  ),
  RepositoryPassword: t.Optional(
    t.String({
      example: 'myGitPassword',
      description:
        'Deprecated: use SourceID instead. Password used in basic authentication or token used in token authentication. Required when RepositoryAuthentication is true.',
    }),
  ),
  RepositoryReferenceName: t.Optional(
    t.String({
      example: 'refs/heads/master',
      description: 'Reference name of a Git repository hosting the Stack file',
    }),
  ),
  RepositoryURL: t.Optional(
    t.String({
      example: 'https://github.com/openfaas/faas',
      description:
        'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
    }),
  ),
  RepositoryUsername: t.Optional(
    t.String({
      example: 'myGitUsername',
      description:
        'Deprecated: use SourceID instead. Username used in basic authentication. Required when RepositoryAuthentication is true.',
    }),
  ),
  SourceID: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
    }),
  ),
  TLSSkipVerify: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
    }),
  ),
  Title: t.String({ example: 'Nginx', description: 'Title of the template' }),
  Type: PortainerStackTypeSchema,
  Variables: t.Optional(
    t.Array(PortainerCustomTemplateVariableDefinitionSchema, {
      description: 'Definitions of variables in the stack file',
    }),
  ),
})

export const CustomtemplatesFileResponseSchema = t.Object({ FileContent: t.Optional(t.String()) })

export const StatsContainerStatsSchema = t.Object({
  healthy: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  running: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  stopped: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  unhealthy: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const DockerImagesCountersSchema = t.Object({
  size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const DockerDashboardResponseSchema = t.Object({
  containers: t.Optional(StatsContainerStatsSchema),
  images: t.Optional(DockerImagesCountersSchema),
  networks: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  services: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  stacks: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  volumes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const EdgeDeployerOptionsPayloadSchema = t.Object({
  ForceRecreate: t.Optional(
    t.Boolean({
      description:
        'ForceRecreate is a flag indicating if the agent must force the redeployment of the stack.\nThis field is only used when the Force Redeployment is triggered.\nOnce the stack is redeployed, this field will be reset to false.\nFor standard edge agent, this field is used in agent side\nFor async edge agent, this field is used in both agent side and server side.\nThis flag drives `docker compose up --force-recreate` option',
    }),
  ),
  Prune: t.Optional(
    t.Boolean({
      description:
        'Prune is a flag indicating if the agent must prune the containers or not when creating/updating an edge stack\nThis flag drives `docker compose up --remove-orphans` and `docker stack up --prune` options\nUsed only for EE',
    }),
  ),
  RemoveVolumes: t.Optional(
    t.Boolean({
      description:
        'RemoveVolumes is a flag indicating if the agent must remove the named volumes declared\nin the compose file and anonymouse volumes attached to containers\nThis flag drives `docker compose down --volumes` option\nUsed only for EE',
    }),
  ),
})

export const EdgeRegistryCredentialsSchema = t.Object({
  Secret: t.Optional(t.String()),
  ServerURL: t.Optional(t.String()),
  Username: t.Optional(t.String()),
})

export const FilesystemDirEntrySchema = t.Object({
  Content: t.Optional(t.String()),
  IsFile: t.Optional(t.Boolean()),
  Name: t.Optional(t.String()),
  Permissions: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const PortainerPairSchema = t.Object({
  name: t.String({ example: 'name' }),
  value: t.String({ example: 'value' }),
})

export const PortainerHelmConfigSchema = t.Object({
  Atomic: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Atomic enables automatic rollback on deployment failure (equivalent to helm --atomic).\nUsed by both git repo and Helm repository deployments.',
    }),
  ),
  ChartName: t.Optional(
    t.String({
      example: 'nginx',
      description:
        'ChartName is the name of the Helm chart within the repository.\nRequired for Helm repository deployments.',
    }),
  ),
  ChartPath: t.Optional(
    t.String({
      example: 'charts/my-app',
      description:
        'ChartPath is the path to a Helm chart folder within the cloned git repository.\nUsed exclusively for git repo helm deployments. Mutually exclusive with ChartURL.',
    }),
  ),
  ChartURL: t.Optional(
    t.String({
      example: 'https://charts.bitnami.com/bitnami',
      description:
        'ChartURL is the URL of a Helm chart repository.\nUsed exclusively for Helm repository deployments. Mutually exclusive with ChartPath.',
    }),
  ),
  ChartVersion: t.Optional(
    t.String({
      example: '15.0.0',
      description:
        'ChartVersion is the version of the Helm chart to deploy. Empty means latest.\nUsed exclusively for Helm repository deployments.',
    }),
  ),
  Namespace: t.Optional(
    t.String({
      example: 'default',
      description:
        'Namespace is the Kubernetes namespace to deploy the Helm chart into.\nUsed by both git repo and Helm repository deployments.',
    }),
  ),
  Timeout: t.Optional(
    t.String({
      example: '5m0s',
      description:
        'Timeout sets the deadline for Helm operations (equivalent to helm --timeout, e.g. "5m0s").\nUsed by both git repo and Helm repository deployments.',
    }),
  ),
  ValuesFiles: t.Optional(
    t.Array(t.String(), {
      example: ["['values/prod.yaml'", " 'values/secrets.yaml']"],
      description:
        'ValuesFiles is a list of relative paths to Helm values YAML files within the cloned git repository.\nUsed exclusively for git repo helm deployments.',
    }),
  ),
  ValuesInline: t.Optional(
    t.String({
      example: 'replicaCount: 2',
      description:
        'ValuesInline is the inline YAML string of Helm values.\nUsed exclusively for Helm repository deployments.',
    }),
  ),
})

export const EdgeStackPayloadSchema = t.Object({
  AlwaysCloneGitRepoForRelativePath: t.Optional(
    t.Boolean({
      description:
        'AlwaysCloneGitRepoForRelativePath is a flag indicating if the agent must always clone the git repository for relative path.\nThis field is only valid when SupportRelativePath is true.\nUsed only for EE',
    }),
  ),
  CreatedBy: t.Optional(
    t.String({
      description:
        'CreatedBy is the username that created this stack\nUsed for adding labels to Kubernetes manifests',
    }),
  ),
  CreatedByUserId: t.Optional(
    t.String({
      description:
        'CreatedByUserId is the user ID that created this stack\nUsed for adding labels to Kubernetes manifests',
    }),
  ),
  DeployerOptionsPayload: t.Optional(EdgeDeployerOptionsPayloadSchema),
  DirEntries: t.Optional(
    t.Array(FilesystemDirEntrySchema, { description: 'Content of stack folder' }),
  ),
  EdgeUpdateID: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'EdgeUpdateID is the ID of the edge update related to this stack.\nUsed only for EE',
    }),
  ),
  EntryFileName: t.Optional(t.String({ description: 'Name of the stack entry file' })),
  EnvVars: t.Optional(
    t.Array(PortainerPairSchema, {
      description:
        'Used only for EE\nEnvVars is a list of environment variables to inject into the stack',
    }),
  ),
  FilesystemPath: t.Optional(t.String({ description: 'Mount point for relative path' })),
  ForceUpdate: t.Optional(
    t.Boolean({
      description:
        'ForceUpdate is a flag indicating if the agent must force the update of the stack.\nUsed only for EE',
    }),
  ),
  HelmConfig: t.Optional(PortainerHelmConfigSchema),
  ID: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'ID of the stack' })),
  Name: t.Optional(t.String({ description: 'Name of the stack' })),
  Namespace: t.Optional(
    t.String({
      description:
        'Namespace to use for kubernetes stack. Keep empty to use the manifest namespace.',
    }),
  ),
  PrePullImage: t.Optional(
    t.Boolean({
      description:
        'PrePullImage is a flag indicating if the agent must pull the image before deploying the stack.\nUsed only for EE',
    }),
  ),
  RePullImage: t.Optional(
    t.Boolean({
      description:
        'RePullImage is a flag indicating if the agent must pull the image if it is already present on the node.\nUsed only for EE',
    }),
  ),
  ReadyRePullImage: t.Optional(
    t.Boolean({
      description:
        'Used only for EE async edge agent\nReadyRePullImage is a flag to indicate whether the auto update is trigger to re-pull image\nDeprecated(2.36): use DeployerOptionsPayload.ForceRecreate instead',
    }),
  ),
  RegistryCredentials: t.Optional(
    t.Array(EdgeRegistryCredentialsSchema, {
      description:
        'RegistryCredentials holds the credentials for a Docker registry.\nUsed only for EE',
    }),
  ),
  RetryDeploy: t.Optional(
    t.Boolean({
      description:
        'RetryDeploy is a flag indicating if the agent must retry to deploy the stack if it fails.\nUsed only for EE',
    }),
  ),
  RetryPeriod: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'RetryPeriod specifies the duration, in seconds, for which the agent should continue attempting to deploy the stack after a failure\nUsed only for EE',
    }),
  ),
  RollbackTo: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'RollbackTo specifies the stack file version to rollback to (only support to rollback to the last version currently)',
    }),
  ),
  StackFileContent: t.Optional(
    t.String({
      description:
        'Content of the stack file (for compatibility to agent version less than 2.19.0)',
    }),
  ),
  SupportPerDeviceConfigs: t.Optional(
    t.Boolean({ description: 'Whether the edge stack supports per device configs' }),
  ),
  SupportRelativePath: t.Optional(t.Boolean({ description: 'Is relative path supported' })),
  Version: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Version of the stack file' }),
  ),
})

export const PortainerEndpointTypeSchema = t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7], {
  default: undefined,
})

export const EdgegroupsDecoratedEdgeGroupSchema = t.Object({
  Dynamic: t.Optional(t.Boolean()),
  EndpointIds: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Shadow to avoid exposing in the API' }),
  ),
  EndpointTypes: t.Optional(t.Array(PortainerEndpointTypeSchema)),
  Endpoints: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description: 'Deprecated: only used for API responses',
    }),
  ),
  HasEdgeJob: t.Optional(t.Boolean()),
  HasEdgeStack: t.Optional(t.Boolean()),
  Id: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1, description: 'EdgeGroup Identifier' }),
  ),
  Name: t.Optional(t.String()),
  PartialMatch: t.Optional(t.Boolean()),
  TagIds: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  TrustedEndpoints: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
})

export const EdgegroupsEdgeGroupCreatePayloadSchema = t.Object({
  Dynamic: t.Optional(t.Boolean()),
  Endpoints: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  Name: t.Optional(t.String()),
  PartialMatch: t.Optional(t.Boolean()),
  TagIDs: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
})

export const EdgegroupsEdgeGroupUpdatePayloadSchema = t.Object({
  Dynamic: t.Optional(t.Boolean()),
  Endpoints: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  Name: t.Optional(t.String()),
  PartialMatch: t.Optional(t.Boolean()),
  TagIDs: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
})

export const EdgejobsEdgeJobCreateFromFileContentPayloadSchema = t.Object({
  CronExpression: t.Optional(t.String()),
  EdgeGroups: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  Endpoints: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  FileContent: t.Optional(t.String()),
  Name: t.Optional(t.String()),
  Recurring: t.Optional(t.Boolean()),
})

export const EdgejobsEdgeJobFileResponseSchema = t.Object({ FileContent: t.Optional(t.String()) })

export const EdgejobsEdgeJobUpdatePayloadSchema = t.Object({
  CronExpression: t.Optional(t.String()),
  EdgeGroups: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  Endpoints: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  FileContent: t.Optional(t.String()),
  Name: t.Optional(t.String()),
  Recurring: t.Optional(t.Boolean()),
})

export const EdgejobsFileResponseSchema = t.Object({ FileContent: t.Optional(t.String()) })

export const PortainerEdgeJobLogsStatusSchema = t.UnionEnum([0, 1, 2, 3], { default: undefined })

export const EdgejobsTaskContainerSchema = t.Object({
  EndpointId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  EndpointName: t.Optional(t.String()),
  Id: t.Optional(t.String()),
  LogsStatus: t.Optional(PortainerEdgeJobLogsStatusSchema),
})

export const PortainerEdgeStackDeploymentTypeSchema = t.UnionEnum([0, 1], { default: undefined })

export const EdgestacksEdgeStackFromGitRepositoryPayloadSchema = t.Object({
  DeploymentType: t.Optional(PortainerEdgeStackDeploymentTypeSchema),
  EdgeGroups: t.Array(t.Integer({ maximum: 9007199254740991 }), {
    example: [1],
    description: 'List of identifiers of EdgeGroups',
  }),
  FilePathInRepository: t.Optional(
    t.String({
      example: 'docker-compose.yml',
      description: 'Path to the Stack file inside the Git repository',
      default: 'docker-compose.yml',
    }),
  ),
  Name: t.String({
    example: 'stack-name',
    description:
      'Name of the stack\nMax length: 255\nName must only contains lowercase characters, numbers, hyphens, or underscores\nName must start with a lowercase character or number\nExample: stack-name or stack_123 or stackName',
  }),
  Registries: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description: 'List of Registries to use for this stack',
    }),
  ),
  RepositoryAuthentication: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Deprecated: Use SourceID instead. Use basic authentication to clone the Git repository.',
    }),
  ),
  RepositoryPassword: t.Optional(
    t.String({
      example: 'myGitPassword',
      description: 'Deprecated: Use SourceID instead. Password used in basic authentication.',
    }),
  ),
  RepositoryReferenceName: t.Optional(
    t.String({
      example: 'refs/heads/master',
      description: 'Reference name of a Git repository hosting the Stack file',
    }),
  ),
  RepositoryURL: t.Optional(
    t.String({
      example: 'https://github.com/openfaas/faas',
      description:
        'Deprecated: Use SourceID instead. URL of a Git repository hosting the Stack file.',
    }),
  ),
  RepositoryUsername: t.Optional(
    t.String({
      example: 'myGitUsername',
      description: 'Deprecated: Use SourceID instead. Username used in basic authentication.',
    }),
  ),
  SourceID: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
    }),
  ),
  TLSSkipVerify: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Deprecated: Use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
    }),
  ),
  UseManifestNamespaces: t.Optional(
    t.Boolean({ description: "Uses the manifest's namespaces instead of the default one" }),
  ),
})

export const EdgestacksEdgeStackFromStringPayloadSchema = t.Object({
  DeploymentType: t.Optional(PortainerEdgeStackDeploymentTypeSchema),
  EdgeGroups: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), {
      example: [1],
      description: 'List of identifiers of EdgeGroups',
    }),
  ),
  Name: t.String({
    example: 'stack-name',
    description:
      'Name of the stack\nMax length: 255\nName must only contains lowercase characters, numbers, hyphens, or underscores\nName must start with a lowercase character or number\nExample: stack-name or stack_123 or stackName',
  }),
  Registries: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description: 'List of Registries to use for this stack',
    }),
  ),
  StackFileContent: t.String({
    example: 'version: 3\n services:\n web:\n image:nginx',
    description: 'Content of the Stack file',
  }),
  UseManifestNamespaces: t.Optional(
    t.Boolean({ description: "Uses the manifest's namespaces instead of the default one" }),
  ),
})

export const EdgestacksStackFileResponseSchema = t.Object({
  StackFileContent: t.Optional(t.String()),
})

export const EdgestacksUpdateEdgeStackPayloadSchema = t.Object({
  DeploymentType: t.Optional(PortainerEdgeStackDeploymentTypeSchema),
  EdgeGroups: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  StackFileContent: t.Optional(t.String()),
  UpdateVersion: t.Optional(t.Boolean()),
  UseManifestNamespaces: t.Optional(
    t.Boolean({ description: "Uses the manifest's namespaces instead of the default one" }),
  ),
})

export const PortainerEdgeStackStatusTypeSchema = t.UnionEnum(
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
  { default: undefined },
)

export const EdgestacksUpdateStatusPayloadSchema = t.Object({
  EndpointID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Error: t.Optional(t.String()),
  Status: t.Optional(PortainerEdgeStackStatusTypeSchema),
  Time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const EndpointedgeEdgeJobResponseSchema = t.Object({
  CollectLogs: t.Optional(t.Boolean({ example: true, description: 'Whether to collect logs' })),
  CronExpression: t.Optional(
    t.String({ example: '* * * * *', description: 'A cron expression to schedule this job' }),
  ),
  Id: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 2, description: 'EdgeJob Identifier' }),
  ),
  Script: t.Optional(t.String({ example: 'echo hello', description: 'Script to run' })),
  Version: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 2, description: 'Version of this EdgeJob' }),
  ),
})

export const EndpointedgeStackStatusResponseSchema = t.Object({
  ID: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1, description: 'EdgeStack Identifier' }),
  ),
  Version: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 3, description: 'Version of this stack' }),
  ),
})

export const EndpointedgeEndpointEdgeStatusInspectResponseSchema = t.Object({
  checkin: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 5,
      description: 'The current value of CheckinInterval',
    }),
  ),
  credentials: t.Optional(t.String()),
  port: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 8732, description: 'The tunnel port' }),
  ),
  schedules: t.Optional(
    t.Array(EndpointedgeEdgeJobResponseSchema, {
      description: 'List of requests for jobs to run on the environment(endpoint)',
    }),
  ),
  stacks: t.Optional(
    t.Array(EndpointedgeStackStatusResponseSchema, {
      description: 'List of stacks to be deployed on the environments(endpoints)',
    }),
  ),
  status: t.Optional(
    t.String({
      example: 'REQUIRED',
      description: 'Status represents the environment(endpoint) status',
    }),
  ),
})

export const PortainerAccessPolicySchema = t.Object({
  Namespaces: t.Optional(
    t.Array(t.String(), {
      description:
        'Namespaces is a list of namespaces that this access policy applies to. Only used for namespaced level roles',
    }),
  ),
  RoleId: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description:
      'Role identifier. Reference the role that will be associated to this access policy',
  }),
})

export const PortainerTeamAccessPoliciesSchema = t.Record(t.String(), PortainerAccessPolicySchema)

export const EndpointgroupsEndpointGroupTypeInfoSchema = t.Object({
  Docker: t.Integer({ maximum: 9007199254740991 }),
  Kubernetes: t.Integer({ maximum: 9007199254740991 }),
  Mixed: t.Boolean(),
  Podman: t.Integer({ maximum: 9007199254740991 }),
})

export const PortainerUserAccessPoliciesSchema = t.Record(t.String(), PortainerAccessPolicySchema)

export const EndpointgroupsEndpointGroupResponseSchema = t.Object({
  Description: t.String({
    example: 'Environment(Endpoint) group description',
    description: 'Description associated to the environment(endpoint) group',
  }),
  Id: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Environment(Endpoint) group Identifier',
  }),
  Name: t.String({
    example: 'my-environment-group',
    description: 'Environment(Endpoint) group name',
  }),
  TagIds: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description: 'List of tags associated to this environment(endpoint) group',
    }),
  ),
  TeamAccessPolicies: t.Optional(PortainerTeamAccessPoliciesSchema),
  Total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  TypeInfo: t.Optional(EndpointgroupsEndpointGroupTypeInfoSchema),
  UserAccessPolicies: t.Optional(PortainerUserAccessPoliciesSchema),
})

export const EndpointgroupsEndpointGroupCreatePayloadSchema = t.Object({
  AssociatedEndpoints: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), {
      example: [1, 3],
      description: 'List of environment(endpoint) identifiers that will be part of this group',
    }),
  ),
  Description: t.Optional(
    t.String({ example: 'description', description: 'Environment(Endpoint) group description' }),
  ),
  Name: t.String({
    example: 'my-environment-group',
    description: 'Environment(Endpoint) group name',
  }),
  TagIDs: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), {
      example: [1, 2],
      description:
        'List of tag identifiers to which this environment(endpoint) group is associated',
    }),
  ),
})

export const EndpointgroupsEndpointGroupUpdatePayloadSchema = t.Object({
  AssociatedEndpoints: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), {
      example: [1, 3],
      description: 'List of environment(endpoint) identifiers that will be part of this group',
    }),
  ),
  Description: t.Optional(
    t.String({ example: 'description', description: 'Environment(Endpoint) group description' }),
  ),
  Name: t.Optional(
    t.String({ example: 'my-environment-group', description: 'Environment(Endpoint) group name' }),
  ),
  TagIDs: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), {
      example: [3, 4],
      description: 'List of tag identifiers associated to the environment(endpoint) group',
    }),
  ),
  TeamAccessPolicies: t.Optional(PortainerTeamAccessPoliciesSchema),
  UserAccessPolicies: t.Optional(PortainerUserAccessPoliciesSchema),
})

export const EndpointsGroupCountSchema = t.Object({
  count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  groupID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  groupName: t.Optional(t.String()),
})

export const EndpointsHealthCountsSchema = t.Object({
  down: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  heartbeat: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  outdated: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  up: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const EndpointsPlatformCountsSchema = t.Object({
  azure: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  docker: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  kubernetes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  podman: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const EndpointsEnvironmentSummaryCountsResponseSchema = t.Object({
  byGroup: t.Optional(t.Array(EndpointsGroupCountSchema)),
  byHealth: t.Optional(EndpointsHealthCountsSchema),
  byPlatformType: t.Optional(EndpointsPlatformCountsSchema),
  down: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  outdated: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  unassigned: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  up: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const EndpointsDockerhubStatusResponseSchema = t.Object({
  limit: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Daily limit' })),
  remaining: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Remaiming images to pull' }),
  ),
})

export const EndpointsEndpointCreateGlobalKeyResponseSchema = t.Object({
  endpointID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const EndpointsEndpointDeleteBatchPartialResponseSchema = t.Object({
  deleted: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  errors: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
})

export const EndpointsEndpointDeleteRequestSchema = t.Object({
  deleteCluster: t.Optional(t.Boolean()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const EndpointsEndpointDeleteBatchPayloadSchema = t.Object({
  endpoints: t.Optional(t.Array(EndpointsEndpointDeleteRequestSchema)),
})

export const EndpointsEndpointSettingsUpdatePayloadSchema = t.Object({
  allowBindMountsForRegularUsers: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Whether non-administrator should be able to use bind mounts when creating containers',
    }),
  ),
  allowContainerCapabilitiesForRegularUsers: t.Optional(
    t.Boolean({
      example: true,
      description: 'Whether non-administrator should be able to use container capabilities',
    }),
  ),
  allowDeviceMappingForRegularUsers: t.Optional(
    t.Boolean({
      example: true,
      description: 'Whether non-administrator should be able to use device mapping',
    }),
  ),
  allowHostNamespaceForRegularUsers: t.Optional(
    t.Boolean({
      example: true,
      description: 'Whether non-administrator should be able to use the host pid',
    }),
  ),
  allowPrivilegedModeForRegularUsers: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Whether non-administrator should be able to use privileged mode when creating containers',
    }),
  ),
  allowSecurityOptForRegularUsers: t.Optional(
    t.Boolean({
      example: true,
      description: 'Whether non-administrator should be able to use security-opt settings',
    }),
  ),
  allowStackManagementForRegularUsers: t.Optional(
    t.Boolean({
      example: true,
      description: 'Whether non-administrator should be able to manage stacks',
    }),
  ),
  allowSysctlSettingForRegularUsers: t.Optional(
    t.Boolean({
      example: true,
      description: 'Whether non-administrator should be able to use sysctl settings',
    }),
  ),
  allowVolumeBrowserForRegularUsers: t.Optional(
    t.Boolean({
      example: true,
      description: 'Whether non-administrator should be able to browse volumes',
    }),
  ),
  enableGPUManagement: t.Optional(t.Boolean({ example: false })),
  enableHostManagementFeatures: t.Optional(
    t.Boolean({ example: true, description: 'Whether host management features are enabled' }),
  ),
  gpus: t.Optional(t.Array(PortainerPairSchema)),
})

export const PortainerKubernetesIngressClassConfigSchema = t.Object({
  Blocked: t.Optional(t.Boolean()),
  BlockedNamespaces: t.Optional(t.Array(t.String())),
  Name: t.String(),
  Type: t.String(),
})

export const PortainerKubernetesStorageClassConfigSchema = t.Object({
  AccessModes: t.Optional(t.Array(t.String())),
  AllowVolumeExpansion: t.Boolean(),
  Name: t.String(),
  Provisioner: t.String(),
})

export const PortainerKubernetesConfigurationSchema = t.Object({
  AllowNoneIngressClass: t.Boolean(),
  EnableResourceOverCommit: t.Optional(t.Boolean()),
  IngressAvailabilityPerNamespace: t.Boolean(),
  IngressClasses: t.Optional(t.Array(PortainerKubernetesIngressClassConfigSchema)),
  ResourceOverCommitPercentage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  RestrictDefaultNamespace: t.Optional(t.Boolean()),
  StorageClasses: t.Optional(t.Array(PortainerKubernetesStorageClassConfigSchema)),
  UseLoadBalancer: t.Optional(t.Boolean()),
  UseServerMetrics: t.Optional(t.Boolean()),
})

export const PortainerKubernetesFlagsSchema = t.Object({
  GPUOperator: t.Optional(t.Boolean()),
  IsServerIngressClassDetected: t.Boolean(),
  IsServerMetricsDetected: t.Boolean(),
  IsServerStorageDetected: t.Boolean(),
})

export const PortainerDiagnosticsDataSchema = t.Object({
  DNS: t.Optional(t.Record(t.String(), t.String())),
  Log: t.Optional(t.String()),
  Proxy: t.Optional(t.Record(t.String(), t.String())),
  Telnet: t.Optional(t.Record(t.String(), t.String())),
})

export const PortainerPerformanceMetricsSchema = t.Object({
  CPUUsage: t.Optional(t.Number()),
  DiskUsage: t.Optional(t.Number()),
  MemoryUsage: t.Optional(t.Number()),
  NetworkUsage: t.Optional(t.Number()),
})

export const PortainerKubernetesSnapshotSchema = t.Object({
  ClusterType: t.Optional(t.String()),
  DiagnosticsData: t.Optional(PortainerDiagnosticsDataSchema),
  GPUNodeCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  KubernetesVersion: t.String(),
  NodeCount: t.Integer({ maximum: 9007199254740991 }),
  PerformanceMetrics: t.Optional(PortainerPerformanceMetricsSchema),
  Time: t.Integer({ maximum: 9007199254740991 }),
  TotalCPU: t.Integer({ maximum: 9007199254740991 }),
  TotalGPU: t.Optional(
    t.Record(t.String(), t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  ),
  TotalMemory: t.Integer({ maximum: 9007199254740991 }),
})

export const PortainerKubernetesDataSchema = t.Object({
  Configuration: PortainerKubernetesConfigurationSchema,
  Flags: PortainerKubernetesFlagsSchema,
  Snapshots: t.Optional(t.Array(PortainerKubernetesSnapshotSchema)),
})

export const EndpointsEndpointUpdatePayloadSchema = t.Object({
  AzureApplicationID: t.Optional(
    t.String({
      example: 'eag7cdo9-o09l-9i83-9dO9-f0b23oe78db4',
      description: 'Azure application ID',
    }),
  ),
  AzureAuthenticationKey: t.Optional(
    t.String({
      example: 'cOrXoK/1D35w8YQ8nH1/8ZGwzz45JIYD5jxHKXEQknk=',
      description: 'Azure authentication key',
    }),
  ),
  AzureTenantID: t.Optional(
    t.String({ example: '34ddc78d-4fel-2358-8cc1-df84c8o839f5', description: 'Azure tenant ID' }),
  ),
  EdgeCheckinInterval: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 5,
      description: 'The check in interval for edge agent (in seconds)',
    }),
  ),
  Gpus: t.Optional(t.Array(PortainerPairSchema, { description: 'GPUs information' })),
  GroupID: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1, description: 'Group identifier' }),
  ),
  Kubernetes: t.Optional(PortainerKubernetesDataSchema),
  Name: t.Optional(
    t.String({
      example: 'my-environment',
      description: 'Name that will be used to identify this environment(endpoint)',
    }),
  ),
  PublicURL: t.Optional(
    t.String({
      example: 'docker.mydomain.tld:2375',
      description:
        'URL or IP address where exposed containers will be reachable.\\\nDefaults to URL if not specified',
    }),
  ),
  Status: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The status of the environment(endpoint) (1 - up, 2 - down)',
    }),
  ),
  TLS: t.Optional(
    t.Boolean({
      example: true,
      description: 'Require TLS to connect against this environment(endpoint)',
    }),
  ),
  TLSSkipClientVerify: t.Optional(
    t.Boolean({ example: false, description: 'Skip client verification when using TLS' }),
  ),
  TLSSkipVerify: t.Optional(
    t.Boolean({ example: false, description: 'Skip server verification when using TLS' }),
  ),
  TagIDs: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), {
      example: [1, 2],
      description: 'List of tag identifiers to which this environment(endpoint) is associated',
    }),
  ),
  TeamAccessPolicies: t.Optional(PortainerTeamAccessPoliciesSchema),
  URL: t.Optional(
    t.String({
      example: 'docker.mydomain.tld:2375',
      description: 'URL or IP address of a Docker host',
    }),
  ),
  UserAccessPolicies: t.Optional(PortainerUserAccessPoliciesSchema),
})

export const EndpointsEndpointUpdateRelationsPayloadSchema = t.Object({
  Relations: t.Optional(
    t.Record(
      t.String(),
      t.Object({
        EdgeGroups: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
        Group: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        Tags: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
      }),
    ),
  ),
})

export const EndpointsForceUpdateServicePayloadSchema = t.Object({
  PullImage: t.Optional(t.Boolean({ description: 'PullImage if true will pull the image' })),
  ServiceID: t.Optional(t.String({ description: 'ServiceId to update' })),
})

export const EndpointsRegistryAccessPayloadSchema = t.Object({
  Namespaces: t.Optional(t.Array(t.String())),
  TeamAccessPolicies: t.Optional(PortainerTeamAccessPoliciesSchema),
  UserAccessPolicies: t.Optional(PortainerUserAccessPoliciesSchema),
})

export const ReleaseHookExecutionSchema = t.Object({
  completed_at: t.Optional(
    t.String({ description: 'CompletedAt indicates the date/time this hook was completed.' }),
  ),
  phase: t.Optional(
    t.String({ description: 'Phase indicates whether the hook completed successfully' }),
  ),
  started_at: t.Optional(
    t.String({ description: 'StartedAt indicates the date/time this hook was started' }),
  ),
})

export const GithubComPortainerPortainerPkgLibhelmReleaseHookSchema = t.Object({
  delete_policies: t.Optional(
    t.Array(t.String(), {
      description: 'DeletePolicies are the policies that indicate when to delete the hook',
    }),
  ),
  events: t.Optional(
    t.Array(t.String(), { description: 'Events are the events that this hook fires on.' }),
  ),
  kind: t.Optional(t.String({ description: 'Kind is the Kubernetes kind.' })),
  last_run: t.Optional(ReleaseHookExecutionSchema),
  manifest: t.Optional(t.String({ description: 'Manifest is the manifest contents.' })),
  name: t.Optional(t.String()),
  path: t.Optional(t.String({ description: 'Path is the chart-relative path to the template.' })),
  weight: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Weight indicates the sort order for execution among similar Hook type',
    }),
  ),
})

export const GitopsFileResponseSchema = t.Object({ FileContent: t.Optional(t.String()) })

export const GitopsRepositoryFilePreviewPayloadSchema = t.Object({
  password: t.Optional(
    t.String({
      example: 'myGitPassword',
      description: 'Password for git authentication.\nDeprecated: use SourceID instead',
    }),
  ),
  reference: t.Optional(t.String({ example: 'refs/heads/master' })),
  repository: t.Optional(
    t.String({
      example: 'https://github.com/openfaas/faas',
      description: 'URL of a Git repository to preview.\nDeprecated: use SourceID instead',
    }),
  ),
  sourceID: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'SourceID resolves URL and auth from the stored Source record.\nWhen set, the inline Repository/Username/Password/TLSSkipVerify fields are ignored.',
    }),
  ),
  targetFile: t.Optional(
    t.String({
      example: 'docker-compose.yml',
      description: 'Path to file whose content will be read',
    }),
  ),
  tlsSkipVerify: t.Optional(
    t.Boolean({
      example: false,
      description:
        'TLSSkipVerify skips SSL verification when cloning the Git repository.\nDeprecated: use SourceID instead',
    }),
  ),
  username: t.Optional(
    t.String({
      example: 'myGitUsername',
      description: 'Username for git authentication.\nDeprecated: use SourceID instead',
    }),
  ),
})

export const GittypesGitAuthenticationSchema = t.Object({
  AuthorizationType: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  GitCredentialID: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
  Password: t.Optional(t.String()),
  Provider: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Username: t.Optional(t.String()),
})

export const GittypesGitSourceSchema = t.Object({
  Authentication: t.Optional(GittypesGitAuthenticationSchema),
  TLSSkipVerify: t.Optional(t.Boolean({ example: false })),
  URL: t.Optional(t.String({ example: 'https://github.com/portainer/portainer.git' })),
})

export const GittypesRepoConfigSchema = t.Object({
  Authentication: t.Optional(GittypesGitAuthenticationSchema),
  ConfigFilePath: t.Optional(
    t.String({
      example: 'docker-compose.yml',
      description:
        'ConfigFilePath is the path to the config file within the repository.\nNOTE: For stacks, this mirrors Stack.EntryPoint and the two are kept in sync by stackUpdateGit.',
    }),
  ),
  ConfigHash: t.Optional(
    t.String({
      example: 'bc4c183d756879ea4d173315338110b31004b8e0',
      description: 'Repository hash',
    }),
  ),
  ReferenceName: t.Optional(
    t.String({ example: 'refs/heads/branch_name', description: 'The reference name' }),
  ),
  TLSSkipVerify: t.Optional(
    t.Boolean({
      example: false,
      description: 'TLSSkipVerify skips SSL verification when cloning the Git repository',
    }),
  ),
  URL: t.Optional(
    t.String({
      example: 'https://github.com/portainer/portainer.git',
      description: 'The repo url',
    }),
  ),
})

export const HelmInstallChartPayloadSchema = t.Object({
  atomic: t.Optional(t.Boolean()),
  chart: t.Optional(t.String()),
  name: t.Optional(t.String()),
  namespace: t.Optional(t.String()),
  repo: t.Optional(t.String()),
  values: t.Optional(t.String()),
  version: t.Optional(t.String()),
})

export const ImagesImageResponseSchema = t.Object({
  created: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  id: t.Optional(t.String()),
  nodeName: t.Optional(t.String()),
  size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  tags: t.Optional(t.Array(t.String())),
  used: t.Optional(
    t.Boolean({
      description:
        'Used is true if the image is used by at least one container\nsupplied only when withUsage is true',
    }),
  ),
})

export const IntstrTypeSchema = t.UnionEnum([0, 1], { default: undefined })

export const IntstrIntOrStringSchema = t.Object({
  IntVal: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  StrVal: t.Optional(t.String()),
  Type: t.Optional(IntstrTypeSchema),
})

export const K8sIoApiCoreV1ConditionStatusSchema = t.UnionEnum(['True', 'False', 'Unknown'], {
  default: undefined,
})

export const K8sIoApiCoreV1HTTPHeaderSchema = t.Object({
  name: t.Optional(
    t.String({
      description:
        'The header field name.\nThis will be canonicalized upon output, so case-variant names will be understood as the same header.',
    }),
  ),
  value: t.Optional(t.String({ description: 'The header field value' })),
})

export const K8sIoApiCoreV1LocalObjectReferenceSchema = t.Object({
  name: t.Optional(
    t.String({
      description:
        'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
    }),
  ),
})

export const K8sIoApiCoreV1ObjectReferenceSchema = t.Object({
  apiVersion: t.Optional(t.String({ description: 'API version of the referent.\n+optional' })),
  fieldPath: t.Optional(
    t.String({
      description:
        'If referring to a piece of an object instead of an entire object, this string\nshould contain a valid JSON/Go field access statement, such as desiredState.manifest.containers[2].\nFor example, if the object reference is to a container within a pod, this would take on a value like:\n"spec.containers{name}" (where "name" refers to the name of the container that triggered\nthe event) or if no container name is specified "spec.containers[2]" (container with\nindex 2 in this pod). This syntax is chosen only to have some well-defined way of\nreferencing a part of an object.\nTODO: this design is not final and this field is subject to change in the future.\n+optional',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Kind of the referent.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    }),
  ),
  name: t.Optional(
    t.String({
      description:
        'Name of the referent.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional',
    }),
  ),
  namespace: t.Optional(
    t.String({
      description:
        'Namespace of the referent.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/\n+optional',
    }),
  ),
  resourceVersion: t.Optional(
    t.String({
      description:
        'Specific resourceVersion to which this reference is made, if any.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency\n+optional',
    }),
  ),
  uid: t.Optional(
    t.String({
      description:
        'UID of the referent.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#uids\n+optional',
    }),
  ),
})

export const K8sIoApiCoreV1ResourceClaimSchema = t.Object({
  name: t.Optional(
    t.String({
      description:
        'Name must match the name of one entry in pod.spec.resourceClaims of\nthe Pod where this field is used. It makes that resource available\ninside a container.',
    }),
  ),
  request: t.Optional(
    t.String({
      description:
        'Request is the name chosen for a request in the referenced claim.\nIf empty, everything from the claim is made available, otherwise\nonly the result of this request.\n\n+optional',
    }),
  ),
})

export const K8sIoApiRbacV1SubjectSchema = t.Object({
  apiGroup: t.Optional(
    t.String({
      description:
        'APIGroup holds the API group of the referenced subject.\nDefaults to "" for ServiceAccount subjects.\nDefaults to "rbac.authorization.k8s.io" for User and Group subjects.\n+optional',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Kind of object being referenced. Values defined by this API group are "User", "Group", and "ServiceAccount".\nIf the Authorizer does not recognized the kind value, the Authorizer should report an error.',
    }),
  ),
  name: t.Optional(
    t.String({ description: 'Name of the object being referenced.\n+required\n+k8s:required' }),
  ),
  namespace: t.Optional(
    t.String({
      description:
        'Namespace of the referenced object.  If the object kind is non-namespace, such as "User" or "Group", and this value is not empty\nthe Authorizer should report an error.\n+optional',
    }),
  ),
})

export const KubernetesConfigurationSchema = t.Object({
  ConfigurationOwner: t.Optional(t.String()),
  Data: t.Optional(t.Record(t.String(), t.Unknown())),
  Kind: t.Optional(t.String()),
})

export const KubernetesCustomResourceMetadataSchema = t.Object({
  apiVersion: t.Optional(t.String()),
  kind: t.Optional(t.String()),
  name: t.Optional(t.String()),
  plural: t.Optional(t.String()),
  scope: t.Optional(t.String()),
})

export const KubernetesTLSInfoSchema = t.Object({ hosts: t.Optional(t.Array(t.String())) })

export const KubernetesIngressRuleSchema = t.Object({
  Host: t.Optional(t.String()),
  IP: t.Optional(t.String()),
  Path: t.Optional(t.String()),
  TLS: t.Optional(t.Array(KubernetesTLSInfoSchema)),
})

export const KubernetesMetadataSchema = t.Object({
  annotations: t.Optional(t.Record(t.String(), t.String())),
  labels: t.Optional(t.Record(t.String(), t.String())),
})

export const KubernetesK8sApplicationResourceSchema = t.Object({
  CpuLimit: t.Optional(t.Number()),
  CpuRequest: t.Optional(t.Number()),
  MemoryLimit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  MemoryRequest: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const KubernetesPodSchema = t.Object({
  ContainerName: t.Optional(t.String()),
  CreationDate: t.Optional(t.String()),
  Image: t.Optional(t.String()),
  ImagePullPolicy: t.Optional(t.String()),
  Name: t.Optional(t.String()),
  NodeName: t.Optional(t.String()),
  PodIP: t.Optional(t.String()),
  Resource: t.Optional(KubernetesK8sApplicationResourceSchema),
  Status: t.Optional(t.String()),
  Uid: t.Optional(t.String()),
})

export const KubernetesPublishedPortSchema = t.Object({
  IngressRules: t.Optional(t.Array(KubernetesIngressRuleSchema)),
  Port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const KubernetesK8sApplicationSchema = t.Object({
  Annotations: t.Optional(t.Record(t.String(), t.String())),
  ApplicationOwner: t.Optional(t.String()),
  ApplicationType: t.Optional(t.String()),
  Configurations: t.Optional(t.Array(KubernetesConfigurationSchema)),
  Containers: t.Optional(t.Array(t.Unknown())),
  CreationDate: t.Optional(t.String()),
  CustomResourceMetadata: t.Optional(KubernetesCustomResourceMetadataSchema),
  DeploymentType: t.Optional(t.String()),
  Id: t.Optional(t.String()),
  Image: t.Optional(t.String()),
  Kind: t.Optional(t.String()),
  Labels: t.Optional(t.Record(t.String(), t.String())),
  LoadBalancerIPAddress: t.Optional(t.String()),
  MatchLabels: t.Optional(t.Record(t.String(), t.String())),
  Metadata: t.Optional(KubernetesMetadataSchema),
  Name: t.Optional(t.String()),
  Namespace: t.Optional(t.String()),
  Pods: t.Optional(t.Array(KubernetesPodSchema)),
  PublishedPorts: t.Optional(t.Array(KubernetesPublishedPortSchema)),
  Resource: t.Optional(KubernetesK8sApplicationResourceSchema),
  ResourcePool: t.Optional(t.String()),
  RunningPodsCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  ServiceId: t.Optional(t.String()),
  ServiceName: t.Optional(t.String()),
  ServiceType: t.Optional(t.String()),
  StackId: t.Optional(t.String()),
  StackKind: t.Optional(t.String()),
  StackName: t.Optional(t.String()),
  Status: t.Optional(t.String()),
  TotalPodsCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Uid: t.Optional(t.String()),
})

export const KubernetesK8sClusterRoleSchema = t.Object({
  creationDate: t.Optional(t.String()),
  isSystem: t.Optional(t.Boolean()),
  name: t.Optional(t.String()),
  uid: t.Optional(t.String()),
})

export const V1RoleRefSchema = t.Object({
  apiGroup: t.Optional(
    t.String({ description: 'APIGroup is the group for the resource being referenced' }),
  ),
  kind: t.Optional(t.String({ description: 'Kind is the type of resource being referenced' })),
  name: t.Optional(
    t.String({
      description: 'Name is the name of resource being referenced\n+required\n+k8s:required',
    }),
  ),
})

export const KubernetesK8sClusterRoleBindingSchema = t.Object({
  creationDate: t.Optional(t.String()),
  isSystem: t.Optional(t.Boolean()),
  name: t.Optional(t.String()),
  namespace: t.Optional(t.String()),
  roleRef: t.Optional(V1RoleRefSchema),
  subjects: t.Optional(t.Array(K8sIoApiRbacV1SubjectSchema)),
  uid: t.Optional(t.String()),
})

export const KubernetesK8sConfigurationOwnerResourceSchema = t.Object({
  Id: t.Optional(t.String()),
  Name: t.Optional(t.String()),
  ResourceKind: t.Optional(t.String()),
})

export const KubernetesK8sConfigMapSchema = t.Object({
  Annotations: t.Optional(t.Record(t.String(), t.String())),
  ConfigurationOwner: t.Optional(t.String()),
  ConfigurationOwnerId: t.Optional(t.String()),
  ConfigurationOwners: t.Optional(t.Array(KubernetesK8sConfigurationOwnerResourceSchema)),
  CreationDate: t.Optional(t.String()),
  Data: t.Optional(t.Record(t.String(), t.String())),
  IsUsed: t.Optional(t.Boolean()),
  Labels: t.Optional(t.Record(t.String(), t.String())),
  Name: t.Optional(t.String()),
  Namespace: t.Optional(t.String()),
  UID: t.Optional(t.String()),
})

export const KubernetesK8sConfigMapWriteRequestSchema = t.Object({
  Annotations: t.Optional(t.Record(t.String(), t.String())),
  Data: t.Optional(t.Record(t.String(), t.String())),
  Labels: t.Optional(t.Record(t.String(), t.String())),
  Name: t.Optional(t.String()),
})

export const KubernetesK8sSecretKeyRefSchema = t.Object({
  key: t.Optional(t.String()),
  name: t.Optional(t.String()),
})

export const KubernetesK8sEnvVarSchema = t.Object({
  name: t.Optional(t.String()),
  secretRef: t.Optional(KubernetesK8sSecretKeyRefSchema),
  value: t.Optional(t.String()),
})

export const KubernetesK8sContainerPortSchema = t.Object({
  containerPort: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  protocol: t.Optional(t.String()),
})

export const KubernetesK8sResourceRequirementsSchema = t.Object({
  limits: t.Optional(t.Record(t.String(), t.String())),
  requests: t.Optional(t.Record(t.String(), t.String())),
})

export const KubernetesK8sVolumeMountSchema = t.Object({
  mountPath: t.Optional(t.String()),
  name: t.Optional(t.String()),
  readOnly: t.Optional(t.Boolean()),
  subPath: t.Optional(t.String()),
})

export const KubernetesK8sContainerSchema = t.Object({
  args: t.Optional(t.Array(t.String())),
  command: t.Optional(t.Array(t.String())),
  env: t.Optional(t.Array(KubernetesK8sEnvVarSchema)),
  envFromSecrets: t.Optional(
    t.Array(t.String(), {
      description:
        'EnvFromSecrets names secrets whose keys are all exposed as environment\nvariables.',
    }),
  ),
  image: t.Optional(t.String()),
  imagePullPolicy: t.Optional(t.String()),
  name: t.Optional(t.String()),
  ports: t.Optional(t.Array(KubernetesK8sContainerPortSchema)),
  resources: t.Optional(KubernetesK8sResourceRequirementsSchema),
  volumeMounts: t.Optional(t.Array(KubernetesK8sVolumeMountSchema)),
  workingDir: t.Optional(t.String()),
})

export const V1ConfigMapKeySelectorSchema = t.Object({
  key: t.Optional(t.String({ description: 'The key to select.' })),
  name: t.Optional(
    t.String({
      description:
        'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
    }),
  ),
  optional: t.Optional(
    t.Boolean({
      description: 'Specify whether the ConfigMap or its key must be defined\n+optional',
    }),
  ),
})

export const V1ObjectFieldSelectorSchema = t.Object({
  apiVersion: t.Optional(
    t.String({
      description:
        'Version of the schema the FieldPath is written in terms of, defaults to "v1".\n+optional',
    }),
  ),
  fieldPath: t.Optional(
    t.String({ description: 'Path of the field to select in the specified API version.' }),
  ),
})

export const V1FileKeySelectorSchema = t.Object({
  key: t.Optional(
    t.String({
      description:
        "The key within the env file. An invalid key will prevent the pod from starting.\nThe keys defined within a source may consist of any printable ASCII characters except '='.\nDuring Alpha stage of the EnvFiles feature gate, the key size is limited to 128 characters.\n+required",
    }),
  ),
  optional: t.Optional(
    t.Boolean({
      description:
        "Specify whether the file or its key must be defined. If the file or key\ndoes not exist, then the env var is not published.\nIf optional is set to true and the specified key does not exist,\nthe environment variable will not be set in the Pod's containers.\n\nIf optional is set to false and the specified key does not exist,\nan error will be returned during Pod creation.\n+optional\n+default=false",
    }),
  ),
  path: t.Optional(
    t.String({
      description:
        "The path within the volume from which to select the file.\nMust be relative and may not contain the '..' path or start with '..'.\n+required",
    }),
  ),
  volumeName: t.Optional(
    t.String({ description: 'The name of the volume mount containing the env file.\n+required' }),
  ),
})

export const ResourceQuantitySchema = t.Object({
  Format: t.Optional(
    t.UnionEnum(['DecimalExponent', 'BinarySI', 'DecimalSI'], { default: undefined }),
  ),
})

export const V1ResourceFieldSelectorSchema = t.Object({
  containerName: t.Optional(
    t.String({
      description: 'Container name: required for volumes, optional for env vars\n+optional',
    }),
  ),
  divisor: t.Optional(ResourceQuantitySchema),
  resource: t.Optional(t.String({ description: 'Required: resource to select' })),
})

export const V1SecretKeySelectorSchema = t.Object({
  key: t.Optional(
    t.String({ description: 'The key of the secret to select from.  Must be a valid secret key.' }),
  ),
  name: t.Optional(
    t.String({
      description:
        'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
    }),
  ),
  optional: t.Optional(
    t.Boolean({ description: 'Specify whether the Secret or its key must be defined\n+optional' }),
  ),
})

export const V1EnvVarSourceSchema = t.Object({
  configMapKeyRef: t.Optional(V1ConfigMapKeySelectorSchema),
  fieldRef: t.Optional(V1ObjectFieldSelectorSchema),
  fileKeyRef: t.Optional(V1FileKeySelectorSchema),
  resourceFieldRef: t.Optional(V1ResourceFieldSelectorSchema),
  secretKeyRef: t.Optional(V1SecretKeySelectorSchema),
})

export const V1EnvVarSchema = t.Object({
  name: t.Optional(
    t.String({
      description:
        "Name of the environment variable.\nMay consist of any printable ASCII characters except '='.",
    }),
  ),
  value: t.Optional(
    t.String({
      description:
        'Variable references $(VAR_NAME) are expanded\nusing the previously defined environment variables in the container and\nany service environment variables. If a variable cannot be resolved,\nthe reference in the input string will be unchanged. Double $$ are reduced\nto a single $, which allows for escaping the $(VAR_NAME) syntax: i.e.\n"$$(VAR_NAME)" will produce the string literal "$(VAR_NAME)".\nEscaped references will never be expanded, regardless of whether the variable\nexists or not.\nDefaults to "".\n+optional',
    }),
  ),
  valueFrom: t.Optional(V1EnvVarSourceSchema),
})

export const V1ConfigMapEnvSourceSchema = t.Object({
  name: t.Optional(
    t.String({
      description:
        'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
    }),
  ),
  optional: t.Optional(
    t.Boolean({ description: 'Specify whether the ConfigMap must be defined\n+optional' }),
  ),
})

export const V1SecretEnvSourceSchema = t.Object({
  name: t.Optional(
    t.String({
      description:
        'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
    }),
  ),
  optional: t.Optional(
    t.Boolean({ description: 'Specify whether the Secret must be defined\n+optional' }),
  ),
})

export const V1EnvFromSourceSchema = t.Object({
  configMapRef: t.Optional(V1ConfigMapEnvSourceSchema),
  prefix: t.Optional(
    t.String({
      description:
        "Optional text to prepend to the name of each environment variable.\nMay consist of any printable ASCII characters except '='.\n+optional",
    }),
  ),
  secretRef: t.Optional(V1SecretEnvSourceSchema),
})

export const V1PullPolicySchema = t.UnionEnum(['Always', 'Never', 'IfNotPresent'], {
  default: undefined,
})

export const V1ExecActionSchema = t.Object({
  command: t.Optional(
    t.Array(t.String(), {
      description:
        "Command is the command line to execute inside the container, the working directory for the\ncommand  is root ('/') in the container's filesystem. The command is simply exec'd, it is\nnot run inside a shell, so traditional shell instructions ('|', etc) won't work. To use\na shell, you need to explicitly call out to that shell.\nExit status of 0 is treated as live/healthy and non-zero is unhealthy.\n+optional\n+listType=atomic",
    }),
  ),
})

export const V1URISchemeSchema = t.UnionEnum(['HTTP', 'HTTPS'], { default: undefined })

export const V1HTTPGetActionSchema = t.Object({
  host: t.Optional(
    t.String({
      description:
        'Host name to connect to, defaults to the pod IP. You probably want to set\n"Host" in httpHeaders instead.\n+optional',
    }),
  ),
  httpHeaders: t.Optional(
    t.Array(K8sIoApiCoreV1HTTPHeaderSchema, {
      description:
        'Custom headers to set in the request. HTTP allows repeated headers.\n+optional\n+listType=atomic',
    }),
  ),
  path: t.Optional(t.String({ description: 'Path to access on the HTTP server.\n+optional' })),
  port: t.Optional(IntstrIntOrStringSchema),
  scheme: t.Optional(V1URISchemeSchema),
})

export const V1SleepActionSchema = t.Object({
  seconds: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Seconds is the number of seconds to sleep.',
    }),
  ),
})

export const V1TCPSocketActionSchema = t.Object({
  host: t.Optional(
    t.String({
      description: 'Optional: Host name to connect to, defaults to the pod IP.\n+optional',
    }),
  ),
  port: t.Optional(IntstrIntOrStringSchema),
})

export const V1LifecycleHandlerSchema = t.Object({
  exec: t.Optional(V1ExecActionSchema),
  httpGet: t.Optional(V1HTTPGetActionSchema),
  sleep: t.Optional(V1SleepActionSchema),
  tcpSocket: t.Optional(V1TCPSocketActionSchema),
})

export const V1SignalSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const V1LifecycleSchema = t.Object({
  postStart: t.Optional(V1LifecycleHandlerSchema),
  preStop: t.Optional(V1LifecycleHandlerSchema),
  stopSignal: t.Optional(V1SignalSchema),
})

export const V1GRPCActionSchema = t.Object({
  port: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Port number of the gRPC service. Number must be in the range 1 to 65535.',
    }),
  ),
  service: t.Optional(
    t.String({
      description:
        'Service is the name of the service to place in the gRPC HealthCheckRequest\n(see https://github.com/grpc/grpc/blob/master/doc/health-checking.md).\n\nIf this is not specified, the default behavior is defined by gRPC.\n+optional\n+default=""',
    }),
  ),
})

export const V1ProbeSchema = t.Object({
  exec: t.Optional(V1ExecActionSchema),
  failureThreshold: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Minimum consecutive failures for the probe to be considered failed after having succeeded.\nDefaults to 3. Minimum value is 1.\n+optional',
    }),
  ),
  grpc: t.Optional(V1GRPCActionSchema),
  httpGet: t.Optional(V1HTTPGetActionSchema),
  initialDelaySeconds: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Number of seconds after the container has started before liveness probes are initiated.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes\n+optional',
    }),
  ),
  periodSeconds: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'How often (in seconds) to perform the probe.\nDefault to 10 seconds. Minimum value is 1.\n+optional',
    }),
  ),
  successThreshold: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Minimum consecutive successes for the probe to be considered successful after having failed.\nDefaults to 1. Must be 1 for liveness and startup. Minimum value is 1.\n+optional',
    }),
  ),
  tcpSocket: t.Optional(V1TCPSocketActionSchema),
  terminationGracePeriodSeconds: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        "Optional duration in seconds the pod needs to terminate gracefully upon probe failure.\nThe grace period is the duration in seconds after the processes running in the pod are sent\na termination signal and the time when the processes are forcibly halted with a kill signal.\nSet this value longer than the expected cleanup time for your process.\nIf this value is nil, the pod's terminationGracePeriodSeconds will be used. Otherwise, this\nvalue overrides the value provided by the pod spec.\nValue must be non-negative integer. The value zero indicates stop immediately via\nthe kill signal (no opportunity to shut down).\nThis is a beta field and requires enabling ProbeTerminationGracePeriod feature gate.\nMinimum value is 1. spec.terminationGracePeriodSeconds is used if unset.\n+optional",
    }),
  ),
  timeoutSeconds: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Number of seconds after which the probe times out.\nDefaults to 1 second. Minimum value is 1.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes\n+optional',
    }),
  ),
})

export const V1ProtocolSchema = t.UnionEnum(['TCP', 'UDP', 'SCTP'], { default: undefined })

export const V1ContainerPortSchema = t.Object({
  containerPort: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        "Number of port to expose on the pod's IP address.\nThis must be a valid port number, 0 < x < 65536.",
    }),
  ),
  hostIP: t.Optional(
    t.String({ description: 'What host IP to bind the external port to.\n+optional' }),
  ),
  hostPort: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Number of port to expose on the host.\nIf specified, this must be a valid port number, 0 < x < 65536.\nIf HostNetwork is specified, this must match ContainerPort.\nMost containers do not need this.\n+optional',
    }),
  ),
  name: t.Optional(
    t.String({
      description:
        'If specified, this must be an IANA_SVC_NAME and unique within the pod. Each\nnamed port in a pod must have a unique name. Name for the port that can be\nreferred to by services.\n+optional',
    }),
  ),
  protocol: t.Optional(V1ProtocolSchema),
})

export const V1ResourceNameSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const V1ResourceResizeRestartPolicySchema = t.UnionEnum(
  ['NotRequired', 'RestartContainer'],
  { default: undefined },
)

export const V1ContainerResizePolicySchema = t.Object({
  resourceName: t.Optional(V1ResourceNameSchema),
  restartPolicy: t.Optional(V1ResourceResizeRestartPolicySchema),
})

export const V1ResourceListSchema = t.Record(t.String(), ResourceQuantitySchema)

export const V1ResourceRequirementsSchema = t.Object({
  claims: t.Optional(
    t.Array(K8sIoApiCoreV1ResourceClaimSchema, {
      description:
        'Claims lists the names of resources, defined in spec.resourceClaims,\nthat are used by this container.\n\nThis field depends on the\nDynamicResourceAllocation feature gate.\n\nThis field is immutable. It can only be set for containers.\n\n+listType=map\n+listMapKey=name\n+featureGate=DynamicResourceAllocation\n+optional',
    }),
  ),
  limits: t.Optional(V1ResourceListSchema),
  requests: t.Optional(V1ResourceListSchema),
})

export const V1ContainerRestartPolicySchema = t.UnionEnum(['Always', 'Never', 'OnFailure'], {
  default: undefined,
})

export const V1ContainerRestartRuleActionSchema = t.UnionEnum(['Restart', 'RestartAllContainers'], {
  default: undefined,
})

export const V1ContainerRestartRuleOnExitCodesOperatorSchema = t.UnionEnum(['In', 'NotIn'], {
  default: undefined,
})

export const V1ContainerRestartRuleOnExitCodesSchema = t.Object({
  operator: t.Optional(V1ContainerRestartRuleOnExitCodesOperatorSchema),
  values: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description:
        'Specifies the set of values to check for container exit codes.\nAt most 255 elements are allowed.\n+optional\n+listType=set',
    }),
  ),
})

export const V1ContainerRestartRuleSchema = t.Object({
  action: t.Optional(V1ContainerRestartRuleActionSchema),
  exitCodes: t.Optional(V1ContainerRestartRuleOnExitCodesSchema),
})

export const V1AppArmorProfileTypeSchema = t.UnionEnum(
  ['Unconfined', 'RuntimeDefault', 'Localhost'],
  { default: undefined },
)

export const V1AppArmorProfileSchema = t.Object({
  localhostProfile: t.Optional(
    t.String({
      description:
        'localhostProfile indicates a profile loaded on the node that should be used.\nThe profile must be preconfigured on the node to work.\nMust match the loaded name of the profile.\nMust be set if and only if type is "Localhost".\n+optional',
    }),
  ),
  type: t.Optional(V1AppArmorProfileTypeSchema),
})

export const V1CapabilitiesSchema = t.Object({
  add: t.Optional(
    t.Array(t.String(), { description: 'Added capabilities\n+optional\n+listType=atomic' }),
  ),
  drop: t.Optional(
    t.Array(t.String(), { description: 'Removed capabilities\n+optional\n+listType=atomic' }),
  ),
})

export const V1ProcMountTypeSchema = t.UnionEnum(['Default', 'Unmasked'], { default: undefined })

export const V1SELinuxOptionsSchema = t.Object({
  level: t.Optional(
    t.String({
      description: 'Level is SELinux level label that applies to the container.\n+optional',
    }),
  ),
  role: t.Optional(
    t.String({
      description: 'Role is a SELinux role label that applies to the container.\n+optional',
    }),
  ),
  type: t.Optional(
    t.String({
      description: 'Type is a SELinux type label that applies to the container.\n+optional',
    }),
  ),
  user: t.Optional(
    t.String({
      description: 'User is a SELinux user label that applies to the container.\n+optional',
    }),
  ),
})

export const V1SeccompProfileTypeSchema = t.UnionEnum(
  ['Unconfined', 'RuntimeDefault', 'Localhost'],
  { default: undefined },
)

export const V1SeccompProfileSchema = t.Object({
  localhostProfile: t.Optional(
    t.String({
      description:
        'localhostProfile indicates a profile defined in a file on the node should be used.\nThe profile must be preconfigured on the node to work.\nMust be a descending path, relative to the kubelet\'s configured seccomp profile location.\nMust be set if type is "Localhost". Must NOT be set for any other type.\n+optional',
    }),
  ),
  type: t.Optional(V1SeccompProfileTypeSchema),
})

export const V1WindowsSecurityContextOptionsSchema = t.Object({
  gmsaCredentialSpec: t.Optional(
    t.String({
      description:
        'GMSACredentialSpec is where the GMSA admission webhook\n(https://github.com/kubernetes-sigs/windows-gmsa) inlines the contents of the\nGMSA credential spec named by the GMSACredentialSpecName field.\n+optional',
    }),
  ),
  gmsaCredentialSpecName: t.Optional(
    t.String({
      description:
        'GMSACredentialSpecName is the name of the GMSA credential spec to use.\n+optional',
    }),
  ),
  hostProcess: t.Optional(
    t.Boolean({
      description:
        "HostProcess determines if a container should be run as a 'Host Process' container.\nAll of a Pod's containers must have the same effective HostProcess value\n(it is not allowed to have a mix of HostProcess containers and non-HostProcess containers).\nIn addition, if HostProcess is true then HostNetwork must also be set to true.\n+optional",
    }),
  ),
  runAsUserName: t.Optional(
    t.String({
      description:
        'The UserName in Windows to run the entrypoint of the container process.\nDefaults to the user specified in image metadata if unspecified.\nMay also be set in PodSecurityContext. If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence.\n+optional',
    }),
  ),
})

export const V1SecurityContextSchema = t.Object({
  allowPrivilegeEscalation: t.Optional(
    t.Boolean({
      description:
        'AllowPrivilegeEscalation controls whether a process can gain more\nprivileges than its parent process. This bool directly controls if\nthe no_new_privs flag will be set on the container process.\nAllowPrivilegeEscalation is true always when the container is:\n1) run as Privileged\n2) has CAP_SYS_ADMIN\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
    }),
  ),
  appArmorProfile: t.Optional(V1AppArmorProfileSchema),
  capabilities: t.Optional(V1CapabilitiesSchema),
  privileged: t.Optional(
    t.Boolean({
      description:
        'Run container in privileged mode.\nProcesses in privileged containers are essentially equivalent to root on the host.\nDefaults to false.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
    }),
  ),
  procMount: t.Optional(V1ProcMountTypeSchema),
  readOnlyRootFilesystem: t.Optional(
    t.Boolean({
      description:
        'Whether this container has a read-only root filesystem.\nDefault is false.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
    }),
  ),
  runAsGroup: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The GID to run the entrypoint of the container process.\nUses runtime default if unset.\nMay also be set in PodSecurityContext.  If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
    }),
  ),
  runAsNonRoot: t.Optional(
    t.Boolean({
      description:
        'Indicates that the container must run as a non-root user.\nIf true, the Kubelet will validate the image at runtime to ensure that it\ndoes not run as UID 0 (root) and fail to start the container if it does.\nIf unset or false, no such validation will be performed.\nMay also be set in PodSecurityContext.  If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence.\n+optional',
    }),
  ),
  runAsUser: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The UID to run the entrypoint of the container process.\nDefaults to user specified in image metadata if unspecified.\nMay also be set in PodSecurityContext.  If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
    }),
  ),
  seLinuxOptions: t.Optional(V1SELinuxOptionsSchema),
  seccompProfile: t.Optional(V1SeccompProfileSchema),
  windowsOptions: t.Optional(V1WindowsSecurityContextOptionsSchema),
})

export const V1TerminationMessagePolicySchema = t.UnionEnum(['File', 'FallbackToLogsOnError'], {
  default: undefined,
})

export const V1VolumeDeviceSchema = t.Object({
  devicePath: t.Optional(
    t.String({
      description:
        'devicePath is the path inside of the container that the device will be mapped to.',
    }),
  ),
  name: t.Optional(
    t.String({ description: 'name must match the name of a persistentVolumeClaim in the pod' }),
  ),
})

export const V1MountPropagationModeSchema = t.UnionEnum(
  ['None', 'HostToContainer', 'Bidirectional'],
  { default: undefined },
)

export const V1RecursiveReadOnlyModeSchema = t.UnionEnum(['Disabled', 'IfPossible', 'Enabled'], {
  default: undefined,
})

export const V1VolumeMountSchema = t.Object({
  mountPath: t.Optional(
    t.String({
      description:
        "Path within the container at which the volume should be mounted.  Must\nnot contain ':'.",
    }),
  ),
  mountPropagation: t.Optional(V1MountPropagationModeSchema),
  name: t.Optional(t.String({ description: 'This must match the Name of a Volume.' })),
  readOnly: t.Optional(
    t.Boolean({
      description:
        'Mounted read-only if true, read-write otherwise (false or unspecified).\nDefaults to false.\n+optional',
    }),
  ),
  recursiveReadOnly: t.Optional(V1RecursiveReadOnlyModeSchema),
  subPath: t.Optional(
    t.String({
      description:
        'Path within the volume from which the container\'s volume should be mounted.\nDefaults to "" (volume\'s root).\n+optional',
    }),
  ),
  subPathExpr: t.Optional(
    t.String({
      description:
        "Expanded path within the volume from which the container's volume should be mounted.\nBehaves similarly to SubPath but environment variable references $(VAR_NAME) are expanded using the container's environment.\nDefaults to \"\" (volume's root).\nSubPathExpr and SubPath are mutually exclusive.\n+optional",
    }),
  ),
})

export const V1ContainerSchema = t.Object({
  args: t.Optional(
    t.Array(t.String(), {
      description:
        'Arguments to the entrypoint.\nThe container image\'s CMD is used if this is not provided.\nVariable references $(VAR_NAME) are expanded using the container\'s environment. If a variable\ncannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced\nto a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will\nproduce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless\nof whether the variable exists or not. Cannot be updated.\nMore info: https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#running-a-command-in-a-shell\n+optional\n+listType=atomic',
    }),
  ),
  command: t.Optional(
    t.Array(t.String(), {
      description:
        'Entrypoint array. Not executed within a shell.\nThe container image\'s ENTRYPOINT is used if this is not provided.\nVariable references $(VAR_NAME) are expanded using the container\'s environment. If a variable\ncannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced\nto a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will\nproduce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless\nof whether the variable exists or not. Cannot be updated.\nMore info: https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#running-a-command-in-a-shell\n+optional\n+listType=atomic',
    }),
  ),
  env: t.Optional(
    t.Array(V1EnvVarSchema, {
      description:
        'List of environment variables to set in the container.\nCannot be updated.\n+optional\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name',
    }),
  ),
  envFrom: t.Optional(
    t.Array(V1EnvFromSourceSchema, {
      description:
        "List of sources to populate environment variables in the container.\nThe keys defined within a source may consist of any printable ASCII characters except '='.\nWhen a key exists in multiple\nsources, the value associated with the last source will take precedence.\nValues defined by an Env with a duplicate key will take precedence.\nCannot be updated.\n+optional\n+listType=atomic",
    }),
  ),
  image: t.Optional(
    t.String({
      description:
        'Container image name.\nMore info: https://kubernetes.io/docs/concepts/containers/images\nThis field is optional to allow higher level config management to default or override\ncontainer images in workload controllers like Deployments and StatefulSets.\n+optional',
    }),
  ),
  imagePullPolicy: t.Optional(V1PullPolicySchema),
  lifecycle: t.Optional(V1LifecycleSchema),
  livenessProbe: t.Optional(V1ProbeSchema),
  name: t.Optional(
    t.String({
      description:
        'Name of the container specified as a DNS_LABEL.\nEach container in a pod must have a unique name (DNS_LABEL).\nCannot be updated.',
    }),
  ),
  ports: t.Optional(
    t.Array(V1ContainerPortSchema, {
      description:
        'List of ports to expose from the container. Not specifying a port here\nDOES NOT prevent that port from being exposed. Any port which is\nlistening on the default "0.0.0.0" address inside a container will be\naccessible from the network.\nModifying this array with strategic merge patch may corrupt the data.\nFor more information See https://github.com/kubernetes/kubernetes/issues/108255.\nCannot be updated.\n+optional\n+patchMergeKey=containerPort\n+patchStrategy=merge\n+listType=map\n+listMapKey=containerPort\n+listMapKey=protocol',
    }),
  ),
  readinessProbe: t.Optional(V1ProbeSchema),
  resizePolicy: t.Optional(
    t.Array(V1ContainerResizePolicySchema, {
      description:
        'Resources resize policy for the container.\nThis field cannot be set on ephemeral containers.\n+featureGate=InPlacePodVerticalScaling\n+optional\n+listType=atomic',
    }),
  ),
  resources: t.Optional(V1ResourceRequirementsSchema),
  restartPolicy: t.Optional(V1ContainerRestartPolicySchema),
  restartPolicyRules: t.Optional(
    t.Array(V1ContainerRestartRuleSchema, {
      description:
        "Represents a list of rules to be checked to determine if the\ncontainer should be restarted on exit. The rules are evaluated in\norder. Once a rule matches a container exit condition, the remaining\nrules are ignored. If no rule matches the container exit condition,\nthe Container-level restart policy determines the whether the container\nis restarted or not. Constraints on the rules:\n- At most 20 rules are allowed.\n- Rules can have the same action.\n- Identical rules are not forbidden in validations.\nWhen rules are specified, container MUST set RestartPolicy explicitly\neven it if matches the Pod's RestartPolicy.\n+featureGate=ContainerRestartRules\n+optional\n+listType=atomic",
    }),
  ),
  securityContext: t.Optional(V1SecurityContextSchema),
  startupProbe: t.Optional(V1ProbeSchema),
  stdin: t.Optional(
    t.Boolean({
      description:
        'Whether this container should allocate a buffer for stdin in the container runtime. If this\nis not set, reads from stdin in the container will always result in EOF.\nDefault is false.\n+optional',
    }),
  ),
  stdinOnce: t.Optional(
    t.Boolean({
      description:
        'Whether the container runtime should close the stdin channel after it has been opened by\na single attach. When stdin is true the stdin stream will remain open across multiple attach\nsessions. If stdinOnce is set to true, stdin is opened on container start, is empty until the\nfirst client attaches to stdin, and then remains open and accepts data until the client disconnects,\nat which time stdin is closed and remains closed until the container is restarted. If this\nflag is false, a container processes that reads from stdin will never receive an EOF.\nDefault is false\n+optional',
    }),
  ),
  terminationMessagePath: t.Optional(
    t.String({
      description:
        "Optional: Path at which the file to which the container's termination message\nwill be written is mounted into the container's filesystem.\nMessage written is intended to be brief final status, such as an assertion failure message.\nWill be truncated by the node if greater than 4096 bytes. The total message length across\nall containers will be limited to 12kb.\nDefaults to /dev/termination-log.\nCannot be updated.\n+optional",
    }),
  ),
  terminationMessagePolicy: t.Optional(V1TerminationMessagePolicySchema),
  tty: t.Optional(
    t.Boolean({
      description:
        "Whether this container should allocate a TTY for itself, also requires 'stdin' to be true.\nDefault is false.\n+optional",
    }),
  ),
  volumeDevices: t.Optional(
    t.Array(V1VolumeDeviceSchema, {
      description:
        'volumeDevices is the list of block devices to be used by the container.\n+patchMergeKey=devicePath\n+patchStrategy=merge\n+listType=map\n+listMapKey=devicePath\n+optional',
    }),
  ),
  volumeMounts: t.Optional(
    t.Array(V1VolumeMountSchema, {
      description:
        "Pod volumes to mount into the container's filesystem.\nCannot be updated.\n+optional\n+patchMergeKey=mountPath\n+patchStrategy=merge\n+listType=map\n+listMapKey=mountPath",
    }),
  ),
  workingDir: t.Optional(
    t.String({
      description:
        "Container's working directory.\nIf not specified, the container runtime's default will be used, which\nmight be configured in the container image.\nCannot be updated.\n+optional",
    }),
  ),
})

export const KubernetesK8sJobSchema = t.Object({
  BackoffLimit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Command: t.Optional(t.String()),
  Completions: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Container: t.Optional(V1ContainerSchema),
  Duration: t.Optional(t.String()),
  FailedReason: t.Optional(t.String()),
  FinishTime: t.Optional(t.String()),
  Id: t.Optional(t.String()),
  IsSystem: t.Optional(t.Boolean()),
  Name: t.Optional(t.String()),
  Namespace: t.Optional(t.String()),
  PodName: t.Optional(t.String()),
  StartTime: t.Optional(t.String()),
  Status: t.Optional(t.String()),
})

export const KubernetesK8sCronJobSchema = t.Object({
  Command: t.Optional(t.String()),
  Id: t.Optional(t.String()),
  IsSystem: t.Optional(t.Boolean()),
  Jobs: t.Optional(t.Array(KubernetesK8sJobSchema)),
  Name: t.Optional(t.String()),
  Namespace: t.Optional(t.String()),
  Schedule: t.Optional(t.String()),
  Suspend: t.Optional(t.Boolean()),
  Timezone: t.Optional(t.String()),
})

export const KubernetesK8sCronJobDeleteRequestsSchema = t.Record(t.String(), t.Array(t.String()))

export const KubernetesK8sDashboardSchema = t.Object({
  applicationsCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  configMapsCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  ingressesCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  namespacesCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  secretsCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  servicesCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  volumesCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const KubernetesK8sDeploymentPatchRequestSchema = t.Object({
  annotations: t.Optional(t.Record(t.String(), t.String())),
  podAnnotations: t.Optional(t.Record(t.String(), t.String())),
})

export const KubernetesK8sDeploymentRollbackRequestSchema = t.Object({
  revision: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const KubernetesK8sDeploymentScaleRequestSchema = t.Object({
  replicas: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const KubernetesK8sPodVolumeSchema = t.Object({
  claimName: t.Optional(t.String()),
  name: t.Optional(t.String()),
})

export const KubernetesK8sPodTemplateSchema = t.Object({
  annotations: t.Optional(t.Record(t.String(), t.String())),
  containers: t.Optional(t.Array(KubernetesK8sContainerSchema)),
  labels: t.Optional(t.Record(t.String(), t.String())),
  volumes: t.Optional(t.Array(KubernetesK8sPodVolumeSchema)),
})

export const KubernetesK8sDeploymentWriteRequestSchema = t.Object({
  annotations: t.Optional(t.Record(t.String(), t.String())),
  labels: t.Optional(t.Record(t.String(), t.String())),
  name: t.Optional(t.String()),
  pod: t.Optional(KubernetesK8sPodTemplateSchema),
  replicas: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  selector: t.Optional(
    t.Record(t.String(), t.String(), {
      description:
        'Selector matches the pods this deployment owns. It is immutable once the\ndeployment exists, so it is only read on create.',
    }),
  ),
})

export const KubernetesK8sEventInvolvedObjectSchema = t.Object({
  kind: t.Optional(t.String()),
  name: t.Optional(t.String()),
  namespace: t.Optional(t.String()),
  uid: t.Optional(t.String()),
})

export const KubernetesK8sEventSchema = t.Object({
  count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  eventTime: t.Optional(t.String()),
  firstTimestamp: t.Optional(t.String()),
  involvedObject: t.Optional(KubernetesK8sEventInvolvedObjectSchema),
  kind: t.Optional(t.String()),
  lastTimestamp: t.Optional(t.String()),
  message: t.Optional(t.String()),
  name: t.Optional(t.String()),
  namespace: t.Optional(t.String()),
  reason: t.Optional(t.String()),
  type: t.Optional(t.String()),
  uid: t.Optional(t.String()),
})

export const KubernetesK8sIngressClassSchema = t.Object({
  Annotations: t.Optional(t.Record(t.String(), t.String())),
  Controller: t.Optional(t.String()),
  IsDefault: t.Optional(t.Boolean()),
  Name: t.Optional(t.String()),
})

export const KubernetesK8sIngressControllerSchema = t.Object({
  Availability: t.Optional(t.Boolean()),
  ClassName: t.Optional(t.String()),
  Name: t.Optional(t.String()),
  New: t.Optional(t.Boolean()),
  Type: t.Optional(t.String()),
  Used: t.Optional(t.Boolean()),
})

export const KubernetesK8sIngressDeleteRequestsSchema = t.Record(t.String(), t.Array(t.String()))

export const KubernetesK8sIngressPathSchema = t.Object({
  HasService: t.Optional(t.Boolean()),
  Host: t.Optional(t.String()),
  IngressName: t.Optional(t.String()),
  Path: t.Optional(t.String()),
  PathType: t.Optional(t.String()),
  Port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  PortName: t.Optional(t.String()),
  ServiceName: t.Optional(t.String()),
})

export const KubernetesK8sIngressTLSSchema = t.Object({
  Hosts: t.Optional(t.Array(t.String())),
  SecretName: t.Optional(t.String()),
})

export const KubernetesK8sIngressInfoSchema = t.Object({
  Annotations: t.Optional(t.Record(t.String(), t.String())),
  ClassName: t.Optional(t.String()),
  CreationDate: t.Optional(t.String()),
  Hosts: t.Optional(t.Array(t.String())),
  Labels: t.Optional(t.Record(t.String(), t.String())),
  Name: t.Optional(t.String()),
  Namespace: t.Optional(t.String()),
  Paths: t.Optional(t.Array(KubernetesK8sIngressPathSchema)),
  TLS: t.Optional(t.Array(KubernetesK8sIngressTLSSchema)),
  Type: t.Optional(t.String()),
  UID: t.Optional(t.String()),
})

export const KubernetesK8sJobDeleteRequestsSchema = t.Record(t.String(), t.Array(t.String()))

export const KubernetesK8sResourceQuotaSchema = t.Object({
  cpu: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean()),
  memory: t.Optional(t.String()),
})

export const KubernetesK8sNamespaceDetailsSchema = t.Object({
  Annotations: t.Optional(t.Record(t.String(), t.String())),
  Name: t.Optional(t.String()),
  Owner: t.Optional(t.String()),
  ResourceQuota: t.Optional(KubernetesK8sResourceQuotaSchema),
})

export const KubernetesK8sPVCResizeRequestSchema = t.Object({
  name: t.Optional(t.String()),
  namespace: t.Optional(t.String()),
  newSize: t.Optional(t.String()),
})

export const V1PersistentVolumeReclaimPolicySchema = t.UnionEnum(['Recycle', 'Delete', 'Retain'], {
  default: undefined,
})

export const KubernetesK8sPVReclaimPolicyRequestSchema = t.Object({
  name: t.Optional(t.String()),
  reclaimPolicy: t.Optional(V1PersistentVolumeReclaimPolicySchema),
})

export const V1SecretReferenceSchema = t.Object({
  name: t.Optional(
    t.String({
      description: 'name is unique within a namespace to reference a secret resource.\n+optional',
    }),
  ),
  namespace: t.Optional(
    t.String({
      description:
        'namespace defines the space within which the secret name must be unique.\n+optional',
    }),
  ),
})

export const V1CSIPersistentVolumeSourceSchema = t.Object({
  controllerExpandSecretRef: t.Optional(V1SecretReferenceSchema),
  controllerPublishSecretRef: t.Optional(V1SecretReferenceSchema),
  driver: t.Optional(
    t.String({
      description: 'driver is the name of the driver to use for this volume.\nRequired.',
    }),
  ),
  fsType: t.Optional(
    t.String({
      description:
        'fsType to mount. Must be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs".\n+optional',
    }),
  ),
  nodeExpandSecretRef: t.Optional(V1SecretReferenceSchema),
  nodePublishSecretRef: t.Optional(V1SecretReferenceSchema),
  nodeStageSecretRef: t.Optional(V1SecretReferenceSchema),
  readOnly: t.Optional(
    t.Boolean({
      description:
        'readOnly value to pass to ControllerPublishVolumeRequest.\nDefaults to false (read/write).\n+optional',
    }),
  ),
  volumeAttributes: t.Optional(
    t.Record(t.String(), t.String(), {
      description: 'volumeAttributes of the volume to publish.\n+optional',
    }),
  ),
  volumeHandle: t.Optional(
    t.String({
      description:
        'volumeHandle is the unique volume name returned by the CSI volume\nplugin’s CreateVolume to refer to the volume on all subsequent calls.\nRequired.',
    }),
  ),
})

export const V1PersistentVolumeAccessModeSchema = t.UnionEnum(
  ['ReadWriteOnce', 'ReadOnlyMany', 'ReadWriteMany', 'ReadWriteOncePod'],
  { default: undefined },
)

export const V1PersistentVolumePhaseSchema = t.UnionEnum(
  ['Pending', 'Available', 'Bound', 'Released', 'Failed'],
  { default: undefined },
)

export const V1PersistentVolumeModeSchema = t.UnionEnum(['Block', 'Filesystem'], {
  default: undefined,
})

export const KubernetesK8sPersistentVolumeSchema = t.Object({
  accessModes: t.Optional(t.Array(t.String())),
  annotations: t.Optional(t.Record(t.String(), t.String())),
  capacity: t.Optional(V1ResourceListSchema),
  claimRef: t.Optional(K8sIoApiCoreV1ObjectReferenceSchema),
  creationDate: t.Optional(t.String()),
  csi: t.Optional(V1CSIPersistentVolumeSourceSchema),
  humanReadableAccessModes: t.Optional(t.Array(V1PersistentVolumeAccessModeSchema)),
  labels: t.Optional(t.Record(t.String(), t.String())),
  name: t.Optional(t.String()),
  persistentVolumeReclaimPolicy: t.Optional(V1PersistentVolumeReclaimPolicySchema),
  status: t.Optional(V1PersistentVolumePhaseSchema),
  storageClassName: t.Optional(t.String()),
  volumeMode: t.Optional(V1PersistentVolumeModeSchema),
})

export const V1PersistentVolumeClaimPhaseSchema = t.UnionEnum(['Pending', 'Bound', 'Lost'], {
  default: undefined,
})

export const KubernetesK8sPersistentVolumeClaimSchema = t.Object({
  accessModes: t.Optional(t.Array(t.String())),
  allowVolumeExpansion: t.Optional(t.Boolean()),
  creationDate: t.Optional(t.String()),
  humanReadableAccessModes: t.Optional(t.Array(V1PersistentVolumeAccessModeSchema)),
  id: t.Optional(t.String()),
  labels: t.Optional(t.Record(t.String(), t.String())),
  name: t.Optional(t.String()),
  namespace: t.Optional(t.String()),
  owningApplications: t.Optional(t.Array(KubernetesK8sApplicationSchema)),
  phase: t.Optional(V1PersistentVolumeClaimPhaseSchema),
  resourcesRequests: t.Optional(V1ResourceListSchema),
  storage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  storageClass: t.Optional(t.String()),
  storageRequest: t.Optional(t.String()),
  volumeMode: t.Optional(V1PersistentVolumeModeSchema),
  volumeName: t.Optional(t.String()),
})

export const KubernetesK8sPersistentVolumeClaimCreateRequestSchema = t.Object({
  accessModes: t.Optional(t.Array(V1PersistentVolumeAccessModeSchema)),
  annotations: t.Optional(t.Record(t.String(), t.String())),
  labels: t.Optional(t.Record(t.String(), t.String())),
  name: t.Optional(t.String()),
  storage: t.Optional(t.String()),
  storageClass: t.Optional(t.String()),
  volumeMode: t.Optional(V1PersistentVolumeModeSchema),
})

export const KubernetesK8sRoleSchema = t.Object({
  creationDate: t.Optional(t.String()),
  isSystem: t.Optional(
    t.Boolean({
      description:
        'isSystem is true if prefixed with "system:" or exists in the kube-system namespace\nor is one of the portainer roles',
    }),
  ),
  name: t.Optional(t.String()),
  namespace: t.Optional(t.String()),
  uid: t.Optional(t.String()),
})

export const KubernetesK8sRoleBindingSchema = t.Object({
  creationDate: t.Optional(t.String()),
  isSystem: t.Optional(t.Boolean()),
  name: t.Optional(t.String()),
  namespace: t.Optional(t.String()),
  roleRef: t.Optional(V1RoleRefSchema),
  subjects: t.Optional(t.Array(K8sIoApiRbacV1SubjectSchema)),
  uid: t.Optional(t.String()),
})

export const KubernetesK8sRoleBindingDeleteRequestsSchema = t.Record(
  t.String(),
  t.Array(t.String()),
)

export const KubernetesK8sRoleDeleteRequestsSchema = t.Record(t.String(), t.Array(t.String()))

export const KubernetesK8sSecretSchema = t.Object({
  Annotations: t.Optional(t.Record(t.String(), t.String())),
  ConfigurationOwner: t.Optional(t.String()),
  ConfigurationOwnerId: t.Optional(t.String()),
  ConfigurationOwners: t.Optional(t.Array(KubernetesK8sConfigurationOwnerResourceSchema)),
  CreationDate: t.Optional(t.String()),
  Data: t.Optional(t.Record(t.String(), t.String())),
  IsUsed: t.Optional(t.Boolean()),
  Labels: t.Optional(t.Record(t.String(), t.String())),
  Name: t.Optional(t.String()),
  Namespace: t.Optional(t.String()),
  SecretType: t.Optional(t.String()),
  UID: t.Optional(t.String()),
})

export const KubernetesK8sSecretWriteRequestSchema = t.Object({
  Annotations: t.Optional(t.Record(t.String(), t.String())),
  Data: t.Optional(t.Record(t.String(), t.String())),
  Labels: t.Optional(t.Record(t.String(), t.String())),
  Name: t.Optional(t.String()),
  SecretType: t.Optional(t.String()),
})

export const KubernetesK8sServiceAccountSchema = t.Object({
  annotations: t.Optional(t.Record(t.String(), t.String())),
  automountServiceAccountToken: t.Optional(t.Boolean()),
  creationDate: t.Optional(t.String()),
  imagePullSecrets: t.Optional(t.Array(K8sIoApiCoreV1LocalObjectReferenceSchema)),
  isSystem: t.Optional(t.Boolean()),
  labels: t.Optional(t.Record(t.String(), t.String())),
  name: t.Optional(t.String()),
  namespace: t.Optional(t.String()),
  uid: t.Optional(t.String()),
})

export const KubernetesK8sServiceAccountDeleteRequestsSchema = t.Record(
  t.String(),
  t.Array(t.String()),
)

export const KubernetesK8sServiceAccountImagePullSecretsUpdatePayloadSchema = t.Object({
  secretNames: t.Optional(t.Array(t.String())),
})

export const KubernetesK8sServiceDeleteRequestsSchema = t.Record(t.String(), t.Array(t.String()))

export const KubernetesK8sServiceIngressSchema = t.Object({
  Hostname: t.Optional(t.String()),
  IP: t.Optional(t.String()),
})

export const KubernetesK8sServicePortSchema = t.Object({
  Name: t.Optional(t.String()),
  NodePort: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Protocol: t.Optional(t.String()),
  TargetPort: t.Optional(t.String()),
})

export const KubernetesK8sServiceInfoSchema = t.Object({
  AllocateLoadBalancerNodePorts: t.Optional(t.Boolean()),
  Annotations: t.Optional(t.Record(t.String(), t.String())),
  Applications: t.Optional(
    t.Array(KubernetesK8sApplicationSchema, { description: 'serviceList screen' }),
  ),
  ClusterIPs: t.Optional(t.Array(t.String())),
  CreationDate: t.Optional(t.String()),
  ExternalIPs: t.Optional(t.Array(t.String())),
  ExternalName: t.Optional(t.String()),
  IngressStatus: t.Optional(t.Array(KubernetesK8sServiceIngressSchema)),
  Labels: t.Optional(t.Record(t.String(), t.String())),
  Name: t.Optional(t.String()),
  Namespace: t.Optional(t.String()),
  Ports: t.Optional(t.Array(KubernetesK8sServicePortSchema)),
  Selector: t.Optional(t.Record(t.String(), t.String())),
  Type: t.Optional(t.String()),
  UID: t.Optional(t.String()),
})

export const KubernetesK8sStorageClassSchema = t.Object({
  allowVolumeExpansion: t.Optional(t.Boolean()),
  annotations: t.Optional(t.Record(t.String(), t.String())),
  creationDate: t.Optional(t.String()),
  isDefault: t.Optional(t.Boolean()),
  labels: t.Optional(t.Record(t.String(), t.String())),
  mountOptions: t.Optional(t.Array(t.String())),
  name: t.Optional(t.String()),
  parameters: t.Optional(t.Record(t.String(), t.String())),
  provisioner: t.Optional(t.String()),
  reclaimPolicy: t.Optional(V1PersistentVolumeReclaimPolicySchema),
})

export const KubernetesK8sVolumeDeleteRequestSchema = t.Object({
  name: t.Optional(t.String()),
  namespace: t.Optional(t.String()),
})

export const KubernetesK8sVolumeInfoSchema = t.Object({
  persistentVolume: t.Optional(KubernetesK8sPersistentVolumeSchema),
  persistentVolumeClaim: t.Optional(KubernetesK8sPersistentVolumeClaimSchema),
  storageClass: t.Optional(KubernetesK8sStorageClassSchema),
})

export const V1FieldsV1Schema = t.Object({})

export const V1ManagedFieldsOperationTypeSchema = t.UnionEnum(['Apply', 'Update'], {
  default: undefined,
})

export const V1ManagedFieldsEntrySchema = t.Object({
  apiVersion: t.Optional(
    t.String({
      description:
        'APIVersion defines the version of this resource that this field set\napplies to. The format is "group/version" just like the top-level\nAPIVersion field. It is necessary to track the version of a field\nset because it cannot be automatically converted.',
    }),
  ),
  fieldsType: t.Optional(
    t.String({
      description:
        'FieldsType is the discriminator for the different fields format and version.\nThere is currently only one possible value: "FieldsV1"',
    }),
  ),
  fieldsV1: t.Optional(V1FieldsV1Schema),
  manager: t.Optional(
    t.String({ description: 'Manager is an identifier of the workflow managing these fields.' }),
  ),
  operation: t.Optional(V1ManagedFieldsOperationTypeSchema),
  subresource: t.Optional(
    t.String({
      description:
        'Subresource is the name of the subresource used to update that object, or\nempty string if the object was updated through the main resource. The\nvalue of this field is used to distinguish between managers, even if they\nshare the same name. For example, a status update will be distinct from a\nregular update using the same manager name.\nNote that the APIVersion field is not related to the Subresource field and\nit always corresponds to the version of the main resource.',
    }),
  ),
  time: t.Optional(
    t.String({
      description:
        'Time is the timestamp of when the ManagedFields entry was added. The\ntimestamp will also be updated if a field is added, the manager\nchanges any of the owned fields value or removes a field. The\ntimestamp does not update when a field is removed from the entry\nbecause another manager took it over.\n+optional',
    }),
  ),
})

export const V1OwnerReferenceSchema = t.Object({
  apiVersion: t.Optional(t.String({ description: 'API version of the referent.' })),
  blockOwnerDeletion: t.Optional(
    t.Boolean({
      description:
        'If true, AND if the owner has the "foregroundDeletion" finalizer, then\nthe owner cannot be deleted from the key-value store until this\nreference is removed.\nSee https://kubernetes.io/docs/concepts/architecture/garbage-collection/#foreground-deletion\nfor how the garbage collector interacts with this field and enforces the foreground deletion.\nDefaults to false.\nTo set this field, a user needs "delete" permission of the owner,\notherwise 422 (Unprocessable Entity) will be returned.\n+optional',
    }),
  ),
  controller: t.Optional(
    t.Boolean({
      description: 'If true, this reference points to the managing controller.\n+optional',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Kind of the referent.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
    }),
  ),
  name: t.Optional(
    t.String({
      description:
        'Name of the referent.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#names',
    }),
  ),
  uid: t.Optional(
    t.String({
      description:
        'UID of the referent.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids',
    }),
  ),
})

export const V1ObjectMetaSchema = t.Object({
  annotations: t.Optional(
    t.Record(t.String(), t.String(), {
      description:
        'Annotations is an unstructured key value map stored with a resource that may be\nset by external tools to store and retrieve arbitrary metadata. They are not\nqueryable and should be preserved when modifying objects.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/annotations\n+optional',
    }),
  ),
  creationTimestamp: t.Optional(
    t.String({
      description:
        'CreationTimestamp is a timestamp representing the server time when this object was\ncreated. It is not guaranteed to be set in happens-before order across separate operations.\nClients may not set this value. It is represented in RFC3339 form and is in UTC.\n\nPopulated by the system.\nRead-only.\nNull for lists.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional',
    }),
  ),
  deletionGracePeriodSeconds: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Number of seconds allowed for this object to gracefully terminate before\nit will be removed from the system. Only set when deletionTimestamp is also set.\nMay only be shortened.\nRead-only.\n+optional',
    }),
  ),
  deletionTimestamp: t.Optional(
    t.String({
      description:
        'DeletionTimestamp is RFC 3339 date and time at which this resource will be deleted. This\nfield is set by the server when a graceful deletion is requested by the user, and is not\ndirectly settable by a client. The resource is expected to be deleted (no longer visible\nfrom resource lists, and not reachable by name) after the time in this field, once the\nfinalizers list is empty. As long as the finalizers list contains items, deletion is blocked.\nOnce the deletionTimestamp is set, this value may not be unset or be set further into the\nfuture, although it may be shortened or the resource may be deleted prior to this time.\nFor example, a user may request that a pod is deleted in 30 seconds. The Kubelet will react\nby sending a graceful termination signal to the containers in the pod. After that 30 seconds,\nthe Kubelet will send a hard termination signal (SIGKILL) to the container and after cleanup,\nremove the pod from the API. In the presence of network partitions, this object may still\nexist after this timestamp, until an administrator or automated process can determine the\nresource is fully terminated.\nIf not set, graceful deletion of the object has not been requested.\n\nPopulated by the system when a graceful deletion is requested.\nRead-only.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional',
    }),
  ),
  finalizers: t.Optional(
    t.Array(t.String(), {
      description:
        'Must be empty before the object is deleted from the registry. Each entry\nis an identifier for the responsible component that will remove the entry\nfrom the list. If the deletionTimestamp of the object is non-nil, entries\nin this list can only be removed.\nFinalizers may be processed and removed in any order.  Order is NOT enforced\nbecause it introduces significant risk of stuck finalizers.\nfinalizers is a shared field, any actor with permission can reorder it.\nIf the finalizer list is processed in order, then this can lead to a situation\nin which the component responsible for the first finalizer in the list is\nwaiting for a signal (field value, external system, or other) produced by a\ncomponent responsible for a finalizer later in the list, resulting in a deadlock.\nWithout enforced ordering finalizers are free to order amongst themselves and\nare not vulnerable to ordering changes in the list.\n+optional\n+patchStrategy=merge\n+listType=set',
    }),
  ),
  generateName: t.Optional(
    t.String({
      description:
        'GenerateName is an optional prefix, used by the server, to generate a unique\nname ONLY IF the Name field has not been provided.\nIf this field is used, the name returned to the client will be different\nthan the name passed. This value will also be combined with a unique suffix.\nThe provided value has the same validation rules as the Name field,\nand may be truncated by the length of the suffix required to make the value\nunique on the server.\n\nIf this field is specified and the generated name exists, the server will return a 409.\n\nApplied only if Name is not specified.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#idempotency\n+optional',
    }),
  ),
  generation: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'A sequence number representing a specific generation of the desired state.\nPopulated by the system. Read-only.\n+optional',
    }),
  ),
  labels: t.Optional(
    t.Record(t.String(), t.String(), {
      description:
        'Map of string keys and values that can be used to organize and categorize\n(scope and select) objects. May match selectors of replication controllers\nand services.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels\n+optional',
    }),
  ),
  managedFields: t.Optional(
    t.Array(V1ManagedFieldsEntrySchema, {
      description:
        "ManagedFields maps workflow-id and version to the set of fields\nthat are managed by that workflow. This is mostly for internal\nhousekeeping, and users typically shouldn't need to set or\nunderstand this field. A workflow can be the user's name, a\ncontroller's name, or the name of a specific apply path like\n\"ci-cd\". The set of fields is always in the version that the\nworkflow used when modifying the object.\n\n+optional\n+listType=atomic",
    }),
  ),
  name: t.Optional(
    t.String({
      description:
        'Name must be unique within a namespace. Is required when creating resources, although\nsome resources may allow a client to request the generation of an appropriate name\nautomatically. Name is primarily intended for creation idempotence and configuration\ndefinition.\nCannot be updated.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#names\n+optional',
    }),
  ),
  namespace: t.Optional(
    t.String({
      description:
        'Namespace defines the space within which each name must be unique. An empty namespace is\nequivalent to the "default" namespace, but "default" is the canonical representation.\nNot all objects are required to be scoped to a namespace - the value of this field for\nthose objects will be empty.\n\nMust be a DNS_LABEL.\nCannot be updated.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces\n+optional',
    }),
  ),
  ownerReferences: t.Optional(
    t.Array(V1OwnerReferenceSchema, {
      description:
        'List of objects depended by this object. If ALL objects in the list have\nbeen deleted, this object will be garbage collected. If this object is managed by a controller,\nthen an entry in this list will point to this controller, with the controller field set to true.\nThere cannot be more than one managing controller.\n+optional\n+patchMergeKey=uid\n+patchStrategy=merge\n+listType=map\n+listMapKey=uid',
    }),
  ),
  resourceVersion: t.Optional(
    t.String({
      description:
        'An opaque value that represents the internal version of this object that can\nbe used by clients to determine when objects have changed. May be used for optimistic\nconcurrency, change detection, and the watch operation on a resource or set of resources.\nClients must treat these values as opaque and passed unmodified back to the server.\nThey may only be valid for a particular resource or set of resources.\n\nPopulated by the system.\nRead-only.\nValue must be treated as opaque by clients and .\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency\n+optional',
    }),
  ),
  selfLink: t.Optional(
    t.String({
      description:
        'Deprecated: selfLink is a legacy read-only field that is no longer populated by the system.\n+optional',
    }),
  ),
  uid: t.Optional(
    t.String({
      description:
        'UID is the unique in time and space value for this object. It is typically generated by\nthe server on successful creation of a resource and is not allowed to change on PUT\noperations.\n\nPopulated by the system.\nRead-only.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids\n+optional',
    }),
  ),
})

export const V1FinalizerNameSchema = t.Literal('kubernetes')

export const V1NamespaceSpecSchema = t.Object({
  finalizers: t.Optional(
    t.Array(V1FinalizerNameSchema, {
      description:
        'Finalizers is an opaque list of values that must be empty to permanently remove object from storage.\nMore info: https://kubernetes.io/docs/tasks/administer-cluster/namespaces/\n+optional\n+listType=atomic',
    }),
  ),
})

export const V1NamespaceConditionTypeSchema = t.UnionEnum(
  [
    'NamespaceDeletionDiscoveryFailure',
    'NamespaceDeletionContentFailure',
    'NamespaceDeletionGroupVersionParsingFailure',
    'NamespaceContentRemaining',
    'NamespaceFinalizersRemaining',
  ],
  { default: undefined },
)

export const V1NamespaceConditionSchema = t.Object({
  lastTransitionTime: t.Optional(
    t.String({
      description: 'Last time the condition transitioned from one status to another.\n+optional',
    }),
  ),
  message: t.Optional(
    t.String({
      description: 'Human-readable message indicating details about last transition.\n+optional',
    }),
  ),
  reason: t.Optional(
    t.String({
      description:
        "Unique, one-word, CamelCase reason for the condition's last transition.\n+optional",
    }),
  ),
  status: t.Optional(K8sIoApiCoreV1ConditionStatusSchema),
  type: t.Optional(V1NamespaceConditionTypeSchema),
})

export const V1NamespacePhaseSchema = t.UnionEnum(['Active', 'Terminating'], { default: undefined })

export const V1NamespaceStatusSchema = t.Object({
  conditions: t.Optional(
    t.Array(V1NamespaceConditionSchema, {
      description:
        "Represents the latest available observations of a namespace's current state.\n+optional\n+patchMergeKey=type\n+patchStrategy=merge\n+listType=map\n+listMapKey=type",
    }),
  ),
  phase: t.Optional(V1NamespacePhaseSchema),
})

export const KubernetesKubernetesCreateNamespaceResponseSchema = t.Object({
  apiVersion: t.Optional(
    t.String({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    }),
  ),
  metadata: t.Optional(V1ObjectMetaSchema),
  spec: t.Optional(V1NamespaceSpecSchema),
  status: t.Optional(V1NamespaceStatusSchema),
})

export const V1LabelSelectorOperatorSchema = t.UnionEnum(
  ['In', 'NotIn', 'Exists', 'DoesNotExist'],
  { default: undefined },
)

export const V1LabelSelectorRequirementSchema = t.Object({
  key: t.Optional(t.String({ description: 'key is the label key that the selector applies to.' })),
  operator: t.Optional(V1LabelSelectorOperatorSchema),
  values: t.Optional(
    t.Array(t.String(), {
      description:
        'values is an array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. This array is replaced during a strategic\nmerge patch.\n+optional\n+listType=atomic',
    }),
  ),
})

export const V1LabelSelectorSchema = t.Object({
  matchExpressions: t.Optional(
    t.Array(V1LabelSelectorRequirementSchema, {
      description:
        'matchExpressions is a list of label selector requirements. The requirements are ANDed.\n+optional\n+listType=atomic',
    }),
  ),
  matchLabels: t.Optional(
    t.Record(t.String(), t.String(), {
      description:
        'matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels\nmap is equivalent to an element of matchExpressions, whose key field is "key", the\noperator is "In", and the values array contains only "value". The requirements are ANDed.\n+optional',
    }),
  ),
})

export const V1RollingUpdateDeploymentSchema = t.Object({
  maxSurge: t.Optional(IntstrIntOrStringSchema),
  maxUnavailable: t.Optional(IntstrIntOrStringSchema),
})

export const V1DeploymentStrategyTypeSchema = t.UnionEnum(['Recreate', 'RollingUpdate'], {
  default: undefined,
})

export const V1DeploymentStrategySchema = t.Object({
  rollingUpdate: t.Optional(V1RollingUpdateDeploymentSchema),
  type: t.Optional(V1DeploymentStrategyTypeSchema),
})

export const V1NodeSelectorOperatorSchema = t.UnionEnum(
  ['In', 'NotIn', 'Exists', 'DoesNotExist', 'Gt', 'Lt'],
  { default: undefined },
)

export const V1NodeSelectorRequirementSchema = t.Object({
  key: t.Optional(t.String({ description: 'The label key that the selector applies to.' })),
  operator: t.Optional(V1NodeSelectorOperatorSchema),
  values: t.Optional(
    t.Array(t.String(), {
      description:
        'An array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. If the operator is Gt or Lt, the values\narray must have a single element, which will be interpreted as an integer.\nThis array is replaced during a strategic merge patch.\n+optional\n+listType=atomic',
    }),
  ),
})

export const V1NodeSelectorTermSchema = t.Object({
  matchExpressions: t.Optional(
    t.Array(V1NodeSelectorRequirementSchema, {
      description:
        "A list of node selector requirements by node's labels.\n+optional\n+listType=atomic",
    }),
  ),
  matchFields: t.Optional(
    t.Array(V1NodeSelectorRequirementSchema, {
      description:
        "A list of node selector requirements by node's fields.\n+optional\n+listType=atomic",
    }),
  ),
})

export const V1PreferredSchedulingTermSchema = t.Object({
  preference: t.Optional(V1NodeSelectorTermSchema),
  weight: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Weight associated with matching the corresponding nodeSelectorTerm, in the range 1-100.',
    }),
  ),
})

export const V1NodeSelectorSchema = t.Object({
  nodeSelectorTerms: t.Optional(
    t.Array(V1NodeSelectorTermSchema, {
      description: 'Required. A list of node selector terms. The terms are ORed.\n+listType=atomic',
    }),
  ),
})

export const V1NodeAffinitySchema = t.Object({
  preferredDuringSchedulingIgnoredDuringExecution: t.Optional(
    t.Array(V1PreferredSchedulingTermSchema, {
      description:
        'The scheduler will prefer to schedule pods to nodes that satisfy\nthe affinity expressions specified by this field, but it may choose\na node that violates one or more of the expressions. The node that is\nmost preferred is the one with the greatest sum of weights, i.e.\nfor each node that meets all of the scheduling requirements (resource\nrequest, requiredDuringScheduling affinity expressions, etc.),\ncompute a sum by iterating through the elements of this field and adding\n"weight" to the sum if the node matches the corresponding matchExpressions; the\nnode(s) with the highest sum are the most preferred.\n+optional\n+listType=atomic',
    }),
  ),
  requiredDuringSchedulingIgnoredDuringExecution: t.Optional(V1NodeSelectorSchema),
})

export const V1PodAffinityTermSchema = t.Object({
  labelSelector: t.Optional(V1LabelSelectorSchema),
  matchLabelKeys: t.Optional(
    t.Array(t.String(), {
      description:
        "MatchLabelKeys is a set of pod label keys to select which pods will\nbe taken into consideration. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are merged with `labelSelector` as `key in (value)`\nto select the group of existing pods which pods will be taken into consideration\nfor the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming\npod labels will be ignored. The default value is empty.\nThe same key is forbidden to exist in both matchLabelKeys and labelSelector.\nAlso, matchLabelKeys cannot be set when labelSelector isn't set.\n\n+listType=atomic\n+optional",
    }),
  ),
  mismatchLabelKeys: t.Optional(
    t.Array(t.String(), {
      description:
        "MismatchLabelKeys is a set of pod label keys to select which pods will\nbe taken into consideration. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are merged with `labelSelector` as `key notin (value)`\nto select the group of existing pods which pods will be taken into consideration\nfor the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming\npod labels will be ignored. The default value is empty.\nThe same key is forbidden to exist in both mismatchLabelKeys and labelSelector.\nAlso, mismatchLabelKeys cannot be set when labelSelector isn't set.\n\n+listType=atomic\n+optional",
    }),
  ),
  namespaceSelector: t.Optional(V1LabelSelectorSchema),
  namespaces: t.Optional(
    t.Array(t.String(), {
      description:
        'namespaces specifies a static list of namespace names that the term applies to.\nThe term is applied to the union of the namespaces listed in this field\nand the ones selected by namespaceSelector.\nnull or empty namespaces list and null namespaceSelector means "this pod\'s namespace".\n+optional\n+listType=atomic',
    }),
  ),
  topologyKey: t.Optional(
    t.String({
      description:
        'This pod should be co-located (affinity) or not co-located (anti-affinity) with the pods matching\nthe labelSelector in the specified namespaces, where co-located is defined as running on a node\nwhose value of the label with key topologyKey matches that of any node on which any of the\nselected pods is running.\nEmpty topologyKey is not allowed.',
    }),
  ),
})

export const V1WeightedPodAffinityTermSchema = t.Object({
  podAffinityTerm: t.Optional(V1PodAffinityTermSchema),
  weight: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'weight associated with matching the corresponding podAffinityTerm,\nin the range 1-100.',
    }),
  ),
})

export const V1PodAffinitySchema = t.Object({
  preferredDuringSchedulingIgnoredDuringExecution: t.Optional(
    t.Array(V1WeightedPodAffinityTermSchema, {
      description:
        'The scheduler will prefer to schedule pods to nodes that satisfy\nthe affinity expressions specified by this field, but it may choose\na node that violates one or more of the expressions. The node that is\nmost preferred is the one with the greatest sum of weights, i.e.\nfor each node that meets all of the scheduling requirements (resource\nrequest, requiredDuringScheduling affinity expressions, etc.),\ncompute a sum by iterating through the elements of this field and adding\n"weight" to the sum if the node has pods which matches the corresponding podAffinityTerm; the\nnode(s) with the highest sum are the most preferred.\n+optional\n+listType=atomic',
    }),
  ),
  requiredDuringSchedulingIgnoredDuringExecution: t.Optional(
    t.Array(V1PodAffinityTermSchema, {
      description:
        'If the affinity requirements specified by this field are not met at\nscheduling time, the pod will not be scheduled onto the node.\nIf the affinity requirements specified by this field cease to be met\nat some point during pod execution (e.g. due to a pod label update), the\nsystem may or may not try to eventually evict the pod from its node.\nWhen there are multiple elements, the lists of nodes corresponding to each\npodAffinityTerm are intersected, i.e. all terms must be satisfied.\n+optional\n+listType=atomic',
    }),
  ),
})

export const V1PodAntiAffinitySchema = t.Object({
  preferredDuringSchedulingIgnoredDuringExecution: t.Optional(
    t.Array(V1WeightedPodAffinityTermSchema, {
      description:
        'The scheduler will prefer to schedule pods to nodes that satisfy\nthe anti-affinity expressions specified by this field, but it may choose\na node that violates one or more of the expressions. The node that is\nmost preferred is the one with the greatest sum of weights, i.e.\nfor each node that meets all of the scheduling requirements (resource\nrequest, requiredDuringScheduling anti-affinity expressions, etc.),\ncompute a sum by iterating through the elements of this field and subtracting\n"weight" from the sum if the node has pods which matches the corresponding podAffinityTerm; the\nnode(s) with the highest sum are the most preferred.\n+optional\n+listType=atomic',
    }),
  ),
  requiredDuringSchedulingIgnoredDuringExecution: t.Optional(
    t.Array(V1PodAffinityTermSchema, {
      description:
        'If the anti-affinity requirements specified by this field are not met at\nscheduling time, the pod will not be scheduled onto the node.\nIf the anti-affinity requirements specified by this field cease to be met\nat some point during pod execution (e.g. due to a pod label update), the\nsystem may or may not try to eventually evict the pod from its node.\nWhen there are multiple elements, the lists of nodes corresponding to each\npodAffinityTerm are intersected, i.e. all terms must be satisfied.\n+optional\n+listType=atomic',
    }),
  ),
})

export const V1AffinitySchema = t.Object({
  nodeAffinity: t.Optional(V1NodeAffinitySchema),
  podAffinity: t.Optional(V1PodAffinitySchema),
  podAntiAffinity: t.Optional(V1PodAntiAffinitySchema),
})

export const V1PodDNSConfigOptionSchema = t.Object({
  name: t.Optional(
    t.String({ description: "Name is this DNS resolver option's name.\nRequired." }),
  ),
  value: t.Optional(
    t.String({ description: "Value is this DNS resolver option's value.\n+optional" }),
  ),
})

export const V1PodDNSConfigSchema = t.Object({
  nameservers: t.Optional(
    t.Array(t.String(), {
      description:
        'A list of DNS name server IP addresses.\nThis will be appended to the base nameservers generated from DNSPolicy.\nDuplicated nameservers will be removed.\n+optional\n+listType=atomic',
    }),
  ),
  options: t.Optional(
    t.Array(V1PodDNSConfigOptionSchema, {
      description:
        'A list of DNS resolver options.\nThis will be merged with the base options generated from DNSPolicy.\nDuplicated entries will be removed. Resolution options given in Options\nwill override those that appear in the base DNSPolicy.\n+optional\n+listType=atomic',
    }),
  ),
  searches: t.Optional(
    t.Array(t.String(), {
      description:
        'A list of DNS search domains for host-name lookup.\nThis will be appended to the base search paths generated from DNSPolicy.\nDuplicated search paths will be removed.\n+optional\n+listType=atomic',
    }),
  ),
})

export const V1DNSPolicySchema = t.UnionEnum(
  ['ClusterFirstWithHostNet', 'ClusterFirst', 'Default', 'None'],
  { default: undefined },
)

export const V1EphemeralContainerSchema = t.Object({
  args: t.Optional(
    t.Array(t.String(), {
      description:
        'Arguments to the entrypoint.\nThe image\'s CMD is used if this is not provided.\nVariable references $(VAR_NAME) are expanded using the container\'s environment. If a variable\ncannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced\nto a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will\nproduce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless\nof whether the variable exists or not. Cannot be updated.\nMore info: https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#running-a-command-in-a-shell\n+optional\n+listType=atomic',
    }),
  ),
  command: t.Optional(
    t.Array(t.String(), {
      description:
        'Entrypoint array. Not executed within a shell.\nThe image\'s ENTRYPOINT is used if this is not provided.\nVariable references $(VAR_NAME) are expanded using the container\'s environment. If a variable\ncannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced\nto a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will\nproduce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless\nof whether the variable exists or not. Cannot be updated.\nMore info: https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#running-a-command-in-a-shell\n+optional\n+listType=atomic',
    }),
  ),
  env: t.Optional(
    t.Array(V1EnvVarSchema, {
      description:
        'List of environment variables to set in the container.\nCannot be updated.\n+optional\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name',
    }),
  ),
  envFrom: t.Optional(
    t.Array(V1EnvFromSourceSchema, {
      description:
        "List of sources to populate environment variables in the container.\nThe keys defined within a source may consist of any printable ASCII characters except '='.\nWhen a key exists in multiple\nsources, the value associated with the last source will take precedence.\nValues defined by an Env with a duplicate key will take precedence.\nCannot be updated.\n+optional\n+listType=atomic",
    }),
  ),
  image: t.Optional(
    t.String({
      description:
        'Container image name.\nMore info: https://kubernetes.io/docs/concepts/containers/images',
    }),
  ),
  imagePullPolicy: t.Optional(V1PullPolicySchema),
  lifecycle: t.Optional(V1LifecycleSchema),
  livenessProbe: t.Optional(V1ProbeSchema),
  name: t.Optional(
    t.String({
      description:
        'Name of the ephemeral container specified as a DNS_LABEL.\nThis name must be unique among all containers, init containers and ephemeral containers.',
    }),
  ),
  ports: t.Optional(
    t.Array(V1ContainerPortSchema, {
      description:
        'Ports are not allowed for ephemeral containers.\n+optional\n+patchMergeKey=containerPort\n+patchStrategy=merge\n+listType=map\n+listMapKey=containerPort\n+listMapKey=protocol',
    }),
  ),
  readinessProbe: t.Optional(V1ProbeSchema),
  resizePolicy: t.Optional(
    t.Array(V1ContainerResizePolicySchema, {
      description:
        'Resources resize policy for the container.\n+featureGate=InPlacePodVerticalScaling\n+optional\n+listType=atomic',
    }),
  ),
  resources: t.Optional(V1ResourceRequirementsSchema),
  restartPolicy: t.Optional(V1ContainerRestartPolicySchema),
  restartPolicyRules: t.Optional(
    t.Array(V1ContainerRestartRuleSchema, {
      description:
        'Represents a list of rules to be checked to determine if the\ncontainer should be restarted on exit. You cannot set this field on\nephemeral containers.\n+featureGate=ContainerRestartRules\n+optional\n+listType=atomic',
    }),
  ),
  securityContext: t.Optional(V1SecurityContextSchema),
  startupProbe: t.Optional(V1ProbeSchema),
  stdin: t.Optional(
    t.Boolean({
      description:
        'Whether this container should allocate a buffer for stdin in the container runtime. If this\nis not set, reads from stdin in the container will always result in EOF.\nDefault is false.\n+optional',
    }),
  ),
  stdinOnce: t.Optional(
    t.Boolean({
      description:
        'Whether the container runtime should close the stdin channel after it has been opened by\na single attach. When stdin is true the stdin stream will remain open across multiple attach\nsessions. If stdinOnce is set to true, stdin is opened on container start, is empty until the\nfirst client attaches to stdin, and then remains open and accepts data until the client disconnects,\nat which time stdin is closed and remains closed until the container is restarted. If this\nflag is false, a container processes that reads from stdin will never receive an EOF.\nDefault is false\n+optional',
    }),
  ),
  targetContainerName: t.Optional(
    t.String({
      description:
        'If set, the name of the container from PodSpec that this ephemeral container targets.\nThe ephemeral container will be run in the namespaces (IPC, PID, etc) of this container.\nIf not set then the ephemeral container uses the namespaces configured in the Pod spec.\n\nThe container runtime must implement support for this feature. If the runtime does not\nsupport namespace targeting then the result of setting this field is undefined.\n+optional',
    }),
  ),
  terminationMessagePath: t.Optional(
    t.String({
      description:
        "Optional: Path at which the file to which the container's termination message\nwill be written is mounted into the container's filesystem.\nMessage written is intended to be brief final status, such as an assertion failure message.\nWill be truncated by the node if greater than 4096 bytes. The total message length across\nall containers will be limited to 12kb.\nDefaults to /dev/termination-log.\nCannot be updated.\n+optional",
    }),
  ),
  terminationMessagePolicy: t.Optional(V1TerminationMessagePolicySchema),
  tty: t.Optional(
    t.Boolean({
      description:
        "Whether this container should allocate a TTY for itself, also requires 'stdin' to be true.\nDefault is false.\n+optional",
    }),
  ),
  volumeDevices: t.Optional(
    t.Array(V1VolumeDeviceSchema, {
      description:
        'volumeDevices is the list of block devices to be used by the container.\n+patchMergeKey=devicePath\n+patchStrategy=merge\n+listType=map\n+listMapKey=devicePath\n+optional',
    }),
  ),
  volumeMounts: t.Optional(
    t.Array(V1VolumeMountSchema, {
      description:
        "Pod volumes to mount into the container's filesystem. Subpath mounts are not allowed for ephemeral containers.\nCannot be updated.\n+optional\n+patchMergeKey=mountPath\n+patchStrategy=merge\n+listType=map\n+listMapKey=mountPath",
    }),
  ),
  workingDir: t.Optional(
    t.String({
      description:
        "Container's working directory.\nIf not specified, the container runtime's default will be used, which\nmight be configured in the container image.\nCannot be updated.\n+optional",
    }),
  ),
})

export const V1HostAliasSchema = t.Object({
  hostnames: t.Optional(
    t.Array(t.String(), { description: 'Hostnames for the above IP address.\n+listType=atomic' }),
  ),
  ip: t.Optional(t.String({ description: 'IP address of the host file entry.\n+required' })),
})

export const V1OSNameSchema = t.UnionEnum(['linux', 'windows'], { default: undefined })

export const V1PodOSSchema = t.Object({ name: t.Optional(V1OSNameSchema) })

export const V1PreemptionPolicySchema = t.UnionEnum(['PreemptLowerPriority', 'Never'], {
  default: undefined,
})

export const V1PodConditionTypeSchema = t.UnionEnum(
  [
    'ContainersReady',
    'Initialized',
    'Ready',
    'PodScheduled',
    'DisruptionTarget',
    'PodReadyToStartContainers',
    'PodResizePending',
    'PodResizeInProgress',
    'AllContainersRestarting',
  ],
  { default: undefined },
)

export const V1PodReadinessGateSchema = t.Object({
  conditionType: t.Optional(V1PodConditionTypeSchema),
})

export const V1PodResourceClaimSchema = t.Object({
  name: t.Optional(
    t.String({
      description:
        'Name uniquely identifies this resource claim inside the pod.\nThis must be a DNS_LABEL.',
    }),
  ),
  resourceClaimName: t.Optional(
    t.String({
      description:
        'ResourceClaimName is the name of a ResourceClaim object in the same\nnamespace as this pod.\n\nExactly one of ResourceClaimName and ResourceClaimTemplateName must\nbe set.',
    }),
  ),
  resourceClaimTemplateName: t.Optional(
    t.String({
      description:
        'ResourceClaimTemplateName is the name of a ResourceClaimTemplate\nobject in the same namespace as this pod.\n\nThe template will be used to create a new ResourceClaim, which will\nbe bound to this pod. When this pod is deleted, the ResourceClaim\nwill also be deleted. The pod name and resource name, along with a\ngenerated component, will be used to form a unique name for the\nResourceClaim, which will be recorded in pod.status.resourceClaimStatuses.\n\nThis field is immutable and no changes will be made to the\ncorresponding ResourceClaim by the control plane after creating the\nResourceClaim.\n\nExactly one of ResourceClaimName and ResourceClaimTemplateName must\nbe set.',
    }),
  ),
})

export const V1RestartPolicySchema = t.UnionEnum(['Always', 'OnFailure', 'Never'], {
  default: undefined,
})

export const V1PodSchedulingGateSchema = t.Object({
  name: t.Optional(
    t.String({
      description:
        'Name of the scheduling gate.\nEach scheduling gate must have a unique name field.',
    }),
  ),
})

export const V1PodFSGroupChangePolicySchema = t.UnionEnum(['OnRootMismatch', 'Always'], {
  default: undefined,
})

export const V1PodSELinuxChangePolicySchema = t.UnionEnum(['Recursive', 'MountOption'], {
  default: undefined,
})

export const V1SupplementalGroupsPolicySchema = t.UnionEnum(['Merge', 'Strict'], {
  default: undefined,
})

export const V1SysctlSchema = t.Object({
  name: t.Optional(t.String({ description: 'Name of a property to set' })),
  value: t.Optional(t.String({ description: 'Value of a property to set' })),
})

export const V1PodSecurityContextSchema = t.Object({
  appArmorProfile: t.Optional(V1AppArmorProfileSchema),
  fsGroup: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        "A special supplemental group that applies to all containers in a pod.\nSome volume types allow the Kubelet to change the ownership of that volume\nto be owned by the pod:\n\n1. The owning GID will be the FSGroup\n2. The setgid bit is set (new files created in the volume will be owned by FSGroup)\n3. The permission bits are OR'd with rw-rw----\n\nIf unset, the Kubelet will not modify the ownership and permissions of any volume.\nNote that this field cannot be set when spec.os.name is windows.\n+optional",
    }),
  ),
  fsGroupChangePolicy: t.Optional(V1PodFSGroupChangePolicySchema),
  runAsGroup: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The GID to run the entrypoint of the container process.\nUses runtime default if unset.\nMay also be set in SecurityContext.  If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence\nfor that container.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
    }),
  ),
  runAsNonRoot: t.Optional(
    t.Boolean({
      description:
        'Indicates that the container must run as a non-root user.\nIf true, the Kubelet will validate the image at runtime to ensure that it\ndoes not run as UID 0 (root) and fail to start the container if it does.\nIf unset or false, no such validation will be performed.\nMay also be set in SecurityContext.  If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence.\n+optional',
    }),
  ),
  runAsUser: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The UID to run the entrypoint of the container process.\nDefaults to user specified in image metadata if unspecified.\nMay also be set in SecurityContext.  If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence\nfor that container.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
    }),
  ),
  seLinuxChangePolicy: t.Optional(V1PodSELinuxChangePolicySchema),
  seLinuxOptions: t.Optional(V1SELinuxOptionsSchema),
  seccompProfile: t.Optional(V1SeccompProfileSchema),
  supplementalGroups: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description:
        "A list of groups applied to the first process run in each container, in\naddition to the container's primary GID and fsGroup (if specified).  If\nthe SupplementalGroupsPolicy feature is enabled, the\nsupplementalGroupsPolicy field determines whether these are in addition\nto or instead of any group memberships defined in the container image.\nIf unspecified, no additional groups are added, though group memberships\ndefined in the container image may still be used, depending on the\nsupplementalGroupsPolicy field.\nNote that this field cannot be set when spec.os.name is windows.\n+optional\n+listType=atomic",
    }),
  ),
  supplementalGroupsPolicy: t.Optional(V1SupplementalGroupsPolicySchema),
  sysctls: t.Optional(
    t.Array(V1SysctlSchema, {
      description:
        'Sysctls hold a list of namespaced sysctls used for the pod. Pods with unsupported\nsysctls (by the container runtime) might fail to launch.\nNote that this field cannot be set when spec.os.name is windows.\n+optional\n+listType=atomic',
    }),
  ),
  windowsOptions: t.Optional(V1WindowsSecurityContextOptionsSchema),
})

export const V1TaintEffectSchema = t.UnionEnum(['NoSchedule', 'PreferNoSchedule', 'NoExecute'], {
  default: undefined,
})

export const V1TolerationOperatorSchema = t.UnionEnum(['Exists', 'Equal', 'Lt', 'Gt'], {
  default: undefined,
})

export const V1TolerationSchema = t.Object({
  effect: t.Optional(V1TaintEffectSchema),
  key: t.Optional(
    t.String({
      description:
        'Key is the taint key that the toleration applies to. Empty means match all taint keys.\nIf the key is empty, operator must be Exists; this combination means to match all values and all keys.\n+optional',
    }),
  ),
  operator: t.Optional(V1TolerationOperatorSchema),
  tolerationSeconds: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'TolerationSeconds represents the period of time the toleration (which must be\nof effect NoExecute, otherwise this field is ignored) tolerates the taint. By default,\nit is not set, which means tolerate the taint forever (do not evict). Zero and\nnegative values will be treated as 0 (evict immediately) by the system.\n+optional',
    }),
  ),
  value: t.Optional(
    t.String({
      description:
        'Value is the taint value the toleration matches to.\nIf the operator is Exists, the value should be empty, otherwise just a regular string.\n+optional',
    }),
  ),
})

export const V1NodeInclusionPolicySchema = t.UnionEnum(['Ignore', 'Honor'], { default: undefined })

export const V1UnsatisfiableConstraintActionSchema = t.UnionEnum(
  ['DoNotSchedule', 'ScheduleAnyway'],
  { default: undefined },
)

export const V1TopologySpreadConstraintSchema = t.Object({
  labelSelector: t.Optional(V1LabelSelectorSchema),
  matchLabelKeys: t.Optional(
    t.Array(t.String(), {
      description:
        "MatchLabelKeys is a set of pod label keys to select the pods over which\nspreading will be calculated. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are ANDed with labelSelector\nto select the group of existing pods over which spreading will be calculated\nfor the incoming pod. The same key is forbidden to exist in both MatchLabelKeys and LabelSelector.\nMatchLabelKeys cannot be set when LabelSelector isn't set.\nKeys that don't exist in the incoming pod labels will\nbe ignored. A null or empty list means only match against labelSelector.\n\nThis is a beta field and requires the MatchLabelKeysInPodTopologySpread feature gate to be enabled (enabled by default).\n+listType=atomic\n+optional",
    }),
  ),
  maxSkew: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        "MaxSkew describes the degree to which pods may be unevenly distributed.\nWhen `whenUnsatisfiable=DoNotSchedule`, it is the maximum permitted difference\nbetween the number of matching pods in the target topology and the global minimum.\nThe global minimum is the minimum number of matching pods in an eligible domain\nor zero if the number of eligible domains is less than MinDomains.\nFor example, in a 3-zone cluster, MaxSkew is set to 1, and pods with the same\nlabelSelector spread as 2/2/1:\nIn this case, the global minimum is 1.\n+-------+-------+-------+\n| zone1 | zone2 | zone3 |\n+-------+-------+-------+\n|  P P  |  P P  |   P   |\n+-------+-------+-------+\n- if MaxSkew is 1, incoming pod can only be scheduled to zone3 to become 2/2/2;\nscheduling it onto zone1(zone2) would make the ActualSkew(3-1) on zone1(zone2)\nviolate MaxSkew(1).\n- if MaxSkew is 2, incoming pod can be scheduled onto any zone.\nWhen `whenUnsatisfiable=ScheduleAnyway`, it is used to give higher precedence\nto topologies that satisfy it.\nIt's a required field. Default value is 1 and 0 is not allowed.",
    }),
  ),
  minDomains: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'MinDomains indicates a minimum number of eligible domains.\nWhen the number of eligible domains with matching topology keys is less than minDomains,\nPod Topology Spread treats "global minimum" as 0, and then the calculation of Skew is performed.\nAnd when the number of eligible domains with matching topology keys equals or greater than minDomains,\nthis value has no effect on scheduling.\nAs a result, when the number of eligible domains is less than minDomains,\nscheduler won\'t schedule more than maxSkew Pods to those domains.\nIf value is nil, the constraint behaves as if MinDomains is equal to 1.\nValid values are integers greater than 0.\nWhen value is not nil, WhenUnsatisfiable must be DoNotSchedule.\n\nFor example, in a 3-zone cluster, MaxSkew is set to 2, MinDomains is set to 5 and pods with the same\nlabelSelector spread as 2/2/2:\n+-------+-------+-------+\n| zone1 | zone2 | zone3 |\n+-------+-------+-------+\n|  P P  |  P P  |  P P  |\n+-------+-------+-------+\nThe number of domains is less than 5(MinDomains), so "global minimum" is treated as 0.\nIn this situation, new pod with the same labelSelector cannot be scheduled,\nbecause computed skew will be 3(3 - 0) if new Pod is scheduled to any of the three zones,\nit will violate MaxSkew.\n+optional',
    }),
  ),
  nodeAffinityPolicy: t.Optional(V1NodeInclusionPolicySchema),
  nodeTaintsPolicy: t.Optional(V1NodeInclusionPolicySchema),
  topologyKey: t.Optional(
    t.String({
      description:
        'TopologyKey is the key of node labels. Nodes that have a label with this key\nand identical values are considered to be in the same topology.\nWe consider each <key, value> as a "bucket", and try to put balanced number\nof pods into each bucket.\nWe define a domain as a particular instance of a topology.\nAlso, we define an eligible domain as a domain whose nodes meet the requirements of\nnodeAffinityPolicy and nodeTaintsPolicy.\ne.g. If TopologyKey is "kubernetes.io/hostname", each Node is a domain of that topology.\nAnd, if TopologyKey is "topology.kubernetes.io/zone", each zone is a domain of that topology.\nIt\'s a required field.',
    }),
  ),
  whenUnsatisfiable: t.Optional(V1UnsatisfiableConstraintActionSchema),
})

export const V1AWSElasticBlockStoreVolumeSourceSchema = t.Object({
  fsType: t.Optional(
    t.String({
      description:
        'fsType is the filesystem type of the volume that you want to mount.\nTip: Ensure that the filesystem type is supported by the host operating system.\nExamples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore\nTODO: how do we prevent errors in the filesystem from compromising the machine\n+optional',
    }),
  ),
  partition: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'partition is the partition in the volume that you want to mount.\nIf omitted, the default is to mount by volume name.\nExamples: For volume /dev/sda1, you specify the partition as "1".\nSimilarly, the volume partition for /dev/sda is "0" (or you can leave the property empty).\n+optional',
    }),
  ),
  readOnly: t.Optional(
    t.Boolean({
      description:
        'readOnly value true will force the readOnly setting in VolumeMounts.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore\n+optional',
    }),
  ),
  volumeID: t.Optional(
    t.String({
      description:
        'volumeID is unique ID of the persistent disk resource in AWS (Amazon EBS volume).\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore',
    }),
  ),
})

export const V1AzureDataDiskCachingModeSchema = t.UnionEnum(['None', 'ReadOnly', 'ReadWrite'], {
  default: undefined,
})

export const V1AzureDataDiskKindSchema = t.UnionEnum(['Shared', 'Dedicated', 'Managed'], {
  default: undefined,
})

export const V1AzureDiskVolumeSourceSchema = t.Object({
  cachingMode: t.Optional(V1AzureDataDiskCachingModeSchema),
  diskName: t.Optional(
    t.String({ description: 'diskName is the Name of the data disk in the blob storage' }),
  ),
  diskURI: t.Optional(
    t.String({ description: 'diskURI is the URI of data disk in the blob storage' }),
  ),
  fsType: t.Optional(
    t.String({
      description:
        'fsType is Filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\n+optional\n+default="ext4"',
    }),
  ),
  kind: t.Optional(V1AzureDataDiskKindSchema),
  readOnly: t.Optional(
    t.Boolean({
      description:
        'readOnly Defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\n+optional\n+default=false',
    }),
  ),
})

export const V1AzureFileVolumeSourceSchema = t.Object({
  readOnly: t.Optional(
    t.Boolean({
      description:
        'readOnly defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\n+optional',
    }),
  ),
  secretName: t.Optional(
    t.String({
      description:
        'secretName is the  name of secret that contains Azure Storage Account Name and Key',
    }),
  ),
  shareName: t.Optional(t.String({ description: 'shareName is the azure share Name' })),
})

export const V1CephFSVolumeSourceSchema = t.Object({
  monitors: t.Optional(
    t.Array(t.String(), {
      description:
        'monitors is Required: Monitors is a collection of Ceph monitors\nMore info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it\n+listType=atomic',
    }),
  ),
  path: t.Optional(
    t.String({
      description:
        'path is Optional: Used as the mounted root, rather than the full Ceph tree, default is /\n+optional',
    }),
  ),
  readOnly: t.Optional(
    t.Boolean({
      description:
        'readOnly is Optional: Defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\nMore info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it\n+optional',
    }),
  ),
  secretFile: t.Optional(
    t.String({
      description:
        'secretFile is Optional: SecretFile is the path to key ring for User, default is /etc/ceph/user.secret\nMore info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it\n+optional',
    }),
  ),
  secretRef: t.Optional(K8sIoApiCoreV1LocalObjectReferenceSchema),
  user: t.Optional(
    t.String({
      description:
        'user is optional: User is the rados user name, default is admin\nMore info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it\n+optional',
    }),
  ),
})

export const V1CinderVolumeSourceSchema = t.Object({
  fsType: t.Optional(
    t.String({
      description:
        'fsType is the filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nExamples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\nMore info: https://examples.k8s.io/mysql-cinder-pd/README.md\n+optional',
    }),
  ),
  readOnly: t.Optional(
    t.Boolean({
      description:
        'readOnly defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\nMore info: https://examples.k8s.io/mysql-cinder-pd/README.md\n+optional',
    }),
  ),
  secretRef: t.Optional(K8sIoApiCoreV1LocalObjectReferenceSchema),
  volumeID: t.Optional(
    t.String({
      description:
        'volumeID used to identify the volume in cinder.\nMore info: https://examples.k8s.io/mysql-cinder-pd/README.md',
    }),
  ),
})

export const V1KeyToPathSchema = t.Object({
  key: t.Optional(t.String({ description: 'key is the key to project.' })),
  mode: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'mode is Optional: mode bits used to set permissions on this file.\nMust be an octal value between 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values for mode bits.\nIf not specified, the volume defaultMode will be used.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set.\n+optional',
    }),
  ),
  path: t.Optional(
    t.String({
      description:
        "path is the relative path of the file to map the key to.\nMay not be an absolute path.\nMay not contain the path element '..'.\nMay not start with the string '..'.",
    }),
  ),
})

export const V1ConfigMapVolumeSourceSchema = t.Object({
  defaultMode: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'defaultMode is optional: mode bits used to set permissions on created files by default.\nMust be an octal value between 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values for mode bits.\nDefaults to 0644.\nDirectories within the path are not affected by this setting.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set.\n+optional',
    }),
  ),
  items: t.Optional(
    t.Array(V1KeyToPathSchema, {
      description:
        "items if unspecified, each key-value pair in the Data field of the referenced\nConfigMap will be projected into the volume as a file whose name is the\nkey and content is the value. If specified, the listed keys will be\nprojected into the specified paths, and unlisted keys will not be\npresent. If a key is specified which is not present in the ConfigMap,\nthe volume setup will error unless it is marked optional. Paths must be\nrelative and may not contain the '..' path or start with '..'.\n+optional\n+listType=atomic",
    }),
  ),
  name: t.Optional(
    t.String({
      description:
        'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
    }),
  ),
  optional: t.Optional(
    t.Boolean({
      description: 'optional specify whether the ConfigMap or its keys must be defined\n+optional',
    }),
  ),
})

export const V1CSIVolumeSourceSchema = t.Object({
  driver: t.Optional(
    t.String({
      description:
        'driver is the name of the CSI driver that handles this volume.\nConsult with your admin for the correct name as registered in the cluster.',
    }),
  ),
  fsType: t.Optional(
    t.String({
      description:
        'fsType to mount. Ex. "ext4", "xfs", "ntfs".\nIf not provided, the empty value is passed to the associated CSI driver\nwhich will determine the default filesystem to apply.\n+optional',
    }),
  ),
  nodePublishSecretRef: t.Optional(K8sIoApiCoreV1LocalObjectReferenceSchema),
  readOnly: t.Optional(
    t.Boolean({
      description:
        'readOnly specifies a read-only configuration for the volume.\nDefaults to false (read/write).\n+optional',
    }),
  ),
  volumeAttributes: t.Optional(
    t.Record(t.String(), t.String(), {
      description:
        "volumeAttributes stores driver-specific properties that are passed to the CSI\ndriver. Consult your driver's documentation for supported values.\n+optional",
    }),
  ),
})

export const V1DownwardAPIVolumeFileSchema = t.Object({
  fieldRef: t.Optional(V1ObjectFieldSelectorSchema),
  mode: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Optional: mode bits used to set permissions on this file, must be an octal value\nbetween 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values for mode bits.\nIf not specified, the volume defaultMode will be used.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set.\n+optional',
    }),
  ),
  path: t.Optional(
    t.String({
      description:
        "Required: Path is  the relative path name of the file to be created. Must not be absolute or contain the '..' path. Must be utf-8 encoded. The first item of the relative path must not start with '..'",
    }),
  ),
  resourceFieldRef: t.Optional(V1ResourceFieldSelectorSchema),
})

export const V1DownwardAPIVolumeSourceSchema = t.Object({
  defaultMode: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Optional: mode bits to use on created files by default. Must be a\nOptional: mode bits used to set permissions on created files by default.\nMust be an octal value between 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values for mode bits.\nDefaults to 0644.\nDirectories within the path are not affected by this setting.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set.\n+optional',
    }),
  ),
  items: t.Optional(
    t.Array(V1DownwardAPIVolumeFileSchema, {
      description: 'Items is a list of downward API volume file\n+optional\n+listType=atomic',
    }),
  ),
})

export const V1StorageMediumSchema = t.UnionEnum(['', 'Memory', 'HugePages', 'HugePages-'], {
  default: undefined,
})

export const V1EmptyDirVolumeSourceSchema = t.Object({
  medium: t.Optional(V1StorageMediumSchema),
  sizeLimit: t.Optional(ResourceQuantitySchema),
})

export const V1TypedLocalObjectReferenceSchema = t.Object({
  apiGroup: t.Optional(
    t.String({
      description:
        'APIGroup is the group for the resource being referenced.\nIf APIGroup is not specified, the specified Kind must be in the core API group.\nFor any other third-party types, APIGroup is required.\n+optional',
    }),
  ),
  kind: t.Optional(t.String({ description: 'Kind is the type of resource being referenced' })),
  name: t.Optional(t.String({ description: 'Name is the name of resource being referenced' })),
})

export const V1TypedObjectReferenceSchema = t.Object({
  apiGroup: t.Optional(
    t.String({
      description:
        'APIGroup is the group for the resource being referenced.\nIf APIGroup is not specified, the specified Kind must be in the core API group.\nFor any other third-party types, APIGroup is required.\n+optional',
    }),
  ),
  kind: t.Optional(t.String({ description: 'Kind is the type of resource being referenced' })),
  name: t.Optional(t.String({ description: 'Name is the name of resource being referenced' })),
  namespace: t.Optional(
    t.String({
      description:
        "Namespace is the namespace of resource being referenced\nNote that when a namespace is specified, a gateway.networking.k8s.io/ReferenceGrant object is required in the referent namespace to allow that namespace's owner to accept the reference. See the ReferenceGrant documentation for details.\n(Alpha) This field requires the CrossNamespaceVolumeDataSource feature gate to be enabled.\n+featureGate=CrossNamespaceVolumeDataSource\n+optional",
    }),
  ),
})

export const V1VolumeResourceRequirementsSchema = t.Object({
  limits: t.Optional(V1ResourceListSchema),
  requests: t.Optional(V1ResourceListSchema),
})

export const V1PersistentVolumeClaimSpecSchema = t.Object({
  accessModes: t.Optional(
    t.Array(V1PersistentVolumeAccessModeSchema, {
      description:
        'accessModes contains the desired access modes the volume should have.\nMore info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#access-modes-1\n+optional\n+listType=atomic',
    }),
  ),
  dataSource: t.Optional(V1TypedLocalObjectReferenceSchema),
  dataSourceRef: t.Optional(V1TypedObjectReferenceSchema),
  resources: t.Optional(V1VolumeResourceRequirementsSchema),
  selector: t.Optional(V1LabelSelectorSchema),
  storageClassName: t.Optional(
    t.String({
      description:
        'storageClassName is the name of the StorageClass required by the claim.\nMore info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#class-1\n+optional',
    }),
  ),
  volumeAttributesClassName: t.Optional(
    t.String({
      description:
        'volumeAttributesClassName may be used to set the VolumeAttributesClass used by this claim.\nIf specified, the CSI driver will create or update the volume with the attributes defined\nin the corresponding VolumeAttributesClass. This has a different purpose than storageClassName,\nit can be changed after the claim is created. An empty string or nil value indicates that no\nVolumeAttributesClass will be applied to the claim. If the claim enters an Infeasible error state,\nthis field can be reset to its previous value (including nil) to cancel the modification.\nIf the resource referred to by volumeAttributesClass does not exist, this PersistentVolumeClaim will be\nset to a Pending state, as reflected by the modifyVolumeStatus field, until such as a resource\nexists.\nMore info: https://kubernetes.io/docs/concepts/storage/volume-attributes-classes/\n+featureGate=VolumeAttributesClass\n+optional',
    }),
  ),
  volumeMode: t.Optional(V1PersistentVolumeModeSchema),
  volumeName: t.Optional(
    t.String({
      description:
        'volumeName is the binding reference to the PersistentVolume backing this claim.\n+optional',
    }),
  ),
})

export const V1PersistentVolumeClaimTemplateSchema = t.Object({
  metadata: t.Optional(V1ObjectMetaSchema),
  spec: t.Optional(V1PersistentVolumeClaimSpecSchema),
})

export const V1EphemeralVolumeSourceSchema = t.Object({
  volumeClaimTemplate: t.Optional(V1PersistentVolumeClaimTemplateSchema),
})

export const V1FCVolumeSourceSchema = t.Object({
  fsType: t.Optional(
    t.String({
      description:
        'fsType is the filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\nTODO: how do we prevent errors in the filesystem from compromising the machine\n+optional',
    }),
  ),
  lun: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'lun is Optional: FC target lun number\n+optional',
    }),
  ),
  readOnly: t.Optional(
    t.Boolean({
      description:
        'readOnly is Optional: Defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\n+optional',
    }),
  ),
  targetWWNs: t.Optional(
    t.Array(t.String(), {
      description:
        'targetWWNs is Optional: FC target worldwide names (WWNs)\n+optional\n+listType=atomic',
    }),
  ),
  wwids: t.Optional(
    t.Array(t.String(), {
      description:
        'wwids Optional: FC volume world wide identifiers (wwids)\nEither wwids or combination of targetWWNs and lun must be set, but not both simultaneously.\n+optional\n+listType=atomic',
    }),
  ),
})

export const V1FlexVolumeSourceSchema = t.Object({
  driver: t.Optional(
    t.String({ description: 'driver is the name of the driver to use for this volume.' }),
  ),
  fsType: t.Optional(
    t.String({
      description:
        'fsType is the filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs". The default filesystem depends on FlexVolume script.\n+optional',
    }),
  ),
  options: t.Optional(
    t.Record(t.String(), t.String(), {
      description: 'options is Optional: this field holds extra command options if any.\n+optional',
    }),
  ),
  readOnly: t.Optional(
    t.Boolean({
      description:
        'readOnly is Optional: defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\n+optional',
    }),
  ),
  secretRef: t.Optional(K8sIoApiCoreV1LocalObjectReferenceSchema),
})

export const V1FlockerVolumeSourceSchema = t.Object({
  datasetName: t.Optional(
    t.String({
      description:
        'datasetName is Name of the dataset stored as metadata -> name on the dataset for Flocker\nshould be considered as deprecated\n+optional',
    }),
  ),
  datasetUUID: t.Optional(
    t.String({
      description:
        'datasetUUID is the UUID of the dataset. This is unique identifier of a Flocker dataset\n+optional',
    }),
  ),
})

export const V1GCEPersistentDiskVolumeSourceSchema = t.Object({
  fsType: t.Optional(
    t.String({
      description:
        'fsType is filesystem type of the volume that you want to mount.\nTip: Ensure that the filesystem type is supported by the host operating system.\nExamples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk\nTODO: how do we prevent errors in the filesystem from compromising the machine\n+optional',
    }),
  ),
  partition: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'partition is the partition in the volume that you want to mount.\nIf omitted, the default is to mount by volume name.\nExamples: For volume /dev/sda1, you specify the partition as "1".\nSimilarly, the volume partition for /dev/sda is "0" (or you can leave the property empty).\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk\n+optional',
    }),
  ),
  pdName: t.Optional(
    t.String({
      description:
        'pdName is unique name of the PD resource in GCE. Used to identify the disk in GCE.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk',
    }),
  ),
  readOnly: t.Optional(
    t.Boolean({
      description:
        'readOnly here will force the ReadOnly setting in VolumeMounts.\nDefaults to false.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk\n+optional',
    }),
  ),
})

export const V1GitRepoVolumeSourceSchema = t.Object({
  directory: t.Optional(
    t.String({
      description:
        "directory is the target directory name.\nMust not contain or start with '..'.  If '.' is supplied, the volume directory will be the\ngit repository.  Otherwise, if specified, the volume will contain the git repository in\nthe subdirectory with the given name.\n+optional",
    }),
  ),
  repository: t.Optional(t.String({ description: 'repository is the URL' })),
  revision: t.Optional(
    t.String({ description: 'revision is the commit hash for the specified revision.\n+optional' }),
  ),
})

export const V1GlusterfsVolumeSourceSchema = t.Object({
  endpoints: t.Optional(
    t.String({ description: 'endpoints is the endpoint name that details Glusterfs topology.' }),
  ),
  path: t.Optional(
    t.String({
      description:
        'path is the Glusterfs volume path.\nMore info: https://examples.k8s.io/volumes/glusterfs/README.md#create-a-pod',
    }),
  ),
  readOnly: t.Optional(
    t.Boolean({
      description:
        'readOnly here will force the Glusterfs volume to be mounted with read-only permissions.\nDefaults to false.\nMore info: https://examples.k8s.io/volumes/glusterfs/README.md#create-a-pod\n+optional',
    }),
  ),
})

export const V1HostPathTypeSchema = t.UnionEnum(
  [
    '',
    'DirectoryOrCreate',
    'Directory',
    'FileOrCreate',
    'File',
    'Socket',
    'CharDevice',
    'BlockDevice',
  ],
  { default: undefined },
)

export const V1HostPathVolumeSourceSchema = t.Object({
  path: t.Optional(
    t.String({
      description:
        'path of the directory on the host.\nIf the path is a symlink, it will follow the link to the real path.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#hostpath',
    }),
  ),
  type: t.Optional(V1HostPathTypeSchema),
})

export const V1ImageVolumeSourceSchema = t.Object({
  pullPolicy: t.Optional(V1PullPolicySchema),
  reference: t.Optional(
    t.String({
      description:
        'Required: Image or artifact reference to be used.\nBehaves in the same way as pod.spec.containers[*].image.\nPull secrets will be assembled in the same way as for the container image by looking up node credentials, SA image pull secrets, and pod spec image pull secrets.\nMore info: https://kubernetes.io/docs/concepts/containers/images\nThis field is optional to allow higher level config management to default or override\ncontainer images in workload controllers like Deployments and StatefulSets.\n+optional',
    }),
  ),
})

export const V1ISCSIVolumeSourceSchema = t.Object({
  chapAuthDiscovery: t.Optional(
    t.Boolean({
      description:
        'chapAuthDiscovery defines whether support iSCSI Discovery CHAP authentication\n+optional',
    }),
  ),
  chapAuthSession: t.Optional(
    t.Boolean({
      description:
        'chapAuthSession defines whether support iSCSI Session CHAP authentication\n+optional',
    }),
  ),
  fsType: t.Optional(
    t.String({
      description:
        'fsType is the filesystem type of the volume that you want to mount.\nTip: Ensure that the filesystem type is supported by the host operating system.\nExamples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#iscsi\nTODO: how do we prevent errors in the filesystem from compromising the machine\n+optional',
    }),
  ),
  initiatorName: t.Optional(
    t.String({
      description:
        'initiatorName is the custom iSCSI Initiator Name.\nIf initiatorName is specified with iscsiInterface simultaneously, new iSCSI interface\n<target portal>:<volume name> will be created for the connection.\n+optional',
    }),
  ),
  iqn: t.Optional(t.String({ description: 'iqn is the target iSCSI Qualified Name.' })),
  iscsiInterface: t.Optional(
    t.String({
      description:
        'iscsiInterface is the interface Name that uses an iSCSI transport.\nDefaults to \'default\' (tcp).\n+optional\n+default="default"',
    }),
  ),
  lun: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'lun represents iSCSI Target Lun number.',
    }),
  ),
  portals: t.Optional(
    t.Array(t.String(), {
      description:
        'portals is the iSCSI Target Portal List. The portal is either an IP or ip_addr:port if the port\nis other than default (typically TCP ports 860 and 3260).\n+optional\n+listType=atomic',
    }),
  ),
  readOnly: t.Optional(
    t.Boolean({
      description:
        'readOnly here will force the ReadOnly setting in VolumeMounts.\nDefaults to false.\n+optional',
    }),
  ),
  secretRef: t.Optional(K8sIoApiCoreV1LocalObjectReferenceSchema),
  targetPortal: t.Optional(
    t.String({
      description:
        'targetPortal is iSCSI Target Portal. The Portal is either an IP or ip_addr:port if the port\nis other than default (typically TCP ports 860 and 3260).',
    }),
  ),
})

export const V1NFSVolumeSourceSchema = t.Object({
  path: t.Optional(
    t.String({
      description:
        'path that is exported by the NFS server.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#nfs',
    }),
  ),
  readOnly: t.Optional(
    t.Boolean({
      description:
        'readOnly here will force the NFS export to be mounted with read-only permissions.\nDefaults to false.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#nfs\n+optional',
    }),
  ),
  server: t.Optional(
    t.String({
      description:
        'server is the hostname or IP address of the NFS server.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#nfs',
    }),
  ),
})

export const V1PersistentVolumeClaimVolumeSourceSchema = t.Object({
  claimName: t.Optional(
    t.String({
      description:
        'claimName is the name of a PersistentVolumeClaim in the same namespace as the pod using this volume.\nMore info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#persistentvolumeclaims',
    }),
  ),
  readOnly: t.Optional(
    t.Boolean({
      description:
        'readOnly Will force the ReadOnly setting in VolumeMounts.\nDefault false.\n+optional',
    }),
  ),
})

export const V1PhotonPersistentDiskVolumeSourceSchema = t.Object({
  fsType: t.Optional(
    t.String({
      description:
        'fsType is the filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.',
    }),
  ),
  pdID: t.Optional(
    t.String({ description: 'pdID is the ID that identifies Photon Controller persistent disk' }),
  ),
})

export const V1PortworxVolumeSourceSchema = t.Object({
  fsType: t.Optional(
    t.String({
      description:
        'fSType represents the filesystem type to mount\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs". Implicitly inferred to be "ext4" if unspecified.',
    }),
  ),
  readOnly: t.Optional(
    t.Boolean({
      description:
        'readOnly defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\n+optional',
    }),
  ),
  volumeID: t.Optional(t.String({ description: 'volumeID uniquely identifies a Portworx volume' })),
})

export const V1ClusterTrustBundleProjectionSchema = t.Object({
  labelSelector: t.Optional(V1LabelSelectorSchema),
  name: t.Optional(
    t.String({
      description:
        'Select a single ClusterTrustBundle by object name.  Mutually-exclusive\nwith signerName and labelSelector.\n+optional',
    }),
  ),
  optional: t.Optional(
    t.Boolean({
      description:
        "If true, don't block pod startup if the referenced ClusterTrustBundle(s)\naren't available.  If using name, then the named ClusterTrustBundle is\nallowed not to exist.  If using signerName, then the combination of\nsignerName and labelSelector is allowed to match zero\nClusterTrustBundles.\n+optional",
    }),
  ),
  path: t.Optional(
    t.String({ description: 'Relative path from the volume root to write the bundle.' }),
  ),
  signerName: t.Optional(
    t.String({
      description:
        'Select all ClusterTrustBundles that match this signer name.\nMutually-exclusive with name.  The contents of all selected\nClusterTrustBundles will be unified and deduplicated.\n+optional',
    }),
  ),
})

export const V1ConfigMapProjectionSchema = t.Object({
  items: t.Optional(
    t.Array(V1KeyToPathSchema, {
      description:
        "items if unspecified, each key-value pair in the Data field of the referenced\nConfigMap will be projected into the volume as a file whose name is the\nkey and content is the value. If specified, the listed keys will be\nprojected into the specified paths, and unlisted keys will not be\npresent. If a key is specified which is not present in the ConfigMap,\nthe volume setup will error unless it is marked optional. Paths must be\nrelative and may not contain the '..' path or start with '..'.\n+optional\n+listType=atomic",
    }),
  ),
  name: t.Optional(
    t.String({
      description:
        'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
    }),
  ),
  optional: t.Optional(
    t.Boolean({
      description: 'optional specify whether the ConfigMap or its keys must be defined\n+optional',
    }),
  ),
})

export const V1DownwardAPIProjectionSchema = t.Object({
  items: t.Optional(
    t.Array(V1DownwardAPIVolumeFileSchema, {
      description: 'Items is a list of DownwardAPIVolume file\n+optional\n+listType=atomic',
    }),
  ),
})

export const V1PodCertificateProjectionSchema = t.Object({
  certificateChainPath: t.Optional(
    t.String({
      description:
        'Write the certificate chain at this path in the projected volume.\n\nMost applications should use credentialBundlePath.  When using keyPath\nand certificateChainPath, your application needs to check that the key\nand leaf certificate are consistent, because it is possible to read the\nfiles mid-rotation.\n\n+optional',
    }),
  ),
  credentialBundlePath: t.Optional(
    t.String({
      description:
        "Write the credential bundle at this path in the projected volume.\n\nThe credential bundle is a single file that contains multiple PEM blocks.\nThe first PEM block is a PRIVATE KEY block, containing a PKCS#8 private\nkey.\n\nThe remaining blocks are CERTIFICATE blocks, containing the issued\ncertificate chain from the signer (leaf and any intermediates).\n\nUsing credentialBundlePath lets your Pod's application code make a single\natomic read that retrieves a consistent key and certificate chain.  If you\nproject them to separate files, your application code will need to\nadditionally check that the leaf certificate was issued to the key.\n\n+optional",
    }),
  ),
  keyPath: t.Optional(
    t.String({
      description:
        'Write the key at this path in the projected volume.\n\nMost applications should use credentialBundlePath.  When using keyPath\nand certificateChainPath, your application needs to check that the key\nand leaf certificate are consistent, because it is possible to read the\nfiles mid-rotation.\n\n+optional',
    }),
  ),
  keyType: t.Optional(
    t.String({
      description:
        'The type of keypair Kubelet will generate for the pod.\n\nValid values are "RSA3072", "RSA4096", "ECDSAP256", "ECDSAP384",\n"ECDSAP521", and "ED25519".\n\n+required',
    }),
  ),
  maxExpirationSeconds: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'maxExpirationSeconds is the maximum lifetime permitted for the\ncertificate.\n\nKubelet copies this value verbatim into the PodCertificateRequests it\ngenerates for this projection.\n\nIf omitted, kube-apiserver will set it to 86400(24 hours). kube-apiserver\nwill reject values shorter than 3600 (1 hour).  The maximum allowable\nvalue is 7862400 (91 days).\n\nThe signer implementation is then free to issue a certificate with any\nlifetime *shorter* than MaxExpirationSeconds, but no shorter than 3600\nseconds (1 hour).  This constraint is enforced by kube-apiserver.\n`kubernetes.io` signers will never issue certificates with a lifetime\nlonger than 24 hours.\n\n+optional',
    }),
  ),
  signerName: t.Optional(
    t.String({
      description: "Kubelet's generated CSRs will be addressed to this signer.\n\n+required",
    }),
  ),
  userAnnotations: t.Optional(
    t.Record(t.String(), t.String(), {
      description:
        'userAnnotations allow pod authors to pass additional information to\nthe signer implementation.  Kubernetes does not restrict or validate this\nmetadata in any way.\n\nThese values are copied verbatim into the `spec.unverifiedUserAnnotations` field of\nthe PodCertificateRequest objects that Kubelet creates.\n\nEntries are subject to the same validation as object metadata annotations,\nwith the addition that all keys must be domain-prefixed. No restrictions\nare placed on values, except an overall size limitation on the entire field.\n\nSigners should document the keys and values they support. Signers should\ndeny requests that contain keys they do not recognize.',
    }),
  ),
})

export const V1SecretProjectionSchema = t.Object({
  items: t.Optional(
    t.Array(V1KeyToPathSchema, {
      description:
        "items if unspecified, each key-value pair in the Data field of the referenced\nSecret will be projected into the volume as a file whose name is the\nkey and content is the value. If specified, the listed keys will be\nprojected into the specified paths, and unlisted keys will not be\npresent. If a key is specified which is not present in the Secret,\nthe volume setup will error unless it is marked optional. Paths must be\nrelative and may not contain the '..' path or start with '..'.\n+optional\n+listType=atomic",
    }),
  ),
  name: t.Optional(
    t.String({
      description:
        'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
    }),
  ),
  optional: t.Optional(
    t.Boolean({
      description:
        'optional field specify whether the Secret or its key must be defined\n+optional',
    }),
  ),
})

export const V1ServiceAccountTokenProjectionSchema = t.Object({
  audience: t.Optional(
    t.String({
      description:
        'audience is the intended audience of the token. A recipient of a token\nmust identify itself with an identifier specified in the audience of the\ntoken, and otherwise should reject the token. The audience defaults to the\nidentifier of the apiserver.\n+optional',
    }),
  ),
  expirationSeconds: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'expirationSeconds is the requested duration of validity of the service\naccount token. As the token approaches expiration, the kubelet volume\nplugin will proactively rotate the service account token. The kubelet will\nstart trying to rotate the token if the token is older than 80 percent of\nits time to live or if the token is older than 24 hours.Defaults to 1 hour\nand must be at least 10 minutes.\n+optional',
    }),
  ),
  path: t.Optional(
    t.String({
      description:
        'path is the path relative to the mount point of the file to project the\ntoken into.',
    }),
  ),
})

export const V1VolumeProjectionSchema = t.Object({
  clusterTrustBundle: t.Optional(V1ClusterTrustBundleProjectionSchema),
  configMap: t.Optional(V1ConfigMapProjectionSchema),
  downwardAPI: t.Optional(V1DownwardAPIProjectionSchema),
  podCertificate: t.Optional(V1PodCertificateProjectionSchema),
  secret: t.Optional(V1SecretProjectionSchema),
  serviceAccountToken: t.Optional(V1ServiceAccountTokenProjectionSchema),
})

export const V1ProjectedVolumeSourceSchema = t.Object({
  defaultMode: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'defaultMode are the mode bits used to set permissions on created files by default.\nMust be an octal value between 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values for mode bits.\nDirectories within the path are not affected by this setting.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set.\n+optional',
    }),
  ),
  sources: t.Optional(
    t.Array(V1VolumeProjectionSchema, {
      description:
        'sources is the list of volume projections. Each entry in this list\nhandles one source.\n+optional\n+listType=atomic',
    }),
  ),
})

export const V1QuobyteVolumeSourceSchema = t.Object({
  group: t.Optional(
    t.String({ description: 'group to map volume access to\nDefault is no group\n+optional' }),
  ),
  readOnly: t.Optional(
    t.Boolean({
      description:
        'readOnly here will force the Quobyte volume to be mounted with read-only permissions.\nDefaults to false.\n+optional',
    }),
  ),
  registry: t.Optional(
    t.String({
      description:
        'registry represents a single or multiple Quobyte Registry services\nspecified as a string as host:port pair (multiple entries are separated with commas)\nwhich acts as the central registry for volumes',
    }),
  ),
  tenant: t.Optional(
    t.String({
      description:
        'tenant owning the given Quobyte volume in the Backend\nUsed with dynamically provisioned Quobyte volumes, value is set by the plugin\n+optional',
    }),
  ),
  user: t.Optional(
    t.String({
      description: 'user to map volume access to\nDefaults to serivceaccount user\n+optional',
    }),
  ),
  volume: t.Optional(
    t.String({
      description: 'volume is a string that references an already created Quobyte volume by name.',
    }),
  ),
})

export const V1RBDVolumeSourceSchema = t.Object({
  fsType: t.Optional(
    t.String({
      description:
        'fsType is the filesystem type of the volume that you want to mount.\nTip: Ensure that the filesystem type is supported by the host operating system.\nExamples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#rbd\nTODO: how do we prevent errors in the filesystem from compromising the machine\n+optional',
    }),
  ),
  image: t.Optional(
    t.String({
      description:
        'image is the rados image name.\nMore info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
    }),
  ),
  keyring: t.Optional(
    t.String({
      description:
        'keyring is the path to key ring for RBDUser.\nDefault is /etc/ceph/keyring.\nMore info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it\n+optional\n+default="/etc/ceph/keyring"',
    }),
  ),
  monitors: t.Optional(
    t.Array(t.String(), {
      description:
        'monitors is a collection of Ceph monitors.\nMore info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it\n+listType=atomic',
    }),
  ),
  pool: t.Optional(
    t.String({
      description:
        'pool is the rados pool name.\nDefault is rbd.\nMore info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it\n+optional\n+default="rbd"',
    }),
  ),
  readOnly: t.Optional(
    t.Boolean({
      description:
        'readOnly here will force the ReadOnly setting in VolumeMounts.\nDefaults to false.\nMore info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it\n+optional',
    }),
  ),
  secretRef: t.Optional(K8sIoApiCoreV1LocalObjectReferenceSchema),
  user: t.Optional(
    t.String({
      description:
        'user is the rados user name.\nDefault is admin.\nMore info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it\n+optional\n+default="admin"',
    }),
  ),
})

export const V1ScaleIOVolumeSourceSchema = t.Object({
  fsType: t.Optional(
    t.String({
      description:
        'fsType is the filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs".\nDefault is "xfs".\n+optional\n+default="xfs"',
    }),
  ),
  gateway: t.Optional(
    t.String({ description: 'gateway is the host address of the ScaleIO API Gateway.' }),
  ),
  protectionDomain: t.Optional(
    t.String({
      description:
        'protectionDomain is the name of the ScaleIO Protection Domain for the configured storage.\n+optional',
    }),
  ),
  readOnly: t.Optional(
    t.Boolean({
      description:
        'readOnly Defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\n+optional',
    }),
  ),
  secretRef: t.Optional(K8sIoApiCoreV1LocalObjectReferenceSchema),
  sslEnabled: t.Optional(
    t.Boolean({
      description:
        'sslEnabled Flag enable/disable SSL communication with Gateway, default false\n+optional',
    }),
  ),
  storageMode: t.Optional(
    t.String({
      description:
        'storageMode indicates whether the storage for a volume should be ThickProvisioned or ThinProvisioned.\nDefault is ThinProvisioned.\n+optional\n+default="ThinProvisioned"',
    }),
  ),
  storagePool: t.Optional(
    t.String({
      description:
        'storagePool is the ScaleIO Storage Pool associated with the protection domain.\n+optional',
    }),
  ),
  system: t.Optional(
    t.String({ description: 'system is the name of the storage system as configured in ScaleIO.' }),
  ),
  volumeName: t.Optional(
    t.String({
      description:
        'volumeName is the name of a volume already created in the ScaleIO system\nthat is associated with this volume source.',
    }),
  ),
})

export const V1SecretVolumeSourceSchema = t.Object({
  defaultMode: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'defaultMode is Optional: mode bits used to set permissions on created files by default.\nMust be an octal value between 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values\nfor mode bits. Defaults to 0644.\nDirectories within the path are not affected by this setting.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set.\n+optional',
    }),
  ),
  items: t.Optional(
    t.Array(V1KeyToPathSchema, {
      description:
        "items If unspecified, each key-value pair in the Data field of the referenced\nSecret will be projected into the volume as a file whose name is the\nkey and content is the value. If specified, the listed keys will be\nprojected into the specified paths, and unlisted keys will not be\npresent. If a key is specified which is not present in the Secret,\nthe volume setup will error unless it is marked optional. Paths must be\nrelative and may not contain the '..' path or start with '..'.\n+optional\n+listType=atomic",
    }),
  ),
  optional: t.Optional(
    t.Boolean({
      description:
        'optional field specify whether the Secret or its keys must be defined\n+optional',
    }),
  ),
  secretName: t.Optional(
    t.String({
      description:
        "secretName is the name of the secret in the pod's namespace to use.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#secret\n+optional",
    }),
  ),
})

export const V1StorageOSVolumeSourceSchema = t.Object({
  fsType: t.Optional(
    t.String({
      description:
        'fsType is the filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\n+optional',
    }),
  ),
  readOnly: t.Optional(
    t.Boolean({
      description:
        'readOnly defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\n+optional',
    }),
  ),
  secretRef: t.Optional(K8sIoApiCoreV1LocalObjectReferenceSchema),
  volumeName: t.Optional(
    t.String({
      description:
        'volumeName is the human-readable name of the StorageOS volume.  Volume\nnames are only unique within a namespace.',
    }),
  ),
  volumeNamespace: t.Optional(
    t.String({
      description:
        'volumeNamespace specifies the scope of the volume within StorageOS.  If no\nnamespace is specified then the Pod\'s namespace will be used.  This allows the\nKubernetes name scoping to be mirrored within StorageOS for tighter integration.\nSet VolumeName to any name to override the default behaviour.\nSet to "default" if you are not using namespaces within StorageOS.\nNamespaces that do not pre-exist within StorageOS will be created.\n+optional',
    }),
  ),
})

export const V1VsphereVirtualDiskVolumeSourceSchema = t.Object({
  fsType: t.Optional(
    t.String({
      description:
        'fsType is filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\n+optional',
    }),
  ),
  storagePolicyID: t.Optional(
    t.String({
      description:
        'storagePolicyID is the storage Policy Based Management (SPBM) profile ID associated with the StoragePolicyName.\n+optional',
    }),
  ),
  storagePolicyName: t.Optional(
    t.String({
      description:
        'storagePolicyName is the storage Policy Based Management (SPBM) profile name.\n+optional',
    }),
  ),
  volumePath: t.Optional(
    t.String({ description: 'volumePath is the path that identifies vSphere volume vmdk' }),
  ),
})

export const V1VolumeSchema = t.Object({
  awsElasticBlockStore: t.Optional(V1AWSElasticBlockStoreVolumeSourceSchema),
  azureDisk: t.Optional(V1AzureDiskVolumeSourceSchema),
  azureFile: t.Optional(V1AzureFileVolumeSourceSchema),
  cephfs: t.Optional(V1CephFSVolumeSourceSchema),
  cinder: t.Optional(V1CinderVolumeSourceSchema),
  configMap: t.Optional(V1ConfigMapVolumeSourceSchema),
  csi: t.Optional(V1CSIVolumeSourceSchema),
  downwardAPI: t.Optional(V1DownwardAPIVolumeSourceSchema),
  emptyDir: t.Optional(V1EmptyDirVolumeSourceSchema),
  ephemeral: t.Optional(V1EphemeralVolumeSourceSchema),
  fc: t.Optional(V1FCVolumeSourceSchema),
  flexVolume: t.Optional(V1FlexVolumeSourceSchema),
  flocker: t.Optional(V1FlockerVolumeSourceSchema),
  gcePersistentDisk: t.Optional(V1GCEPersistentDiskVolumeSourceSchema),
  gitRepo: t.Optional(V1GitRepoVolumeSourceSchema),
  glusterfs: t.Optional(V1GlusterfsVolumeSourceSchema),
  hostPath: t.Optional(V1HostPathVolumeSourceSchema),
  image: t.Optional(V1ImageVolumeSourceSchema),
  iscsi: t.Optional(V1ISCSIVolumeSourceSchema),
  name: t.Optional(
    t.String({
      description:
        'name of the volume.\nMust be a DNS_LABEL and unique within the pod.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
    }),
  ),
  nfs: t.Optional(V1NFSVolumeSourceSchema),
  persistentVolumeClaim: t.Optional(V1PersistentVolumeClaimVolumeSourceSchema),
  photonPersistentDisk: t.Optional(V1PhotonPersistentDiskVolumeSourceSchema),
  portworxVolume: t.Optional(V1PortworxVolumeSourceSchema),
  projected: t.Optional(V1ProjectedVolumeSourceSchema),
  quobyte: t.Optional(V1QuobyteVolumeSourceSchema),
  rbd: t.Optional(V1RBDVolumeSourceSchema),
  scaleIO: t.Optional(V1ScaleIOVolumeSourceSchema),
  secret: t.Optional(V1SecretVolumeSourceSchema),
  storageos: t.Optional(V1StorageOSVolumeSourceSchema),
  vsphereVolume: t.Optional(V1VsphereVirtualDiskVolumeSourceSchema),
})

export const V1WorkloadReferenceSchema = t.Object({
  name: t.Optional(
    t.String({
      description:
        "Name defines the name of the Workload object this Pod belongs to.\nWorkload must be in the same namespace as the Pod.\nIf it doesn't match any existing Workload, the Pod will remain unschedulable\nuntil a Workload object is created and observed by the kube-scheduler.\nIt must be a DNS subdomain.\n\n+required",
    }),
  ),
  podGroup: t.Optional(
    t.String({
      description:
        "PodGroup is the name of the PodGroup within the Workload that this Pod\nbelongs to. If it doesn't match any existing PodGroup within the Workload,\nthe Pod will remain unschedulable until the Workload object is recreated\nand observed by the kube-scheduler. It must be a DNS label.\n\n+required",
    }),
  ),
  podGroupReplicaKey: t.Optional(
    t.String({
      description:
        'PodGroupReplicaKey specifies the replica key of the PodGroup to which this\nPod belongs. It is used to distinguish pods belonging to different replicas\nof the same pod group. The pod group policy is applied separately to each replica.\nWhen set, it must be a DNS label.\n\n+optional',
    }),
  ),
})

export const V1PodSpecSchema = t.Object({
  activeDeadlineSeconds: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Optional duration in seconds the pod may be active on the node relative to\nStartTime before the system will actively try to mark it failed and kill associated containers.\nValue must be a positive integer.\n+optional',
    }),
  ),
  affinity: t.Optional(V1AffinitySchema),
  automountServiceAccountToken: t.Optional(
    t.Boolean({
      description:
        'AutomountServiceAccountToken indicates whether a service account token should be automatically mounted.\n+optional',
    }),
  ),
  containers: t.Optional(
    t.Array(V1ContainerSchema, {
      description:
        'List of containers belonging to the pod.\nContainers cannot currently be added or removed.\nThere must be at least one container in a Pod.\nCannot be updated.\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name',
    }),
  ),
  dnsConfig: t.Optional(V1PodDNSConfigSchema),
  dnsPolicy: t.Optional(V1DNSPolicySchema),
  enableServiceLinks: t.Optional(
    t.Boolean({
      description:
        "EnableServiceLinks indicates whether information about services should be injected into pod's\nenvironment variables, matching the syntax of Docker links.\nOptional: Defaults to true.\n+optional",
    }),
  ),
  ephemeralContainers: t.Optional(
    t.Array(V1EphemeralContainerSchema, {
      description:
        "List of ephemeral containers run in this pod. Ephemeral containers may be run in an existing\npod to perform user-initiated actions such as debugging. This list cannot be specified when\ncreating a pod, and it cannot be modified by updating the pod spec. In order to add an\nephemeral container to an existing pod, use the pod's ephemeralcontainers subresource.\n+optional\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name",
    }),
  ),
  hostAliases: t.Optional(
    t.Array(V1HostAliasSchema, {
      description:
        "HostAliases is an optional list of hosts and IPs that will be injected into the pod's hosts\nfile if specified.\n+optional\n+patchMergeKey=ip\n+patchStrategy=merge\n+listType=map\n+listMapKey=ip",
    }),
  ),
  hostIPC: t.Optional(
    t.Boolean({
      description:
        "Use the host's ipc namespace.\nOptional: Default to false.\n+k8s:conversion-gen=false\n+optional",
    }),
  ),
  hostNetwork: t.Optional(
    t.Boolean({
      description:
        "Host networking requested for this pod. Use the host's network namespace.\nWhen using HostNetwork you should specify ports so the scheduler is aware.\nWhen `hostNetwork` is true, specified `hostPort` fields in port definitions must match `containerPort`,\nand unspecified `hostPort` fields in port definitions are defaulted to match `containerPort`.\nDefault to false.\n+k8s:conversion-gen=false\n+optional",
    }),
  ),
  hostPID: t.Optional(
    t.Boolean({
      description:
        "Use the host's pid namespace.\nOptional: Default to false.\n+k8s:conversion-gen=false\n+optional",
    }),
  ),
  hostUsers: t.Optional(
    t.Boolean({
      description:
        "Use the host's user namespace.\nOptional: Default to true.\nIf set to true or not present, the pod will be run in the host user namespace, useful\nfor when the pod needs a feature only available to the host user namespace, such as\nloading a kernel module with CAP_SYS_MODULE.\nWhen set to false, a new userns is created for the pod. Setting false is useful for\nmitigating container breakout vulnerabilities even allowing users to run their\ncontainers as root without actually having root privileges on the host.\nThis field is alpha-level and is only honored by servers that enable the UserNamespacesSupport feature.\n+k8s:conversion-gen=false\n+optional",
    }),
  ),
  hostname: t.Optional(
    t.String({
      description:
        "Specifies the hostname of the Pod\nIf not specified, the pod's hostname will be set to a system-defined value.\n+optional",
    }),
  ),
  hostnameOverride: t.Optional(
    t.String({
      description:
        "HostnameOverride specifies an explicit override for the pod's hostname as perceived by the pod.\nThis field only specifies the pod's hostname and does not affect its DNS records.\nWhen this field is set to a non-empty string:\n- It takes precedence over the values set in `hostname` and `subdomain`.\n- The Pod's hostname will be set to this value.\n- `setHostnameAsFQDN` must be nil or set to false.\n- `hostNetwork` must be set to false.\n\nThis field must be a valid DNS subdomain as defined in RFC 1123 and contain at most 64 characters.\nRequires the HostnameOverride feature gate to be enabled.\n\n+featureGate=HostnameOverride\n+optional",
    }),
  ),
  imagePullSecrets: t.Optional(
    t.Array(K8sIoApiCoreV1LocalObjectReferenceSchema, {
      description:
        'ImagePullSecrets is an optional list of references to secrets in the same namespace to use for pulling any of the images used by this PodSpec.\nIf specified, these secrets will be passed to individual puller implementations for them to use.\nMore info: https://kubernetes.io/docs/concepts/containers/images#specifying-imagepullsecrets-on-a-pod\n+optional\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name',
    }),
  ),
  initContainers: t.Optional(
    t.Array(V1ContainerSchema, {
      description:
        'List of initialization containers belonging to the pod.\nInit containers are executed in order prior to containers being started. If any\ninit container fails, the pod is considered to have failed and is handled according\nto its restartPolicy. The name for an init container or normal container must be\nunique among all containers.\nInit containers may not have Lifecycle actions, Readiness probes, Liveness probes, or Startup probes.\nThe resourceRequirements of an init container are taken into account during scheduling\nby finding the highest request/limit for each resource type, and then using the max of\nthat value or the sum of the normal containers. Limits are applied to init containers\nin a similar fashion.\nInit containers cannot currently be added or removed.\nCannot be updated.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/init-containers/\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name',
    }),
  ),
  nodeName: t.Optional(
    t.String({
      description:
        'NodeName indicates in which node this pod is scheduled.\nIf empty, this pod is a candidate for scheduling by the scheduler defined in schedulerName.\nOnce this field is set, the kubelet for this node becomes responsible for the lifecycle of this pod.\nThis field should not be used to express a desire for the pod to be scheduled on a specific node.\nhttps://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#nodename\n+optional',
    }),
  ),
  nodeSelector: t.Optional(
    t.Record(t.String(), t.String(), {
      description:
        "NodeSelector is a selector which must be true for the pod to fit on a node.\nSelector which must match a node's labels for the pod to be scheduled on that node.\nMore info: https://kubernetes.io/docs/concepts/configuration/assign-pod-node/\n+optional\n+mapType=atomic",
    }),
  ),
  os: t.Optional(V1PodOSSchema),
  overhead: t.Optional(V1ResourceListSchema),
  preemptionPolicy: t.Optional(V1PreemptionPolicySchema),
  priority: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The priority value. Various system components use this field to find the\npriority of the pod. When Priority Admission Controller is enabled, it\nprevents users from setting this field. The admission controller populates\nthis field from PriorityClassName.\nThe higher the value, the higher the priority.\n+optional',
    }),
  ),
  priorityClassName: t.Optional(
    t.String({
      description:
        'If specified, indicates the pod\'s priority. "system-node-critical" and\n"system-cluster-critical" are two special keywords which indicate the\nhighest priorities with the former being the highest priority. Any other\nname must be defined by creating a PriorityClass object with that name.\nIf not specified, the pod priority will be default or zero if there is no\ndefault.\n+optional',
    }),
  ),
  readinessGates: t.Optional(
    t.Array(V1PodReadinessGateSchema, {
      description:
        'If specified, all readiness gates will be evaluated for pod readiness.\nA pod is ready when all its containers are ready AND\nall conditions specified in the readiness gates have status equal to "True"\nMore info: https://git.k8s.io/enhancements/keps/sig-network/580-pod-readiness-gates\n+optional\n+listType=atomic',
    }),
  ),
  resourceClaims: t.Optional(
    t.Array(V1PodResourceClaimSchema, {
      description:
        'ResourceClaims defines which ResourceClaims must be allocated\nand reserved before the Pod is allowed to start. The resources\nwill be made available to those containers which consume them\nby name.\n\nThis is a stable field but requires that the\nDynamicResourceAllocation feature gate is enabled.\n\nThis field is immutable.\n\n+patchMergeKey=name\n+patchStrategy=merge,retainKeys\n+listType=map\n+listMapKey=name\n+featureGate=DynamicResourceAllocation\n+optional',
    }),
  ),
  resources: t.Optional(V1ResourceRequirementsSchema),
  restartPolicy: t.Optional(V1RestartPolicySchema),
  runtimeClassName: t.Optional(
    t.String({
      description:
        'RuntimeClassName refers to a RuntimeClass object in the node.k8s.io group, which should be used\nto run this pod.  If no RuntimeClass resource matches the named class, the pod will not be run.\nIf unset or empty, the "legacy" RuntimeClass will be used, which is an implicit class with an\nempty definition that uses the default runtime handler.\nMore info: https://git.k8s.io/enhancements/keps/sig-node/585-runtime-class\n+optional',
    }),
  ),
  schedulerName: t.Optional(
    t.String({
      description:
        'If specified, the pod will be dispatched by specified scheduler.\nIf not specified, the pod will be dispatched by default scheduler.\n+optional',
    }),
  ),
  schedulingGates: t.Optional(
    t.Array(V1PodSchedulingGateSchema, {
      description:
        'SchedulingGates is an opaque list of values that if specified will block scheduling the pod.\nIf schedulingGates is not empty, the pod will stay in the SchedulingGated state and the\nscheduler will not attempt to schedule the pod.\n\nSchedulingGates can only be set at pod creation time, and be removed only afterwards.\n\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name\n+optional',
    }),
  ),
  securityContext: t.Optional(V1PodSecurityContextSchema),
  serviceAccount: t.Optional(
    t.String({
      description:
        'DeprecatedServiceAccount is a deprecated alias for ServiceAccountName.\nDeprecated: Use serviceAccountName instead.\n+k8s:conversion-gen=false\n+optional',
    }),
  ),
  serviceAccountName: t.Optional(
    t.String({
      description:
        'ServiceAccountName is the name of the ServiceAccount to use to run this pod.\nMore info: https://kubernetes.io/docs/tasks/configure-pod-container/configure-service-account/\n+optional',
    }),
  ),
  setHostnameAsFQDN: t.Optional(
    t.Boolean({
      description:
        "If true the pod's hostname will be configured as the pod's FQDN, rather than the leaf name (the default).\nIn Linux containers, this means setting the FQDN in the hostname field of the kernel (the nodename field of struct utsname).\nIn Windows containers, this means setting the registry value of hostname for the registry key HKEY_LOCAL_MACHINE\\\\SYSTEM\\\\CurrentControlSet\\\\Services\\\\Tcpip\\\\Parameters to FQDN.\nIf a pod does not have FQDN, this has no effect.\nDefault to false.\n+optional",
    }),
  ),
  shareProcessNamespace: t.Optional(
    t.Boolean({
      description:
        'Share a single process namespace between all of the containers in a pod.\nWhen this is set containers will be able to view and signal processes from other containers\nin the same pod, and the first process in each container will not be assigned PID 1.\nHostPID and ShareProcessNamespace cannot both be set.\nOptional: Default to false.\n+k8s:conversion-gen=false\n+optional',
    }),
  ),
  subdomain: t.Optional(
    t.String({
      description:
        'If specified, the fully qualified Pod hostname will be "<hostname>.<subdomain>.<pod namespace>.svc.<cluster domain>".\nIf not specified, the pod will not have a domainname at all.\n+optional',
    }),
  ),
  terminationGracePeriodSeconds: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Optional duration in seconds the pod needs to terminate gracefully. May be decreased in delete request.\nValue must be non-negative integer. The value zero indicates stop immediately via\nthe kill signal (no opportunity to shut down).\nIf this value is nil, the default grace period will be used instead.\nThe grace period is the duration in seconds after the processes running in the pod are sent\na termination signal and the time when the processes are forcibly halted with a kill signal.\nSet this value longer than the expected cleanup time for your process.\nDefaults to 30 seconds.\n+optional',
    }),
  ),
  tolerations: t.Optional(
    t.Array(V1TolerationSchema, {
      description: "If specified, the pod's tolerations.\n+optional\n+listType=atomic",
    }),
  ),
  topologySpreadConstraints: t.Optional(
    t.Array(V1TopologySpreadConstraintSchema, {
      description:
        'TopologySpreadConstraints describes how a group of pods ought to spread across topology\ndomains. Scheduler will schedule pods in a way which abides by the constraints.\nAll topologySpreadConstraints are ANDed.\n+optional\n+patchMergeKey=topologyKey\n+patchStrategy=merge\n+listType=map\n+listMapKey=topologyKey\n+listMapKey=whenUnsatisfiable',
    }),
  ),
  volumes: t.Optional(
    t.Array(V1VolumeSchema, {
      description:
        'List of volumes that can be mounted by containers belonging to the pod.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes\n+optional\n+patchMergeKey=name\n+patchStrategy=merge,retainKeys\n+listType=map\n+listMapKey=name',
    }),
  ),
  workloadRef: t.Optional(V1WorkloadReferenceSchema),
})

export const V1PodTemplateSpecSchema = t.Object({
  metadata: t.Optional(V1ObjectMetaSchema),
  spec: t.Optional(V1PodSpecSchema),
})

export const V1DeploymentSpecSchema = t.Object({
  minReadySeconds: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Minimum number of seconds for which a newly created pod should be ready\nwithout any of its container crashing, for it to be considered available.\nDefaults to 0 (pod will be considered available as soon as it is ready)\n+optional',
    }),
  ),
  paused: t.Optional(
    t.Boolean({ description: 'Indicates that the deployment is paused.\n+optional' }),
  ),
  progressDeadlineSeconds: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The maximum time in seconds for a deployment to make progress before it\nis considered to be failed. The deployment controller will continue to\nprocess failed deployments and a condition with a ProgressDeadlineExceeded\nreason will be surfaced in the deployment status. Note that progress will\nnot be estimated during the time a deployment is paused. Defaults to 600s.',
    }),
  ),
  replicas: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Number of desired pods. This is a pointer to distinguish between explicit\nzero and not specified. Defaults to 1.\n+optional',
    }),
  ),
  revisionHistoryLimit: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The number of old ReplicaSets to retain to allow rollback.\nThis is a pointer to distinguish between explicit zero and not specified.\nDefaults to 10.\n+optional',
    }),
  ),
  selector: t.Optional(V1LabelSelectorSchema),
  strategy: t.Optional(V1DeploymentStrategySchema),
  template: t.Optional(V1PodTemplateSpecSchema),
})

export const V1DeploymentConditionTypeSchema = t.UnionEnum(
  ['Available', 'Progressing', 'ReplicaFailure'],
  { default: undefined },
)

export const V1DeploymentConditionSchema = t.Object({
  lastTransitionTime: t.Optional(
    t.String({ description: 'Last time the condition transitioned from one status to another.' }),
  ),
  lastUpdateTime: t.Optional(
    t.String({ description: 'The last time this condition was updated.' }),
  ),
  message: t.Optional(
    t.String({ description: 'A human readable message indicating details about the transition.' }),
  ),
  reason: t.Optional(t.String({ description: "The reason for the condition's last transition." })),
  status: t.Optional(K8sIoApiCoreV1ConditionStatusSchema),
  type: t.Optional(V1DeploymentConditionTypeSchema),
})

export const V1DeploymentStatusSchema = t.Object({
  availableReplicas: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Total number of available non-terminating pods (ready for at least minReadySeconds) targeted by this deployment.\n+optional',
    }),
  ),
  collisionCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Count of hash collisions for the Deployment. The Deployment controller uses this\nfield as a collision avoidance mechanism when it needs to create the name for the\nnewest ReplicaSet.\n+optional',
    }),
  ),
  conditions: t.Optional(
    t.Array(V1DeploymentConditionSchema, {
      description:
        "Represents the latest available observations of a deployment's current state.\n+patchMergeKey=type\n+patchStrategy=merge\n+listType=map\n+listMapKey=type",
    }),
  ),
  observedGeneration: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The generation observed by the deployment controller.\n+optional',
    }),
  ),
  readyReplicas: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Total number of non-terminating pods targeted by this Deployment with a Ready Condition.\n+optional',
    }),
  ),
  replicas: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Total number of non-terminating pods targeted by this deployment (their labels match the selector).\n+optional',
    }),
  ),
  terminatingReplicas: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Total number of terminating pods targeted by this deployment. Terminating pods have a non-null\n.metadata.deletionTimestamp and have not yet reached the Failed or Succeeded .status.phase.\n\nThis is a beta field and requires enabling DeploymentReplicaSetTerminatingReplicas feature (enabled by default).\n+optional',
    }),
  ),
  unavailableReplicas: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Total number of unavailable pods targeted by this deployment. This is the total number of\npods that are still required for the deployment to have 100% available capacity. They may\neither be pods that are running but not yet available or pods that still have not been created.\n+optional',
    }),
  ),
  updatedReplicas: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Total number of non-terminating pods targeted by this deployment that have the desired template spec.\n+optional',
    }),
  ),
})

export const V1DeploymentSchema = t.Object({
  apiVersion: t.Optional(
    t.String({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    }),
  ),
  metadata: t.Optional(V1ObjectMetaSchema),
  spec: t.Optional(V1DeploymentSpecSchema),
  status: t.Optional(V1DeploymentStatusSchema),
})

export const V1ListMetaSchema = t.Object({
  continue: t.Optional(
    t.String({
      description:
        'continue may be set if the user set a limit on the number of items returned, and indicates that\nthe server has more data available. The value is opaque and may be used to issue another request\nto the endpoint that served this list to retrieve the next set of available objects. Continuing a\nconsistent list may not be possible if the server configuration has changed or more than a few\nminutes have passed. The resourceVersion field returned when using this continue value will be\nidentical to the value in the first response, unless you have received this token from an error\nmessage.',
    }),
  ),
  remainingItemCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'remainingItemCount is the number of subsequent items in the list which are not included in this\nlist response. If the list request contained label or field selectors, then the number of\nremaining items is unknown and the field will be left unset and omitted during serialization.\nIf the list is complete (either because it is not chunking or because this is the last chunk),\nthen there are no more remaining items and this field will be left unset and omitted during\nserialization.\nServers older than v1.15 do not set this field.\nThe intended use of the remainingItemCount is *estimating* the size of a collection. Clients\nshould not rely on the remainingItemCount to be set or to be exact.\n+optional',
    }),
  ),
  resourceVersion: t.Optional(
    t.String({
      description:
        "String that identifies the server's internal version of this object that\ncan be used by clients to determine when objects have changed.\nValue must be treated as opaque by clients and passed unmodified back to the server.\nPopulated by the system.\nRead-only.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency\n+optional",
    }),
  ),
  selfLink: t.Optional(
    t.String({
      description:
        'Deprecated: selfLink is a legacy read-only field that is no longer populated by the system.\n+optional',
    }),
  ),
})

export const KubernetesKubernetesDeploymentListResponseSchema = t.Object({
  apiVersion: t.Optional(
    t.String({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    }),
  ),
  items: t.Optional(
    t.Array(V1DeploymentSchema, { description: 'Items is the list of Deployments.' }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    }),
  ),
  metadata: t.Optional(V1ListMetaSchema),
})

export const KubernetesKubernetesDeploymentResponseSchema = t.Object({
  apiVersion: t.Optional(
    t.String({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    }),
  ),
  metadata: t.Optional(V1ObjectMetaSchema),
  spec: t.Optional(V1DeploymentSpecSchema),
  status: t.Optional(V1DeploymentStatusSchema),
})

export const V1ConfigMapNodeConfigSourceSchema = t.Object({
  kubeletConfigKey: t.Optional(
    t.String({
      description:
        'KubeletConfigKey declares which key of the referenced ConfigMap corresponds to the KubeletConfiguration structure\nThis field is required in all cases.',
    }),
  ),
  name: t.Optional(
    t.String({
      description:
        'Name is the metadata.name of the referenced ConfigMap.\nThis field is required in all cases.',
    }),
  ),
  namespace: t.Optional(
    t.String({
      description:
        'Namespace is the metadata.namespace of the referenced ConfigMap.\nThis field is required in all cases.',
    }),
  ),
  resourceVersion: t.Optional(
    t.String({
      description:
        'ResourceVersion is the metadata.ResourceVersion of the referenced ConfigMap.\nThis field is forbidden in Node.Spec, and required in Node.Status.\n+optional',
    }),
  ),
  uid: t.Optional(
    t.String({
      description:
        'UID is the metadata.UID of the referenced ConfigMap.\nThis field is forbidden in Node.Spec, and required in Node.Status.\n+optional',
    }),
  ),
})

export const V1NodeConfigSourceSchema = t.Object({
  configMap: t.Optional(V1ConfigMapNodeConfigSourceSchema),
})

export const V1TaintSchema = t.Object({
  effect: t.Optional(V1TaintEffectSchema),
  key: t.Optional(t.String({ description: 'Required. The taint key to be applied to a node.' })),
  timeAdded: t.Optional(
    t.String({
      description: 'TimeAdded represents the time at which the taint was added.\n+optional',
    }),
  ),
  value: t.Optional(
    t.String({ description: 'The taint value corresponding to the taint key.\n+optional' }),
  ),
})

export const V1NodeSpecSchema = t.Object({
  configSource: t.Optional(V1NodeConfigSourceSchema),
  externalID: t.Optional(
    t.String({
      description:
        'Deprecated. Not all kubelets will set this field. Remove field after 1.13.\nsee: https://issues.k8s.io/61966\n+optional',
    }),
  ),
  podCIDR: t.Optional(
    t.String({
      description: 'PodCIDR represents the pod IP range assigned to the node.\n+optional',
    }),
  ),
  podCIDRs: t.Optional(
    t.Array(t.String(), {
      description:
        'podCIDRs represents the IP ranges assigned to the node for usage by Pods on that node. If this\nfield is specified, the 0th entry must match the podCIDR field. It may contain at most 1 value for\neach of IPv4 and IPv6.\n+optional\n+patchStrategy=merge\n+listType=set',
    }),
  ),
  providerID: t.Optional(
    t.String({
      description:
        'ID of the node assigned by the cloud provider in the format: <ProviderName>://<ProviderSpecificNodeID>\n+optional',
    }),
  ),
  taints: t.Optional(
    t.Array(V1TaintSchema, {
      description: "If specified, the node's taints.\n+optional\n+listType=atomic",
    }),
  ),
  unschedulable: t.Optional(
    t.Boolean({
      description:
        'Unschedulable controls node schedulability of new pods. By default, node is schedulable.\nMore info: https://kubernetes.io/docs/concepts/nodes/node/#manual-node-administration\n+optional',
    }),
  ),
})

export const V1NodeAddressTypeSchema = t.UnionEnum(
  ['Hostname', 'InternalIP', 'ExternalIP', 'InternalDNS', 'ExternalDNS'],
  { default: undefined },
)

export const V1NodeAddressSchema = t.Object({
  address: t.Optional(t.String({ description: 'The node address.' })),
  type: t.Optional(V1NodeAddressTypeSchema),
})

export const V1NodeConditionTypeSchema = t.UnionEnum(
  ['Ready', 'MemoryPressure', 'DiskPressure', 'PIDPressure', 'NetworkUnavailable'],
  { default: undefined },
)

export const V1NodeConditionSchema = t.Object({
  lastHeartbeatTime: t.Optional(
    t.String({ description: 'Last time we got an update on a given condition.\n+optional' }),
  ),
  lastTransitionTime: t.Optional(
    t.String({
      description: 'Last time the condition transit from one status to another.\n+optional',
    }),
  ),
  message: t.Optional(
    t.String({
      description: 'Human readable message indicating details about last transition.\n+optional',
    }),
  ),
  reason: t.Optional(
    t.String({ description: "(brief) reason for the condition's last transition.\n+optional" }),
  ),
  status: t.Optional(K8sIoApiCoreV1ConditionStatusSchema),
  type: t.Optional(V1NodeConditionTypeSchema),
})

export const V1NodeConfigStatusSchema = t.Object({
  active: t.Optional(V1NodeConfigSourceSchema),
  assigned: t.Optional(V1NodeConfigSourceSchema),
  error: t.Optional(
    t.String({
      description:
        'Error describes any problems reconciling the Spec.ConfigSource to the Active config.\nErrors may occur, for example, attempting to checkpoint Spec.ConfigSource to the local Assigned\nrecord, attempting to checkpoint the payload associated with Spec.ConfigSource, attempting\nto load or validate the Assigned config, etc.\nErrors may occur at different points while syncing config. Earlier errors (e.g. download or\ncheckpointing errors) will not result in a rollback to LastKnownGood, and may resolve across\nKubelet retries. Later errors (e.g. loading or validating a checkpointed config) will result in\na rollback to LastKnownGood. In the latter case, it is usually possible to resolve the error\nby fixing the config assigned in Spec.ConfigSource.\nYou can find additional information for debugging by searching the error message in the Kubelet log.\nError is a human-readable description of the error state; machines can check whether or not Error\nis empty, but should not rely on the stability of the Error text across Kubelet versions.\n+optional',
    }),
  ),
  lastKnownGood: t.Optional(V1NodeConfigSourceSchema),
})

export const V1DaemonEndpointSchema = t.Object({
  Port: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Port number of the given endpoint.' }),
  ),
})

export const V1NodeDaemonEndpointsSchema = t.Object({
  kubeletEndpoint: t.Optional(V1DaemonEndpointSchema),
})

export const V1NodeFeaturesSchema = t.Object({
  supplementalGroupsPolicy: t.Optional(
    t.Boolean({
      description:
        'SupplementalGroupsPolicy is set to true if the runtime supports SupplementalGroupsPolicy and ContainerUser.\n+optional',
    }),
  ),
})

export const V1ContainerImageSchema = t.Object({
  names: t.Optional(
    t.Array(t.String(), {
      description:
        'Names by which this image is known.\ne.g. ["kubernetes.example/hyperkube:v1.0.7", "cloud-vendor.registry.example/cloud-vendor/hyperkube:v1.0.7"]\n+optional\n+listType=atomic',
    }),
  ),
  sizeBytes: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The size of the image in bytes.\n+optional',
    }),
  ),
})

export const V1NodeSwapStatusSchema = t.Object({
  capacity: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Total amount of swap memory in bytes.\n+optional',
    }),
  ),
})

export const V1NodeSystemInfoSchema = t.Object({
  architecture: t.Optional(t.String({ description: 'The Architecture reported by the node' })),
  bootID: t.Optional(t.String({ description: 'Boot ID reported by the node.' })),
  containerRuntimeVersion: t.Optional(
    t.String({
      description:
        'ContainerRuntime Version reported by the node through runtime remote API (e.g. containerd://1.4.2).',
    }),
  ),
  kernelVersion: t.Optional(
    t.String({
      description:
        "Kernel Version reported by the node from 'uname -r' (e.g. 3.16.0-0.bpo.4-amd64).",
    }),
  ),
  kubeProxyVersion: t.Optional(
    t.String({ description: 'Deprecated: KubeProxy Version reported by the node.' }),
  ),
  kubeletVersion: t.Optional(t.String({ description: 'Kubelet Version reported by the node.' })),
  machineID: t.Optional(
    t.String({
      description:
        'MachineID reported by the node. For unique machine identification\nin the cluster this field is preferred. Learn more from man(5)\nmachine-id: http://man7.org/linux/man-pages/man5/machine-id.5.html',
    }),
  ),
  operatingSystem: t.Optional(
    t.String({ description: 'The Operating System reported by the node' }),
  ),
  osImage: t.Optional(
    t.String({
      description:
        'OS Image reported by the node from /etc/os-release (e.g. Debian GNU/Linux 7 (wheezy)).',
    }),
  ),
  swap: t.Optional(V1NodeSwapStatusSchema),
  systemUUID: t.Optional(
    t.String({
      description:
        'SystemUUID reported by the node. For unique machine identification\nMachineID is preferred. This field is specific to Red Hat hosts\nhttps://access.redhat.com/documentation/en-us/red_hat_subscription_management/1/html/rhsm/uuid',
    }),
  ),
})

export const V1NodePhaseSchema = t.UnionEnum(['Pending', 'Running', 'Terminated'], {
  default: undefined,
})

export const V1NodeRuntimeHandlerFeaturesSchema = t.Object({
  recursiveReadOnlyMounts: t.Optional(
    t.Boolean({
      description:
        'RecursiveReadOnlyMounts is set to true if the runtime handler supports RecursiveReadOnlyMounts.\n+optional',
    }),
  ),
  userNamespaces: t.Optional(
    t.Boolean({
      description:
        'UserNamespaces is set to true if the runtime handler supports UserNamespaces, including for volumes.\n+featureGate=UserNamespacesSupport\n+optional',
    }),
  ),
})

export const V1NodeRuntimeHandlerSchema = t.Object({
  features: t.Optional(V1NodeRuntimeHandlerFeaturesSchema),
  name: t.Optional(
    t.String({
      description: 'Runtime handler name.\nEmpty for the default runtime handler.\n+optional',
    }),
  ),
})

export const V1AttachedVolumeSchema = t.Object({
  devicePath: t.Optional(
    t.String({
      description: 'DevicePath represents the device path where the volume should be available',
    }),
  ),
  name: t.Optional(t.String({ description: 'Name of the attached volume' })),
})

export const V1NodeStatusSchema = t.Object({
  addresses: t.Optional(
    t.Array(V1NodeAddressSchema, {
      description:
        "List of addresses reachable to the node.\nQueried from cloud provider, if available.\nMore info: https://kubernetes.io/docs/reference/node/node-status/#addresses\nNote: This field is declared as mergeable, but the merge key is not sufficiently\nunique, which can cause data corruption when it is merged. Callers should instead\nuse a full-replacement patch. See https://pr.k8s.io/79391 for an example.\nConsumers should assume that addresses can change during the\nlifetime of a Node. However, there are some exceptions where this may not\nbe possible, such as Pods that inherit a Node's address in its own status or\nconsumers of the downward API (status.hostIP).\n+optional\n+patchMergeKey=type\n+patchStrategy=merge\n+listType=map\n+listMapKey=type",
    }),
  ),
  allocatable: t.Optional(V1ResourceListSchema),
  capacity: t.Optional(V1ResourceListSchema),
  conditions: t.Optional(
    t.Array(V1NodeConditionSchema, {
      description:
        'Conditions is an array of current observed node conditions.\nMore info: https://kubernetes.io/docs/reference/node/node-status/#condition\n+optional\n+patchMergeKey=type\n+patchStrategy=merge\n+listType=map\n+listMapKey=type',
    }),
  ),
  config: t.Optional(V1NodeConfigStatusSchema),
  daemonEndpoints: t.Optional(V1NodeDaemonEndpointsSchema),
  declaredFeatures: t.Optional(
    t.Array(t.String(), {
      description:
        'DeclaredFeatures represents the features related to feature gates that are declared by the node.\n+featureGate=NodeDeclaredFeatures\n+optional\n+listType=atomic',
    }),
  ),
  features: t.Optional(V1NodeFeaturesSchema),
  images: t.Optional(
    t.Array(V1ContainerImageSchema, {
      description: 'List of container images on this node\n+optional\n+listType=atomic',
    }),
  ),
  nodeInfo: t.Optional(V1NodeSystemInfoSchema),
  phase: t.Optional(V1NodePhaseSchema),
  runtimeHandlers: t.Optional(
    t.Array(V1NodeRuntimeHandlerSchema, {
      description:
        'The available runtime handlers.\n+featureGate=UserNamespacesSupport\n+optional\n+listType=atomic',
    }),
  ),
  volumesAttached: t.Optional(
    t.Array(V1AttachedVolumeSchema, {
      description: 'List of volumes that are attached to the node.\n+optional\n+listType=atomic',
    }),
  ),
  volumesInUse: t.Optional(
    t.Array(t.String(), {
      description:
        'List of attachable volumes in use (mounted) by the node.\n+optional\n+listType=atomic',
    }),
  ),
})

export const KubernetesKubernetesNodeResponseSchema = t.Object({
  apiVersion: t.Optional(
    t.String({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    }),
  ),
  metadata: t.Optional(V1ObjectMetaSchema),
  spec: t.Optional(V1NodeSpecSchema),
  status: t.Optional(V1NodeStatusSchema),
})

export const V1PodConditionSchema = t.Object({
  lastProbeTime: t.Optional(
    t.String({ description: 'Last time we probed the condition.\n+optional' }),
  ),
  lastTransitionTime: t.Optional(
    t.String({
      description: 'Last time the condition transitioned from one status to another.\n+optional',
    }),
  ),
  message: t.Optional(
    t.String({
      description: 'Human-readable message indicating details about last transition.\n+optional',
    }),
  ),
  observedGeneration: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'If set, this represents the .metadata.generation that the pod condition was set based upon.\nThe PodObservedGenerationTracking feature gate must be enabled to use this field.\n+featureGate=PodObservedGenerationTracking\n+optional',
    }),
  ),
  reason: t.Optional(
    t.String({
      description:
        "Unique, one-word, CamelCase reason for the condition's last transition.\n+optional",
    }),
  ),
  status: t.Optional(K8sIoApiCoreV1ConditionStatusSchema),
  type: t.Optional(V1PodConditionTypeSchema),
})

export const V1ResourceHealthStatusSchema = t.UnionEnum(['Healthy', 'Unhealthy', 'Unknown'], {
  default: undefined,
})

export const V1ResourceHealthSchema = t.Object({
  health: t.Optional(V1ResourceHealthStatusSchema),
  resourceID: t.Optional(
    t.String({
      description:
        'ResourceID is the unique identifier of the resource. See the ResourceID type for more information.',
    }),
  ),
})

export const V1ResourceStatusSchema = t.Object({
  name: t.Optional(V1ResourceNameSchema),
  resources: t.Optional(
    t.Array(V1ResourceHealthSchema, {
      description:
        'List of unique resources health. Each element in the list contains an unique resource ID and its health.\nAt a minimum, for the lifetime of a Pod, resource ID must uniquely identify the resource allocated to the Pod on the Node.\nIf other Pod on the same Node reports the status with the same resource ID, it must be the same resource they share.\nSee ResourceID type definition for a specific format it has in various use cases.\n+listType=map\n+listMapKey=resourceID',
    }),
  ),
})

export const V1ContainerStateRunningSchema = t.Object({
  startedAt: t.Optional(
    t.String({ description: 'Time at which the container was last (re-)started\n+optional' }),
  ),
})

export const V1ContainerStateTerminatedSchema = t.Object({
  containerID: t.Optional(
    t.String({ description: "Container's ID in the format '<type>://<container_id>'\n+optional" }),
  ),
  exitCode: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Exit status from the last termination of the container',
    }),
  ),
  finishedAt: t.Optional(
    t.String({ description: 'Time at which the container last terminated\n+optional' }),
  ),
  message: t.Optional(
    t.String({ description: 'Message regarding the last termination of the container\n+optional' }),
  ),
  reason: t.Optional(
    t.String({
      description: '(brief) reason from the last termination of the container\n+optional',
    }),
  ),
  signal: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Signal from the last termination of the container\n+optional',
    }),
  ),
  startedAt: t.Optional(
    t.String({
      description: 'Time at which previous execution of the container started\n+optional',
    }),
  ),
})

export const V1ContainerStateWaitingSchema = t.Object({
  message: t.Optional(
    t.String({ description: 'Message regarding why the container is not yet running.\n+optional' }),
  ),
  reason: t.Optional(
    t.String({ description: '(brief) reason the container is not yet running.\n+optional' }),
  ),
})

export const V1ContainerStateSchema = t.Object({
  running: t.Optional(V1ContainerStateRunningSchema),
  terminated: t.Optional(V1ContainerStateTerminatedSchema),
  waiting: t.Optional(V1ContainerStateWaitingSchema),
})

export const V1LinuxContainerUserSchema = t.Object({
  gid: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'GID is the primary gid initially attached to the first process in the container',
    }),
  ),
  supplementalGroups: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description:
        'SupplementalGroups are the supplemental groups initially attached to the first process in the container\n+optional\n+listType=atomic',
    }),
  ),
  uid: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'UID is the primary uid initially attached to the first process in the container',
    }),
  ),
})

export const V1ContainerUserSchema = t.Object({ linux: t.Optional(V1LinuxContainerUserSchema) })

export const V1VolumeMountStatusSchema = t.Object({
  mountPath: t.Optional(
    t.String({ description: 'MountPath corresponds to the original VolumeMount.' }),
  ),
  name: t.Optional(
    t.String({ description: 'Name corresponds to the name of the original VolumeMount.' }),
  ),
  readOnly: t.Optional(
    t.Boolean({ description: 'ReadOnly corresponds to the original VolumeMount.\n+optional' }),
  ),
  recursiveReadOnly: t.Optional(V1RecursiveReadOnlyModeSchema),
})

export const V1ContainerStatusSchema = t.Object({
  allocatedResources: t.Optional(V1ResourceListSchema),
  allocatedResourcesStatus: t.Optional(
    t.Array(V1ResourceStatusSchema, {
      description:
        'AllocatedResourcesStatus represents the status of various resources\nallocated for this Pod.\n+featureGate=ResourceHealthStatus\n+optional\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name',
    }),
  ),
  containerID: t.Optional(
    t.String({
      description:
        'ContainerID is the ID of the container in the format \'<type>://<container_id>\'.\nWhere type is a container runtime identifier, returned from Version call of CRI API\n(for example "containerd").\n+optional',
    }),
  ),
  image: t.Optional(
    t.String({
      description:
        'Image is the name of container image that the container is running.\nThe container image may not match the image used in the PodSpec,\nas it may have been resolved by the runtime.\nMore info: https://kubernetes.io/docs/concepts/containers/images.',
    }),
  ),
  imageID: t.Optional(
    t.String({
      description:
        "ImageID is the image ID of the container's image. The image ID may not\nmatch the image ID of the image used in the PodSpec, as it may have been\nresolved by the runtime.",
    }),
  ),
  lastState: t.Optional(V1ContainerStateSchema),
  name: t.Optional(
    t.String({
      description:
        'Name is a DNS_LABEL representing the unique name of the container.\nEach container in a pod must have a unique name across all container types.\nCannot be updated.',
    }),
  ),
  ready: t.Optional(
    t.Boolean({
      description:
        'Ready specifies whether the container is currently passing its readiness check.\nThe value will change as readiness probes keep executing. If no readiness\nprobes are specified, this field defaults to true once the container is\nfully started (see Started field).\n\nThe value is typically used to determine whether a container is ready to\naccept traffic.',
    }),
  ),
  resources: t.Optional(V1ResourceRequirementsSchema),
  restartCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'RestartCount holds the number of times the container has been restarted.\nKubelet makes an effort to always increment the value, but there\nare cases when the state may be lost due to node restarts and then the value\nmay be reset to 0. The value is never negative.',
    }),
  ),
  started: t.Optional(
    t.Boolean({
      description:
        'Started indicates whether the container has finished its postStart lifecycle hook\nand passed its startup probe.\nInitialized as false, becomes true after startupProbe is considered\nsuccessful. Resets to false when the container is restarted, or if kubelet\nloses state temporarily. In both cases, startup probes will run again.\nIs always true when no startupProbe is defined and container is running and\nhas passed the postStart lifecycle hook. The null value must be treated the\nsame as false.\n+optional',
    }),
  ),
  state: t.Optional(V1ContainerStateSchema),
  stopSignal: t.Optional(V1SignalSchema),
  user: t.Optional(V1ContainerUserSchema),
  volumeMounts: t.Optional(
    t.Array(V1VolumeMountStatusSchema, {
      description:
        'Status of volume mounts.\n+optional\n+patchMergeKey=mountPath\n+patchStrategy=merge\n+listType=map\n+listMapKey=mountPath',
    }),
  ),
})

export const V1ContainerExtendedResourceRequestSchema = t.Object({
  containerName: t.Optional(
    t.String({ description: 'The name of the container requesting resources.' }),
  ),
  requestName: t.Optional(
    t.String({
      description:
        'The name of the request in the special ResourceClaim which corresponds to the extended resource.',
    }),
  ),
  resourceName: t.Optional(
    t.String({
      description: 'The name of the extended resource in that container which gets backed by DRA.',
    }),
  ),
})

export const V1PodExtendedResourceClaimStatusSchema = t.Object({
  requestMappings: t.Optional(
    t.Array(V1ContainerExtendedResourceRequestSchema, {
      description:
        'RequestMappings identifies the mapping of <container, extended resource backed by DRA> to  device request\nin the generated ResourceClaim.\n+listType=atomic',
    }),
  ),
  resourceClaimName: t.Optional(
    t.String({
      description:
        'ResourceClaimName is the name of the ResourceClaim that was\ngenerated for the Pod in the namespace of the Pod.',
    }),
  ),
})

export const V1HostIPSchema = t.Object({
  ip: t.Optional(t.String({ description: 'IP is the IP address assigned to the host\n+required' })),
})

export const V1PodPhaseSchema = t.UnionEnum(
  ['Pending', 'Running', 'Succeeded', 'Failed', 'Unknown'],
  { default: undefined },
)

export const V1PodIPSchema = t.Object({
  ip: t.Optional(t.String({ description: 'IP is the IP address assigned to the pod\n+required' })),
})

export const V1PodQOSClassSchema = t.UnionEnum(['Guaranteed', 'Burstable', 'BestEffort'], {
  default: undefined,
})

export const V1PodResizeStatusSchema = t.UnionEnum(['InProgress', 'Deferred', 'Infeasible'], {
  default: undefined,
})

export const V1PodResourceClaimStatusSchema = t.Object({
  name: t.Optional(
    t.String({
      description:
        'Name uniquely identifies this resource claim inside the pod.\nThis must match the name of an entry in pod.spec.resourceClaims,\nwhich implies that the string must be a DNS_LABEL.',
    }),
  ),
  resourceClaimName: t.Optional(
    t.String({
      description:
        'ResourceClaimName is the name of the ResourceClaim that was\ngenerated for the Pod in the namespace of the Pod. If this is\nunset, then generating a ResourceClaim was not necessary. The\npod.spec.resourceClaims entry can be ignored in this case.\n\n+optional',
    }),
  ),
})

export const V1PodStatusSchema = t.Object({
  allocatedResources: t.Optional(V1ResourceListSchema),
  conditions: t.Optional(
    t.Array(V1PodConditionSchema, {
      description:
        'Current service state of pod.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-conditions\n+optional\n+patchMergeKey=type\n+patchStrategy=merge\n+listType=map\n+listMapKey=type',
    }),
  ),
  containerStatuses: t.Optional(
    t.Array(V1ContainerStatusSchema, {
      description:
        'Statuses of containers in this pod.\nEach container in the pod should have at most one status in this list,\nand all statuses should be for containers in the pod.\nHowever this is not enforced.\nIf a status for a non-existent container is present in the list, or the list has duplicate names,\nthe behavior of various Kubernetes components is not defined and those statuses might be\nignored.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-and-container-status\n+optional\n+listType=atomic',
    }),
  ),
  ephemeralContainerStatuses: t.Optional(
    t.Array(V1ContainerStatusSchema, {
      description:
        'Statuses for any ephemeral containers that have run in this pod.\nEach ephemeral container in the pod should have at most one status in this list,\nand all statuses should be for containers in the pod.\nHowever this is not enforced.\nIf a status for a non-existent container is present in the list, or the list has duplicate names,\nthe behavior of various Kubernetes components is not defined and those statuses might be\nignored.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-and-container-status\n+optional\n+listType=atomic',
    }),
  ),
  extendedResourceClaimStatus: t.Optional(V1PodExtendedResourceClaimStatusSchema),
  hostIP: t.Optional(
    t.String({
      description:
        'hostIP holds the IP address of the host to which the pod is assigned. Empty if the pod has not started yet.\nA pod can be assigned to a node that has a problem in kubelet which in turns mean that HostIP will\nnot be updated even if there is a node is assigned to pod\n+optional',
    }),
  ),
  hostIPs: t.Optional(
    t.Array(V1HostIPSchema, {
      description:
        'hostIPs holds the IP addresses allocated to the host. If this field is specified, the first entry must\nmatch the hostIP field. This list is empty if the pod has not started yet.\nA pod can be assigned to a node that has a problem in kubelet which in turns means that HostIPs will\nnot be updated even if there is a node is assigned to this pod.\n+optional\n+patchStrategy=merge\n+patchMergeKey=ip\n+listType=atomic',
    }),
  ),
  initContainerStatuses: t.Optional(
    t.Array(V1ContainerStatusSchema, {
      description:
        'Statuses of init containers in this pod. The most recent successful non-restartable\ninit container will have ready = true, the most recently started container will have\nstartTime set.\nEach init container in the pod should have at most one status in this list,\nand all statuses should be for containers in the pod.\nHowever this is not enforced.\nIf a status for a non-existent container is present in the list, or the list has duplicate names,\nthe behavior of various Kubernetes components is not defined and those statuses might be\nignored.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/#pod-and-container-status\n+listType=atomic',
    }),
  ),
  message: t.Optional(
    t.String({
      description:
        'A human readable message indicating details about why the pod is in this condition.\n+optional',
    }),
  ),
  nominatedNodeName: t.Optional(
    t.String({
      description:
        'nominatedNodeName is set only when this pod preempts other pods on the node, but it cannot be\nscheduled right away as preemption victims receive their graceful termination periods.\nThis field does not guarantee that the pod will be scheduled on this node. Scheduler may decide\nto place the pod elsewhere if other nodes become available sooner. Scheduler may also decide to\ngive the resources on this node to a higher priority pod that is created after preemption.\nAs a result, this field may be different than PodSpec.nodeName when the pod is\nscheduled.\n+optional',
    }),
  ),
  observedGeneration: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'If set, this represents the .metadata.generation that the pod status was set based upon.\nThe PodObservedGenerationTracking feature gate must be enabled to use this field.\n+featureGate=PodObservedGenerationTracking\n+optional',
    }),
  ),
  phase: t.Optional(V1PodPhaseSchema),
  podIP: t.Optional(
    t.String({
      description:
        'podIP address allocated to the pod. Routable at least within the cluster.\nEmpty if not yet allocated.\n+optional',
    }),
  ),
  podIPs: t.Optional(
    t.Array(V1PodIPSchema, {
      description:
        'podIPs holds the IP addresses allocated to the pod. If this field is specified, the 0th entry must\nmatch the podIP field. Pods may be allocated at most 1 value for each of IPv4 and IPv6. This list\nis empty if no IPs have been allocated yet.\n+optional\n+patchStrategy=merge\n+patchMergeKey=ip\n+listType=map\n+listMapKey=ip',
    }),
  ),
  qosClass: t.Optional(V1PodQOSClassSchema),
  reason: t.Optional(
    t.String({
      description:
        "A brief CamelCase message indicating details about why the pod is in this state.\ne.g. 'Evicted'\n+optional",
    }),
  ),
  resize: t.Optional(V1PodResizeStatusSchema),
  resourceClaimStatuses: t.Optional(
    t.Array(V1PodResourceClaimStatusSchema, {
      description:
        'Status of resource claims.\n+patchMergeKey=name\n+patchStrategy=merge,retainKeys\n+listType=map\n+listMapKey=name\n+featureGate=DynamicResourceAllocation\n+optional',
    }),
  ),
  resources: t.Optional(V1ResourceRequirementsSchema),
  startTime: t.Optional(
    t.String({
      description:
        'RFC 3339 date and time at which the object was acknowledged by the Kubelet.\nThis is before the Kubelet pulled the container image(s) for the pod.\n+optional',
    }),
  ),
})

export const V1PodSchema = t.Object({
  apiVersion: t.Optional(
    t.String({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    }),
  ),
  metadata: t.Optional(V1ObjectMetaSchema),
  spec: t.Optional(V1PodSpecSchema),
  status: t.Optional(V1PodStatusSchema),
})

export const KubernetesKubernetesPodListResponseSchema = t.Object({
  apiVersion: t.Optional(
    t.String({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    }),
  ),
  items: t.Optional(
    t.Array(V1PodSchema, {
      description:
        'List of pods.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    }),
  ),
  metadata: t.Optional(V1ListMetaSchema),
})

export const V1ReplicaSetSpecSchema = t.Object({
  minReadySeconds: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Minimum number of seconds for which a newly created pod should be ready\nwithout any of its container crashing, for it to be considered available.\nDefaults to 0 (pod will be considered available as soon as it is ready)\n+optional',
    }),
  ),
  replicas: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Replicas is the number of desired pods.\nThis is a pointer to distinguish between explicit zero and unspecified.\nDefaults to 1.\nMore info: https://kubernetes.io/docs/concepts/workloads/controllers/replicaset\n+optional',
    }),
  ),
  selector: t.Optional(V1LabelSelectorSchema),
  template: t.Optional(V1PodTemplateSpecSchema),
})

export const V1ReplicaSetConditionTypeSchema = t.Literal('ReplicaFailure')

export const V1ReplicaSetConditionSchema = t.Object({
  lastTransitionTime: t.Optional(
    t.String({
      description:
        'The last time the condition transitioned from one status to another.\n+optional',
    }),
  ),
  message: t.Optional(
    t.String({
      description: 'A human readable message indicating details about the transition.\n+optional',
    }),
  ),
  reason: t.Optional(
    t.String({ description: "The reason for the condition's last transition.\n+optional" }),
  ),
  status: t.Optional(K8sIoApiCoreV1ConditionStatusSchema),
  type: t.Optional(V1ReplicaSetConditionTypeSchema),
})

export const V1ReplicaSetStatusSchema = t.Object({
  availableReplicas: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The number of available non-terminating pods (ready for at least minReadySeconds) for this replica set.\n+optional',
    }),
  ),
  conditions: t.Optional(
    t.Array(V1ReplicaSetConditionSchema, {
      description:
        "Represents the latest available observations of a replica set's current state.\n+optional\n+patchMergeKey=type\n+patchStrategy=merge\n+listType=map\n+listMapKey=type",
    }),
  ),
  fullyLabeledReplicas: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The number of non-terminating pods that have labels matching the labels of the pod template of the replicaset.\n+optional',
    }),
  ),
  observedGeneration: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'ObservedGeneration reflects the generation of the most recently observed ReplicaSet.\n+optional',
    }),
  ),
  readyReplicas: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The number of non-terminating pods targeted by this ReplicaSet with a Ready Condition.\n+optional',
    }),
  ),
  replicas: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Replicas is the most recently observed number of non-terminating pods.\nMore info: https://kubernetes.io/docs/concepts/workloads/controllers/replicaset',
    }),
  ),
  terminatingReplicas: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The number of terminating pods for this replica set. Terminating pods have a non-null .metadata.deletionTimestamp\nand have not yet reached the Failed or Succeeded .status.phase.\n\nThis is a beta field and requires enabling DeploymentReplicaSetTerminatingReplicas feature (enabled by default).\n+optional',
    }),
  ),
})

export const V1ReplicaSetSchema = t.Object({
  apiVersion: t.Optional(
    t.String({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    }),
  ),
  metadata: t.Optional(V1ObjectMetaSchema),
  spec: t.Optional(V1ReplicaSetSpecSchema),
  status: t.Optional(V1ReplicaSetStatusSchema),
})

export const KubernetesKubernetesReplicaSetListResponseSchema = t.Object({
  apiVersion: t.Optional(
    t.String({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    }),
  ),
  items: t.Optional(
    t.Array(V1ReplicaSetSchema, {
      description:
        'List of ReplicaSets.\nMore info: https://kubernetes.io/docs/concepts/workloads/controllers/replicaset',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    }),
  ),
  metadata: t.Optional(V1ListMetaSchema),
})

export const V1ScopeSelectorOperatorSchema = t.UnionEnum(
  ['In', 'NotIn', 'Exists', 'DoesNotExist'],
  { default: undefined },
)

export const V1ResourceQuotaScopeSchema = t.UnionEnum(
  [
    'Terminating',
    'NotTerminating',
    'BestEffort',
    'NotBestEffort',
    'PriorityClass',
    'CrossNamespacePodAffinity',
    'VolumeAttributesClass',
  ],
  { default: undefined },
)

export const V1ScopedResourceSelectorRequirementSchema = t.Object({
  operator: t.Optional(V1ScopeSelectorOperatorSchema),
  scopeName: t.Optional(V1ResourceQuotaScopeSchema),
  values: t.Optional(
    t.Array(t.String(), {
      description:
        'An array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty.\nThis array is replaced during a strategic merge patch.\n+optional\n+listType=atomic',
    }),
  ),
})

export const V1ScopeSelectorSchema = t.Object({
  matchExpressions: t.Optional(
    t.Array(V1ScopedResourceSelectorRequirementSchema, {
      description:
        'A list of scope selector requirements by scope of the resources.\n+optional\n+listType=atomic',
    }),
  ),
})

export const V1ResourceQuotaSpecSchema = t.Object({
  hard: t.Optional(V1ResourceListSchema),
  scopeSelector: t.Optional(V1ScopeSelectorSchema),
  scopes: t.Optional(
    t.Array(V1ResourceQuotaScopeSchema, {
      description:
        'A collection of filters that must match each object tracked by a quota.\nIf not specified, the quota matches all objects.\n+optional\n+listType=atomic',
    }),
  ),
})

export const V1ResourceQuotaStatusSchema = t.Object({
  hard: t.Optional(V1ResourceListSchema),
  used: t.Optional(V1ResourceListSchema),
})

export const V1ResourceQuotaSchema = t.Object({
  apiVersion: t.Optional(
    t.String({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    }),
  ),
  metadata: t.Optional(V1ObjectMetaSchema),
  spec: t.Optional(V1ResourceQuotaSpecSchema),
  status: t.Optional(V1ResourceQuotaStatusSchema),
})

export const KubernetesKubernetesResourceQuotaListResponseSchema = t.Object({
  apiVersion: t.Optional(
    t.String({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    }),
  ),
  items: t.Optional(
    t.Array(V1ResourceQuotaSchema, {
      description:
        'Items is a list of ResourceQuota objects.\nMore info: https://kubernetes.io/docs/concepts/policy/resource-quotas/',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    }),
  ),
  metadata: t.Optional(V1ListMetaSchema),
})

export const KubernetesDescribeResourceResponseSchema = t.Object({
  describe: t.Optional(t.String()),
})

export const KubernetesDrainNodePayloadSchema = t.Object({
  DeleteEmptyDirData: t.Optional(
    t.Boolean({
      example: true,
      description:
        'DeleteEmptyDirData allows eviction of pods using emptyDir volumes, whose data is lost once the pod is deleted.',
    }),
  ),
  DisableEviction: t.Optional(
    t.Boolean({
      example: false,
      description:
        'DisableEviction forces the use of direct pod deletion instead of the eviction API, ignoring any configured PodDisruptionBudgets.',
    }),
  ),
  Force: t.Optional(
    t.Boolean({
      example: false,
      description: 'Force allows deletion of standalone pods not managed by a controller.',
    }),
  ),
  GracePeriodSeconds: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: -1,
      description:
        "GracePeriodSeconds overrides each pod's termination grace period. -1 uses the pod's own grace period.",
    }),
  ),
  IgnoreDaemonSets: t.Optional(
    t.Boolean({
      example: true,
      description:
        'IgnoreDaemonSets skips DaemonSet-managed pods, which would otherwise block the drain.',
    }),
  ),
  TimeoutSeconds: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 60,
      description:
        'TimeoutSeconds is the overall time to wait for the drain to complete. Defaults to 60 when omitted.',
    }),
  ),
})

export const KubernetesKubernetesVersionResponseSchema = t.Object({
  buildDate: t.Optional(t.String()),
  compiler: t.Optional(t.String()),
  emulationMajor: t.Optional(
    t.String({ description: 'EmulationMajor is the major version of the emulation version' }),
  ),
  emulationMinor: t.Optional(
    t.String({ description: 'EmulationMinor is the minor version of the emulation version' }),
  ),
  gitCommit: t.Optional(t.String()),
  gitTreeState: t.Optional(t.String()),
  gitVersion: t.Optional(t.String()),
  goVersion: t.Optional(t.String()),
  major: t.Optional(t.String({ description: 'Major is the major version of the binary version' })),
  minCompatibilityMajor: t.Optional(
    t.String({
      description:
        'MinCompatibilityMajor is the major version of the minimum compatibility version',
    }),
  ),
  minCompatibilityMinor: t.Optional(
    t.String({
      description:
        'MinCompatibilityMinor is the minor version of the minimum compatibility version',
    }),
  ),
  minor: t.Optional(t.String({ description: 'Minor is the minor version of the binary version' })),
  platform: t.Optional(t.String()),
  supportsPodRestart: t.Optional(
    t.Boolean({
      description:
        'SupportsPodRestart is true when the cluster exposes the `pods/restart`\nsubresource via API discovery — i.e. the feature gate is enabled and\nthe cluster version is recent enough. This is the authoritative\nsignal for whether Portainer can call the pod-restart endpoint, and\nis preferred over a raw Kubernetes-version comparison.',
    }),
  ),
})

export const KubernetesManifestDryRunPayloadSchema = t.Object({
  manifests: t.Optional(
    t.Array(t.String(), {
      example: ['apiVersion: v1\nkind: ConfigMap\nmetadata:\n  name: app-config'],
      description:
        'The manifests to validate. Each entry may hold several YAML documents separated by "---".',
    }),
  ),
  namespace: t.Optional(
    t.String({
      example: 'default',
      description:
        'The namespace applied to namespaced resources that do not declare one. A resource declaring a different namespace is rejected.',
    }),
  ),
})

export const KubernetesManifestDryRunResultSchema = t.Object({
  documentIndex: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description:
        'The zero-based position of the document among the non-empty documents of all manifests. It identifies a document rejected before its resource could be named, such as malformed YAML.',
    }),
  ),
  kind: t.Optional(t.String({ example: 'ConfigMap' })),
  message: t.Optional(
    t.String({
      description: 'The reason the resource was rejected. Empty when the resource passed.',
    }),
  ),
  name: t.Optional(t.String({ example: 'app-config' })),
  namespace: t.Optional(t.String({ example: 'default' })),
  status: t.Optional(t.String({ example: 'pass', description: 'Either "pass" or "fail".' })),
})

export const KubernetesManifestDryRunResponseSchema = t.Object({
  results: t.Optional(t.Array(KubernetesManifestDryRunResultSchema)),
})

export const KubernetesNamespacesToggleSystemPayloadSchema = t.Object({
  System: t.Optional(
    t.Boolean({
      example: true,
      description: 'Toggle the system state of this namespace to true or false',
    }),
  ),
})

export const PortainerLDAPGroupSearchSettingsSchema = t.Object({
  GroupAttribute: t.Optional(
    t.String({
      example: 'member',
      description: 'LDAP attribute which denotes the group membership',
    }),
  ),
  GroupBaseDN: t.Optional(
    t.String({
      example: 'dc=ldap,dc=domain,dc=tld',
      description:
        'The distinguished name of the element from which the LDAP server will search for groups',
    }),
  ),
  GroupFilter: t.Optional(
    t.String({
      example: '(objectClass=account',
      description: 'The LDAP search filter used to select group elements, optional',
    }),
  ),
})

export const PortainerLDAPSearchSettingsSchema = t.Object({
  BaseDN: t.Optional(
    t.String({
      example: 'dc=ldap,dc=domain,dc=tld',
      description:
        'The distinguished name of the element from which the LDAP server will search for users',
    }),
  ),
  Filter: t.Optional(
    t.String({
      example: '(objectClass=account)',
      description: 'Optional LDAP search filter used to select user elements',
    }),
  ),
  UserNameAttribute: t.Optional(
    t.String({ example: 'uid', description: 'LDAP attribute which denotes the username' }),
  ),
})

export const PortainerTLSConfigurationSchema = t.Object({
  TLS: t.Boolean({ example: true, description: 'Use TLS' }),
  TLSCACert: t.Optional(
    t.String({ example: '/data/tls/ca.pem', description: 'Path to the TLS CA certificate file' }),
  ),
  TLSCert: t.Optional(
    t.String({
      example: '/data/tls/cert.pem',
      description: 'Path to the TLS client certificate file',
    }),
  ),
  TLSKey: t.Optional(
    t.String({ example: '/data/tls/key.pem', description: 'Path to the TLS client key file' }),
  ),
  TLSSkipVerify: t.Boolean({
    example: false,
    description: 'Skip the verification of the server TLS certificate',
  }),
})

export const PortainerLDAPSettingsSchema = t.Object({
  AnonymousMode: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Enable this option if the server is configured for Anonymous access. When enabled, ReaderDN and Password will not be used',
    }),
  ),
  AutoCreateUsers: t.Optional(
    t.Boolean({
      example: true,
      description: 'Automatically provision users and assign them to matching LDAP group names',
    }),
  ),
  GroupSearchSettings: t.Optional(t.Array(PortainerLDAPGroupSearchSettingsSchema)),
  Password: t.Optional(
    t.String({
      example: 'readonly-password',
      description: 'Password of the account that will be used to search users',
    }),
  ),
  ReaderDN: t.Optional(
    t.String({
      example: 'cn=readonly-account,dc=ldap,dc=domain,dc=tld',
      description: 'Account that will be used to search for users',
    }),
  ),
  SearchSettings: t.Optional(t.Array(PortainerLDAPSearchSettingsSchema)),
  StartTLS: t.Optional(
    t.Boolean({ example: true, description: 'Whether LDAP connection should use StartTLS' }),
  ),
  TLSConfig: t.Optional(PortainerTLSConfigurationSchema),
  URL: t.Optional(
    t.String({
      example: 'myldap.domain.tld:389',
      description: 'URL or IP address of the LDAP server',
    }),
  ),
})

export const LdapCheckPayloadSchema = t.Object({
  LDAPSettings: t.Optional(PortainerLDAPSettingsSchema),
})

export const MotdMotdSchema = t.Object({
  ContentLayout: t.Optional(t.Record(t.String(), t.String())),
  Hash: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  Message: t.Optional(t.String()),
  Style: t.Optional(t.String()),
  Title: t.Optional(t.String()),
})

export const Oauth2AuthStyleSchema = t.UnionEnum([0, 1, 2], { default: undefined })

export const PlatformContainerPlatformSchema = t.UnionEnum(
  ['Docker', 'Docker Standalone', 'Docker Swarm', 'Kubernetes', 'Podman'],
  { default: undefined },
)

export const PortainerAPIKeySchema = t.Object({
  dateCreated: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Unix timestamp (UTC) when the API key was created',
    }),
  ),
  description: t.Optional(t.String({ example: 'portainer-api-key' })),
  digest: t.Optional(t.String({ description: 'Digest represents SHA256 hash of the raw API key' })),
  id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  lastUsed: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Unix timestamp (UTC) when the API key was last used',
    }),
  ),
  prefix: t.Optional(t.String({ description: 'API key identifier (7 char prefix)' })),
  userId: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
})

export const PortainerSourceStatusSchema = t.UnionEnum([0, 1, 2], { default: undefined })

export const PortainerArtifactFileSchema = t.Object({
  hash: t.Optional(t.String({ example: 'abc123' })),
  path: t.Optional(t.String({ example: 'portainer.yaml' })),
  pathError: t.Optional(t.String()),
  pathStatus: t.Optional(PortainerSourceStatusSchema),
  ref: t.Optional(t.String({ example: 'refs/heads/main' })),
  refError: t.Optional(t.String()),
  refStatus: t.Optional(PortainerSourceStatusSchema),
  sourceId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const PortainerArtifactSchema = t.Object({
  edgeGroups: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  edgeStackId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  envGroups: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  envIds: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  files: t.Optional(t.Array(PortainerArtifactFileSchema)),
  stackId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const PortainerAuthenticationMethodSchema = t.UnionEnum([0, 1, 2, 3], { default: undefined })

export const PortainerAuthorizationsSchema = t.Record(t.String(), t.Boolean())

export const PortainerAutoUpdateSettingsSchema = t.Object({
  ForcePullImage: t.Optional(t.Boolean({ example: false, description: 'Pull latest image' })),
  ForceUpdate: t.Optional(
    t.Boolean({ example: false, description: 'Force update ignores repo changes' }),
  ),
  Interval: t.Optional(
    t.String({
      example: '1m30s',
      description:
        'Auto update interval\nDeprecated: polling interval now lives on the associated Source (Source.Interval).\nKept for DB backwards-compatibility only; new code must not read or write this field.',
    }),
  ),
  JobID: t.Optional(t.String({ example: '15', description: 'Autoupdate job id' })),
  Webhook: t.Optional(
    t.String({
      example: '05de31a2-79fa-4644-9c12-faa67e5c49f0',
      description: 'A UUID generated from client',
    }),
  ),
})

export const PortainerAzureCredentialsSchema = t.Object({
  ApplicationID: t.String({
    example: 'eag7cdo9-o09l-9i83-9dO9-f0b23oe78db4',
    description: 'Azure application ID',
  }),
  AuthenticationKey: t.String({
    example: 'cOrXoK/1D35w8YQ8nH1/8ZGwzz45JIYD5jxHKXEQknk=',
    description: 'Azure authentication key',
  }),
  TenantID: t.String({
    example: '34ddc78d-4fel-2358-8cc1-df84c8o839f5',
    description: 'Azure tenant ID',
  }),
})

export const PortainerResourceAccessLevelSchema = t.UnionEnum([0, 1], { default: undefined })

export const PortainerTeamResourceAccessSchema = t.Object({
  AccessLevel: t.Optional(PortainerResourceAccessLevelSchema),
  TeamId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const PortainerResourceControlTypeSchema = t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], {
  default: undefined,
})

export const PortainerUserResourceAccessSchema = t.Object({
  AccessLevel: t.Optional(PortainerResourceAccessLevelSchema),
  UserId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const PortainerResourceControlSchema = t.Object({
  AccessLevel: t.Optional(PortainerResourceAccessLevelSchema),
  AdministratorsOnly: t.Optional(
    t.Boolean({ example: true, description: 'Permit access to resource only to admins' }),
  ),
  Id: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1, description: 'ResourceControl Identifier' }),
  ),
  OwnerId: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Deprecated fields\nDeprecated in DBVersion == 2',
    }),
  ),
  Public: t.Optional(
    t.Boolean({
      example: true,
      description: 'Permit access to the associated resource to any user',
    }),
  ),
  ResourceId: t.Optional(
    t.String({
      example: '617c5f22bb9b023d6daab7cba43a57576f83492867bc767d1c59416b065e5f08',
      description:
        'Docker resource identifier on which access control will be applied.\\\nIn the case of a resource control applied to a stack, use the stack name as identifier',
    }),
  ),
  SubResourceIds: t.Optional(
    t.Array(t.String(), {
      example: ['617c5f22bb9b023d6daab7cba43a57576f83492867bc767d1c59416b065e5f08'],
      description: 'List of Docker resources that will inherit this access control',
    }),
  ),
  System: t.Optional(t.Boolean()),
  TeamAccesses: t.Optional(t.Array(PortainerTeamResourceAccessSchema)),
  Type: t.Optional(PortainerResourceControlTypeSchema),
  UserAccesses: t.Optional(t.Array(PortainerUserResourceAccessSchema)),
})

export const PortainerCustomTemplateSchema = t.Object({
  CreatedByUserId: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 3,
      description: 'User identifier who created this template',
    }),
  ),
  Description: t.Optional(
    t.String({
      example: 'High performance web server',
      description: 'Description of the template',
    }),
  ),
  EdgeTemplate: t.Optional(
    t.Boolean({
      example: false,
      description: 'EdgeTemplate indicates if this template purpose for Edge Stack',
    }),
  ),
  EntryPoint: t.Optional(
    t.String({ example: 'docker-compose.yml', description: 'Path to the Stack file' }),
  ),
  GitConfig: t.Optional(GittypesRepoConfigSchema),
  Id: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1, description: 'CustomTemplate Identifier' }),
  ),
  IsComposeFormat: t.Optional(
    t.Boolean({
      example: false,
      description:
        'IsComposeFormat indicates if the Kubernetes template is created from a Docker Compose file',
    }),
  ),
  Logo: t.Optional(
    t.String({
      example: 'https://portainer.io/img/logo.svg',
      description: "URL of the template's logo",
    }),
  ),
  Note: t.Optional(
    t.String({
      example: 'This is my <b>custom</b> template',
      description: 'A note that will be displayed in the UI. Supports HTML content',
    }),
  ),
  Platform: t.Optional(PortainerCustomTemplatePlatformSchema),
  ProjectPath: t.Optional(
    t.String({
      example: '/data/custom_template/3',
      description: 'Path on disk to the repository hosting the Stack file',
    }),
  ),
  ResourceControl: t.Optional(PortainerResourceControlSchema),
  Title: t.Optional(t.String({ example: 'Nginx', description: 'Title of the template' })),
  Type: t.Optional(PortainerStackTypeSchema),
  Variables: t.Optional(t.Array(PortainerCustomTemplateVariableDefinitionSchema)),
  artifact: t.Optional(PortainerArtifactSchema),
})

export const PortainerDockerSnapshotRawSchema = t.Object({})

export const PortainerDockerSnapshotSchema = t.Object({
  ContainerCount: t.Integer({ maximum: 9007199254740991 }),
  DiagnosticsData: t.Optional(PortainerDiagnosticsDataSchema),
  DockerSnapshotRaw: t.Optional(PortainerDockerSnapshotRawSchema),
  DockerVersion: t.String(),
  GpuUseAll: t.Boolean(),
  GpuUseList: t.Optional(t.Array(t.String())),
  HealthyContainerCount: t.Integer({ maximum: 9007199254740991 }),
  ImageCount: t.Integer({ maximum: 9007199254740991 }),
  IsPodman: t.Boolean(),
  NodeCount: t.Integer({ maximum: 9007199254740991 }),
  PerformanceMetrics: t.Optional(PortainerPerformanceMetricsSchema),
  RunningContainerCount: t.Integer({ maximum: 9007199254740991 }),
  ServiceCount: t.Integer({ maximum: 9007199254740991 }),
  StackCount: t.Integer({ maximum: 9007199254740991 }),
  StoppedContainerCount: t.Integer({ maximum: 9007199254740991 }),
  Swarm: t.Boolean(),
  Time: t.Integer({ maximum: 9007199254740991 }),
  TotalCPU: t.Integer({ maximum: 9007199254740991 }),
  TotalMemory: t.Integer({ maximum: 9007199254740991 }),
  UnhealthyContainerCount: t.Integer({ maximum: 9007199254740991 }),
  VolumeCount: t.Integer({ maximum: 9007199254740991 }),
})

export const PortainerEcrDataSchema = t.Object({
  Region: t.Optional(t.String({ example: 'ap-southeast-2' })),
})

export const PortainerEdgeSchema = t.Object({
  AsyncMode: t.Optional(t.Boolean({ example: false, description: 'Deprecated 2.18' })),
  CommandInterval: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 5,
      description:
        'The command list interval for edge agent - used in edge async mode (in seconds)',
    }),
  ),
  PingInterval: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 5,
      description: 'The ping interval for edge agent - used in edge async mode (in seconds)',
    }),
  ),
  SnapshotInterval: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 5,
      description: 'The snapshot interval for edge agent - used in edge async mode (in seconds)',
    }),
  ),
})

export const RoarRoarPortainerEndpointIDSchema = t.Object({})

export const PortainerEdgeGroupSchema = t.Object({
  Dynamic: t.Optional(t.Boolean()),
  EndpointIds: t.Optional(RoarRoarPortainerEndpointIDSchema),
  Endpoints: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description: 'Deprecated: only used for API responses',
    }),
  ),
  Id: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1, description: 'EdgeGroup Identifier' }),
  ),
  Name: t.Optional(t.String()),
  PartialMatch: t.Optional(t.Boolean()),
  TagIds: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
})

export const PortainerEdgeJobEndpointMetaSchema = t.Object({
  CollectLogs: t.Optional(t.Boolean()),
  LogsStatus: t.Optional(PortainerEdgeJobLogsStatusSchema),
})

export const PortainerEdgeJobSchema = t.Object({
  Created: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  CronExpression: t.Optional(t.String()),
  EdgeGroups: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  Endpoints: t.Optional(t.Record(t.String(), PortainerEdgeJobEndpointMetaSchema)),
  GroupLogsCollection: t.Optional(
    t.Record(t.String(), PortainerEdgeJobEndpointMetaSchema, {
      description: 'Field used for log collection of Endpoints belonging to EdgeGroups',
    }),
  ),
  Id: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1, description: 'EdgeJob Identifier' }),
  ),
  Name: t.Optional(t.String()),
  Recurring: t.Optional(t.Boolean()),
  ScriptPath: t.Optional(t.String()),
  Version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const PortainerStackDeploymentInfoSchema = t.Object({
  AdditionalFiles: t.Optional(
    t.Array(t.String(), {
      description: 'AdditionalFiles are the additional files used for deploying the stack',
    }),
  ),
  ConfigFilePath: t.Optional(
    t.String({
      description:
        'ConfigFilePath is the path to the config file in the git repository used for deploying the stack',
    }),
  ),
  ConfigHash: t.Optional(
    t.String({
      description:
        'ConfigHash is the commit hash of the git repository used for deploying the stack',
    }),
  ),
  FileVersion: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'FileVersion is the version of the stack file, used to detect changes',
    }),
  ),
  ReferenceName: t.Optional(
    t.String({
      description: 'ReferenceName is the git reference (branch/tag) used for deploying the stack',
    }),
  ),
  RepositoryURL: t.Optional(
    t.String({
      description: 'RepositoryURL is the git repository URL used for deploying the stack',
    }),
  ),
  SourceID: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'SourceID is the Source used for deploying the stack',
    }),
  ),
  Version: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Version is the version of the stack and also is the deployed version in edge agent',
    }),
  ),
})

export const PortainerEdgeStackStatusDetailsSchema = t.Object({
  Acknowledged: t.Optional(t.Boolean()),
  Error: t.Optional(t.Boolean()),
  ImagesPulled: t.Optional(t.Boolean()),
  Ok: t.Optional(t.Boolean()),
  Pending: t.Optional(t.Boolean()),
  RemoteUpdateSuccess: t.Optional(t.Boolean()),
  Remove: t.Optional(t.Boolean()),
})

export const PortainerEdgeStackDeploymentStatusSchema = t.Object({
  Error: t.Optional(t.String()),
  RollbackTo: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'EE only feature' })),
  Time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Type: t.Optional(PortainerEdgeStackStatusTypeSchema),
  Version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const PortainerEdgeStackStatusSchema = t.Object({
  DeploymentInfo: t.Optional(PortainerStackDeploymentInfoSchema),
  Details: t.Optional(PortainerEdgeStackStatusDetailsSchema),
  EndpointID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Error: t.Optional(t.String({ description: 'Deprecated' })),
  ReadyRePullImage: t.Optional(
    t.Boolean({
      description:
        'ReadyRePullImage is a flag to indicate whether the auto update is trigger to re-pull image',
    }),
  ),
  Status: t.Optional(t.Array(PortainerEdgeStackDeploymentStatusSchema)),
  Type: t.Optional(PortainerEdgeStackStatusTypeSchema),
})

export const PortainerEdgeStackSchema = t.Object({
  CreatedBy: t.Optional(
    t.String({ example: 'admin', description: 'The username which created this stack' }),
  ),
  CreatedByUserId: t.Optional(
    t.String({ example: '1', description: 'The username id which created this stack' }),
  ),
  CreationDate: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'StatusArray    map[EndpointID][]EdgeStackStatus `json:"StatusArray"`',
    }),
  ),
  DeploymentType: t.Optional(PortainerEdgeStackDeploymentTypeSchema),
  EdgeGroups: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  EntryPoint: t.Optional(t.String()),
  Id: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1, description: 'EdgeStack Identifier' }),
  ),
  ManifestPath: t.Optional(t.String()),
  Name: t.Optional(t.String()),
  NumDeployments: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  ProjectPath: t.Optional(t.String()),
  Status: t.Optional(t.Record(t.String(), PortainerEdgeStackStatusSchema)),
  UseManifestNamespaces: t.Optional(
    t.Boolean({ description: "Uses the manifest's namespaces instead of the default one" }),
  ),
  Version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const PortainerEnvironmentAgentDataSchema = t.Object({
  Version: t.Optional(t.String({ example: '1.0.0' })),
})

export const PortainerEnvironmentEdgeSettingsSchema = t.Object({
  AsyncMode: t.Boolean({ description: 'Whether the device has been started in edge async mode' }),
  CommandInterval: t.Integer({
    maximum: 9007199254740991,
    example: 60,
    description: 'The command list interval for edge agent - used in edge async mode [seconds]',
  }),
  PingInterval: t.Integer({
    maximum: 9007199254740991,
    example: 60,
    description: 'The ping interval for edge agent - used in edge async mode [seconds]',
  }),
  SnapshotInterval: t.Integer({
    maximum: 9007199254740991,
    example: 60,
    description: 'The snapshot interval for edge agent - used in edge async mode [seconds]',
  }),
})

export const PortainerEndpointSecuritySettingsSchema = t.Object({
  allowBindMountsForRegularUsers: t.Boolean({
    example: false,
    description:
      'Whether non-administrator should be able to use bind mounts when creating containers',
  }),
  allowContainerCapabilitiesForRegularUsers: t.Boolean({
    example: true,
    description: 'Whether non-administrator should be able to use container capabilities',
  }),
  allowDeviceMappingForRegularUsers: t.Boolean({
    example: true,
    description: 'Whether non-administrator should be able to use device mapping',
  }),
  allowHostNamespaceForRegularUsers: t.Boolean({
    example: true,
    description: 'Whether non-administrator should be able to use the host pid',
  }),
  allowPrivilegedModeForRegularUsers: t.Boolean({
    example: false,
    description:
      'Whether non-administrator should be able to use privileged mode when creating containers',
  }),
  allowSecurityOptForRegularUsers: t.Boolean({
    example: true,
    description: 'Whether non-administrator should be able to use security-opt settings',
  }),
  allowStackManagementForRegularUsers: t.Boolean({
    example: true,
    description: 'Whether non-administrator should be able to manage stacks',
  }),
  allowSysctlSettingForRegularUsers: t.Boolean({
    example: true,
    description: 'Whether non-administrator should be able to use sysctl settings',
  }),
  allowVolumeBrowserForRegularUsers: t.Boolean({
    example: true,
    description: 'Whether non-administrator should be able to browse volumes',
  }),
  enableHostManagementFeatures: t.Boolean({
    example: true,
    description: 'Whether host management features are enabled',
  }),
})

export const PortainerEndpointStatusSchema = t.UnionEnum([0, 1, 2], { default: undefined })

export const PortainerEndpointSchema = t.Object({
  Agent: PortainerEnvironmentAgentDataSchema,
  AzureCredentials: t.Optional(PortainerAzureCredentialsSchema),
  ComposeSyntaxMaxVersion: t.String({
    example: '3.8',
    description: 'Maximum version of docker-compose',
  }),
  ContainerEngine: t.String({
    example: 'docker',
    description:
      "ContainerEngine represents the container engine type. This can be 'docker' or 'podman' when interacting directly with these environments, otherwise '' for kubernetes environments.",
  }),
  Edge: PortainerEnvironmentEdgeSettingsSchema,
  EdgeCheckinInterval: t.Integer({
    maximum: 9007199254740991,
    example: 5,
    description: 'The check in interval for edge agent (in seconds)',
  }),
  EdgeID: t.Optional(
    t.String({
      description: 'The identifier of the edge agent associated with this environment(endpoint)',
    }),
  ),
  EdgeKey: t.String({ description: 'The key which is used to map the agent to Portainer' }),
  EnableGPUManagement: t.Optional(t.Boolean()),
  Gpus: t.Optional(t.Array(PortainerPairSchema)),
  GroupId: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Environment(Endpoint) group identifier',
  }),
  Heartbeat: t.Optional(
    t.Boolean({
      example: true,
      description: 'Heartbeat indicates the heartbeat status of an edge environment',
    }),
  ),
  Id: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Environment(Endpoint) Identifier',
  }),
  Kubernetes: PortainerKubernetesDataSchema,
  LastCheckInDate: t.Integer({
    maximum: 9007199254740991,
    description: 'LastCheckInDate mark last check-in date on checkin',
  }),
  Name: t.String({ example: 'my-environment', description: 'Environment(Endpoint) name' }),
  PublicURL: t.String({
    example: 'docker.mydomain.tld:2375',
    description: 'URL or IP address where exposed containers will be reachable',
  }),
  SecuritySettings: PortainerEndpointSecuritySettingsSchema,
  Snapshots: t.Optional(
    t.Array(PortainerDockerSnapshotSchema, { description: 'List of snapshots' }),
  ),
  Status: t.Optional(PortainerEndpointStatusSchema),
  TLSConfig: PortainerTLSConfigurationSchema,
  TagIds: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description: 'List of tag identifiers to which this environment(endpoint) is associated',
    }),
  ),
  TeamAccessPolicies: t.Optional(PortainerTeamAccessPoliciesSchema),
  Type: PortainerEndpointTypeSchema,
  URL: t.String({
    example: 'docker.mydomain.tld:2375',
    description: 'URL or IP address of the Docker host associated to this environment(endpoint)',
  }),
  UserAccessPolicies: t.Optional(PortainerUserAccessPoliciesSchema),
  UserTrusted: t.Optional(
    t.Boolean({ description: 'Whether the device has been trusted or not by the user' }),
  ),
})

export const PortainerEndpointGroupSchema = t.Object({
  Description: t.String({
    example: 'Environment(Endpoint) group description',
    description: 'Description associated to the environment(endpoint) group',
  }),
  Id: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Environment(Endpoint) group Identifier',
  }),
  Name: t.String({
    example: 'my-environment-group',
    description: 'Environment(Endpoint) group name',
  }),
  TagIds: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description: 'List of tags associated to this environment(endpoint) group',
    }),
  ),
  TeamAccessPolicies: t.Optional(PortainerTeamAccessPoliciesSchema),
  UserAccessPolicies: t.Optional(PortainerUserAccessPoliciesSchema),
})

export const PortainerGithubRegistryDataSchema = t.Object({
  OrganisationName: t.Optional(t.String()),
  UseOrganisation: t.Optional(t.Boolean()),
})

export const PortainerGitlabRegistryDataSchema = t.Object({
  InstanceURL: t.Optional(t.String()),
  ProjectId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  ProjectPath: t.Optional(t.String()),
})

export const PortainerGlobalDeploymentOptionsSchema = t.Object({
  hideStacksFunctionality: t.Optional(t.Boolean({ example: false })),
})

export const PortainerHelmUserRepositorySchema = t.Object({
  Id: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1, description: 'Membership Identifier' }),
  ),
  URL: t.Optional(
    t.String({ example: 'https://charts.bitnami.com/bitnami', description: 'Helm repository URL' }),
  ),
  UserId: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1, description: 'User identifier' }),
  ),
})

export const PortainerInternalAuthSettingsSchema = t.Object({
  RequiredPasswordLength: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const PortainerK8sNamespaceInfoSchema = t.Object({
  Annotations: t.Optional(t.Record(t.String(), t.String())),
  CreationDate: t.Optional(t.String()),
  Id: t.Optional(t.String()),
  IsDefault: t.Optional(t.Boolean()),
  IsSystem: t.Optional(t.Boolean()),
  Name: t.Optional(t.String()),
  NamespaceOwner: t.Optional(t.String()),
  ResourceQuota: t.Optional(V1ResourceQuotaSchema),
  Status: t.Optional(V1NamespaceStatusSchema),
  UnhealthyEventCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const PortainerK8sNodeLimitsSchema = t.Object({
  CPU: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Memory: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const PortainerK8sNodesLimitsSchema = t.Record(t.String(), PortainerK8sNodeLimitsSchema)

export const PortainerMembershipRoleSchema = t.UnionEnum([0, 1, 2], { default: undefined })

export const PortainerOAuthSettingsSchema = t.Object({
  AccessTokenURI: t.Optional(t.String()),
  AuthStyle: t.Optional(Oauth2AuthStyleSchema),
  AuthorizationURI: t.Optional(t.String()),
  ClientID: t.Optional(t.String()),
  ClientSecret: t.Optional(t.String()),
  DefaultTeamID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  KubeSecretKey: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  LogoutURI: t.Optional(t.String()),
  OAuthAutoCreateUsers: t.Optional(t.Boolean()),
  RedirectURI: t.Optional(t.String()),
  ResourceURI: t.Optional(t.String()),
  SSO: t.Optional(t.Boolean()),
  Scopes: t.Optional(t.String()),
  UserIdentifier: t.Optional(t.String()),
})

export const PortainerQuayRegistryDataSchema = t.Object({
  OrganisationName: t.Optional(t.String()),
  UseOrganisation: t.Optional(t.Boolean()),
})

export const PortainerRegistryTypeSchema = t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7, 8], {
  default: undefined,
})

export const PortainerRegistryManagementConfigurationSchema = t.Object({
  AccessToken: t.Optional(t.String()),
  AccessTokenExpiry: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Authentication: t.Optional(t.Boolean()),
  Ecr: t.Optional(PortainerEcrDataSchema),
  Password: t.Optional(t.String()),
  TLSConfig: t.Optional(PortainerTLSConfigurationSchema),
  Type: t.Optional(PortainerRegistryTypeSchema),
  Username: t.Optional(t.String()),
})

export const PortainerRegistryAccessPoliciesSchema = t.Object({
  Namespaces: t.Optional(
    t.Array(t.String(), {
      description:
        'Kubernetes specific fields (with kubernetes, namespaces have access to a registry, if users/teams have access to the same namespace, they have access to the registry)',
    }),
  ),
  TeamAccessPolicies: t.Optional(PortainerTeamAccessPoliciesSchema),
  UserAccessPolicies: t.Optional(PortainerUserAccessPoliciesSchema),
})

export const PortainerRegistryAccessesSchema = t.Record(
  t.String(),
  PortainerRegistryAccessPoliciesSchema,
)

export const PortainerRegistrySchema = t.Object({
  AccessToken: t.Optional(t.String({ description: 'Stores temporary access token' })),
  AccessTokenExpiry: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Authentication: t.Optional(
    t.Boolean({ example: true, description: 'Is authentication against this registry enabled' }),
  ),
  AuthorizedTeams: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description: 'Deprecated in DBVersion == 18',
    }),
  ),
  AuthorizedUsers: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description: 'Deprecated in DBVersion == 18',
    }),
  ),
  BaseURL: t.Optional(
    t.String({
      example: 'registry.mydomain.tld:2375',
      description: 'Base URL, introduced for ProGet registry',
    }),
  ),
  Ecr: t.Optional(PortainerEcrDataSchema),
  Github: t.Optional(PortainerGithubRegistryDataSchema),
  Gitlab: t.Optional(PortainerGitlabRegistryDataSchema),
  Id: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1, description: 'Registry Identifier' }),
  ),
  ManagementConfiguration: t.Optional(PortainerRegistryManagementConfigurationSchema),
  Name: t.Optional(t.String({ example: 'my-registry', description: 'Registry Name' })),
  Password: t.Optional(
    t.String({
      example: 'registry_password',
      description: 'Password or SecretAccessKey used to authenticate against this registry',
    }),
  ),
  Quay: t.Optional(PortainerQuayRegistryDataSchema),
  RegistryAccesses: t.Optional(PortainerRegistryAccessesSchema),
  TeamAccessPolicies: t.Optional(PortainerTeamAccessPoliciesSchema),
  Type: t.Optional(PortainerRegistryTypeSchema),
  URL: t.Optional(
    t.String({
      example: 'registry.mydomain.tld:2375',
      description: 'URL or IP address of the Docker registry',
    }),
  ),
  UserAccessPolicies: t.Optional(PortainerUserAccessPoliciesSchema),
  Username: t.Optional(
    t.String({
      example: 'registry user',
      description: 'Username or AccessKeyID used to authenticate against this registry',
    }),
  ),
})

export const PortainerRoleSchema = t.Object({
  Authorizations: t.Optional(PortainerAuthorizationsSchema),
  Description: t.Optional(
    t.String({
      example: 'Read-only access of all resources in an environment(endpoint)',
      description: 'Role description',
    }),
  ),
  Id: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1, description: 'Role Identifier' }),
  ),
  Name: t.Optional(t.String({ example: 'HelpDesk', description: 'Role name' })),
  Priority: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const PortainerSSLSettingsSchema = t.Object({
  certPath: t.Optional(t.String()),
  httpEnabled: t.Optional(t.Boolean()),
  keyPath: t.Optional(t.String()),
  selfSigned: t.Optional(t.Boolean()),
})

export const PortainerSettingsSchema = t.Object({
  AgentSecret: t.Optional(
    t.String({ description: 'Container environment parameter AGENT_SECRET' }),
  ),
  AllowBindMountsForRegularUsers: t.Optional(t.Boolean()),
  AllowContainerCapabilitiesForRegularUsers: t.Optional(t.Boolean()),
  AllowDeviceMappingForRegularUsers: t.Optional(t.Boolean()),
  AllowHostNamespaceForRegularUsers: t.Optional(t.Boolean()),
  AllowPrivilegedModeForRegularUsers: t.Optional(t.Boolean()),
  AllowStackManagementForRegularUsers: t.Optional(t.Boolean()),
  AllowVolumeBrowserForRegularUsers: t.Optional(t.Boolean()),
  AuthenticationMethod: t.Optional(PortainerAuthenticationMethodSchema),
  BlackListedLabels: t.Optional(
    t.Array(PortainerPairSchema, {
      description:
        'A list of label name & value that will be used to hide containers when querying containers',
    }),
  ),
  DisplayDonationHeader: t.Optional(t.Boolean({ description: 'Deprecated fields' })),
  DisplayExternalContributors: t.Optional(t.Boolean()),
  Edge: t.Optional(PortainerEdgeSchema),
  EdgeAgentCheckinInterval: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 5,
      description: 'The default check in interval for edge agent (in seconds)',
    }),
  ),
  EdgePortainerUrl: t.Optional(
    t.String({ description: 'EdgePortainerURL is the URL that is exposed to edge agents' }),
  ),
  EnableEdgeComputeFeatures: t.Optional(
    t.Boolean({ description: 'Whether edge compute features are enabled' }),
  ),
  EnableHostManagementFeatures: t.Optional(t.Boolean({ description: 'Deprecated fields v26' })),
  EnforceEdgeID: t.Optional(
    t.Boolean({
      example: false,
      description: 'EnforceEdgeID makes Portainer store the Edge ID instead of accepting anyone',
    }),
  ),
  FeatureFlagSettings: t.Optional(t.Record(t.String(), t.Boolean())),
  ForceSecureCookies: t.Optional(
    t.Boolean({
      example: false,
      description:
        'ForceSecureCookies forces the Secure attribute on auth cookies regardless of detected scheme.\nEnable when Portainer runs behind a TLS-terminating proxy.',
    }),
  ),
  GlobalDeploymentOptions: t.Optional(PortainerGlobalDeploymentOptionsSchema),
  HelmRepositoryURL: t.Optional(
    t.String({
      example: 'https://charts.bitnami.com/bitnami',
      description: 'Helm repository URL, defaults to "https://charts.bitnami.com/bitnami"',
    }),
  ),
  InternalAuthSettings: t.Optional(PortainerInternalAuthSettingsSchema),
  IsDockerDesktopExtension: t.Optional(t.Boolean()),
  KubeconfigExpiry: t.Optional(
    t.String({ example: '24h', description: 'The expiry of a Kubeconfig' }),
  ),
  KubectlShellImage: t.Optional(
    t.String({
      example: 'portainer/kubectl-shell',
      description: 'KubectlImage, defaults to portainer/kubectl-shell',
    }),
  ),
  LDAPSettings: t.Optional(PortainerLDAPSettingsSchema),
  LogoURL: t.Optional(
    t.String({
      example: 'https://mycompany.mydomain.tld/logo.png',
      description:
        'URL to a logo that will be displayed on the login page as well as on top of the sidebar. Will use default Portainer logo when value is empty string',
    }),
  ),
  OAuthSettings: t.Optional(PortainerOAuthSettingsSchema),
  SnapshotInterval: t.Optional(
    t.String({
      example: '5m',
      description: 'The interval in which environment(endpoint) snapshots are created',
    }),
  ),
  TemplatesURL: t.Optional(
    t.String({
      example: 'https://raw.githubusercontent.com/portainer/templates/master/templates.json',
      description:
        'URL to the templates that will be displayed in the UI when navigating to App Templates',
    }),
  ),
  TrustOnFirstConnect: t.Optional(
    t.Boolean({
      example: false,
      description: 'TrustOnFirstConnect makes Portainer accepting edge agent connection by default',
    }),
  ),
  UserSessionTimeout: t.Optional(
    t.String({ example: '5m', description: 'The duration of a user session' }),
  ),
})

export const PortainerSourceTypeSchema = t.UnionEnum([0, 1, 2, 3], { default: undefined })

export const PortainerSourceSchema = t.Object({
  administratorsOnly: t.Optional(t.Boolean()),
  git: t.Optional(GittypesGitSourceSchema),
  helm: t.Optional(PortainerHelmConfigSchema),
  id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  interval: t.Optional(t.String({ example: '5m' })),
  lastSync: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1587399600 })),
  name: t.Optional(t.String({ example: 'my-source' })),
  ownerID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  public: t.Optional(t.Boolean()),
  registry: t.Optional(PortainerRegistrySchema),
  status: t.Optional(PortainerSourceStatusSchema),
  statusError: t.Optional(t.String()),
  teamAccesses: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  type: t.Optional(PortainerSourceTypeSchema),
  userAccesses: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
})

export const PortainerStackStatusSchema = t.UnionEnum([0, 1, 2, 3, 4], { default: undefined })

export const PortainerStackDeploymentStatusSchema = t.Object({
  Message: t.Optional(t.String({ description: 'populated on Error entries' })),
  Status: t.Optional(PortainerStackStatusSchema),
  Time: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const PortainerStackOptionSchema = t.Object({
  HelmAtomic: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Enable atomic rollback on failure (Helm --atomic flag for Kubernetes Helm stacks)',
    }),
  ),
  Prune: t.Optional(
    t.Boolean({ example: false, description: 'Prune services that are no longer referenced' }),
  ),
})

export const PortainerStackSchema = t.Object({
  AdditionalFiles: t.Optional(
    t.Array(t.String(), { description: 'Only applies when deploying stack with multiple files' }),
  ),
  AutoUpdate: t.Optional(PortainerAutoUpdateSettingsSchema),
  CreatedBy: t.Optional(
    t.String({ example: 'admin', description: 'The username which created this stack' }),
  ),
  CreationDate: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1587399600,
      description: 'The date in unix time when stack was created',
    }),
  ),
  CurrentDeploymentInfo: t.Optional(PortainerStackDeploymentInfoSchema),
  DeploymentStartStatus: t.Optional(PortainerStackStatusSchema),
  DeploymentStatus: t.Optional(
    t.Array(PortainerStackDeploymentStatusSchema, {
      description:
        'DeploymentStatus records the status progression of the current deployment.\nCleared when a new deployment starts.',
    }),
  ),
  EndpointId: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'Environment(Endpoint) identifier. Reference the environment(endpoint) that will be used for deployment',
    }),
  ),
  EntryPoint: t.Optional(
    t.String({
      example: 'docker-compose.yml',
      description:
        'EntryPoint is the path to the config file relative to the project root.\nNOTE: For git stacks this mirrors GitConfig.ConfigFilePath and the two are kept in sync\nby stackUpdateGit. The deploy command builder (compose_unpacker_cmd_builder) uses this\nfield directly; Kubernetes deploy and git clone operations use GitConfig.ConfigFilePath.',
    }),
  ),
  Env: t.Optional(
    t.Array(PortainerPairSchema, {
      description: 'A list of environment(endpoint) variables used during stack deployment',
    }),
  ),
  FromAppTemplate: t.Optional(
    t.Boolean({ example: false, description: 'Whether the stack is from a app template' }),
  ),
  GitConfig: t.Optional(GittypesRepoConfigSchema),
  Id: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1, description: 'Stack Identifier' }),
  ),
  Name: t.Optional(t.String({ example: 'myStack', description: 'Stack name' })),
  Namespace: t.Optional(
    t.String({
      example: 'default',
      description: 'Kubernetes namespace if stack is a kube application',
    }),
  ),
  Option: t.Optional(PortainerStackOptionSchema),
  ProjectPath: t.Optional(
    t.String({
      example: '/data/compose/myStack_jpofkc0i9uo9wtx1zesuk649w',
      description: 'Path on disk to the repository hosting the Stack file',
    }),
  ),
  ResourceControl: t.Optional(PortainerResourceControlSchema),
  Status: t.Optional(PortainerStackStatusSchema),
  SwarmId: t.Optional(
    t.String({
      example: 'jpofkc0i9uo9wtx1zesuk649w',
      description: 'Cluster identifier of the Swarm cluster where the stack is deployed',
    }),
  ),
  Type: t.Optional(PortainerStackTypeSchema),
  UpdateDate: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1587399600,
      description: 'The date in unix time when stack was last updated',
    }),
  ),
  UpdatedBy: t.Optional(
    t.String({ example: 'bob', description: 'The username which last updated this stack' }),
  ),
  WorkflowID: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'WorkflowID is the ID of the Workflow that owns the Source for this stack.',
    }),
  ),
})

export const PortainerTagSchema = t.Object({
  EndpointGroups: t.Optional(
    t.Record(t.String(), t.Boolean(), {
      description: 'A set of environment(endpoint) group ids that have this tag',
    }),
  ),
  Endpoints: t.Optional(
    t.Record(t.String(), t.Boolean(), {
      description: 'A set of environment(endpoint) ids that have this tag',
    }),
  ),
  ID: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1, description: 'Tag identifier' }),
  ),
  Name: t.Optional(t.String({ example: 'org/acme', description: 'Tag name' })),
})

export const PortainerTeamSchema = t.Object({
  DenyPortainerAccess: t.Optional(
    t.Boolean({
      example: false,
      description: 'Whether members of this team are denied access to Portainer itself (EE only)',
    }),
  ),
  Id: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1, description: 'Team Identifier' }),
  ),
  Name: t.Optional(t.String({ example: 'developers', description: 'Team name' })),
})

export const PortainerTeamMembershipSchema = t.Object({
  Id: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1, description: 'Membership Identifier' }),
  ),
  Role: t.Optional(PortainerMembershipRoleSchema),
  TeamID: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1, description: 'Team identifier' }),
  ),
  UserID: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1, description: 'User identifier' }),
  ),
})

export const PortainerTemplateEnvSelectSchema = t.Object({
  default: t.Optional(
    t.Boolean({ example: false, description: 'Will set this choice as the default choice' }),
  ),
  text: t.Optional(
    t.String({ example: 'text value', description: 'Some text that will displayed as a choice' }),
  ),
  value: t.Optional(
    t.String({ example: 'value', description: 'A value that will be associated to the choice' }),
  ),
})

export const PortainerTemplateEnvSchema = t.Object({
  default: t.Optional(
    t.String({
      example: 'default_value',
      description: 'Default value that will be set for the variable',
    }),
  ),
  description: t.Optional(
    t.String({
      example: 'MySQL root account password',
      description: 'Content of the tooltip that will be generated in the UI',
    }),
  ),
  label: t.Optional(
    t.String({
      example: 'Root password',
      description: 'Text for the label that will be generated in the UI',
    }),
  ),
  name: t.Optional(
    t.String({
      example: 'MYSQL_ROOT_PASSWORD',
      description: 'name of the environment(endpoint) variable',
    }),
  ),
  preset: t.Optional(
    t.Boolean({
      example: false,
      description: 'If set to true, will not generate any input for this variable in the UI',
    }),
  ),
  select: t.Optional(
    t.Array(PortainerTemplateEnvSelectSchema, {
      description: 'A list of name/value that will be used to generate a dropdown in the UI',
    }),
  ),
})

export const PortainerTemplateRepositorySchema = t.Object({
  stackfile: t.Optional(
    t.String({
      example: './subfolder/docker-compose.yml',
      description: 'Path to the stack file inside the git repository',
    }),
  ),
  url: t.Optional(
    t.String({
      example: 'https://github.com/portainer/portainer-compose',
      description:
        'URL of a git repository used to deploy a stack template. Mandatory for a Swarm/Compose stack template',
    }),
  ),
})

export const PortainerTemplateTypeSchema = t.UnionEnum([0, 1, 2, 3], { default: undefined })

export const PortainerTemplateVolumeSchema = t.Object({
  bind: t.Optional(t.String({ example: '/tmp', description: 'Path on the host' })),
  container: t.Optional(t.String({ example: '/data', description: 'Path inside the container' })),
  readonly: t.Optional(
    t.Boolean({ example: true, description: 'Whether the volume used should be readonly' }),
  ),
})

export const PortainerTemplateSchema = t.Object({
  administrator_only: t.Optional(
    t.Boolean({
      example: true,
      description: 'Whether the template should be available to administrators only',
    }),
  ),
  categories: t.Optional(
    t.Array(t.String(), {
      example: ['database'],
      description: 'A list of categories associated to the template',
    }),
  ),
  command: t.Optional(
    t.String({
      example: 'ls -lah',
      description: 'The command that will be executed in a container template',
    }),
  ),
  description: t.Optional(
    t.String({
      example: 'High performance web server',
      description: 'Description of the template',
    }),
  ),
  env: t.Optional(
    t.Array(PortainerTemplateEnvSchema, {
      description: 'A list of environment(endpoint) variables used during the template deployment',
    }),
  ),
  hostname: t.Optional(t.String({ example: 'mycontainer', description: 'Container hostname' })),
  id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Mandatory container/stack fields\nTemplate Identifier',
    }),
  ),
  image: t.Optional(
    t.String({
      example: 'nginx:latest',
      description:
        'Mandatory container fields\nImage associated to a container template. Mandatory for a container template',
    }),
  ),
  interactive: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Whether the container should be started in\ninteractive mode (-i -t equivalent on the CLI)',
    }),
  ),
  labels: t.Optional(t.Array(PortainerPairSchema, { description: 'Container labels' })),
  logo: t.Optional(
    t.String({
      example: 'https://portainer.io/img/logo.svg',
      description: "URL of the template's logo",
    }),
  ),
  name: t.Optional(
    t.String({
      example: 'mystackname',
      description:
        'Optional stack/container fields\nDefault name for the stack/container to be used on deployment',
    }),
  ),
  network: t.Optional(
    t.String({
      example: 'mynet',
      description:
        'Name of a network that will be used on container deployment if it exists inside the environment(endpoint)',
    }),
  ),
  note: t.Optional(
    t.String({
      example: 'This is my <b>custom</b> template',
      description: 'A note that will be displayed in the UI. Supports HTML content',
    }),
  ),
  platform: t.Optional(
    t.String({
      example: 'linux',
      description:
        "Platform associated to the template.\nValid values are: 'linux', 'windows' or leave empty for multi-platform",
    }),
  ),
  ports: t.Optional(
    t.Array(t.String(), {
      example: ['8080:80/tcp'],
      description: 'A list of ports exposed by the container',
    }),
  ),
  privileged: t.Optional(
    t.Boolean({
      example: true,
      description: 'Whether the container should be started in privileged mode',
    }),
  ),
  registry: t.Optional(
    t.String({
      example: 'quay.io',
      description:
        'Optional container fields\nThe URL of a registry associated to the image for a container template',
    }),
  ),
  repository: t.Optional(PortainerTemplateRepositorySchema),
  restart_policy: t.Optional(
    t.String({ example: 'on-failure', description: 'Container restart policy' }),
  ),
  stackFile: t.Optional(
    t.String({ description: 'Mandatory Edge stack fields\nStack file used for this template' }),
  ),
  title: t.Optional(t.String({ example: 'Nginx', description: 'Title of the template' })),
  type: t.Optional(PortainerTemplateTypeSchema),
  volumes: t.Optional(
    t.Array(PortainerTemplateVolumeSchema, {
      description: 'A list of volumes used during the container template deployment',
    }),
  ),
})

export const PortainerUserRoleSchema = t.UnionEnum([0, 1, 2], { default: undefined })

export const PortainerUserThemeSettingsSchema = t.Object({
  color: t.Optional(
    t.UnionEnum(['dark', 'light', 'highcontrast', 'auto', ''], {
      example: 'dark',
      description: 'Color represents the color theme of the UI',
      default: undefined,
    }),
  ),
})

export const PortainerUserSchema = t.Object({
  Id: t.Integer({ maximum: 9007199254740991, example: 1, description: 'User Identifier' }),
  Role: PortainerUserRoleSchema,
  ThemeSettings: t.Optional(PortainerUserThemeSettingsSchema),
  TokenIssueAt: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  UseCache: t.Optional(t.Boolean({ example: true })),
  Username: t.String({ example: 'bob' }),
})

export const PortainerWebhookTypeSchema = t.UnionEnum([0, 1], { default: undefined })

export const PortainerWebhookSchema = t.Object({
  EndpointId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Id: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1, description: 'Webhook Identifier' }),
  ),
  RegistryId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  ResourceId: t.Optional(t.String()),
  Token: t.Optional(t.String()),
  Type: t.Optional(PortainerWebhookTypeSchema),
})

export const RegistriesRegistryConfigurePayloadSchema = t.Object({
  Authentication: t.Boolean({
    example: false,
    description: 'Is authentication against this registry enabled',
  }),
  Password: t.Optional(
    t.String({
      example: 'registry_password',
      description:
        'Password used to authenticate against this registry. required when Authentication is true',
    }),
  ),
  Region: t.Optional(t.String({ description: 'ECR region' })),
  TLS: t.Optional(t.Boolean({ example: true, description: 'Use TLS' })),
  TLSCACertFile: t.Optional(
    t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
      description: 'The TLS CA certificate file',
    }),
  ),
  TLSCertFile: t.Optional(
    t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
      description: 'The TLS client certificate file',
    }),
  ),
  TLSKeyFile: t.Optional(
    t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
      description: 'The TLS client key file',
    }),
  ),
  TLSSkipVerify: t.Optional(
    t.Boolean({
      example: false,
      description: 'Skip the verification of the server TLS certificate',
    }),
  ),
  Username: t.Optional(
    t.String({
      example: 'registry_user',
      description:
        'Username used to authenticate against this registry. Required when Authentication is true',
    }),
  ),
})

export const RegistriesRegistryCreatePayloadSchema = t.Object({
  Authentication: t.Boolean({
    example: false,
    description: 'Is authentication against this registry enabled',
  }),
  BaseURL: t.Optional(
    t.String({
      example: 'registry.mydomain.tld:2375',
      description: 'BaseURL required for ProGet registry',
    }),
  ),
  Ecr: t.Optional(PortainerEcrDataSchema),
  Gitlab: t.Optional(PortainerGitlabRegistryDataSchema),
  Name: t.String({
    example: 'my-registry',
    description: 'Name that will be used to identify this registry',
  }),
  Password: t.Optional(
    t.String({
      example: 'registry_password',
      description:
        'Password used to authenticate against this registry. required when Authentication is true',
    }),
  ),
  Quay: t.Optional(PortainerQuayRegistryDataSchema),
  TLS: t.Optional(t.Boolean({ example: true, description: 'Use TLS' })),
  Type: PortainerRegistryTypeSchema,
  URL: t.String({
    example: 'registry.mydomain.tld:2375/feed',
    description: 'URL or IP address of the Docker registry',
  }),
  Username: t.Optional(
    t.String({
      example: 'registry_user',
      description:
        'Username used to authenticate against this registry. Required when Authentication is true',
    }),
  ),
})

export const RegistriesRegistryPingPayloadSchema = t.Object({
  Password: t.Optional(
    t.String({
      example: 'registry_password',
      description: 'Password used to authenticate against this registry',
    }),
  ),
  TLS: t.Optional(t.Boolean({ example: true, description: 'Use TLS' })),
  Type: PortainerRegistryTypeSchema,
  URL: t.String({
    example: 'registry-1.docker.io',
    description: 'URL or IP address of the Docker registry',
  }),
  Username: t.Optional(
    t.String({
      example: 'registry_user',
      description: 'Username used to authenticate against this registry',
    }),
  ),
})

export const RegistriesRegistryPingResponseSchema = t.Object({
  message: t.Optional(
    t.String({
      example: 'Registry connection successful',
      description: 'Message provides details about the connection test result',
    }),
  ),
  success: t.Optional(
    t.Boolean({
      example: true,
      description: 'Success indicates if the registry connection was successful',
    }),
  ),
})

export const RegistriesRegistryUpdatePayloadSchema = t.Object({
  Authentication: t.Boolean({
    example: false,
    description: 'Is authentication against this registry enabled',
  }),
  BaseURL: t.Optional(
    t.String({
      example: 'registry.mydomain.tld:2375',
      description: 'BaseURL is used for quay registry',
    }),
  ),
  Ecr: t.Optional(PortainerEcrDataSchema),
  Name: t.String({
    example: 'my-registry',
    description: 'Name that will be used to identify this registry',
  }),
  Password: t.Optional(
    t.String({
      example: 'registry_password',
      description:
        'Password used to authenticate against this registry. required when Authentication is true',
    }),
  ),
  Quay: t.Optional(PortainerQuayRegistryDataSchema),
  RegistryAccesses: t.Optional(PortainerRegistryAccessesSchema),
  URL: t.String({
    example: 'registry.mydomain.tld:2375',
    description: 'URL or IP address of the Docker registry',
  }),
  Username: t.Optional(
    t.String({
      example: 'registry_user',
      description:
        'Username used to authenticate against this registry. Required when Authentication is true',
    }),
  ),
})

export const ReleaseFileSchema = t.Object({
  data: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description: 'Data is the template as byte data.',
    }),
  ),
  name: t.Optional(t.String({ description: 'Name is the path-like name of the template.' })),
})

export const ReleaseDependencySchema = t.Object({
  alias: t.Optional(t.String({ description: 'Alias usable alias to be used for the chart' })),
  condition: t.Optional(
    t.String({
      description:
        'A yaml path that resolves to a boolean, used for enabling/disabling charts (e.g. subchart1.enabled )',
    }),
  ),
  enabled: t.Optional(
    t.Boolean({ description: 'Enabled bool determines if chart should be loaded' }),
  ),
  'import-values': t.Optional(
    t.Array(t.Unknown(), {
      description:
        'ImportValues holds the mapping of source values to parent key to be imported. Each item can be a\nstring or pair of child/parent sublist items.',
    }),
  ),
  name: t.Optional(
    t.String({
      description:
        "Name is the name of the dependency.\n\nThis must mach the name in the dependency's Chart.yaml.",
    }),
  ),
  repository: t.Optional(
    t.String({
      description:
        'The URL to the repository.\n\nAppending `index.yaml` to this string should result in a URL that can be\nused to fetch the repository index.',
    }),
  ),
  tags: t.Optional(
    t.Array(t.String(), {
      description: 'Tags can be used to group charts for enabling/disabling together',
    }),
  ),
  version: t.Optional(
    t.String({
      description:
        'Version is the version (range) of this chart.\n\nA lock file will always produce a single version, while a dependency\nmay contain a semantic version range.',
    }),
  ),
})

export const ReleaseLockSchema = t.Object({
  dependencies: t.Optional(
    t.Array(ReleaseDependencySchema, {
      description: 'Dependencies is the list of dependencies that this lock file has locked.',
    }),
  ),
  digest: t.Optional(
    t.String({ description: 'Digest is a hash of the dependencies in Chart.yaml.' }),
  ),
  generated: t.Optional(
    t.String({ description: 'Generated is the date the lock file was last generated.' }),
  ),
})

export const ReleaseMaintainerSchema = t.Object({
  email: t.Optional(
    t.String({ description: 'Email is an optional email address to contact the named maintainer' }),
  ),
  name: t.Optional(t.String({ description: 'Name is a user name or organization name' })),
  url: t.Optional(
    t.String({ description: 'URL is an optional URL to an address for the named maintainer' }),
  ),
})

export const ReleaseMetadataSchema = t.Object({
  annotations: t.Optional(
    t.Record(t.String(), t.String(), {
      description:
        'Annotations are additional mappings uninterpreted by Helm,\nmade available for inspection by other applications.',
    }),
  ),
  apiVersion: t.Optional(t.String({ description: 'The API Version of this chart. Required.' })),
  appVersion: t.Optional(
    t.String({ description: 'The version of the application enclosed inside of this chart.' }),
  ),
  condition: t.Optional(t.String({ description: 'The condition to check to enable chart' })),
  dependencies: t.Optional(
    t.Array(ReleaseDependencySchema, {
      description: 'Dependencies are a list of dependencies for a chart.',
    }),
  ),
  deprecated: t.Optional(t.Boolean({ description: 'Whether or not this chart is deprecated' })),
  description: t.Optional(t.String({ description: 'A one-sentence description of the chart' })),
  home: t.Optional(
    t.String({ description: 'The URL to a relevant project page, git repo, or contact person' }),
  ),
  icon: t.Optional(t.String({ description: 'The URL to an icon file.' })),
  keywords: t.Optional(t.Array(t.String(), { description: 'A list of string keywords' })),
  kubeVersion: t.Optional(
    t.String({
      description:
        'KubeVersion is a SemVer constraint specifying the version of Kubernetes required.',
    }),
  ),
  maintainers: t.Optional(
    t.Array(ReleaseMaintainerSchema, {
      description: 'A list of name and URL/email address combinations for the maintainer(s)',
    }),
  ),
  name: t.Optional(t.String({ description: 'The name of the chart. Required.' })),
  sources: t.Optional(
    t.Array(t.String(), { description: 'Source is the URL to the source code of this chart' }),
  ),
  tags: t.Optional(t.String({ description: 'The tags to check to enable chart' })),
  type: t.Optional(t.String({ description: 'Specifies the chart type: application or library' })),
  version: t.Optional(
    t.String({ description: 'A SemVer 2 conformant version string of the chart. Required.' }),
  ),
})

export const ReleaseChartSchema = t.Object({
  files: t.Optional(
    t.Array(ReleaseFileSchema, {
      description: 'Files are miscellaneous files in a chart archive,\ne.g. README, LICENSE, etc.',
    }),
  ),
  lock: t.Optional(ReleaseLockSchema),
  metadata: t.Optional(ReleaseMetadataSchema),
  schema: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description: 'Schema is an optional JSON schema for imposing structure on Values',
    }),
  ),
  templates: t.Optional(t.Array(ReleaseFileSchema, { description: 'Templates for this chart.' })),
  values: t.Optional(
    t.Record(t.String(), t.Unknown(), { description: 'Values are default config for this chart.' }),
  ),
})

export const ReleaseChartReferenceSchema = t.Object({
  chartPath: t.Optional(t.String()),
  registryID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  repoURL: t.Optional(t.String()),
})

export const UnstructuredUnstructuredSchema = t.Object({
  Object: t.Optional(
    t.Object(
      {},
      {
        description:
          'Object is a JSON compatible map with string, float, int, bool, []interface{}, or\nmap[string]interface{}\nchildren.',
      },
    ),
  ),
})

export const ReleaseInfoSchema = t.Object({
  deleted: t.Optional(t.String({ description: 'Deleted tracks when this object was deleted.' })),
  description: t.Optional(
    t.String({ description: 'Description is human-friendly "log entry" about this release.' }),
  ),
  first_deployed: t.Optional(
    t.String({ description: 'FirstDeployed is when the release was first deployed.' }),
  ),
  last_deployed: t.Optional(
    t.String({ description: 'LastDeployed is when the release was last deployed.' }),
  ),
  notes: t.Optional(
    t.String({ description: 'Contains the rendered templates/NOTES.txt if available' }),
  ),
  resources: t.Optional(
    t.Array(UnstructuredUnstructuredSchema, {
      description: 'Resources is the list of resources that are part of the release',
    }),
  ),
  status: t.Optional(t.String({ description: 'Status is the current state of the release' })),
})

export const ReleaseValuesSchema = t.Object({
  computedValues: t.Optional(t.String()),
  userSuppliedValues: t.Optional(t.String()),
})

export const ReleaseReleaseSchema = t.Object({
  appVersion: t.Optional(
    t.String({ description: 'AppVersion is the app version of the release.' }),
  ),
  chart: t.Optional(ReleaseChartSchema),
  chartReference: t.Optional(ReleaseChartReferenceSchema),
  config: t.Optional(
    t.Record(t.String(), t.Unknown(), {
      description:
        'Config is the set of extra Values added to the chart.\nThese values override the default values inside of the chart.',
    }),
  ),
  hooks: t.Optional(
    t.Array(GithubComPortainerPortainerPkgLibhelmReleaseHookSchema, {
      description: 'Hooks are all of the hooks declared for this release.',
    }),
  ),
  info: t.Optional(ReleaseInfoSchema),
  manifest: t.Optional(
    t.String({ description: 'Manifest is the string representation of the rendered template.' }),
  ),
  name: t.Optional(t.String({ description: 'Name is the name of the release' })),
  namespace: t.Optional(
    t.String({ description: 'Namespace is the kubernetes namespace of the release.' }),
  ),
  stackID: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'StackID is the ID of the Portainer stack associated with this release (if using GitOps)',
    }),
  ),
  values: t.Optional(ReleaseValuesSchema),
  version: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Version is an int which represents the revision of the release.',
    }),
  ),
})

export const ReleaseReleaseElementSchema = t.Object({
  appVersion: t.Optional(t.String()),
  chart: t.Optional(t.String()),
  name: t.Optional(t.String()),
  namespace: t.Optional(t.String()),
  revision: t.Optional(t.String()),
  status: t.Optional(t.String()),
  updated: t.Optional(t.String()),
})

export const ResourcecontrolsResourceControlCreatePayloadSchema = t.Object({
  AdministratorsOnly: t.Optional(
    t.Boolean({ example: true, description: 'Permit access to resource only to admins' }),
  ),
  Public: t.Optional(
    t.Boolean({
      example: true,
      description: 'Permit access to the associated resource to any user',
    }),
  ),
  ResourceID: t.String({
    example: '617c5f22bb9b023d6daab7cba43a57576f83492867bc767d1c59416b065e5f08',
  }),
  SubResourceIDs: t.Optional(
    t.Array(t.String(), {
      example: ['617c5f22bb9b023d6daab7cba43a57576f83492867bc767d1c59416b065e5f08'],
      description: 'List of Docker resources that will inherit this access control',
    }),
  ),
  Teams: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), {
      example: [56, 7],
      description: 'List of team identifiers with access to the associated resource',
    }),
  ),
  Type: PortainerResourceControlTypeSchema,
  Users: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), {
      example: [1, 4],
      description: 'List of user identifiers with access to the associated resource',
    }),
  ),
})

export const ResourcecontrolsResourceControlUpdatePayloadSchema = t.Object({
  AdministratorsOnly: t.Optional(
    t.Boolean({ example: true, description: 'Permit access to resource only to admins' }),
  ),
  Public: t.Optional(
    t.Boolean({
      example: true,
      description: 'Permit access to the associated resource to any user',
    }),
  ),
  Teams: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), {
      example: [7],
      description: 'List of team identifiers with access to the associated resource',
    }),
  ),
  Users: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), {
      example: [4],
      description: 'List of user identifiers with access to the associated resource',
    }),
  ),
})

export const SettingsPublicSettingsResponseSchema = t.Object({
  AuthenticationMethod: t.Optional(PortainerAuthenticationMethodSchema),
  Edge: t.Optional(
    t.Object({
      CheckinInterval: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 60,
          description:
            'The check in interval for edge agent (in seconds) - used in non async mode [seconds]',
        }),
      ),
      CommandInterval: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 60,
          description:
            'The command list interval for edge agent - used in edge async mode [seconds]',
        }),
      ),
      PingInterval: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 60,
          description: 'The ping interval for edge agent - used in edge async mode [seconds]',
        }),
      ),
      SnapshotInterval: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 60,
          description: 'The snapshot interval for edge agent - used in edge async mode [seconds]',
        }),
      ),
    }),
  ),
  EnableEdgeComputeFeatures: t.Optional(
    t.Boolean({ example: true, description: 'Whether edge compute features are enabled' }),
  ),
  Features: t.Optional(
    t.Record(t.String(), t.Boolean(), { description: 'Supported feature flags' }),
  ),
  GlobalDeploymentOptions: t.Optional(PortainerGlobalDeploymentOptionsSchema),
  IsDockerDesktopExtension: t.Optional(t.Boolean({ example: false })),
  KubeconfigExpiry: t.Optional(
    t.String({ example: '24h', description: 'The expiry of a Kubeconfig', default: '0' }),
  ),
  LogoURL: t.Optional(
    t.String({
      example: 'https://mycompany.mydomain.tld/logo.png',
      description:
        'URL to a logo that will be displayed on the login page as well as on top of the sidebar. Will use default Portainer logo when value is empty string',
    }),
  ),
  OAuthLoginURI: t.Optional(
    t.String({ example: 'https://gitlab.com/oauth', description: 'The URL used for oauth login' }),
  ),
  OAuthLogoutURI: t.Optional(
    t.String({
      example: 'https://gitlab.com/oauth/logout',
      description: 'The URL used for oauth logout',
    }),
  ),
  RequiredPasswordLength: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'The minimum required length for a password of any user when using internal auth mode',
    }),
  ),
  RequiresSetupToken: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Whether the setup wizard must send the X-Setup-Token header for admin init / restore',
    }),
  ),
  TeamSync: t.Optional(t.Boolean({ example: true, description: 'Whether team sync is enabled' })),
})

export const SettingsSettingsUpdatePayloadSchema = t.Object({
  AuthenticationMethod: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'Active authentication method for the Portainer instance. Valid values are: 1 for internal, 2 for LDAP, or 3 for oauth',
    }),
  ),
  BlackListedLabels: t.Optional(
    t.Array(PortainerPairSchema, {
      description:
        'A list of label name & value that will be used to hide containers when querying containers',
    }),
  ),
  EdgeAgentCheckinInterval: t.Optional(t.Integer({ maximum: 9007199254740991, example: 5 })),
  EdgePortainerURL: t.Optional(
    t.String({ description: 'EdgePortainerURL is the URL that is exposed to edge agents' }),
  ),
  EnableEdgeComputeFeatures: t.Optional(
    t.Boolean({ example: true, description: 'Whether edge compute features are enabled' }),
  ),
  EnforceEdgeID: t.Optional(
    t.Boolean({
      example: false,
      description: 'EnforceEdgeID makes Portainer store the Edge ID instead of accepting anyone',
    }),
  ),
  ForceSecureCookies: t.Optional(
    t.Boolean({
      example: false,
      description:
        'ForceSecureCookies forces the Secure attribute on auth cookies regardless of the detected scheme',
    }),
  ),
  GlobalDeploymentOptions: t.Optional(PortainerGlobalDeploymentOptionsSchema),
  HelmRepositoryURL: t.Optional(
    t.String({ example: 'https://charts.bitnami.com/bitnami', description: 'Helm repository URL' }),
  ),
  InternalAuthSettings: t.Optional(PortainerInternalAuthSettingsSchema),
  KubeconfigExpiry: t.Optional(
    t.String({ example: '24h', description: 'The expiry of a Kubeconfig', default: '0' }),
  ),
  KubectlShellImage: t.Optional(
    t.String({ example: 'portainer/kubectl-shell:latest', description: 'Kubectl Shell Image' }),
  ),
  LDAPSettings: t.Optional(PortainerLDAPSettingsSchema),
  LogoURL: t.Optional(
    t.String({
      example: 'https://mycompany.mydomain.tld/logo.png',
      description:
        'URL to a logo that will be displayed on the login page as well as on top of the sidebar. Will use default Portainer logo when value is empty string',
    }),
  ),
  OAuthSettings: t.Optional(PortainerOAuthSettingsSchema),
  SnapshotInterval: t.Optional(
    t.String({
      example: '5m',
      description: 'The interval in which environment(endpoint) snapshots are created',
    }),
  ),
  TemplatesURL: t.Optional(
    t.String({
      example: 'https://raw.githubusercontent.com/portainer/templates/master/templates.json',
      description:
        'URL to the templates that will be displayed in the UI when navigating to App Templates',
    }),
  ),
  TrustOnFirstConnect: t.Optional(
    t.Boolean({
      example: false,
      description: 'TrustOnFirstConnect makes Portainer accepting edge agent connection by default',
    }),
  ),
  UserSessionTimeout: t.Optional(
    t.String({ example: '5m', description: 'The duration of a user session' }),
  ),
})

export const SourcesConnectionTestResultSchema = t.Object({
  error: t.Optional(t.String()),
  success: t.Optional(t.Boolean()),
})

export const SourcesGitAuthenticationPayloadSchema = t.Object({
  password: t.Optional(t.String()),
  username: t.Optional(t.String()),
})

export const SourcesGitAuthenticationUpdatePayloadSchema = t.Object({
  password: t.Optional(t.String()),
  username: t.Optional(t.String()),
})

export const SourcesGitSourceCreatePayloadSchema = t.Object({
  administratorsOnly: t.Optional(t.Boolean({ example: true })),
  authentication: t.Optional(SourcesGitAuthenticationPayloadSchema),
  interval: t.Optional(t.String()),
  name: t.Optional(t.String()),
  public: t.Optional(t.Boolean({ example: true })),
  teamAccesses: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  tlsSkipVerify: t.Optional(t.Boolean()),
  url: t.String(),
  userAccesses: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
})

export const SourcesGitSourceUpdatePayloadSchema = t.Object({
  authentication: t.Optional(SourcesGitAuthenticationUpdatePayloadSchema),
  interval: t.Optional(t.String()),
  name: t.Optional(t.String()),
  tlsSkipVerify: t.Optional(t.Boolean()),
  url: t.Optional(t.String()),
})

export const WorkflowsStatusSchema = t.UnionEnum(
  ['healthy', 'syncing', 'error', 'paused', 'unknown'],
  { default: undefined },
)

export const SourcesSourceTypeSchema = t.UnionEnum(['git', 'helm', 'oci'], { default: undefined })

export const SourcesSourceSchema = t.Object({
  environments: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  error: t.Optional(t.String()),
  id: t.Integer({ maximum: 9007199254740991 }),
  interval: t.Optional(t.String({ example: '5m' })),
  lastSync: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.String(),
  status: WorkflowsStatusSchema,
  type: SourcesSourceTypeSchema,
  url: t.String(),
  usedBy: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const SourcesSourceAccessSchema = t.Object({
  public: t.Optional(t.Boolean()),
  teams: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  users: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
})

export const SourcesSourceAccessUpdatePayloadSchema = t.Object({
  public: t.Optional(t.Boolean()),
  teams: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  users: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
})

export const SourcesGitAuthInfoSchema = t.Object({ username: t.Optional(t.String()) })

export const SourcesConnectionInfoSchema = t.Object({
  authentication: t.Optional(SourcesGitAuthInfoSchema),
  tlsSkipVerify: t.Optional(t.Boolean()),
})

export const SourcesSourceDetailSchema = t.Object({
  access: t.Optional(SourcesSourceAccessSchema),
  connection: SourcesConnectionInfoSchema,
  error: t.Optional(t.String()),
  id: t.Integer({ maximum: 9007199254740991 }),
  interval: t.Optional(t.String({ example: '5m' })),
  lastSync: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.String(),
  status: WorkflowsStatusSchema,
  type: SourcesSourceTypeSchema,
  url: t.String(),
})

export const SourcesStatusSchema = t.UnionEnum(['unknown', 'healthy', 'error'], {
  default: undefined,
})

export const WorkflowsDeploymentPlatformSchema = t.UnionEnum(
  ['dockerStandalone', 'dockerSwarm', 'kubernetes'],
  { default: undefined },
)

export const WorkflowsWorkflowPhaseStatusSchema = t.Object({
  error: t.Optional(t.String()),
  status: t.Optional(WorkflowsStatusSchema),
})

export const WorkflowsWorkflowStatusObjectSchema = t.Object({
  artifact: t.Optional(WorkflowsWorkflowPhaseStatusSchema),
  source: t.Optional(WorkflowsWorkflowPhaseStatusSchema),
  target: t.Optional(WorkflowsWorkflowPhaseStatusSchema),
})

export const WorkflowsTargetSchema = t.Object({
  edgeGroupIds: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  endpointId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  groupStatus: t.Optional(t.Record(t.String(), WorkflowsStatusSchema)),
  namespace: t.Optional(t.String()),
  resolvedEndpointIds: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
})

export const WorkflowsTypeSchema = t.UnionEnum(['stack', 'edgeStack'], { default: undefined })

export const SourcesWorkflowSchema = t.Object({
  creationDate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  gitConfig: t.Optional(GittypesRepoConfigSchema),
  id: t.Integer({ maximum: 9007199254740991 }),
  lastSyncDate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.String(),
  platform: WorkflowsDeploymentPlatformSchema,
  sourceId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  status: WorkflowsWorkflowStatusObjectSchema,
  target: WorkflowsTargetSchema,
  type: WorkflowsTypeSchema,
})

export const SslSslUpdatePayloadSchema = t.Object({
  Cert: t.Optional(t.String({ description: 'SSL Certificates' })),
  HTTPEnabled: t.Optional(t.Boolean()),
  Key: t.Optional(t.String()),
})

export const StacksComposeStackFromFileContentPayloadSchema = t.Object({
  Env: t.Optional(
    t.Array(PortainerPairSchema, {
      description: 'A list of environment variables used during stack deployment',
    }),
  ),
  FromAppTemplate: t.Optional(
    t.Boolean({ example: false, description: 'Whether the stack is from a app template' }),
  ),
  Name: t.String({ example: 'myStack', description: 'Name of the stack' }),
  StackFileContent: t.String({
    example: 'version: 3\n services:\n web:\n image:nginx',
    description: 'Content of the Stack file',
  }),
})

export const StacksComposeStackFromGitRepositoryPayloadSchema = t.Object({
  AdditionalFiles: t.Optional(
    t.Array(t.String(), {
      example: ['[nz.compose.yml', ' uat.compose.yml]'],
      description: 'Applicable when deploying with multiple stack files',
    }),
  ),
  AutoUpdate: t.Optional(PortainerAutoUpdateSettingsSchema),
  ComposeFile: t.Optional(
    t.String({
      example: 'docker-compose.yml',
      description: 'Path to the Stack file inside the Git repository',
      default: 'docker-compose.yml',
    }),
  ),
  Env: t.Optional(
    t.Array(PortainerPairSchema, {
      description: 'A list of environment variables used during stack deployment',
    }),
  ),
  FromAppTemplate: t.Optional(
    t.Boolean({ example: false, description: 'Whether the stack is from a app template' }),
  ),
  Name: t.String({ example: 'myStack', description: 'Name of the stack' }),
  RepositoryAuthentication: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
    }),
  ),
  RepositoryPassword: t.Optional(
    t.String({
      example: 'myGitPassword',
      description: 'Deprecated: use SourceID instead. Password used in basic authentication.',
    }),
  ),
  RepositoryReferenceName: t.Optional(
    t.String({
      example: 'refs/heads/master',
      description: 'Reference name of a Git repository hosting the Stack file',
    }),
  ),
  RepositoryURL: t.Optional(
    t.String({
      example: 'https://github.com/openfaas/faas',
      description:
        'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
    }),
  ),
  RepositoryUsername: t.Optional(
    t.String({
      example: 'myGitUsername',
      description: 'Deprecated: use SourceID instead. Username used in basic authentication.',
    }),
  ),
  SourceID: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
    }),
  ),
  TLSSkipVerify: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
    }),
  ),
})

export const StacksCreateKubernetesStackResponseSchema = t.Object({
  Output: t.Optional(t.String()),
})

export const StacksKubernetesGitDeploymentPayloadSchema = t.Object({
  AdditionalFiles: t.Optional(t.Array(t.String())),
  AutoUpdate: t.Optional(PortainerAutoUpdateSettingsSchema),
  ComposeFormat: t.Optional(t.Boolean()),
  ManifestFile: t.Optional(t.String()),
  Namespace: t.Optional(t.String()),
  RepositoryAuthentication: t.Optional(
    t.Boolean({
      description:
        'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
    }),
  ),
  RepositoryPassword: t.Optional(
    t.String({
      description: 'Deprecated: use SourceID instead. Password used in basic authentication.',
    }),
  ),
  RepositoryReferenceName: t.Optional(
    t.String({
      description:
        'Deprecated: use SourceID instead. Reference name of a Git repository hosting the Stack file.',
    }),
  ),
  RepositoryURL: t.Optional(
    t.String({
      description:
        'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
    }),
  ),
  RepositoryUsername: t.Optional(
    t.String({
      description: 'Deprecated: use SourceID instead. Username used in basic authentication.',
    }),
  ),
  SourceID: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
    }),
  ),
  StackName: t.Optional(t.String()),
  TLSSkipVerify: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
    }),
  ),
})

export const StacksKubernetesManifestURLDeploymentPayloadSchema = t.Object({
  ComposeFormat: t.Optional(t.Boolean()),
  ManifestURL: t.Optional(t.String()),
  Namespace: t.Optional(t.String()),
  StackName: t.Optional(t.String()),
})

export const StacksKubernetesStringDeploymentPayloadSchema = t.Object({
  ComposeFormat: t.Optional(t.Boolean()),
  FromAppTemplate: t.Optional(
    t.Boolean({ example: false, description: 'Whether the stack is from a app template' }),
  ),
  Namespace: t.Optional(t.String()),
  StackFileContent: t.Optional(t.String()),
  StackName: t.Optional(t.String()),
})

export const StacksStackFileResponseSchema = t.Object({
  StackFileContent: t.Optional(
    t.String({
      example: 'version: 3\n services:\n web:\n image:nginx',
      description: 'Content of the Stack file',
    }),
  ),
})

export const StacksStackGitRedeployPayloadSchema = t.Object({
  Env: t.Optional(t.Array(PortainerPairSchema)),
  Prune: t.Optional(t.Boolean()),
  PullImage: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Deprecated(2.36): use RepullImageAndRedeploy instead for cleaner responsibility\nForce a pulling to current image with the original tag though the image is already the latest',
    }),
  ),
  RepositoryAuthentication: t.Optional(
    t.Boolean({
      description:
        'When true and RepositoryPassword is non-empty, stored credentials are replaced.',
    }),
  ),
  RepositoryPassword: t.Optional(
    t.String({
      description:
        'Non-empty value (with RepositoryAuthentication=true) replaces stored credentials; leave blank to keep them.',
    }),
  ),
  RepositoryReferenceName: t.Optional(t.String()),
  RepositoryUsername: t.Optional(t.String()),
  RepullImageAndRedeploy: t.Optional(
    t.Boolean({
      description:
        'RepullImageAndRedeploy indicates whether to force repulling images and redeploying the stack',
    }),
  ),
  StackName: t.Optional(t.String()),
})

export const StacksStackGitUpdatePayloadSchema = t.Object({
  AdditionalFiles: t.Optional(t.Array(t.String())),
  AutoUpdate: t.Optional(PortainerAutoUpdateSettingsSchema),
  ConfigFilePath: t.Optional(t.String()),
  Env: t.Optional(t.Array(PortainerPairSchema)),
  Prune: t.Optional(t.Boolean()),
  RepositoryAuthentication: t.Optional(
    t.Boolean({
      description:
        'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
    }),
  ),
  RepositoryPassword: t.Optional(
    t.String({
      description: 'Deprecated: use SourceID instead. Password used in basic authentication.',
    }),
  ),
  RepositoryReferenceName: t.Optional(t.String()),
  RepositoryURL: t.Optional(
    t.String({
      description:
        'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
    }),
  ),
  RepositoryUsername: t.Optional(
    t.String({
      description: 'Deprecated: use SourceID instead. Username used in basic authentication.',
    }),
  ),
  SourceID: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
    }),
  ),
  TLSSkipVerify: t.Optional(
    t.Boolean({
      description:
        'Deprecated: use SourceID instead. Skip TLS verification when cloning the Git repository.',
    }),
  ),
})

export const StacksStackMigratePayloadSchema = t.Object({
  EndpointID: t.Integer({
    maximum: 9007199254740991,
    example: 2,
    description:
      'Environment(Endpoint) identifier of the target environment(endpoint) where the stack will be relocated',
  }),
  Name: t.Optional(
    t.String({ example: 'new-stack', description: 'If provided will rename the migrated stack' }),
  ),
  SwarmID: t.Optional(
    t.String({
      example: 'jpofkc0i9uo9wtx1zesuk649w',
      description:
        'Swarm cluster identifier, must match the identifier of the cluster where the stack will be relocated',
    }),
  ),
})

export const StacksStackResponseSchema = t.Object({
  AdditionalFiles: t.Optional(
    t.Array(t.String(), { description: 'Only applies when deploying stack with multiple files' }),
  ),
  AutoUpdate: t.Optional(PortainerAutoUpdateSettingsSchema),
  CreatedBy: t.Optional(
    t.String({ example: 'admin', description: 'The username which created this stack' }),
  ),
  CreationDate: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1587399600,
      description: 'The date in unix time when stack was created',
    }),
  ),
  CurrentDeploymentInfo: t.Optional(PortainerStackDeploymentInfoSchema),
  DeploymentStartStatus: t.Optional(PortainerStackStatusSchema),
  DeploymentStatus: t.Optional(
    t.Array(PortainerStackDeploymentStatusSchema, {
      description:
        'DeploymentStatus records the status progression of the current deployment.\nCleared when a new deployment starts.',
    }),
  ),
  EndpointId: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'Environment(Endpoint) identifier. Reference the environment(endpoint) that will be used for deployment',
    }),
  ),
  EntryPoint: t.Optional(
    t.String({
      example: 'docker-compose.yml',
      description:
        'EntryPoint is the path to the config file relative to the project root.\nNOTE: For git stacks this mirrors GitConfig.ConfigFilePath and the two are kept in sync\nby stackUpdateGit. The deploy command builder (compose_unpacker_cmd_builder) uses this\nfield directly; Kubernetes deploy and git clone operations use GitConfig.ConfigFilePath.',
    }),
  ),
  Env: t.Optional(
    t.Array(PortainerPairSchema, {
      description: 'A list of environment(endpoint) variables used during stack deployment',
    }),
  ),
  FromAppTemplate: t.Optional(
    t.Boolean({ example: false, description: 'Whether the stack is from a app template' }),
  ),
  GitConfig: t.Optional(GittypesRepoConfigSchema),
  GitSourceId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  Id: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1, description: 'Stack Identifier' }),
  ),
  Name: t.Optional(t.String({ example: 'myStack', description: 'Stack name' })),
  Namespace: t.Optional(
    t.String({
      example: 'default',
      description: 'Kubernetes namespace if stack is a kube application',
    }),
  ),
  Option: t.Optional(PortainerStackOptionSchema),
  ProjectPath: t.Optional(
    t.String({
      example: '/data/compose/myStack_jpofkc0i9uo9wtx1zesuk649w',
      description: 'Path on disk to the repository hosting the Stack file',
    }),
  ),
  ResourceControl: t.Optional(PortainerResourceControlSchema),
  Status: t.Optional(PortainerStackStatusSchema),
  SwarmId: t.Optional(
    t.String({
      example: 'jpofkc0i9uo9wtx1zesuk649w',
      description: 'Cluster identifier of the Swarm cluster where the stack is deployed',
    }),
  ),
  Type: t.Optional(PortainerStackTypeSchema),
  UpdateDate: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1587399600,
      description: 'The date in unix time when stack was last updated',
    }),
  ),
  UpdatedBy: t.Optional(
    t.String({ example: 'bob', description: 'The username which last updated this stack' }),
  ),
  WorkflowID: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'WorkflowID is the ID of the Workflow that owns the Source for this stack.',
    }),
  ),
})

export const StacksSwarmStackFromFileContentPayloadSchema = t.Object({
  Env: t.Optional(
    t.Array(PortainerPairSchema, {
      description: 'A list of environment variables used during stack deployment',
    }),
  ),
  FromAppTemplate: t.Optional(
    t.Boolean({ example: false, description: 'Whether the stack is from a app template' }),
  ),
  Name: t.String({ example: 'myStack', description: 'Name of the stack' }),
  StackFileContent: t.String({
    example: 'version: 3\n services:\n web:\n image:nginx',
    description: 'Content of the Stack file',
  }),
  SwarmID: t.String({
    example: 'jpofkc0i9uo9wtx1zesuk649w',
    description: 'Swarm cluster identifier',
  }),
})

export const StacksSwarmStackFromGitRepositoryPayloadSchema = t.Object({
  AdditionalFiles: t.Optional(
    t.Array(t.String(), {
      example: ['[nz.compose.yml', ' uat.compose.yml]'],
      description: 'Applicable when deploying with multiple stack files',
    }),
  ),
  AutoUpdate: t.Optional(PortainerAutoUpdateSettingsSchema),
  ComposeFile: t.Optional(
    t.String({
      example: 'docker-compose.yml',
      description: 'Path to the Stack file inside the Git repository',
      default: 'docker-compose.yml',
    }),
  ),
  Env: t.Optional(
    t.Array(PortainerPairSchema, {
      description: 'A list of environment variables used during stack deployment',
    }),
  ),
  FromAppTemplate: t.Optional(
    t.Boolean({ example: false, description: 'Whether the stack is from a app template' }),
  ),
  Name: t.String({ example: 'myStack', description: 'Name of the stack' }),
  RepositoryAuthentication: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
    }),
  ),
  RepositoryPassword: t.Optional(
    t.String({
      example: 'myGitPassword',
      description: 'Deprecated: use SourceID instead. Password used in basic authentication.',
    }),
  ),
  RepositoryReferenceName: t.Optional(
    t.String({
      example: 'refs/heads/master',
      description: 'Reference name of a Git repository hosting the Stack file',
    }),
  ),
  RepositoryURL: t.Optional(
    t.String({
      example: 'https://github.com/openfaas/faas',
      description:
        'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
    }),
  ),
  RepositoryUsername: t.Optional(
    t.String({
      example: 'myGitUsername',
      description: 'Deprecated: use SourceID instead. Username used in basic authentication.',
    }),
  ),
  SourceID: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
    }),
  ),
  SwarmID: t.String({
    example: 'jpofkc0i9uo9wtx1zesuk649w',
    description: 'Swarm cluster identifier',
  }),
  TLSSkipVerify: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
    }),
  ),
})

export const StacksUpdateSwarmStackPayloadSchema = t.Object({
  Env: t.Optional(
    t.Array(PortainerPairSchema, {
      description: 'A list of environment(endpoint) variables used during stack deployment',
    }),
  ),
  Prune: t.Optional(
    t.Boolean({ example: true, description: 'Prune services that are no longer referenced' }),
  ),
  PullImage: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Deprecated(2.36): use RepullImageAndRedeploy instead for cleaner responsibility\nForce a pulling to current image with the original tag though the image is already the latest',
    }),
  ),
  RepullImageAndRedeploy: t.Optional(
    t.Boolean({
      description:
        'RepullImageAndRedeploy indicates whether to force repulling images and redeploying the stack',
    }),
  ),
  StackFileContent: t.Optional(
    t.String({
      example: 'version: 3\n services:\n web:\n image:nginx',
      description: 'New content of the Stack file',
    }),
  ),
})

export const SwarmServiceUpdateResponseSchema = t.Object({
  Warnings: t.Optional(t.Array(t.String(), { description: 'Optional warning messages' })),
})

export const SystemNodesCountResponseSchema = t.Object({
  nodes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const SystemStatusSchema = t.Object({
  InstanceID: t.Optional(
    t.String({
      example: '299ab403-70a8-4c05-92f7-bf7a994d50df',
      description: 'Server Instance ID',
    }),
  ),
  Version: t.Optional(t.String({ example: '2.0.0', description: 'Portainer API version' })),
})

export const SystemSystemInfoResponseSchema = t.Object({
  agents: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  edgeAgents: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  platform: t.Optional(PlatformContainerPlatformSchema),
})

export const SystemVersionResponseSchema = t.Object({
  Build: t.Optional(BuildBuildInfoSchema),
  DatabaseVersion: t.Optional(t.String()),
  Dependencies: t.Optional(BuildDependenciesInfoSchema),
  LatestVersion: t.Optional(
    t.String({ example: '2.0.0', description: 'The latest version available' }),
  ),
  Runtime: t.Optional(BuildRuntimeInfoSchema),
  ServerEdition: t.Optional(t.String({ example: 'CE/EE' })),
  ServerVersion: t.Optional(t.String()),
  UpdateAvailable: t.Optional(
    t.Boolean({ example: false, description: 'Whether portainer has an update available' }),
  ),
  VersionSupport: t.Optional(t.String({ example: 'STS/LTS' })),
})

export const TagsTagCreatePayloadSchema = t.Object({ Name: t.String({ example: 'org/acme' }) })

export const TeammembershipsTeamMembershipCreatePayloadSchema = t.Object({
  Role: t.UnionEnum([1, 2], {
    example: 1,
    description: 'Role for the user inside the team (1 for leader and 2 for regular member)',
    default: undefined,
  }),
  TeamID: t.Integer({ maximum: 9007199254740991, example: 1, description: 'Team identifier' }),
  UserID: t.Integer({ maximum: 9007199254740991, example: 1, description: 'User identifier' }),
})

export const TeammembershipsTeamMembershipUpdatePayloadSchema = t.Object({
  Role: t.UnionEnum([1, 2], {
    example: 1,
    description: 'Role for the user inside the team (1 for leader and 2 for regular member)',
    default: undefined,
  }),
  TeamID: t.Integer({ maximum: 9007199254740991, example: 1, description: 'Team identifier' }),
  UserID: t.Integer({ maximum: 9007199254740991, example: 1, description: 'User identifier' }),
})

export const TeamsTeamCreatePayloadSchema = t.Object({
  Name: t.String({ example: 'developers', description: 'Name' }),
  TeamLeaders: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), {
      example: [3, 5],
      description: 'TeamLeaders',
    }),
  ),
})

export const TeamsTeamUpdatePayloadSchema = t.Object({
  Name: t.Optional(t.String({ example: 'developers', description: 'Name' })),
})

export const TemplatesFileResponseSchema = t.Object({
  FileContent: t.Optional(
    t.String({ example: 'version:2', description: 'The requested file content' }),
  ),
})

export const TemplatesListResponseSchema = t.Object({
  templates: t.Optional(t.Array(PortainerTemplateSchema)),
  version: t.Optional(t.String()),
})

export const UsersAccessLocationSchema = t.UnionEnum(['environment', 'environmentGroup'], {
  default: undefined,
})

export const UsersEffectiveAccessEntrySchema = t.Object({
  accessLocation: t.Optional(UsersAccessLocationSchema),
  endpointId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  endpointName: t.Optional(t.String()),
  groupId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  groupName: t.Optional(t.String()),
  roleId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  roleName: t.Optional(t.String()),
  rolePriority: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teamId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teamName: t.Optional(t.String()),
})

export const UsersAccessTokenResponseSchema = t.Object({
  apiKey: t.Optional(PortainerAPIKeySchema),
  rawAPIKey: t.Optional(t.String()),
})

export const UsersAddHelmRepoUrlPayloadSchema = t.Object({ url: t.Optional(t.String()) })

export const UsersAdminInitPayloadSchema = t.Object({
  Password: t.String({ example: 'admin-password', description: 'Password for the admin user' }),
  Username: t.String({ example: 'admin', description: 'Username for the admin user' }),
})

export const UsersHelmUserRepositoryResponseSchema = t.Object({
  GlobalRepository: t.Optional(t.String()),
  UserRepositories: t.Optional(t.Array(PortainerHelmUserRepositorySchema)),
})

export const UsersThemePayloadSchema = t.Object({
  color: t.Optional(
    t.UnionEnum(['dark', 'light', 'highcontrast', 'auto'], {
      example: 'dark',
      description: 'Color represents the color theme of the UI',
      default: undefined,
    }),
  ),
})

export const UsersUserAccessTokenCreatePayloadSchema = t.Object({
  description: t.String({ example: 'github-api-key' }),
  password: t.String({ example: 'password' }),
})

export const UsersUserCreatePayloadSchema = t.Object({
  Password: t.String({ example: 'cg9Wgky3' }),
  Role: t.UnionEnum([1, 2], {
    example: 2,
    description: 'User role (1 for administrator account and 2 for regular account)',
    default: undefined,
  }),
  Username: t.String({ example: 'bob' }),
})

export const UsersUserUpdatePasswordPayloadSchema = t.Object({
  NewPassword: t.String({ example: 'new_passwd', description: 'New Password' }),
  Password: t.String({ example: 'passwd', description: 'Current Password' }),
})

export const UsersUserUpdatePayloadSchema = t.Object({
  NewPassword: t.String({ example: 'asfj2emv' }),
  Password: t.String({ example: 'cg9Wgky3' }),
  Role: t.UnionEnum([1, 2], {
    example: 2,
    description: 'User role (1 for administrator account and 2 for regular account)',
    default: undefined,
  }),
  Theme: t.Optional(UsersThemePayloadSchema),
  UseCache: t.Boolean({ example: true }),
  Username: t.String({ example: 'bob' }),
})

export const V1beta1ContainerMetricsSchema = t.Object({
  name: t.Optional(
    t.String({ description: 'Container name corresponding to the one from pod.spec.containers.' }),
  ),
  usage: t.Optional(V1ResourceListSchema),
})

export const V1beta1NodeMetricsSchema = t.Object({
  apiVersion: t.Optional(
    t.String({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    }),
  ),
  metadata: t.Optional(V1ObjectMetaSchema),
  timestamp: t.Optional(
    t.String({
      description:
        'The following fields define time interval from which metrics were\ncollected from the interval [Timestamp-Window, Timestamp].',
    }),
  ),
  usage: t.Optional(V1ResourceListSchema),
  window: t.Optional(t.String()),
})

export const V1beta1NodeMetricsListSchema = t.Object({
  apiVersion: t.Optional(
    t.String({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    }),
  ),
  items: t.Optional(t.Array(V1beta1NodeMetricsSchema, { description: 'List of node metrics.' })),
  kind: t.Optional(
    t.String({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    }),
  ),
  metadata: t.Optional(V1ListMetaSchema),
})

export const V1beta1PodMetricsSchema = t.Object({
  apiVersion: t.Optional(
    t.String({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    }),
  ),
  containers: t.Optional(
    t.Array(V1beta1ContainerMetricsSchema, {
      description:
        'Metrics for all containers are collected within the same time window.\n+listType=atomic',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    }),
  ),
  metadata: t.Optional(V1ObjectMetaSchema),
  timestamp: t.Optional(
    t.String({
      description:
        'The following fields define time interval from which metrics were\ncollected from the interval [Timestamp-Window, Timestamp].',
    }),
  ),
  window: t.Optional(t.String()),
})

export const V1beta1PodMetricsListSchema = t.Object({
  apiVersion: t.Optional(
    t.String({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    }),
  ),
  items: t.Optional(t.Array(V1beta1PodMetricsSchema, { description: 'List of pod metrics.' })),
  kind: t.Optional(
    t.String({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    }),
  ),
  metadata: t.Optional(V1ListMetaSchema),
})

export const WebhooksWebhookCreatePayloadSchema = t.Object({
  EndpointID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  RegistryID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  ResourceID: t.Optional(t.String()),
  WebhookType: t.Optional(PortainerWebhookTypeSchema),
})

export const WebhooksWebhookUpdatePayloadSchema = t.Object({
  RegistryID: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const WorkflowsArtifactFileDetailSchema = t.Object({
  hash: t.Optional(t.String({ example: 'abc123' })),
  path: t.Optional(t.String({ example: 'portainer.yaml' })),
  pathError: t.Optional(t.String()),
  pathStatus: t.Optional(SourcesStatusSchema),
  ref: t.Optional(t.String({ example: 'refs/heads/main' })),
  refError: t.Optional(t.String()),
  refStatus: t.Optional(SourcesStatusSchema),
  sourceId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const WorkflowsArtifactDetailSchema = t.Object({
  autoUpdate: t.Optional(PortainerAutoUpdateSettingsSchema),
  creationDate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  files: t.Optional(t.Array(WorkflowsArtifactFileDetailSchema)),
  id: t.Integer({ maximum: 9007199254740991 }),
  lastSyncDate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.String(),
  platform: t.Optional(WorkflowsDeploymentPlatformSchema),
  status: t.Optional(WorkflowsWorkflowStatusObjectSchema),
  target: t.Optional(WorkflowsTargetSchema),
  type: WorkflowsTypeSchema,
})

export const WorkflowsStatusSummarySchema = t.Object({
  error: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  healthy: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  paused: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  syncing: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  unknown: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const WorkflowsWorkflowSchema = t.Object({
  artifacts: t.Optional(t.Array(WorkflowsArtifactDetailSchema)),
  creationDate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  id: t.Integer({ maximum: 9007199254740991 }),
  lastSyncDate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.String(),
  status: WorkflowsWorkflowStatusObjectSchema,
})
