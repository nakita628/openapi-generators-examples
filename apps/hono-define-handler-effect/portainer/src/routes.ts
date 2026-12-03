import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AuthAuthenticatePayloadSchema = Schema.Struct({
  Password: Schema.String.annotate({ description: 'Password', jsonSchemaExamples: ['mypassword'] }),
  Username: Schema.String.annotate({ description: 'Username', jsonSchemaExamples: ['admin'] }),
})

export type AuthAuthenticatePayload = Schema.Schema.Type<typeof AuthAuthenticatePayloadSchema>

export const AuthAuthenticateResponseSchema = Schema.Struct({
  jwt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'JWT token used to authenticate against the API',
      jsonSchemaExamples: [
        'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789abcdefghijklmnopqrstuvwxyzAB',
      ],
    }),
  ),
})

export type AuthAuthenticateResponse = Schema.Schema.Type<typeof AuthAuthenticateResponseSchema>

export const AuthOauthPayloadSchema = Schema.Struct({
  Code: Schema.optionalKey(
    Schema.String.annotate({ description: 'OAuth code returned from OAuth Provided' }),
  ),
})

export type AuthOauthPayload = Schema.Schema.Type<typeof AuthOauthPayloadSchema>

export const BackupBackupPayloadSchema = Schema.Struct({
  Password: Schema.optionalKey(Schema.String),
})

export type BackupBackupPayload = Schema.Schema.Type<typeof BackupBackupPayloadSchema>

export const BackupRestorePayloadSchema = Schema.Struct({
  FileContent: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
  FileName: Schema.optionalKey(Schema.String),
  Password: Schema.optionalKey(Schema.String),
})

export type BackupRestorePayload = Schema.Schema.Type<typeof BackupRestorePayloadSchema>

export const BuildBuildInfoSchema = Schema.Struct({
  BuildNumber: Schema.optionalKey(Schema.String),
  GitCommit: Schema.optionalKey(Schema.String),
  GoVersion: Schema.optionalKey(Schema.String),
  ImageTag: Schema.optionalKey(Schema.String),
  NodejsVersion: Schema.optionalKey(Schema.String),
  PnpmVersion: Schema.optionalKey(Schema.String),
  WebpackVersion: Schema.optionalKey(Schema.String),
})

export type BuildBuildInfo = Schema.Schema.Type<typeof BuildBuildInfoSchema>

export const BuildDependenciesInfoSchema = Schema.Struct({
  ComposeVersion: Schema.optionalKey(Schema.String),
  DockerVersion: Schema.optionalKey(Schema.String),
  HelmVersion: Schema.optionalKey(Schema.String),
  KubectlVersion: Schema.optionalKey(Schema.String),
})

export type BuildDependenciesInfo = Schema.Schema.Type<typeof BuildDependenciesInfoSchema>

export const BuildRuntimeInfoSchema = Schema.Struct({
  Env: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type BuildRuntimeInfo = Schema.Schema.Type<typeof BuildRuntimeInfoSchema>

export const ContainersContainerGpusResponseSchema = Schema.Struct({
  gpus: Schema.optionalKey(Schema.String),
})

export type ContainersContainerGpusResponse = Schema.Schema.Type<
  typeof ContainersContainerGpusResponseSchema
>

export const PortainerCustomTemplatePlatformSchema = Schema.Literals([0, 1, 2])

export type PortainerCustomTemplatePlatform = Schema.Schema.Type<
  typeof PortainerCustomTemplatePlatformSchema
>

export const PortainerStackTypeSchema = Schema.Literals([0, 1, 2, 3])

export type PortainerStackType = Schema.Schema.Type<typeof PortainerStackTypeSchema>

export const PortainerCustomTemplateVariableDefinitionSchema = Schema.Struct({
  defaultValue: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['default value'] }),
  ),
  description: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Description'] })),
  label: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['My Variable'] })),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['MY_VAR'] })),
})

export type PortainerCustomTemplateVariableDefinition = Schema.Schema.Type<
  typeof PortainerCustomTemplateVariableDefinitionSchema
>

export const CustomtemplatesCustomTemplateFromFileContentPayloadSchema = Schema.Struct({
  Description: Schema.String.annotate({
    description: 'Description of the template',
    jsonSchemaExamples: ['High performance web server'],
  }),
  EdgeTemplate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'EdgeTemplate indicates if this template purpose for Edge Stack',
      jsonSchemaExamples: [false],
    }),
  ),
  FileContent: Schema.String.annotate({ description: 'Content of stack file' }),
  Logo: Schema.optionalKey(
    Schema.String.annotate({
      description: "URL of the template's logo",
      jsonSchemaExamples: ['https://portainer.io/img/logo.svg'],
    }),
  ),
  Note: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A note that will be displayed in the UI. Supports HTML content',
      jsonSchemaExamples: ['This is my <b>custom</b> template'],
    }),
  ),
  Platform: Schema.optionalKey(
    PortainerCustomTemplatePlatformSchema.annotate({
      description:
        "Platform associated to the template.\nValid values are: 1 - 'linux', 2 - 'windows'\nRequired for Docker stacks",
      jsonSchemaExamples: [1],
    }),
  ),
  Title: Schema.String.annotate({
    description: 'Title of the template',
    jsonSchemaExamples: ['Nginx'],
  }),
  Type: PortainerStackTypeSchema.annotate({
    description: 'Type of created stack:\n* 1 - swarm\n* 2 - compose\n* 3 - kubernetes',
    jsonSchemaExamples: [1],
  }),
  Variables: Schema.optionalKey(
    Schema.Array(PortainerCustomTemplateVariableDefinitionSchema).annotate({
      description: 'Definitions of variables in the stack file',
    }),
  ),
})

export type CustomtemplatesCustomTemplateFromFileContentPayload = Schema.Schema.Type<
  typeof CustomtemplatesCustomTemplateFromFileContentPayloadSchema
>

export const CustomtemplatesCustomTemplateFromGitRepositoryPayloadSchema = Schema.Struct({
  ComposeFilePathInRepository: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('docker-compose.yml')),
  ).annotate({
    description: 'Path to the Stack file inside the Git repository',
    jsonSchemaExamples: ['docker-compose.yml'],
  }),
  Description: Schema.String.annotate({
    description: 'Description of the template',
    jsonSchemaExamples: ['High performance web server'],
  }),
  EdgeTemplate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'EdgeTemplate indicates if this template purpose for Edge Stack',
      jsonSchemaExamples: [false],
    }),
  ),
  IsComposeFormat: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'IsComposeFormat indicates if the Kubernetes template is created from a Docker Compose file',
      jsonSchemaExamples: [false],
    }),
  ),
  Logo: Schema.optionalKey(
    Schema.String.annotate({
      description: "URL of the template's logo",
      jsonSchemaExamples: ['https://portainer.io/img/logo.svg'],
    }),
  ),
  Note: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A note that will be displayed in the UI. Supports HTML content',
      jsonSchemaExamples: ['This is my <b>custom</b> template'],
    }),
  ),
  Platform: Schema.optionalKey(
    PortainerCustomTemplatePlatformSchema.annotate({
      description:
        "Platform associated to the template.\nValid values are: 1 - 'linux', 2 - 'windows'\nRequired for Docker stacks",
      jsonSchemaExamples: [1],
    }),
  ),
  RepositoryAuthentication: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
      jsonSchemaExamples: [true],
    }),
  ),
  RepositoryPassword: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated: use SourceID instead. Password used in basic authentication. Required when RepositoryAuthentication is true.',
      jsonSchemaExamples: ['myGitPassword'],
    }),
  ),
  RepositoryReferenceName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Reference name of a Git repository hosting the Stack file',
      jsonSchemaExamples: ['refs/heads/master'],
    }),
  ),
  RepositoryURL: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
      jsonSchemaExamples: ['https://github.com/openfaas/faas'],
    }),
  ),
  RepositoryUsername: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated: use SourceID instead. Username used in basic authentication. Required when RepositoryAuthentication is true.',
      jsonSchemaExamples: ['myGitUsername'],
    }),
  ),
  SourceID: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
    jsonSchemaExamples: [1],
  }),
  TLSSkipVerify: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
      jsonSchemaExamples: [false],
    }),
  ),
  Title: Schema.String.annotate({
    description: 'Title of the template',
    jsonSchemaExamples: ['Nginx'],
  }),
  Type: PortainerStackTypeSchema.annotate({
    description: 'Type of created stack:\n* 1 - swarm\n* 2 - compose\n* 3 - kubernetes',
    jsonSchemaExamples: [1],
  }),
  Variables: Schema.optionalKey(
    Schema.Array(PortainerCustomTemplateVariableDefinitionSchema).annotate({
      description: 'Definitions of variables in the stack file',
    }),
  ),
})

export type CustomtemplatesCustomTemplateFromGitRepositoryPayload = Schema.Schema.Type<
  typeof CustomtemplatesCustomTemplateFromGitRepositoryPayloadSchema
>

export const CustomtemplatesCustomTemplateUpdatePayloadSchema = Schema.Struct({
  ComposeFilePathInRepository: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('docker-compose.yml')),
  ).annotate({
    description: 'Path to the Stack file inside the Git repository',
    jsonSchemaExamples: ['docker-compose.yml'],
  }),
  Description: Schema.String.annotate({
    description: 'Description of the template',
    jsonSchemaExamples: ['High performance web server'],
  }),
  EdgeTemplate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'EdgeTemplate indicates if this template purpose for Edge Stack',
      jsonSchemaExamples: [false],
    }),
  ),
  FileContent: Schema.String.annotate({ description: 'Content of stack file' }),
  IsComposeFormat: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'IsComposeFormat indicates if the Kubernetes template is created from a Docker Compose file',
      jsonSchemaExamples: [false],
    }),
  ),
  Logo: Schema.optionalKey(
    Schema.String.annotate({
      description: "URL of the template's logo",
      jsonSchemaExamples: ['https://portainer.io/img/logo.svg'],
    }),
  ),
  Note: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A note that will be displayed in the UI. Supports HTML content',
      jsonSchemaExamples: ['This is my <b>custom</b> template'],
    }),
  ),
  Platform: Schema.optionalKey(
    PortainerCustomTemplatePlatformSchema.annotate({
      description:
        "Platform associated to the template.\nValid values are: 1 - 'linux', 2 - 'windows'\nRequired for Docker stacks",
      jsonSchemaExamples: [1],
    }),
  ),
  RepositoryAuthentication: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Deprecated: use SourceID instead. Use authentication to clone the Git repository.',
      jsonSchemaExamples: [true],
    }),
  ),
  RepositoryPassword: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated: use SourceID instead. Password used in basic authentication or token used in token authentication. Required when RepositoryAuthentication is true.',
      jsonSchemaExamples: ['myGitPassword'],
    }),
  ),
  RepositoryReferenceName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Reference name of a Git repository hosting the Stack file',
      jsonSchemaExamples: ['refs/heads/master'],
    }),
  ),
  RepositoryURL: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
      jsonSchemaExamples: ['https://github.com/openfaas/faas'],
    }),
  ),
  RepositoryUsername: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated: use SourceID instead. Username used in basic authentication. Required when RepositoryAuthentication is true.',
      jsonSchemaExamples: ['myGitUsername'],
    }),
  ),
  SourceID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
      jsonSchemaExamples: [1],
    }),
  ),
  TLSSkipVerify: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
      jsonSchemaExamples: [false],
    }),
  ),
  Title: Schema.String.annotate({
    description: 'Title of the template',
    jsonSchemaExamples: ['Nginx'],
  }),
  Type: PortainerStackTypeSchema.annotate({
    description: 'Type of created stack (1 - swarm, 2 - compose, 3 - kubernetes)',
    jsonSchemaExamples: [1],
  }),
  Variables: Schema.optionalKey(
    Schema.Array(PortainerCustomTemplateVariableDefinitionSchema).annotate({
      description: 'Definitions of variables in the stack file',
    }),
  ),
})

export type CustomtemplatesCustomTemplateUpdatePayload = Schema.Schema.Type<
  typeof CustomtemplatesCustomTemplateUpdatePayloadSchema
>

export const CustomtemplatesFileResponseSchema = Schema.Struct({
  FileContent: Schema.optionalKey(Schema.String),
})

export type CustomtemplatesFileResponse = Schema.Schema.Type<
  typeof CustomtemplatesFileResponseSchema
>

export const StatsContainerStatsSchema = Schema.Struct({
  healthy: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  running: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  stopped: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  unhealthy: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type StatsContainerStats = Schema.Schema.Type<typeof StatsContainerStatsSchema>

export const DockerImagesCountersSchema = Schema.Struct({
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type DockerImagesCounters = Schema.Schema.Type<typeof DockerImagesCountersSchema>

export const DockerDashboardResponseSchema = Schema.Struct({
  containers: Schema.optionalKey(StatsContainerStatsSchema),
  images: Schema.optionalKey(DockerImagesCountersSchema),
  networks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  services: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  stacks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  volumes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type DockerDashboardResponse = Schema.Schema.Type<typeof DockerDashboardResponseSchema>

export const EdgeDeployerOptionsPayloadSchema = Schema.Struct({
  ForceRecreate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'ForceRecreate is a flag indicating if the agent must force the redeployment of the stack.\nThis field is only used when the Force Redeployment is triggered.\nOnce the stack is redeployed, this field will be reset to false.\nFor standard edge agent, this field is used in agent side\nFor async edge agent, this field is used in both agent side and server side.\nThis flag drives `docker compose up --force-recreate` option',
    }),
  ),
  Prune: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Prune is a flag indicating if the agent must prune the containers or not when creating/updating an edge stack\nThis flag drives `docker compose up --remove-orphans` and `docker stack up --prune` options\nUsed only for EE',
    }),
  ),
  RemoveVolumes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'RemoveVolumes is a flag indicating if the agent must remove the named volumes declared\nin the compose file and anonymouse volumes attached to containers\nThis flag drives `docker compose down --volumes` option\nUsed only for EE',
    }),
  ),
})

export type EdgeDeployerOptionsPayload = Schema.Schema.Type<typeof EdgeDeployerOptionsPayloadSchema>

export const EdgeRegistryCredentialsSchema = Schema.Struct({
  Secret: Schema.optionalKey(Schema.String),
  ServerURL: Schema.optionalKey(Schema.String),
  Username: Schema.optionalKey(Schema.String),
})

export type EdgeRegistryCredentials = Schema.Schema.Type<typeof EdgeRegistryCredentialsSchema>

export const FilesystemDirEntrySchema = Schema.Struct({
  Content: Schema.optionalKey(Schema.String),
  IsFile: Schema.optionalKey(Schema.Boolean),
  Name: Schema.optionalKey(Schema.String),
  Permissions: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type FilesystemDirEntry = Schema.Schema.Type<typeof FilesystemDirEntrySchema>

export const PortainerPairSchema = Schema.Struct({
  name: Schema.String.annotate({ jsonSchemaExamples: ['name'] }),
  value: Schema.String.annotate({ jsonSchemaExamples: ['value'] }),
})

export type PortainerPair = Schema.Schema.Type<typeof PortainerPairSchema>

export const PortainerHelmConfigSchema = Schema.Struct({
  Atomic: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Atomic enables automatic rollback on deployment failure (equivalent to helm --atomic).\nUsed by both git repo and Helm repository deployments.',
      jsonSchemaExamples: [true],
    }),
  ),
  ChartName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ChartName is the name of the Helm chart within the repository.\nRequired for Helm repository deployments.',
      jsonSchemaExamples: ['nginx'],
    }),
  ),
  ChartPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ChartPath is the path to a Helm chart folder within the cloned git repository.\nUsed exclusively for git repo helm deployments. Mutually exclusive with ChartURL.',
      jsonSchemaExamples: ['charts/my-app'],
    }),
  ),
  ChartURL: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ChartURL is the URL of a Helm chart repository.\nUsed exclusively for Helm repository deployments. Mutually exclusive with ChartPath.',
      jsonSchemaExamples: ['https://charts.bitnami.com/bitnami'],
    }),
  ),
  ChartVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ChartVersion is the version of the Helm chart to deploy. Empty means latest.\nUsed exclusively for Helm repository deployments.',
      jsonSchemaExamples: ['15.0.0'],
    }),
  ),
  Namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Namespace is the Kubernetes namespace to deploy the Helm chart into.\nUsed by both git repo and Helm repository deployments.',
      jsonSchemaExamples: ['default'],
    }),
  ),
  Timeout: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Timeout sets the deadline for Helm operations (equivalent to helm --timeout, e.g. "5m0s").\nUsed by both git repo and Helm repository deployments.',
      jsonSchemaExamples: ['5m0s'],
    }),
  ),
  ValuesFiles: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'ValuesFiles is a list of relative paths to Helm values YAML files within the cloned git repository.\nUsed exclusively for git repo helm deployments.',
      jsonSchemaExamples: [["['values/prod.yaml'", " 'values/secrets.yaml']"]],
    }),
  ),
  ValuesInline: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ValuesInline is the inline YAML string of Helm values.\nUsed exclusively for Helm repository deployments.',
      jsonSchemaExamples: ['replicaCount: 2'],
    }),
  ),
})

export type PortainerHelmConfig = Schema.Schema.Type<typeof PortainerHelmConfigSchema>

export const EdgeStackPayloadSchema = Schema.Struct({
  AlwaysCloneGitRepoForRelativePath: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'AlwaysCloneGitRepoForRelativePath is a flag indicating if the agent must always clone the git repository for relative path.\nThis field is only valid when SupportRelativePath is true.\nUsed only for EE',
    }),
  ),
  CreatedBy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'CreatedBy is the username that created this stack\nUsed for adding labels to Kubernetes manifests',
    }),
  ),
  CreatedByUserId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'CreatedByUserId is the user ID that created this stack\nUsed for adding labels to Kubernetes manifests',
    }),
  ),
  DeployerOptionsPayload: Schema.optionalKey(EdgeDeployerOptionsPayloadSchema),
  DirEntries: Schema.optionalKey(
    Schema.Array(FilesystemDirEntrySchema).annotate({ description: 'Content of stack folder' }),
  ),
  EdgeUpdateID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'EdgeUpdateID is the ID of the edge update related to this stack.\nUsed only for EE',
    }),
  ),
  EntryFileName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the stack entry file' }),
  ),
  EnvVars: Schema.optionalKey(
    Schema.Array(PortainerPairSchema).annotate({
      description:
        'Used only for EE\nEnvVars is a list of environment variables to inject into the stack',
    }),
  ),
  FilesystemPath: Schema.optionalKey(
    Schema.String.annotate({ description: 'Mount point for relative path' }),
  ),
  ForceUpdate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'ForceUpdate is a flag indicating if the agent must force the update of the stack.\nUsed only for EE',
    }),
  ),
  HelmConfig: Schema.optionalKey(
    PortainerHelmConfigSchema.annotate({
      description: 'HelmConfig represents the Helm configuration for an edge stack',
    }),
  ),
  ID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the stack' }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the stack' })),
  Namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Namespace to use for kubernetes stack. Keep empty to use the manifest namespace.',
    }),
  ),
  PrePullImage: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'PrePullImage is a flag indicating if the agent must pull the image before deploying the stack.\nUsed only for EE',
    }),
  ),
  RePullImage: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'RePullImage is a flag indicating if the agent must pull the image if it is already present on the node.\nUsed only for EE',
    }),
  ),
  ReadyRePullImage: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Used only for EE async edge agent\nReadyRePullImage is a flag to indicate whether the auto update is trigger to re-pull image\nDeprecated(2.36): use DeployerOptionsPayload.ForceRecreate instead',
    }),
  ),
  RegistryCredentials: Schema.optionalKey(
    Schema.Array(EdgeRegistryCredentialsSchema).annotate({
      description:
        'RegistryCredentials holds the credentials for a Docker registry.\nUsed only for EE',
    }),
  ),
  RetryDeploy: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'RetryDeploy is a flag indicating if the agent must retry to deploy the stack if it fails.\nUsed only for EE',
    }),
  ),
  RetryPeriod: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'RetryPeriod specifies the duration, in seconds, for which the agent should continue attempting to deploy the stack after a failure\nUsed only for EE',
    }),
  ),
  RollbackTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'RollbackTo specifies the stack file version to rollback to (only support to rollback to the last version currently)',
    }),
  ),
  StackFileContent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Content of the stack file (for compatibility to agent version less than 2.19.0)',
    }),
  ),
  SupportPerDeviceConfigs: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the edge stack supports per device configs' }),
  ),
  SupportRelativePath: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Is relative path supported' }),
  ),
  Version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Version of the stack file' }),
  ),
})

export type EdgeStackPayload = Schema.Schema.Type<typeof EdgeStackPayloadSchema>

export const PortainerEndpointTypeSchema = Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7])

export type PortainerEndpointType = Schema.Schema.Type<typeof PortainerEndpointTypeSchema>

export const EdgegroupsDecoratedEdgeGroupSchema = Schema.Struct({
  Dynamic: Schema.optionalKey(Schema.Boolean),
  EndpointIds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Shadow to avoid exposing in the API',
    }),
  ),
  EndpointTypes: Schema.optionalKey(Schema.Array(PortainerEndpointTypeSchema)),
  Endpoints: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Deprecated: only used for API responses',
    }),
  ),
  HasEdgeJob: Schema.optionalKey(Schema.Boolean),
  HasEdgeStack: Schema.optionalKey(Schema.Boolean),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'EdgeGroup Identifier',
      jsonSchemaExamples: [1],
    }),
  ),
  Name: Schema.optionalKey(Schema.String),
  PartialMatch: Schema.optionalKey(Schema.Boolean),
  TagIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  TrustedEndpoints: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
})

export type EdgegroupsDecoratedEdgeGroup = Schema.Schema.Type<
  typeof EdgegroupsDecoratedEdgeGroupSchema
>

export const EdgegroupsEdgeGroupCreatePayloadSchema = Schema.Struct({
  Dynamic: Schema.optionalKey(Schema.Boolean),
  Endpoints: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  Name: Schema.optionalKey(Schema.String),
  PartialMatch: Schema.optionalKey(Schema.Boolean),
  TagIDs: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
})

export type EdgegroupsEdgeGroupCreatePayload = Schema.Schema.Type<
  typeof EdgegroupsEdgeGroupCreatePayloadSchema
>

export const EdgegroupsEdgeGroupUpdatePayloadSchema = Schema.Struct({
  Dynamic: Schema.optionalKey(Schema.Boolean),
  Endpoints: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  Name: Schema.optionalKey(Schema.String),
  PartialMatch: Schema.optionalKey(Schema.Boolean),
  TagIDs: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
})

export type EdgegroupsEdgeGroupUpdatePayload = Schema.Schema.Type<
  typeof EdgegroupsEdgeGroupUpdatePayloadSchema
>

export const EdgejobsEdgeJobCreateFromFileContentPayloadSchema = Schema.Struct({
  CronExpression: Schema.optionalKey(Schema.String),
  EdgeGroups: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  Endpoints: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  FileContent: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
  Recurring: Schema.optionalKey(Schema.Boolean),
})

export type EdgejobsEdgeJobCreateFromFileContentPayload = Schema.Schema.Type<
  typeof EdgejobsEdgeJobCreateFromFileContentPayloadSchema
>

export const EdgejobsEdgeJobFileResponseSchema = Schema.Struct({
  FileContent: Schema.optionalKey(Schema.String),
})

export type EdgejobsEdgeJobFileResponse = Schema.Schema.Type<
  typeof EdgejobsEdgeJobFileResponseSchema
>

export const EdgejobsEdgeJobUpdatePayloadSchema = Schema.Struct({
  CronExpression: Schema.optionalKey(Schema.String),
  EdgeGroups: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  Endpoints: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  FileContent: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
  Recurring: Schema.optionalKey(Schema.Boolean),
})

export type EdgejobsEdgeJobUpdatePayload = Schema.Schema.Type<
  typeof EdgejobsEdgeJobUpdatePayloadSchema
>

export const EdgejobsFileResponseSchema = Schema.Struct({
  FileContent: Schema.optionalKey(Schema.String),
})

export type EdgejobsFileResponse = Schema.Schema.Type<typeof EdgejobsFileResponseSchema>

export const PortainerEdgeJobLogsStatusSchema = Schema.Literals([0, 1, 2, 3])

export type PortainerEdgeJobLogsStatus = Schema.Schema.Type<typeof PortainerEdgeJobLogsStatusSchema>

export const EdgejobsTaskContainerSchema = Schema.Struct({
  EndpointId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  EndpointName: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.String),
  LogsStatus: Schema.optionalKey(PortainerEdgeJobLogsStatusSchema),
})

export type EdgejobsTaskContainer = Schema.Schema.Type<typeof EdgejobsTaskContainerSchema>

export const PortainerEdgeStackDeploymentTypeSchema = Schema.Literals([0, 1])

export type PortainerEdgeStackDeploymentType = Schema.Schema.Type<
  typeof PortainerEdgeStackDeploymentTypeSchema
>

export const EdgestacksEdgeStackFromGitRepositoryPayloadSchema = Schema.Struct({
  DeploymentType: Schema.optionalKey(
    PortainerEdgeStackDeploymentTypeSchema.annotate({
      description:
        "Deployment type to deploy this stack\nValid values are: 0 - 'compose', 1 - 'kubernetes'\ncompose is enabled only for docker environments\nkubernetes is enabled only for kubernetes environments",
      jsonSchemaExamples: [0],
    }),
  ),
  EdgeGroups: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
    description: 'List of identifiers of EdgeGroups',
    jsonSchemaExamples: [[1]],
  }),
  FilePathInRepository: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('docker-compose.yml')),
  ).annotate({
    description: 'Path to the Stack file inside the Git repository',
    jsonSchemaExamples: ['docker-compose.yml'],
  }),
  Name: Schema.String.annotate({
    description:
      'Name of the stack\nMax length: 255\nName must only contains lowercase characters, numbers, hyphens, or underscores\nName must start with a lowercase character or number\nExample: stack-name or stack_123 or stackName',
    jsonSchemaExamples: ['stack-name'],
  }),
  Registries: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'List of Registries to use for this stack',
    }),
  ),
  RepositoryAuthentication: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Deprecated: Use SourceID instead. Use basic authentication to clone the Git repository.',
      jsonSchemaExamples: [true],
    }),
  ),
  RepositoryPassword: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Deprecated: Use SourceID instead. Password used in basic authentication.',
      jsonSchemaExamples: ['myGitPassword'],
    }),
  ),
  RepositoryReferenceName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Reference name of a Git repository hosting the Stack file',
      jsonSchemaExamples: ['refs/heads/master'],
    }),
  ),
  RepositoryURL: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated: Use SourceID instead. URL of a Git repository hosting the Stack file.',
      jsonSchemaExamples: ['https://github.com/openfaas/faas'],
    }),
  ),
  RepositoryUsername: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Deprecated: Use SourceID instead. Username used in basic authentication.',
      jsonSchemaExamples: ['myGitUsername'],
    }),
  ),
  SourceID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
      jsonSchemaExamples: [1],
    }),
  ),
  TLSSkipVerify: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Deprecated: Use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
      jsonSchemaExamples: [false],
    }),
  ),
  UseManifestNamespaces: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Uses the manifest's namespaces instead of the default one",
    }),
  ),
})

export type EdgestacksEdgeStackFromGitRepositoryPayload = Schema.Schema.Type<
  typeof EdgestacksEdgeStackFromGitRepositoryPayloadSchema
>

export const EdgestacksEdgeStackFromStringPayloadSchema = Schema.Struct({
  DeploymentType: Schema.optionalKey(
    PortainerEdgeStackDeploymentTypeSchema.annotate({
      description:
        "Deployment type to deploy this stack\nValid values are: 0 - 'compose', 1 - 'kubernetes'\ncompose is enabled only for docker environments\nkubernetes is enabled only for kubernetes environments",
      jsonSchemaExamples: [0],
    }),
  ),
  EdgeGroups: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'List of identifiers of EdgeGroups',
      jsonSchemaExamples: [[1]],
    }),
  ),
  Name: Schema.String.annotate({
    description:
      'Name of the stack\nMax length: 255\nName must only contains lowercase characters, numbers, hyphens, or underscores\nName must start with a lowercase character or number\nExample: stack-name or stack_123 or stackName',
    jsonSchemaExamples: ['stack-name'],
  }),
  Registries: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'List of Registries to use for this stack',
    }),
  ),
  StackFileContent: Schema.String.annotate({
    description: 'Content of the Stack file',
    jsonSchemaExamples: ['version: 3\n services:\n web:\n image:nginx'],
  }),
  UseManifestNamespaces: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Uses the manifest's namespaces instead of the default one",
    }),
  ),
})

export type EdgestacksEdgeStackFromStringPayload = Schema.Schema.Type<
  typeof EdgestacksEdgeStackFromStringPayloadSchema
>

export const EdgestacksStackFileResponseSchema = Schema.Struct({
  StackFileContent: Schema.optionalKey(Schema.String),
})

export type EdgestacksStackFileResponse = Schema.Schema.Type<
  typeof EdgestacksStackFileResponseSchema
>

export const EdgestacksUpdateEdgeStackPayloadSchema = Schema.Struct({
  DeploymentType: Schema.optionalKey(PortainerEdgeStackDeploymentTypeSchema),
  EdgeGroups: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  StackFileContent: Schema.optionalKey(Schema.String),
  UpdateVersion: Schema.optionalKey(Schema.Boolean),
  UseManifestNamespaces: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Uses the manifest's namespaces instead of the default one",
    }),
  ),
})

export type EdgestacksUpdateEdgeStackPayload = Schema.Schema.Type<
  typeof EdgestacksUpdateEdgeStackPayloadSchema
>

export const PortainerEdgeStackStatusTypeSchema = Schema.Literals([
  0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13,
])

export type PortainerEdgeStackStatusType = Schema.Schema.Type<
  typeof PortainerEdgeStackStatusTypeSchema
>

export const EdgestacksUpdateStatusPayloadSchema = Schema.Struct({
  EndpointID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Error: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(PortainerEdgeStackStatusTypeSchema),
  Time: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type EdgestacksUpdateStatusPayload = Schema.Schema.Type<
  typeof EdgestacksUpdateStatusPayloadSchema
>

export const EndpointedgeEdgeJobResponseSchema = Schema.Struct({
  CollectLogs: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to collect logs', jsonSchemaExamples: [true] }),
  ),
  CronExpression: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A cron expression to schedule this job',
      jsonSchemaExamples: ['* * * * *'],
    }),
  ),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'EdgeJob Identifier',
      jsonSchemaExamples: [2],
    }),
  ),
  Script: Schema.optionalKey(
    Schema.String.annotate({ description: 'Script to run', jsonSchemaExamples: ['echo hello'] }),
  ),
  Version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Version of this EdgeJob',
      jsonSchemaExamples: [2],
    }),
  ),
})

export type EndpointedgeEdgeJobResponse = Schema.Schema.Type<
  typeof EndpointedgeEdgeJobResponseSchema
>

export const EndpointedgeStackStatusResponseSchema = Schema.Struct({
  ID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'EdgeStack Identifier',
      jsonSchemaExamples: [1],
    }),
  ),
  Version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Version of this stack',
      jsonSchemaExamples: [3],
    }),
  ),
})

export type EndpointedgeStackStatusResponse = Schema.Schema.Type<
  typeof EndpointedgeStackStatusResponseSchema
>

export const EndpointedgeEndpointEdgeStatusInspectResponseSchema = Schema.Struct({
  checkin: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The current value of CheckinInterval',
      jsonSchemaExamples: [5],
    }),
  ),
  credentials: Schema.optionalKey(Schema.String),
  port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The tunnel port',
      jsonSchemaExamples: [8732],
    }),
  ),
  schedules: Schema.optionalKey(
    Schema.Array(EndpointedgeEdgeJobResponseSchema).annotate({
      description: 'List of requests for jobs to run on the environment(endpoint)',
    }),
  ),
  stacks: Schema.optionalKey(
    Schema.Array(EndpointedgeStackStatusResponseSchema).annotate({
      description: 'List of stacks to be deployed on the environments(endpoints)',
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Status represents the environment(endpoint) status',
      jsonSchemaExamples: ['REQUIRED'],
    }),
  ),
})

export type EndpointedgeEndpointEdgeStatusInspectResponse = Schema.Schema.Type<
  typeof EndpointedgeEndpointEdgeStatusInspectResponseSchema
>

export const PortainerAccessPolicySchema = Schema.Struct({
  Namespaces: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Namespaces is a list of namespaces that this access policy applies to. Only used for namespaced level roles',
    }),
  ),
  RoleId: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Role identifier. Reference the role that will be associated to this access policy',
    jsonSchemaExamples: [1],
  }),
})

export type PortainerAccessPolicy = Schema.Schema.Type<typeof PortainerAccessPolicySchema>

export const PortainerTeamAccessPoliciesSchema = Schema.Record(
  Schema.String,
  PortainerAccessPolicySchema,
)

export type PortainerTeamAccessPolicies = Schema.Schema.Type<
  typeof PortainerTeamAccessPoliciesSchema
>

export const EndpointgroupsEndpointGroupTypeInfoSchema = Schema.Struct({
  Docker: Schema.Number.check(Schema.isInt()),
  Kubernetes: Schema.Number.check(Schema.isInt()),
  Mixed: Schema.Boolean,
  Podman: Schema.Number.check(Schema.isInt()),
})

export type EndpointgroupsEndpointGroupTypeInfo = Schema.Schema.Type<
  typeof EndpointgroupsEndpointGroupTypeInfoSchema
>

export const PortainerUserAccessPoliciesSchema = Schema.Record(
  Schema.String,
  PortainerAccessPolicySchema,
)

export type PortainerUserAccessPolicies = Schema.Schema.Type<
  typeof PortainerUserAccessPoliciesSchema
>

export const EndpointgroupsEndpointGroupResponseSchema = Schema.Struct({
  Description: Schema.String.annotate({
    description: 'Description associated to the environment(endpoint) group',
    jsonSchemaExamples: ['Environment(Endpoint) group description'],
  }),
  Id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Environment(Endpoint) group Identifier',
    jsonSchemaExamples: [1],
  }),
  Name: Schema.String.annotate({
    description: 'Environment(Endpoint) group name',
    jsonSchemaExamples: ['my-environment-group'],
  }),
  TagIds: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'List of tags associated to this environment(endpoint) group',
    }),
  ),
  TeamAccessPolicies: Schema.optionalKey(PortainerTeamAccessPoliciesSchema),
  Total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  TypeInfo: Schema.optionalKey(EndpointgroupsEndpointGroupTypeInfoSchema),
  UserAccessPolicies: Schema.optionalKey(PortainerUserAccessPoliciesSchema),
})

export type EndpointgroupsEndpointGroupResponse = Schema.Schema.Type<
  typeof EndpointgroupsEndpointGroupResponseSchema
>

export const EndpointgroupsEndpointGroupCreatePayloadSchema = Schema.Struct({
  AssociatedEndpoints: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'List of environment(endpoint) identifiers that will be part of this group',
      jsonSchemaExamples: [[1, 3]],
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Environment(Endpoint) group description',
      jsonSchemaExamples: ['description'],
    }),
  ),
  Name: Schema.String.annotate({
    description: 'Environment(Endpoint) group name',
    jsonSchemaExamples: ['my-environment-group'],
  }),
  TagIDs: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'List of tag identifiers to which this environment(endpoint) group is associated',
      jsonSchemaExamples: [[1, 2]],
    }),
  ),
})

export type EndpointgroupsEndpointGroupCreatePayload = Schema.Schema.Type<
  typeof EndpointgroupsEndpointGroupCreatePayloadSchema
>

export const EndpointgroupsEndpointGroupUpdatePayloadSchema = Schema.Struct({
  AssociatedEndpoints: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'List of environment(endpoint) identifiers that will be part of this group',
      jsonSchemaExamples: [[1, 3]],
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Environment(Endpoint) group description',
      jsonSchemaExamples: ['description'],
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Environment(Endpoint) group name',
      jsonSchemaExamples: ['my-environment-group'],
    }),
  ),
  TagIDs: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'List of tag identifiers associated to the environment(endpoint) group',
      jsonSchemaExamples: [[3, 4]],
    }),
  ),
  TeamAccessPolicies: Schema.optionalKey(PortainerTeamAccessPoliciesSchema),
  UserAccessPolicies: Schema.optionalKey(PortainerUserAccessPoliciesSchema),
})

export type EndpointgroupsEndpointGroupUpdatePayload = Schema.Schema.Type<
  typeof EndpointgroupsEndpointGroupUpdatePayloadSchema
>

export const EndpointsGroupCountSchema = Schema.Struct({
  count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  groupID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  groupName: Schema.optionalKey(Schema.String),
})

export type EndpointsGroupCount = Schema.Schema.Type<typeof EndpointsGroupCountSchema>

export const EndpointsHealthCountsSchema = Schema.Struct({
  down: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  heartbeat: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  outdated: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  up: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type EndpointsHealthCounts = Schema.Schema.Type<typeof EndpointsHealthCountsSchema>

export const EndpointsPlatformCountsSchema = Schema.Struct({
  azure: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  docker: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  kubernetes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  podman: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type EndpointsPlatformCounts = Schema.Schema.Type<typeof EndpointsPlatformCountsSchema>

export const EndpointsEnvironmentSummaryCountsResponseSchema = Schema.Struct({
  byGroup: Schema.optionalKey(Schema.Array(EndpointsGroupCountSchema)),
  byHealth: Schema.optionalKey(EndpointsHealthCountsSchema),
  byPlatformType: Schema.optionalKey(EndpointsPlatformCountsSchema),
  down: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  outdated: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  unassigned: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  up: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type EndpointsEnvironmentSummaryCountsResponse = Schema.Schema.Type<
  typeof EndpointsEnvironmentSummaryCountsResponseSchema
>

export const EndpointsDockerhubStatusResponseSchema = Schema.Struct({
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Daily limit' }),
  ),
  remaining: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Remaiming images to pull' }),
  ),
})

export type EndpointsDockerhubStatusResponse = Schema.Schema.Type<
  typeof EndpointsDockerhubStatusResponseSchema
>

export const EndpointsEndpointCreateGlobalKeyResponseSchema = Schema.Struct({
  endpointID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type EndpointsEndpointCreateGlobalKeyResponse = Schema.Schema.Type<
  typeof EndpointsEndpointCreateGlobalKeyResponseSchema
>

export const EndpointsEndpointDeleteBatchPartialResponseSchema = Schema.Struct({
  deleted: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  errors: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
})

export type EndpointsEndpointDeleteBatchPartialResponse = Schema.Schema.Type<
  typeof EndpointsEndpointDeleteBatchPartialResponseSchema
>

export const EndpointsEndpointDeleteRequestSchema = Schema.Struct({
  deleteCluster: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type EndpointsEndpointDeleteRequest = Schema.Schema.Type<
  typeof EndpointsEndpointDeleteRequestSchema
>

export const EndpointsEndpointDeleteBatchPayloadSchema = Schema.Struct({
  endpoints: Schema.optionalKey(Schema.Array(EndpointsEndpointDeleteRequestSchema)),
})

export type EndpointsEndpointDeleteBatchPayload = Schema.Schema.Type<
  typeof EndpointsEndpointDeleteBatchPayloadSchema
>

export const EndpointsEndpointSettingsUpdatePayloadSchema = Schema.Struct({
  allowBindMountsForRegularUsers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether non-administrator should be able to use bind mounts when creating containers',
      jsonSchemaExamples: [false],
    }),
  ),
  allowContainerCapabilitiesForRegularUsers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether non-administrator should be able to use container capabilities',
      jsonSchemaExamples: [true],
    }),
  ),
  allowDeviceMappingForRegularUsers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether non-administrator should be able to use device mapping',
      jsonSchemaExamples: [true],
    }),
  ),
  allowHostNamespaceForRegularUsers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether non-administrator should be able to use the host pid',
      jsonSchemaExamples: [true],
    }),
  ),
  allowPrivilegedModeForRegularUsers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether non-administrator should be able to use privileged mode when creating containers',
      jsonSchemaExamples: [false],
    }),
  ),
  allowSecurityOptForRegularUsers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether non-administrator should be able to use security-opt settings',
      jsonSchemaExamples: [true],
    }),
  ),
  allowStackManagementForRegularUsers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether non-administrator should be able to manage stacks',
      jsonSchemaExamples: [true],
    }),
  ),
  allowSysctlSettingForRegularUsers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether non-administrator should be able to use sysctl settings',
      jsonSchemaExamples: [true],
    }),
  ),
  allowVolumeBrowserForRegularUsers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether non-administrator should be able to browse volumes',
      jsonSchemaExamples: [true],
    }),
  ),
  enableGPUManagement: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  enableHostManagementFeatures: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether host management features are enabled',
      jsonSchemaExamples: [true],
    }),
  ),
  gpus: Schema.optionalKey(Schema.Array(PortainerPairSchema)),
})

export type EndpointsEndpointSettingsUpdatePayload = Schema.Schema.Type<
  typeof EndpointsEndpointSettingsUpdatePayloadSchema
>

export const PortainerKubernetesIngressClassConfigSchema = Schema.Struct({
  Blocked: Schema.optionalKey(Schema.Boolean),
  BlockedNamespaces: Schema.optionalKey(Schema.Array(Schema.String)),
  Name: Schema.String,
  Type: Schema.String,
})

export type PortainerKubernetesIngressClassConfig = Schema.Schema.Type<
  typeof PortainerKubernetesIngressClassConfigSchema
>

export const PortainerKubernetesStorageClassConfigSchema = Schema.Struct({
  AccessModes: Schema.optionalKey(Schema.Array(Schema.String)),
  AllowVolumeExpansion: Schema.Boolean,
  Name: Schema.String,
  Provisioner: Schema.String,
})

export type PortainerKubernetesStorageClassConfig = Schema.Schema.Type<
  typeof PortainerKubernetesStorageClassConfigSchema
>

export const PortainerKubernetesConfigurationSchema = Schema.Struct({
  AllowNoneIngressClass: Schema.Boolean,
  EnableResourceOverCommit: Schema.optionalKey(Schema.Boolean),
  IngressAvailabilityPerNamespace: Schema.Boolean,
  IngressClasses: Schema.optionalKey(Schema.Array(PortainerKubernetesIngressClassConfigSchema)),
  ResourceOverCommitPercentage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  RestrictDefaultNamespace: Schema.optionalKey(Schema.Boolean),
  StorageClasses: Schema.optionalKey(Schema.Array(PortainerKubernetesStorageClassConfigSchema)),
  UseLoadBalancer: Schema.optionalKey(Schema.Boolean),
  UseServerMetrics: Schema.optionalKey(Schema.Boolean),
})

export type PortainerKubernetesConfiguration = Schema.Schema.Type<
  typeof PortainerKubernetesConfigurationSchema
>

export const PortainerKubernetesFlagsSchema = Schema.Struct({
  GPUOperator: Schema.optionalKey(Schema.Boolean),
  IsServerIngressClassDetected: Schema.Boolean,
  IsServerMetricsDetected: Schema.Boolean,
  IsServerStorageDetected: Schema.Boolean,
})

export type PortainerKubernetesFlags = Schema.Schema.Type<typeof PortainerKubernetesFlagsSchema>

export const PortainerDiagnosticsDataSchema = Schema.Struct({
  DNS: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  Log: Schema.optionalKey(Schema.String),
  Proxy: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  Telnet: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
})

export type PortainerDiagnosticsData = Schema.Schema.Type<typeof PortainerDiagnosticsDataSchema>

export const PortainerPerformanceMetricsSchema = Schema.Struct({
  CPUUsage: Schema.optionalKey(Schema.Number),
  DiskUsage: Schema.optionalKey(Schema.Number),
  MemoryUsage: Schema.optionalKey(Schema.Number),
  NetworkUsage: Schema.optionalKey(Schema.Number),
})

export type PortainerPerformanceMetrics = Schema.Schema.Type<
  typeof PortainerPerformanceMetricsSchema
>

export const PortainerKubernetesSnapshotSchema = Schema.Struct({
  ClusterType: Schema.optionalKey(Schema.String),
  DiagnosticsData: Schema.optionalKey(PortainerDiagnosticsDataSchema),
  GPUNodeCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  KubernetesVersion: Schema.String,
  NodeCount: Schema.Number.check(Schema.isInt()),
  PerformanceMetrics: Schema.optionalKey(PortainerPerformanceMetricsSchema),
  Time: Schema.Number.check(Schema.isInt()),
  TotalCPU: Schema.Number.check(Schema.isInt()),
  TotalGPU: Schema.optionalKey(
    Schema.Record(
      Schema.String,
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  TotalMemory: Schema.Number.check(Schema.isInt()),
})

export type PortainerKubernetesSnapshot = Schema.Schema.Type<
  typeof PortainerKubernetesSnapshotSchema
>

export const PortainerKubernetesDataSchema = Schema.Struct({
  Configuration: PortainerKubernetesConfigurationSchema,
  Flags: PortainerKubernetesFlagsSchema,
  Snapshots: Schema.optionalKey(Schema.Array(PortainerKubernetesSnapshotSchema)),
})

export type PortainerKubernetesData = Schema.Schema.Type<typeof PortainerKubernetesDataSchema>

export const EndpointsEndpointUpdatePayloadSchema = Schema.Struct({
  AzureApplicationID: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Azure application ID',
      jsonSchemaExamples: ['eag7cdo9-o09l-9i83-9dO9-f0b23oe78db4'],
    }),
  ),
  AzureAuthenticationKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Azure authentication key',
      jsonSchemaExamples: ['cOrXoK/1D35w8YQ8nH1/8ZGwzz45JIYD5jxHKXEQknk='],
    }),
  ),
  AzureTenantID: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Azure tenant ID',
      jsonSchemaExamples: ['34ddc78d-4fel-2358-8cc1-df84c8o839f5'],
    }),
  ),
  EdgeCheckinInterval: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The check in interval for edge agent (in seconds)',
      jsonSchemaExamples: [5],
    }),
  ),
  Gpus: Schema.optionalKey(
    Schema.Array(PortainerPairSchema).annotate({ description: 'GPUs information' }),
  ),
  GroupID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Group identifier',
      jsonSchemaExamples: [1],
    }),
  ),
  Kubernetes: Schema.optionalKey(
    PortainerKubernetesDataSchema.annotate({ description: 'Associated Kubernetes data' }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name that will be used to identify this environment(endpoint)',
      jsonSchemaExamples: ['my-environment'],
    }),
  ),
  PublicURL: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URL or IP address where exposed containers will be reachable.\\\nDefaults to URL if not specified',
      jsonSchemaExamples: ['docker.mydomain.tld:2375'],
    }),
  ),
  Status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The status of the environment(endpoint) (1 - up, 2 - down)',
      jsonSchemaExamples: [1],
    }),
  ),
  TLS: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Require TLS to connect against this environment(endpoint)',
      jsonSchemaExamples: [true],
    }),
  ),
  TLSSkipClientVerify: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Skip client verification when using TLS',
      jsonSchemaExamples: [false],
    }),
  ),
  TLSSkipVerify: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Skip server verification when using TLS',
      jsonSchemaExamples: [false],
    }),
  ),
  TagIDs: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'List of tag identifiers to which this environment(endpoint) is associated',
      jsonSchemaExamples: [[1, 2]],
    }),
  ),
  TeamAccessPolicies: Schema.optionalKey(PortainerTeamAccessPoliciesSchema),
  URL: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL or IP address of a Docker host',
      jsonSchemaExamples: ['docker.mydomain.tld:2375'],
    }),
  ),
  UserAccessPolicies: Schema.optionalKey(PortainerUserAccessPoliciesSchema),
})

export type EndpointsEndpointUpdatePayload = Schema.Schema.Type<
  typeof EndpointsEndpointUpdatePayloadSchema
>

export const EndpointsEndpointUpdateRelationsPayloadSchema = Schema.Struct({
  Relations: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        EdgeGroups: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
        Group: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        Tags: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
      }),
    ),
  ),
})

export type EndpointsEndpointUpdateRelationsPayload = Schema.Schema.Type<
  typeof EndpointsEndpointUpdateRelationsPayloadSchema
>

export const EndpointsForceUpdateServicePayloadSchema = Schema.Struct({
  PullImage: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'PullImage if true will pull the image' }),
  ),
  ServiceID: Schema.optionalKey(Schema.String.annotate({ description: 'ServiceId to update' })),
})

export type EndpointsForceUpdateServicePayload = Schema.Schema.Type<
  typeof EndpointsForceUpdateServicePayloadSchema
>

export const EndpointsRegistryAccessPayloadSchema = Schema.Struct({
  Namespaces: Schema.optionalKey(Schema.Array(Schema.String)),
  TeamAccessPolicies: Schema.optionalKey(PortainerTeamAccessPoliciesSchema),
  UserAccessPolicies: Schema.optionalKey(PortainerUserAccessPoliciesSchema),
})

export type EndpointsRegistryAccessPayload = Schema.Schema.Type<
  typeof EndpointsRegistryAccessPayloadSchema
>

export const ReleaseHookExecutionSchema = Schema.Struct({
  completed_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'CompletedAt indicates the date/time this hook was completed.',
    }),
  ),
  phase: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Phase indicates whether the hook completed successfully',
    }),
  ),
  started_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'StartedAt indicates the date/time this hook was started',
    }),
  ),
})

export type ReleaseHookExecution = Schema.Schema.Type<typeof ReleaseHookExecutionSchema>

export const GithubComPortainerPortainerPkgLibhelmReleaseHookSchema = Schema.Struct({
  delete_policies: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'DeletePolicies are the policies that indicate when to delete the hook',
    }),
  ),
  events: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Events are the events that this hook fires on.',
    }),
  ),
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'Kind is the Kubernetes kind.' })),
  last_run: Schema.optionalKey(
    ReleaseHookExecutionSchema.annotate({
      description: 'LastRun indicates the date/time this was last run.',
    }),
  ),
  manifest: Schema.optionalKey(
    Schema.String.annotate({ description: 'Manifest is the manifest contents.' }),
  ),
  name: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'Path is the chart-relative path to the template.' }),
  ),
  weight: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Weight indicates the sort order for execution among similar Hook type',
    }),
  ),
})

export type GithubComPortainerPortainerPkgLibhelmReleaseHook = Schema.Schema.Type<
  typeof GithubComPortainerPortainerPkgLibhelmReleaseHookSchema
>

export const GitopsFileResponseSchema = Schema.Struct({
  FileContent: Schema.optionalKey(Schema.String),
})

export type GitopsFileResponse = Schema.Schema.Type<typeof GitopsFileResponseSchema>

export const GitopsRepositoryFilePreviewPayloadSchema = Schema.Struct({
  password: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Password for git authentication.\nDeprecated: use SourceID instead',
      jsonSchemaExamples: ['myGitPassword'],
    }),
  ),
  reference: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['refs/heads/master'] }),
  ),
  repository: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL of a Git repository to preview.\nDeprecated: use SourceID instead',
      jsonSchemaExamples: ['https://github.com/openfaas/faas'],
    }),
  ),
  sourceID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'SourceID resolves URL and auth from the stored Source record.\nWhen set, the inline Repository/Username/Password/TLSSkipVerify fields are ignored.',
      jsonSchemaExamples: [1],
    }),
  ),
  targetFile: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Path to file whose content will be read',
      jsonSchemaExamples: ['docker-compose.yml'],
    }),
  ),
  tlsSkipVerify: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'TLSSkipVerify skips SSL verification when cloning the Git repository.\nDeprecated: use SourceID instead',
      jsonSchemaExamples: [false],
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Username for git authentication.\nDeprecated: use SourceID instead',
      jsonSchemaExamples: ['myGitUsername'],
    }),
  ),
})

export type GitopsRepositoryFilePreviewPayload = Schema.Schema.Type<
  typeof GitopsRepositoryFilePreviewPayloadSchema
>

export const GittypesGitAuthenticationSchema = Schema.Struct({
  AuthorizationType: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  GitCredentialID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
  ),
  Password: Schema.optionalKey(Schema.String),
  Provider: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Username: Schema.optionalKey(Schema.String),
})

export type GittypesGitAuthentication = Schema.Schema.Type<typeof GittypesGitAuthenticationSchema>

export const GittypesGitSourceSchema = Schema.Struct({
  Authentication: Schema.optionalKey(GittypesGitAuthenticationSchema),
  TLSSkipVerify: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  URL: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['https://github.com/portainer/portainer.git'] }),
  ),
})

export type GittypesGitSource = Schema.Schema.Type<typeof GittypesGitSourceSchema>

export const GittypesRepoConfigSchema = Schema.Struct({
  Authentication: Schema.optionalKey(
    GittypesGitAuthenticationSchema.annotate({ description: 'Git credentials' }),
  ),
  ConfigFilePath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ConfigFilePath is the path to the config file within the repository.\nNOTE: For stacks, this mirrors Stack.EntryPoint and the two are kept in sync by stackUpdateGit.',
      jsonSchemaExamples: ['docker-compose.yml'],
    }),
  ),
  ConfigHash: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Repository hash',
      jsonSchemaExamples: ['bc4c183d756879ea4d173315338110b31004b8e0'],
    }),
  ),
  ReferenceName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The reference name',
      jsonSchemaExamples: ['refs/heads/branch_name'],
    }),
  ),
  TLSSkipVerify: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'TLSSkipVerify skips SSL verification when cloning the Git repository',
      jsonSchemaExamples: [false],
    }),
  ),
  URL: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The repo url',
      jsonSchemaExamples: ['https://github.com/portainer/portainer.git'],
    }),
  ),
})

export type GittypesRepoConfig = Schema.Schema.Type<typeof GittypesRepoConfigSchema>

export const HelmInstallChartPayloadSchema = Schema.Struct({
  atomic: Schema.optionalKey(Schema.Boolean),
  chart: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  namespace: Schema.optionalKey(Schema.String),
  repo: Schema.optionalKey(Schema.String),
  values: Schema.optionalKey(Schema.String),
  version: Schema.optionalKey(Schema.String),
})

export type HelmInstallChartPayload = Schema.Schema.Type<typeof HelmInstallChartPayloadSchema>

export const ImagesImageResponseSchema = Schema.Struct({
  created: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id: Schema.optionalKey(Schema.String),
  nodeName: Schema.optionalKey(Schema.String),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  used: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Used is true if the image is used by at least one container\nsupplied only when withUsage is true',
    }),
  ),
})

export type ImagesImageResponse = Schema.Schema.Type<typeof ImagesImageResponseSchema>

export const IntstrTypeSchema = Schema.Union([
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
  .pipe(Schema.decodeTo(Schema.Literals([0n, 1n])))

export type IntstrType = Schema.Schema.Type<typeof IntstrTypeSchema>

export const IntstrIntOrStringSchema = Schema.Struct({
  IntVal: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  StrVal: Schema.optionalKey(Schema.String),
  Type: Schema.optionalKey(IntstrTypeSchema),
})

export type IntstrIntOrString = Schema.Schema.Type<typeof IntstrIntOrStringSchema>

export const K8sIoApiCoreV1ConditionStatusSchema = Schema.Literals(['True', 'False', 'Unknown'])

export type K8sIoApiCoreV1ConditionStatus = Schema.Schema.Type<
  typeof K8sIoApiCoreV1ConditionStatusSchema
>

export const K8sIoApiCoreV1HTTPHeaderSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The header field name.\nThis will be canonicalized upon output, so case-variant names will be understood as the same header.',
    }),
  ),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'The header field value' })),
})

export type K8sIoApiCoreV1HTTPHeader = Schema.Schema.Type<typeof K8sIoApiCoreV1HTTPHeaderSchema>

export const K8sIoApiCoreV1LocalObjectReferenceSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
    }),
  ),
})

export type K8sIoApiCoreV1LocalObjectReference = Schema.Schema.Type<
  typeof K8sIoApiCoreV1LocalObjectReferenceSchema
>

export const K8sIoApiCoreV1ObjectReferenceSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'API version of the referent.\n+optional' }),
  ),
  fieldPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If referring to a piece of an object instead of an entire object, this string\nshould contain a valid JSON/Go field access statement, such as desiredState.manifest.containers[2].\nFor example, if the object reference is to a container within a pod, this would take on a value like:\n"spec.containers{name}" (where "name" refers to the name of the container that triggered\nthe event) or if no container name is specified "spec.containers[2]" (container with\nindex 2 in this pod). This syntax is chosen only to have some well-defined way of\nreferencing a part of an object.\nTODO: this design is not final and this field is subject to change in the future.\n+optional',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind of the referent.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the referent.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional',
    }),
  ),
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Namespace of the referent.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/\n+optional',
    }),
  ),
  resourceVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specific resourceVersion to which this reference is made, if any.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency\n+optional',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'UID of the referent.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#uids\n+optional',
    }),
  ),
})

export type K8sIoApiCoreV1ObjectReference = Schema.Schema.Type<
  typeof K8sIoApiCoreV1ObjectReferenceSchema
>

export const K8sIoApiCoreV1ResourceClaimSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name must match the name of one entry in pod.spec.resourceClaims of\nthe Pod where this field is used. It makes that resource available\ninside a container.',
    }),
  ),
  request: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Request is the name chosen for a request in the referenced claim.\nIf empty, everything from the claim is made available, otherwise\nonly the result of this request.\n\n+optional',
    }),
  ),
})

export type K8sIoApiCoreV1ResourceClaim = Schema.Schema.Type<
  typeof K8sIoApiCoreV1ResourceClaimSchema
>

export const K8sIoApiRbacV1SubjectSchema = Schema.Struct({
  apiGroup: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIGroup holds the API group of the referenced subject.\nDefaults to "" for ServiceAccount subjects.\nDefaults to "rbac.authorization.k8s.io" for User and Group subjects.\n+optional',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind of object being referenced. Values defined by this API group are "User", "Group", and "ServiceAccount".\nIf the Authorizer does not recognized the kind value, the Authorizer should report an error.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the object being referenced.\n+required\n+k8s:required',
    }),
  ),
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Namespace of the referenced object.  If the object kind is non-namespace, such as "User" or "Group", and this value is not empty\nthe Authorizer should report an error.\n+optional',
    }),
  ),
})

export type K8sIoApiRbacV1Subject = Schema.Schema.Type<typeof K8sIoApiRbacV1SubjectSchema>

export const KubernetesConfigurationSchema = Schema.Struct({
  ConfigurationOwner: Schema.optionalKey(Schema.String),
  Data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  Kind: Schema.optionalKey(Schema.String),
})

export type KubernetesConfiguration = Schema.Schema.Type<typeof KubernetesConfigurationSchema>

export const KubernetesCustomResourceMetadataSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(Schema.String),
  kind: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  plural: Schema.optionalKey(Schema.String),
  scope: Schema.optionalKey(Schema.String),
})

export type KubernetesCustomResourceMetadata = Schema.Schema.Type<
  typeof KubernetesCustomResourceMetadataSchema
>

export const KubernetesTLSInfoSchema = Schema.Struct({
  hosts: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type KubernetesTLSInfo = Schema.Schema.Type<typeof KubernetesTLSInfoSchema>

export const KubernetesIngressRuleSchema = Schema.Struct({
  Host: Schema.optionalKey(Schema.String),
  IP: Schema.optionalKey(Schema.String),
  Path: Schema.optionalKey(Schema.String),
  TLS: Schema.optionalKey(Schema.Array(KubernetesTLSInfoSchema)),
})

export type KubernetesIngressRule = Schema.Schema.Type<typeof KubernetesIngressRuleSchema>

export const KubernetesMetadataSchema = Schema.Struct({
  annotations: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  labels: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
})

export type KubernetesMetadata = Schema.Schema.Type<typeof KubernetesMetadataSchema>

export const KubernetesK8sApplicationResourceSchema = Schema.Struct({
  CpuLimit: Schema.optionalKey(Schema.Number),
  CpuRequest: Schema.optionalKey(Schema.Number),
  MemoryLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  MemoryRequest: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type KubernetesK8sApplicationResource = Schema.Schema.Type<
  typeof KubernetesK8sApplicationResourceSchema
>

export const KubernetesPodSchema = Schema.Struct({
  ContainerName: Schema.optionalKey(Schema.String),
  CreationDate: Schema.optionalKey(Schema.String),
  Image: Schema.optionalKey(Schema.String),
  ImagePullPolicy: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
  NodeName: Schema.optionalKey(Schema.String),
  PodIP: Schema.optionalKey(Schema.String),
  Resource: Schema.optionalKey(KubernetesK8sApplicationResourceSchema),
  Status: Schema.optionalKey(Schema.String),
  Uid: Schema.optionalKey(Schema.String),
})

export type KubernetesPod = Schema.Schema.Type<typeof KubernetesPodSchema>

export const KubernetesPublishedPortSchema = Schema.Struct({
  IngressRules: Schema.optionalKey(Schema.Array(KubernetesIngressRuleSchema)),
  Port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type KubernetesPublishedPort = Schema.Schema.Type<typeof KubernetesPublishedPortSchema>

export const KubernetesK8sApplicationSchema = Schema.Struct({
  Annotations: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  ApplicationOwner: Schema.optionalKey(Schema.String),
  ApplicationType: Schema.optionalKey(Schema.String),
  Configurations: Schema.optionalKey(Schema.Array(KubernetesConfigurationSchema)),
  Containers: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  CreationDate: Schema.optionalKey(Schema.String),
  CustomResourceMetadata: Schema.optionalKey(KubernetesCustomResourceMetadataSchema),
  DeploymentType: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.String),
  Image: Schema.optionalKey(Schema.String),
  Kind: Schema.optionalKey(Schema.String),
  Labels: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  LoadBalancerIPAddress: Schema.optionalKey(Schema.String),
  MatchLabels: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  Metadata: Schema.optionalKey(KubernetesMetadataSchema),
  Name: Schema.optionalKey(Schema.String),
  Namespace: Schema.optionalKey(Schema.String),
  Pods: Schema.optionalKey(Schema.Array(KubernetesPodSchema)),
  PublishedPorts: Schema.optionalKey(Schema.Array(KubernetesPublishedPortSchema)),
  Resource: Schema.optionalKey(KubernetesK8sApplicationResourceSchema),
  ResourcePool: Schema.optionalKey(Schema.String),
  RunningPodsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ServiceId: Schema.optionalKey(Schema.String),
  ServiceName: Schema.optionalKey(Schema.String),
  ServiceType: Schema.optionalKey(Schema.String),
  StackId: Schema.optionalKey(Schema.String),
  StackKind: Schema.optionalKey(Schema.String),
  StackName: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(Schema.String),
  TotalPodsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Uid: Schema.optionalKey(Schema.String),
})

export type KubernetesK8sApplication = Schema.Schema.Type<typeof KubernetesK8sApplicationSchema>

export const KubernetesK8sClusterRoleSchema = Schema.Struct({
  creationDate: Schema.optionalKey(Schema.String),
  isSystem: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
  uid: Schema.optionalKey(Schema.String),
})

export type KubernetesK8sClusterRole = Schema.Schema.Type<typeof KubernetesK8sClusterRoleSchema>

export const V1RoleRefSchema = Schema.Struct({
  apiGroup: Schema.optionalKey(
    Schema.String.annotate({
      description: 'APIGroup is the group for the resource being referenced',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'Kind is the type of resource being referenced' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name is the name of resource being referenced\n+required\n+k8s:required',
    }),
  ),
})

export type V1RoleRef = Schema.Schema.Type<typeof V1RoleRefSchema>

export const KubernetesK8sClusterRoleBindingSchema = Schema.Struct({
  creationDate: Schema.optionalKey(Schema.String),
  isSystem: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
  namespace: Schema.optionalKey(Schema.String),
  roleRef: Schema.optionalKey(V1RoleRefSchema),
  subjects: Schema.optionalKey(Schema.Array(K8sIoApiRbacV1SubjectSchema)),
  uid: Schema.optionalKey(Schema.String),
})

export type KubernetesK8sClusterRoleBinding = Schema.Schema.Type<
  typeof KubernetesK8sClusterRoleBindingSchema
>

export const KubernetesK8sConfigurationOwnerResourceSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
  ResourceKind: Schema.optionalKey(Schema.String),
})

export type KubernetesK8sConfigurationOwnerResource = Schema.Schema.Type<
  typeof KubernetesK8sConfigurationOwnerResourceSchema
>

export const KubernetesK8sConfigMapSchema = Schema.Struct({
  Annotations: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  ConfigurationOwner: Schema.optionalKey(Schema.String),
  ConfigurationOwnerId: Schema.optionalKey(Schema.String),
  ConfigurationOwners: Schema.optionalKey(
    Schema.Array(KubernetesK8sConfigurationOwnerResourceSchema),
  ),
  CreationDate: Schema.optionalKey(Schema.String),
  Data: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  IsUsed: Schema.optionalKey(Schema.Boolean),
  Labels: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  Name: Schema.optionalKey(Schema.String),
  Namespace: Schema.optionalKey(Schema.String),
  UID: Schema.optionalKey(Schema.String),
})

export type KubernetesK8sConfigMap = Schema.Schema.Type<typeof KubernetesK8sConfigMapSchema>

export const KubernetesK8sConfigMapWriteRequestSchema = Schema.Struct({
  Annotations: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  Data: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  Labels: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  Name: Schema.optionalKey(Schema.String),
})

export type KubernetesK8sConfigMapWriteRequest = Schema.Schema.Type<
  typeof KubernetesK8sConfigMapWriteRequestSchema
>

export const KubernetesK8sSecretKeyRefSchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
})

export type KubernetesK8sSecretKeyRef = Schema.Schema.Type<typeof KubernetesK8sSecretKeyRefSchema>

export const KubernetesK8sEnvVarSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  secretRef: Schema.optionalKey(KubernetesK8sSecretKeyRefSchema),
  value: Schema.optionalKey(Schema.String),
})

export type KubernetesK8sEnvVar = Schema.Schema.Type<typeof KubernetesK8sEnvVarSchema>

export const KubernetesK8sContainerPortSchema = Schema.Struct({
  containerPort: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
  protocol: Schema.optionalKey(Schema.String),
})

export type KubernetesK8sContainerPort = Schema.Schema.Type<typeof KubernetesK8sContainerPortSchema>

export const KubernetesK8sResourceRequirementsSchema = Schema.Struct({
  limits: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  requests: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
})

export type KubernetesK8sResourceRequirements = Schema.Schema.Type<
  typeof KubernetesK8sResourceRequirementsSchema
>

export const KubernetesK8sVolumeMountSchema = Schema.Struct({
  mountPath: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  readOnly: Schema.optionalKey(Schema.Boolean),
  subPath: Schema.optionalKey(Schema.String),
})

export type KubernetesK8sVolumeMount = Schema.Schema.Type<typeof KubernetesK8sVolumeMountSchema>

export const KubernetesK8sContainerSchema = Schema.Struct({
  args: Schema.optionalKey(Schema.Array(Schema.String)),
  command: Schema.optionalKey(Schema.Array(Schema.String)),
  env: Schema.optionalKey(Schema.Array(KubernetesK8sEnvVarSchema)),
  envFromSecrets: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'EnvFromSecrets names secrets whose keys are all exposed as environment\nvariables.',
    }),
  ),
  image: Schema.optionalKey(Schema.String),
  imagePullPolicy: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  ports: Schema.optionalKey(Schema.Array(KubernetesK8sContainerPortSchema)),
  resources: Schema.optionalKey(KubernetesK8sResourceRequirementsSchema),
  volumeMounts: Schema.optionalKey(Schema.Array(KubernetesK8sVolumeMountSchema)),
  workingDir: Schema.optionalKey(Schema.String),
})

export type KubernetesK8sContainer = Schema.Schema.Type<typeof KubernetesK8sContainerSchema>

export const V1ConfigMapKeySelectorSchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String.annotate({ description: 'The key to select.' })),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
    }),
  ),
  optional: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Specify whether the ConfigMap or its key must be defined\n+optional',
    }),
  ),
})

export type V1ConfigMapKeySelector = Schema.Schema.Type<typeof V1ConfigMapKeySelectorSchema>

export const V1ObjectFieldSelectorSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Version of the schema the FieldPath is written in terms of, defaults to "v1".\n+optional',
    }),
  ),
  fieldPath: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Path of the field to select in the specified API version.',
    }),
  ),
})

export type V1ObjectFieldSelector = Schema.Schema.Type<typeof V1ObjectFieldSelectorSchema>

export const V1FileKeySelectorSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The key within the env file. An invalid key will prevent the pod from starting.\nThe keys defined within a source may consist of any printable ASCII characters except '='.\nDuring Alpha stage of the EnvFiles feature gate, the key size is limited to 128 characters.\n+required",
    }),
  ),
  optional: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specify whether the file or its key must be defined. If the file or key\ndoes not exist, then the env var is not published.\nIf optional is set to true and the specified key does not exist,\nthe environment variable will not be set in the Pod's containers.\n\nIf optional is set to false and the specified key does not exist,\nan error will be returned during Pod creation.\n+optional\n+default=false",
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The path within the volume from which to select the file.\nMust be relative and may not contain the '..' path or start with '..'.\n+required",
    }),
  ),
  volumeName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the volume mount containing the env file.\n+required',
    }),
  ),
})

export type V1FileKeySelector = Schema.Schema.Type<typeof V1FileKeySelectorSchema>

export const ResourceQuantitySchema = Schema.Struct({
  Format: Schema.optionalKey(Schema.Literals(['DecimalExponent', 'BinarySI', 'DecimalSI'])),
})

export type ResourceQuantity = Schema.Schema.Type<typeof ResourceQuantitySchema>

export const V1ResourceFieldSelectorSchema = Schema.Struct({
  containerName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Container name: required for volumes, optional for env vars\n+optional',
    }),
  ),
  divisor: Schema.optionalKey(
    ResourceQuantitySchema.annotate({
      description:
        'Specifies the output format of the exposed resources, defaults to "1"\n+optional',
    }),
  ),
  resource: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required: resource to select' }),
  ),
})

export type V1ResourceFieldSelector = Schema.Schema.Type<typeof V1ResourceFieldSelectorSchema>

export const V1SecretKeySelectorSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The key of the secret to select from.  Must be a valid secret key.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
    }),
  ),
  optional: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Specify whether the Secret or its key must be defined\n+optional',
    }),
  ),
})

export type V1SecretKeySelector = Schema.Schema.Type<typeof V1SecretKeySelectorSchema>

export const V1EnvVarSourceSchema = Schema.Struct({
  configMapKeyRef: Schema.optionalKey(
    V1ConfigMapKeySelectorSchema.annotate({
      description: 'Selects a key of a ConfigMap.\n+optional',
    }),
  ),
  fieldRef: Schema.optionalKey(
    V1ObjectFieldSelectorSchema.annotate({
      description:
        "Selects a field of the pod: supports metadata.name, metadata.namespace, `metadata.labels['<KEY>']`, `metadata.annotations['<KEY>']`,\nspec.nodeName, spec.serviceAccountName, status.hostIP, status.podIP, status.podIPs.\n+optional",
    }),
  ),
  fileKeyRef: Schema.optionalKey(
    V1FileKeySelectorSchema.annotate({
      description:
        'FileKeyRef selects a key of the env file.\nRequires the EnvFiles feature gate to be enabled.\n\n+featureGate=EnvFiles\n+optional',
    }),
  ),
  resourceFieldRef: Schema.optionalKey(
    V1ResourceFieldSelectorSchema.annotate({
      description:
        'Selects a resource of the container: only resources limits and requests\n(limits.cpu, limits.memory, limits.ephemeral-storage, requests.cpu, requests.memory and requests.ephemeral-storage) are currently supported.\n+optional',
    }),
  ),
  secretKeyRef: Schema.optionalKey(
    V1SecretKeySelectorSchema.annotate({
      description: "Selects a key of a secret in the pod's namespace\n+optional",
    }),
  ),
})

export type V1EnvVarSource = Schema.Schema.Type<typeof V1EnvVarSourceSchema>

export const V1EnvVarSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Name of the environment variable.\nMay consist of any printable ASCII characters except '='.",
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Variable references $(VAR_NAME) are expanded\nusing the previously defined environment variables in the container and\nany service environment variables. If a variable cannot be resolved,\nthe reference in the input string will be unchanged. Double $$ are reduced\nto a single $, which allows for escaping the $(VAR_NAME) syntax: i.e.\n"$$(VAR_NAME)" will produce the string literal "$(VAR_NAME)".\nEscaped references will never be expanded, regardless of whether the variable\nexists or not.\nDefaults to "".\n+optional',
    }),
  ),
  valueFrom: Schema.optionalKey(
    V1EnvVarSourceSchema.annotate({
      description:
        "Source for the environment variable's value. Cannot be used if value is not empty.\n+optional",
    }),
  ),
})

export type V1EnvVar = Schema.Schema.Type<typeof V1EnvVarSchema>

export const V1ConfigMapEnvSourceSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
    }),
  ),
  optional: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Specify whether the ConfigMap must be defined\n+optional',
    }),
  ),
})

export type V1ConfigMapEnvSource = Schema.Schema.Type<typeof V1ConfigMapEnvSourceSchema>

export const V1SecretEnvSourceSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
    }),
  ),
  optional: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Specify whether the Secret must be defined\n+optional',
    }),
  ),
})

export type V1SecretEnvSource = Schema.Schema.Type<typeof V1SecretEnvSourceSchema>

export const V1EnvFromSourceSchema = Schema.Struct({
  configMapRef: Schema.optionalKey(
    V1ConfigMapEnvSourceSchema.annotate({ description: 'The ConfigMap to select from\n+optional' }),
  ),
  prefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional text to prepend to the name of each environment variable.\nMay consist of any printable ASCII characters except '='.\n+optional",
    }),
  ),
  secretRef: Schema.optionalKey(
    V1SecretEnvSourceSchema.annotate({ description: 'The Secret to select from\n+optional' }),
  ),
})

export type V1EnvFromSource = Schema.Schema.Type<typeof V1EnvFromSourceSchema>

export const V1PullPolicySchema = Schema.Literals(['Always', 'Never', 'IfNotPresent'])

export type V1PullPolicy = Schema.Schema.Type<typeof V1PullPolicySchema>

export const V1ExecActionSchema = Schema.Struct({
  command: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Command is the command line to execute inside the container, the working directory for the\ncommand  is root ('/') in the container's filesystem. The command is simply exec'd, it is\nnot run inside a shell, so traditional shell instructions ('|', etc) won't work. To use\na shell, you need to explicitly call out to that shell.\nExit status of 0 is treated as live/healthy and non-zero is unhealthy.\n+optional\n+listType=atomic",
    }),
  ),
})

export type V1ExecAction = Schema.Schema.Type<typeof V1ExecActionSchema>

export const V1URISchemeSchema = Schema.Literals(['HTTP', 'HTTPS'])

export type V1URIScheme = Schema.Schema.Type<typeof V1URISchemeSchema>

export const V1HTTPGetActionSchema = Schema.Struct({
  host: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Host name to connect to, defaults to the pod IP. You probably want to set\n"Host" in httpHeaders instead.\n+optional',
    }),
  ),
  httpHeaders: Schema.optionalKey(
    Schema.Array(K8sIoApiCoreV1HTTPHeaderSchema).annotate({
      description:
        'Custom headers to set in the request. HTTP allows repeated headers.\n+optional\n+listType=atomic',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'Path to access on the HTTP server.\n+optional' }),
  ),
  port: Schema.optionalKey(
    IntstrIntOrStringSchema.annotate({
      description:
        'Name or number of the port to access on the container.\nNumber must be in the range 1 to 65535.\nName must be an IANA_SVC_NAME.',
    }),
  ),
  scheme: Schema.optionalKey(
    V1URISchemeSchema.annotate({
      description: 'Scheme to use for connecting to the host.\nDefaults to HTTP.\n+optional',
    }),
  ),
})

export type V1HTTPGetAction = Schema.Schema.Type<typeof V1HTTPGetActionSchema>

export const V1SleepActionSchema = Schema.Struct({
  seconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Seconds is the number of seconds to sleep.',
    }),
  ),
})

export type V1SleepAction = Schema.Schema.Type<typeof V1SleepActionSchema>

export const V1TCPSocketActionSchema = Schema.Struct({
  host: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional: Host name to connect to, defaults to the pod IP.\n+optional',
    }),
  ),
  port: Schema.optionalKey(
    IntstrIntOrStringSchema.annotate({
      description:
        'Number or name of the port to access on the container.\nNumber must be in the range 1 to 65535.\nName must be an IANA_SVC_NAME.',
    }),
  ),
})

export type V1TCPSocketAction = Schema.Schema.Type<typeof V1TCPSocketActionSchema>

export const V1LifecycleHandlerSchema = Schema.Struct({
  exec: Schema.optionalKey(
    V1ExecActionSchema.annotate({
      description: 'Exec specifies a command to execute in the container.\n+optional',
    }),
  ),
  httpGet: Schema.optionalKey(
    V1HTTPGetActionSchema.annotate({
      description: 'HTTPGet specifies an HTTP GET request to perform.\n+optional',
    }),
  ),
  sleep: Schema.optionalKey(
    V1SleepActionSchema.annotate({
      description: 'Sleep represents a duration that the container should sleep.\n+optional',
    }),
  ),
  tcpSocket: Schema.optionalKey(
    V1TCPSocketActionSchema.annotate({
      description:
        'Deprecated. TCPSocket is NOT supported as a LifecycleHandler and kept\nfor backward compatibility. There is no validation of this field and\nlifecycle hooks will fail at runtime when it is specified.\n+optional',
    }),
  ),
})

export type V1LifecycleHandler = Schema.Schema.Type<typeof V1LifecycleHandlerSchema>

export const V1SignalSchema = Schema.Literals([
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

export type V1Signal = Schema.Schema.Type<typeof V1SignalSchema>

export const V1LifecycleSchema = Schema.Struct({
  postStart: Schema.optionalKey(
    V1LifecycleHandlerSchema.annotate({
      description:
        'PostStart is called immediately after a container is created. If the handler fails,\nthe container is terminated and restarted according to its restart policy.\nOther management of the container blocks until the hook completes.\nMore info: https://kubernetes.io/docs/concepts/containers/container-lifecycle-hooks/#container-hooks\n+optional',
    }),
  ),
  preStop: Schema.optionalKey(
    V1LifecycleHandlerSchema.annotate({
      description:
        "PreStop is called immediately before a container is terminated due to an\nAPI request or management event such as liveness/startup probe failure,\npreemption, resource contention, etc. The handler is not called if the\ncontainer crashes or exits. The Pod's termination grace period countdown begins before the\nPreStop hook is executed. Regardless of the outcome of the handler, the\ncontainer will eventually terminate within the Pod's termination grace\nperiod (unless delayed by finalizers). Other management of the container blocks until the hook completes\nor until the termination grace period is reached.\nMore info: https://kubernetes.io/docs/concepts/containers/container-lifecycle-hooks/#container-hooks\n+optional",
    }),
  ),
  stopSignal: Schema.optionalKey(
    V1SignalSchema.annotate({
      description:
        'StopSignal defines which signal will be sent to a container when it is being stopped.\nIf not specified, the default is defined by the container runtime in use.\nStopSignal can only be set for Pods with a non-empty .spec.os.name\n+optional',
    }),
  ),
})

export type V1Lifecycle = Schema.Schema.Type<typeof V1LifecycleSchema>

export const V1GRPCActionSchema = Schema.Struct({
  port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Port number of the gRPC service. Number must be in the range 1 to 65535.',
    }),
  ),
  service: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Service is the name of the service to place in the gRPC HealthCheckRequest\n(see https://github.com/grpc/grpc/blob/master/doc/health-checking.md).\n\nIf this is not specified, the default behavior is defined by gRPC.\n+optional\n+default=""',
    }),
  ),
})

export type V1GRPCAction = Schema.Schema.Type<typeof V1GRPCActionSchema>

export const V1ProbeSchema = Schema.Struct({
  exec: Schema.optionalKey(
    V1ExecActionSchema.annotate({
      description: 'Exec specifies a command to execute in the container.\n+optional',
    }),
  ),
  failureThreshold: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Minimum consecutive failures for the probe to be considered failed after having succeeded.\nDefaults to 3. Minimum value is 1.\n+optional',
    }),
  ),
  grpc: Schema.optionalKey(
    V1GRPCActionSchema.annotate({
      description: 'GRPC specifies a GRPC HealthCheckRequest.\n+optional',
    }),
  ),
  httpGet: Schema.optionalKey(
    V1HTTPGetActionSchema.annotate({
      description: 'HTTPGet specifies an HTTP GET request to perform.\n+optional',
    }),
  ),
  initialDelaySeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Number of seconds after the container has started before liveness probes are initiated.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes\n+optional',
    }),
  ),
  periodSeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'How often (in seconds) to perform the probe.\nDefault to 10 seconds. Minimum value is 1.\n+optional',
    }),
  ),
  successThreshold: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Minimum consecutive successes for the probe to be considered successful after having failed.\nDefaults to 1. Must be 1 for liveness and startup. Minimum value is 1.\n+optional',
    }),
  ),
  tcpSocket: Schema.optionalKey(
    V1TCPSocketActionSchema.annotate({
      description: 'TCPSocket specifies a connection to a TCP port.\n+optional',
    }),
  ),
  terminationGracePeriodSeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "Optional duration in seconds the pod needs to terminate gracefully upon probe failure.\nThe grace period is the duration in seconds after the processes running in the pod are sent\na termination signal and the time when the processes are forcibly halted with a kill signal.\nSet this value longer than the expected cleanup time for your process.\nIf this value is nil, the pod's terminationGracePeriodSeconds will be used. Otherwise, this\nvalue overrides the value provided by the pod spec.\nValue must be non-negative integer. The value zero indicates stop immediately via\nthe kill signal (no opportunity to shut down).\nThis is a beta field and requires enabling ProbeTerminationGracePeriod feature gate.\nMinimum value is 1. spec.terminationGracePeriodSeconds is used if unset.\n+optional",
    }),
  ),
  timeoutSeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Number of seconds after which the probe times out.\nDefaults to 1 second. Minimum value is 1.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes\n+optional',
    }),
  ),
})

export type V1Probe = Schema.Schema.Type<typeof V1ProbeSchema>

export const V1ProtocolSchema = Schema.Literals(['TCP', 'UDP', 'SCTP'])

export type V1Protocol = Schema.Schema.Type<typeof V1ProtocolSchema>

export const V1ContainerPortSchema = Schema.Struct({
  containerPort: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "Number of port to expose on the pod's IP address.\nThis must be a valid port number, 0 < x < 65536.",
    }),
  ),
  hostIP: Schema.optionalKey(
    Schema.String.annotate({
      description: 'What host IP to bind the external port to.\n+optional',
    }),
  ),
  hostPort: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Number of port to expose on the host.\nIf specified, this must be a valid port number, 0 < x < 65536.\nIf HostNetwork is specified, this must match ContainerPort.\nMost containers do not need this.\n+optional',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If specified, this must be an IANA_SVC_NAME and unique within the pod. Each\nnamed port in a pod must have a unique name. Name for the port that can be\nreferred to by services.\n+optional',
    }),
  ),
  protocol: Schema.optionalKey(
    V1ProtocolSchema.annotate({
      description:
        'Protocol for port. Must be UDP, TCP, or SCTP.\nDefaults to "TCP".\n+optional\n+default="TCP"',
    }),
  ),
})

export type V1ContainerPort = Schema.Schema.Type<typeof V1ContainerPortSchema>

export const V1ResourceNameSchema = Schema.Literals([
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

export type V1ResourceName = Schema.Schema.Type<typeof V1ResourceNameSchema>

export const V1ResourceResizeRestartPolicySchema = Schema.Literals([
  'NotRequired',
  'RestartContainer',
])

export type V1ResourceResizeRestartPolicy = Schema.Schema.Type<
  typeof V1ResourceResizeRestartPolicySchema
>

export const V1ContainerResizePolicySchema = Schema.Struct({
  resourceName: Schema.optionalKey(
    V1ResourceNameSchema.annotate({
      description:
        'Name of the resource to which this resource resize policy applies.\nSupported values: cpu, memory.',
    }),
  ),
  restartPolicy: Schema.optionalKey(
    V1ResourceResizeRestartPolicySchema.annotate({
      description:
        'Restart policy to apply when specified resource is resized.\nIf not specified, it defaults to NotRequired.',
    }),
  ),
})

export type V1ContainerResizePolicy = Schema.Schema.Type<typeof V1ContainerResizePolicySchema>

export const V1ResourceListSchema = Schema.Record(Schema.String, ResourceQuantitySchema)

export type V1ResourceList = Schema.Schema.Type<typeof V1ResourceListSchema>

export const V1ResourceRequirementsSchema = Schema.Struct({
  claims: Schema.optionalKey(
    Schema.Array(K8sIoApiCoreV1ResourceClaimSchema).annotate({
      description:
        'Claims lists the names of resources, defined in spec.resourceClaims,\nthat are used by this container.\n\nThis field depends on the\nDynamicResourceAllocation feature gate.\n\nThis field is immutable. It can only be set for containers.\n\n+listType=map\n+listMapKey=name\n+featureGate=DynamicResourceAllocation\n+optional',
    }),
  ),
  limits: Schema.optionalKey(
    V1ResourceListSchema.annotate({
      description:
        'Limits describes the maximum amount of compute resources allowed.\nMore info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/\n+optional',
    }),
  ),
  requests: Schema.optionalKey(
    V1ResourceListSchema.annotate({
      description:
        'Requests describes the minimum amount of compute resources required.\nIf Requests is omitted for a container, it defaults to Limits if that is explicitly specified,\notherwise to an implementation-defined value. Requests cannot exceed Limits.\nMore info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/\n+optional',
    }),
  ),
})

export type V1ResourceRequirements = Schema.Schema.Type<typeof V1ResourceRequirementsSchema>

export const V1ContainerRestartPolicySchema = Schema.Literals(['Always', 'Never', 'OnFailure'])

export type V1ContainerRestartPolicy = Schema.Schema.Type<typeof V1ContainerRestartPolicySchema>

export const V1ContainerRestartRuleActionSchema = Schema.Literals([
  'Restart',
  'RestartAllContainers',
])

export type V1ContainerRestartRuleAction = Schema.Schema.Type<
  typeof V1ContainerRestartRuleActionSchema
>

export const V1ContainerRestartRuleOnExitCodesOperatorSchema = Schema.Literals(['In', 'NotIn'])

export type V1ContainerRestartRuleOnExitCodesOperator = Schema.Schema.Type<
  typeof V1ContainerRestartRuleOnExitCodesOperatorSchema
>

export const V1ContainerRestartRuleOnExitCodesSchema = Schema.Struct({
  operator: Schema.optionalKey(
    V1ContainerRestartRuleOnExitCodesOperatorSchema.annotate({
      description:
        'Represents the relationship between the container exit code(s) and the\nspecified values. Possible values are:\n- In: the requirement is satisfied if the container exit code is in the\n  set of specified values.\n- NotIn: the requirement is satisfied if the container exit code is\n  not in the set of specified values.\n+required',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Specifies the set of values to check for container exit codes.\nAt most 255 elements are allowed.\n+optional\n+listType=set',
    }),
  ),
})

export type V1ContainerRestartRuleOnExitCodes = Schema.Schema.Type<
  typeof V1ContainerRestartRuleOnExitCodesSchema
>

export const V1ContainerRestartRuleSchema = Schema.Struct({
  action: Schema.optionalKey(
    V1ContainerRestartRuleActionSchema.annotate({
      description:
        'Specifies the action taken on a container exit if the requirements\nare satisfied. The only possible value is "Restart" to restart the\ncontainer.\n+required',
    }),
  ),
  exitCodes: Schema.optionalKey(
    V1ContainerRestartRuleOnExitCodesSchema.annotate({
      description: 'Represents the exit codes to check on container exits.\n+optional\n+oneOf=when',
    }),
  ),
})

export type V1ContainerRestartRule = Schema.Schema.Type<typeof V1ContainerRestartRuleSchema>

export const V1AppArmorProfileTypeSchema = Schema.Literals([
  'Unconfined',
  'RuntimeDefault',
  'Localhost',
])

export type V1AppArmorProfileType = Schema.Schema.Type<typeof V1AppArmorProfileTypeSchema>

export const V1AppArmorProfileSchema = Schema.Struct({
  localhostProfile: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'localhostProfile indicates a profile loaded on the node that should be used.\nThe profile must be preconfigured on the node to work.\nMust match the loaded name of the profile.\nMust be set if and only if type is "Localhost".\n+optional',
    }),
  ),
  type: Schema.optionalKey(
    V1AppArmorProfileTypeSchema.annotate({
      description:
        "type indicates which kind of AppArmor profile will be applied.\nValid options are:\n  Localhost - a profile pre-loaded on the node.\n  RuntimeDefault - the container runtime's default profile.\n  Unconfined - no AppArmor enforcement.\n+unionDiscriminator",
    }),
  ),
})

export type V1AppArmorProfile = Schema.Schema.Type<typeof V1AppArmorProfileSchema>

export const V1CapabilitiesSchema = Schema.Struct({
  add: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Added capabilities\n+optional\n+listType=atomic',
    }),
  ),
  drop: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Removed capabilities\n+optional\n+listType=atomic',
    }),
  ),
})

export type V1Capabilities = Schema.Schema.Type<typeof V1CapabilitiesSchema>

export const V1ProcMountTypeSchema = Schema.Literals(['Default', 'Unmasked'])

export type V1ProcMountType = Schema.Schema.Type<typeof V1ProcMountTypeSchema>

export const V1SELinuxOptionsSchema = Schema.Struct({
  level: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Level is SELinux level label that applies to the container.\n+optional',
    }),
  ),
  role: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Role is a SELinux role label that applies to the container.\n+optional',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type is a SELinux type label that applies to the container.\n+optional',
    }),
  ),
  user: Schema.optionalKey(
    Schema.String.annotate({
      description: 'User is a SELinux user label that applies to the container.\n+optional',
    }),
  ),
})

export type V1SELinuxOptions = Schema.Schema.Type<typeof V1SELinuxOptionsSchema>

export const V1SeccompProfileTypeSchema = Schema.Literals([
  'Unconfined',
  'RuntimeDefault',
  'Localhost',
])

export type V1SeccompProfileType = Schema.Schema.Type<typeof V1SeccompProfileTypeSchema>

export const V1SeccompProfileSchema = Schema.Struct({
  localhostProfile: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'localhostProfile indicates a profile defined in a file on the node should be used.\nThe profile must be preconfigured on the node to work.\nMust be a descending path, relative to the kubelet\'s configured seccomp profile location.\nMust be set if type is "Localhost". Must NOT be set for any other type.\n+optional',
    }),
  ),
  type: Schema.optionalKey(
    V1SeccompProfileTypeSchema.annotate({
      description:
        'type indicates which kind of seccomp profile will be applied.\nValid options are:\n\nLocalhost - a profile defined in a file on the node should be used.\nRuntimeDefault - the container runtime default profile should be used.\nUnconfined - no profile should be applied.\n+unionDiscriminator',
    }),
  ),
})

export type V1SeccompProfile = Schema.Schema.Type<typeof V1SeccompProfileSchema>

export const V1WindowsSecurityContextOptionsSchema = Schema.Struct({
  gmsaCredentialSpec: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'GMSACredentialSpec is where the GMSA admission webhook\n(https://github.com/kubernetes-sigs/windows-gmsa) inlines the contents of the\nGMSA credential spec named by the GMSACredentialSpecName field.\n+optional',
    }),
  ),
  gmsaCredentialSpecName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'GMSACredentialSpecName is the name of the GMSA credential spec to use.\n+optional',
    }),
  ),
  hostProcess: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "HostProcess determines if a container should be run as a 'Host Process' container.\nAll of a Pod's containers must have the same effective HostProcess value\n(it is not allowed to have a mix of HostProcess containers and non-HostProcess containers).\nIn addition, if HostProcess is true then HostNetwork must also be set to true.\n+optional",
    }),
  ),
  runAsUserName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The UserName in Windows to run the entrypoint of the container process.\nDefaults to the user specified in image metadata if unspecified.\nMay also be set in PodSecurityContext. If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence.\n+optional',
    }),
  ),
})

export type V1WindowsSecurityContextOptions = Schema.Schema.Type<
  typeof V1WindowsSecurityContextOptionsSchema
>

export const V1SecurityContextSchema = Schema.Struct({
  allowPrivilegeEscalation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'AllowPrivilegeEscalation controls whether a process can gain more\nprivileges than its parent process. This bool directly controls if\nthe no_new_privs flag will be set on the container process.\nAllowPrivilegeEscalation is true always when the container is:\n1) run as Privileged\n2) has CAP_SYS_ADMIN\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
    }),
  ),
  appArmorProfile: Schema.optionalKey(
    V1AppArmorProfileSchema.annotate({
      description:
        "appArmorProfile is the AppArmor options to use by this container. If set, this profile\noverrides the pod's appArmorProfile.\nNote that this field cannot be set when spec.os.name is windows.\n+optional",
    }),
  ),
  capabilities: Schema.optionalKey(
    V1CapabilitiesSchema.annotate({
      description:
        'The capabilities to add/drop when running containers.\nDefaults to the default set of capabilities granted by the container runtime.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
    }),
  ),
  privileged: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Run container in privileged mode.\nProcesses in privileged containers are essentially equivalent to root on the host.\nDefaults to false.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
    }),
  ),
  procMount: Schema.optionalKey(
    V1ProcMountTypeSchema.annotate({
      description:
        'procMount denotes the type of proc mount to use for the containers.\nThe default value is Default which uses the container runtime defaults for\nreadonly paths and masked paths.\nThis requires the ProcMountType feature flag to be enabled.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
    }),
  ),
  readOnlyRootFilesystem: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this container has a read-only root filesystem.\nDefault is false.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
    }),
  ),
  runAsGroup: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The GID to run the entrypoint of the container process.\nUses runtime default if unset.\nMay also be set in PodSecurityContext.  If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
    }),
  ),
  runAsNonRoot: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates that the container must run as a non-root user.\nIf true, the Kubelet will validate the image at runtime to ensure that it\ndoes not run as UID 0 (root) and fail to start the container if it does.\nIf unset or false, no such validation will be performed.\nMay also be set in PodSecurityContext.  If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence.\n+optional',
    }),
  ),
  runAsUser: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The UID to run the entrypoint of the container process.\nDefaults to user specified in image metadata if unspecified.\nMay also be set in PodSecurityContext.  If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
    }),
  ),
  seLinuxOptions: Schema.optionalKey(
    V1SELinuxOptionsSchema.annotate({
      description:
        'The SELinux context to be applied to the container.\nIf unspecified, the container runtime will allocate a random SELinux context for each\ncontainer.  May also be set in PodSecurityContext.  If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
    }),
  ),
  seccompProfile: Schema.optionalKey(
    V1SeccompProfileSchema.annotate({
      description:
        'The seccomp options to use by this container. If seccomp options are\nprovided at both the pod & container level, the container options\noverride the pod options.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
    }),
  ),
  windowsOptions: Schema.optionalKey(
    V1WindowsSecurityContextOptionsSchema.annotate({
      description:
        'The Windows specific settings applied to all containers.\nIf unspecified, the options from the PodSecurityContext will be used.\nIf set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence.\nNote that this field cannot be set when spec.os.name is linux.\n+optional',
    }),
  ),
})

export type V1SecurityContext = Schema.Schema.Type<typeof V1SecurityContextSchema>

export const V1TerminationMessagePolicySchema = Schema.Literals(['File', 'FallbackToLogsOnError'])

export type V1TerminationMessagePolicy = Schema.Schema.Type<typeof V1TerminationMessagePolicySchema>

export const V1VolumeDeviceSchema = Schema.Struct({
  devicePath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'devicePath is the path inside of the container that the device will be mapped to.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'name must match the name of a persistentVolumeClaim in the pod',
    }),
  ),
})

export type V1VolumeDevice = Schema.Schema.Type<typeof V1VolumeDeviceSchema>

export const V1MountPropagationModeSchema = Schema.Literals([
  'None',
  'HostToContainer',
  'Bidirectional',
])

export type V1MountPropagationMode = Schema.Schema.Type<typeof V1MountPropagationModeSchema>

export const V1RecursiveReadOnlyModeSchema = Schema.Literals(['Disabled', 'IfPossible', 'Enabled'])

export type V1RecursiveReadOnlyMode = Schema.Schema.Type<typeof V1RecursiveReadOnlyModeSchema>

export const V1VolumeMountSchema = Schema.Struct({
  mountPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Path within the container at which the volume should be mounted.  Must\nnot contain ':'.",
    }),
  ),
  mountPropagation: Schema.optionalKey(
    V1MountPropagationModeSchema.annotate({
      description:
        'mountPropagation determines how mounts are propagated from the host\nto container and the other way around.\nWhen not set, MountPropagationNone is used.\nThis field is beta in 1.10.\nWhen RecursiveReadOnly is set to IfPossible or to Enabled, MountPropagation must be None or unspecified\n(which defaults to None).\n+optional',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'This must match the Name of a Volume.' }),
  ),
  readOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Mounted read-only if true, read-write otherwise (false or unspecified).\nDefaults to false.\n+optional',
    }),
  ),
  recursiveReadOnly: Schema.optionalKey(
    V1RecursiveReadOnlyModeSchema.annotate({
      description:
        'RecursiveReadOnly specifies whether read-only mounts should be handled\nrecursively.\n\nIf ReadOnly is false, this field has no meaning and must be unspecified.\n\nIf ReadOnly is true, and this field is set to Disabled, the mount is not made\nrecursively read-only.  If this field is set to IfPossible, the mount is made\nrecursively read-only, if it is supported by the container runtime.  If this\nfield is set to Enabled, the mount is made recursively read-only if it is\nsupported by the container runtime, otherwise the pod will not be started and\nan error will be generated to indicate the reason.\n\nIf this field is set to IfPossible or Enabled, MountPropagation must be set to\nNone (or be unspecified, which defaults to None).\n\nIf this field is not specified, it is treated as an equivalent of Disabled.\n+optional',
    }),
  ),
  subPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Path within the volume from which the container\'s volume should be mounted.\nDefaults to "" (volume\'s root).\n+optional',
    }),
  ),
  subPathExpr: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Expanded path within the volume from which the container's volume should be mounted.\nBehaves similarly to SubPath but environment variable references $(VAR_NAME) are expanded using the container's environment.\nDefaults to \"\" (volume's root).\nSubPathExpr and SubPath are mutually exclusive.\n+optional",
    }),
  ),
})

export type V1VolumeMount = Schema.Schema.Type<typeof V1VolumeMountSchema>

export const V1ContainerSchema = Schema.Struct({
  args: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Arguments to the entrypoint.\nThe container image\'s CMD is used if this is not provided.\nVariable references $(VAR_NAME) are expanded using the container\'s environment. If a variable\ncannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced\nto a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will\nproduce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless\nof whether the variable exists or not. Cannot be updated.\nMore info: https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#running-a-command-in-a-shell\n+optional\n+listType=atomic',
    }),
  ),
  command: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Entrypoint array. Not executed within a shell.\nThe container image\'s ENTRYPOINT is used if this is not provided.\nVariable references $(VAR_NAME) are expanded using the container\'s environment. If a variable\ncannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced\nto a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will\nproduce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless\nof whether the variable exists or not. Cannot be updated.\nMore info: https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#running-a-command-in-a-shell\n+optional\n+listType=atomic',
    }),
  ),
  env: Schema.optionalKey(
    Schema.Array(V1EnvVarSchema).annotate({
      description:
        'List of environment variables to set in the container.\nCannot be updated.\n+optional\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name',
    }),
  ),
  envFrom: Schema.optionalKey(
    Schema.Array(V1EnvFromSourceSchema).annotate({
      description:
        "List of sources to populate environment variables in the container.\nThe keys defined within a source may consist of any printable ASCII characters except '='.\nWhen a key exists in multiple\nsources, the value associated with the last source will take precedence.\nValues defined by an Env with a duplicate key will take precedence.\nCannot be updated.\n+optional\n+listType=atomic",
    }),
  ),
  image: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Container image name.\nMore info: https://kubernetes.io/docs/concepts/containers/images\nThis field is optional to allow higher level config management to default or override\ncontainer images in workload controllers like Deployments and StatefulSets.\n+optional',
    }),
  ),
  imagePullPolicy: Schema.optionalKey(
    V1PullPolicySchema.annotate({
      description:
        'Image pull policy.\nOne of Always, Never, IfNotPresent.\nDefaults to Always if :latest tag is specified, or IfNotPresent otherwise.\nCannot be updated.\nMore info: https://kubernetes.io/docs/concepts/containers/images#updating-images\n+optional',
    }),
  ),
  lifecycle: Schema.optionalKey(
    V1LifecycleSchema.annotate({
      description:
        'Actions that the management system should take in response to container lifecycle events.\nCannot be updated.\n+optional',
    }),
  ),
  livenessProbe: Schema.optionalKey(
    V1ProbeSchema.annotate({
      description:
        'Periodic probe of container liveness.\nContainer will be restarted if the probe fails.\nCannot be updated.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes\n+optional',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the container specified as a DNS_LABEL.\nEach container in a pod must have a unique name (DNS_LABEL).\nCannot be updated.',
    }),
  ),
  ports: Schema.optionalKey(
    Schema.Array(V1ContainerPortSchema).annotate({
      description:
        'List of ports to expose from the container. Not specifying a port here\nDOES NOT prevent that port from being exposed. Any port which is\nlistening on the default "0.0.0.0" address inside a container will be\naccessible from the network.\nModifying this array with strategic merge patch may corrupt the data.\nFor more information See https://github.com/kubernetes/kubernetes/issues/108255.\nCannot be updated.\n+optional\n+patchMergeKey=containerPort\n+patchStrategy=merge\n+listType=map\n+listMapKey=containerPort\n+listMapKey=protocol',
    }),
  ),
  readinessProbe: Schema.optionalKey(
    V1ProbeSchema.annotate({
      description:
        'Periodic probe of container service readiness.\nContainer will be removed from service endpoints if the probe fails.\nCannot be updated.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes\n+optional',
    }),
  ),
  resizePolicy: Schema.optionalKey(
    Schema.Array(V1ContainerResizePolicySchema).annotate({
      description:
        'Resources resize policy for the container.\nThis field cannot be set on ephemeral containers.\n+featureGate=InPlacePodVerticalScaling\n+optional\n+listType=atomic',
    }),
  ),
  resources: Schema.optionalKey(
    V1ResourceRequirementsSchema.annotate({
      description:
        'Compute Resources required by this container.\nCannot be updated.\nMore info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/\n+optional',
    }),
  ),
  restartPolicy: Schema.optionalKey(
    V1ContainerRestartPolicySchema.annotate({
      description:
        'RestartPolicy defines the restart behavior of individual containers in a pod.\nThis overrides the pod-level restart policy. When this field is not specified,\nthe restart behavior is defined by the Pod\'s restart policy and the container type.\nAdditionally, setting the RestartPolicy as "Always" for the init container will\nhave the following effect:\nthis init container will be continually restarted on\nexit until all regular containers have terminated. Once all regular\ncontainers have completed, all init containers with restartPolicy "Always"\nwill be shut down. This lifecycle differs from normal init containers and\nis often referred to as a "sidecar" container. Although this init\ncontainer still starts in the init container sequence, it does not wait\nfor the container to complete before proceeding to the next init\ncontainer. Instead, the next init container starts immediately after this\ninit container is started, or after any startupProbe has successfully\ncompleted.\n+optional',
    }),
  ),
  restartPolicyRules: Schema.optionalKey(
    Schema.Array(V1ContainerRestartRuleSchema).annotate({
      description:
        "Represents a list of rules to be checked to determine if the\ncontainer should be restarted on exit. The rules are evaluated in\norder. Once a rule matches a container exit condition, the remaining\nrules are ignored. If no rule matches the container exit condition,\nthe Container-level restart policy determines the whether the container\nis restarted or not. Constraints on the rules:\n- At most 20 rules are allowed.\n- Rules can have the same action.\n- Identical rules are not forbidden in validations.\nWhen rules are specified, container MUST set RestartPolicy explicitly\neven it if matches the Pod's RestartPolicy.\n+featureGate=ContainerRestartRules\n+optional\n+listType=atomic",
    }),
  ),
  securityContext: Schema.optionalKey(
    V1SecurityContextSchema.annotate({
      description:
        'SecurityContext defines the security options the container should be run with.\nIf set, the fields of SecurityContext override the equivalent fields of PodSecurityContext.\nMore info: https://kubernetes.io/docs/tasks/configure-pod-container/security-context/\n+optional',
    }),
  ),
  startupProbe: Schema.optionalKey(
    V1ProbeSchema.annotate({
      description:
        "StartupProbe indicates that the Pod has successfully initialized.\nIf specified, no other probes are executed until this completes successfully.\nIf this probe fails, the Pod will be restarted, just as if the livenessProbe failed.\nThis can be used to provide different probe parameters at the beginning of a Pod's lifecycle,\nwhen it might take a long time to load data or warm a cache, than during steady-state operation.\nThis cannot be updated.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes\n+optional",
    }),
  ),
  stdin: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this container should allocate a buffer for stdin in the container runtime. If this\nis not set, reads from stdin in the container will always result in EOF.\nDefault is false.\n+optional',
    }),
  ),
  stdinOnce: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the container runtime should close the stdin channel after it has been opened by\na single attach. When stdin is true the stdin stream will remain open across multiple attach\nsessions. If stdinOnce is set to true, stdin is opened on container start, is empty until the\nfirst client attaches to stdin, and then remains open and accepts data until the client disconnects,\nat which time stdin is closed and remains closed until the container is restarted. If this\nflag is false, a container processes that reads from stdin will never receive an EOF.\nDefault is false\n+optional',
    }),
  ),
  terminationMessagePath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional: Path at which the file to which the container's termination message\nwill be written is mounted into the container's filesystem.\nMessage written is intended to be brief final status, such as an assertion failure message.\nWill be truncated by the node if greater than 4096 bytes. The total message length across\nall containers will be limited to 12kb.\nDefaults to /dev/termination-log.\nCannot be updated.\n+optional",
    }),
  ),
  terminationMessagePolicy: Schema.optionalKey(
    V1TerminationMessagePolicySchema.annotate({
      description:
        'Indicate how the termination message should be populated. File will use the contents of\nterminationMessagePath to populate the container status message on both success and failure.\nFallbackToLogsOnError will use the last chunk of container log output if the termination\nmessage file is empty and the container exited with an error.\nThe log output is limited to 2048 bytes or 80 lines, whichever is smaller.\nDefaults to File.\nCannot be updated.\n+optional',
    }),
  ),
  tty: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether this container should allocate a TTY for itself, also requires 'stdin' to be true.\nDefault is false.\n+optional",
    }),
  ),
  volumeDevices: Schema.optionalKey(
    Schema.Array(V1VolumeDeviceSchema).annotate({
      description:
        'volumeDevices is the list of block devices to be used by the container.\n+patchMergeKey=devicePath\n+patchStrategy=merge\n+listType=map\n+listMapKey=devicePath\n+optional',
    }),
  ),
  volumeMounts: Schema.optionalKey(
    Schema.Array(V1VolumeMountSchema).annotate({
      description:
        "Pod volumes to mount into the container's filesystem.\nCannot be updated.\n+optional\n+patchMergeKey=mountPath\n+patchStrategy=merge\n+listType=map\n+listMapKey=mountPath",
    }),
  ),
  workingDir: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Container's working directory.\nIf not specified, the container runtime's default will be used, which\nmight be configured in the container image.\nCannot be updated.\n+optional",
    }),
  ),
})

export type V1Container = Schema.Schema.Type<typeof V1ContainerSchema>

export const KubernetesK8sJobSchema = Schema.Struct({
  BackoffLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Command: Schema.optionalKey(Schema.String),
  Completions: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Container: Schema.optionalKey(V1ContainerSchema),
  Duration: Schema.optionalKey(Schema.String),
  FailedReason: Schema.optionalKey(Schema.String),
  FinishTime: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.String),
  IsSystem: Schema.optionalKey(Schema.Boolean),
  Name: Schema.optionalKey(Schema.String),
  Namespace: Schema.optionalKey(Schema.String),
  PodName: Schema.optionalKey(Schema.String),
  StartTime: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(Schema.String),
})

export type KubernetesK8sJob = Schema.Schema.Type<typeof KubernetesK8sJobSchema>

export const KubernetesK8sCronJobSchema = Schema.Struct({
  Command: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.String),
  IsSystem: Schema.optionalKey(Schema.Boolean),
  Jobs: Schema.optionalKey(Schema.Array(KubernetesK8sJobSchema)),
  Name: Schema.optionalKey(Schema.String),
  Namespace: Schema.optionalKey(Schema.String),
  Schedule: Schema.optionalKey(Schema.String),
  Suspend: Schema.optionalKey(Schema.Boolean),
  Timezone: Schema.optionalKey(Schema.String),
})

export type KubernetesK8sCronJob = Schema.Schema.Type<typeof KubernetesK8sCronJobSchema>

export const KubernetesK8sCronJobDeleteRequestsSchema = Schema.Record(
  Schema.String,
  Schema.Array(Schema.String),
)

export type KubernetesK8sCronJobDeleteRequests = Schema.Schema.Type<
  typeof KubernetesK8sCronJobDeleteRequestsSchema
>

export const KubernetesK8sDashboardSchema = Schema.Struct({
  applicationsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  configMapsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ingressesCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  namespacesCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  secretsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  servicesCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  volumesCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type KubernetesK8sDashboard = Schema.Schema.Type<typeof KubernetesK8sDashboardSchema>

export const KubernetesK8sDeploymentPatchRequestSchema = Schema.Struct({
  annotations: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  podAnnotations: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
})

export type KubernetesK8sDeploymentPatchRequest = Schema.Schema.Type<
  typeof KubernetesK8sDeploymentPatchRequestSchema
>

export const KubernetesK8sDeploymentRollbackRequestSchema = Schema.Struct({
  revision: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type KubernetesK8sDeploymentRollbackRequest = Schema.Schema.Type<
  typeof KubernetesK8sDeploymentRollbackRequestSchema
>

export const KubernetesK8sDeploymentScaleRequestSchema = Schema.Struct({
  replicas: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type KubernetesK8sDeploymentScaleRequest = Schema.Schema.Type<
  typeof KubernetesK8sDeploymentScaleRequestSchema
>

export const KubernetesK8sPodVolumeSchema = Schema.Struct({
  claimName: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
})

export type KubernetesK8sPodVolume = Schema.Schema.Type<typeof KubernetesK8sPodVolumeSchema>

export const KubernetesK8sPodTemplateSchema = Schema.Struct({
  annotations: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  containers: Schema.optionalKey(Schema.Array(KubernetesK8sContainerSchema)),
  labels: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  volumes: Schema.optionalKey(Schema.Array(KubernetesK8sPodVolumeSchema)),
})

export type KubernetesK8sPodTemplate = Schema.Schema.Type<typeof KubernetesK8sPodTemplateSchema>

export const KubernetesK8sDeploymentWriteRequestSchema = Schema.Struct({
  annotations: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  labels: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  name: Schema.optionalKey(Schema.String),
  pod: Schema.optionalKey(KubernetesK8sPodTemplateSchema),
  replicas: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  selector: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Selector matches the pods this deployment owns. It is immutable once the\ndeployment exists, so it is only read on create.',
    }),
  ),
})

export type KubernetesK8sDeploymentWriteRequest = Schema.Schema.Type<
  typeof KubernetesK8sDeploymentWriteRequestSchema
>

export const KubernetesK8sEventInvolvedObjectSchema = Schema.Struct({
  kind: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  namespace: Schema.optionalKey(Schema.String),
  uid: Schema.optionalKey(Schema.String),
})

export type KubernetesK8sEventInvolvedObject = Schema.Schema.Type<
  typeof KubernetesK8sEventInvolvedObjectSchema
>

export const KubernetesK8sEventSchema = Schema.Struct({
  count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  eventTime: Schema.optionalKey(Schema.String),
  firstTimestamp: Schema.optionalKey(Schema.String),
  involvedObject: Schema.optionalKey(KubernetesK8sEventInvolvedObjectSchema),
  kind: Schema.optionalKey(Schema.String),
  lastTimestamp: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  namespace: Schema.optionalKey(Schema.String),
  reason: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  uid: Schema.optionalKey(Schema.String),
})

export type KubernetesK8sEvent = Schema.Schema.Type<typeof KubernetesK8sEventSchema>

export const KubernetesK8sIngressClassSchema = Schema.Struct({
  Annotations: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  Controller: Schema.optionalKey(Schema.String),
  IsDefault: Schema.optionalKey(Schema.Boolean),
  Name: Schema.optionalKey(Schema.String),
})

export type KubernetesK8sIngressClass = Schema.Schema.Type<typeof KubernetesK8sIngressClassSchema>

export const KubernetesK8sIngressControllerSchema = Schema.Struct({
  Availability: Schema.optionalKey(Schema.Boolean),
  ClassName: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
  New: Schema.optionalKey(Schema.Boolean),
  Type: Schema.optionalKey(Schema.String),
  Used: Schema.optionalKey(Schema.Boolean),
})

export type KubernetesK8sIngressController = Schema.Schema.Type<
  typeof KubernetesK8sIngressControllerSchema
>

export const KubernetesK8sIngressDeleteRequestsSchema = Schema.Record(
  Schema.String,
  Schema.Array(Schema.String),
)

export type KubernetesK8sIngressDeleteRequests = Schema.Schema.Type<
  typeof KubernetesK8sIngressDeleteRequestsSchema
>

export const KubernetesK8sIngressPathSchema = Schema.Struct({
  HasService: Schema.optionalKey(Schema.Boolean),
  Host: Schema.optionalKey(Schema.String),
  IngressName: Schema.optionalKey(Schema.String),
  Path: Schema.optionalKey(Schema.String),
  PathType: Schema.optionalKey(Schema.String),
  Port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  PortName: Schema.optionalKey(Schema.String),
  ServiceName: Schema.optionalKey(Schema.String),
})

export type KubernetesK8sIngressPath = Schema.Schema.Type<typeof KubernetesK8sIngressPathSchema>

export const KubernetesK8sIngressTLSSchema = Schema.Struct({
  Hosts: Schema.optionalKey(Schema.Array(Schema.String)),
  SecretName: Schema.optionalKey(Schema.String),
})

export type KubernetesK8sIngressTLS = Schema.Schema.Type<typeof KubernetesK8sIngressTLSSchema>

export const KubernetesK8sIngressInfoSchema = Schema.Struct({
  Annotations: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  ClassName: Schema.optionalKey(Schema.String),
  CreationDate: Schema.optionalKey(Schema.String),
  Hosts: Schema.optionalKey(Schema.Array(Schema.String)),
  Labels: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  Name: Schema.optionalKey(Schema.String),
  Namespace: Schema.optionalKey(Schema.String),
  Paths: Schema.optionalKey(Schema.Array(KubernetesK8sIngressPathSchema)),
  TLS: Schema.optionalKey(Schema.Array(KubernetesK8sIngressTLSSchema)),
  Type: Schema.optionalKey(Schema.String),
  UID: Schema.optionalKey(Schema.String),
})

export type KubernetesK8sIngressInfo = Schema.Schema.Type<typeof KubernetesK8sIngressInfoSchema>

export const KubernetesK8sJobDeleteRequestsSchema = Schema.Record(
  Schema.String,
  Schema.Array(Schema.String),
)

export type KubernetesK8sJobDeleteRequests = Schema.Schema.Type<
  typeof KubernetesK8sJobDeleteRequestsSchema
>

export const KubernetesK8sResourceQuotaSchema = Schema.Struct({
  cpu: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
  memory: Schema.optionalKey(Schema.String),
})

export type KubernetesK8sResourceQuota = Schema.Schema.Type<typeof KubernetesK8sResourceQuotaSchema>

export const KubernetesK8sNamespaceDetailsSchema = Schema.Struct({
  Annotations: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  Name: Schema.optionalKey(Schema.String),
  Owner: Schema.optionalKey(Schema.String),
  ResourceQuota: Schema.optionalKey(KubernetesK8sResourceQuotaSchema),
})

export type KubernetesK8sNamespaceDetails = Schema.Schema.Type<
  typeof KubernetesK8sNamespaceDetailsSchema
>

export const KubernetesK8sPVCResizeRequestSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  namespace: Schema.optionalKey(Schema.String),
  newSize: Schema.optionalKey(Schema.String),
})

export type KubernetesK8sPVCResizeRequest = Schema.Schema.Type<
  typeof KubernetesK8sPVCResizeRequestSchema
>

export const V1PersistentVolumeReclaimPolicySchema = Schema.Literals([
  'Recycle',
  'Delete',
  'Retain',
])

export type V1PersistentVolumeReclaimPolicy = Schema.Schema.Type<
  typeof V1PersistentVolumeReclaimPolicySchema
>

export const KubernetesK8sPVReclaimPolicyRequestSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  reclaimPolicy: Schema.optionalKey(V1PersistentVolumeReclaimPolicySchema),
})

export type KubernetesK8sPVReclaimPolicyRequest = Schema.Schema.Type<
  typeof KubernetesK8sPVReclaimPolicyRequestSchema
>

export const V1SecretReferenceSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'name is unique within a namespace to reference a secret resource.\n+optional',
    }),
  ),
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'namespace defines the space within which the secret name must be unique.\n+optional',
    }),
  ),
})

export type V1SecretReference = Schema.Schema.Type<typeof V1SecretReferenceSchema>

export const V1CSIPersistentVolumeSourceSchema = Schema.Struct({
  controllerExpandSecretRef: Schema.optionalKey(
    V1SecretReferenceSchema.annotate({
      description:
        'controllerExpandSecretRef is a reference to the secret object containing\nsensitive information to pass to the CSI driver to complete the CSI\nControllerExpandVolume call.\nThis field is optional, and may be empty if no secret is required. If the\nsecret object contains more than one secret, all secrets are passed.\n+optional',
    }),
  ),
  controllerPublishSecretRef: Schema.optionalKey(
    V1SecretReferenceSchema.annotate({
      description:
        'controllerPublishSecretRef is a reference to the secret object containing\nsensitive information to pass to the CSI driver to complete the CSI\nControllerPublishVolume and ControllerUnpublishVolume calls.\nThis field is optional, and may be empty if no secret is required. If the\nsecret object contains more than one secret, all secrets are passed.\n+optional',
    }),
  ),
  driver: Schema.optionalKey(
    Schema.String.annotate({
      description: 'driver is the name of the driver to use for this volume.\nRequired.',
    }),
  ),
  fsType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'fsType to mount. Must be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs".\n+optional',
    }),
  ),
  nodeExpandSecretRef: Schema.optionalKey(
    V1SecretReferenceSchema.annotate({
      description:
        'nodeExpandSecretRef is a reference to the secret object containing\nsensitive information to pass to the CSI driver to complete the CSI\nNodeExpandVolume call.\nThis field is optional, may be omitted if no secret is required. If the\nsecret object contains more than one secret, all secrets are passed.\n+optional',
    }),
  ),
  nodePublishSecretRef: Schema.optionalKey(
    V1SecretReferenceSchema.annotate({
      description:
        'nodePublishSecretRef is a reference to the secret object containing\nsensitive information to pass to the CSI driver to complete the CSI\nNodePublishVolume and NodeUnpublishVolume calls.\nThis field is optional, and may be empty if no secret is required. If the\nsecret object contains more than one secret, all secrets are passed.\n+optional',
    }),
  ),
  nodeStageSecretRef: Schema.optionalKey(
    V1SecretReferenceSchema.annotate({
      description:
        'nodeStageSecretRef is a reference to the secret object containing sensitive\ninformation to pass to the CSI driver to complete the CSI NodeStageVolume\nand NodeStageVolume and NodeUnstageVolume calls.\nThis field is optional, and may be empty if no secret is required. If the\nsecret object contains more than one secret, all secrets are passed.\n+optional',
    }),
  ),
  readOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'readOnly value to pass to ControllerPublishVolumeRequest.\nDefaults to false (read/write).\n+optional',
    }),
  ),
  volumeAttributes: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'volumeAttributes of the volume to publish.\n+optional',
    }),
  ),
  volumeHandle: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'volumeHandle is the unique volume name returned by the CSI volume\nplugin’s CreateVolume to refer to the volume on all subsequent calls.\nRequired.',
    }),
  ),
})

export type V1CSIPersistentVolumeSource = Schema.Schema.Type<
  typeof V1CSIPersistentVolumeSourceSchema
>

export const V1PersistentVolumeAccessModeSchema = Schema.Literals([
  'ReadWriteOnce',
  'ReadOnlyMany',
  'ReadWriteMany',
  'ReadWriteOncePod',
])

export type V1PersistentVolumeAccessMode = Schema.Schema.Type<
  typeof V1PersistentVolumeAccessModeSchema
>

export const V1PersistentVolumePhaseSchema = Schema.Literals([
  'Pending',
  'Available',
  'Bound',
  'Released',
  'Failed',
])

export type V1PersistentVolumePhase = Schema.Schema.Type<typeof V1PersistentVolumePhaseSchema>

export const V1PersistentVolumeModeSchema = Schema.Literals(['Block', 'Filesystem'])

export type V1PersistentVolumeMode = Schema.Schema.Type<typeof V1PersistentVolumeModeSchema>

export const KubernetesK8sPersistentVolumeSchema = Schema.Struct({
  accessModes: Schema.optionalKey(Schema.Array(Schema.String)),
  annotations: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  capacity: Schema.optionalKey(V1ResourceListSchema),
  claimRef: Schema.optionalKey(K8sIoApiCoreV1ObjectReferenceSchema),
  creationDate: Schema.optionalKey(Schema.String),
  csi: Schema.optionalKey(V1CSIPersistentVolumeSourceSchema),
  humanReadableAccessModes: Schema.optionalKey(Schema.Array(V1PersistentVolumeAccessModeSchema)),
  labels: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  name: Schema.optionalKey(Schema.String),
  persistentVolumeReclaimPolicy: Schema.optionalKey(V1PersistentVolumeReclaimPolicySchema),
  status: Schema.optionalKey(V1PersistentVolumePhaseSchema),
  storageClassName: Schema.optionalKey(Schema.String),
  volumeMode: Schema.optionalKey(V1PersistentVolumeModeSchema),
})

export type KubernetesK8sPersistentVolume = Schema.Schema.Type<
  typeof KubernetesK8sPersistentVolumeSchema
>

export const V1PersistentVolumeClaimPhaseSchema = Schema.Literals(['Pending', 'Bound', 'Lost'])

export type V1PersistentVolumeClaimPhase = Schema.Schema.Type<
  typeof V1PersistentVolumeClaimPhaseSchema
>

export const KubernetesK8sPersistentVolumeClaimSchema = Schema.Struct({
  accessModes: Schema.optionalKey(Schema.Array(Schema.String)),
  allowVolumeExpansion: Schema.optionalKey(Schema.Boolean),
  creationDate: Schema.optionalKey(Schema.String),
  humanReadableAccessModes: Schema.optionalKey(Schema.Array(V1PersistentVolumeAccessModeSchema)),
  id: Schema.optionalKey(Schema.String),
  labels: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  name: Schema.optionalKey(Schema.String),
  namespace: Schema.optionalKey(Schema.String),
  owningApplications: Schema.optionalKey(Schema.Array(KubernetesK8sApplicationSchema)),
  phase: Schema.optionalKey(V1PersistentVolumeClaimPhaseSchema),
  resourcesRequests: Schema.optionalKey(V1ResourceListSchema),
  storage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  storageClass: Schema.optionalKey(Schema.String),
  storageRequest: Schema.optionalKey(Schema.String),
  volumeMode: Schema.optionalKey(V1PersistentVolumeModeSchema),
  volumeName: Schema.optionalKey(Schema.String),
})

export type KubernetesK8sPersistentVolumeClaim = Schema.Schema.Type<
  typeof KubernetesK8sPersistentVolumeClaimSchema
>

export const KubernetesK8sPersistentVolumeClaimCreateRequestSchema = Schema.Struct({
  accessModes: Schema.optionalKey(Schema.Array(V1PersistentVolumeAccessModeSchema)),
  annotations: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  labels: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  name: Schema.optionalKey(Schema.String),
  storage: Schema.optionalKey(Schema.String),
  storageClass: Schema.optionalKey(Schema.String),
  volumeMode: Schema.optionalKey(V1PersistentVolumeModeSchema),
})

export type KubernetesK8sPersistentVolumeClaimCreateRequest = Schema.Schema.Type<
  typeof KubernetesK8sPersistentVolumeClaimCreateRequestSchema
>

export const KubernetesK8sRoleSchema = Schema.Struct({
  creationDate: Schema.optionalKey(Schema.String),
  isSystem: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'isSystem is true if prefixed with "system:" or exists in the kube-system namespace\nor is one of the portainer roles',
    }),
  ),
  name: Schema.optionalKey(Schema.String),
  namespace: Schema.optionalKey(Schema.String),
  uid: Schema.optionalKey(Schema.String),
})

export type KubernetesK8sRole = Schema.Schema.Type<typeof KubernetesK8sRoleSchema>

export const KubernetesK8sRoleBindingSchema = Schema.Struct({
  creationDate: Schema.optionalKey(Schema.String),
  isSystem: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
  namespace: Schema.optionalKey(Schema.String),
  roleRef: Schema.optionalKey(V1RoleRefSchema),
  subjects: Schema.optionalKey(Schema.Array(K8sIoApiRbacV1SubjectSchema)),
  uid: Schema.optionalKey(Schema.String),
})

export type KubernetesK8sRoleBinding = Schema.Schema.Type<typeof KubernetesK8sRoleBindingSchema>

export const KubernetesK8sRoleBindingDeleteRequestsSchema = Schema.Record(
  Schema.String,
  Schema.Array(Schema.String),
)

export type KubernetesK8sRoleBindingDeleteRequests = Schema.Schema.Type<
  typeof KubernetesK8sRoleBindingDeleteRequestsSchema
>

export const KubernetesK8sRoleDeleteRequestsSchema = Schema.Record(
  Schema.String,
  Schema.Array(Schema.String),
)

export type KubernetesK8sRoleDeleteRequests = Schema.Schema.Type<
  typeof KubernetesK8sRoleDeleteRequestsSchema
>

export const KubernetesK8sSecretSchema = Schema.Struct({
  Annotations: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  ConfigurationOwner: Schema.optionalKey(Schema.String),
  ConfigurationOwnerId: Schema.optionalKey(Schema.String),
  ConfigurationOwners: Schema.optionalKey(
    Schema.Array(KubernetesK8sConfigurationOwnerResourceSchema),
  ),
  CreationDate: Schema.optionalKey(Schema.String),
  Data: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  IsUsed: Schema.optionalKey(Schema.Boolean),
  Labels: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  Name: Schema.optionalKey(Schema.String),
  Namespace: Schema.optionalKey(Schema.String),
  SecretType: Schema.optionalKey(Schema.String),
  UID: Schema.optionalKey(Schema.String),
})

export type KubernetesK8sSecret = Schema.Schema.Type<typeof KubernetesK8sSecretSchema>

export const KubernetesK8sSecretWriteRequestSchema = Schema.Struct({
  Annotations: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  Data: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  Labels: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  Name: Schema.optionalKey(Schema.String),
  SecretType: Schema.optionalKey(Schema.String),
})

export type KubernetesK8sSecretWriteRequest = Schema.Schema.Type<
  typeof KubernetesK8sSecretWriteRequestSchema
>

export const KubernetesK8sServiceAccountSchema = Schema.Struct({
  annotations: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  automountServiceAccountToken: Schema.optionalKey(Schema.Boolean),
  creationDate: Schema.optionalKey(Schema.String),
  imagePullSecrets: Schema.optionalKey(Schema.Array(K8sIoApiCoreV1LocalObjectReferenceSchema)),
  isSystem: Schema.optionalKey(Schema.Boolean),
  labels: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  name: Schema.optionalKey(Schema.String),
  namespace: Schema.optionalKey(Schema.String),
  uid: Schema.optionalKey(Schema.String),
})

export type KubernetesK8sServiceAccount = Schema.Schema.Type<
  typeof KubernetesK8sServiceAccountSchema
>

export const KubernetesK8sServiceAccountDeleteRequestsSchema = Schema.Record(
  Schema.String,
  Schema.Array(Schema.String),
)

export type KubernetesK8sServiceAccountDeleteRequests = Schema.Schema.Type<
  typeof KubernetesK8sServiceAccountDeleteRequestsSchema
>

export const KubernetesK8sServiceAccountImagePullSecretsUpdatePayloadSchema = Schema.Struct({
  secretNames: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type KubernetesK8sServiceAccountImagePullSecretsUpdatePayload = Schema.Schema.Type<
  typeof KubernetesK8sServiceAccountImagePullSecretsUpdatePayloadSchema
>

export const KubernetesK8sServiceDeleteRequestsSchema = Schema.Record(
  Schema.String,
  Schema.Array(Schema.String),
)

export type KubernetesK8sServiceDeleteRequests = Schema.Schema.Type<
  typeof KubernetesK8sServiceDeleteRequestsSchema
>

export const KubernetesK8sServiceIngressSchema = Schema.Struct({
  Hostname: Schema.optionalKey(Schema.String),
  IP: Schema.optionalKey(Schema.String),
})

export type KubernetesK8sServiceIngress = Schema.Schema.Type<
  typeof KubernetesK8sServiceIngressSchema
>

export const KubernetesK8sServicePortSchema = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  NodePort: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Protocol: Schema.optionalKey(Schema.String),
  TargetPort: Schema.optionalKey(Schema.String),
})

export type KubernetesK8sServicePort = Schema.Schema.Type<typeof KubernetesK8sServicePortSchema>

export const KubernetesK8sServiceInfoSchema = Schema.Struct({
  AllocateLoadBalancerNodePorts: Schema.optionalKey(Schema.Boolean),
  Annotations: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  Applications: Schema.optionalKey(
    Schema.Array(KubernetesK8sApplicationSchema).annotate({ description: 'serviceList screen' }),
  ),
  ClusterIPs: Schema.optionalKey(Schema.Array(Schema.String)),
  CreationDate: Schema.optionalKey(Schema.String),
  ExternalIPs: Schema.optionalKey(Schema.Array(Schema.String)),
  ExternalName: Schema.optionalKey(Schema.String),
  IngressStatus: Schema.optionalKey(Schema.Array(KubernetesK8sServiceIngressSchema)),
  Labels: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  Name: Schema.optionalKey(Schema.String),
  Namespace: Schema.optionalKey(Schema.String),
  Ports: Schema.optionalKey(Schema.Array(KubernetesK8sServicePortSchema)),
  Selector: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  Type: Schema.optionalKey(Schema.String),
  UID: Schema.optionalKey(Schema.String),
})

export type KubernetesK8sServiceInfo = Schema.Schema.Type<typeof KubernetesK8sServiceInfoSchema>

export const KubernetesK8sStorageClassSchema = Schema.Struct({
  allowVolumeExpansion: Schema.optionalKey(Schema.Boolean),
  annotations: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  creationDate: Schema.optionalKey(Schema.String),
  isDefault: Schema.optionalKey(Schema.Boolean),
  labels: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  mountOptions: Schema.optionalKey(Schema.Array(Schema.String)),
  name: Schema.optionalKey(Schema.String),
  parameters: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  provisioner: Schema.optionalKey(Schema.String),
  reclaimPolicy: Schema.optionalKey(V1PersistentVolumeReclaimPolicySchema),
})

export type KubernetesK8sStorageClass = Schema.Schema.Type<typeof KubernetesK8sStorageClassSchema>

export const KubernetesK8sVolumeDeleteRequestSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  namespace: Schema.optionalKey(Schema.String),
})

export type KubernetesK8sVolumeDeleteRequest = Schema.Schema.Type<
  typeof KubernetesK8sVolumeDeleteRequestSchema
>

export const KubernetesK8sVolumeInfoSchema = Schema.Struct({
  persistentVolume: Schema.optionalKey(KubernetesK8sPersistentVolumeSchema),
  persistentVolumeClaim: Schema.optionalKey(KubernetesK8sPersistentVolumeClaimSchema),
  storageClass: Schema.optionalKey(KubernetesK8sStorageClassSchema),
})

export type KubernetesK8sVolumeInfo = Schema.Schema.Type<typeof KubernetesK8sVolumeInfoSchema>

export const V1FieldsV1Schema = Schema.Struct({})

export type V1FieldsV1 = Schema.Schema.Type<typeof V1FieldsV1Schema>

export const V1ManagedFieldsOperationTypeSchema = Schema.Literals(['Apply', 'Update'])

export type V1ManagedFieldsOperationType = Schema.Schema.Type<
  typeof V1ManagedFieldsOperationTypeSchema
>

export const V1ManagedFieldsEntrySchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the version of this resource that this field set\napplies to. The format is "group/version" just like the top-level\nAPIVersion field. It is necessary to track the version of a field\nset because it cannot be automatically converted.',
    }),
  ),
  fieldsType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'FieldsType is the discriminator for the different fields format and version.\nThere is currently only one possible value: "FieldsV1"',
    }),
  ),
  fieldsV1: Schema.optionalKey(
    V1FieldsV1Schema.annotate({
      description:
        'FieldsV1 holds the first JSON version format as described in the "FieldsV1" type.\n+optional',
    }),
  ),
  manager: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Manager is an identifier of the workflow managing these fields.',
    }),
  ),
  operation: Schema.optionalKey(
    V1ManagedFieldsOperationTypeSchema.annotate({
      description:
        "Operation is the type of operation which lead to this ManagedFieldsEntry being created.\nThe only valid values for this field are 'Apply' and 'Update'.",
    }),
  ),
  subresource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Subresource is the name of the subresource used to update that object, or\nempty string if the object was updated through the main resource. The\nvalue of this field is used to distinguish between managers, even if they\nshare the same name. For example, a status update will be distinct from a\nregular update using the same manager name.\nNote that the APIVersion field is not related to the Subresource field and\nit always corresponds to the version of the main resource.',
    }),
  ),
  time: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time is the timestamp of when the ManagedFields entry was added. The\ntimestamp will also be updated if a field is added, the manager\nchanges any of the owned fields value or removes a field. The\ntimestamp does not update when a field is removed from the entry\nbecause another manager took it over.\n+optional',
    }),
  ),
})

export type V1ManagedFieldsEntry = Schema.Schema.Type<typeof V1ManagedFieldsEntrySchema>

export const V1OwnerReferenceSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'API version of the referent.' }),
  ),
  blockOwnerDeletion: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, AND if the owner has the "foregroundDeletion" finalizer, then\nthe owner cannot be deleted from the key-value store until this\nreference is removed.\nSee https://kubernetes.io/docs/concepts/architecture/garbage-collection/#foreground-deletion\nfor how the garbage collector interacts with this field and enforces the foreground deletion.\nDefaults to false.\nTo set this field, a user needs "delete" permission of the owner,\notherwise 422 (Unprocessable Entity) will be returned.\n+optional',
    }),
  ),
  controller: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, this reference points to the managing controller.\n+optional',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind of the referent.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the referent.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#names',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'UID of the referent.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids',
    }),
  ),
})

export type V1OwnerReference = Schema.Schema.Type<typeof V1OwnerReferenceSchema>

export const V1ObjectMetaSchema = Schema.Struct({
  annotations: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Annotations is an unstructured key value map stored with a resource that may be\nset by external tools to store and retrieve arbitrary metadata. They are not\nqueryable and should be preserved when modifying objects.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/annotations\n+optional',
    }),
  ),
  creationTimestamp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'CreationTimestamp is a timestamp representing the server time when this object was\ncreated. It is not guaranteed to be set in happens-before order across separate operations.\nClients may not set this value. It is represented in RFC3339 form and is in UTC.\n\nPopulated by the system.\nRead-only.\nNull for lists.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional',
    }),
  ),
  deletionGracePeriodSeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Number of seconds allowed for this object to gracefully terminate before\nit will be removed from the system. Only set when deletionTimestamp is also set.\nMay only be shortened.\nRead-only.\n+optional',
    }),
  ),
  deletionTimestamp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'DeletionTimestamp is RFC 3339 date and time at which this resource will be deleted. This\nfield is set by the server when a graceful deletion is requested by the user, and is not\ndirectly settable by a client. The resource is expected to be deleted (no longer visible\nfrom resource lists, and not reachable by name) after the time in this field, once the\nfinalizers list is empty. As long as the finalizers list contains items, deletion is blocked.\nOnce the deletionTimestamp is set, this value may not be unset or be set further into the\nfuture, although it may be shortened or the resource may be deleted prior to this time.\nFor example, a user may request that a pod is deleted in 30 seconds. The Kubelet will react\nby sending a graceful termination signal to the containers in the pod. After that 30 seconds,\nthe Kubelet will send a hard termination signal (SIGKILL) to the container and after cleanup,\nremove the pod from the API. In the presence of network partitions, this object may still\nexist after this timestamp, until an administrator or automated process can determine the\nresource is fully terminated.\nIf not set, graceful deletion of the object has not been requested.\n\nPopulated by the system when a graceful deletion is requested.\nRead-only.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional',
    }),
  ),
  finalizers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Must be empty before the object is deleted from the registry. Each entry\nis an identifier for the responsible component that will remove the entry\nfrom the list. If the deletionTimestamp of the object is non-nil, entries\nin this list can only be removed.\nFinalizers may be processed and removed in any order.  Order is NOT enforced\nbecause it introduces significant risk of stuck finalizers.\nfinalizers is a shared field, any actor with permission can reorder it.\nIf the finalizer list is processed in order, then this can lead to a situation\nin which the component responsible for the first finalizer in the list is\nwaiting for a signal (field value, external system, or other) produced by a\ncomponent responsible for a finalizer later in the list, resulting in a deadlock.\nWithout enforced ordering finalizers are free to order amongst themselves and\nare not vulnerable to ordering changes in the list.\n+optional\n+patchStrategy=merge\n+listType=set',
    }),
  ),
  generateName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'GenerateName is an optional prefix, used by the server, to generate a unique\nname ONLY IF the Name field has not been provided.\nIf this field is used, the name returned to the client will be different\nthan the name passed. This value will also be combined with a unique suffix.\nThe provided value has the same validation rules as the Name field,\nand may be truncated by the length of the suffix required to make the value\nunique on the server.\n\nIf this field is specified and the generated name exists, the server will return a 409.\n\nApplied only if Name is not specified.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#idempotency\n+optional',
    }),
  ),
  generation: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'A sequence number representing a specific generation of the desired state.\nPopulated by the system. Read-only.\n+optional',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Map of string keys and values that can be used to organize and categorize\n(scope and select) objects. May match selectors of replication controllers\nand services.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels\n+optional',
    }),
  ),
  managedFields: Schema.optionalKey(
    Schema.Array(V1ManagedFieldsEntrySchema).annotate({
      description:
        "ManagedFields maps workflow-id and version to the set of fields\nthat are managed by that workflow. This is mostly for internal\nhousekeeping, and users typically shouldn't need to set or\nunderstand this field. A workflow can be the user's name, a\ncontroller's name, or the name of a specific apply path like\n\"ci-cd\". The set of fields is always in the version that the\nworkflow used when modifying the object.\n\n+optional\n+listType=atomic",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name must be unique within a namespace. Is required when creating resources, although\nsome resources may allow a client to request the generation of an appropriate name\nautomatically. Name is primarily intended for creation idempotence and configuration\ndefinition.\nCannot be updated.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#names\n+optional',
    }),
  ),
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Namespace defines the space within which each name must be unique. An empty namespace is\nequivalent to the "default" namespace, but "default" is the canonical representation.\nNot all objects are required to be scoped to a namespace - the value of this field for\nthose objects will be empty.\n\nMust be a DNS_LABEL.\nCannot be updated.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces\n+optional',
    }),
  ),
  ownerReferences: Schema.optionalKey(
    Schema.Array(V1OwnerReferenceSchema).annotate({
      description:
        'List of objects depended by this object. If ALL objects in the list have\nbeen deleted, this object will be garbage collected. If this object is managed by a controller,\nthen an entry in this list will point to this controller, with the controller field set to true.\nThere cannot be more than one managing controller.\n+optional\n+patchMergeKey=uid\n+patchStrategy=merge\n+listType=map\n+listMapKey=uid',
    }),
  ),
  resourceVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An opaque value that represents the internal version of this object that can\nbe used by clients to determine when objects have changed. May be used for optimistic\nconcurrency, change detection, and the watch operation on a resource or set of resources.\nClients must treat these values as opaque and passed unmodified back to the server.\nThey may only be valid for a particular resource or set of resources.\n\nPopulated by the system.\nRead-only.\nValue must be treated as opaque by clients and .\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency\n+optional',
    }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated: selfLink is a legacy read-only field that is no longer populated by the system.\n+optional',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'UID is the unique in time and space value for this object. It is typically generated by\nthe server on successful creation of a resource and is not allowed to change on PUT\noperations.\n\nPopulated by the system.\nRead-only.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids\n+optional',
    }),
  ),
})

export type V1ObjectMeta = Schema.Schema.Type<typeof V1ObjectMetaSchema>

export const V1FinalizerNameSchema = Schema.Literal('kubernetes')

export type V1FinalizerName = Schema.Schema.Type<typeof V1FinalizerNameSchema>

export const V1NamespaceSpecSchema = Schema.Struct({
  finalizers: Schema.optionalKey(
    Schema.Array(V1FinalizerNameSchema).annotate({
      description:
        'Finalizers is an opaque list of values that must be empty to permanently remove object from storage.\nMore info: https://kubernetes.io/docs/tasks/administer-cluster/namespaces/\n+optional\n+listType=atomic',
    }),
  ),
})

export type V1NamespaceSpec = Schema.Schema.Type<typeof V1NamespaceSpecSchema>

export const V1NamespaceConditionTypeSchema = Schema.Literals([
  'NamespaceDeletionDiscoveryFailure',
  'NamespaceDeletionContentFailure',
  'NamespaceDeletionGroupVersionParsingFailure',
  'NamespaceContentRemaining',
  'NamespaceFinalizersRemaining',
])

export type V1NamespaceConditionType = Schema.Schema.Type<typeof V1NamespaceConditionTypeSchema>

export const V1NamespaceConditionSchema = Schema.Struct({
  lastTransitionTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Last time the condition transitioned from one status to another.\n+optional',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human-readable message indicating details about last transition.\n+optional',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Unique, one-word, CamelCase reason for the condition's last transition.\n+optional",
    }),
  ),
  status: Schema.optionalKey(
    K8sIoApiCoreV1ConditionStatusSchema.annotate({
      description: 'Status of the condition, one of True, False, Unknown.',
    }),
  ),
  type: Schema.optionalKey(
    V1NamespaceConditionTypeSchema.annotate({
      description: 'Type of namespace controller condition.',
    }),
  ),
})

export type V1NamespaceCondition = Schema.Schema.Type<typeof V1NamespaceConditionSchema>

export const V1NamespacePhaseSchema = Schema.Literals(['Active', 'Terminating'])

export type V1NamespacePhase = Schema.Schema.Type<typeof V1NamespacePhaseSchema>

export const V1NamespaceStatusSchema = Schema.Struct({
  conditions: Schema.optionalKey(
    Schema.Array(V1NamespaceConditionSchema).annotate({
      description:
        "Represents the latest available observations of a namespace's current state.\n+optional\n+patchMergeKey=type\n+patchStrategy=merge\n+listType=map\n+listMapKey=type",
    }),
  ),
  phase: Schema.optionalKey(
    V1NamespacePhaseSchema.annotate({
      description:
        'Phase is the current lifecycle phase of the namespace.\nMore info: https://kubernetes.io/docs/tasks/administer-cluster/namespaces/\n+optional',
    }),
  ),
})

export type V1NamespaceStatus = Schema.Schema.Type<typeof V1NamespaceStatusSchema>

export const KubernetesKubernetesCreateNamespaceResponseSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    }),
  ),
  metadata: Schema.optionalKey(
    V1ObjectMetaSchema.annotate({
      description:
        "Standard object's metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional",
    }),
  ),
  spec: Schema.optionalKey(
    V1NamespaceSpecSchema.annotate({
      description:
        'Spec defines the behavior of the Namespace.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
    }),
  ),
  status: Schema.optionalKey(
    V1NamespaceStatusSchema.annotate({
      description:
        'Status describes the current status of a Namespace.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
    }),
  ),
})

export type KubernetesKubernetesCreateNamespaceResponse = Schema.Schema.Type<
  typeof KubernetesKubernetesCreateNamespaceResponseSchema
>

export const V1LabelSelectorOperatorSchema = Schema.Literals([
  'In',
  'NotIn',
  'Exists',
  'DoesNotExist',
])

export type V1LabelSelectorOperator = Schema.Schema.Type<typeof V1LabelSelectorOperatorSchema>

export const V1LabelSelectorRequirementSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({ description: 'key is the label key that the selector applies to.' }),
  ),
  operator: Schema.optionalKey(
    V1LabelSelectorOperatorSchema.annotate({
      description:
        "operator represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists and DoesNotExist.",
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'values is an array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. This array is replaced during a strategic\nmerge patch.\n+optional\n+listType=atomic',
    }),
  ),
})

export type V1LabelSelectorRequirement = Schema.Schema.Type<typeof V1LabelSelectorRequirementSchema>

export const V1LabelSelectorSchema = Schema.Struct({
  matchExpressions: Schema.optionalKey(
    Schema.Array(V1LabelSelectorRequirementSchema).annotate({
      description:
        'matchExpressions is a list of label selector requirements. The requirements are ANDed.\n+optional\n+listType=atomic',
    }),
  ),
  matchLabels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels\nmap is equivalent to an element of matchExpressions, whose key field is "key", the\noperator is "In", and the values array contains only "value". The requirements are ANDed.\n+optional',
    }),
  ),
})

export type V1LabelSelector = Schema.Schema.Type<typeof V1LabelSelectorSchema>

export const V1RollingUpdateDeploymentSchema = Schema.Struct({
  maxSurge: Schema.optionalKey(
    IntstrIntOrStringSchema.annotate({
      description:
        'The maximum number of pods that can be scheduled above the desired number of\npods.\nValue can be an absolute number (ex: 5) or a percentage of desired pods (ex: 10%).\nThis can not be 0 if MaxUnavailable is 0.\nAbsolute number is calculated from percentage by rounding up.\nDefaults to 25%.\nExample: when this is set to 30%, the new ReplicaSet can be scaled up immediately when\nthe rolling update starts, such that the total number of old and new pods do not exceed\n130% of desired pods. Once old pods have been killed,\nnew ReplicaSet can be scaled up further, ensuring that total number of pods running\nat any time during the update is at most 130% of desired pods.\n+optional',
    }),
  ),
  maxUnavailable: Schema.optionalKey(
    IntstrIntOrStringSchema.annotate({
      description:
        'The maximum number of pods that can be unavailable during the update.\nValue can be an absolute number (ex: 5) or a percentage of desired pods (ex: 10%).\nAbsolute number is calculated from percentage by rounding down.\nThis can not be 0 if MaxSurge is 0.\nDefaults to 25%.\nExample: when this is set to 30%, the old ReplicaSet can be scaled down to 70% of desired pods\nimmediately when the rolling update starts. Once new pods are ready, old ReplicaSet\ncan be scaled down further, followed by scaling up the new ReplicaSet, ensuring\nthat the total number of pods available at all times during the update is at\nleast 70% of desired pods.\n+optional',
    }),
  ),
})

export type V1RollingUpdateDeployment = Schema.Schema.Type<typeof V1RollingUpdateDeploymentSchema>

export const V1DeploymentStrategyTypeSchema = Schema.Literals(['Recreate', 'RollingUpdate'])

export type V1DeploymentStrategyType = Schema.Schema.Type<typeof V1DeploymentStrategyTypeSchema>

export const V1DeploymentStrategySchema = Schema.Struct({
  rollingUpdate: Schema.optionalKey(
    V1RollingUpdateDeploymentSchema.annotate({
      description:
        'Rolling update config params. Present only if DeploymentStrategyType =\nRollingUpdate.\n---\nTODO: Update this to follow our convention for oneOf, whatever we decide it\nto be.\n+optional',
    }),
  ),
  type: Schema.optionalKey(
    V1DeploymentStrategyTypeSchema.annotate({
      description:
        'Type of deployment. Can be "Recreate" or "RollingUpdate". Default is RollingUpdate.\n+optional',
    }),
  ),
})

export type V1DeploymentStrategy = Schema.Schema.Type<typeof V1DeploymentStrategySchema>

export const V1NodeSelectorOperatorSchema = Schema.Literals([
  'In',
  'NotIn',
  'Exists',
  'DoesNotExist',
  'Gt',
  'Lt',
])

export type V1NodeSelectorOperator = Schema.Schema.Type<typeof V1NodeSelectorOperatorSchema>

export const V1NodeSelectorRequirementSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({ description: 'The label key that the selector applies to.' }),
  ),
  operator: Schema.optionalKey(
    V1NodeSelectorOperatorSchema.annotate({
      description:
        "Represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists, DoesNotExist. Gt, and Lt.",
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'An array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. If the operator is Gt or Lt, the values\narray must have a single element, which will be interpreted as an integer.\nThis array is replaced during a strategic merge patch.\n+optional\n+listType=atomic',
    }),
  ),
})

export type V1NodeSelectorRequirement = Schema.Schema.Type<typeof V1NodeSelectorRequirementSchema>

export const V1NodeSelectorTermSchema = Schema.Struct({
  matchExpressions: Schema.optionalKey(
    Schema.Array(V1NodeSelectorRequirementSchema).annotate({
      description:
        "A list of node selector requirements by node's labels.\n+optional\n+listType=atomic",
    }),
  ),
  matchFields: Schema.optionalKey(
    Schema.Array(V1NodeSelectorRequirementSchema).annotate({
      description:
        "A list of node selector requirements by node's fields.\n+optional\n+listType=atomic",
    }),
  ),
})

export type V1NodeSelectorTerm = Schema.Schema.Type<typeof V1NodeSelectorTermSchema>

export const V1PreferredSchedulingTermSchema = Schema.Struct({
  preference: Schema.optionalKey(
    V1NodeSelectorTermSchema.annotate({
      description: 'A node selector term, associated with the corresponding weight.',
    }),
  ),
  weight: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Weight associated with matching the corresponding nodeSelectorTerm, in the range 1-100.',
    }),
  ),
})

export type V1PreferredSchedulingTerm = Schema.Schema.Type<typeof V1PreferredSchedulingTermSchema>

export const V1NodeSelectorSchema = Schema.Struct({
  nodeSelectorTerms: Schema.optionalKey(
    Schema.Array(V1NodeSelectorTermSchema).annotate({
      description: 'Required. A list of node selector terms. The terms are ORed.\n+listType=atomic',
    }),
  ),
})

export type V1NodeSelector = Schema.Schema.Type<typeof V1NodeSelectorSchema>

export const V1NodeAffinitySchema = Schema.Struct({
  preferredDuringSchedulingIgnoredDuringExecution: Schema.optionalKey(
    Schema.Array(V1PreferredSchedulingTermSchema).annotate({
      description:
        'The scheduler will prefer to schedule pods to nodes that satisfy\nthe affinity expressions specified by this field, but it may choose\na node that violates one or more of the expressions. The node that is\nmost preferred is the one with the greatest sum of weights, i.e.\nfor each node that meets all of the scheduling requirements (resource\nrequest, requiredDuringScheduling affinity expressions, etc.),\ncompute a sum by iterating through the elements of this field and adding\n"weight" to the sum if the node matches the corresponding matchExpressions; the\nnode(s) with the highest sum are the most preferred.\n+optional\n+listType=atomic',
    }),
  ),
  requiredDuringSchedulingIgnoredDuringExecution: Schema.optionalKey(
    V1NodeSelectorSchema.annotate({
      description:
        'If the affinity requirements specified by this field are not met at\nscheduling time, the pod will not be scheduled onto the node.\nIf the affinity requirements specified by this field cease to be met\nat some point during pod execution (e.g. due to an update), the system\nmay or may not try to eventually evict the pod from its node.\n+optional',
    }),
  ),
})

export type V1NodeAffinity = Schema.Schema.Type<typeof V1NodeAffinitySchema>

export const V1PodAffinityTermSchema = Schema.Struct({
  labelSelector: Schema.optionalKey(
    V1LabelSelectorSchema.annotate({
      description:
        "A label query over a set of resources, in this case pods.\nIf it's null, this PodAffinityTerm matches with no Pods.\n+optional",
    }),
  ),
  matchLabelKeys: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "MatchLabelKeys is a set of pod label keys to select which pods will\nbe taken into consideration. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are merged with `labelSelector` as `key in (value)`\nto select the group of existing pods which pods will be taken into consideration\nfor the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming\npod labels will be ignored. The default value is empty.\nThe same key is forbidden to exist in both matchLabelKeys and labelSelector.\nAlso, matchLabelKeys cannot be set when labelSelector isn't set.\n\n+listType=atomic\n+optional",
    }),
  ),
  mismatchLabelKeys: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "MismatchLabelKeys is a set of pod label keys to select which pods will\nbe taken into consideration. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are merged with `labelSelector` as `key notin (value)`\nto select the group of existing pods which pods will be taken into consideration\nfor the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming\npod labels will be ignored. The default value is empty.\nThe same key is forbidden to exist in both mismatchLabelKeys and labelSelector.\nAlso, mismatchLabelKeys cannot be set when labelSelector isn't set.\n\n+listType=atomic\n+optional",
    }),
  ),
  namespaceSelector: Schema.optionalKey(
    V1LabelSelectorSchema.annotate({
      description:
        'A label query over the set of namespaces that the term applies to.\nThe term is applied to the union of the namespaces selected by this field\nand the ones listed in the namespaces field.\nnull selector and null or empty namespaces list means "this pod\'s namespace".\nAn empty selector ({}) matches all namespaces.\n+optional',
    }),
  ),
  namespaces: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'namespaces specifies a static list of namespace names that the term applies to.\nThe term is applied to the union of the namespaces listed in this field\nand the ones selected by namespaceSelector.\nnull or empty namespaces list and null namespaceSelector means "this pod\'s namespace".\n+optional\n+listType=atomic',
    }),
  ),
  topologyKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This pod should be co-located (affinity) or not co-located (anti-affinity) with the pods matching\nthe labelSelector in the specified namespaces, where co-located is defined as running on a node\nwhose value of the label with key topologyKey matches that of any node on which any of the\nselected pods is running.\nEmpty topologyKey is not allowed.',
    }),
  ),
})

export type V1PodAffinityTerm = Schema.Schema.Type<typeof V1PodAffinityTermSchema>

export const V1WeightedPodAffinityTermSchema = Schema.Struct({
  podAffinityTerm: Schema.optionalKey(
    V1PodAffinityTermSchema.annotate({
      description: 'Required. A pod affinity term, associated with the corresponding weight.',
    }),
  ),
  weight: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'weight associated with matching the corresponding podAffinityTerm,\nin the range 1-100.',
    }),
  ),
})

export type V1WeightedPodAffinityTerm = Schema.Schema.Type<typeof V1WeightedPodAffinityTermSchema>

export const V1PodAffinitySchema = Schema.Struct({
  preferredDuringSchedulingIgnoredDuringExecution: Schema.optionalKey(
    Schema.Array(V1WeightedPodAffinityTermSchema).annotate({
      description:
        'The scheduler will prefer to schedule pods to nodes that satisfy\nthe affinity expressions specified by this field, but it may choose\na node that violates one or more of the expressions. The node that is\nmost preferred is the one with the greatest sum of weights, i.e.\nfor each node that meets all of the scheduling requirements (resource\nrequest, requiredDuringScheduling affinity expressions, etc.),\ncompute a sum by iterating through the elements of this field and adding\n"weight" to the sum if the node has pods which matches the corresponding podAffinityTerm; the\nnode(s) with the highest sum are the most preferred.\n+optional\n+listType=atomic',
    }),
  ),
  requiredDuringSchedulingIgnoredDuringExecution: Schema.optionalKey(
    Schema.Array(V1PodAffinityTermSchema).annotate({
      description:
        'If the affinity requirements specified by this field are not met at\nscheduling time, the pod will not be scheduled onto the node.\nIf the affinity requirements specified by this field cease to be met\nat some point during pod execution (e.g. due to a pod label update), the\nsystem may or may not try to eventually evict the pod from its node.\nWhen there are multiple elements, the lists of nodes corresponding to each\npodAffinityTerm are intersected, i.e. all terms must be satisfied.\n+optional\n+listType=atomic',
    }),
  ),
})

export type V1PodAffinity = Schema.Schema.Type<typeof V1PodAffinitySchema>

export const V1PodAntiAffinitySchema = Schema.Struct({
  preferredDuringSchedulingIgnoredDuringExecution: Schema.optionalKey(
    Schema.Array(V1WeightedPodAffinityTermSchema).annotate({
      description:
        'The scheduler will prefer to schedule pods to nodes that satisfy\nthe anti-affinity expressions specified by this field, but it may choose\na node that violates one or more of the expressions. The node that is\nmost preferred is the one with the greatest sum of weights, i.e.\nfor each node that meets all of the scheduling requirements (resource\nrequest, requiredDuringScheduling anti-affinity expressions, etc.),\ncompute a sum by iterating through the elements of this field and subtracting\n"weight" from the sum if the node has pods which matches the corresponding podAffinityTerm; the\nnode(s) with the highest sum are the most preferred.\n+optional\n+listType=atomic',
    }),
  ),
  requiredDuringSchedulingIgnoredDuringExecution: Schema.optionalKey(
    Schema.Array(V1PodAffinityTermSchema).annotate({
      description:
        'If the anti-affinity requirements specified by this field are not met at\nscheduling time, the pod will not be scheduled onto the node.\nIf the anti-affinity requirements specified by this field cease to be met\nat some point during pod execution (e.g. due to a pod label update), the\nsystem may or may not try to eventually evict the pod from its node.\nWhen there are multiple elements, the lists of nodes corresponding to each\npodAffinityTerm are intersected, i.e. all terms must be satisfied.\n+optional\n+listType=atomic',
    }),
  ),
})

export type V1PodAntiAffinity = Schema.Schema.Type<typeof V1PodAntiAffinitySchema>

export const V1AffinitySchema = Schema.Struct({
  nodeAffinity: Schema.optionalKey(
    V1NodeAffinitySchema.annotate({
      description: 'Describes node affinity scheduling rules for the pod.\n+optional',
    }),
  ),
  podAffinity: Schema.optionalKey(
    V1PodAffinitySchema.annotate({
      description:
        'Describes pod affinity scheduling rules (e.g. co-locate this pod in the same node, zone, etc. as some other pod(s)).\n+optional',
    }),
  ),
  podAntiAffinity: Schema.optionalKey(
    V1PodAntiAffinitySchema.annotate({
      description:
        'Describes pod anti-affinity scheduling rules (e.g. avoid putting this pod in the same node, zone, etc. as some other pod(s)).\n+optional',
    }),
  ),
})

export type V1Affinity = Schema.Schema.Type<typeof V1AffinitySchema>

export const V1PodDNSConfigOptionSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: "Name is this DNS resolver option's name.\nRequired." }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: "Value is this DNS resolver option's value.\n+optional",
    }),
  ),
})

export type V1PodDNSConfigOption = Schema.Schema.Type<typeof V1PodDNSConfigOptionSchema>

export const V1PodDNSConfigSchema = Schema.Struct({
  nameservers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of DNS name server IP addresses.\nThis will be appended to the base nameservers generated from DNSPolicy.\nDuplicated nameservers will be removed.\n+optional\n+listType=atomic',
    }),
  ),
  options: Schema.optionalKey(
    Schema.Array(V1PodDNSConfigOptionSchema).annotate({
      description:
        'A list of DNS resolver options.\nThis will be merged with the base options generated from DNSPolicy.\nDuplicated entries will be removed. Resolution options given in Options\nwill override those that appear in the base DNSPolicy.\n+optional\n+listType=atomic',
    }),
  ),
  searches: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of DNS search domains for host-name lookup.\nThis will be appended to the base search paths generated from DNSPolicy.\nDuplicated search paths will be removed.\n+optional\n+listType=atomic',
    }),
  ),
})

export type V1PodDNSConfig = Schema.Schema.Type<typeof V1PodDNSConfigSchema>

export const V1DNSPolicySchema = Schema.Literals([
  'ClusterFirstWithHostNet',
  'ClusterFirst',
  'Default',
  'None',
])

export type V1DNSPolicy = Schema.Schema.Type<typeof V1DNSPolicySchema>

export const V1EphemeralContainerSchema = Schema.Struct({
  args: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Arguments to the entrypoint.\nThe image\'s CMD is used if this is not provided.\nVariable references $(VAR_NAME) are expanded using the container\'s environment. If a variable\ncannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced\nto a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will\nproduce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless\nof whether the variable exists or not. Cannot be updated.\nMore info: https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#running-a-command-in-a-shell\n+optional\n+listType=atomic',
    }),
  ),
  command: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Entrypoint array. Not executed within a shell.\nThe image\'s ENTRYPOINT is used if this is not provided.\nVariable references $(VAR_NAME) are expanded using the container\'s environment. If a variable\ncannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced\nto a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will\nproduce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless\nof whether the variable exists or not. Cannot be updated.\nMore info: https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#running-a-command-in-a-shell\n+optional\n+listType=atomic',
    }),
  ),
  env: Schema.optionalKey(
    Schema.Array(V1EnvVarSchema).annotate({
      description:
        'List of environment variables to set in the container.\nCannot be updated.\n+optional\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name',
    }),
  ),
  envFrom: Schema.optionalKey(
    Schema.Array(V1EnvFromSourceSchema).annotate({
      description:
        "List of sources to populate environment variables in the container.\nThe keys defined within a source may consist of any printable ASCII characters except '='.\nWhen a key exists in multiple\nsources, the value associated with the last source will take precedence.\nValues defined by an Env with a duplicate key will take precedence.\nCannot be updated.\n+optional\n+listType=atomic",
    }),
  ),
  image: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Container image name.\nMore info: https://kubernetes.io/docs/concepts/containers/images',
    }),
  ),
  imagePullPolicy: Schema.optionalKey(
    V1PullPolicySchema.annotate({
      description:
        'Image pull policy.\nOne of Always, Never, IfNotPresent.\nDefaults to Always if :latest tag is specified, or IfNotPresent otherwise.\nCannot be updated.\nMore info: https://kubernetes.io/docs/concepts/containers/images#updating-images\n+optional',
    }),
  ),
  lifecycle: Schema.optionalKey(
    V1LifecycleSchema.annotate({
      description: 'Lifecycle is not allowed for ephemeral containers.\n+optional',
    }),
  ),
  livenessProbe: Schema.optionalKey(
    V1ProbeSchema.annotate({
      description: 'Probes are not allowed for ephemeral containers.\n+optional',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the ephemeral container specified as a DNS_LABEL.\nThis name must be unique among all containers, init containers and ephemeral containers.',
    }),
  ),
  ports: Schema.optionalKey(
    Schema.Array(V1ContainerPortSchema).annotate({
      description:
        'Ports are not allowed for ephemeral containers.\n+optional\n+patchMergeKey=containerPort\n+patchStrategy=merge\n+listType=map\n+listMapKey=containerPort\n+listMapKey=protocol',
    }),
  ),
  readinessProbe: Schema.optionalKey(
    V1ProbeSchema.annotate({
      description: 'Probes are not allowed for ephemeral containers.\n+optional',
    }),
  ),
  resizePolicy: Schema.optionalKey(
    Schema.Array(V1ContainerResizePolicySchema).annotate({
      description:
        'Resources resize policy for the container.\n+featureGate=InPlacePodVerticalScaling\n+optional\n+listType=atomic',
    }),
  ),
  resources: Schema.optionalKey(
    V1ResourceRequirementsSchema.annotate({
      description:
        'Resources are not allowed for ephemeral containers. Ephemeral containers use spare resources\nalready allocated to the pod.\n+optional',
    }),
  ),
  restartPolicy: Schema.optionalKey(
    V1ContainerRestartPolicySchema.annotate({
      description:
        'Restart policy for the container to manage the restart behavior of each\ncontainer within a pod.\nYou cannot set this field on ephemeral containers.\n+optional',
    }),
  ),
  restartPolicyRules: Schema.optionalKey(
    Schema.Array(V1ContainerRestartRuleSchema).annotate({
      description:
        'Represents a list of rules to be checked to determine if the\ncontainer should be restarted on exit. You cannot set this field on\nephemeral containers.\n+featureGate=ContainerRestartRules\n+optional\n+listType=atomic',
    }),
  ),
  securityContext: Schema.optionalKey(
    V1SecurityContextSchema.annotate({
      description:
        'Optional: SecurityContext defines the security options the ephemeral container should be run with.\nIf set, the fields of SecurityContext override the equivalent fields of PodSecurityContext.\n+optional',
    }),
  ),
  startupProbe: Schema.optionalKey(
    V1ProbeSchema.annotate({
      description: 'Probes are not allowed for ephemeral containers.\n+optional',
    }),
  ),
  stdin: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this container should allocate a buffer for stdin in the container runtime. If this\nis not set, reads from stdin in the container will always result in EOF.\nDefault is false.\n+optional',
    }),
  ),
  stdinOnce: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the container runtime should close the stdin channel after it has been opened by\na single attach. When stdin is true the stdin stream will remain open across multiple attach\nsessions. If stdinOnce is set to true, stdin is opened on container start, is empty until the\nfirst client attaches to stdin, and then remains open and accepts data until the client disconnects,\nat which time stdin is closed and remains closed until the container is restarted. If this\nflag is false, a container processes that reads from stdin will never receive an EOF.\nDefault is false\n+optional',
    }),
  ),
  targetContainerName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If set, the name of the container from PodSpec that this ephemeral container targets.\nThe ephemeral container will be run in the namespaces (IPC, PID, etc) of this container.\nIf not set then the ephemeral container uses the namespaces configured in the Pod spec.\n\nThe container runtime must implement support for this feature. If the runtime does not\nsupport namespace targeting then the result of setting this field is undefined.\n+optional',
    }),
  ),
  terminationMessagePath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional: Path at which the file to which the container's termination message\nwill be written is mounted into the container's filesystem.\nMessage written is intended to be brief final status, such as an assertion failure message.\nWill be truncated by the node if greater than 4096 bytes. The total message length across\nall containers will be limited to 12kb.\nDefaults to /dev/termination-log.\nCannot be updated.\n+optional",
    }),
  ),
  terminationMessagePolicy: Schema.optionalKey(
    V1TerminationMessagePolicySchema.annotate({
      description:
        'Indicate how the termination message should be populated. File will use the contents of\nterminationMessagePath to populate the container status message on both success and failure.\nFallbackToLogsOnError will use the last chunk of container log output if the termination\nmessage file is empty and the container exited with an error.\nThe log output is limited to 2048 bytes or 80 lines, whichever is smaller.\nDefaults to File.\nCannot be updated.\n+optional',
    }),
  ),
  tty: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether this container should allocate a TTY for itself, also requires 'stdin' to be true.\nDefault is false.\n+optional",
    }),
  ),
  volumeDevices: Schema.optionalKey(
    Schema.Array(V1VolumeDeviceSchema).annotate({
      description:
        'volumeDevices is the list of block devices to be used by the container.\n+patchMergeKey=devicePath\n+patchStrategy=merge\n+listType=map\n+listMapKey=devicePath\n+optional',
    }),
  ),
  volumeMounts: Schema.optionalKey(
    Schema.Array(V1VolumeMountSchema).annotate({
      description:
        "Pod volumes to mount into the container's filesystem. Subpath mounts are not allowed for ephemeral containers.\nCannot be updated.\n+optional\n+patchMergeKey=mountPath\n+patchStrategy=merge\n+listType=map\n+listMapKey=mountPath",
    }),
  ),
  workingDir: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Container's working directory.\nIf not specified, the container runtime's default will be used, which\nmight be configured in the container image.\nCannot be updated.\n+optional",
    }),
  ),
})

export type V1EphemeralContainer = Schema.Schema.Type<typeof V1EphemeralContainerSchema>

export const V1HostAliasSchema = Schema.Struct({
  hostnames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Hostnames for the above IP address.\n+listType=atomic',
    }),
  ),
  ip: Schema.optionalKey(
    Schema.String.annotate({ description: 'IP address of the host file entry.\n+required' }),
  ),
})

export type V1HostAlias = Schema.Schema.Type<typeof V1HostAliasSchema>

export const V1OSNameSchema = Schema.Literals(['linux', 'windows'])

export type V1OSName = Schema.Schema.Type<typeof V1OSNameSchema>

export const V1PodOSSchema = Schema.Struct({
  name: Schema.optionalKey(
    V1OSNameSchema.annotate({
      description:
        'Name is the name of the operating system. The currently supported values are linux and windows.\nAdditional value may be defined in future and can be one of:\nhttps://github.com/opencontainers/runtime-spec/blob/master/config.md#platform-specific-configuration\nClients should expect to handle additional values and treat unrecognized values in this field as os: null',
    }),
  ),
})

export type V1PodOS = Schema.Schema.Type<typeof V1PodOSSchema>

export const V1PreemptionPolicySchema = Schema.Literals(['PreemptLowerPriority', 'Never'])

export type V1PreemptionPolicy = Schema.Schema.Type<typeof V1PreemptionPolicySchema>

export const V1PodConditionTypeSchema = Schema.Literals([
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

export type V1PodConditionType = Schema.Schema.Type<typeof V1PodConditionTypeSchema>

export const V1PodReadinessGateSchema = Schema.Struct({
  conditionType: Schema.optionalKey(
    V1PodConditionTypeSchema.annotate({
      description:
        "ConditionType refers to a condition in the pod's condition list with matching type.",
    }),
  ),
})

export type V1PodReadinessGate = Schema.Schema.Type<typeof V1PodReadinessGateSchema>

export const V1PodResourceClaimSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name uniquely identifies this resource claim inside the pod.\nThis must be a DNS_LABEL.',
    }),
  ),
  resourceClaimName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ResourceClaimName is the name of a ResourceClaim object in the same\nnamespace as this pod.\n\nExactly one of ResourceClaimName and ResourceClaimTemplateName must\nbe set.',
    }),
  ),
  resourceClaimTemplateName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ResourceClaimTemplateName is the name of a ResourceClaimTemplate\nobject in the same namespace as this pod.\n\nThe template will be used to create a new ResourceClaim, which will\nbe bound to this pod. When this pod is deleted, the ResourceClaim\nwill also be deleted. The pod name and resource name, along with a\ngenerated component, will be used to form a unique name for the\nResourceClaim, which will be recorded in pod.status.resourceClaimStatuses.\n\nThis field is immutable and no changes will be made to the\ncorresponding ResourceClaim by the control plane after creating the\nResourceClaim.\n\nExactly one of ResourceClaimName and ResourceClaimTemplateName must\nbe set.',
    }),
  ),
})

export type V1PodResourceClaim = Schema.Schema.Type<typeof V1PodResourceClaimSchema>

export const V1RestartPolicySchema = Schema.Literals(['Always', 'OnFailure', 'Never'])

export type V1RestartPolicy = Schema.Schema.Type<typeof V1RestartPolicySchema>

export const V1PodSchedulingGateSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the scheduling gate.\nEach scheduling gate must have a unique name field.',
    }),
  ),
})

export type V1PodSchedulingGate = Schema.Schema.Type<typeof V1PodSchedulingGateSchema>

export const V1PodFSGroupChangePolicySchema = Schema.Literals(['OnRootMismatch', 'Always'])

export type V1PodFSGroupChangePolicy = Schema.Schema.Type<typeof V1PodFSGroupChangePolicySchema>

export const V1PodSELinuxChangePolicySchema = Schema.Literals(['Recursive', 'MountOption'])

export type V1PodSELinuxChangePolicy = Schema.Schema.Type<typeof V1PodSELinuxChangePolicySchema>

export const V1SupplementalGroupsPolicySchema = Schema.Literals(['Merge', 'Strict'])

export type V1SupplementalGroupsPolicy = Schema.Schema.Type<typeof V1SupplementalGroupsPolicySchema>

export const V1SysctlSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of a property to set' })),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Value of a property to set' })),
})

export type V1Sysctl = Schema.Schema.Type<typeof V1SysctlSchema>

export const V1PodSecurityContextSchema = Schema.Struct({
  appArmorProfile: Schema.optionalKey(
    V1AppArmorProfileSchema.annotate({
      description:
        'appArmorProfile is the AppArmor options to use by the containers in this pod.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
    }),
  ),
  fsGroup: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "A special supplemental group that applies to all containers in a pod.\nSome volume types allow the Kubelet to change the ownership of that volume\nto be owned by the pod:\n\n1. The owning GID will be the FSGroup\n2. The setgid bit is set (new files created in the volume will be owned by FSGroup)\n3. The permission bits are OR'd with rw-rw----\n\nIf unset, the Kubelet will not modify the ownership and permissions of any volume.\nNote that this field cannot be set when spec.os.name is windows.\n+optional",
    }),
  ),
  fsGroupChangePolicy: Schema.optionalKey(
    V1PodFSGroupChangePolicySchema.annotate({
      description:
        'fsGroupChangePolicy defines behavior of changing ownership and permission of the volume\nbefore being exposed inside Pod. This field will only apply to\nvolume types which support fsGroup based ownership(and permissions).\nIt will have no effect on ephemeral volume types such as: secret, configmaps\nand emptydir.\nValid values are "OnRootMismatch" and "Always". If not specified, "Always" is used.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
    }),
  ),
  runAsGroup: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The GID to run the entrypoint of the container process.\nUses runtime default if unset.\nMay also be set in SecurityContext.  If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence\nfor that container.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
    }),
  ),
  runAsNonRoot: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates that the container must run as a non-root user.\nIf true, the Kubelet will validate the image at runtime to ensure that it\ndoes not run as UID 0 (root) and fail to start the container if it does.\nIf unset or false, no such validation will be performed.\nMay also be set in SecurityContext.  If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence.\n+optional',
    }),
  ),
  runAsUser: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The UID to run the entrypoint of the container process.\nDefaults to user specified in image metadata if unspecified.\nMay also be set in SecurityContext.  If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence\nfor that container.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
    }),
  ),
  seLinuxChangePolicy: Schema.optionalKey(
    V1PodSELinuxChangePolicySchema.annotate({
      description:
        'seLinuxChangePolicy defines how the container\'s SELinux label is applied to all volumes used by the Pod.\nIt has no effect on nodes that do not support SELinux or to volumes does not support SELinux.\nValid values are "MountOption" and "Recursive".\n\n"Recursive" means relabeling of all files on all Pod volumes by the container runtime.\nThis may be slow for large volumes, but allows mixing privileged and unprivileged Pods sharing the same volume on the same node.\n\n"MountOption" mounts all eligible Pod volumes with `-o context` mount option.\nThis requires all Pods that share the same volume to use the same SELinux label.\nIt is not possible to share the same volume among privileged and unprivileged Pods.\nEligible volumes are in-tree FibreChannel and iSCSI volumes, and all CSI volumes\nwhose CSI driver announces SELinux support by setting spec.seLinuxMount: true in their\nCSIDriver instance. Other volumes are always re-labelled recursively.\n"MountOption" value is allowed only when SELinuxMount feature gate is enabled.\n\nIf not specified and SELinuxMount feature gate is enabled, "MountOption" is used.\nIf not specified and SELinuxMount feature gate is disabled, "MountOption" is used for ReadWriteOncePod volumes\nand "Recursive" for all other volumes.\n\nThis field affects only Pods that have SELinux label set, either in PodSecurityContext or in SecurityContext of all containers.\n\nAll Pods that use the same volume should use the same seLinuxChangePolicy, otherwise some pods can get stuck in ContainerCreating state.\nNote that this field cannot be set when spec.os.name is windows.\n+featureGate=SELinuxChangePolicy\n+optional',
    }),
  ),
  seLinuxOptions: Schema.optionalKey(
    V1SELinuxOptionsSchema.annotate({
      description:
        'The SELinux context to be applied to all containers.\nIf unspecified, the container runtime will allocate a random SELinux context for each\ncontainer.  May also be set in SecurityContext.  If set in\nboth SecurityContext and PodSecurityContext, the value specified in SecurityContext\ntakes precedence for that container.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
    }),
  ),
  seccompProfile: Schema.optionalKey(
    V1SeccompProfileSchema.annotate({
      description:
        'The seccomp options to use by the containers in this pod.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
    }),
  ),
  supplementalGroups: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description:
        "A list of groups applied to the first process run in each container, in\naddition to the container's primary GID and fsGroup (if specified).  If\nthe SupplementalGroupsPolicy feature is enabled, the\nsupplementalGroupsPolicy field determines whether these are in addition\nto or instead of any group memberships defined in the container image.\nIf unspecified, no additional groups are added, though group memberships\ndefined in the container image may still be used, depending on the\nsupplementalGroupsPolicy field.\nNote that this field cannot be set when spec.os.name is windows.\n+optional\n+listType=atomic",
    }),
  ),
  supplementalGroupsPolicy: Schema.optionalKey(
    V1SupplementalGroupsPolicySchema.annotate({
      description:
        'Defines how supplemental groups of the first container processes are calculated.\nValid values are "Merge" and "Strict". If not specified, "Merge" is used.\n(Alpha) Using the field requires the SupplementalGroupsPolicy feature gate to be enabled\nand the container runtime must implement support for this feature.\nNote that this field cannot be set when spec.os.name is windows.\nTODO: update the default value to "Merge" when spec.os.name is not windows in v1.34\n+featureGate=SupplementalGroupsPolicy\n+optional',
    }),
  ),
  sysctls: Schema.optionalKey(
    Schema.Array(V1SysctlSchema).annotate({
      description:
        'Sysctls hold a list of namespaced sysctls used for the pod. Pods with unsupported\nsysctls (by the container runtime) might fail to launch.\nNote that this field cannot be set when spec.os.name is windows.\n+optional\n+listType=atomic',
    }),
  ),
  windowsOptions: Schema.optionalKey(
    V1WindowsSecurityContextOptionsSchema.annotate({
      description:
        "The Windows specific settings applied to all containers.\nIf unspecified, the options within a container's SecurityContext will be used.\nIf set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence.\nNote that this field cannot be set when spec.os.name is linux.\n+optional",
    }),
  ),
})

export type V1PodSecurityContext = Schema.Schema.Type<typeof V1PodSecurityContextSchema>

export const V1TaintEffectSchema = Schema.Literals(['NoSchedule', 'PreferNoSchedule', 'NoExecute'])

export type V1TaintEffect = Schema.Schema.Type<typeof V1TaintEffectSchema>

export const V1TolerationOperatorSchema = Schema.Literals(['Exists', 'Equal', 'Lt', 'Gt'])

export type V1TolerationOperator = Schema.Schema.Type<typeof V1TolerationOperatorSchema>

export const V1TolerationSchema = Schema.Struct({
  effect: Schema.optionalKey(
    V1TaintEffectSchema.annotate({
      description:
        'Effect indicates the taint effect to match. Empty means match all taint effects.\nWhen specified, allowed values are NoSchedule, PreferNoSchedule and NoExecute.\n+optional',
    }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Key is the taint key that the toleration applies to. Empty means match all taint keys.\nIf the key is empty, operator must be Exists; this combination means to match all values and all keys.\n+optional',
    }),
  ),
  operator: Schema.optionalKey(
    V1TolerationOperatorSchema.annotate({
      description:
        "Operator represents a key's relationship to the value.\nValid operators are Exists, Equal, Lt, and Gt. Defaults to Equal.\nExists is equivalent to wildcard for value, so that a pod can\ntolerate all taints of a particular category.\nLt and Gt perform numeric comparisons (requires feature gate TaintTolerationComparisonOperators).\n+optional",
    }),
  ),
  tolerationSeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'TolerationSeconds represents the period of time the toleration (which must be\nof effect NoExecute, otherwise this field is ignored) tolerates the taint. By default,\nit is not set, which means tolerate the taint forever (do not evict). Zero and\nnegative values will be treated as 0 (evict immediately) by the system.\n+optional',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Value is the taint value the toleration matches to.\nIf the operator is Exists, the value should be empty, otherwise just a regular string.\n+optional',
    }),
  ),
})

export type V1Toleration = Schema.Schema.Type<typeof V1TolerationSchema>

export const V1NodeInclusionPolicySchema = Schema.Literals(['Ignore', 'Honor'])

export type V1NodeInclusionPolicy = Schema.Schema.Type<typeof V1NodeInclusionPolicySchema>

export const V1UnsatisfiableConstraintActionSchema = Schema.Literals([
  'DoNotSchedule',
  'ScheduleAnyway',
])

export type V1UnsatisfiableConstraintAction = Schema.Schema.Type<
  typeof V1UnsatisfiableConstraintActionSchema
>

export const V1TopologySpreadConstraintSchema = Schema.Struct({
  labelSelector: Schema.optionalKey(
    V1LabelSelectorSchema.annotate({
      description:
        'LabelSelector is used to find matching pods.\nPods that match this label selector are counted to determine the number of pods\nin their corresponding topology domain.\n+optional',
    }),
  ),
  matchLabelKeys: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "MatchLabelKeys is a set of pod label keys to select the pods over which\nspreading will be calculated. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are ANDed with labelSelector\nto select the group of existing pods over which spreading will be calculated\nfor the incoming pod. The same key is forbidden to exist in both MatchLabelKeys and LabelSelector.\nMatchLabelKeys cannot be set when LabelSelector isn't set.\nKeys that don't exist in the incoming pod labels will\nbe ignored. A null or empty list means only match against labelSelector.\n\nThis is a beta field and requires the MatchLabelKeysInPodTopologySpread feature gate to be enabled (enabled by default).\n+listType=atomic\n+optional",
    }),
  ),
  maxSkew: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "MaxSkew describes the degree to which pods may be unevenly distributed.\nWhen `whenUnsatisfiable=DoNotSchedule`, it is the maximum permitted difference\nbetween the number of matching pods in the target topology and the global minimum.\nThe global minimum is the minimum number of matching pods in an eligible domain\nor zero if the number of eligible domains is less than MinDomains.\nFor example, in a 3-zone cluster, MaxSkew is set to 1, and pods with the same\nlabelSelector spread as 2/2/1:\nIn this case, the global minimum is 1.\n+-------+-------+-------+\n| zone1 | zone2 | zone3 |\n+-------+-------+-------+\n|  P P  |  P P  |   P   |\n+-------+-------+-------+\n- if MaxSkew is 1, incoming pod can only be scheduled to zone3 to become 2/2/2;\nscheduling it onto zone1(zone2) would make the ActualSkew(3-1) on zone1(zone2)\nviolate MaxSkew(1).\n- if MaxSkew is 2, incoming pod can be scheduled onto any zone.\nWhen `whenUnsatisfiable=ScheduleAnyway`, it is used to give higher precedence\nto topologies that satisfy it.\nIt's a required field. Default value is 1 and 0 is not allowed.",
    }),
  ),
  minDomains: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'MinDomains indicates a minimum number of eligible domains.\nWhen the number of eligible domains with matching topology keys is less than minDomains,\nPod Topology Spread treats "global minimum" as 0, and then the calculation of Skew is performed.\nAnd when the number of eligible domains with matching topology keys equals or greater than minDomains,\nthis value has no effect on scheduling.\nAs a result, when the number of eligible domains is less than minDomains,\nscheduler won\'t schedule more than maxSkew Pods to those domains.\nIf value is nil, the constraint behaves as if MinDomains is equal to 1.\nValid values are integers greater than 0.\nWhen value is not nil, WhenUnsatisfiable must be DoNotSchedule.\n\nFor example, in a 3-zone cluster, MaxSkew is set to 2, MinDomains is set to 5 and pods with the same\nlabelSelector spread as 2/2/2:\n+-------+-------+-------+\n| zone1 | zone2 | zone3 |\n+-------+-------+-------+\n|  P P  |  P P  |  P P  |\n+-------+-------+-------+\nThe number of domains is less than 5(MinDomains), so "global minimum" is treated as 0.\nIn this situation, new pod with the same labelSelector cannot be scheduled,\nbecause computed skew will be 3(3 - 0) if new Pod is scheduled to any of the three zones,\nit will violate MaxSkew.\n+optional',
    }),
  ),
  nodeAffinityPolicy: Schema.optionalKey(
    V1NodeInclusionPolicySchema.annotate({
      description:
        "NodeAffinityPolicy indicates how we will treat Pod's nodeAffinity/nodeSelector\nwhen calculating pod topology spread skew. Options are:\n- Honor: only nodes matching nodeAffinity/nodeSelector are included in the calculations.\n- Ignore: nodeAffinity/nodeSelector are ignored. All nodes are included in the calculations.\n\nIf this value is nil, the behavior is equivalent to the Honor policy.\n+optional",
    }),
  ),
  nodeTaintsPolicy: Schema.optionalKey(
    V1NodeInclusionPolicySchema.annotate({
      description:
        'NodeTaintsPolicy indicates how we will treat node taints when calculating\npod topology spread skew. Options are:\n- Honor: nodes without taints, along with tainted nodes for which the incoming pod\nhas a toleration, are included.\n- Ignore: node taints are ignored. All nodes are included.\n\nIf this value is nil, the behavior is equivalent to the Ignore policy.\n+optional',
    }),
  ),
  topologyKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'TopologyKey is the key of node labels. Nodes that have a label with this key\nand identical values are considered to be in the same topology.\nWe consider each <key, value> as a "bucket", and try to put balanced number\nof pods into each bucket.\nWe define a domain as a particular instance of a topology.\nAlso, we define an eligible domain as a domain whose nodes meet the requirements of\nnodeAffinityPolicy and nodeTaintsPolicy.\ne.g. If TopologyKey is "kubernetes.io/hostname", each Node is a domain of that topology.\nAnd, if TopologyKey is "topology.kubernetes.io/zone", each zone is a domain of that topology.\nIt\'s a required field.',
    }),
  ),
  whenUnsatisfiable: Schema.optionalKey(
    V1UnsatisfiableConstraintActionSchema.annotate({
      description:
        'WhenUnsatisfiable indicates how to deal with a pod if it doesn\'t satisfy\nthe spread constraint.\n- DoNotSchedule (default) tells the scheduler not to schedule it.\n- ScheduleAnyway tells the scheduler to schedule the pod in any location,\n  but giving higher precedence to topologies that would help reduce the\n  skew.\nA constraint is considered "Unsatisfiable" for an incoming pod\nif and only if every possible node assignment for that pod would violate\n"MaxSkew" on some topology.\nFor example, in a 3-zone cluster, MaxSkew is set to 1, and pods with the same\nlabelSelector spread as 3/1/1:\n+-------+-------+-------+\n| zone1 | zone2 | zone3 |\n+-------+-------+-------+\n| P P P |   P   |   P   |\n+-------+-------+-------+\nIf WhenUnsatisfiable is set to DoNotSchedule, incoming pod can only be scheduled\nto zone2(zone3) to become 3/2/1(3/1/2) as ActualSkew(2-1) on zone2(zone3) satisfies\nMaxSkew(1). In other words, the cluster can still be imbalanced, but scheduler\nwon\'t make it *more* imbalanced.\nIt\'s a required field.',
    }),
  ),
})

export type V1TopologySpreadConstraint = Schema.Schema.Type<typeof V1TopologySpreadConstraintSchema>

export const V1AWSElasticBlockStoreVolumeSourceSchema = Schema.Struct({
  fsType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'fsType is the filesystem type of the volume that you want to mount.\nTip: Ensure that the filesystem type is supported by the host operating system.\nExamples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore\nTODO: how do we prevent errors in the filesystem from compromising the machine\n+optional',
    }),
  ),
  partition: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'partition is the partition in the volume that you want to mount.\nIf omitted, the default is to mount by volume name.\nExamples: For volume /dev/sda1, you specify the partition as "1".\nSimilarly, the volume partition for /dev/sda is "0" (or you can leave the property empty).\n+optional',
    }),
  ),
  readOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'readOnly value true will force the readOnly setting in VolumeMounts.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore\n+optional',
    }),
  ),
  volumeID: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'volumeID is unique ID of the persistent disk resource in AWS (Amazon EBS volume).\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore',
    }),
  ),
})

export type V1AWSElasticBlockStoreVolumeSource = Schema.Schema.Type<
  typeof V1AWSElasticBlockStoreVolumeSourceSchema
>

export const V1AzureDataDiskCachingModeSchema = Schema.Literals(['None', 'ReadOnly', 'ReadWrite'])

export type V1AzureDataDiskCachingMode = Schema.Schema.Type<typeof V1AzureDataDiskCachingModeSchema>

export const V1AzureDataDiskKindSchema = Schema.Literals(['Shared', 'Dedicated', 'Managed'])

export type V1AzureDataDiskKind = Schema.Schema.Type<typeof V1AzureDataDiskKindSchema>

export const V1AzureDiskVolumeSourceSchema = Schema.Struct({
  cachingMode: Schema.optionalKey(
    V1AzureDataDiskCachingModeSchema.annotate({
      description:
        'cachingMode is the Host Caching mode: None, Read Only, Read Write.\n+optional\n+default=ref(AzureDataDiskCachingReadWrite)',
    }),
  ),
  diskName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'diskName is the Name of the data disk in the blob storage',
    }),
  ),
  diskURI: Schema.optionalKey(
    Schema.String.annotate({ description: 'diskURI is the URI of data disk in the blob storage' }),
  ),
  fsType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'fsType is Filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\n+optional\n+default="ext4"',
    }),
  ),
  kind: Schema.optionalKey(
    V1AzureDataDiskKindSchema.annotate({
      description:
        'kind expected values are Shared: multiple blob disks per storage account  Dedicated: single blob disk per storage account  Managed: azure managed data disk (only in managed availability set). defaults to shared\n+default=ref(AzureSharedBlobDisk)',
    }),
  ),
  readOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'readOnly Defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\n+optional\n+default=false',
    }),
  ),
})

export type V1AzureDiskVolumeSource = Schema.Schema.Type<typeof V1AzureDiskVolumeSourceSchema>

export const V1AzureFileVolumeSourceSchema = Schema.Struct({
  readOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'readOnly defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\n+optional',
    }),
  ),
  secretName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'secretName is the  name of secret that contains Azure Storage Account Name and Key',
    }),
  ),
  shareName: Schema.optionalKey(
    Schema.String.annotate({ description: 'shareName is the azure share Name' }),
  ),
})

export type V1AzureFileVolumeSource = Schema.Schema.Type<typeof V1AzureFileVolumeSourceSchema>

export const V1CephFSVolumeSourceSchema = Schema.Struct({
  monitors: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'monitors is Required: Monitors is a collection of Ceph monitors\nMore info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it\n+listType=atomic',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'path is Optional: Used as the mounted root, rather than the full Ceph tree, default is /\n+optional',
    }),
  ),
  readOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'readOnly is Optional: Defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\nMore info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it\n+optional',
    }),
  ),
  secretFile: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'secretFile is Optional: SecretFile is the path to key ring for User, default is /etc/ceph/user.secret\nMore info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it\n+optional',
    }),
  ),
  secretRef: Schema.optionalKey(
    K8sIoApiCoreV1LocalObjectReferenceSchema.annotate({
      description:
        'secretRef is Optional: SecretRef is reference to the authentication secret for User, default is empty.\nMore info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it\n+optional',
    }),
  ),
  user: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'user is optional: User is the rados user name, default is admin\nMore info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it\n+optional',
    }),
  ),
})

export type V1CephFSVolumeSource = Schema.Schema.Type<typeof V1CephFSVolumeSourceSchema>

export const V1CinderVolumeSourceSchema = Schema.Struct({
  fsType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'fsType is the filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nExamples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\nMore info: https://examples.k8s.io/mysql-cinder-pd/README.md\n+optional',
    }),
  ),
  readOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'readOnly defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\nMore info: https://examples.k8s.io/mysql-cinder-pd/README.md\n+optional',
    }),
  ),
  secretRef: Schema.optionalKey(
    K8sIoApiCoreV1LocalObjectReferenceSchema.annotate({
      description:
        'secretRef is optional: points to a secret object containing parameters used to connect\nto OpenStack.\n+optional',
    }),
  ),
  volumeID: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'volumeID used to identify the volume in cinder.\nMore info: https://examples.k8s.io/mysql-cinder-pd/README.md',
    }),
  ),
})

export type V1CinderVolumeSource = Schema.Schema.Type<typeof V1CinderVolumeSourceSchema>

export const V1KeyToPathSchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String.annotate({ description: 'key is the key to project.' })),
  mode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'mode is Optional: mode bits used to set permissions on this file.\nMust be an octal value between 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values for mode bits.\nIf not specified, the volume defaultMode will be used.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set.\n+optional',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "path is the relative path of the file to map the key to.\nMay not be an absolute path.\nMay not contain the path element '..'.\nMay not start with the string '..'.",
    }),
  ),
})

export type V1KeyToPath = Schema.Schema.Type<typeof V1KeyToPathSchema>

export const V1ConfigMapVolumeSourceSchema = Schema.Struct({
  defaultMode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'defaultMode is optional: mode bits used to set permissions on created files by default.\nMust be an octal value between 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values for mode bits.\nDefaults to 0644.\nDirectories within the path are not affected by this setting.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set.\n+optional',
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(V1KeyToPathSchema).annotate({
      description:
        "items if unspecified, each key-value pair in the Data field of the referenced\nConfigMap will be projected into the volume as a file whose name is the\nkey and content is the value. If specified, the listed keys will be\nprojected into the specified paths, and unlisted keys will not be\npresent. If a key is specified which is not present in the ConfigMap,\nthe volume setup will error unless it is marked optional. Paths must be\nrelative and may not contain the '..' path or start with '..'.\n+optional\n+listType=atomic",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
    }),
  ),
  optional: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'optional specify whether the ConfigMap or its keys must be defined\n+optional',
    }),
  ),
})

export type V1ConfigMapVolumeSource = Schema.Schema.Type<typeof V1ConfigMapVolumeSourceSchema>

export const V1CSIVolumeSourceSchema = Schema.Struct({
  driver: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'driver is the name of the CSI driver that handles this volume.\nConsult with your admin for the correct name as registered in the cluster.',
    }),
  ),
  fsType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'fsType to mount. Ex. "ext4", "xfs", "ntfs".\nIf not provided, the empty value is passed to the associated CSI driver\nwhich will determine the default filesystem to apply.\n+optional',
    }),
  ),
  nodePublishSecretRef: Schema.optionalKey(
    K8sIoApiCoreV1LocalObjectReferenceSchema.annotate({
      description:
        'nodePublishSecretRef is a reference to the secret object containing\nsensitive information to pass to the CSI driver to complete the CSI\nNodePublishVolume and NodeUnpublishVolume calls.\nThis field is optional, and  may be empty if no secret is required. If the\nsecret object contains more than one secret, all secret references are passed.\n+optional',
    }),
  ),
  readOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'readOnly specifies a read-only configuration for the volume.\nDefaults to false (read/write).\n+optional',
    }),
  ),
  volumeAttributes: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        "volumeAttributes stores driver-specific properties that are passed to the CSI\ndriver. Consult your driver's documentation for supported values.\n+optional",
    }),
  ),
})

export type V1CSIVolumeSource = Schema.Schema.Type<typeof V1CSIVolumeSourceSchema>

export const V1DownwardAPIVolumeFileSchema = Schema.Struct({
  fieldRef: Schema.optionalKey(
    V1ObjectFieldSelectorSchema.annotate({
      description:
        'Required: Selects a field of the pod: only annotations, labels, name, namespace and uid are supported.\n+optional',
    }),
  ),
  mode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Optional: mode bits used to set permissions on this file, must be an octal value\nbetween 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values for mode bits.\nIf not specified, the volume defaultMode will be used.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set.\n+optional',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required: Path is  the relative path name of the file to be created. Must not be absolute or contain the '..' path. Must be utf-8 encoded. The first item of the relative path must not start with '..'",
    }),
  ),
  resourceFieldRef: Schema.optionalKey(
    V1ResourceFieldSelectorSchema.annotate({
      description:
        'Selects a resource of the container: only resources limits and requests\n(limits.cpu, limits.memory, requests.cpu and requests.memory) are currently supported.\n+optional',
    }),
  ),
})

export type V1DownwardAPIVolumeFile = Schema.Schema.Type<typeof V1DownwardAPIVolumeFileSchema>

export const V1DownwardAPIVolumeSourceSchema = Schema.Struct({
  defaultMode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Optional: mode bits to use on created files by default. Must be a\nOptional: mode bits used to set permissions on created files by default.\nMust be an octal value between 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values for mode bits.\nDefaults to 0644.\nDirectories within the path are not affected by this setting.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set.\n+optional',
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(V1DownwardAPIVolumeFileSchema).annotate({
      description: 'Items is a list of downward API volume file\n+optional\n+listType=atomic',
    }),
  ),
})

export type V1DownwardAPIVolumeSource = Schema.Schema.Type<typeof V1DownwardAPIVolumeSourceSchema>

export const V1StorageMediumSchema = Schema.Literals(['', 'Memory', 'HugePages', 'HugePages-'])

export type V1StorageMedium = Schema.Schema.Type<typeof V1StorageMediumSchema>

export const V1EmptyDirVolumeSourceSchema = Schema.Struct({
  medium: Schema.optionalKey(
    V1StorageMediumSchema.annotate({
      description:
        'medium represents what type of storage medium should back this directory.\nThe default is "" which means to use the node\'s default medium.\nMust be an empty string (default) or Memory.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#emptydir\n+optional',
    }),
  ),
  sizeLimit: Schema.optionalKey(
    ResourceQuantitySchema.annotate({
      description:
        'sizeLimit is the total amount of local storage required for this EmptyDir volume.\nThe size limit is also applicable for memory medium.\nThe maximum usage on memory medium EmptyDir would be the minimum value between\nthe SizeLimit specified here and the sum of memory limits of all containers in a pod.\nThe default is nil which means that the limit is undefined.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#emptydir\n+optional',
    }),
  ),
})

export type V1EmptyDirVolumeSource = Schema.Schema.Type<typeof V1EmptyDirVolumeSourceSchema>

export const V1TypedLocalObjectReferenceSchema = Schema.Struct({
  apiGroup: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIGroup is the group for the resource being referenced.\nIf APIGroup is not specified, the specified Kind must be in the core API group.\nFor any other third-party types, APIGroup is required.\n+optional',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'Kind is the type of resource being referenced' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name is the name of resource being referenced' }),
  ),
})

export type V1TypedLocalObjectReference = Schema.Schema.Type<
  typeof V1TypedLocalObjectReferenceSchema
>

export const V1TypedObjectReferenceSchema = Schema.Struct({
  apiGroup: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIGroup is the group for the resource being referenced.\nIf APIGroup is not specified, the specified Kind must be in the core API group.\nFor any other third-party types, APIGroup is required.\n+optional',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'Kind is the type of resource being referenced' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name is the name of resource being referenced' }),
  ),
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Namespace is the namespace of resource being referenced\nNote that when a namespace is specified, a gateway.networking.k8s.io/ReferenceGrant object is required in the referent namespace to allow that namespace's owner to accept the reference. See the ReferenceGrant documentation for details.\n(Alpha) This field requires the CrossNamespaceVolumeDataSource feature gate to be enabled.\n+featureGate=CrossNamespaceVolumeDataSource\n+optional",
    }),
  ),
})

export type V1TypedObjectReference = Schema.Schema.Type<typeof V1TypedObjectReferenceSchema>

export const V1VolumeResourceRequirementsSchema = Schema.Struct({
  limits: Schema.optionalKey(
    V1ResourceListSchema.annotate({
      description:
        'Limits describes the maximum amount of compute resources allowed.\nMore info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/\n+optional',
    }),
  ),
  requests: Schema.optionalKey(
    V1ResourceListSchema.annotate({
      description:
        'Requests describes the minimum amount of compute resources required.\nIf Requests is omitted for a container, it defaults to Limits if that is explicitly specified,\notherwise to an implementation-defined value. Requests cannot exceed Limits.\nMore info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/\n+optional',
    }),
  ),
})

export type V1VolumeResourceRequirements = Schema.Schema.Type<
  typeof V1VolumeResourceRequirementsSchema
>

export const V1PersistentVolumeClaimSpecSchema = Schema.Struct({
  accessModes: Schema.optionalKey(
    Schema.Array(V1PersistentVolumeAccessModeSchema).annotate({
      description:
        'accessModes contains the desired access modes the volume should have.\nMore info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#access-modes-1\n+optional\n+listType=atomic',
    }),
  ),
  dataSource: Schema.optionalKey(
    V1TypedLocalObjectReferenceSchema.annotate({
      description:
        'dataSource field can be used to specify either:\n* An existing VolumeSnapshot object (snapshot.storage.k8s.io/VolumeSnapshot)\n* An existing PVC (PersistentVolumeClaim)\nIf the provisioner or an external controller can support the specified data source,\nit will create a new volume based on the contents of the specified data source.\nWhen the AnyVolumeDataSource feature gate is enabled, dataSource contents will be copied to dataSourceRef,\nand dataSourceRef contents will be copied to dataSource when dataSourceRef.namespace is not specified.\nIf the namespace is specified, then dataSourceRef will not be copied to dataSource.\n+optional',
    }),
  ),
  dataSourceRef: Schema.optionalKey(
    V1TypedObjectReferenceSchema.annotate({
      description:
        "dataSourceRef specifies the object from which to populate the volume with data, if a non-empty\nvolume is desired. This may be any object from a non-empty API group (non\ncore object) or a PersistentVolumeClaim object.\nWhen this field is specified, volume binding will only succeed if the type of\nthe specified object matches some installed volume populator or dynamic\nprovisioner.\nThis field will replace the functionality of the dataSource field and as such\nif both fields are non-empty, they must have the same value. For backwards\ncompatibility, when namespace isn't specified in dataSourceRef,\nboth fields (dataSource and dataSourceRef) will be set to the same\nvalue automatically if one of them is empty and the other is non-empty.\nWhen namespace is specified in dataSourceRef,\ndataSource isn't set to the same value and must be empty.\nThere are three important differences between dataSource and dataSourceRef:\n* While dataSource only allows two specific types of objects, dataSourceRef\n  allows any non-core object, as well as PersistentVolumeClaim objects.\n* While dataSource ignores disallowed values (dropping them), dataSourceRef\n  preserves all values, and generates an error if a disallowed value is\n  specified.\n* While dataSource only allows local objects, dataSourceRef allows objects\n  in any namespaces.\n(Beta) Using this field requires the AnyVolumeDataSource feature gate to be enabled.\n(Alpha) Using the namespace field of dataSourceRef requires the CrossNamespaceVolumeDataSource feature gate to be enabled.\n+optional",
    }),
  ),
  resources: Schema.optionalKey(
    V1VolumeResourceRequirementsSchema.annotate({
      description:
        'resources represents the minimum resources the volume should have.\nUsers are allowed to specify resource requirements\nthat are lower than previous value but must still be higher than capacity recorded in the\nstatus field of the claim.\nMore info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#resources\n+optional',
    }),
  ),
  selector: Schema.optionalKey(
    V1LabelSelectorSchema.annotate({
      description: 'selector is a label query over volumes to consider for binding.\n+optional',
    }),
  ),
  storageClassName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'storageClassName is the name of the StorageClass required by the claim.\nMore info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#class-1\n+optional',
    }),
  ),
  volumeAttributesClassName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'volumeAttributesClassName may be used to set the VolumeAttributesClass used by this claim.\nIf specified, the CSI driver will create or update the volume with the attributes defined\nin the corresponding VolumeAttributesClass. This has a different purpose than storageClassName,\nit can be changed after the claim is created. An empty string or nil value indicates that no\nVolumeAttributesClass will be applied to the claim. If the claim enters an Infeasible error state,\nthis field can be reset to its previous value (including nil) to cancel the modification.\nIf the resource referred to by volumeAttributesClass does not exist, this PersistentVolumeClaim will be\nset to a Pending state, as reflected by the modifyVolumeStatus field, until such as a resource\nexists.\nMore info: https://kubernetes.io/docs/concepts/storage/volume-attributes-classes/\n+featureGate=VolumeAttributesClass\n+optional',
    }),
  ),
  volumeMode: Schema.optionalKey(
    V1PersistentVolumeModeSchema.annotate({
      description:
        'volumeMode defines what type of volume is required by the claim.\nValue of Filesystem is implied when not included in claim spec.\n+optional',
    }),
  ),
  volumeName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'volumeName is the binding reference to the PersistentVolume backing this claim.\n+optional',
    }),
  ),
})

export type V1PersistentVolumeClaimSpec = Schema.Schema.Type<
  typeof V1PersistentVolumeClaimSpecSchema
>

export const V1PersistentVolumeClaimTemplateSchema = Schema.Struct({
  metadata: Schema.optionalKey(
    V1ObjectMetaSchema.annotate({
      description:
        'May contain labels and annotations that will be copied into the PVC\nwhen creating it. No other fields are allowed and will be rejected during\nvalidation.\n\n+optional',
    }),
  ),
  spec: Schema.optionalKey(
    V1PersistentVolumeClaimSpecSchema.annotate({
      description:
        'The specification for the PersistentVolumeClaim. The entire content is\ncopied unchanged into the PVC that gets created from this\ntemplate. The same fields as in a PersistentVolumeClaim\nare also valid here.',
    }),
  ),
})

export type V1PersistentVolumeClaimTemplate = Schema.Schema.Type<
  typeof V1PersistentVolumeClaimTemplateSchema
>

export const V1EphemeralVolumeSourceSchema = Schema.Struct({
  volumeClaimTemplate: Schema.optionalKey(
    V1PersistentVolumeClaimTemplateSchema.annotate({
      description:
        'Will be used to create a stand-alone PVC to provision the volume.\nThe pod in which this EphemeralVolumeSource is embedded will be the\nowner of the PVC, i.e. the PVC will be deleted together with the\npod.  The name of the PVC will be `<pod name>-<volume name>` where\n`<volume name>` is the name from the `PodSpec.Volumes` array\nentry. Pod validation will reject the pod if the concatenated name\nis not valid for a PVC (for example, too long).\n\nAn existing PVC with that name that is not owned by the pod\nwill *not* be used for the pod to avoid using an unrelated\nvolume by mistake. Starting the pod is then blocked until\nthe unrelated PVC is removed. If such a pre-created PVC is\nmeant to be used by the pod, the PVC has to updated with an\nowner reference to the pod once the pod exists. Normally\nthis should not be necessary, but it may be useful when\nmanually reconstructing a broken cluster.\n\nThis field is read-only and no changes will be made by Kubernetes\nto the PVC after it has been created.\n\nRequired, must not be nil.',
    }),
  ),
})

export type V1EphemeralVolumeSource = Schema.Schema.Type<typeof V1EphemeralVolumeSourceSchema>

export const V1FCVolumeSourceSchema = Schema.Struct({
  fsType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'fsType is the filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\nTODO: how do we prevent errors in the filesystem from compromising the machine\n+optional',
    }),
  ),
  lun: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'lun is Optional: FC target lun number\n+optional',
    }),
  ),
  readOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'readOnly is Optional: Defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\n+optional',
    }),
  ),
  targetWWNs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'targetWWNs is Optional: FC target worldwide names (WWNs)\n+optional\n+listType=atomic',
    }),
  ),
  wwids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'wwids Optional: FC volume world wide identifiers (wwids)\nEither wwids or combination of targetWWNs and lun must be set, but not both simultaneously.\n+optional\n+listType=atomic',
    }),
  ),
})

export type V1FCVolumeSource = Schema.Schema.Type<typeof V1FCVolumeSourceSchema>

export const V1FlexVolumeSourceSchema = Schema.Struct({
  driver: Schema.optionalKey(
    Schema.String.annotate({
      description: 'driver is the name of the driver to use for this volume.',
    }),
  ),
  fsType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'fsType is the filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs". The default filesystem depends on FlexVolume script.\n+optional',
    }),
  ),
  options: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'options is Optional: this field holds extra command options if any.\n+optional',
    }),
  ),
  readOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'readOnly is Optional: defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\n+optional',
    }),
  ),
  secretRef: Schema.optionalKey(
    K8sIoApiCoreV1LocalObjectReferenceSchema.annotate({
      description:
        'secretRef is Optional: secretRef is reference to the secret object containing\nsensitive information to pass to the plugin scripts. This may be\nempty if no secret object is specified. If the secret object\ncontains more than one secret, all secrets are passed to the plugin\nscripts.\n+optional',
    }),
  ),
})

export type V1FlexVolumeSource = Schema.Schema.Type<typeof V1FlexVolumeSourceSchema>

export const V1FlockerVolumeSourceSchema = Schema.Struct({
  datasetName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'datasetName is Name of the dataset stored as metadata -> name on the dataset for Flocker\nshould be considered as deprecated\n+optional',
    }),
  ),
  datasetUUID: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'datasetUUID is the UUID of the dataset. This is unique identifier of a Flocker dataset\n+optional',
    }),
  ),
})

export type V1FlockerVolumeSource = Schema.Schema.Type<typeof V1FlockerVolumeSourceSchema>

export const V1GCEPersistentDiskVolumeSourceSchema = Schema.Struct({
  fsType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'fsType is filesystem type of the volume that you want to mount.\nTip: Ensure that the filesystem type is supported by the host operating system.\nExamples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk\nTODO: how do we prevent errors in the filesystem from compromising the machine\n+optional',
    }),
  ),
  partition: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'partition is the partition in the volume that you want to mount.\nIf omitted, the default is to mount by volume name.\nExamples: For volume /dev/sda1, you specify the partition as "1".\nSimilarly, the volume partition for /dev/sda is "0" (or you can leave the property empty).\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk\n+optional',
    }),
  ),
  pdName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'pdName is unique name of the PD resource in GCE. Used to identify the disk in GCE.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk',
    }),
  ),
  readOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'readOnly here will force the ReadOnly setting in VolumeMounts.\nDefaults to false.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk\n+optional',
    }),
  ),
})

export type V1GCEPersistentDiskVolumeSource = Schema.Schema.Type<
  typeof V1GCEPersistentDiskVolumeSourceSchema
>

export const V1GitRepoVolumeSourceSchema = Schema.Struct({
  directory: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "directory is the target directory name.\nMust not contain or start with '..'.  If '.' is supplied, the volume directory will be the\ngit repository.  Otherwise, if specified, the volume will contain the git repository in\nthe subdirectory with the given name.\n+optional",
    }),
  ),
  repository: Schema.optionalKey(Schema.String.annotate({ description: 'repository is the URL' })),
  revision: Schema.optionalKey(
    Schema.String.annotate({
      description: 'revision is the commit hash for the specified revision.\n+optional',
    }),
  ),
})

export type V1GitRepoVolumeSource = Schema.Schema.Type<typeof V1GitRepoVolumeSourceSchema>

export const V1GlusterfsVolumeSourceSchema = Schema.Struct({
  endpoints: Schema.optionalKey(
    Schema.String.annotate({
      description: 'endpoints is the endpoint name that details Glusterfs topology.',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'path is the Glusterfs volume path.\nMore info: https://examples.k8s.io/volumes/glusterfs/README.md#create-a-pod',
    }),
  ),
  readOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'readOnly here will force the Glusterfs volume to be mounted with read-only permissions.\nDefaults to false.\nMore info: https://examples.k8s.io/volumes/glusterfs/README.md#create-a-pod\n+optional',
    }),
  ),
})

export type V1GlusterfsVolumeSource = Schema.Schema.Type<typeof V1GlusterfsVolumeSourceSchema>

export const V1HostPathTypeSchema = Schema.Literals([
  '',
  'DirectoryOrCreate',
  'Directory',
  'FileOrCreate',
  'File',
  'Socket',
  'CharDevice',
  'BlockDevice',
])

export type V1HostPathType = Schema.Schema.Type<typeof V1HostPathTypeSchema>

export const V1HostPathVolumeSourceSchema = Schema.Struct({
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'path of the directory on the host.\nIf the path is a symlink, it will follow the link to the real path.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#hostpath',
    }),
  ),
  type: Schema.optionalKey(
    V1HostPathTypeSchema.annotate({
      description:
        'type for HostPath Volume\nDefaults to ""\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#hostpath\n+optional',
    }),
  ),
})

export type V1HostPathVolumeSource = Schema.Schema.Type<typeof V1HostPathVolumeSourceSchema>

export const V1ImageVolumeSourceSchema = Schema.Struct({
  pullPolicy: Schema.optionalKey(
    V1PullPolicySchema.annotate({
      description:
        "Policy for pulling OCI objects. Possible values are:\nAlways: the kubelet always attempts to pull the reference. Container creation will fail If the pull fails.\nNever: the kubelet never pulls the reference and only uses a local image or artifact. Container creation will fail if the reference isn't present.\nIfNotPresent: the kubelet pulls if the reference isn't already present on disk. Container creation will fail if the reference isn't present and the pull fails.\nDefaults to Always if :latest tag is specified, or IfNotPresent otherwise.\n+optional",
    }),
  ),
  reference: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required: Image or artifact reference to be used.\nBehaves in the same way as pod.spec.containers[*].image.\nPull secrets will be assembled in the same way as for the container image by looking up node credentials, SA image pull secrets, and pod spec image pull secrets.\nMore info: https://kubernetes.io/docs/concepts/containers/images\nThis field is optional to allow higher level config management to default or override\ncontainer images in workload controllers like Deployments and StatefulSets.\n+optional',
    }),
  ),
})

export type V1ImageVolumeSource = Schema.Schema.Type<typeof V1ImageVolumeSourceSchema>

export const V1ISCSIVolumeSourceSchema = Schema.Struct({
  chapAuthDiscovery: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'chapAuthDiscovery defines whether support iSCSI Discovery CHAP authentication\n+optional',
    }),
  ),
  chapAuthSession: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'chapAuthSession defines whether support iSCSI Session CHAP authentication\n+optional',
    }),
  ),
  fsType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'fsType is the filesystem type of the volume that you want to mount.\nTip: Ensure that the filesystem type is supported by the host operating system.\nExamples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#iscsi\nTODO: how do we prevent errors in the filesystem from compromising the machine\n+optional',
    }),
  ),
  initiatorName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'initiatorName is the custom iSCSI Initiator Name.\nIf initiatorName is specified with iscsiInterface simultaneously, new iSCSI interface\n<target portal>:<volume name> will be created for the connection.\n+optional',
    }),
  ),
  iqn: Schema.optionalKey(
    Schema.String.annotate({ description: 'iqn is the target iSCSI Qualified Name.' }),
  ),
  iscsiInterface: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'iscsiInterface is the interface Name that uses an iSCSI transport.\nDefaults to \'default\' (tcp).\n+optional\n+default="default"',
    }),
  ),
  lun: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'lun represents iSCSI Target Lun number.',
    }),
  ),
  portals: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'portals is the iSCSI Target Portal List. The portal is either an IP or ip_addr:port if the port\nis other than default (typically TCP ports 860 and 3260).\n+optional\n+listType=atomic',
    }),
  ),
  readOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'readOnly here will force the ReadOnly setting in VolumeMounts.\nDefaults to false.\n+optional',
    }),
  ),
  secretRef: Schema.optionalKey(
    K8sIoApiCoreV1LocalObjectReferenceSchema.annotate({
      description:
        'secretRef is the CHAP Secret for iSCSI target and initiator authentication\n+optional',
    }),
  ),
  targetPortal: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'targetPortal is iSCSI Target Portal. The Portal is either an IP or ip_addr:port if the port\nis other than default (typically TCP ports 860 and 3260).',
    }),
  ),
})

export type V1ISCSIVolumeSource = Schema.Schema.Type<typeof V1ISCSIVolumeSourceSchema>

export const V1NFSVolumeSourceSchema = Schema.Struct({
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'path that is exported by the NFS server.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#nfs',
    }),
  ),
  readOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'readOnly here will force the NFS export to be mounted with read-only permissions.\nDefaults to false.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#nfs\n+optional',
    }),
  ),
  server: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'server is the hostname or IP address of the NFS server.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#nfs',
    }),
  ),
})

export type V1NFSVolumeSource = Schema.Schema.Type<typeof V1NFSVolumeSourceSchema>

export const V1PersistentVolumeClaimVolumeSourceSchema = Schema.Struct({
  claimName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'claimName is the name of a PersistentVolumeClaim in the same namespace as the pod using this volume.\nMore info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#persistentvolumeclaims',
    }),
  ),
  readOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'readOnly Will force the ReadOnly setting in VolumeMounts.\nDefault false.\n+optional',
    }),
  ),
})

export type V1PersistentVolumeClaimVolumeSource = Schema.Schema.Type<
  typeof V1PersistentVolumeClaimVolumeSourceSchema
>

export const V1PhotonPersistentDiskVolumeSourceSchema = Schema.Struct({
  fsType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'fsType is the filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.',
    }),
  ),
  pdID: Schema.optionalKey(
    Schema.String.annotate({
      description: 'pdID is the ID that identifies Photon Controller persistent disk',
    }),
  ),
})

export type V1PhotonPersistentDiskVolumeSource = Schema.Schema.Type<
  typeof V1PhotonPersistentDiskVolumeSourceSchema
>

export const V1PortworxVolumeSourceSchema = Schema.Struct({
  fsType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'fSType represents the filesystem type to mount\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs". Implicitly inferred to be "ext4" if unspecified.',
    }),
  ),
  readOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'readOnly defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\n+optional',
    }),
  ),
  volumeID: Schema.optionalKey(
    Schema.String.annotate({ description: 'volumeID uniquely identifies a Portworx volume' }),
  ),
})

export type V1PortworxVolumeSource = Schema.Schema.Type<typeof V1PortworxVolumeSourceSchema>

export const V1ClusterTrustBundleProjectionSchema = Schema.Struct({
  labelSelector: Schema.optionalKey(
    V1LabelSelectorSchema.annotate({
      description:
        'Select all ClusterTrustBundles that match this label selector.  Only has\neffect if signerName is set.  Mutually-exclusive with name.  If unset,\ninterpreted as "match nothing".  If set but empty, interpreted as "match\neverything".\n+optional',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Select a single ClusterTrustBundle by object name.  Mutually-exclusive\nwith signerName and labelSelector.\n+optional',
    }),
  ),
  optional: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If true, don't block pod startup if the referenced ClusterTrustBundle(s)\naren't available.  If using name, then the named ClusterTrustBundle is\nallowed not to exist.  If using signerName, then the combination of\nsignerName and labelSelector is allowed to match zero\nClusterTrustBundles.\n+optional",
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Relative path from the volume root to write the bundle.',
    }),
  ),
  signerName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Select all ClusterTrustBundles that match this signer name.\nMutually-exclusive with name.  The contents of all selected\nClusterTrustBundles will be unified and deduplicated.\n+optional',
    }),
  ),
})

export type V1ClusterTrustBundleProjection = Schema.Schema.Type<
  typeof V1ClusterTrustBundleProjectionSchema
>

export const V1ConfigMapProjectionSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(V1KeyToPathSchema).annotate({
      description:
        "items if unspecified, each key-value pair in the Data field of the referenced\nConfigMap will be projected into the volume as a file whose name is the\nkey and content is the value. If specified, the listed keys will be\nprojected into the specified paths, and unlisted keys will not be\npresent. If a key is specified which is not present in the ConfigMap,\nthe volume setup will error unless it is marked optional. Paths must be\nrelative and may not contain the '..' path or start with '..'.\n+optional\n+listType=atomic",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
    }),
  ),
  optional: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'optional specify whether the ConfigMap or its keys must be defined\n+optional',
    }),
  ),
})

export type V1ConfigMapProjection = Schema.Schema.Type<typeof V1ConfigMapProjectionSchema>

export const V1DownwardAPIProjectionSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(V1DownwardAPIVolumeFileSchema).annotate({
      description: 'Items is a list of DownwardAPIVolume file\n+optional\n+listType=atomic',
    }),
  ),
})

export type V1DownwardAPIProjection = Schema.Schema.Type<typeof V1DownwardAPIProjectionSchema>

export const V1PodCertificateProjectionSchema = Schema.Struct({
  certificateChainPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Write the certificate chain at this path in the projected volume.\n\nMost applications should use credentialBundlePath.  When using keyPath\nand certificateChainPath, your application needs to check that the key\nand leaf certificate are consistent, because it is possible to read the\nfiles mid-rotation.\n\n+optional',
    }),
  ),
  credentialBundlePath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Write the credential bundle at this path in the projected volume.\n\nThe credential bundle is a single file that contains multiple PEM blocks.\nThe first PEM block is a PRIVATE KEY block, containing a PKCS#8 private\nkey.\n\nThe remaining blocks are CERTIFICATE blocks, containing the issued\ncertificate chain from the signer (leaf and any intermediates).\n\nUsing credentialBundlePath lets your Pod's application code make a single\natomic read that retrieves a consistent key and certificate chain.  If you\nproject them to separate files, your application code will need to\nadditionally check that the leaf certificate was issued to the key.\n\n+optional",
    }),
  ),
  keyPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Write the key at this path in the projected volume.\n\nMost applications should use credentialBundlePath.  When using keyPath\nand certificateChainPath, your application needs to check that the key\nand leaf certificate are consistent, because it is possible to read the\nfiles mid-rotation.\n\n+optional',
    }),
  ),
  keyType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of keypair Kubelet will generate for the pod.\n\nValid values are "RSA3072", "RSA4096", "ECDSAP256", "ECDSAP384",\n"ECDSAP521", and "ED25519".\n\n+required',
    }),
  ),
  maxExpirationSeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'maxExpirationSeconds is the maximum lifetime permitted for the\ncertificate.\n\nKubelet copies this value verbatim into the PodCertificateRequests it\ngenerates for this projection.\n\nIf omitted, kube-apiserver will set it to 86400(24 hours). kube-apiserver\nwill reject values shorter than 3600 (1 hour).  The maximum allowable\nvalue is 7862400 (91 days).\n\nThe signer implementation is then free to issue a certificate with any\nlifetime *shorter* than MaxExpirationSeconds, but no shorter than 3600\nseconds (1 hour).  This constraint is enforced by kube-apiserver.\n`kubernetes.io` signers will never issue certificates with a lifetime\nlonger than 24 hours.\n\n+optional',
    }),
  ),
  signerName: Schema.optionalKey(
    Schema.String.annotate({
      description: "Kubelet's generated CSRs will be addressed to this signer.\n\n+required",
    }),
  ),
  userAnnotations: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'userAnnotations allow pod authors to pass additional information to\nthe signer implementation.  Kubernetes does not restrict or validate this\nmetadata in any way.\n\nThese values are copied verbatim into the `spec.unverifiedUserAnnotations` field of\nthe PodCertificateRequest objects that Kubelet creates.\n\nEntries are subject to the same validation as object metadata annotations,\nwith the addition that all keys must be domain-prefixed. No restrictions\nare placed on values, except an overall size limitation on the entire field.\n\nSigners should document the keys and values they support. Signers should\ndeny requests that contain keys they do not recognize.',
    }),
  ),
})

export type V1PodCertificateProjection = Schema.Schema.Type<typeof V1PodCertificateProjectionSchema>

export const V1SecretProjectionSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(V1KeyToPathSchema).annotate({
      description:
        "items if unspecified, each key-value pair in the Data field of the referenced\nSecret will be projected into the volume as a file whose name is the\nkey and content is the value. If specified, the listed keys will be\nprojected into the specified paths, and unlisted keys will not be\npresent. If a key is specified which is not present in the Secret,\nthe volume setup will error unless it is marked optional. Paths must be\nrelative and may not contain the '..' path or start with '..'.\n+optional\n+listType=atomic",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
    }),
  ),
  optional: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'optional field specify whether the Secret or its key must be defined\n+optional',
    }),
  ),
})

export type V1SecretProjection = Schema.Schema.Type<typeof V1SecretProjectionSchema>

export const V1ServiceAccountTokenProjectionSchema = Schema.Struct({
  audience: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'audience is the intended audience of the token. A recipient of a token\nmust identify itself with an identifier specified in the audience of the\ntoken, and otherwise should reject the token. The audience defaults to the\nidentifier of the apiserver.\n+optional',
    }),
  ),
  expirationSeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'expirationSeconds is the requested duration of validity of the service\naccount token. As the token approaches expiration, the kubelet volume\nplugin will proactively rotate the service account token. The kubelet will\nstart trying to rotate the token if the token is older than 80 percent of\nits time to live or if the token is older than 24 hours.Defaults to 1 hour\nand must be at least 10 minutes.\n+optional',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'path is the path relative to the mount point of the file to project the\ntoken into.',
    }),
  ),
})

export type V1ServiceAccountTokenProjection = Schema.Schema.Type<
  typeof V1ServiceAccountTokenProjectionSchema
>

export const V1VolumeProjectionSchema = Schema.Struct({
  clusterTrustBundle: Schema.optionalKey(
    V1ClusterTrustBundleProjectionSchema.annotate({
      description:
        'ClusterTrustBundle allows a pod to access the `.spec.trustBundle` field\nof ClusterTrustBundle objects in an auto-updating file.\n\nAlpha, gated by the ClusterTrustBundleProjection feature gate.\n\nClusterTrustBundle objects can either be selected by name, or by the\ncombination of signer name and a label selector.\n\nKubelet performs aggressive normalization of the PEM contents written\ninto the pod filesystem.  Esoteric PEM features such as inter-block\ncomments and block headers are stripped.  Certificates are deduplicated.\nThe ordering of certificates within the file is arbitrary, and Kubelet\nmay change the order over time.\n\n+featureGate=ClusterTrustBundleProjection\n+optional',
    }),
  ),
  configMap: Schema.optionalKey(
    V1ConfigMapProjectionSchema.annotate({
      description: 'configMap information about the configMap data to project\n+optional',
    }),
  ),
  downwardAPI: Schema.optionalKey(
    V1DownwardAPIProjectionSchema.annotate({
      description: 'downwardAPI information about the downwardAPI data to project\n+optional',
    }),
  ),
  podCertificate: Schema.optionalKey(
    V1PodCertificateProjectionSchema.annotate({
      description:
        "Projects an auto-rotating credential bundle (private key and certificate\nchain) that the pod can use either as a TLS client or server.\n\nKubelet generates a private key and uses it to send a\nPodCertificateRequest to the named signer.  Once the signer approves the\nrequest and issues a certificate chain, Kubelet writes the key and\ncertificate chain to the pod filesystem.  The pod does not start until\ncertificates have been issued for each podCertificate projected volume\nsource in its spec.\n\nKubelet will begin trying to rotate the certificate at the time indicated\nby the signer using the PodCertificateRequest.Status.BeginRefreshAt\ntimestamp.\n\nKubelet can write a single file, indicated by the credentialBundlePath\nfield, or separate files, indicated by the keyPath and\ncertificateChainPath fields.\n\nThe credential bundle is a single file in PEM format.  The first PEM\nentry is the private key (in PKCS#8 format), and the remaining PEM\nentries are the certificate chain issued by the signer (typically,\nsigners will return their certificate chain in leaf-to-root order).\n\nPrefer using the credential bundle format, since your application code\ncan read it atomically.  If you use keyPath and certificateChainPath,\nyour application must make two separate file reads. If these coincide\nwith a certificate rotation, it is possible that the private key and leaf\ncertificate you read may not correspond to each other.  Your application\nwill need to check for this condition, and re-read until they are\nconsistent.\n\nThe named signer controls chooses the format of the certificate it\nissues; consult the signer implementation's documentation to learn how to\nuse the certificates it issues.\n\n+featureGate=PodCertificateProjection\n+optional",
    }),
  ),
  secret: Schema.optionalKey(
    V1SecretProjectionSchema.annotate({
      description: 'secret information about the secret data to project\n+optional',
    }),
  ),
  serviceAccountToken: Schema.optionalKey(
    V1ServiceAccountTokenProjectionSchema.annotate({
      description:
        'serviceAccountToken is information about the serviceAccountToken data to project\n+optional',
    }),
  ),
})

export type V1VolumeProjection = Schema.Schema.Type<typeof V1VolumeProjectionSchema>

export const V1ProjectedVolumeSourceSchema = Schema.Struct({
  defaultMode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'defaultMode are the mode bits used to set permissions on created files by default.\nMust be an octal value between 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values for mode bits.\nDirectories within the path are not affected by this setting.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set.\n+optional',
    }),
  ),
  sources: Schema.optionalKey(
    Schema.Array(V1VolumeProjectionSchema).annotate({
      description:
        'sources is the list of volume projections. Each entry in this list\nhandles one source.\n+optional\n+listType=atomic',
    }),
  ),
})

export type V1ProjectedVolumeSource = Schema.Schema.Type<typeof V1ProjectedVolumeSourceSchema>

export const V1QuobyteVolumeSourceSchema = Schema.Struct({
  group: Schema.optionalKey(
    Schema.String.annotate({
      description: 'group to map volume access to\nDefault is no group\n+optional',
    }),
  ),
  readOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'readOnly here will force the Quobyte volume to be mounted with read-only permissions.\nDefaults to false.\n+optional',
    }),
  ),
  registry: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'registry represents a single or multiple Quobyte Registry services\nspecified as a string as host:port pair (multiple entries are separated with commas)\nwhich acts as the central registry for volumes',
    }),
  ),
  tenant: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'tenant owning the given Quobyte volume in the Backend\nUsed with dynamically provisioned Quobyte volumes, value is set by the plugin\n+optional',
    }),
  ),
  user: Schema.optionalKey(
    Schema.String.annotate({
      description: 'user to map volume access to\nDefaults to serivceaccount user\n+optional',
    }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description: 'volume is a string that references an already created Quobyte volume by name.',
    }),
  ),
})

export type V1QuobyteVolumeSource = Schema.Schema.Type<typeof V1QuobyteVolumeSourceSchema>

export const V1RBDVolumeSourceSchema = Schema.Struct({
  fsType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'fsType is the filesystem type of the volume that you want to mount.\nTip: Ensure that the filesystem type is supported by the host operating system.\nExamples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#rbd\nTODO: how do we prevent errors in the filesystem from compromising the machine\n+optional',
    }),
  ),
  image: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'image is the rados image name.\nMore info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
    }),
  ),
  keyring: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'keyring is the path to key ring for RBDUser.\nDefault is /etc/ceph/keyring.\nMore info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it\n+optional\n+default="/etc/ceph/keyring"',
    }),
  ),
  monitors: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'monitors is a collection of Ceph monitors.\nMore info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it\n+listType=atomic',
    }),
  ),
  pool: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'pool is the rados pool name.\nDefault is rbd.\nMore info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it\n+optional\n+default="rbd"',
    }),
  ),
  readOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'readOnly here will force the ReadOnly setting in VolumeMounts.\nDefaults to false.\nMore info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it\n+optional',
    }),
  ),
  secretRef: Schema.optionalKey(
    K8sIoApiCoreV1LocalObjectReferenceSchema.annotate({
      description:
        'secretRef is name of the authentication secret for RBDUser. If provided\noverrides keyring.\nDefault is nil.\nMore info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it\n+optional',
    }),
  ),
  user: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'user is the rados user name.\nDefault is admin.\nMore info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it\n+optional\n+default="admin"',
    }),
  ),
})

export type V1RBDVolumeSource = Schema.Schema.Type<typeof V1RBDVolumeSourceSchema>

export const V1ScaleIOVolumeSourceSchema = Schema.Struct({
  fsType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'fsType is the filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs".\nDefault is "xfs".\n+optional\n+default="xfs"',
    }),
  ),
  gateway: Schema.optionalKey(
    Schema.String.annotate({
      description: 'gateway is the host address of the ScaleIO API Gateway.',
    }),
  ),
  protectionDomain: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'protectionDomain is the name of the ScaleIO Protection Domain for the configured storage.\n+optional',
    }),
  ),
  readOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'readOnly Defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\n+optional',
    }),
  ),
  secretRef: Schema.optionalKey(
    K8sIoApiCoreV1LocalObjectReferenceSchema.annotate({
      description:
        'secretRef references to the secret for ScaleIO user and other\nsensitive information. If this is not provided, Login operation will fail.',
    }),
  ),
  sslEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'sslEnabled Flag enable/disable SSL communication with Gateway, default false\n+optional',
    }),
  ),
  storageMode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'storageMode indicates whether the storage for a volume should be ThickProvisioned or ThinProvisioned.\nDefault is ThinProvisioned.\n+optional\n+default="ThinProvisioned"',
    }),
  ),
  storagePool: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'storagePool is the ScaleIO Storage Pool associated with the protection domain.\n+optional',
    }),
  ),
  system: Schema.optionalKey(
    Schema.String.annotate({
      description: 'system is the name of the storage system as configured in ScaleIO.',
    }),
  ),
  volumeName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'volumeName is the name of a volume already created in the ScaleIO system\nthat is associated with this volume source.',
    }),
  ),
})

export type V1ScaleIOVolumeSource = Schema.Schema.Type<typeof V1ScaleIOVolumeSourceSchema>

export const V1SecretVolumeSourceSchema = Schema.Struct({
  defaultMode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'defaultMode is Optional: mode bits used to set permissions on created files by default.\nMust be an octal value between 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values\nfor mode bits. Defaults to 0644.\nDirectories within the path are not affected by this setting.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set.\n+optional',
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(V1KeyToPathSchema).annotate({
      description:
        "items If unspecified, each key-value pair in the Data field of the referenced\nSecret will be projected into the volume as a file whose name is the\nkey and content is the value. If specified, the listed keys will be\nprojected into the specified paths, and unlisted keys will not be\npresent. If a key is specified which is not present in the Secret,\nthe volume setup will error unless it is marked optional. Paths must be\nrelative and may not contain the '..' path or start with '..'.\n+optional\n+listType=atomic",
    }),
  ),
  optional: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'optional field specify whether the Secret or its keys must be defined\n+optional',
    }),
  ),
  secretName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "secretName is the name of the secret in the pod's namespace to use.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#secret\n+optional",
    }),
  ),
})

export type V1SecretVolumeSource = Schema.Schema.Type<typeof V1SecretVolumeSourceSchema>

export const V1StorageOSVolumeSourceSchema = Schema.Struct({
  fsType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'fsType is the filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\n+optional',
    }),
  ),
  readOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'readOnly defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\n+optional',
    }),
  ),
  secretRef: Schema.optionalKey(
    K8sIoApiCoreV1LocalObjectReferenceSchema.annotate({
      description:
        'secretRef specifies the secret to use for obtaining the StorageOS API\ncredentials.  If not specified, default values will be attempted.\n+optional',
    }),
  ),
  volumeName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'volumeName is the human-readable name of the StorageOS volume.  Volume\nnames are only unique within a namespace.',
    }),
  ),
  volumeNamespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'volumeNamespace specifies the scope of the volume within StorageOS.  If no\nnamespace is specified then the Pod\'s namespace will be used.  This allows the\nKubernetes name scoping to be mirrored within StorageOS for tighter integration.\nSet VolumeName to any name to override the default behaviour.\nSet to "default" if you are not using namespaces within StorageOS.\nNamespaces that do not pre-exist within StorageOS will be created.\n+optional',
    }),
  ),
})

export type V1StorageOSVolumeSource = Schema.Schema.Type<typeof V1StorageOSVolumeSourceSchema>

export const V1VsphereVirtualDiskVolumeSourceSchema = Schema.Struct({
  fsType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'fsType is filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\n+optional',
    }),
  ),
  storagePolicyID: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'storagePolicyID is the storage Policy Based Management (SPBM) profile ID associated with the StoragePolicyName.\n+optional',
    }),
  ),
  storagePolicyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'storagePolicyName is the storage Policy Based Management (SPBM) profile name.\n+optional',
    }),
  ),
  volumePath: Schema.optionalKey(
    Schema.String.annotate({
      description: 'volumePath is the path that identifies vSphere volume vmdk',
    }),
  ),
})

export type V1VsphereVirtualDiskVolumeSource = Schema.Schema.Type<
  typeof V1VsphereVirtualDiskVolumeSourceSchema
>

export const V1VolumeSchema = Schema.Struct({
  awsElasticBlockStore: Schema.optionalKey(
    V1AWSElasticBlockStoreVolumeSourceSchema.annotate({
      description:
        "awsElasticBlockStore represents an AWS Disk resource that is attached to a\nkubelet's host machine and then exposed to the pod.\nDeprecated: AWSElasticBlockStore is deprecated. All operations for the in-tree\nawsElasticBlockStore type are redirected to the ebs.csi.aws.com CSI driver.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore\n+optional",
    }),
  ),
  azureDisk: Schema.optionalKey(
    V1AzureDiskVolumeSourceSchema.annotate({
      description:
        'azureDisk represents an Azure Data Disk mount on the host and bind mount to the pod.\nDeprecated: AzureDisk is deprecated. All operations for the in-tree azureDisk type\nare redirected to the disk.csi.azure.com CSI driver.\n+optional',
    }),
  ),
  azureFile: Schema.optionalKey(
    V1AzureFileVolumeSourceSchema.annotate({
      description:
        'azureFile represents an Azure File Service mount on the host and bind mount to the pod.\nDeprecated: AzureFile is deprecated. All operations for the in-tree azureFile type\nare redirected to the file.csi.azure.com CSI driver.\n+optional',
    }),
  ),
  cephfs: Schema.optionalKey(
    V1CephFSVolumeSourceSchema.annotate({
      description:
        "cephFS represents a Ceph FS mount on the host that shares a pod's lifetime.\nDeprecated: CephFS is deprecated and the in-tree cephfs type is no longer supported.\n+optional",
    }),
  ),
  cinder: Schema.optionalKey(
    V1CinderVolumeSourceSchema.annotate({
      description:
        'cinder represents a cinder volume attached and mounted on kubelets host machine.\nDeprecated: Cinder is deprecated. All operations for the in-tree cinder type\nare redirected to the cinder.csi.openstack.org CSI driver.\nMore info: https://examples.k8s.io/mysql-cinder-pd/README.md\n+optional',
    }),
  ),
  configMap: Schema.optionalKey(
    V1ConfigMapVolumeSourceSchema.annotate({
      description: 'configMap represents a configMap that should populate this volume\n+optional',
    }),
  ),
  csi: Schema.optionalKey(
    V1CSIVolumeSourceSchema.annotate({
      description:
        'csi (Container Storage Interface) represents ephemeral storage that is handled by certain external CSI drivers.\n+optional',
    }),
  ),
  downwardAPI: Schema.optionalKey(
    V1DownwardAPIVolumeSourceSchema.annotate({
      description:
        'downwardAPI represents downward API about the pod that should populate this volume\n+optional',
    }),
  ),
  emptyDir: Schema.optionalKey(
    V1EmptyDirVolumeSourceSchema.annotate({
      description:
        "emptyDir represents a temporary directory that shares a pod's lifetime.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#emptydir\n+optional",
    }),
  ),
  ephemeral: Schema.optionalKey(
    V1EphemeralVolumeSourceSchema.annotate({
      description:
        "ephemeral represents a volume that is handled by a cluster storage driver.\nThe volume's lifecycle is tied to the pod that defines it - it will be created before the pod starts,\nand deleted when the pod is removed.\n\nUse this if:\na) the volume is only needed while the pod runs,\nb) features of normal volumes like restoring from snapshot or capacity\n   tracking are needed,\nc) the storage driver is specified through a storage class, and\nd) the storage driver supports dynamic volume provisioning through\n   a PersistentVolumeClaim (see EphemeralVolumeSource for more\n   information on the connection between this volume type\n   and PersistentVolumeClaim).\n\nUse PersistentVolumeClaim or one of the vendor-specific\nAPIs for volumes that persist for longer than the lifecycle\nof an individual pod.\n\nUse CSI for light-weight local ephemeral volumes if the CSI driver is meant to\nbe used that way - see the documentation of the driver for\nmore information.\n\nA pod can use both types of ephemeral volumes and\npersistent volumes at the same time.\n\n+optional",
    }),
  ),
  fc: Schema.optionalKey(
    V1FCVolumeSourceSchema.annotate({
      description:
        "fc represents a Fibre Channel resource that is attached to a kubelet's host machine and then exposed to the pod.\n+optional",
    }),
  ),
  flexVolume: Schema.optionalKey(
    V1FlexVolumeSourceSchema.annotate({
      description:
        'flexVolume represents a generic volume resource that is\nprovisioned/attached using an exec based plugin.\nDeprecated: FlexVolume is deprecated. Consider using a CSIDriver instead.\n+optional',
    }),
  ),
  flocker: Schema.optionalKey(
    V1FlockerVolumeSourceSchema.annotate({
      description:
        "flocker represents a Flocker volume attached to a kubelet's host machine. This depends on the Flocker control service being running.\nDeprecated: Flocker is deprecated and the in-tree flocker type is no longer supported.\n+optional",
    }),
  ),
  gcePersistentDisk: Schema.optionalKey(
    V1GCEPersistentDiskVolumeSourceSchema.annotate({
      description:
        "gcePersistentDisk represents a GCE Disk resource that is attached to a\nkubelet's host machine and then exposed to the pod.\nDeprecated: GCEPersistentDisk is deprecated. All operations for the in-tree\ngcePersistentDisk type are redirected to the pd.csi.storage.gke.io CSI driver.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk\n+optional",
    }),
  ),
  gitRepo: Schema.optionalKey(
    V1GitRepoVolumeSourceSchema.annotate({
      description:
        "gitRepo represents a git repository at a particular revision.\nDeprecated: GitRepo is deprecated. To provision a container with a git repo, mount an\nEmptyDir into an InitContainer that clones the repo using git, then mount the EmptyDir\ninto the Pod's container.\n+optional",
    }),
  ),
  glusterfs: Schema.optionalKey(
    V1GlusterfsVolumeSourceSchema.annotate({
      description:
        "glusterfs represents a Glusterfs mount on the host that shares a pod's lifetime.\nDeprecated: Glusterfs is deprecated and the in-tree glusterfs type is no longer supported.\n+optional",
    }),
  ),
  hostPath: Schema.optionalKey(
    V1HostPathVolumeSourceSchema.annotate({
      description:
        'hostPath represents a pre-existing file or directory on the host\nmachine that is directly exposed to the container. This is generally\nused for system agents or other privileged things that are allowed\nto see the host machine. Most containers will NOT need this.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#hostpath\n---\nTODO(jonesdl) We need to restrict who can use host directory mounts and who can/can not\nmount host directories as read/write.\n+optional',
    }),
  ),
  image: Schema.optionalKey(
    V1ImageVolumeSourceSchema.annotate({
      description:
        "image represents an OCI object (a container image or artifact) pulled and mounted on the kubelet's host machine.\nThe volume is resolved at pod startup depending on which PullPolicy value is provided:\n\n- Always: the kubelet always attempts to pull the reference. Container creation will fail If the pull fails.\n- Never: the kubelet never pulls the reference and only uses a local image or artifact. Container creation will fail if the reference isn't present.\n- IfNotPresent: the kubelet pulls if the reference isn't already present on disk. Container creation will fail if the reference isn't present and the pull fails.\n\nThe volume gets re-resolved if the pod gets deleted and recreated, which means that new remote content will become available on pod recreation.\nA failure to resolve or pull the image during pod startup will block containers from starting and may add significant latency. Failures will be retried using normal volume backoff and will be reported on the pod reason and message.\nThe types of objects that may be mounted by this volume are defined by the container runtime implementation on a host machine and at minimum must include all valid types supported by the container image field.\nThe OCI object gets mounted in a single directory (spec.containers[*].volumeMounts.mountPath) by merging the manifest layers in the same way as for container images.\nThe volume will be mounted read-only (ro) and non-executable files (noexec).\nSub path mounts for containers are not supported (spec.containers[*].volumeMounts.subpath) before 1.33.\nThe field spec.securityContext.fsGroupChangePolicy has no effect on this volume type.\n+featureGate=ImageVolume\n+optional",
    }),
  ),
  iscsi: Schema.optionalKey(
    V1ISCSIVolumeSourceSchema.annotate({
      description:
        "iscsi represents an ISCSI Disk resource that is attached to a\nkubelet's host machine and then exposed to the pod.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes/#iscsi\n+optional",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'name of the volume.\nMust be a DNS_LABEL and unique within the pod.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
    }),
  ),
  nfs: Schema.optionalKey(
    V1NFSVolumeSourceSchema.annotate({
      description:
        "nfs represents an NFS mount on the host that shares a pod's lifetime\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#nfs\n+optional",
    }),
  ),
  persistentVolumeClaim: Schema.optionalKey(
    V1PersistentVolumeClaimVolumeSourceSchema.annotate({
      description:
        'persistentVolumeClaimVolumeSource represents a reference to a\nPersistentVolumeClaim in the same namespace.\nMore info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#persistentvolumeclaims\n+optional',
    }),
  ),
  photonPersistentDisk: Schema.optionalKey(
    V1PhotonPersistentDiskVolumeSourceSchema.annotate({
      description:
        'photonPersistentDisk represents a PhotonController persistent disk attached and mounted on kubelets host machine.\nDeprecated: PhotonPersistentDisk is deprecated and the in-tree photonPersistentDisk type is no longer supported.',
    }),
  ),
  portworxVolume: Schema.optionalKey(
    V1PortworxVolumeSourceSchema.annotate({
      description:
        'portworxVolume represents a portworx volume attached and mounted on kubelets host machine.\nDeprecated: PortworxVolume is deprecated. All operations for the in-tree portworxVolume type\nare redirected to the pxd.portworx.com CSI driver when the CSIMigrationPortworx feature-gate\nis on.\n+optional',
    }),
  ),
  projected: Schema.optionalKey(
    V1ProjectedVolumeSourceSchema.annotate({
      description: 'projected items for all in one resources secrets, configmaps, and downward API',
    }),
  ),
  quobyte: Schema.optionalKey(
    V1QuobyteVolumeSourceSchema.annotate({
      description:
        "quobyte represents a Quobyte mount on the host that shares a pod's lifetime.\nDeprecated: Quobyte is deprecated and the in-tree quobyte type is no longer supported.\n+optional",
    }),
  ),
  rbd: Schema.optionalKey(
    V1RBDVolumeSourceSchema.annotate({
      description:
        "rbd represents a Rados Block Device mount on the host that shares a pod's lifetime.\nDeprecated: RBD is deprecated and the in-tree rbd type is no longer supported.\n+optional",
    }),
  ),
  scaleIO: Schema.optionalKey(
    V1ScaleIOVolumeSourceSchema.annotate({
      description:
        'scaleIO represents a ScaleIO persistent volume attached and mounted on Kubernetes nodes.\nDeprecated: ScaleIO is deprecated and the in-tree scaleIO type is no longer supported.\n+optional',
    }),
  ),
  secret: Schema.optionalKey(
    V1SecretVolumeSourceSchema.annotate({
      description:
        'secret represents a secret that should populate this volume.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#secret\n+optional',
    }),
  ),
  storageos: Schema.optionalKey(
    V1StorageOSVolumeSourceSchema.annotate({
      description:
        'storageOS represents a StorageOS volume attached and mounted on Kubernetes nodes.\nDeprecated: StorageOS is deprecated and the in-tree storageos type is no longer supported.\n+optional',
    }),
  ),
  vsphereVolume: Schema.optionalKey(
    V1VsphereVirtualDiskVolumeSourceSchema.annotate({
      description:
        'vsphereVolume represents a vSphere volume attached and mounted on kubelets host machine.\nDeprecated: VsphereVolume is deprecated. All operations for the in-tree vsphereVolume type\nare redirected to the csi.vsphere.vmware.com CSI driver.\n+optional',
    }),
  ),
})

export type V1Volume = Schema.Schema.Type<typeof V1VolumeSchema>

export const V1WorkloadReferenceSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Name defines the name of the Workload object this Pod belongs to.\nWorkload must be in the same namespace as the Pod.\nIf it doesn't match any existing Workload, the Pod will remain unschedulable\nuntil a Workload object is created and observed by the kube-scheduler.\nIt must be a DNS subdomain.\n\n+required",
    }),
  ),
  podGroup: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "PodGroup is the name of the PodGroup within the Workload that this Pod\nbelongs to. If it doesn't match any existing PodGroup within the Workload,\nthe Pod will remain unschedulable until the Workload object is recreated\nand observed by the kube-scheduler. It must be a DNS label.\n\n+required",
    }),
  ),
  podGroupReplicaKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'PodGroupReplicaKey specifies the replica key of the PodGroup to which this\nPod belongs. It is used to distinguish pods belonging to different replicas\nof the same pod group. The pod group policy is applied separately to each replica.\nWhen set, it must be a DNS label.\n\n+optional',
    }),
  ),
})

export type V1WorkloadReference = Schema.Schema.Type<typeof V1WorkloadReferenceSchema>

export const V1PodSpecSchema = Schema.Struct({
  activeDeadlineSeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Optional duration in seconds the pod may be active on the node relative to\nStartTime before the system will actively try to mark it failed and kill associated containers.\nValue must be a positive integer.\n+optional',
    }),
  ),
  affinity: Schema.optionalKey(
    V1AffinitySchema.annotate({
      description: "If specified, the pod's scheduling constraints\n+optional",
    }),
  ),
  automountServiceAccountToken: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'AutomountServiceAccountToken indicates whether a service account token should be automatically mounted.\n+optional',
    }),
  ),
  containers: Schema.optionalKey(
    Schema.Array(V1ContainerSchema).annotate({
      description:
        'List of containers belonging to the pod.\nContainers cannot currently be added or removed.\nThere must be at least one container in a Pod.\nCannot be updated.\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name',
    }),
  ),
  dnsConfig: Schema.optionalKey(
    V1PodDNSConfigSchema.annotate({
      description:
        'Specifies the DNS parameters of a pod.\nParameters specified here will be merged to the generated DNS\nconfiguration based on DNSPolicy.\n+optional',
    }),
  ),
  dnsPolicy: Schema.optionalKey(
    V1DNSPolicySchema.annotate({
      description:
        "Set DNS policy for the pod.\nDefaults to \"ClusterFirst\".\nValid values are 'ClusterFirstWithHostNet', 'ClusterFirst', 'Default' or 'None'.\nDNS parameters given in DNSConfig will be merged with the policy selected with DNSPolicy.\nTo have DNS options set along with hostNetwork, you have to specify DNS policy\nexplicitly to 'ClusterFirstWithHostNet'.\n+optional",
    }),
  ),
  enableServiceLinks: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "EnableServiceLinks indicates whether information about services should be injected into pod's\nenvironment variables, matching the syntax of Docker links.\nOptional: Defaults to true.\n+optional",
    }),
  ),
  ephemeralContainers: Schema.optionalKey(
    Schema.Array(V1EphemeralContainerSchema).annotate({
      description:
        "List of ephemeral containers run in this pod. Ephemeral containers may be run in an existing\npod to perform user-initiated actions such as debugging. This list cannot be specified when\ncreating a pod, and it cannot be modified by updating the pod spec. In order to add an\nephemeral container to an existing pod, use the pod's ephemeralcontainers subresource.\n+optional\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name",
    }),
  ),
  hostAliases: Schema.optionalKey(
    Schema.Array(V1HostAliasSchema).annotate({
      description:
        "HostAliases is an optional list of hosts and IPs that will be injected into the pod's hosts\nfile if specified.\n+optional\n+patchMergeKey=ip\n+patchStrategy=merge\n+listType=map\n+listMapKey=ip",
    }),
  ),
  hostIPC: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Use the host's ipc namespace.\nOptional: Default to false.\n+k8s:conversion-gen=false\n+optional",
    }),
  ),
  hostNetwork: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Host networking requested for this pod. Use the host's network namespace.\nWhen using HostNetwork you should specify ports so the scheduler is aware.\nWhen `hostNetwork` is true, specified `hostPort` fields in port definitions must match `containerPort`,\nand unspecified `hostPort` fields in port definitions are defaulted to match `containerPort`.\nDefault to false.\n+k8s:conversion-gen=false\n+optional",
    }),
  ),
  hostPID: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Use the host's pid namespace.\nOptional: Default to false.\n+k8s:conversion-gen=false\n+optional",
    }),
  ),
  hostUsers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Use the host's user namespace.\nOptional: Default to true.\nIf set to true or not present, the pod will be run in the host user namespace, useful\nfor when the pod needs a feature only available to the host user namespace, such as\nloading a kernel module with CAP_SYS_MODULE.\nWhen set to false, a new userns is created for the pod. Setting false is useful for\nmitigating container breakout vulnerabilities even allowing users to run their\ncontainers as root without actually having root privileges on the host.\nThis field is alpha-level and is only honored by servers that enable the UserNamespacesSupport feature.\n+k8s:conversion-gen=false\n+optional",
    }),
  ),
  hostname: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the hostname of the Pod\nIf not specified, the pod's hostname will be set to a system-defined value.\n+optional",
    }),
  ),
  hostnameOverride: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "HostnameOverride specifies an explicit override for the pod's hostname as perceived by the pod.\nThis field only specifies the pod's hostname and does not affect its DNS records.\nWhen this field is set to a non-empty string:\n- It takes precedence over the values set in `hostname` and `subdomain`.\n- The Pod's hostname will be set to this value.\n- `setHostnameAsFQDN` must be nil or set to false.\n- `hostNetwork` must be set to false.\n\nThis field must be a valid DNS subdomain as defined in RFC 1123 and contain at most 64 characters.\nRequires the HostnameOverride feature gate to be enabled.\n\n+featureGate=HostnameOverride\n+optional",
    }),
  ),
  imagePullSecrets: Schema.optionalKey(
    Schema.Array(K8sIoApiCoreV1LocalObjectReferenceSchema).annotate({
      description:
        'ImagePullSecrets is an optional list of references to secrets in the same namespace to use for pulling any of the images used by this PodSpec.\nIf specified, these secrets will be passed to individual puller implementations for them to use.\nMore info: https://kubernetes.io/docs/concepts/containers/images#specifying-imagepullsecrets-on-a-pod\n+optional\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name',
    }),
  ),
  initContainers: Schema.optionalKey(
    Schema.Array(V1ContainerSchema).annotate({
      description:
        'List of initialization containers belonging to the pod.\nInit containers are executed in order prior to containers being started. If any\ninit container fails, the pod is considered to have failed and is handled according\nto its restartPolicy. The name for an init container or normal container must be\nunique among all containers.\nInit containers may not have Lifecycle actions, Readiness probes, Liveness probes, or Startup probes.\nThe resourceRequirements of an init container are taken into account during scheduling\nby finding the highest request/limit for each resource type, and then using the max of\nthat value or the sum of the normal containers. Limits are applied to init containers\nin a similar fashion.\nInit containers cannot currently be added or removed.\nCannot be updated.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/init-containers/\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name',
    }),
  ),
  nodeName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'NodeName indicates in which node this pod is scheduled.\nIf empty, this pod is a candidate for scheduling by the scheduler defined in schedulerName.\nOnce this field is set, the kubelet for this node becomes responsible for the lifecycle of this pod.\nThis field should not be used to express a desire for the pod to be scheduled on a specific node.\nhttps://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#nodename\n+optional',
    }),
  ),
  nodeSelector: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        "NodeSelector is a selector which must be true for the pod to fit on a node.\nSelector which must match a node's labels for the pod to be scheduled on that node.\nMore info: https://kubernetes.io/docs/concepts/configuration/assign-pod-node/\n+optional\n+mapType=atomic",
    }),
  ),
  os: Schema.optionalKey(
    V1PodOSSchema.annotate({
      description:
        'Specifies the OS of the containers in the pod.\nSome pod and container fields are restricted if this is set.\n\nIf the OS field is set to linux, the following fields must be unset:\n-securityContext.windowsOptions\n\nIf the OS field is set to windows, following fields must be unset:\n- spec.hostPID\n- spec.hostIPC\n- spec.hostUsers\n- spec.resources\n- spec.securityContext.appArmorProfile\n- spec.securityContext.seLinuxOptions\n- spec.securityContext.seccompProfile\n- spec.securityContext.fsGroup\n- spec.securityContext.fsGroupChangePolicy\n- spec.securityContext.sysctls\n- spec.shareProcessNamespace\n- spec.securityContext.runAsUser\n- spec.securityContext.runAsGroup\n- spec.securityContext.supplementalGroups\n- spec.securityContext.supplementalGroupsPolicy\n- spec.containers[*].securityContext.appArmorProfile\n- spec.containers[*].securityContext.seLinuxOptions\n- spec.containers[*].securityContext.seccompProfile\n- spec.containers[*].securityContext.capabilities\n- spec.containers[*].securityContext.readOnlyRootFilesystem\n- spec.containers[*].securityContext.privileged\n- spec.containers[*].securityContext.allowPrivilegeEscalation\n- spec.containers[*].securityContext.procMount\n- spec.containers[*].securityContext.runAsUser\n- spec.containers[*].securityContext.runAsGroup\n+optional',
    }),
  ),
  overhead: Schema.optionalKey(
    V1ResourceListSchema.annotate({
      description:
        'Overhead represents the resource overhead associated with running a pod for a given RuntimeClass.\nThis field will be autopopulated at admission time by the RuntimeClass admission controller. If\nthe RuntimeClass admission controller is enabled, overhead must not be set in Pod create requests.\nThe RuntimeClass admission controller will reject Pod create requests which have the overhead already\nset. If RuntimeClass is configured and selected in the PodSpec, Overhead will be set to the value\ndefined in the corresponding RuntimeClass, otherwise it will remain unset and treated as zero.\nMore info: https://git.k8s.io/enhancements/keps/sig-node/688-pod-overhead/README.md\n+optional',
    }),
  ),
  preemptionPolicy: Schema.optionalKey(
    V1PreemptionPolicySchema.annotate({
      description:
        'PreemptionPolicy is the Policy for preempting pods with lower priority.\nOne of Never, PreemptLowerPriority.\nDefaults to PreemptLowerPriority if unset.\n+optional',
    }),
  ),
  priority: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The priority value. Various system components use this field to find the\npriority of the pod. When Priority Admission Controller is enabled, it\nprevents users from setting this field. The admission controller populates\nthis field from PriorityClassName.\nThe higher the value, the higher the priority.\n+optional',
    }),
  ),
  priorityClassName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If specified, indicates the pod\'s priority. "system-node-critical" and\n"system-cluster-critical" are two special keywords which indicate the\nhighest priorities with the former being the highest priority. Any other\nname must be defined by creating a PriorityClass object with that name.\nIf not specified, the pod priority will be default or zero if there is no\ndefault.\n+optional',
    }),
  ),
  readinessGates: Schema.optionalKey(
    Schema.Array(V1PodReadinessGateSchema).annotate({
      description:
        'If specified, all readiness gates will be evaluated for pod readiness.\nA pod is ready when all its containers are ready AND\nall conditions specified in the readiness gates have status equal to "True"\nMore info: https://git.k8s.io/enhancements/keps/sig-network/580-pod-readiness-gates\n+optional\n+listType=atomic',
    }),
  ),
  resourceClaims: Schema.optionalKey(
    Schema.Array(V1PodResourceClaimSchema).annotate({
      description:
        'ResourceClaims defines which ResourceClaims must be allocated\nand reserved before the Pod is allowed to start. The resources\nwill be made available to those containers which consume them\nby name.\n\nThis is a stable field but requires that the\nDynamicResourceAllocation feature gate is enabled.\n\nThis field is immutable.\n\n+patchMergeKey=name\n+patchStrategy=merge,retainKeys\n+listType=map\n+listMapKey=name\n+featureGate=DynamicResourceAllocation\n+optional',
    }),
  ),
  resources: Schema.optionalKey(
    V1ResourceRequirementsSchema.annotate({
      description:
        'Resources is the total amount of CPU and Memory resources required by all\ncontainers in the pod. It supports specifying Requests and Limits for\n"cpu", "memory" and "hugepages-" resource names only. ResourceClaims are not supported.\n\nThis field enables fine-grained control over resource allocation for the\nentire pod, allowing resource sharing among containers in a pod.\nTODO: For beta graduation, expand this comment with a detailed explanation.\n\nThis is an alpha field and requires enabling the PodLevelResources feature\ngate.\n\n+featureGate=PodLevelResources\n+optional',
    }),
  ),
  restartPolicy: Schema.optionalKey(
    V1RestartPolicySchema.annotate({
      description:
        'Restart policy for all containers within the pod.\nOne of Always, OnFailure, Never. In some contexts, only a subset of those values may be permitted.\nDefault to Always.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/#restart-policy\n+optional',
    }),
  ),
  runtimeClassName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'RuntimeClassName refers to a RuntimeClass object in the node.k8s.io group, which should be used\nto run this pod.  If no RuntimeClass resource matches the named class, the pod will not be run.\nIf unset or empty, the "legacy" RuntimeClass will be used, which is an implicit class with an\nempty definition that uses the default runtime handler.\nMore info: https://git.k8s.io/enhancements/keps/sig-node/585-runtime-class\n+optional',
    }),
  ),
  schedulerName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If specified, the pod will be dispatched by specified scheduler.\nIf not specified, the pod will be dispatched by default scheduler.\n+optional',
    }),
  ),
  schedulingGates: Schema.optionalKey(
    Schema.Array(V1PodSchedulingGateSchema).annotate({
      description:
        'SchedulingGates is an opaque list of values that if specified will block scheduling the pod.\nIf schedulingGates is not empty, the pod will stay in the SchedulingGated state and the\nscheduler will not attempt to schedule the pod.\n\nSchedulingGates can only be set at pod creation time, and be removed only afterwards.\n\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name\n+optional',
    }),
  ),
  securityContext: Schema.optionalKey(
    V1PodSecurityContextSchema.annotate({
      description:
        'SecurityContext holds pod-level security attributes and common container settings.\nOptional: Defaults to empty.  See type description for default values of each field.\n+optional',
    }),
  ),
  serviceAccount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'DeprecatedServiceAccount is a deprecated alias for ServiceAccountName.\nDeprecated: Use serviceAccountName instead.\n+k8s:conversion-gen=false\n+optional',
    }),
  ),
  serviceAccountName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ServiceAccountName is the name of the ServiceAccount to use to run this pod.\nMore info: https://kubernetes.io/docs/tasks/configure-pod-container/configure-service-account/\n+optional',
    }),
  ),
  setHostnameAsFQDN: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If true the pod's hostname will be configured as the pod's FQDN, rather than the leaf name (the default).\nIn Linux containers, this means setting the FQDN in the hostname field of the kernel (the nodename field of struct utsname).\nIn Windows containers, this means setting the registry value of hostname for the registry key HKEY_LOCAL_MACHINE\\\\SYSTEM\\\\CurrentControlSet\\\\Services\\\\Tcpip\\\\Parameters to FQDN.\nIf a pod does not have FQDN, this has no effect.\nDefault to false.\n+optional",
    }),
  ),
  shareProcessNamespace: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Share a single process namespace between all of the containers in a pod.\nWhen this is set containers will be able to view and signal processes from other containers\nin the same pod, and the first process in each container will not be assigned PID 1.\nHostPID and ShareProcessNamespace cannot both be set.\nOptional: Default to false.\n+k8s:conversion-gen=false\n+optional',
    }),
  ),
  subdomain: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If specified, the fully qualified Pod hostname will be "<hostname>.<subdomain>.<pod namespace>.svc.<cluster domain>".\nIf not specified, the pod will not have a domainname at all.\n+optional',
    }),
  ),
  terminationGracePeriodSeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Optional duration in seconds the pod needs to terminate gracefully. May be decreased in delete request.\nValue must be non-negative integer. The value zero indicates stop immediately via\nthe kill signal (no opportunity to shut down).\nIf this value is nil, the default grace period will be used instead.\nThe grace period is the duration in seconds after the processes running in the pod are sent\na termination signal and the time when the processes are forcibly halted with a kill signal.\nSet this value longer than the expected cleanup time for your process.\nDefaults to 30 seconds.\n+optional',
    }),
  ),
  tolerations: Schema.optionalKey(
    Schema.Array(V1TolerationSchema).annotate({
      description: "If specified, the pod's tolerations.\n+optional\n+listType=atomic",
    }),
  ),
  topologySpreadConstraints: Schema.optionalKey(
    Schema.Array(V1TopologySpreadConstraintSchema).annotate({
      description:
        'TopologySpreadConstraints describes how a group of pods ought to spread across topology\ndomains. Scheduler will schedule pods in a way which abides by the constraints.\nAll topologySpreadConstraints are ANDed.\n+optional\n+patchMergeKey=topologyKey\n+patchStrategy=merge\n+listType=map\n+listMapKey=topologyKey\n+listMapKey=whenUnsatisfiable',
    }),
  ),
  volumes: Schema.optionalKey(
    Schema.Array(V1VolumeSchema).annotate({
      description:
        'List of volumes that can be mounted by containers belonging to the pod.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes\n+optional\n+patchMergeKey=name\n+patchStrategy=merge,retainKeys\n+listType=map\n+listMapKey=name',
    }),
  ),
  workloadRef: Schema.optionalKey(
    V1WorkloadReferenceSchema.annotate({
      description:
        'WorkloadRef provides a reference to the Workload object that this Pod belongs to.\nThis field is used by the scheduler to identify the PodGroup and apply the\ncorrect group scheduling policies. The Workload object referenced\nby this field may not exist at the time the Pod is created.\nThis field is immutable, but a Workload object with the same name\nmay be recreated with different policies. Doing this during pod scheduling\nmay result in the placement not conforming to the expected policies.\n\n+featureGate=GenericWorkload\n+optional',
    }),
  ),
})

export type V1PodSpec = Schema.Schema.Type<typeof V1PodSpecSchema>

export const V1PodTemplateSpecSchema = Schema.Struct({
  metadata: Schema.optionalKey(
    V1ObjectMetaSchema.annotate({
      description:
        "Standard object's metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional",
    }),
  ),
  spec: Schema.optionalKey(
    V1PodSpecSchema.annotate({
      description:
        'Specification of the desired behavior of the pod.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
    }),
  ),
})

export type V1PodTemplateSpec = Schema.Schema.Type<typeof V1PodTemplateSpecSchema>

export const V1DeploymentSpecSchema = Schema.Struct({
  minReadySeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Minimum number of seconds for which a newly created pod should be ready\nwithout any of its container crashing, for it to be considered available.\nDefaults to 0 (pod will be considered available as soon as it is ready)\n+optional',
    }),
  ),
  paused: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates that the deployment is paused.\n+optional' }),
  ),
  progressDeadlineSeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The maximum time in seconds for a deployment to make progress before it\nis considered to be failed. The deployment controller will continue to\nprocess failed deployments and a condition with a ProgressDeadlineExceeded\nreason will be surfaced in the deployment status. Note that progress will\nnot be estimated during the time a deployment is paused. Defaults to 600s.',
    }),
  ),
  replicas: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Number of desired pods. This is a pointer to distinguish between explicit\nzero and not specified. Defaults to 1.\n+optional',
    }),
  ),
  revisionHistoryLimit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The number of old ReplicaSets to retain to allow rollback.\nThis is a pointer to distinguish between explicit zero and not specified.\nDefaults to 10.\n+optional',
    }),
  ),
  selector: Schema.optionalKey(
    V1LabelSelectorSchema.annotate({
      description:
        "Label selector for pods. Existing ReplicaSets whose pods are\nselected by this will be the ones affected by this deployment.\nIt must match the pod template's labels.",
    }),
  ),
  strategy: Schema.optionalKey(
    V1DeploymentStrategySchema.annotate({
      description:
        'The deployment strategy to use to replace existing pods with new ones.\n+optional\n+patchStrategy=retainKeys',
    }),
  ),
  template: Schema.optionalKey(
    V1PodTemplateSpecSchema.annotate({
      description:
        'Template describes the pods that will be created.\nThe only allowed template.spec.restartPolicy value is "Always".',
    }),
  ),
})

export type V1DeploymentSpec = Schema.Schema.Type<typeof V1DeploymentSpecSchema>

export const V1DeploymentConditionTypeSchema = Schema.Literals([
  'Available',
  'Progressing',
  'ReplicaFailure',
])

export type V1DeploymentConditionType = Schema.Schema.Type<typeof V1DeploymentConditionTypeSchema>

export const V1DeploymentConditionSchema = Schema.Struct({
  lastTransitionTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Last time the condition transitioned from one status to another.',
    }),
  ),
  lastUpdateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The last time this condition was updated.' }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human readable message indicating details about the transition.',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({ description: "The reason for the condition's last transition." }),
  ),
  status: Schema.optionalKey(
    K8sIoApiCoreV1ConditionStatusSchema.annotate({
      description: 'Status of the condition, one of True, False, Unknown.',
    }),
  ),
  type: Schema.optionalKey(
    V1DeploymentConditionTypeSchema.annotate({ description: 'Type of deployment condition.' }),
  ),
})

export type V1DeploymentCondition = Schema.Schema.Type<typeof V1DeploymentConditionSchema>

export const V1DeploymentStatusSchema = Schema.Struct({
  availableReplicas: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of available non-terminating pods (ready for at least minReadySeconds) targeted by this deployment.\n+optional',
    }),
  ),
  collisionCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Count of hash collisions for the Deployment. The Deployment controller uses this\nfield as a collision avoidance mechanism when it needs to create the name for the\nnewest ReplicaSet.\n+optional',
    }),
  ),
  conditions: Schema.optionalKey(
    Schema.Array(V1DeploymentConditionSchema).annotate({
      description:
        "Represents the latest available observations of a deployment's current state.\n+patchMergeKey=type\n+patchStrategy=merge\n+listType=map\n+listMapKey=type",
    }),
  ),
  observedGeneration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The generation observed by the deployment controller.\n+optional',
    }),
  ),
  readyReplicas: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of non-terminating pods targeted by this Deployment with a Ready Condition.\n+optional',
    }),
  ),
  replicas: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of non-terminating pods targeted by this deployment (their labels match the selector).\n+optional',
    }),
  ),
  terminatingReplicas: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of terminating pods targeted by this deployment. Terminating pods have a non-null\n.metadata.deletionTimestamp and have not yet reached the Failed or Succeeded .status.phase.\n\nThis is a beta field and requires enabling DeploymentReplicaSetTerminatingReplicas feature (enabled by default).\n+optional',
    }),
  ),
  unavailableReplicas: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of unavailable pods targeted by this deployment. This is the total number of\npods that are still required for the deployment to have 100% available capacity. They may\neither be pods that are running but not yet available or pods that still have not been created.\n+optional',
    }),
  ),
  updatedReplicas: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of non-terminating pods targeted by this deployment that have the desired template spec.\n+optional',
    }),
  ),
})

export type V1DeploymentStatus = Schema.Schema.Type<typeof V1DeploymentStatusSchema>

export const V1DeploymentSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    }),
  ),
  metadata: Schema.optionalKey(
    V1ObjectMetaSchema.annotate({
      description:
        "Standard object's metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional",
    }),
  ),
  spec: Schema.optionalKey(
    V1DeploymentSpecSchema.annotate({
      description: 'Specification of the desired behavior of the Deployment.\n+optional',
    }),
  ),
  status: Schema.optionalKey(
    V1DeploymentStatusSchema.annotate({
      description: 'Most recently observed status of the Deployment.\n+optional',
    }),
  ),
})

export type V1Deployment = Schema.Schema.Type<typeof V1DeploymentSchema>

export const V1ListMetaSchema = Schema.Struct({
  continue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'continue may be set if the user set a limit on the number of items returned, and indicates that\nthe server has more data available. The value is opaque and may be used to issue another request\nto the endpoint that served this list to retrieve the next set of available objects. Continuing a\nconsistent list may not be possible if the server configuration has changed or more than a few\nminutes have passed. The resourceVersion field returned when using this continue value will be\nidentical to the value in the first response, unless you have received this token from an error\nmessage.',
    }),
  ),
  remainingItemCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'remainingItemCount is the number of subsequent items in the list which are not included in this\nlist response. If the list request contained label or field selectors, then the number of\nremaining items is unknown and the field will be left unset and omitted during serialization.\nIf the list is complete (either because it is not chunking or because this is the last chunk),\nthen there are no more remaining items and this field will be left unset and omitted during\nserialization.\nServers older than v1.15 do not set this field.\nThe intended use of the remainingItemCount is *estimating* the size of a collection. Clients\nshould not rely on the remainingItemCount to be set or to be exact.\n+optional',
    }),
  ),
  resourceVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "String that identifies the server's internal version of this object that\ncan be used by clients to determine when objects have changed.\nValue must be treated as opaque by clients and passed unmodified back to the server.\nPopulated by the system.\nRead-only.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency\n+optional",
    }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated: selfLink is a legacy read-only field that is no longer populated by the system.\n+optional',
    }),
  ),
})

export type V1ListMeta = Schema.Schema.Type<typeof V1ListMetaSchema>

export const KubernetesKubernetesDeploymentListResponseSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(V1DeploymentSchema).annotate({ description: 'Items is the list of Deployments.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    }),
  ),
  metadata: Schema.optionalKey(
    V1ListMetaSchema.annotate({ description: 'Standard list metadata.\n+optional' }),
  ),
})

export type KubernetesKubernetesDeploymentListResponse = Schema.Schema.Type<
  typeof KubernetesKubernetesDeploymentListResponseSchema
>

export const KubernetesKubernetesDeploymentResponseSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    }),
  ),
  metadata: Schema.optionalKey(
    V1ObjectMetaSchema.annotate({
      description:
        "Standard object's metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional",
    }),
  ),
  spec: Schema.optionalKey(
    V1DeploymentSpecSchema.annotate({
      description: 'Specification of the desired behavior of the Deployment.\n+optional',
    }),
  ),
  status: Schema.optionalKey(
    V1DeploymentStatusSchema.annotate({
      description: 'Most recently observed status of the Deployment.\n+optional',
    }),
  ),
})

export type KubernetesKubernetesDeploymentResponse = Schema.Schema.Type<
  typeof KubernetesKubernetesDeploymentResponseSchema
>

export const V1ConfigMapNodeConfigSourceSchema = Schema.Struct({
  kubeletConfigKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'KubeletConfigKey declares which key of the referenced ConfigMap corresponds to the KubeletConfiguration structure\nThis field is required in all cases.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name is the metadata.name of the referenced ConfigMap.\nThis field is required in all cases.',
    }),
  ),
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Namespace is the metadata.namespace of the referenced ConfigMap.\nThis field is required in all cases.',
    }),
  ),
  resourceVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ResourceVersion is the metadata.ResourceVersion of the referenced ConfigMap.\nThis field is forbidden in Node.Spec, and required in Node.Status.\n+optional',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'UID is the metadata.UID of the referenced ConfigMap.\nThis field is forbidden in Node.Spec, and required in Node.Status.\n+optional',
    }),
  ),
})

export type V1ConfigMapNodeConfigSource = Schema.Schema.Type<
  typeof V1ConfigMapNodeConfigSourceSchema
>

export const V1NodeConfigSourceSchema = Schema.Struct({
  configMap: Schema.optionalKey(
    V1ConfigMapNodeConfigSourceSchema.annotate({
      description: "ConfigMap is a reference to a Node's ConfigMap",
    }),
  ),
})

export type V1NodeConfigSource = Schema.Schema.Type<typeof V1NodeConfigSourceSchema>

export const V1TaintSchema = Schema.Struct({
  effect: Schema.optionalKey(
    V1TaintEffectSchema.annotate({
      description:
        'Required. The effect of the taint on pods\nthat do not tolerate the taint.\nValid effects are NoSchedule, PreferNoSchedule and NoExecute.',
    }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The taint key to be applied to a node.' }),
  ),
  timeAdded: Schema.optionalKey(
    Schema.String.annotate({
      description: 'TimeAdded represents the time at which the taint was added.\n+optional',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The taint value corresponding to the taint key.\n+optional',
    }),
  ),
})

export type V1Taint = Schema.Schema.Type<typeof V1TaintSchema>

export const V1NodeSpecSchema = Schema.Struct({
  configSource: Schema.optionalKey(
    V1NodeConfigSourceSchema.annotate({
      description:
        "Deprecated: Previously used to specify the source of the node's configuration for the DynamicKubeletConfig feature. This feature is removed.\n+optional",
    }),
  ),
  externalID: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated. Not all kubelets will set this field. Remove field after 1.13.\nsee: https://issues.k8s.io/61966\n+optional',
    }),
  ),
  podCIDR: Schema.optionalKey(
    Schema.String.annotate({
      description: 'PodCIDR represents the pod IP range assigned to the node.\n+optional',
    }),
  ),
  podCIDRs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'podCIDRs represents the IP ranges assigned to the node for usage by Pods on that node. If this\nfield is specified, the 0th entry must match the podCIDR field. It may contain at most 1 value for\neach of IPv4 and IPv6.\n+optional\n+patchStrategy=merge\n+listType=set',
    }),
  ),
  providerID: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of the node assigned by the cloud provider in the format: <ProviderName>://<ProviderSpecificNodeID>\n+optional',
    }),
  ),
  taints: Schema.optionalKey(
    Schema.Array(V1TaintSchema).annotate({
      description: "If specified, the node's taints.\n+optional\n+listType=atomic",
    }),
  ),
  unschedulable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Unschedulable controls node schedulability of new pods. By default, node is schedulable.\nMore info: https://kubernetes.io/docs/concepts/nodes/node/#manual-node-administration\n+optional',
    }),
  ),
})

export type V1NodeSpec = Schema.Schema.Type<typeof V1NodeSpecSchema>

export const V1NodeAddressTypeSchema = Schema.Literals([
  'Hostname',
  'InternalIP',
  'ExternalIP',
  'InternalDNS',
  'ExternalDNS',
])

export type V1NodeAddressType = Schema.Schema.Type<typeof V1NodeAddressTypeSchema>

export const V1NodeAddressSchema = Schema.Struct({
  address: Schema.optionalKey(Schema.String.annotate({ description: 'The node address.' })),
  type: Schema.optionalKey(
    V1NodeAddressTypeSchema.annotate({
      description: 'Node address type, one of Hostname, ExternalIP or InternalIP.',
    }),
  ),
})

export type V1NodeAddress = Schema.Schema.Type<typeof V1NodeAddressSchema>

export const V1NodeConditionTypeSchema = Schema.Literals([
  'Ready',
  'MemoryPressure',
  'DiskPressure',
  'PIDPressure',
  'NetworkUnavailable',
])

export type V1NodeConditionType = Schema.Schema.Type<typeof V1NodeConditionTypeSchema>

export const V1NodeConditionSchema = Schema.Struct({
  lastHeartbeatTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Last time we got an update on a given condition.\n+optional',
    }),
  ),
  lastTransitionTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Last time the condition transit from one status to another.\n+optional',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human readable message indicating details about last transition.\n+optional',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description: "(brief) reason for the condition's last transition.\n+optional",
    }),
  ),
  status: Schema.optionalKey(
    K8sIoApiCoreV1ConditionStatusSchema.annotate({
      description: 'Status of the condition, one of True, False, Unknown.',
    }),
  ),
  type: Schema.optionalKey(
    V1NodeConditionTypeSchema.annotate({ description: 'Type of node condition.' }),
  ),
})

export type V1NodeCondition = Schema.Schema.Type<typeof V1NodeConditionSchema>

export const V1NodeConfigStatusSchema = Schema.Struct({
  active: Schema.optionalKey(
    V1NodeConfigSourceSchema.annotate({
      description:
        'Active reports the checkpointed config the node is actively using.\nActive will represent either the current version of the Assigned config,\nor the current LastKnownGood config, depending on whether attempting to use the\nAssigned config results in an error.\n+optional',
    }),
  ),
  assigned: Schema.optionalKey(
    V1NodeConfigSourceSchema.annotate({
      description:
        'Assigned reports the checkpointed config the node will try to use.\nWhen Node.Spec.ConfigSource is updated, the node checkpoints the associated\nconfig payload to local disk, along with a record indicating intended\nconfig. The node refers to this record to choose its config checkpoint, and\nreports this record in Assigned. Assigned only updates in the status after\nthe record has been checkpointed to disk. When the Kubelet is restarted,\nit tries to make the Assigned config the Active config by loading and\nvalidating the checkpointed payload identified by Assigned.\n+optional',
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Error describes any problems reconciling the Spec.ConfigSource to the Active config.\nErrors may occur, for example, attempting to checkpoint Spec.ConfigSource to the local Assigned\nrecord, attempting to checkpoint the payload associated with Spec.ConfigSource, attempting\nto load or validate the Assigned config, etc.\nErrors may occur at different points while syncing config. Earlier errors (e.g. download or\ncheckpointing errors) will not result in a rollback to LastKnownGood, and may resolve across\nKubelet retries. Later errors (e.g. loading or validating a checkpointed config) will result in\na rollback to LastKnownGood. In the latter case, it is usually possible to resolve the error\nby fixing the config assigned in Spec.ConfigSource.\nYou can find additional information for debugging by searching the error message in the Kubelet log.\nError is a human-readable description of the error state; machines can check whether or not Error\nis empty, but should not rely on the stability of the Error text across Kubelet versions.\n+optional',
    }),
  ),
  lastKnownGood: Schema.optionalKey(
    V1NodeConfigSourceSchema.annotate({
      description:
        "LastKnownGood reports the checkpointed config the node will fall back to\nwhen it encounters an error attempting to use the Assigned config.\nThe Assigned config becomes the LastKnownGood config when the node determines\nthat the Assigned config is stable and correct.\nThis is currently implemented as a 10-minute soak period starting when the local\nrecord of Assigned config is updated. If the Assigned config is Active at the end\nof this period, it becomes the LastKnownGood. Note that if Spec.ConfigSource is\nreset to nil (use local defaults), the LastKnownGood is also immediately reset to nil,\nbecause the local default config is always assumed good.\nYou should not make assumptions about the node's method of determining config stability\nand correctness, as this may change or become configurable in the future.\n+optional",
    }),
  ),
})

export type V1NodeConfigStatus = Schema.Schema.Type<typeof V1NodeConfigStatusSchema>

export const V1DaemonEndpointSchema = Schema.Struct({
  Port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Port number of the given endpoint.',
    }),
  ),
})

export type V1DaemonEndpoint = Schema.Schema.Type<typeof V1DaemonEndpointSchema>

export const V1NodeDaemonEndpointsSchema = Schema.Struct({
  kubeletEndpoint: Schema.optionalKey(
    V1DaemonEndpointSchema.annotate({
      description: 'Endpoint on which Kubelet is listening.\n+optional',
    }),
  ),
})

export type V1NodeDaemonEndpoints = Schema.Schema.Type<typeof V1NodeDaemonEndpointsSchema>

export const V1NodeFeaturesSchema = Schema.Struct({
  supplementalGroupsPolicy: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'SupplementalGroupsPolicy is set to true if the runtime supports SupplementalGroupsPolicy and ContainerUser.\n+optional',
    }),
  ),
})

export type V1NodeFeatures = Schema.Schema.Type<typeof V1NodeFeaturesSchema>

export const V1ContainerImageSchema = Schema.Struct({
  names: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Names by which this image is known.\ne.g. ["kubernetes.example/hyperkube:v1.0.7", "cloud-vendor.registry.example/cloud-vendor/hyperkube:v1.0.7"]\n+optional\n+listType=atomic',
    }),
  ),
  sizeBytes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The size of the image in bytes.\n+optional',
    }),
  ),
})

export type V1ContainerImage = Schema.Schema.Type<typeof V1ContainerImageSchema>

export const V1NodeSwapStatusSchema = Schema.Struct({
  capacity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total amount of swap memory in bytes.\n+optional',
    }),
  ),
})

export type V1NodeSwapStatus = Schema.Schema.Type<typeof V1NodeSwapStatusSchema>

export const V1NodeSystemInfoSchema = Schema.Struct({
  architecture: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Architecture reported by the node' }),
  ),
  bootID: Schema.optionalKey(
    Schema.String.annotate({ description: 'Boot ID reported by the node.' }),
  ),
  containerRuntimeVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ContainerRuntime Version reported by the node through runtime remote API (e.g. containerd://1.4.2).',
    }),
  ),
  kernelVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Kernel Version reported by the node from 'uname -r' (e.g. 3.16.0-0.bpo.4-amd64).",
    }),
  ),
  kubeProxyVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated: KubeProxy Version reported by the node.' }),
  ),
  kubeletVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'Kubelet Version reported by the node.' }),
  ),
  machineID: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'MachineID reported by the node. For unique machine identification\nin the cluster this field is preferred. Learn more from man(5)\nmachine-id: http://man7.org/linux/man-pages/man5/machine-id.5.html',
    }),
  ),
  operatingSystem: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Operating System reported by the node' }),
  ),
  osImage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OS Image reported by the node from /etc/os-release (e.g. Debian GNU/Linux 7 (wheezy)).',
    }),
  ),
  swap: Schema.optionalKey(
    V1NodeSwapStatusSchema.annotate({ description: 'Swap Info reported by the node.' }),
  ),
  systemUUID: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'SystemUUID reported by the node. For unique machine identification\nMachineID is preferred. This field is specific to Red Hat hosts\nhttps://access.redhat.com/documentation/en-us/red_hat_subscription_management/1/html/rhsm/uuid',
    }),
  ),
})

export type V1NodeSystemInfo = Schema.Schema.Type<typeof V1NodeSystemInfoSchema>

export const V1NodePhaseSchema = Schema.Literals(['Pending', 'Running', 'Terminated'])

export type V1NodePhase = Schema.Schema.Type<typeof V1NodePhaseSchema>

export const V1NodeRuntimeHandlerFeaturesSchema = Schema.Struct({
  recursiveReadOnlyMounts: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'RecursiveReadOnlyMounts is set to true if the runtime handler supports RecursiveReadOnlyMounts.\n+optional',
    }),
  ),
  userNamespaces: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'UserNamespaces is set to true if the runtime handler supports UserNamespaces, including for volumes.\n+featureGate=UserNamespacesSupport\n+optional',
    }),
  ),
})

export type V1NodeRuntimeHandlerFeatures = Schema.Schema.Type<
  typeof V1NodeRuntimeHandlerFeaturesSchema
>

export const V1NodeRuntimeHandlerSchema = Schema.Struct({
  features: Schema.optionalKey(
    V1NodeRuntimeHandlerFeaturesSchema.annotate({ description: 'Supported features.\n+optional' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Runtime handler name.\nEmpty for the default runtime handler.\n+optional',
    }),
  ),
})

export type V1NodeRuntimeHandler = Schema.Schema.Type<typeof V1NodeRuntimeHandlerSchema>

export const V1AttachedVolumeSchema = Schema.Struct({
  devicePath: Schema.optionalKey(
    Schema.String.annotate({
      description: 'DevicePath represents the device path where the volume should be available',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the attached volume' })),
})

export type V1AttachedVolume = Schema.Schema.Type<typeof V1AttachedVolumeSchema>

export const V1NodeStatusSchema = Schema.Struct({
  addresses: Schema.optionalKey(
    Schema.Array(V1NodeAddressSchema).annotate({
      description:
        "List of addresses reachable to the node.\nQueried from cloud provider, if available.\nMore info: https://kubernetes.io/docs/reference/node/node-status/#addresses\nNote: This field is declared as mergeable, but the merge key is not sufficiently\nunique, which can cause data corruption when it is merged. Callers should instead\nuse a full-replacement patch. See https://pr.k8s.io/79391 for an example.\nConsumers should assume that addresses can change during the\nlifetime of a Node. However, there are some exceptions where this may not\nbe possible, such as Pods that inherit a Node's address in its own status or\nconsumers of the downward API (status.hostIP).\n+optional\n+patchMergeKey=type\n+patchStrategy=merge\n+listType=map\n+listMapKey=type",
    }),
  ),
  allocatable: Schema.optionalKey(
    V1ResourceListSchema.annotate({
      description:
        'Allocatable represents the resources of a node that are available for scheduling.\nDefaults to Capacity.\n+optional',
    }),
  ),
  capacity: Schema.optionalKey(
    V1ResourceListSchema.annotate({
      description:
        'Capacity represents the total resources of a node.\nMore info: https://kubernetes.io/docs/reference/node/node-status/#capacity\n+optional',
    }),
  ),
  conditions: Schema.optionalKey(
    Schema.Array(V1NodeConditionSchema).annotate({
      description:
        'Conditions is an array of current observed node conditions.\nMore info: https://kubernetes.io/docs/reference/node/node-status/#condition\n+optional\n+patchMergeKey=type\n+patchStrategy=merge\n+listType=map\n+listMapKey=type',
    }),
  ),
  config: Schema.optionalKey(
    V1NodeConfigStatusSchema.annotate({
      description:
        'Status of the config assigned to the node via the dynamic Kubelet config feature.\n+optional',
    }),
  ),
  daemonEndpoints: Schema.optionalKey(
    V1NodeDaemonEndpointsSchema.annotate({
      description: 'Endpoints of daemons running on the Node.\n+optional',
    }),
  ),
  declaredFeatures: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'DeclaredFeatures represents the features related to feature gates that are declared by the node.\n+featureGate=NodeDeclaredFeatures\n+optional\n+listType=atomic',
    }),
  ),
  features: Schema.optionalKey(
    V1NodeFeaturesSchema.annotate({
      description:
        'Features describes the set of features implemented by the CRI implementation.\n+featureGate=SupplementalGroupsPolicy\n+optional',
    }),
  ),
  images: Schema.optionalKey(
    Schema.Array(V1ContainerImageSchema).annotate({
      description: 'List of container images on this node\n+optional\n+listType=atomic',
    }),
  ),
  nodeInfo: Schema.optionalKey(
    V1NodeSystemInfoSchema.annotate({
      description:
        'Set of ids/uuids to uniquely identify the node.\nMore info: https://kubernetes.io/docs/reference/node/node-status/#info\n+optional',
    }),
  ),
  phase: Schema.optionalKey(
    V1NodePhaseSchema.annotate({
      description:
        'NodePhase is the recently observed lifecycle phase of the node.\nMore info: https://kubernetes.io/docs/concepts/nodes/node/#phase\nThe field is never populated, and now is deprecated.\n+optional',
    }),
  ),
  runtimeHandlers: Schema.optionalKey(
    Schema.Array(V1NodeRuntimeHandlerSchema).annotate({
      description:
        'The available runtime handlers.\n+featureGate=UserNamespacesSupport\n+optional\n+listType=atomic',
    }),
  ),
  volumesAttached: Schema.optionalKey(
    Schema.Array(V1AttachedVolumeSchema).annotate({
      description: 'List of volumes that are attached to the node.\n+optional\n+listType=atomic',
    }),
  ),
  volumesInUse: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of attachable volumes in use (mounted) by the node.\n+optional\n+listType=atomic',
    }),
  ),
})

export type V1NodeStatus = Schema.Schema.Type<typeof V1NodeStatusSchema>

export const KubernetesKubernetesNodeResponseSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    }),
  ),
  metadata: Schema.optionalKey(
    V1ObjectMetaSchema.annotate({
      description:
        "Standard object's metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional",
    }),
  ),
  spec: Schema.optionalKey(
    V1NodeSpecSchema.annotate({
      description:
        'Spec defines the behavior of a node.\nhttps://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
    }),
  ),
  status: Schema.optionalKey(
    V1NodeStatusSchema.annotate({
      description:
        'Most recently observed status of the node.\nPopulated by the system.\nRead-only.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
    }),
  ),
})

export type KubernetesKubernetesNodeResponse = Schema.Schema.Type<
  typeof KubernetesKubernetesNodeResponseSchema
>

export const V1PodConditionSchema = Schema.Struct({
  lastProbeTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Last time we probed the condition.\n+optional' }),
  ),
  lastTransitionTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Last time the condition transitioned from one status to another.\n+optional',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human-readable message indicating details about last transition.\n+optional',
    }),
  ),
  observedGeneration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'If set, this represents the .metadata.generation that the pod condition was set based upon.\nThe PodObservedGenerationTracking feature gate must be enabled to use this field.\n+featureGate=PodObservedGenerationTracking\n+optional',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Unique, one-word, CamelCase reason for the condition's last transition.\n+optional",
    }),
  ),
  status: Schema.optionalKey(
    K8sIoApiCoreV1ConditionStatusSchema.annotate({
      description:
        'Status is the status of the condition.\nCan be True, False, Unknown.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-conditions',
    }),
  ),
  type: Schema.optionalKey(
    V1PodConditionTypeSchema.annotate({
      description:
        'Type is the type of the condition.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-conditions',
    }),
  ),
})

export type V1PodCondition = Schema.Schema.Type<typeof V1PodConditionSchema>

export const V1ResourceHealthStatusSchema = Schema.Literals(['Healthy', 'Unhealthy', 'Unknown'])

export type V1ResourceHealthStatus = Schema.Schema.Type<typeof V1ResourceHealthStatusSchema>

export const V1ResourceHealthSchema = Schema.Struct({
  health: Schema.optionalKey(
    V1ResourceHealthStatusSchema.annotate({
      description:
        "Health of the resource.\ncan be one of:\n - Healthy: operates as normal\n - Unhealthy: reported unhealthy. We consider this a temporary health issue\n              since we do not have a mechanism today to distinguish\n              temporary and permanent issues.\n - Unknown: The status cannot be determined.\n            For example, Device Plugin got unregistered and hasn't been re-registered since.\n\nIn future we may want to introduce the PermanentlyUnhealthy Status.",
    }),
  ),
  resourceID: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ResourceID is the unique identifier of the resource. See the ResourceID type for more information.',
    }),
  ),
})

export type V1ResourceHealth = Schema.Schema.Type<typeof V1ResourceHealthSchema>

export const V1ResourceStatusSchema = Schema.Struct({
  name: Schema.optionalKey(
    V1ResourceNameSchema.annotate({
      description:
        'Name of the resource. Must be unique within the pod and in case of non-DRA resource, match one of the resources from the pod spec.\nFor DRA resources, the value must be "claim:<claim_name>/<request>".\nWhen this status is reported about a container, the "claim_name" and "request" must match one of the claims of this container.\n+required',
    }),
  ),
  resources: Schema.optionalKey(
    Schema.Array(V1ResourceHealthSchema).annotate({
      description:
        'List of unique resources health. Each element in the list contains an unique resource ID and its health.\nAt a minimum, for the lifetime of a Pod, resource ID must uniquely identify the resource allocated to the Pod on the Node.\nIf other Pod on the same Node reports the status with the same resource ID, it must be the same resource they share.\nSee ResourceID type definition for a specific format it has in various use cases.\n+listType=map\n+listMapKey=resourceID',
    }),
  ),
})

export type V1ResourceStatus = Schema.Schema.Type<typeof V1ResourceStatusSchema>

export const V1ContainerStateRunningSchema = Schema.Struct({
  startedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time at which the container was last (re-)started\n+optional',
    }),
  ),
})

export type V1ContainerStateRunning = Schema.Schema.Type<typeof V1ContainerStateRunningSchema>

export const V1ContainerStateTerminatedSchema = Schema.Struct({
  containerID: Schema.optionalKey(
    Schema.String.annotate({
      description: "Container's ID in the format '<type>://<container_id>'\n+optional",
    }),
  ),
  exitCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Exit status from the last termination of the container',
    }),
  ),
  finishedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time at which the container last terminated\n+optional',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Message regarding the last termination of the container\n+optional',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description: '(brief) reason from the last termination of the container\n+optional',
    }),
  ),
  signal: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Signal from the last termination of the container\n+optional',
    }),
  ),
  startedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time at which previous execution of the container started\n+optional',
    }),
  ),
})

export type V1ContainerStateTerminated = Schema.Schema.Type<typeof V1ContainerStateTerminatedSchema>

export const V1ContainerStateWaitingSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Message regarding why the container is not yet running.\n+optional',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description: '(brief) reason the container is not yet running.\n+optional',
    }),
  ),
})

export type V1ContainerStateWaiting = Schema.Schema.Type<typeof V1ContainerStateWaitingSchema>

export const V1ContainerStateSchema = Schema.Struct({
  running: Schema.optionalKey(
    V1ContainerStateRunningSchema.annotate({
      description: 'Details about a running container\n+optional',
    }),
  ),
  terminated: Schema.optionalKey(
    V1ContainerStateTerminatedSchema.annotate({
      description: 'Details about a terminated container\n+optional',
    }),
  ),
  waiting: Schema.optionalKey(
    V1ContainerStateWaitingSchema.annotate({
      description: 'Details about a waiting container\n+optional',
    }),
  ),
})

export type V1ContainerState = Schema.Schema.Type<typeof V1ContainerStateSchema>

export const V1LinuxContainerUserSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'GID is the primary gid initially attached to the first process in the container',
    }),
  ),
  supplementalGroups: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'SupplementalGroups are the supplemental groups initially attached to the first process in the container\n+optional\n+listType=atomic',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'UID is the primary uid initially attached to the first process in the container',
    }),
  ),
})

export type V1LinuxContainerUser = Schema.Schema.Type<typeof V1LinuxContainerUserSchema>

export const V1ContainerUserSchema = Schema.Struct({
  linux: Schema.optionalKey(
    V1LinuxContainerUserSchema.annotate({
      description:
        'Linux holds user identity information initially attached to the first process of the containers in Linux.\nNote that the actual running identity can be changed if the process has enough privilege to do so.\n+optional',
    }),
  ),
})

export type V1ContainerUser = Schema.Schema.Type<typeof V1ContainerUserSchema>

export const V1VolumeMountStatusSchema = Schema.Struct({
  mountPath: Schema.optionalKey(
    Schema.String.annotate({ description: 'MountPath corresponds to the original VolumeMount.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name corresponds to the name of the original VolumeMount.',
    }),
  ),
  readOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'ReadOnly corresponds to the original VolumeMount.\n+optional',
    }),
  ),
  recursiveReadOnly: Schema.optionalKey(
    V1RecursiveReadOnlyModeSchema.annotate({
      description:
        'RecursiveReadOnly must be set to Disabled, Enabled, or unspecified (for non-readonly mounts).\nAn IfPossible value in the original VolumeMount must be translated to Disabled or Enabled,\ndepending on the mount result.\n+optional',
    }),
  ),
})

export type V1VolumeMountStatus = Schema.Schema.Type<typeof V1VolumeMountStatusSchema>

export const V1ContainerStatusSchema = Schema.Struct({
  allocatedResources: Schema.optionalKey(
    V1ResourceListSchema.annotate({
      description:
        'AllocatedResources represents the compute resources allocated for this container by the\nnode. Kubelet sets this value to Container.Resources.Requests upon successful pod admission\nand after successfully admitting desired pod resize.\n+featureGate=InPlacePodVerticalScalingAllocatedStatus\n+optional',
    }),
  ),
  allocatedResourcesStatus: Schema.optionalKey(
    Schema.Array(V1ResourceStatusSchema).annotate({
      description:
        'AllocatedResourcesStatus represents the status of various resources\nallocated for this Pod.\n+featureGate=ResourceHealthStatus\n+optional\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name',
    }),
  ),
  containerID: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ContainerID is the ID of the container in the format \'<type>://<container_id>\'.\nWhere type is a container runtime identifier, returned from Version call of CRI API\n(for example "containerd").\n+optional',
    }),
  ),
  image: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Image is the name of container image that the container is running.\nThe container image may not match the image used in the PodSpec,\nas it may have been resolved by the runtime.\nMore info: https://kubernetes.io/docs/concepts/containers/images.',
    }),
  ),
  imageID: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "ImageID is the image ID of the container's image. The image ID may not\nmatch the image ID of the image used in the PodSpec, as it may have been\nresolved by the runtime.",
    }),
  ),
  lastState: Schema.optionalKey(
    V1ContainerStateSchema.annotate({
      description:
        'LastTerminationState holds the last termination state of the container to\nhelp debug container crashes and restarts. This field is not\npopulated if the container is still running and RestartCount is 0.\n+optional',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name is a DNS_LABEL representing the unique name of the container.\nEach container in a pod must have a unique name across all container types.\nCannot be updated.',
    }),
  ),
  ready: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Ready specifies whether the container is currently passing its readiness check.\nThe value will change as readiness probes keep executing. If no readiness\nprobes are specified, this field defaults to true once the container is\nfully started (see Started field).\n\nThe value is typically used to determine whether a container is ready to\naccept traffic.',
    }),
  ),
  resources: Schema.optionalKey(
    V1ResourceRequirementsSchema.annotate({
      description:
        'Resources represents the compute resource requests and limits that have been successfully\nenacted on the running container after it has been started or has been successfully resized.\n+featureGate=InPlacePodVerticalScaling\n+optional',
    }),
  ),
  restartCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'RestartCount holds the number of times the container has been restarted.\nKubelet makes an effort to always increment the value, but there\nare cases when the state may be lost due to node restarts and then the value\nmay be reset to 0. The value is never negative.',
    }),
  ),
  started: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Started indicates whether the container has finished its postStart lifecycle hook\nand passed its startup probe.\nInitialized as false, becomes true after startupProbe is considered\nsuccessful. Resets to false when the container is restarted, or if kubelet\nloses state temporarily. In both cases, startup probes will run again.\nIs always true when no startupProbe is defined and container is running and\nhas passed the postStart lifecycle hook. The null value must be treated the\nsame as false.\n+optional',
    }),
  ),
  state: Schema.optionalKey(
    V1ContainerStateSchema.annotate({
      description: "State holds details about the container's current condition.\n+optional",
    }),
  ),
  stopSignal: Schema.optionalKey(
    V1SignalSchema.annotate({
      description:
        'StopSignal reports the effective stop signal for this container\n+featureGate=ContainerStopSignals\n+optional',
    }),
  ),
  user: Schema.optionalKey(
    V1ContainerUserSchema.annotate({
      description:
        'User represents user identity information initially attached to the first process of the container\n+featureGate=SupplementalGroupsPolicy\n+optional',
    }),
  ),
  volumeMounts: Schema.optionalKey(
    Schema.Array(V1VolumeMountStatusSchema).annotate({
      description:
        'Status of volume mounts.\n+optional\n+patchMergeKey=mountPath\n+patchStrategy=merge\n+listType=map\n+listMapKey=mountPath',
    }),
  ),
})

export type V1ContainerStatus = Schema.Schema.Type<typeof V1ContainerStatusSchema>

export const V1ContainerExtendedResourceRequestSchema = Schema.Struct({
  containerName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the container requesting resources.' }),
  ),
  requestName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the request in the special ResourceClaim which corresponds to the extended resource.',
    }),
  ),
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the extended resource in that container which gets backed by DRA.',
    }),
  ),
})

export type V1ContainerExtendedResourceRequest = Schema.Schema.Type<
  typeof V1ContainerExtendedResourceRequestSchema
>

export const V1PodExtendedResourceClaimStatusSchema = Schema.Struct({
  requestMappings: Schema.optionalKey(
    Schema.Array(V1ContainerExtendedResourceRequestSchema).annotate({
      description:
        'RequestMappings identifies the mapping of <container, extended resource backed by DRA> to  device request\nin the generated ResourceClaim.\n+listType=atomic',
    }),
  ),
  resourceClaimName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ResourceClaimName is the name of the ResourceClaim that was\ngenerated for the Pod in the namespace of the Pod.',
    }),
  ),
})

export type V1PodExtendedResourceClaimStatus = Schema.Schema.Type<
  typeof V1PodExtendedResourceClaimStatusSchema
>

export const V1HostIPSchema = Schema.Struct({
  ip: Schema.optionalKey(
    Schema.String.annotate({ description: 'IP is the IP address assigned to the host\n+required' }),
  ),
})

export type V1HostIP = Schema.Schema.Type<typeof V1HostIPSchema>

export const V1PodPhaseSchema = Schema.Literals([
  'Pending',
  'Running',
  'Succeeded',
  'Failed',
  'Unknown',
])

export type V1PodPhase = Schema.Schema.Type<typeof V1PodPhaseSchema>

export const V1PodIPSchema = Schema.Struct({
  ip: Schema.optionalKey(
    Schema.String.annotate({ description: 'IP is the IP address assigned to the pod\n+required' }),
  ),
})

export type V1PodIP = Schema.Schema.Type<typeof V1PodIPSchema>

export const V1PodQOSClassSchema = Schema.Literals(['Guaranteed', 'Burstable', 'BestEffort'])

export type V1PodQOSClass = Schema.Schema.Type<typeof V1PodQOSClassSchema>

export const V1PodResizeStatusSchema = Schema.Literals(['InProgress', 'Deferred', 'Infeasible'])

export type V1PodResizeStatus = Schema.Schema.Type<typeof V1PodResizeStatusSchema>

export const V1PodResourceClaimStatusSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name uniquely identifies this resource claim inside the pod.\nThis must match the name of an entry in pod.spec.resourceClaims,\nwhich implies that the string must be a DNS_LABEL.',
    }),
  ),
  resourceClaimName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ResourceClaimName is the name of the ResourceClaim that was\ngenerated for the Pod in the namespace of the Pod. If this is\nunset, then generating a ResourceClaim was not necessary. The\npod.spec.resourceClaims entry can be ignored in this case.\n\n+optional',
    }),
  ),
})

export type V1PodResourceClaimStatus = Schema.Schema.Type<typeof V1PodResourceClaimStatusSchema>

export const V1PodStatusSchema = Schema.Struct({
  allocatedResources: Schema.optionalKey(
    V1ResourceListSchema.annotate({
      description:
        'AllocatedResources is the total requests allocated for this pod by the node.\nIf pod-level requests are not set, this will be the total requests aggregated\nacross containers in the pod.\n+featureGate=InPlacePodLevelResourcesVerticalScaling\n+optional',
    }),
  ),
  conditions: Schema.optionalKey(
    Schema.Array(V1PodConditionSchema).annotate({
      description:
        'Current service state of pod.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-conditions\n+optional\n+patchMergeKey=type\n+patchStrategy=merge\n+listType=map\n+listMapKey=type',
    }),
  ),
  containerStatuses: Schema.optionalKey(
    Schema.Array(V1ContainerStatusSchema).annotate({
      description:
        'Statuses of containers in this pod.\nEach container in the pod should have at most one status in this list,\nand all statuses should be for containers in the pod.\nHowever this is not enforced.\nIf a status for a non-existent container is present in the list, or the list has duplicate names,\nthe behavior of various Kubernetes components is not defined and those statuses might be\nignored.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-and-container-status\n+optional\n+listType=atomic',
    }),
  ),
  ephemeralContainerStatuses: Schema.optionalKey(
    Schema.Array(V1ContainerStatusSchema).annotate({
      description:
        'Statuses for any ephemeral containers that have run in this pod.\nEach ephemeral container in the pod should have at most one status in this list,\nand all statuses should be for containers in the pod.\nHowever this is not enforced.\nIf a status for a non-existent container is present in the list, or the list has duplicate names,\nthe behavior of various Kubernetes components is not defined and those statuses might be\nignored.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-and-container-status\n+optional\n+listType=atomic',
    }),
  ),
  extendedResourceClaimStatus: Schema.optionalKey(
    V1PodExtendedResourceClaimStatusSchema.annotate({
      description:
        'Status of extended resource claim backed by DRA.\n+featureGate=DRAExtendedResource\n+optional',
    }),
  ),
  hostIP: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'hostIP holds the IP address of the host to which the pod is assigned. Empty if the pod has not started yet.\nA pod can be assigned to a node that has a problem in kubelet which in turns mean that HostIP will\nnot be updated even if there is a node is assigned to pod\n+optional',
    }),
  ),
  hostIPs: Schema.optionalKey(
    Schema.Array(V1HostIPSchema).annotate({
      description:
        'hostIPs holds the IP addresses allocated to the host. If this field is specified, the first entry must\nmatch the hostIP field. This list is empty if the pod has not started yet.\nA pod can be assigned to a node that has a problem in kubelet which in turns means that HostIPs will\nnot be updated even if there is a node is assigned to this pod.\n+optional\n+patchStrategy=merge\n+patchMergeKey=ip\n+listType=atomic',
    }),
  ),
  initContainerStatuses: Schema.optionalKey(
    Schema.Array(V1ContainerStatusSchema).annotate({
      description:
        'Statuses of init containers in this pod. The most recent successful non-restartable\ninit container will have ready = true, the most recently started container will have\nstartTime set.\nEach init container in the pod should have at most one status in this list,\nand all statuses should be for containers in the pod.\nHowever this is not enforced.\nIf a status for a non-existent container is present in the list, or the list has duplicate names,\nthe behavior of various Kubernetes components is not defined and those statuses might be\nignored.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/#pod-and-container-status\n+listType=atomic',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A human readable message indicating details about why the pod is in this condition.\n+optional',
    }),
  ),
  nominatedNodeName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'nominatedNodeName is set only when this pod preempts other pods on the node, but it cannot be\nscheduled right away as preemption victims receive their graceful termination periods.\nThis field does not guarantee that the pod will be scheduled on this node. Scheduler may decide\nto place the pod elsewhere if other nodes become available sooner. Scheduler may also decide to\ngive the resources on this node to a higher priority pod that is created after preemption.\nAs a result, this field may be different than PodSpec.nodeName when the pod is\nscheduled.\n+optional',
    }),
  ),
  observedGeneration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'If set, this represents the .metadata.generation that the pod status was set based upon.\nThe PodObservedGenerationTracking feature gate must be enabled to use this field.\n+featureGate=PodObservedGenerationTracking\n+optional',
    }),
  ),
  phase: Schema.optionalKey(
    V1PodPhaseSchema.annotate({
      description:
        "The phase of a Pod is a simple, high-level summary of where the Pod is in its lifecycle.\nThe conditions array, the reason and message fields, and the individual container status\narrays contain more detail about the pod's status.\nThere are five possible phase values:\n\nPending: The pod has been accepted by the Kubernetes system, but one or more of the\ncontainer images has not been created. This includes time before being scheduled as\nwell as time spent downloading images over the network, which could take a while.\nRunning: The pod has been bound to a node, and all of the containers have been created.\nAt least one container is still running, or is in the process of starting or restarting.\nSucceeded: All containers in the pod have terminated in success, and will not be restarted.\nFailed: All containers in the pod have terminated, and at least one container has\nterminated in failure. The container either exited with non-zero status or was terminated\nby the system.\nUnknown: For some reason the state of the pod could not be obtained, typically due to an\nerror in communicating with the host of the pod.\n\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-phase\n+optional",
    }),
  ),
  podIP: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'podIP address allocated to the pod. Routable at least within the cluster.\nEmpty if not yet allocated.\n+optional',
    }),
  ),
  podIPs: Schema.optionalKey(
    Schema.Array(V1PodIPSchema).annotate({
      description:
        'podIPs holds the IP addresses allocated to the pod. If this field is specified, the 0th entry must\nmatch the podIP field. Pods may be allocated at most 1 value for each of IPv4 and IPv6. This list\nis empty if no IPs have been allocated yet.\n+optional\n+patchStrategy=merge\n+patchMergeKey=ip\n+listType=map\n+listMapKey=ip',
    }),
  ),
  qosClass: Schema.optionalKey(
    V1PodQOSClassSchema.annotate({
      description:
        'The Quality of Service (QOS) classification assigned to the pod based on resource requirements\nSee PodQOSClass type for available QOS classes\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-qos/#quality-of-service-classes\n+optional',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A brief CamelCase message indicating details about why the pod is in this state.\ne.g. 'Evicted'\n+optional",
    }),
  ),
  resize: Schema.optionalKey(
    V1PodResizeStatusSchema.annotate({
      description:
        'Status of resources resize desired for pod\'s containers.\nIt is empty if no resources resize is pending.\nAny changes to container resources will automatically set this to "Proposed"\nDeprecated: Resize status is moved to two pod conditions PodResizePending and PodResizeInProgress.\nPodResizePending will track states where the spec has been resized, but the Kubelet has not yet allocated the resources.\nPodResizeInProgress will track in-progress resizes, and should be present whenever allocated resources != acknowledged resources.\n+featureGate=InPlacePodVerticalScaling\n+optional',
    }),
  ),
  resourceClaimStatuses: Schema.optionalKey(
    Schema.Array(V1PodResourceClaimStatusSchema).annotate({
      description:
        'Status of resource claims.\n+patchMergeKey=name\n+patchStrategy=merge,retainKeys\n+listType=map\n+listMapKey=name\n+featureGate=DynamicResourceAllocation\n+optional',
    }),
  ),
  resources: Schema.optionalKey(
    V1ResourceRequirementsSchema.annotate({
      description:
        'Resources represents the compute resource requests and limits that have been\napplied at the pod level if pod-level requests or limits are set in\nPodSpec.Resources\n+featureGate=InPlacePodLevelResourcesVerticalScaling\n+optional',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'RFC 3339 date and time at which the object was acknowledged by the Kubelet.\nThis is before the Kubelet pulled the container image(s) for the pod.\n+optional',
    }),
  ),
})

export type V1PodStatus = Schema.Schema.Type<typeof V1PodStatusSchema>

export const V1PodSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    }),
  ),
  metadata: Schema.optionalKey(
    V1ObjectMetaSchema.annotate({
      description:
        "Standard object's metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional",
    }),
  ),
  spec: Schema.optionalKey(
    V1PodSpecSchema.annotate({
      description:
        'Specification of the desired behavior of the pod.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
    }),
  ),
  status: Schema.optionalKey(
    V1PodStatusSchema.annotate({
      description:
        'Most recently observed status of the pod.\nThis data may not be up to date.\nPopulated by the system.\nRead-only.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
    }),
  ),
})

export type V1Pod = Schema.Schema.Type<typeof V1PodSchema>

export const KubernetesKubernetesPodListResponseSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(V1PodSchema).annotate({
      description:
        'List of pods.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    }),
  ),
  metadata: Schema.optionalKey(
    V1ListMetaSchema.annotate({
      description:
        'Standard list metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    }),
  ),
})

export type KubernetesKubernetesPodListResponse = Schema.Schema.Type<
  typeof KubernetesKubernetesPodListResponseSchema
>

export const V1ReplicaSetSpecSchema = Schema.Struct({
  minReadySeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Minimum number of seconds for which a newly created pod should be ready\nwithout any of its container crashing, for it to be considered available.\nDefaults to 0 (pod will be considered available as soon as it is ready)\n+optional',
    }),
  ),
  replicas: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Replicas is the number of desired pods.\nThis is a pointer to distinguish between explicit zero and unspecified.\nDefaults to 1.\nMore info: https://kubernetes.io/docs/concepts/workloads/controllers/replicaset\n+optional',
    }),
  ),
  selector: Schema.optionalKey(
    V1LabelSelectorSchema.annotate({
      description:
        "Selector is a label query over pods that should match the replica count.\nLabel keys and values that must match in order to be controlled by this replica set.\nIt must match the pod template's labels.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/#label-selectors",
    }),
  ),
  template: Schema.optionalKey(
    V1PodTemplateSpecSchema.annotate({
      description:
        'Template is the object that describes the pod that will be created if\ninsufficient replicas are detected.\nMore info: https://kubernetes.io/docs/concepts/workloads/controllers/replicaset/#pod-template\n+optional',
    }),
  ),
})

export type V1ReplicaSetSpec = Schema.Schema.Type<typeof V1ReplicaSetSpecSchema>

export const V1ReplicaSetConditionTypeSchema = Schema.Literal('ReplicaFailure')

export type V1ReplicaSetConditionType = Schema.Schema.Type<typeof V1ReplicaSetConditionTypeSchema>

export const V1ReplicaSetConditionSchema = Schema.Struct({
  lastTransitionTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The last time the condition transitioned from one status to another.\n+optional',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human readable message indicating details about the transition.\n+optional',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description: "The reason for the condition's last transition.\n+optional",
    }),
  ),
  status: Schema.optionalKey(
    K8sIoApiCoreV1ConditionStatusSchema.annotate({
      description: 'Status of the condition, one of True, False, Unknown.',
    }),
  ),
  type: Schema.optionalKey(
    V1ReplicaSetConditionTypeSchema.annotate({ description: 'Type of replica set condition.' }),
  ),
})

export type V1ReplicaSetCondition = Schema.Schema.Type<typeof V1ReplicaSetConditionSchema>

export const V1ReplicaSetStatusSchema = Schema.Struct({
  availableReplicas: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The number of available non-terminating pods (ready for at least minReadySeconds) for this replica set.\n+optional',
    }),
  ),
  conditions: Schema.optionalKey(
    Schema.Array(V1ReplicaSetConditionSchema).annotate({
      description:
        "Represents the latest available observations of a replica set's current state.\n+optional\n+patchMergeKey=type\n+patchStrategy=merge\n+listType=map\n+listMapKey=type",
    }),
  ),
  fullyLabeledReplicas: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The number of non-terminating pods that have labels matching the labels of the pod template of the replicaset.\n+optional',
    }),
  ),
  observedGeneration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'ObservedGeneration reflects the generation of the most recently observed ReplicaSet.\n+optional',
    }),
  ),
  readyReplicas: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The number of non-terminating pods targeted by this ReplicaSet with a Ready Condition.\n+optional',
    }),
  ),
  replicas: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Replicas is the most recently observed number of non-terminating pods.\nMore info: https://kubernetes.io/docs/concepts/workloads/controllers/replicaset',
    }),
  ),
  terminatingReplicas: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The number of terminating pods for this replica set. Terminating pods have a non-null .metadata.deletionTimestamp\nand have not yet reached the Failed or Succeeded .status.phase.\n\nThis is a beta field and requires enabling DeploymentReplicaSetTerminatingReplicas feature (enabled by default).\n+optional',
    }),
  ),
})

export type V1ReplicaSetStatus = Schema.Schema.Type<typeof V1ReplicaSetStatusSchema>

export const V1ReplicaSetSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    }),
  ),
  metadata: Schema.optionalKey(
    V1ObjectMetaSchema.annotate({
      description:
        "If the Labels of a ReplicaSet are empty, they are defaulted to\nbe the same as the Pod(s) that the ReplicaSet manages.\nStandard object's metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional",
    }),
  ),
  spec: Schema.optionalKey(
    V1ReplicaSetSpecSchema.annotate({
      description:
        'Spec defines the specification of the desired behavior of the ReplicaSet.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
    }),
  ),
  status: Schema.optionalKey(
    V1ReplicaSetStatusSchema.annotate({
      description:
        'Status is the most recently observed status of the ReplicaSet.\nThis data may be out of date by some window of time.\nPopulated by the system.\nRead-only.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
    }),
  ),
})

export type V1ReplicaSet = Schema.Schema.Type<typeof V1ReplicaSetSchema>

export const KubernetesKubernetesReplicaSetListResponseSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(V1ReplicaSetSchema).annotate({
      description:
        'List of ReplicaSets.\nMore info: https://kubernetes.io/docs/concepts/workloads/controllers/replicaset',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    }),
  ),
  metadata: Schema.optionalKey(
    V1ListMetaSchema.annotate({
      description:
        'Standard list metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    }),
  ),
})

export type KubernetesKubernetesReplicaSetListResponse = Schema.Schema.Type<
  typeof KubernetesKubernetesReplicaSetListResponseSchema
>

export const V1ScopeSelectorOperatorSchema = Schema.Literals([
  'In',
  'NotIn',
  'Exists',
  'DoesNotExist',
])

export type V1ScopeSelectorOperator = Schema.Schema.Type<typeof V1ScopeSelectorOperatorSchema>

export const V1ResourceQuotaScopeSchema = Schema.Literals([
  'Terminating',
  'NotTerminating',
  'BestEffort',
  'NotBestEffort',
  'PriorityClass',
  'CrossNamespacePodAffinity',
  'VolumeAttributesClass',
])

export type V1ResourceQuotaScope = Schema.Schema.Type<typeof V1ResourceQuotaScopeSchema>

export const V1ScopedResourceSelectorRequirementSchema = Schema.Struct({
  operator: Schema.optionalKey(
    V1ScopeSelectorOperatorSchema.annotate({
      description:
        "Represents a scope's relationship to a set of values.\nValid operators are In, NotIn, Exists, DoesNotExist.",
    }),
  ),
  scopeName: Schema.optionalKey(
    V1ResourceQuotaScopeSchema.annotate({
      description: 'The name of the scope that the selector applies to.',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'An array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty.\nThis array is replaced during a strategic merge patch.\n+optional\n+listType=atomic',
    }),
  ),
})

export type V1ScopedResourceSelectorRequirement = Schema.Schema.Type<
  typeof V1ScopedResourceSelectorRequirementSchema
>

export const V1ScopeSelectorSchema = Schema.Struct({
  matchExpressions: Schema.optionalKey(
    Schema.Array(V1ScopedResourceSelectorRequirementSchema).annotate({
      description:
        'A list of scope selector requirements by scope of the resources.\n+optional\n+listType=atomic',
    }),
  ),
})

export type V1ScopeSelector = Schema.Schema.Type<typeof V1ScopeSelectorSchema>

export const V1ResourceQuotaSpecSchema = Schema.Struct({
  hard: Schema.optionalKey(
    V1ResourceListSchema.annotate({
      description:
        'hard is the set of desired hard limits for each named resource.\nMore info: https://kubernetes.io/docs/concepts/policy/resource-quotas/\n+optional',
    }),
  ),
  scopeSelector: Schema.optionalKey(
    V1ScopeSelectorSchema.annotate({
      description:
        'scopeSelector is also a collection of filters like scopes that must match each object tracked by a quota\nbut expressed using ScopeSelectorOperator in combination with possible values.\nFor a resource to match, both scopes AND scopeSelector (if specified in spec), must be matched.\n+optional',
    }),
  ),
  scopes: Schema.optionalKey(
    Schema.Array(V1ResourceQuotaScopeSchema).annotate({
      description:
        'A collection of filters that must match each object tracked by a quota.\nIf not specified, the quota matches all objects.\n+optional\n+listType=atomic',
    }),
  ),
})

export type V1ResourceQuotaSpec = Schema.Schema.Type<typeof V1ResourceQuotaSpecSchema>

export const V1ResourceQuotaStatusSchema = Schema.Struct({
  hard: Schema.optionalKey(
    V1ResourceListSchema.annotate({
      description:
        'Hard is the set of enforced hard limits for each named resource.\nMore info: https://kubernetes.io/docs/concepts/policy/resource-quotas/\n+optional',
    }),
  ),
  used: Schema.optionalKey(
    V1ResourceListSchema.annotate({
      description:
        'Used is the current observed total usage of the resource in the namespace.\n+optional',
    }),
  ),
})

export type V1ResourceQuotaStatus = Schema.Schema.Type<typeof V1ResourceQuotaStatusSchema>

export const V1ResourceQuotaSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    }),
  ),
  metadata: Schema.optionalKey(
    V1ObjectMetaSchema.annotate({
      description:
        "Standard object's metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional",
    }),
  ),
  spec: Schema.optionalKey(
    V1ResourceQuotaSpecSchema.annotate({
      description:
        'Spec defines the desired quota.\nhttps://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
    }),
  ),
  status: Schema.optionalKey(
    V1ResourceQuotaStatusSchema.annotate({
      description:
        'Status defines the actual enforced quota and its current usage.\nhttps://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
    }),
  ),
})

export type V1ResourceQuota = Schema.Schema.Type<typeof V1ResourceQuotaSchema>

export const KubernetesKubernetesResourceQuotaListResponseSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(V1ResourceQuotaSchema).annotate({
      description:
        'Items is a list of ResourceQuota objects.\nMore info: https://kubernetes.io/docs/concepts/policy/resource-quotas/',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    }),
  ),
  metadata: Schema.optionalKey(
    V1ListMetaSchema.annotate({
      description:
        'Standard list metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    }),
  ),
})

export type KubernetesKubernetesResourceQuotaListResponse = Schema.Schema.Type<
  typeof KubernetesKubernetesResourceQuotaListResponseSchema
>

export const KubernetesDescribeResourceResponseSchema = Schema.Struct({
  describe: Schema.optionalKey(Schema.String),
})

export type KubernetesDescribeResourceResponse = Schema.Schema.Type<
  typeof KubernetesDescribeResourceResponseSchema
>

export const KubernetesDrainNodePayloadSchema = Schema.Struct({
  DeleteEmptyDirData: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'DeleteEmptyDirData allows eviction of pods using emptyDir volumes, whose data is lost once the pod is deleted.',
      jsonSchemaExamples: [true],
    }),
  ),
  DisableEviction: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'DisableEviction forces the use of direct pod deletion instead of the eviction API, ignoring any configured PodDisruptionBudgets.',
      jsonSchemaExamples: [false],
    }),
  ),
  Force: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Force allows deletion of standalone pods not managed by a controller.',
      jsonSchemaExamples: [false],
    }),
  ),
  GracePeriodSeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "GracePeriodSeconds overrides each pod's termination grace period. -1 uses the pod's own grace period.",
      jsonSchemaExamples: [-1],
    }),
  ),
  IgnoreDaemonSets: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'IgnoreDaemonSets skips DaemonSet-managed pods, which would otherwise block the drain.',
      jsonSchemaExamples: [true],
    }),
  ),
  TimeoutSeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'TimeoutSeconds is the overall time to wait for the drain to complete. Defaults to 60 when omitted.',
      jsonSchemaExamples: [60],
    }),
  ),
})

export type KubernetesDrainNodePayload = Schema.Schema.Type<typeof KubernetesDrainNodePayloadSchema>

export const KubernetesKubernetesVersionResponseSchema = Schema.Struct({
  buildDate: Schema.optionalKey(Schema.String),
  compiler: Schema.optionalKey(Schema.String),
  emulationMajor: Schema.optionalKey(
    Schema.String.annotate({
      description: 'EmulationMajor is the major version of the emulation version',
    }),
  ),
  emulationMinor: Schema.optionalKey(
    Schema.String.annotate({
      description: 'EmulationMinor is the minor version of the emulation version',
    }),
  ),
  gitCommit: Schema.optionalKey(Schema.String),
  gitTreeState: Schema.optionalKey(Schema.String),
  gitVersion: Schema.optionalKey(Schema.String),
  goVersion: Schema.optionalKey(Schema.String),
  major: Schema.optionalKey(
    Schema.String.annotate({ description: 'Major is the major version of the binary version' }),
  ),
  minCompatibilityMajor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'MinCompatibilityMajor is the major version of the minimum compatibility version',
    }),
  ),
  minCompatibilityMinor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'MinCompatibilityMinor is the minor version of the minimum compatibility version',
    }),
  ),
  minor: Schema.optionalKey(
    Schema.String.annotate({ description: 'Minor is the minor version of the binary version' }),
  ),
  platform: Schema.optionalKey(Schema.String),
  supportsPodRestart: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'SupportsPodRestart is true when the cluster exposes the `pods/restart`\nsubresource via API discovery — i.e. the feature gate is enabled and\nthe cluster version is recent enough. This is the authoritative\nsignal for whether Portainer can call the pod-restart endpoint, and\nis preferred over a raw Kubernetes-version comparison.',
    }),
  ),
})

export type KubernetesKubernetesVersionResponse = Schema.Schema.Type<
  typeof KubernetesKubernetesVersionResponseSchema
>

export const KubernetesManifestDryRunPayloadSchema = Schema.Struct({
  manifests: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The manifests to validate. Each entry may hold several YAML documents separated by "---".',
      jsonSchemaExamples: [['apiVersion: v1\nkind: ConfigMap\nmetadata:\n  name: app-config']],
    }),
  ),
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The namespace applied to namespaced resources that do not declare one. A resource declaring a different namespace is rejected.',
      jsonSchemaExamples: ['default'],
    }),
  ),
})

export type KubernetesManifestDryRunPayload = Schema.Schema.Type<
  typeof KubernetesManifestDryRunPayloadSchema
>

export const KubernetesManifestDryRunResultSchema = Schema.Struct({
  documentIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The zero-based position of the document among the non-empty documents of all manifests. It identifies a document rejected before its resource could be named, such as malformed YAML.',
      jsonSchemaExamples: [0],
    }),
  ),
  kind: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ConfigMap'] })),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The reason the resource was rejected. Empty when the resource passed.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['app-config'] })),
  namespace: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['default'] })),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Either "pass" or "fail".',
      jsonSchemaExamples: ['pass'],
    }),
  ),
})

export type KubernetesManifestDryRunResult = Schema.Schema.Type<
  typeof KubernetesManifestDryRunResultSchema
>

export const KubernetesManifestDryRunResponseSchema = Schema.Struct({
  results: Schema.optionalKey(Schema.Array(KubernetesManifestDryRunResultSchema)),
})

export type KubernetesManifestDryRunResponse = Schema.Schema.Type<
  typeof KubernetesManifestDryRunResponseSchema
>

export const KubernetesNamespacesToggleSystemPayloadSchema = Schema.Struct({
  System: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggle the system state of this namespace to true or false',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type KubernetesNamespacesToggleSystemPayload = Schema.Schema.Type<
  typeof KubernetesNamespacesToggleSystemPayloadSchema
>

export const PortainerLDAPGroupSearchSettingsSchema = Schema.Struct({
  GroupAttribute: Schema.optionalKey(
    Schema.String.annotate({
      description: 'LDAP attribute which denotes the group membership',
      jsonSchemaExamples: ['member'],
    }),
  ),
  GroupBaseDN: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The distinguished name of the element from which the LDAP server will search for groups',
      jsonSchemaExamples: ['dc=ldap,dc=domain,dc=tld'],
    }),
  ),
  GroupFilter: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The LDAP search filter used to select group elements, optional',
      jsonSchemaExamples: ['(objectClass=account'],
    }),
  ),
})

export type PortainerLDAPGroupSearchSettings = Schema.Schema.Type<
  typeof PortainerLDAPGroupSearchSettingsSchema
>

export const PortainerLDAPSearchSettingsSchema = Schema.Struct({
  BaseDN: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The distinguished name of the element from which the LDAP server will search for users',
      jsonSchemaExamples: ['dc=ldap,dc=domain,dc=tld'],
    }),
  ),
  Filter: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional LDAP search filter used to select user elements',
      jsonSchemaExamples: ['(objectClass=account)'],
    }),
  ),
  UserNameAttribute: Schema.optionalKey(
    Schema.String.annotate({
      description: 'LDAP attribute which denotes the username',
      jsonSchemaExamples: ['uid'],
    }),
  ),
})

export type PortainerLDAPSearchSettings = Schema.Schema.Type<
  typeof PortainerLDAPSearchSettingsSchema
>

export const PortainerTLSConfigurationSchema = Schema.Struct({
  TLS: Schema.Boolean.annotate({ description: 'Use TLS', jsonSchemaExamples: [true] }),
  TLSCACert: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Path to the TLS CA certificate file',
      jsonSchemaExamples: ['/data/tls/ca.pem'],
    }),
  ),
  TLSCert: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Path to the TLS client certificate file',
      jsonSchemaExamples: ['/data/tls/cert.pem'],
    }),
  ),
  TLSKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Path to the TLS client key file',
      jsonSchemaExamples: ['/data/tls/key.pem'],
    }),
  ),
  TLSSkipVerify: Schema.Boolean.annotate({
    description: 'Skip the verification of the server TLS certificate',
    jsonSchemaExamples: [false],
  }),
})

export type PortainerTLSConfiguration = Schema.Schema.Type<typeof PortainerTLSConfigurationSchema>

export const PortainerLDAPSettingsSchema = Schema.Struct({
  AnonymousMode: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Enable this option if the server is configured for Anonymous access. When enabled, ReaderDN and Password will not be used',
      jsonSchemaExamples: [true],
    }),
  ),
  AutoCreateUsers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Automatically provision users and assign them to matching LDAP group names',
      jsonSchemaExamples: [true],
    }),
  ),
  GroupSearchSettings: Schema.optionalKey(Schema.Array(PortainerLDAPGroupSearchSettingsSchema)),
  Password: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Password of the account that will be used to search users',
      jsonSchemaExamples: ['readonly-password'],
    }),
  ),
  ReaderDN: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Account that will be used to search for users',
      jsonSchemaExamples: ['cn=readonly-account,dc=ldap,dc=domain,dc=tld'],
    }),
  ),
  SearchSettings: Schema.optionalKey(Schema.Array(PortainerLDAPSearchSettingsSchema)),
  StartTLS: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether LDAP connection should use StartTLS',
      jsonSchemaExamples: [true],
    }),
  ),
  TLSConfig: Schema.optionalKey(PortainerTLSConfigurationSchema),
  URL: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL or IP address of the LDAP server',
      jsonSchemaExamples: ['myldap.domain.tld:389'],
    }),
  ),
})

export type PortainerLDAPSettings = Schema.Schema.Type<typeof PortainerLDAPSettingsSchema>

export const LdapCheckPayloadSchema = Schema.Struct({
  LDAPSettings: Schema.optionalKey(PortainerLDAPSettingsSchema),
})

export type LdapCheckPayload = Schema.Schema.Type<typeof LdapCheckPayloadSchema>

export const MotdMotdSchema = Schema.Struct({
  ContentLayout: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  Hash: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  Message: Schema.optionalKey(Schema.String),
  Style: Schema.optionalKey(Schema.String),
  Title: Schema.optionalKey(Schema.String),
})

export type MotdMotd = Schema.Schema.Type<typeof MotdMotdSchema>

export const Oauth2AuthStyleSchema = Schema.Literals([0, 1, 2])

export type Oauth2AuthStyle = Schema.Schema.Type<typeof Oauth2AuthStyleSchema>

export const PlatformContainerPlatformSchema = Schema.Literals([
  'Docker',
  'Docker Standalone',
  'Docker Swarm',
  'Kubernetes',
  'Podman',
])

export type PlatformContainerPlatform = Schema.Schema.Type<typeof PlatformContainerPlatformSchema>

export const PortainerAPIKeySchema = Schema.Struct({
  dateCreated: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Unix timestamp (UTC) when the API key was created',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['portainer-api-key'] }),
  ),
  digest: Schema.optionalKey(
    Schema.String.annotate({ description: 'Digest represents SHA256 hash of the raw API key' }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] })),
  lastUsed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Unix timestamp (UTC) when the API key was last used',
    }),
  ),
  prefix: Schema.optionalKey(
    Schema.String.annotate({ description: 'API key identifier (7 char prefix)' }),
  ),
  userId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
})

export type PortainerAPIKey = Schema.Schema.Type<typeof PortainerAPIKeySchema>

export const PortainerSourceStatusSchema = Schema.Literals([0, 1, 2])

export type PortainerSourceStatus = Schema.Schema.Type<typeof PortainerSourceStatusSchema>

export const PortainerArtifactFileSchema = Schema.Struct({
  hash: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['abc123'] })),
  path: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['portainer.yaml'] })),
  pathError: Schema.optionalKey(Schema.String),
  pathStatus: Schema.optionalKey(PortainerSourceStatusSchema),
  ref: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['refs/heads/main'] })),
  refError: Schema.optionalKey(Schema.String),
  refStatus: Schema.optionalKey(PortainerSourceStatusSchema),
  sourceId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type PortainerArtifactFile = Schema.Schema.Type<typeof PortainerArtifactFileSchema>

export const PortainerArtifactSchema = Schema.Struct({
  edgeGroups: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  edgeStackId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  envGroups: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  envIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  files: Schema.optionalKey(Schema.Array(PortainerArtifactFileSchema)),
  stackId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type PortainerArtifact = Schema.Schema.Type<typeof PortainerArtifactSchema>

export const PortainerAuthenticationMethodSchema = Schema.Literals([0, 1, 2, 3])

export type PortainerAuthenticationMethod = Schema.Schema.Type<
  typeof PortainerAuthenticationMethodSchema
>

export const PortainerAuthorizationsSchema = Schema.Record(Schema.String, Schema.Boolean)

export type PortainerAuthorizations = Schema.Schema.Type<typeof PortainerAuthorizationsSchema>

export const PortainerAutoUpdateSettingsSchema = Schema.Struct({
  ForcePullImage: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Pull latest image', jsonSchemaExamples: [false] }),
  ),
  ForceUpdate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Force update ignores repo changes',
      jsonSchemaExamples: [false],
    }),
  ),
  Interval: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Auto update interval\nDeprecated: polling interval now lives on the associated Source (Source.Interval).\nKept for DB backwards-compatibility only; new code must not read or write this field.',
      jsonSchemaExamples: ['1m30s'],
    }),
  ),
  JobID: Schema.optionalKey(
    Schema.String.annotate({ description: 'Autoupdate job id', jsonSchemaExamples: ['15'] }),
  ),
  Webhook: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A UUID generated from client',
      jsonSchemaExamples: ['05de31a2-79fa-4644-9c12-faa67e5c49f0'],
    }),
  ),
})

export type PortainerAutoUpdateSettings = Schema.Schema.Type<
  typeof PortainerAutoUpdateSettingsSchema
>

export const PortainerAzureCredentialsSchema = Schema.Struct({
  ApplicationID: Schema.String.annotate({
    description: 'Azure application ID',
    jsonSchemaExamples: ['eag7cdo9-o09l-9i83-9dO9-f0b23oe78db4'],
  }),
  AuthenticationKey: Schema.String.annotate({
    description: 'Azure authentication key',
    jsonSchemaExamples: ['cOrXoK/1D35w8YQ8nH1/8ZGwzz45JIYD5jxHKXEQknk='],
  }),
  TenantID: Schema.String.annotate({
    description: 'Azure tenant ID',
    jsonSchemaExamples: ['34ddc78d-4fel-2358-8cc1-df84c8o839f5'],
  }),
})

export type PortainerAzureCredentials = Schema.Schema.Type<typeof PortainerAzureCredentialsSchema>

export const PortainerResourceAccessLevelSchema = Schema.Literals([0, 1])

export type PortainerResourceAccessLevel = Schema.Schema.Type<
  typeof PortainerResourceAccessLevelSchema
>

export const PortainerTeamResourceAccessSchema = Schema.Struct({
  AccessLevel: Schema.optionalKey(PortainerResourceAccessLevelSchema),
  TeamId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type PortainerTeamResourceAccess = Schema.Schema.Type<
  typeof PortainerTeamResourceAccessSchema
>

export const PortainerResourceControlTypeSchema = Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7, 8, 9])

export type PortainerResourceControlType = Schema.Schema.Type<
  typeof PortainerResourceControlTypeSchema
>

export const PortainerUserResourceAccessSchema = Schema.Struct({
  AccessLevel: Schema.optionalKey(PortainerResourceAccessLevelSchema),
  UserId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type PortainerUserResourceAccess = Schema.Schema.Type<
  typeof PortainerUserResourceAccessSchema
>

export const PortainerResourceControlSchema = Schema.Struct({
  AccessLevel: Schema.optionalKey(PortainerResourceAccessLevelSchema),
  AdministratorsOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Permit access to resource only to admins',
      jsonSchemaExamples: [true],
    }),
  ),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'ResourceControl Identifier',
      jsonSchemaExamples: [1],
    }),
  ),
  OwnerId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Deprecated fields\nDeprecated in DBVersion == 2',
    }),
  ),
  Public: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Permit access to the associated resource to any user',
      jsonSchemaExamples: [true],
    }),
  ),
  ResourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Docker resource identifier on which access control will be applied.\\\nIn the case of a resource control applied to a stack, use the stack name as identifier',
      jsonSchemaExamples: ['617c5f22bb9b023d6daab7cba43a57576f83492867bc767d1c59416b065e5f08'],
    }),
  ),
  SubResourceIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of Docker resources that will inherit this access control',
      jsonSchemaExamples: [['617c5f22bb9b023d6daab7cba43a57576f83492867bc767d1c59416b065e5f08']],
    }),
  ),
  System: Schema.optionalKey(Schema.Boolean),
  TeamAccesses: Schema.optionalKey(Schema.Array(PortainerTeamResourceAccessSchema)),
  Type: Schema.optionalKey(
    PortainerResourceControlTypeSchema.annotate({
      description:
        'Type of Docker resource. Valid values are: 1- container, 2 -service\n3 - volume, 4 - secret, 5 - stack, 6 - config or 7 - custom template',
      jsonSchemaExamples: [1],
    }),
  ),
  UserAccesses: Schema.optionalKey(Schema.Array(PortainerUserResourceAccessSchema)),
})

export type PortainerResourceControl = Schema.Schema.Type<typeof PortainerResourceControlSchema>

export const PortainerCustomTemplateSchema = Schema.Struct({
  CreatedByUserId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'User identifier who created this template',
      jsonSchemaExamples: [3],
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of the template',
      jsonSchemaExamples: ['High performance web server'],
    }),
  ),
  EdgeTemplate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'EdgeTemplate indicates if this template purpose for Edge Stack',
      jsonSchemaExamples: [false],
    }),
  ),
  EntryPoint: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Path to the Stack file',
      jsonSchemaExamples: ['docker-compose.yml'],
    }),
  ),
  GitConfig: Schema.optionalKey(GittypesRepoConfigSchema),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'CustomTemplate Identifier',
      jsonSchemaExamples: [1],
    }),
  ),
  IsComposeFormat: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'IsComposeFormat indicates if the Kubernetes template is created from a Docker Compose file',
      jsonSchemaExamples: [false],
    }),
  ),
  Logo: Schema.optionalKey(
    Schema.String.annotate({
      description: "URL of the template's logo",
      jsonSchemaExamples: ['https://portainer.io/img/logo.svg'],
    }),
  ),
  Note: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A note that will be displayed in the UI. Supports HTML content',
      jsonSchemaExamples: ['This is my <b>custom</b> template'],
    }),
  ),
  Platform: Schema.optionalKey(
    PortainerCustomTemplatePlatformSchema.annotate({
      description:
        "Platform associated to the template.\nValid values are: 1 - 'linux', 2 - 'windows'",
      jsonSchemaExamples: [1],
    }),
  ),
  ProjectPath: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Path on disk to the repository hosting the Stack file',
      jsonSchemaExamples: ['/data/custom_template/3'],
    }),
  ),
  ResourceControl: Schema.optionalKey(PortainerResourceControlSchema),
  Title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title of the template', jsonSchemaExamples: ['Nginx'] }),
  ),
  Type: Schema.optionalKey(
    PortainerStackTypeSchema.annotate({
      description: 'Type of created stack:\n* 1 - swarm\n* 2 - compose\n* 3 - kubernetes',
      jsonSchemaExamples: [1],
    }),
  ),
  Variables: Schema.optionalKey(Schema.Array(PortainerCustomTemplateVariableDefinitionSchema)),
  artifact: Schema.optionalKey(PortainerArtifactSchema),
})

export type PortainerCustomTemplate = Schema.Schema.Type<typeof PortainerCustomTemplateSchema>

export const PortainerDockerSnapshotRawSchema = Schema.Struct({})

export type PortainerDockerSnapshotRaw = Schema.Schema.Type<typeof PortainerDockerSnapshotRawSchema>

export const PortainerDockerSnapshotSchema = Schema.Struct({
  ContainerCount: Schema.Number.check(Schema.isInt()),
  DiagnosticsData: Schema.optionalKey(PortainerDiagnosticsDataSchema),
  DockerSnapshotRaw: Schema.optionalKey(PortainerDockerSnapshotRawSchema),
  DockerVersion: Schema.String,
  GpuUseAll: Schema.Boolean,
  GpuUseList: Schema.optionalKey(Schema.Array(Schema.String)),
  HealthyContainerCount: Schema.Number.check(Schema.isInt()),
  ImageCount: Schema.Number.check(Schema.isInt()),
  IsPodman: Schema.Boolean,
  NodeCount: Schema.Number.check(Schema.isInt()),
  PerformanceMetrics: Schema.optionalKey(PortainerPerformanceMetricsSchema),
  RunningContainerCount: Schema.Number.check(Schema.isInt()),
  ServiceCount: Schema.Number.check(Schema.isInt()),
  StackCount: Schema.Number.check(Schema.isInt()),
  StoppedContainerCount: Schema.Number.check(Schema.isInt()),
  Swarm: Schema.Boolean,
  Time: Schema.Number.check(Schema.isInt()),
  TotalCPU: Schema.Number.check(Schema.isInt()),
  TotalMemory: Schema.Number.check(Schema.isInt()),
  UnhealthyContainerCount: Schema.Number.check(Schema.isInt()),
  VolumeCount: Schema.Number.check(Schema.isInt()),
})

export type PortainerDockerSnapshot = Schema.Schema.Type<typeof PortainerDockerSnapshotSchema>

export const PortainerEcrDataSchema = Schema.Struct({
  Region: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ap-southeast-2'] })),
})

export type PortainerEcrData = Schema.Schema.Type<typeof PortainerEcrDataSchema>

export const PortainerEdgeSchema = Schema.Struct({
  AsyncMode: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Deprecated 2.18', jsonSchemaExamples: [false] }),
  ),
  CommandInterval: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The command list interval for edge agent - used in edge async mode (in seconds)',
      jsonSchemaExamples: [5],
    }),
  ),
  PingInterval: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ping interval for edge agent - used in edge async mode (in seconds)',
      jsonSchemaExamples: [5],
    }),
  ),
  SnapshotInterval: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The snapshot interval for edge agent - used in edge async mode (in seconds)',
      jsonSchemaExamples: [5],
    }),
  ),
})

export type PortainerEdge = Schema.Schema.Type<typeof PortainerEdgeSchema>

export const RoarRoarPortainerEndpointIDSchema = Schema.Struct({})

export type RoarRoarPortainerEndpointID = Schema.Schema.Type<
  typeof RoarRoarPortainerEndpointIDSchema
>

export const PortainerEdgeGroupSchema = Schema.Struct({
  Dynamic: Schema.optionalKey(Schema.Boolean),
  EndpointIds: Schema.optionalKey(RoarRoarPortainerEndpointIDSchema),
  Endpoints: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Deprecated: only used for API responses',
    }),
  ),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'EdgeGroup Identifier',
      jsonSchemaExamples: [1],
    }),
  ),
  Name: Schema.optionalKey(Schema.String),
  PartialMatch: Schema.optionalKey(Schema.Boolean),
  TagIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
})

export type PortainerEdgeGroup = Schema.Schema.Type<typeof PortainerEdgeGroupSchema>

export const PortainerEdgeJobEndpointMetaSchema = Schema.Struct({
  CollectLogs: Schema.optionalKey(Schema.Boolean),
  LogsStatus: Schema.optionalKey(PortainerEdgeJobLogsStatusSchema),
})

export type PortainerEdgeJobEndpointMeta = Schema.Schema.Type<
  typeof PortainerEdgeJobEndpointMetaSchema
>

export const PortainerEdgeJobSchema = Schema.Struct({
  Created: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  CronExpression: Schema.optionalKey(Schema.String),
  EdgeGroups: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  Endpoints: Schema.optionalKey(Schema.Record(Schema.String, PortainerEdgeJobEndpointMetaSchema)),
  GroupLogsCollection: Schema.optionalKey(
    Schema.Record(Schema.String, PortainerEdgeJobEndpointMetaSchema).annotate({
      description: 'Field used for log collection of Endpoints belonging to EdgeGroups',
    }),
  ),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'EdgeJob Identifier',
      jsonSchemaExamples: [1],
    }),
  ),
  Name: Schema.optionalKey(Schema.String),
  Recurring: Schema.optionalKey(Schema.Boolean),
  ScriptPath: Schema.optionalKey(Schema.String),
  Version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type PortainerEdgeJob = Schema.Schema.Type<typeof PortainerEdgeJobSchema>

export const PortainerStackDeploymentInfoSchema = Schema.Struct({
  AdditionalFiles: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'AdditionalFiles are the additional files used for deploying the stack',
    }),
  ),
  ConfigFilePath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ConfigFilePath is the path to the config file in the git repository used for deploying the stack',
    }),
  ),
  ConfigHash: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ConfigHash is the commit hash of the git repository used for deploying the stack',
    }),
  ),
  FileVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'FileVersion is the version of the stack file, used to detect changes',
    }),
  ),
  ReferenceName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ReferenceName is the git reference (branch/tag) used for deploying the stack',
    }),
  ),
  RepositoryURL: Schema.optionalKey(
    Schema.String.annotate({
      description: 'RepositoryURL is the git repository URL used for deploying the stack',
    }),
  ),
  SourceID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'SourceID is the Source used for deploying the stack',
    }),
  ),
  Version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Version is the version of the stack and also is the deployed version in edge agent',
    }),
  ),
})

export type PortainerStackDeploymentInfo = Schema.Schema.Type<
  typeof PortainerStackDeploymentInfoSchema
>

export const PortainerEdgeStackStatusDetailsSchema = Schema.Struct({
  Acknowledged: Schema.optionalKey(Schema.Boolean),
  Error: Schema.optionalKey(Schema.Boolean),
  ImagesPulled: Schema.optionalKey(Schema.Boolean),
  Ok: Schema.optionalKey(Schema.Boolean),
  Pending: Schema.optionalKey(Schema.Boolean),
  RemoteUpdateSuccess: Schema.optionalKey(Schema.Boolean),
  Remove: Schema.optionalKey(Schema.Boolean),
})

export type PortainerEdgeStackStatusDetails = Schema.Schema.Type<
  typeof PortainerEdgeStackStatusDetailsSchema
>

export const PortainerEdgeStackDeploymentStatusSchema = Schema.Struct({
  Error: Schema.optionalKey(Schema.String),
  RollbackTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'EE only feature' }),
  ),
  Time: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Type: Schema.optionalKey(PortainerEdgeStackStatusTypeSchema),
  Version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type PortainerEdgeStackDeploymentStatus = Schema.Schema.Type<
  typeof PortainerEdgeStackDeploymentStatusSchema
>

export const PortainerEdgeStackStatusSchema = Schema.Struct({
  DeploymentInfo: Schema.optionalKey(
    PortainerStackDeploymentInfoSchema.annotate({ description: 'EE only feature' }),
  ),
  Details: Schema.optionalKey(
    PortainerEdgeStackStatusDetailsSchema.annotate({ description: 'Deprecated' }),
  ),
  EndpointID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Error: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
  ReadyRePullImage: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'ReadyRePullImage is a flag to indicate whether the auto update is trigger to re-pull image',
    }),
  ),
  Status: Schema.optionalKey(Schema.Array(PortainerEdgeStackDeploymentStatusSchema)),
  Type: Schema.optionalKey(
    PortainerEdgeStackStatusTypeSchema.annotate({ description: 'Deprecated' }),
  ),
})

export type PortainerEdgeStackStatus = Schema.Schema.Type<typeof PortainerEdgeStackStatusSchema>

export const PortainerEdgeStackSchema = Schema.Struct({
  CreatedBy: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The username which created this stack',
      jsonSchemaExamples: ['admin'],
    }),
  ),
  CreatedByUserId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The username id which created this stack',
      jsonSchemaExamples: ['1'],
    }),
  ),
  CreationDate: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'StatusArray    map[EndpointID][]EdgeStackStatus `json:"StatusArray"`',
    }),
  ),
  DeploymentType: Schema.optionalKey(PortainerEdgeStackDeploymentTypeSchema),
  EdgeGroups: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  EntryPoint: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'EdgeStack Identifier',
      jsonSchemaExamples: [1],
    }),
  ),
  ManifestPath: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
  NumDeployments: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ProjectPath: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(Schema.Record(Schema.String, PortainerEdgeStackStatusSchema)),
  UseManifestNamespaces: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Uses the manifest's namespaces instead of the default one",
    }),
  ),
  Version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type PortainerEdgeStack = Schema.Schema.Type<typeof PortainerEdgeStackSchema>

export const PortainerEnvironmentAgentDataSchema = Schema.Struct({
  Version: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1.0.0'] })),
})

export type PortainerEnvironmentAgentData = Schema.Schema.Type<
  typeof PortainerEnvironmentAgentDataSchema
>

export const PortainerEnvironmentEdgeSettingsSchema = Schema.Struct({
  AsyncMode: Schema.Boolean.annotate({
    description: 'Whether the device has been started in edge async mode',
  }),
  CommandInterval: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The command list interval for edge agent - used in edge async mode [seconds]',
    jsonSchemaExamples: [60],
  }),
  PingInterval: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The ping interval for edge agent - used in edge async mode [seconds]',
    jsonSchemaExamples: [60],
  }),
  SnapshotInterval: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The snapshot interval for edge agent - used in edge async mode [seconds]',
    jsonSchemaExamples: [60],
  }),
})

export type PortainerEnvironmentEdgeSettings = Schema.Schema.Type<
  typeof PortainerEnvironmentEdgeSettingsSchema
>

export const PortainerEndpointSecuritySettingsSchema = Schema.Struct({
  allowBindMountsForRegularUsers: Schema.Boolean.annotate({
    description:
      'Whether non-administrator should be able to use bind mounts when creating containers',
    jsonSchemaExamples: [false],
  }),
  allowContainerCapabilitiesForRegularUsers: Schema.Boolean.annotate({
    description: 'Whether non-administrator should be able to use container capabilities',
    jsonSchemaExamples: [true],
  }),
  allowDeviceMappingForRegularUsers: Schema.Boolean.annotate({
    description: 'Whether non-administrator should be able to use device mapping',
    jsonSchemaExamples: [true],
  }),
  allowHostNamespaceForRegularUsers: Schema.Boolean.annotate({
    description: 'Whether non-administrator should be able to use the host pid',
    jsonSchemaExamples: [true],
  }),
  allowPrivilegedModeForRegularUsers: Schema.Boolean.annotate({
    description:
      'Whether non-administrator should be able to use privileged mode when creating containers',
    jsonSchemaExamples: [false],
  }),
  allowSecurityOptForRegularUsers: Schema.Boolean.annotate({
    description: 'Whether non-administrator should be able to use security-opt settings',
    jsonSchemaExamples: [true],
  }),
  allowStackManagementForRegularUsers: Schema.Boolean.annotate({
    description: 'Whether non-administrator should be able to manage stacks',
    jsonSchemaExamples: [true],
  }),
  allowSysctlSettingForRegularUsers: Schema.Boolean.annotate({
    description: 'Whether non-administrator should be able to use sysctl settings',
    jsonSchemaExamples: [true],
  }),
  allowVolumeBrowserForRegularUsers: Schema.Boolean.annotate({
    description: 'Whether non-administrator should be able to browse volumes',
    jsonSchemaExamples: [true],
  }),
  enableHostManagementFeatures: Schema.Boolean.annotate({
    description: 'Whether host management features are enabled',
    jsonSchemaExamples: [true],
  }),
})

export type PortainerEndpointSecuritySettings = Schema.Schema.Type<
  typeof PortainerEndpointSecuritySettingsSchema
>

export const PortainerEndpointStatusSchema = Schema.Literals([0, 1, 2])

export type PortainerEndpointStatus = Schema.Schema.Type<typeof PortainerEndpointStatusSchema>

export const PortainerEndpointSchema = Schema.Struct({
  Agent: PortainerEnvironmentAgentDataSchema,
  AzureCredentials: Schema.optionalKey(PortainerAzureCredentialsSchema),
  ComposeSyntaxMaxVersion: Schema.String.annotate({
    description: 'Maximum version of docker-compose',
    jsonSchemaExamples: ['3.8'],
  }),
  ContainerEngine: Schema.String.annotate({
    description:
      "ContainerEngine represents the container engine type. This can be 'docker' or 'podman' when interacting directly with these environments, otherwise '' for kubernetes environments.",
    jsonSchemaExamples: ['docker'],
  }),
  Edge: PortainerEnvironmentEdgeSettingsSchema,
  EdgeCheckinInterval: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The check in interval for edge agent (in seconds)',
    jsonSchemaExamples: [5],
  }),
  EdgeID: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier of the edge agent associated with this environment(endpoint)',
    }),
  ),
  EdgeKey: Schema.String.annotate({
    description: 'The key which is used to map the agent to Portainer',
  }),
  EnableGPUManagement: Schema.optionalKey(Schema.Boolean),
  Gpus: Schema.optionalKey(Schema.Array(PortainerPairSchema)),
  GroupId: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Environment(Endpoint) group identifier',
    jsonSchemaExamples: [1],
  }),
  Heartbeat: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Heartbeat indicates the heartbeat status of an edge environment',
      jsonSchemaExamples: [true],
    }),
  ),
  Id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Environment(Endpoint) Identifier',
    jsonSchemaExamples: [1],
  }),
  Kubernetes: PortainerKubernetesDataSchema.annotate({ description: 'Associated Kubernetes data' }),
  LastCheckInDate: Schema.Number.check(Schema.isInt()).annotate({
    description: 'LastCheckInDate mark last check-in date on checkin',
  }),
  Name: Schema.String.annotate({
    description: 'Environment(Endpoint) name',
    jsonSchemaExamples: ['my-environment'],
  }),
  PublicURL: Schema.String.annotate({
    description: 'URL or IP address where exposed containers will be reachable',
    jsonSchemaExamples: ['docker.mydomain.tld:2375'],
  }),
  SecuritySettings: PortainerEndpointSecuritySettingsSchema.annotate({
    description: 'Environment(Endpoint) specific security settings',
  }),
  Snapshots: Schema.optionalKey(
    Schema.Array(PortainerDockerSnapshotSchema).annotate({ description: 'List of snapshots' }),
  ),
  Status: Schema.optionalKey(
    PortainerEndpointStatusSchema.annotate({
      description:
        'The status of the environment(endpoint) (1 - up, 2 - down, 3 - provisioning, 4 - error)',
      jsonSchemaExamples: [1],
    }),
  ),
  TLSConfig: PortainerTLSConfigurationSchema,
  TagIds: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'List of tag identifiers to which this environment(endpoint) is associated',
    }),
  ),
  TeamAccessPolicies: Schema.optionalKey(
    PortainerTeamAccessPoliciesSchema.annotate({
      description: 'List of team identifiers authorized to connect to this environment(endpoint)',
    }),
  ),
  Type: PortainerEndpointTypeSchema.annotate({
    description:
      'Environment(Endpoint) environment(endpoint) type. 1 for a Docker environment(endpoint), 2 for an agent on Docker environment(endpoint) or 3 for an Azure environment(endpoint).',
    jsonSchemaExamples: [1],
  }),
  URL: Schema.String.annotate({
    description: 'URL or IP address of the Docker host associated to this environment(endpoint)',
    jsonSchemaExamples: ['docker.mydomain.tld:2375'],
  }),
  UserAccessPolicies: Schema.optionalKey(
    PortainerUserAccessPoliciesSchema.annotate({
      description: 'List of user identifiers authorized to connect to this environment(endpoint)',
    }),
  ),
  UserTrusted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the device has been trusted or not by the user',
    }),
  ),
})

export type PortainerEndpoint = Schema.Schema.Type<typeof PortainerEndpointSchema>

export const PortainerEndpointGroupSchema = Schema.Struct({
  Description: Schema.String.annotate({
    description: 'Description associated to the environment(endpoint) group',
    jsonSchemaExamples: ['Environment(Endpoint) group description'],
  }),
  Id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Environment(Endpoint) group Identifier',
    jsonSchemaExamples: [1],
  }),
  Name: Schema.String.annotate({
    description: 'Environment(Endpoint) group name',
    jsonSchemaExamples: ['my-environment-group'],
  }),
  TagIds: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'List of tags associated to this environment(endpoint) group',
    }),
  ),
  TeamAccessPolicies: Schema.optionalKey(PortainerTeamAccessPoliciesSchema),
  UserAccessPolicies: Schema.optionalKey(PortainerUserAccessPoliciesSchema),
})

export type PortainerEndpointGroup = Schema.Schema.Type<typeof PortainerEndpointGroupSchema>

export const PortainerGithubRegistryDataSchema = Schema.Struct({
  OrganisationName: Schema.optionalKey(Schema.String),
  UseOrganisation: Schema.optionalKey(Schema.Boolean),
})

export type PortainerGithubRegistryData = Schema.Schema.Type<
  typeof PortainerGithubRegistryDataSchema
>

export const PortainerGitlabRegistryDataSchema = Schema.Struct({
  InstanceURL: Schema.optionalKey(Schema.String),
  ProjectId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ProjectPath: Schema.optionalKey(Schema.String),
})

export type PortainerGitlabRegistryData = Schema.Schema.Type<
  typeof PortainerGitlabRegistryDataSchema
>

export const PortainerGlobalDeploymentOptionsSchema = Schema.Struct({
  hideStacksFunctionality: Schema.optionalKey(
    Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  ),
})

export type PortainerGlobalDeploymentOptions = Schema.Schema.Type<
  typeof PortainerGlobalDeploymentOptionsSchema
>

export const PortainerHelmUserRepositorySchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Membership Identifier',
      jsonSchemaExamples: [1],
    }),
  ),
  URL: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Helm repository URL',
      jsonSchemaExamples: ['https://charts.bitnami.com/bitnami'],
    }),
  ),
  UserId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'User identifier',
      jsonSchemaExamples: [1],
    }),
  ),
})

export type PortainerHelmUserRepository = Schema.Schema.Type<
  typeof PortainerHelmUserRepositorySchema
>

export const PortainerInternalAuthSettingsSchema = Schema.Struct({
  RequiredPasswordLength: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type PortainerInternalAuthSettings = Schema.Schema.Type<
  typeof PortainerInternalAuthSettingsSchema
>

export const PortainerK8sNamespaceInfoSchema = Schema.Struct({
  Annotations: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  CreationDate: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.String),
  IsDefault: Schema.optionalKey(Schema.Boolean),
  IsSystem: Schema.optionalKey(Schema.Boolean),
  Name: Schema.optionalKey(Schema.String),
  NamespaceOwner: Schema.optionalKey(Schema.String),
  ResourceQuota: Schema.optionalKey(V1ResourceQuotaSchema),
  Status: Schema.optionalKey(V1NamespaceStatusSchema),
  UnhealthyEventCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type PortainerK8sNamespaceInfo = Schema.Schema.Type<typeof PortainerK8sNamespaceInfoSchema>

export const PortainerK8sNodeLimitsSchema = Schema.Struct({
  CPU: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Memory: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type PortainerK8sNodeLimits = Schema.Schema.Type<typeof PortainerK8sNodeLimitsSchema>

export const PortainerK8sNodesLimitsSchema = Schema.Record(
  Schema.String,
  PortainerK8sNodeLimitsSchema,
)

export type PortainerK8sNodesLimits = Schema.Schema.Type<typeof PortainerK8sNodesLimitsSchema>

export const PortainerMembershipRoleSchema = Schema.Literals([0, 1, 2])

export type PortainerMembershipRole = Schema.Schema.Type<typeof PortainerMembershipRoleSchema>

export const PortainerOAuthSettingsSchema = Schema.Struct({
  AccessTokenURI: Schema.optionalKey(Schema.String),
  AuthStyle: Schema.optionalKey(Oauth2AuthStyleSchema),
  AuthorizationURI: Schema.optionalKey(Schema.String),
  ClientID: Schema.optionalKey(Schema.String),
  ClientSecret: Schema.optionalKey(Schema.String),
  DefaultTeamID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  KubeSecretKey: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  LogoutURI: Schema.optionalKey(Schema.String),
  OAuthAutoCreateUsers: Schema.optionalKey(Schema.Boolean),
  RedirectURI: Schema.optionalKey(Schema.String),
  ResourceURI: Schema.optionalKey(Schema.String),
  SSO: Schema.optionalKey(Schema.Boolean),
  Scopes: Schema.optionalKey(Schema.String),
  UserIdentifier: Schema.optionalKey(Schema.String),
})

export type PortainerOAuthSettings = Schema.Schema.Type<typeof PortainerOAuthSettingsSchema>

export const PortainerQuayRegistryDataSchema = Schema.Struct({
  OrganisationName: Schema.optionalKey(Schema.String),
  UseOrganisation: Schema.optionalKey(Schema.Boolean),
})

export type PortainerQuayRegistryData = Schema.Schema.Type<typeof PortainerQuayRegistryDataSchema>

export const PortainerRegistryTypeSchema = Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7, 8])

export type PortainerRegistryType = Schema.Schema.Type<typeof PortainerRegistryTypeSchema>

export const PortainerRegistryManagementConfigurationSchema = Schema.Struct({
  AccessToken: Schema.optionalKey(Schema.String),
  AccessTokenExpiry: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Authentication: Schema.optionalKey(Schema.Boolean),
  Ecr: Schema.optionalKey(PortainerEcrDataSchema),
  Password: Schema.optionalKey(Schema.String),
  TLSConfig: Schema.optionalKey(PortainerTLSConfigurationSchema),
  Type: Schema.optionalKey(PortainerRegistryTypeSchema),
  Username: Schema.optionalKey(Schema.String),
})

export type PortainerRegistryManagementConfiguration = Schema.Schema.Type<
  typeof PortainerRegistryManagementConfigurationSchema
>

export const PortainerRegistryAccessPoliciesSchema = Schema.Struct({
  Namespaces: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Kubernetes specific fields (with kubernetes, namespaces have access to a registry, if users/teams have access to the same namespace, they have access to the registry)',
    }),
  ),
  TeamAccessPolicies: Schema.optionalKey(PortainerTeamAccessPoliciesSchema),
  UserAccessPolicies: Schema.optionalKey(
    PortainerUserAccessPoliciesSchema.annotate({
      description: 'Docker specific fields (with docker, users/teams have access to a registry)',
    }),
  ),
})

export type PortainerRegistryAccessPolicies = Schema.Schema.Type<
  typeof PortainerRegistryAccessPoliciesSchema
>

export const PortainerRegistryAccessesSchema = Schema.Record(
  Schema.String,
  PortainerRegistryAccessPoliciesSchema,
)

export type PortainerRegistryAccesses = Schema.Schema.Type<typeof PortainerRegistryAccessesSchema>

export const PortainerRegistrySchema = Schema.Struct({
  AccessToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Stores temporary access token' }),
  ),
  AccessTokenExpiry: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Authentication: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Is authentication against this registry enabled',
      jsonSchemaExamples: [true],
    }),
  ),
  AuthorizedTeams: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Deprecated in DBVersion == 18',
    }),
  ),
  AuthorizedUsers: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Deprecated in DBVersion == 18',
    }),
  ),
  BaseURL: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Base URL, introduced for ProGet registry',
      jsonSchemaExamples: ['registry.mydomain.tld:2375'],
    }),
  ),
  Ecr: Schema.optionalKey(PortainerEcrDataSchema),
  Github: Schema.optionalKey(PortainerGithubRegistryDataSchema),
  Gitlab: Schema.optionalKey(PortainerGitlabRegistryDataSchema),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Registry Identifier',
      jsonSchemaExamples: [1],
    }),
  ),
  ManagementConfiguration: Schema.optionalKey(PortainerRegistryManagementConfigurationSchema),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Registry Name', jsonSchemaExamples: ['my-registry'] }),
  ),
  Password: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Password or SecretAccessKey used to authenticate against this registry',
      jsonSchemaExamples: ['registry_password'],
    }),
  ),
  Quay: Schema.optionalKey(PortainerQuayRegistryDataSchema),
  RegistryAccesses: Schema.optionalKey(PortainerRegistryAccessesSchema),
  TeamAccessPolicies: Schema.optionalKey(
    PortainerTeamAccessPoliciesSchema.annotate({ description: 'Deprecated in DBVersion == 31' }),
  ),
  Type: Schema.optionalKey(
    PortainerRegistryTypeSchema.annotate({
      description:
        'Registry Type (1 - Quay, 2 - Azure, 3 - Custom, 4 - Gitlab, 5 - ProGet, 6 - DockerHub, 7 - ECR)',
    }),
  ),
  URL: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL or IP address of the Docker registry',
      jsonSchemaExamples: ['registry.mydomain.tld:2375'],
    }),
  ),
  UserAccessPolicies: Schema.optionalKey(
    PortainerUserAccessPoliciesSchema.annotate({
      description: 'Deprecated fields\nDeprecated in DBVersion == 31',
    }),
  ),
  Username: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Username or AccessKeyID used to authenticate against this registry',
      jsonSchemaExamples: ['registry user'],
    }),
  ),
})

export type PortainerRegistry = Schema.Schema.Type<typeof PortainerRegistrySchema>

export const PortainerRoleSchema = Schema.Struct({
  Authorizations: Schema.optionalKey(
    PortainerAuthorizationsSchema.annotate({ description: 'Authorizations associated to a role' }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Role description',
      jsonSchemaExamples: ['Read-only access of all resources in an environment(endpoint)'],
    }),
  ),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Role Identifier',
      jsonSchemaExamples: [1],
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Role name', jsonSchemaExamples: ['HelpDesk'] }),
  ),
  Priority: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type PortainerRole = Schema.Schema.Type<typeof PortainerRoleSchema>

export const PortainerSSLSettingsSchema = Schema.Struct({
  certPath: Schema.optionalKey(Schema.String),
  httpEnabled: Schema.optionalKey(Schema.Boolean),
  keyPath: Schema.optionalKey(Schema.String),
  selfSigned: Schema.optionalKey(Schema.Boolean),
})

export type PortainerSSLSettings = Schema.Schema.Type<typeof PortainerSSLSettingsSchema>

export const PortainerSettingsSchema = Schema.Struct({
  AgentSecret: Schema.optionalKey(
    Schema.String.annotate({ description: 'Container environment parameter AGENT_SECRET' }),
  ),
  AllowBindMountsForRegularUsers: Schema.optionalKey(Schema.Boolean),
  AllowContainerCapabilitiesForRegularUsers: Schema.optionalKey(Schema.Boolean),
  AllowDeviceMappingForRegularUsers: Schema.optionalKey(Schema.Boolean),
  AllowHostNamespaceForRegularUsers: Schema.optionalKey(Schema.Boolean),
  AllowPrivilegedModeForRegularUsers: Schema.optionalKey(Schema.Boolean),
  AllowStackManagementForRegularUsers: Schema.optionalKey(Schema.Boolean),
  AllowVolumeBrowserForRegularUsers: Schema.optionalKey(Schema.Boolean),
  AuthenticationMethod: Schema.optionalKey(
    PortainerAuthenticationMethodSchema.annotate({
      description:
        'Active authentication method for the Portainer instance. Valid values are: 1 for internal, 2 for LDAP, or 3 for oauth',
      jsonSchemaExamples: [1],
    }),
  ),
  BlackListedLabels: Schema.optionalKey(
    Schema.Array(PortainerPairSchema).annotate({
      description:
        'A list of label name & value that will be used to hide containers when querying containers',
    }),
  ),
  DisplayDonationHeader: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Deprecated fields' }),
  ),
  DisplayExternalContributors: Schema.optionalKey(Schema.Boolean),
  Edge: Schema.optionalKey(PortainerEdgeSchema),
  EdgeAgentCheckinInterval: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The default check in interval for edge agent (in seconds)',
      jsonSchemaExamples: [5],
    }),
  ),
  EdgePortainerUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'EdgePortainerURL is the URL that is exposed to edge agents',
    }),
  ),
  EnableEdgeComputeFeatures: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether edge compute features are enabled' }),
  ),
  EnableHostManagementFeatures: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Deprecated fields v26' }),
  ),
  EnforceEdgeID: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'EnforceEdgeID makes Portainer store the Edge ID instead of accepting anyone',
      jsonSchemaExamples: [false],
    }),
  ),
  FeatureFlagSettings: Schema.optionalKey(Schema.Record(Schema.String, Schema.Boolean)),
  ForceSecureCookies: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'ForceSecureCookies forces the Secure attribute on auth cookies regardless of detected scheme.\nEnable when Portainer runs behind a TLS-terminating proxy.',
      jsonSchemaExamples: [false],
    }),
  ),
  GlobalDeploymentOptions: Schema.optionalKey(
    PortainerGlobalDeploymentOptionsSchema.annotate({
      description: 'Deployment options for encouraging git ops workflows',
    }),
  ),
  HelmRepositoryURL: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Helm repository URL, defaults to "https://charts.bitnami.com/bitnami"',
      jsonSchemaExamples: ['https://charts.bitnami.com/bitnami'],
    }),
  ),
  InternalAuthSettings: Schema.optionalKey(PortainerInternalAuthSettingsSchema),
  IsDockerDesktopExtension: Schema.optionalKey(Schema.Boolean),
  KubeconfigExpiry: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The expiry of a Kubeconfig',
      jsonSchemaExamples: ['24h'],
    }),
  ),
  KubectlShellImage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'KubectlImage, defaults to portainer/kubectl-shell',
      jsonSchemaExamples: ['portainer/kubectl-shell'],
    }),
  ),
  LDAPSettings: Schema.optionalKey(PortainerLDAPSettingsSchema),
  LogoURL: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URL to a logo that will be displayed on the login page as well as on top of the sidebar. Will use default Portainer logo when value is empty string',
      jsonSchemaExamples: ['https://mycompany.mydomain.tld/logo.png'],
    }),
  ),
  OAuthSettings: Schema.optionalKey(PortainerOAuthSettingsSchema),
  SnapshotInterval: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The interval in which environment(endpoint) snapshots are created',
      jsonSchemaExamples: ['5m'],
    }),
  ),
  TemplatesURL: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URL to the templates that will be displayed in the UI when navigating to App Templates',
      jsonSchemaExamples: [
        'https://raw.githubusercontent.com/portainer/templates/master/templates.json',
      ],
    }),
  ),
  TrustOnFirstConnect: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'TrustOnFirstConnect makes Portainer accepting edge agent connection by default',
      jsonSchemaExamples: [false],
    }),
  ),
  UserSessionTimeout: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The duration of a user session',
      jsonSchemaExamples: ['5m'],
    }),
  ),
})

export type PortainerSettings = Schema.Schema.Type<typeof PortainerSettingsSchema>

export const PortainerSourceTypeSchema = Schema.Literals([0, 1, 2, 3])

export type PortainerSourceType = Schema.Schema.Type<typeof PortainerSourceTypeSchema>

export const PortainerSourceSchema = Schema.Struct({
  administratorsOnly: Schema.optionalKey(Schema.Boolean),
  git: Schema.optionalKey(GittypesGitSourceSchema),
  helm: Schema.optionalKey(PortainerHelmConfigSchema),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] })),
  interval: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['5m'] })),
  lastSync: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1587399600] }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my-source'] })),
  ownerID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  public: Schema.optionalKey(Schema.Boolean),
  registry: Schema.optionalKey(PortainerRegistrySchema),
  status: Schema.optionalKey(PortainerSourceStatusSchema),
  statusError: Schema.optionalKey(Schema.String),
  teamAccesses: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  type: Schema.optionalKey(PortainerSourceTypeSchema.annotate({ jsonSchemaExamples: [1] })),
  userAccesses: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
})

export type PortainerSource = Schema.Schema.Type<typeof PortainerSourceSchema>

export const PortainerStackStatusSchema = Schema.Literals([0, 1, 2, 3, 4])

export type PortainerStackStatus = Schema.Schema.Type<typeof PortainerStackStatusSchema>

export const PortainerStackDeploymentStatusSchema = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.annotate({ description: 'populated on Error entries' }),
  ),
  Status: Schema.optionalKey(PortainerStackStatusSchema),
  Time: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type PortainerStackDeploymentStatus = Schema.Schema.Type<
  typeof PortainerStackDeploymentStatusSchema
>

export const PortainerStackOptionSchema = Schema.Struct({
  HelmAtomic: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Enable atomic rollback on failure (Helm --atomic flag for Kubernetes Helm stacks)',
      jsonSchemaExamples: [false],
    }),
  ),
  Prune: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Prune services that are no longer referenced',
      jsonSchemaExamples: [false],
    }),
  ),
})

export type PortainerStackOption = Schema.Schema.Type<typeof PortainerStackOptionSchema>

export const PortainerStackSchema = Schema.Struct({
  AdditionalFiles: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Only applies when deploying stack with multiple files',
    }),
  ),
  AutoUpdate: Schema.optionalKey(
    PortainerAutoUpdateSettingsSchema.annotate({
      description: 'The GitOps update settings of a git stack',
    }),
  ),
  CreatedBy: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The username which created this stack',
      jsonSchemaExamples: ['admin'],
    }),
  ),
  CreationDate: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The date in unix time when stack was created',
      jsonSchemaExamples: [1587399600],
    }),
  ),
  CurrentDeploymentInfo: Schema.optionalKey(
    PortainerStackDeploymentInfoSchema.annotate({
      description:
        'CurrentDeploymentInfo records the git repository state at the time of the last actual deployment.',
    }),
  ),
  DeploymentStartStatus: Schema.optionalKey(
    PortainerStackStatusSchema.annotate({
      description:
        'DeploymentStartStatus is the stack status captured when the current\ndeployment starts. It is used by deployment logic during the current\ndeployment attempt and is cleared/replaced when a new deployment begins.',
      jsonSchemaExamples: [1],
    }),
  ),
  DeploymentStatus: Schema.optionalKey(
    Schema.Array(PortainerStackDeploymentStatusSchema).annotate({
      description:
        'DeploymentStatus records the status progression of the current deployment.\nCleared when a new deployment starts.',
    }),
  ),
  EndpointId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Environment(Endpoint) identifier. Reference the environment(endpoint) that will be used for deployment',
      jsonSchemaExamples: [1],
    }),
  ),
  EntryPoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'EntryPoint is the path to the config file relative to the project root.\nNOTE: For git stacks this mirrors GitConfig.ConfigFilePath and the two are kept in sync\nby stackUpdateGit. The deploy command builder (compose_unpacker_cmd_builder) uses this\nfield directly; Kubernetes deploy and git clone operations use GitConfig.ConfigFilePath.',
      jsonSchemaExamples: ['docker-compose.yml'],
    }),
  ),
  Env: Schema.optionalKey(
    Schema.Array(PortainerPairSchema).annotate({
      description: 'A list of environment(endpoint) variables used during stack deployment',
    }),
  ),
  FromAppTemplate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the stack is from a app template',
      jsonSchemaExamples: [false],
    }),
  ),
  GitConfig: Schema.optionalKey(
    GittypesRepoConfigSchema.annotate({
      description:
        'GitConfig is the git repository configuration for git-backed stacks.\nDeprecated: loaded from Source via WorkflowID; kept for DB backwards-compatibility only.\nNon-migration code must not read or write this field; use Source records instead.',
    }),
  ),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Stack Identifier',
      jsonSchemaExamples: [1],
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Stack name', jsonSchemaExamples: ['myStack'] }),
  ),
  Namespace: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Kubernetes namespace if stack is a kube application',
      jsonSchemaExamples: ['default'],
    }),
  ),
  Option: Schema.optionalKey(
    PortainerStackOptionSchema.annotate({ description: 'The stack deployment option' }),
  ),
  ProjectPath: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Path on disk to the repository hosting the Stack file',
      jsonSchemaExamples: ['/data/compose/myStack_jpofkc0i9uo9wtx1zesuk649w'],
    }),
  ),
  ResourceControl: Schema.optionalKey(PortainerResourceControlSchema),
  Status: Schema.optionalKey(
    PortainerStackStatusSchema.annotate({
      description: 'Stack status (1 - active, 2 - inactive, 3 - deploying, 4 - error)',
      jsonSchemaExamples: [1],
    }),
  ),
  SwarmId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Cluster identifier of the Swarm cluster where the stack is deployed',
      jsonSchemaExamples: ['jpofkc0i9uo9wtx1zesuk649w'],
    }),
  ),
  Type: Schema.optionalKey(
    PortainerStackTypeSchema.annotate({
      description: 'Stack type. 1 for a Swarm stack, 2 for a Compose stack',
      jsonSchemaExamples: [2],
    }),
  ),
  UpdateDate: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The date in unix time when stack was last updated',
      jsonSchemaExamples: [1587399600],
    }),
  ),
  UpdatedBy: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The username which last updated this stack',
      jsonSchemaExamples: ['bob'],
    }),
  ),
  WorkflowID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'WorkflowID is the ID of the Workflow that owns the Source for this stack.',
    }),
  ),
})

export type PortainerStack = Schema.Schema.Type<typeof PortainerStackSchema>

export const PortainerTagSchema = Schema.Struct({
  EndpointGroups: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Boolean).annotate({
      description: 'A set of environment(endpoint) group ids that have this tag',
    }),
  ),
  Endpoints: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Boolean).annotate({
      description: 'A set of environment(endpoint) ids that have this tag',
    }),
  ),
  ID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Tag identifier',
      jsonSchemaExamples: [1],
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Tag name', jsonSchemaExamples: ['org/acme'] }),
  ),
})

export type PortainerTag = Schema.Schema.Type<typeof PortainerTagSchema>

export const PortainerTeamSchema = Schema.Struct({
  DenyPortainerAccess: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether members of this team are denied access to Portainer itself (EE only)',
      jsonSchemaExamples: [false],
    }),
  ),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Team Identifier',
      jsonSchemaExamples: [1],
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Team name', jsonSchemaExamples: ['developers'] }),
  ),
})

export type PortainerTeam = Schema.Schema.Type<typeof PortainerTeamSchema>

export const PortainerTeamMembershipSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Membership Identifier',
      jsonSchemaExamples: [1],
    }),
  ),
  Role: Schema.optionalKey(
    PortainerMembershipRoleSchema.annotate({
      description: 'Team role (1 for team leader and 2 for team member)',
      jsonSchemaExamples: [1],
    }),
  ),
  TeamID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Team identifier',
      jsonSchemaExamples: [1],
    }),
  ),
  UserID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'User identifier',
      jsonSchemaExamples: [1],
    }),
  ),
})

export type PortainerTeamMembership = Schema.Schema.Type<typeof PortainerTeamMembershipSchema>

export const PortainerTemplateEnvSelectSchema = Schema.Struct({
  default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Will set this choice as the default choice',
      jsonSchemaExamples: [false],
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Some text that will displayed as a choice',
      jsonSchemaExamples: ['text value'],
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A value that will be associated to the choice',
      jsonSchemaExamples: ['value'],
    }),
  ),
})

export type PortainerTemplateEnvSelect = Schema.Schema.Type<typeof PortainerTemplateEnvSelectSchema>

export const PortainerTemplateEnvSchema = Schema.Struct({
  default: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Default value that will be set for the variable',
      jsonSchemaExamples: ['default_value'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Content of the tooltip that will be generated in the UI',
      jsonSchemaExamples: ['MySQL root account password'],
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Text for the label that will be generated in the UI',
      jsonSchemaExamples: ['Root password'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'name of the environment(endpoint) variable',
      jsonSchemaExamples: ['MYSQL_ROOT_PASSWORD'],
    }),
  ),
  preset: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If set to true, will not generate any input for this variable in the UI',
      jsonSchemaExamples: [false],
    }),
  ),
  select: Schema.optionalKey(
    Schema.Array(PortainerTemplateEnvSelectSchema).annotate({
      description: 'A list of name/value that will be used to generate a dropdown in the UI',
    }),
  ),
})

export type PortainerTemplateEnv = Schema.Schema.Type<typeof PortainerTemplateEnvSchema>

export const PortainerTemplateRepositorySchema = Schema.Struct({
  stackfile: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Path to the stack file inside the git repository',
      jsonSchemaExamples: ['./subfolder/docker-compose.yml'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URL of a git repository used to deploy a stack template. Mandatory for a Swarm/Compose stack template',
      jsonSchemaExamples: ['https://github.com/portainer/portainer-compose'],
    }),
  ),
})

export type PortainerTemplateRepository = Schema.Schema.Type<
  typeof PortainerTemplateRepositorySchema
>

export const PortainerTemplateTypeSchema = Schema.Literals([0, 1, 2, 3])

export type PortainerTemplateType = Schema.Schema.Type<typeof PortainerTemplateTypeSchema>

export const PortainerTemplateVolumeSchema = Schema.Struct({
  bind: Schema.optionalKey(
    Schema.String.annotate({ description: 'Path on the host', jsonSchemaExamples: ['/tmp'] }),
  ),
  container: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Path inside the container',
      jsonSchemaExamples: ['/data'],
    }),
  ),
  readonly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the volume used should be readonly',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type PortainerTemplateVolume = Schema.Schema.Type<typeof PortainerTemplateVolumeSchema>

export const PortainerTemplateSchema = Schema.Struct({
  administrator_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the template should be available to administrators only',
      jsonSchemaExamples: [true],
    }),
  ),
  categories: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of categories associated to the template',
      jsonSchemaExamples: [['database']],
    }),
  ),
  command: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The command that will be executed in a container template',
      jsonSchemaExamples: ['ls -lah'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of the template',
      jsonSchemaExamples: ['High performance web server'],
    }),
  ),
  env: Schema.optionalKey(
    Schema.Array(PortainerTemplateEnvSchema).annotate({
      description: 'A list of environment(endpoint) variables used during the template deployment',
    }),
  ),
  hostname: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Container hostname',
      jsonSchemaExamples: ['mycontainer'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Mandatory container/stack fields\nTemplate Identifier',
      jsonSchemaExamples: [1],
    }),
  ),
  image: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Mandatory container fields\nImage associated to a container template. Mandatory for a container template',
      jsonSchemaExamples: ['nginx:latest'],
    }),
  ),
  interactive: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the container should be started in\ninteractive mode (-i -t equivalent on the CLI)',
      jsonSchemaExamples: [true],
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(PortainerPairSchema).annotate({ description: 'Container labels' }),
  ),
  logo: Schema.optionalKey(
    Schema.String.annotate({
      description: "URL of the template's logo",
      jsonSchemaExamples: ['https://portainer.io/img/logo.svg'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional stack/container fields\nDefault name for the stack/container to be used on deployment',
      jsonSchemaExamples: ['mystackname'],
    }),
  ),
  network: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of a network that will be used on container deployment if it exists inside the environment(endpoint)',
      jsonSchemaExamples: ['mynet'],
    }),
  ),
  note: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A note that will be displayed in the UI. Supports HTML content',
      jsonSchemaExamples: ['This is my <b>custom</b> template'],
    }),
  ),
  platform: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Platform associated to the template.\nValid values are: 'linux', 'windows' or leave empty for multi-platform",
      jsonSchemaExamples: ['linux'],
    }),
  ),
  ports: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of ports exposed by the container',
      jsonSchemaExamples: [['8080:80/tcp']],
    }),
  ),
  privileged: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the container should be started in privileged mode',
      jsonSchemaExamples: [true],
    }),
  ),
  registry: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional container fields\nThe URL of a registry associated to the image for a container template',
      jsonSchemaExamples: ['quay.io'],
    }),
  ),
  repository: Schema.optionalKey(
    PortainerTemplateRepositorySchema.annotate({ description: 'Mandatory stack fields' }),
  ),
  restart_policy: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Container restart policy',
      jsonSchemaExamples: ['on-failure'],
    }),
  ),
  stackFile: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Mandatory Edge stack fields\nStack file used for this template',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title of the template', jsonSchemaExamples: ['Nginx'] }),
  ),
  type: Schema.optionalKey(
    PortainerTemplateTypeSchema.annotate({
      description:
        'Template type. Valid values are: 1 (container), 2 (Swarm stack), 3 (Compose stack), 4 (Compose edge stack)',
      jsonSchemaExamples: [1],
    }),
  ),
  volumes: Schema.optionalKey(
    Schema.Array(PortainerTemplateVolumeSchema).annotate({
      description: 'A list of volumes used during the container template deployment',
    }),
  ),
})

export type PortainerTemplate = Schema.Schema.Type<typeof PortainerTemplateSchema>

export const PortainerUserRoleSchema = Schema.Literals([0, 1, 2])

export type PortainerUserRole = Schema.Schema.Type<typeof PortainerUserRoleSchema>

export const PortainerUserThemeSettingsSchema = Schema.Struct({
  color: Schema.optionalKey(
    Schema.Literals(['dark', 'light', 'highcontrast', 'auto', '']).annotate({
      description: 'Color represents the color theme of the UI',
      jsonSchemaExamples: ['dark'],
    }),
  ),
})

export type PortainerUserThemeSettings = Schema.Schema.Type<typeof PortainerUserThemeSettingsSchema>

export const PortainerUserSchema = Schema.Struct({
  Id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'User Identifier',
    jsonSchemaExamples: [1],
  }),
  Role: PortainerUserRoleSchema.annotate({
    description: 'User role (1 for administrator account and 2 for regular account)',
    jsonSchemaExamples: [1],
  }),
  ThemeSettings: Schema.optionalKey(PortainerUserThemeSettingsSchema),
  TokenIssueAt: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  UseCache: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  Username: Schema.String.annotate({ jsonSchemaExamples: ['bob'] }),
})

export type PortainerUser = Schema.Schema.Type<typeof PortainerUserSchema>

export const PortainerWebhookTypeSchema = Schema.Literals([0, 1])

export type PortainerWebhookType = Schema.Schema.Type<typeof PortainerWebhookTypeSchema>

export const PortainerWebhookSchema = Schema.Struct({
  EndpointId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Webhook Identifier',
      jsonSchemaExamples: [1],
    }),
  ),
  RegistryId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ResourceId: Schema.optionalKey(Schema.String),
  Token: Schema.optionalKey(Schema.String),
  Type: Schema.optionalKey(
    PortainerWebhookTypeSchema.annotate({ description: 'Type of webhook (1 - service)' }),
  ),
})

export type PortainerWebhook = Schema.Schema.Type<typeof PortainerWebhookSchema>

export const RegistriesRegistryConfigurePayloadSchema = Schema.Struct({
  Authentication: Schema.Boolean.annotate({
    description: 'Is authentication against this registry enabled',
    jsonSchemaExamples: [false],
  }),
  Password: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Password used to authenticate against this registry. required when Authentication is true',
      jsonSchemaExamples: ['registry_password'],
    }),
  ),
  Region: Schema.optionalKey(Schema.String.annotate({ description: 'ECR region' })),
  TLS: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Use TLS', jsonSchemaExamples: [true] }),
  ),
  TLSCACertFile: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'The TLS CA certificate file',
    }),
  ),
  TLSCertFile: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'The TLS client certificate file',
    }),
  ),
  TLSKeyFile: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'The TLS client key file',
    }),
  ),
  TLSSkipVerify: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Skip the verification of the server TLS certificate',
      jsonSchemaExamples: [false],
    }),
  ),
  Username: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Username used to authenticate against this registry. Required when Authentication is true',
      jsonSchemaExamples: ['registry_user'],
    }),
  ),
})

export type RegistriesRegistryConfigurePayload = Schema.Schema.Type<
  typeof RegistriesRegistryConfigurePayloadSchema
>

export const RegistriesRegistryCreatePayloadSchema = Schema.Struct({
  Authentication: Schema.Boolean.annotate({
    description: 'Is authentication against this registry enabled',
    jsonSchemaExamples: [false],
  }),
  BaseURL: Schema.optionalKey(
    Schema.String.annotate({
      description: 'BaseURL required for ProGet registry',
      jsonSchemaExamples: ['registry.mydomain.tld:2375'],
    }),
  ),
  Ecr: Schema.optionalKey(
    PortainerEcrDataSchema.annotate({
      description: 'ECR specific details, required when type = 7',
    }),
  ),
  Gitlab: Schema.optionalKey(
    PortainerGitlabRegistryDataSchema.annotate({
      description: 'Gitlab specific details, required when type = 4',
    }),
  ),
  Name: Schema.String.annotate({
    description: 'Name that will be used to identify this registry',
    jsonSchemaExamples: ['my-registry'],
  }),
  Password: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Password used to authenticate against this registry. required when Authentication is true',
      jsonSchemaExamples: ['registry_password'],
    }),
  ),
  Quay: Schema.optionalKey(
    PortainerQuayRegistryDataSchema.annotate({
      description: 'Quay specific details, required when type = 1',
    }),
  ),
  TLS: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Use TLS', jsonSchemaExamples: [true] }),
  ),
  Type: PortainerRegistryTypeSchema.annotate({
    description:
      'Registry Type. Valid values are:\n\t1 (Quay.io),\n\t2 (Azure container registry),\n\t3 (custom registry),\n\t4 (Gitlab registry),\n\t5 (ProGet registry),\n\t6 (DockerHub)\n\t7 (ECR)',
    jsonSchemaExamples: [1],
  }),
  URL: Schema.String.annotate({
    description: 'URL or IP address of the Docker registry',
    jsonSchemaExamples: ['registry.mydomain.tld:2375/feed'],
  }),
  Username: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Username used to authenticate against this registry. Required when Authentication is true',
      jsonSchemaExamples: ['registry_user'],
    }),
  ),
})

export type RegistriesRegistryCreatePayload = Schema.Schema.Type<
  typeof RegistriesRegistryCreatePayloadSchema
>

export const RegistriesRegistryPingPayloadSchema = Schema.Struct({
  Password: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Password used to authenticate against this registry',
      jsonSchemaExamples: ['registry_password'],
    }),
  ),
  TLS: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Use TLS', jsonSchemaExamples: [true] }),
  ),
  Type: PortainerRegistryTypeSchema.annotate({
    description:
      'Registry Type. Valid values are:\n\t1 (Quay.io),\n\t2 (Azure container registry),\n\t3 (custom registry),\n\t4 (Gitlab registry),\n\t5 (ProGet registry),\n\t6 (DockerHub)\n\t7 (ECR)\n\t8 (Github registry)',
    jsonSchemaExamples: [6],
  }),
  URL: Schema.String.annotate({
    description: 'URL or IP address of the Docker registry',
    jsonSchemaExamples: ['registry-1.docker.io'],
  }),
  Username: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Username used to authenticate against this registry',
      jsonSchemaExamples: ['registry_user'],
    }),
  ),
})

export type RegistriesRegistryPingPayload = Schema.Schema.Type<
  typeof RegistriesRegistryPingPayloadSchema
>

export const RegistriesRegistryPingResponseSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Message provides details about the connection test result',
      jsonSchemaExamples: ['Registry connection successful'],
    }),
  ),
  success: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Success indicates if the registry connection was successful',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type RegistriesRegistryPingResponse = Schema.Schema.Type<
  typeof RegistriesRegistryPingResponseSchema
>

export const RegistriesRegistryUpdatePayloadSchema = Schema.Struct({
  Authentication: Schema.Boolean.annotate({
    description: 'Is authentication against this registry enabled',
    jsonSchemaExamples: [false],
  }),
  BaseURL: Schema.optionalKey(
    Schema.String.annotate({
      description: 'BaseURL is used for quay registry',
      jsonSchemaExamples: ['registry.mydomain.tld:2375'],
    }),
  ),
  Ecr: Schema.optionalKey(PortainerEcrDataSchema.annotate({ description: 'ECR data' })),
  Name: Schema.String.annotate({
    description: 'Name that will be used to identify this registry',
    jsonSchemaExamples: ['my-registry'],
  }),
  Password: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Password used to authenticate against this registry. required when Authentication is true',
      jsonSchemaExamples: ['registry_password'],
    }),
  ),
  Quay: Schema.optionalKey(PortainerQuayRegistryDataSchema.annotate({ description: 'Quay data' })),
  RegistryAccesses: Schema.optionalKey(
    PortainerRegistryAccessesSchema.annotate({ description: 'Registry access control' }),
  ),
  URL: Schema.String.annotate({
    description: 'URL or IP address of the Docker registry',
    jsonSchemaExamples: ['registry.mydomain.tld:2375'],
  }),
  Username: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Username used to authenticate against this registry. Required when Authentication is true',
      jsonSchemaExamples: ['registry_user'],
    }),
  ),
})

export type RegistriesRegistryUpdatePayload = Schema.Schema.Type<
  typeof RegistriesRegistryUpdatePayloadSchema
>

export const ReleaseFileSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Data is the template as byte data.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name is the path-like name of the template.' }),
  ),
})

export type ReleaseFile = Schema.Schema.Type<typeof ReleaseFileSchema>

export const ReleaseDependencySchema = Schema.Struct({
  alias: Schema.optionalKey(
    Schema.String.annotate({ description: 'Alias usable alias to be used for the chart' }),
  ),
  condition: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A yaml path that resolves to a boolean, used for enabling/disabling charts (e.g. subchart1.enabled )',
    }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enabled bool determines if chart should be loaded' }),
  ),
  'import-values': Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description:
        'ImportValues holds the mapping of source values to parent key to be imported. Each item can be a\nstring or pair of child/parent sublist items.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Name is the name of the dependency.\n\nThis must mach the name in the dependency's Chart.yaml.",
    }),
  ),
  repository: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL to the repository.\n\nAppending `index.yaml` to this string should result in a URL that can be\nused to fetch the repository index.',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Tags can be used to group charts for enabling/disabling together',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Version is the version (range) of this chart.\n\nA lock file will always produce a single version, while a dependency\nmay contain a semantic version range.',
    }),
  ),
})

export type ReleaseDependency = Schema.Schema.Type<typeof ReleaseDependencySchema>

export const ReleaseLockSchema = Schema.Struct({
  dependencies: Schema.optionalKey(
    Schema.Array(ReleaseDependencySchema).annotate({
      description: 'Dependencies is the list of dependencies that this lock file has locked.',
    }),
  ),
  digest: Schema.optionalKey(
    Schema.String.annotate({ description: 'Digest is a hash of the dependencies in Chart.yaml.' }),
  ),
  generated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Generated is the date the lock file was last generated.',
    }),
  ),
})

export type ReleaseLock = Schema.Schema.Type<typeof ReleaseLockSchema>

export const ReleaseMaintainerSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Email is an optional email address to contact the named maintainer',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name is a user name or organization name' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL is an optional URL to an address for the named maintainer',
    }),
  ),
})

export type ReleaseMaintainer = Schema.Schema.Type<typeof ReleaseMaintainerSchema>

export const ReleaseMetadataSchema = Schema.Struct({
  annotations: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Annotations are additional mappings uninterpreted by Helm,\nmade available for inspection by other applications.',
    }),
  ),
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'The API Version of this chart. Required.' }),
  ),
  appVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The version of the application enclosed inside of this chart.',
    }),
  ),
  condition: Schema.optionalKey(
    Schema.String.annotate({ description: 'The condition to check to enable chart' }),
  ),
  dependencies: Schema.optionalKey(
    Schema.Array(ReleaseDependencySchema).annotate({
      description: 'Dependencies are a list of dependencies for a chart.',
    }),
  ),
  deprecated: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether or not this chart is deprecated' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A one-sentence description of the chart' }),
  ),
  home: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL to a relevant project page, git repo, or contact person',
    }),
  ),
  icon: Schema.optionalKey(Schema.String.annotate({ description: 'The URL to an icon file.' })),
  keywords: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'A list of string keywords' }),
  ),
  kubeVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'KubeVersion is a SemVer constraint specifying the version of Kubernetes required.',
    }),
  ),
  maintainers: Schema.optionalKey(
    Schema.Array(ReleaseMaintainerSchema).annotate({
      description: 'A list of name and URL/email address combinations for the maintainer(s)',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the chart. Required.' }),
  ),
  sources: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Source is the URL to the source code of this chart',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tags to check to enable chart' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Specifies the chart type: application or library' }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A SemVer 2 conformant version string of the chart. Required.',
    }),
  ),
})

export type ReleaseMetadata = Schema.Schema.Type<typeof ReleaseMetadataSchema>

export const ReleaseChartSchema = Schema.Struct({
  files: Schema.optionalKey(
    Schema.Array(ReleaseFileSchema).annotate({
      description: 'Files are miscellaneous files in a chart archive,\ne.g. README, LICENSE, etc.',
    }),
  ),
  lock: Schema.optionalKey(
    ReleaseLockSchema.annotate({ description: 'Lock is the contents of Chart.lock.' }),
  ),
  metadata: Schema.optionalKey(
    ReleaseMetadataSchema.annotate({ description: 'Metadata is the contents of the Chartfile.' }),
  ),
  schema: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Schema is an optional JSON schema for imposing structure on Values',
    }),
  ),
  templates: Schema.optionalKey(
    Schema.Array(ReleaseFileSchema).annotate({ description: 'Templates for this chart.' }),
  ),
  values: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description: 'Values are default config for this chart.',
    }),
  ),
})

export type ReleaseChart = Schema.Schema.Type<typeof ReleaseChartSchema>

export const ReleaseChartReferenceSchema = Schema.Struct({
  chartPath: Schema.optionalKey(Schema.String),
  registryID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  repoURL: Schema.optionalKey(Schema.String),
})

export type ReleaseChartReference = Schema.Schema.Type<typeof ReleaseChartReferenceSchema>

export const UnstructuredUnstructuredSchema = Schema.Struct({
  Object: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Object is a JSON compatible map with string, float, int, bool, []interface{}, or\nmap[string]interface{}\nchildren.',
    }),
  ),
})

export type UnstructuredUnstructured = Schema.Schema.Type<typeof UnstructuredUnstructuredSchema>

export const ReleaseInfoSchema = Schema.Struct({
  deleted: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deleted tracks when this object was deleted.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description is human-friendly "log entry" about this release.',
    }),
  ),
  first_deployed: Schema.optionalKey(
    Schema.String.annotate({
      description: 'FirstDeployed is when the release was first deployed.',
    }),
  ),
  last_deployed: Schema.optionalKey(
    Schema.String.annotate({ description: 'LastDeployed is when the release was last deployed.' }),
  ),
  notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Contains the rendered templates/NOTES.txt if available',
    }),
  ),
  resources: Schema.optionalKey(
    Schema.Array(UnstructuredUnstructuredSchema).annotate({
      description: 'Resources is the list of resources that are part of the release',
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'Status is the current state of the release' }),
  ),
})

export type ReleaseInfo = Schema.Schema.Type<typeof ReleaseInfoSchema>

export const ReleaseValuesSchema = Schema.Struct({
  computedValues: Schema.optionalKey(Schema.String),
  userSuppliedValues: Schema.optionalKey(Schema.String),
})

export type ReleaseValues = Schema.Schema.Type<typeof ReleaseValuesSchema>

export const ReleaseReleaseSchema = Schema.Struct({
  appVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'AppVersion is the app version of the release.' }),
  ),
  chart: Schema.optionalKey(
    ReleaseChartSchema.annotate({ description: 'Chart is the chart that was released.' }),
  ),
  chartReference: Schema.optionalKey(
    ReleaseChartReferenceSchema.annotate({
      description: 'ChartReference are the labels that are used to identify the chart source.',
    }),
  ),
  config: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        'Config is the set of extra Values added to the chart.\nThese values override the default values inside of the chart.',
    }),
  ),
  hooks: Schema.optionalKey(
    Schema.Array(GithubComPortainerPortainerPkgLibhelmReleaseHookSchema).annotate({
      description: 'Hooks are all of the hooks declared for this release.',
    }),
  ),
  info: Schema.optionalKey(
    ReleaseInfoSchema.annotate({ description: 'Info provides information about a release' }),
  ),
  manifest: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Manifest is the string representation of the rendered template.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name is the name of the release' }),
  ),
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Namespace is the kubernetes namespace of the release.',
    }),
  ),
  stackID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'StackID is the ID of the Portainer stack associated with this release (if using GitOps)',
    }),
  ),
  values: Schema.optionalKey(
    ReleaseValuesSchema.annotate({
      description: 'Values are the values used to deploy the chart.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Version is an int which represents the revision of the release.',
    }),
  ),
})

export type ReleaseRelease = Schema.Schema.Type<typeof ReleaseReleaseSchema>

export const ReleaseReleaseElementSchema = Schema.Struct({
  appVersion: Schema.optionalKey(Schema.String),
  chart: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  namespace: Schema.optionalKey(Schema.String),
  revision: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
  updated: Schema.optionalKey(Schema.String),
})

export type ReleaseReleaseElement = Schema.Schema.Type<typeof ReleaseReleaseElementSchema>

export const ResourcecontrolsResourceControlCreatePayloadSchema = Schema.Struct({
  AdministratorsOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Permit access to resource only to admins',
      jsonSchemaExamples: [true],
    }),
  ),
  Public: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Permit access to the associated resource to any user',
      jsonSchemaExamples: [true],
    }),
  ),
  ResourceID: Schema.String.annotate({
    jsonSchemaExamples: ['617c5f22bb9b023d6daab7cba43a57576f83492867bc767d1c59416b065e5f08'],
  }),
  SubResourceIDs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of Docker resources that will inherit this access control',
      jsonSchemaExamples: [['617c5f22bb9b023d6daab7cba43a57576f83492867bc767d1c59416b065e5f08']],
    }),
  ),
  Teams: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'List of team identifiers with access to the associated resource',
      jsonSchemaExamples: [[56, 7]],
    }),
  ),
  Type: PortainerResourceControlTypeSchema.annotate({
    description:
      'Type of Resource. Valid values are: 1 - container, 2 - service\n3 - volume, 4 - network, 5 - secret, 6 - stack, 7 - config, 8 - custom template, 9 - azure-container-group',
    jsonSchemaExamples: [1],
  }),
  Users: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'List of user identifiers with access to the associated resource',
      jsonSchemaExamples: [[1, 4]],
    }),
  ),
})

export type ResourcecontrolsResourceControlCreatePayload = Schema.Schema.Type<
  typeof ResourcecontrolsResourceControlCreatePayloadSchema
>

export const ResourcecontrolsResourceControlUpdatePayloadSchema = Schema.Struct({
  AdministratorsOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Permit access to resource only to admins',
      jsonSchemaExamples: [true],
    }),
  ),
  Public: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Permit access to the associated resource to any user',
      jsonSchemaExamples: [true],
    }),
  ),
  Teams: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'List of team identifiers with access to the associated resource',
      jsonSchemaExamples: [[7]],
    }),
  ),
  Users: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'List of user identifiers with access to the associated resource',
      jsonSchemaExamples: [[4]],
    }),
  ),
})

export type ResourcecontrolsResourceControlUpdatePayload = Schema.Schema.Type<
  typeof ResourcecontrolsResourceControlUpdatePayloadSchema
>

export const SettingsPublicSettingsResponseSchema = Schema.Struct({
  AuthenticationMethod: Schema.optionalKey(
    PortainerAuthenticationMethodSchema.annotate({
      description:
        'Active authentication method for the Portainer instance. Valid values are: 1 for internal, 2 for LDAP, or 3 for oauth',
      jsonSchemaExamples: [1],
    }),
  ),
  Edge: Schema.optionalKey(
    Schema.Struct({
      CheckinInterval: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The check in interval for edge agent (in seconds) - used in non async mode [seconds]',
          jsonSchemaExamples: [60],
        }),
      ),
      CommandInterval: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The command list interval for edge agent - used in edge async mode [seconds]',
          jsonSchemaExamples: [60],
        }),
      ),
      PingInterval: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The ping interval for edge agent - used in edge async mode [seconds]',
          jsonSchemaExamples: [60],
        }),
      ),
      SnapshotInterval: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The snapshot interval for edge agent - used in edge async mode [seconds]',
          jsonSchemaExamples: [60],
        }),
      ),
    }),
  ),
  EnableEdgeComputeFeatures: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether edge compute features are enabled',
      jsonSchemaExamples: [true],
    }),
  ),
  Features: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Boolean).annotate({
      description: 'Supported feature flags',
    }),
  ),
  GlobalDeploymentOptions: Schema.optionalKey(
    PortainerGlobalDeploymentOptionsSchema.annotate({
      description: 'Deployment options for encouraging deployment as code',
    }),
  ),
  IsDockerDesktopExtension: Schema.optionalKey(
    Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  ),
  KubeconfigExpiry: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))).annotate({
    description: 'The expiry of a Kubeconfig',
    jsonSchemaExamples: ['24h'],
  }),
  LogoURL: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URL to a logo that will be displayed on the login page as well as on top of the sidebar. Will use default Portainer logo when value is empty string',
      jsonSchemaExamples: ['https://mycompany.mydomain.tld/logo.png'],
    }),
  ),
  OAuthLoginURI: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL used for oauth login',
      jsonSchemaExamples: ['https://gitlab.com/oauth'],
    }),
  ),
  OAuthLogoutURI: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL used for oauth logout',
      jsonSchemaExamples: ['https://gitlab.com/oauth/logout'],
    }),
  ),
  RequiredPasswordLength: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The minimum required length for a password of any user when using internal auth mode',
      jsonSchemaExamples: [1],
    }),
  ),
  RequiresSetupToken: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the setup wizard must send the X-Setup-Token header for admin init / restore',
      jsonSchemaExamples: [false],
    }),
  ),
  TeamSync: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether team sync is enabled',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type SettingsPublicSettingsResponse = Schema.Schema.Type<
  typeof SettingsPublicSettingsResponseSchema
>

export const SettingsSettingsUpdatePayloadSchema = Schema.Struct({
  AuthenticationMethod: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Active authentication method for the Portainer instance. Valid values are: 1 for internal, 2 for LDAP, or 3 for oauth',
      jsonSchemaExamples: [1],
    }),
  ),
  BlackListedLabels: Schema.optionalKey(
    Schema.Array(PortainerPairSchema).annotate({
      description:
        'A list of label name & value that will be used to hide containers when querying containers',
    }),
  ),
  EdgeAgentCheckinInterval: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [5] }),
  ),
  EdgePortainerURL: Schema.optionalKey(
    Schema.String.annotate({
      description: 'EdgePortainerURL is the URL that is exposed to edge agents',
    }),
  ),
  EnableEdgeComputeFeatures: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether edge compute features are enabled',
      jsonSchemaExamples: [true],
    }),
  ),
  EnforceEdgeID: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'EnforceEdgeID makes Portainer store the Edge ID instead of accepting anyone',
      jsonSchemaExamples: [false],
    }),
  ),
  ForceSecureCookies: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'ForceSecureCookies forces the Secure attribute on auth cookies regardless of the detected scheme',
      jsonSchemaExamples: [false],
    }),
  ),
  GlobalDeploymentOptions: Schema.optionalKey(
    PortainerGlobalDeploymentOptionsSchema.annotate({
      description: 'Deployment options for encouraging deployment as code',
    }),
  ),
  HelmRepositoryURL: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Helm repository URL',
      jsonSchemaExamples: ['https://charts.bitnami.com/bitnami'],
    }),
  ),
  InternalAuthSettings: Schema.optionalKey(PortainerInternalAuthSettingsSchema),
  KubeconfigExpiry: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))).annotate({
    description: 'The expiry of a Kubeconfig',
    jsonSchemaExamples: ['24h'],
  }),
  KubectlShellImage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Kubectl Shell Image',
      jsonSchemaExamples: ['portainer/kubectl-shell:latest'],
    }),
  ),
  LDAPSettings: Schema.optionalKey(PortainerLDAPSettingsSchema),
  LogoURL: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URL to a logo that will be displayed on the login page as well as on top of the sidebar. Will use default Portainer logo when value is empty string',
      jsonSchemaExamples: ['https://mycompany.mydomain.tld/logo.png'],
    }),
  ),
  OAuthSettings: Schema.optionalKey(PortainerOAuthSettingsSchema),
  SnapshotInterval: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The interval in which environment(endpoint) snapshots are created',
      jsonSchemaExamples: ['5m'],
    }),
  ),
  TemplatesURL: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URL to the templates that will be displayed in the UI when navigating to App Templates',
      jsonSchemaExamples: [
        'https://raw.githubusercontent.com/portainer/templates/master/templates.json',
      ],
    }),
  ),
  TrustOnFirstConnect: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'TrustOnFirstConnect makes Portainer accepting edge agent connection by default',
      jsonSchemaExamples: [false],
    }),
  ),
  UserSessionTimeout: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The duration of a user session',
      jsonSchemaExamples: ['5m'],
    }),
  ),
})

export type SettingsSettingsUpdatePayload = Schema.Schema.Type<
  typeof SettingsSettingsUpdatePayloadSchema
>

export const SourcesConnectionTestResultSchema = Schema.Struct({
  error: Schema.optionalKey(Schema.String),
  success: Schema.optionalKey(Schema.Boolean),
})

export type SourcesConnectionTestResult = Schema.Schema.Type<
  typeof SourcesConnectionTestResultSchema
>

export const SourcesGitAuthenticationPayloadSchema = Schema.Struct({
  password: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
})

export type SourcesGitAuthenticationPayload = Schema.Schema.Type<
  typeof SourcesGitAuthenticationPayloadSchema
>

export const SourcesGitAuthenticationUpdatePayloadSchema = Schema.Struct({
  password: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
})

export type SourcesGitAuthenticationUpdatePayload = Schema.Schema.Type<
  typeof SourcesGitAuthenticationUpdatePayloadSchema
>

export const SourcesGitSourceCreatePayloadSchema = Schema.Struct({
  administratorsOnly: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  authentication: Schema.optionalKey(SourcesGitAuthenticationPayloadSchema),
  interval: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  public: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  teamAccesses: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  tlsSkipVerify: Schema.optionalKey(Schema.Boolean),
  url: Schema.String,
  userAccesses: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
})

export type SourcesGitSourceCreatePayload = Schema.Schema.Type<
  typeof SourcesGitSourceCreatePayloadSchema
>

export const SourcesGitSourceUpdatePayloadSchema = Schema.Struct({
  authentication: Schema.optionalKey(SourcesGitAuthenticationUpdatePayloadSchema),
  interval: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  tlsSkipVerify: Schema.optionalKey(Schema.Boolean),
  url: Schema.optionalKey(Schema.String),
})

export type SourcesGitSourceUpdatePayload = Schema.Schema.Type<
  typeof SourcesGitSourceUpdatePayloadSchema
>

export const WorkflowsStatusSchema = Schema.Literals([
  'healthy',
  'syncing',
  'error',
  'paused',
  'unknown',
])

export type WorkflowsStatus = Schema.Schema.Type<typeof WorkflowsStatusSchema>

export const SourcesSourceTypeSchema = Schema.Literals(['git', 'helm', 'oci'])

export type SourcesSourceType = Schema.Schema.Type<typeof SourcesSourceTypeSchema>

export const SourcesSourceSchema = Schema.Struct({
  environments: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  error: Schema.optionalKey(Schema.String),
  id: Schema.Number.check(Schema.isInt()),
  interval: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['5m'] })),
  lastSync: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.String,
  status: WorkflowsStatusSchema,
  type: SourcesSourceTypeSchema,
  url: Schema.String,
  usedBy: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type SourcesSource = Schema.Schema.Type<typeof SourcesSourceSchema>

export const SourcesSourceAccessSchema = Schema.Struct({
  public: Schema.optionalKey(Schema.Boolean),
  teams: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  users: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
})

export type SourcesSourceAccess = Schema.Schema.Type<typeof SourcesSourceAccessSchema>

export const SourcesSourceAccessUpdatePayloadSchema = Schema.Struct({
  public: Schema.optionalKey(Schema.Boolean),
  teams: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  users: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
})

export type SourcesSourceAccessUpdatePayload = Schema.Schema.Type<
  typeof SourcesSourceAccessUpdatePayloadSchema
>

export const SourcesGitAuthInfoSchema = Schema.Struct({
  username: Schema.optionalKey(Schema.String),
})

export type SourcesGitAuthInfo = Schema.Schema.Type<typeof SourcesGitAuthInfoSchema>

export const SourcesConnectionInfoSchema = Schema.Struct({
  authentication: Schema.optionalKey(SourcesGitAuthInfoSchema),
  tlsSkipVerify: Schema.optionalKey(Schema.Boolean),
})

export type SourcesConnectionInfo = Schema.Schema.Type<typeof SourcesConnectionInfoSchema>

export const SourcesSourceDetailSchema = Schema.Struct({
  access: Schema.optionalKey(SourcesSourceAccessSchema),
  connection: SourcesConnectionInfoSchema,
  error: Schema.optionalKey(Schema.String),
  id: Schema.Number.check(Schema.isInt()),
  interval: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['5m'] })),
  lastSync: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.String,
  status: WorkflowsStatusSchema,
  type: SourcesSourceTypeSchema,
  url: Schema.String,
})

export type SourcesSourceDetail = Schema.Schema.Type<typeof SourcesSourceDetailSchema>

export const SourcesStatusSchema = Schema.Literals(['unknown', 'healthy', 'error'])

export type SourcesStatus = Schema.Schema.Type<typeof SourcesStatusSchema>

export const WorkflowsDeploymentPlatformSchema = Schema.Literals([
  'dockerStandalone',
  'dockerSwarm',
  'kubernetes',
])

export type WorkflowsDeploymentPlatform = Schema.Schema.Type<
  typeof WorkflowsDeploymentPlatformSchema
>

export const WorkflowsWorkflowPhaseStatusSchema = Schema.Struct({
  error: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(WorkflowsStatusSchema),
})

export type WorkflowsWorkflowPhaseStatus = Schema.Schema.Type<
  typeof WorkflowsWorkflowPhaseStatusSchema
>

export const WorkflowsWorkflowStatusObjectSchema = Schema.Struct({
  artifact: Schema.optionalKey(WorkflowsWorkflowPhaseStatusSchema),
  source: Schema.optionalKey(WorkflowsWorkflowPhaseStatusSchema),
  target: Schema.optionalKey(WorkflowsWorkflowPhaseStatusSchema),
})

export type WorkflowsWorkflowStatusObject = Schema.Schema.Type<
  typeof WorkflowsWorkflowStatusObjectSchema
>

export const WorkflowsTargetSchema = Schema.Struct({
  edgeGroupIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  endpointId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  groupStatus: Schema.optionalKey(Schema.Record(Schema.String, WorkflowsStatusSchema)),
  namespace: Schema.optionalKey(Schema.String),
  resolvedEndpointIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
})

export type WorkflowsTarget = Schema.Schema.Type<typeof WorkflowsTargetSchema>

export const WorkflowsTypeSchema = Schema.Literals(['stack', 'edgeStack'])

export type WorkflowsType = Schema.Schema.Type<typeof WorkflowsTypeSchema>

export const SourcesWorkflowSchema = Schema.Struct({
  creationDate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  gitConfig: Schema.optionalKey(GittypesRepoConfigSchema),
  id: Schema.Number.check(Schema.isInt()),
  lastSyncDate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.String,
  platform: WorkflowsDeploymentPlatformSchema,
  sourceId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  status: WorkflowsWorkflowStatusObjectSchema,
  target: WorkflowsTargetSchema,
  type: WorkflowsTypeSchema,
})

export type SourcesWorkflow = Schema.Schema.Type<typeof SourcesWorkflowSchema>

export const SslSslUpdatePayloadSchema = Schema.Struct({
  Cert: Schema.optionalKey(Schema.String.annotate({ description: 'SSL Certificates' })),
  HTTPEnabled: Schema.optionalKey(Schema.Boolean),
  Key: Schema.optionalKey(Schema.String),
})

export type SslSslUpdatePayload = Schema.Schema.Type<typeof SslSslUpdatePayloadSchema>

export const StacksComposeStackFromFileContentPayloadSchema = Schema.Struct({
  Env: Schema.optionalKey(
    Schema.Array(PortainerPairSchema).annotate({
      description: 'A list of environment variables used during stack deployment',
    }),
  ),
  FromAppTemplate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the stack is from a app template',
      jsonSchemaExamples: [false],
    }),
  ),
  Name: Schema.String.annotate({
    description: 'Name of the stack',
    jsonSchemaExamples: ['myStack'],
  }),
  StackFileContent: Schema.String.annotate({
    description: 'Content of the Stack file',
    jsonSchemaExamples: ['version: 3\n services:\n web:\n image:nginx'],
  }),
})

export type StacksComposeStackFromFileContentPayload = Schema.Schema.Type<
  typeof StacksComposeStackFromFileContentPayloadSchema
>

export const StacksComposeStackFromGitRepositoryPayloadSchema = Schema.Struct({
  AdditionalFiles: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Applicable when deploying with multiple stack files',
      jsonSchemaExamples: [['[nz.compose.yml', ' uat.compose.yml]']],
    }),
  ),
  AutoUpdate: Schema.optionalKey(
    PortainerAutoUpdateSettingsSchema.annotate({
      description: 'Optional GitOps update configuration',
    }),
  ),
  ComposeFile: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('docker-compose.yml')),
  ).annotate({
    description: 'Path to the Stack file inside the Git repository',
    jsonSchemaExamples: ['docker-compose.yml'],
  }),
  Env: Schema.optionalKey(
    Schema.Array(PortainerPairSchema).annotate({
      description: 'A list of environment variables used during stack deployment',
    }),
  ),
  FromAppTemplate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the stack is from a app template',
      jsonSchemaExamples: [false],
    }),
  ),
  Name: Schema.String.annotate({
    description: 'Name of the stack',
    jsonSchemaExamples: ['myStack'],
  }),
  RepositoryAuthentication: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
      jsonSchemaExamples: [true],
    }),
  ),
  RepositoryPassword: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Deprecated: use SourceID instead. Password used in basic authentication.',
      jsonSchemaExamples: ['myGitPassword'],
    }),
  ),
  RepositoryReferenceName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Reference name of a Git repository hosting the Stack file',
      jsonSchemaExamples: ['refs/heads/master'],
    }),
  ),
  RepositoryURL: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
      jsonSchemaExamples: ['https://github.com/openfaas/faas'],
    }),
  ),
  RepositoryUsername: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Deprecated: use SourceID instead. Username used in basic authentication.',
      jsonSchemaExamples: ['myGitUsername'],
    }),
  ),
  SourceID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
      jsonSchemaExamples: [1],
    }),
  ),
  TLSSkipVerify: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
      jsonSchemaExamples: [false],
    }),
  ),
})

export type StacksComposeStackFromGitRepositoryPayload = Schema.Schema.Type<
  typeof StacksComposeStackFromGitRepositoryPayloadSchema
>

export const StacksCreateKubernetesStackResponseSchema = Schema.Struct({
  Output: Schema.optionalKey(Schema.String),
})

export type StacksCreateKubernetesStackResponse = Schema.Schema.Type<
  typeof StacksCreateKubernetesStackResponseSchema
>

export const StacksKubernetesGitDeploymentPayloadSchema = Schema.Struct({
  AdditionalFiles: Schema.optionalKey(Schema.Array(Schema.String)),
  AutoUpdate: Schema.optionalKey(PortainerAutoUpdateSettingsSchema),
  ComposeFormat: Schema.optionalKey(Schema.Boolean),
  ManifestFile: Schema.optionalKey(Schema.String),
  Namespace: Schema.optionalKey(Schema.String),
  RepositoryAuthentication: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
    }),
  ),
  RepositoryPassword: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Deprecated: use SourceID instead. Password used in basic authentication.',
    }),
  ),
  RepositoryReferenceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated: use SourceID instead. Reference name of a Git repository hosting the Stack file.',
    }),
  ),
  RepositoryURL: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
    }),
  ),
  RepositoryUsername: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Deprecated: use SourceID instead. Username used in basic authentication.',
    }),
  ),
  SourceID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
      jsonSchemaExamples: [1],
    }),
  ),
  StackName: Schema.optionalKey(Schema.String),
  TLSSkipVerify: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
      jsonSchemaExamples: [false],
    }),
  ),
})

export type StacksKubernetesGitDeploymentPayload = Schema.Schema.Type<
  typeof StacksKubernetesGitDeploymentPayloadSchema
>

export const StacksKubernetesManifestURLDeploymentPayloadSchema = Schema.Struct({
  ComposeFormat: Schema.optionalKey(Schema.Boolean),
  ManifestURL: Schema.optionalKey(Schema.String),
  Namespace: Schema.optionalKey(Schema.String),
  StackName: Schema.optionalKey(Schema.String),
})

export type StacksKubernetesManifestURLDeploymentPayload = Schema.Schema.Type<
  typeof StacksKubernetesManifestURLDeploymentPayloadSchema
>

export const StacksKubernetesStringDeploymentPayloadSchema = Schema.Struct({
  ComposeFormat: Schema.optionalKey(Schema.Boolean),
  FromAppTemplate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the stack is from a app template',
      jsonSchemaExamples: [false],
    }),
  ),
  Namespace: Schema.optionalKey(Schema.String),
  StackFileContent: Schema.optionalKey(Schema.String),
  StackName: Schema.optionalKey(Schema.String),
})

export type StacksKubernetesStringDeploymentPayload = Schema.Schema.Type<
  typeof StacksKubernetesStringDeploymentPayloadSchema
>

export const StacksStackFileResponseSchema = Schema.Struct({
  StackFileContent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Content of the Stack file',
      jsonSchemaExamples: ['version: 3\n services:\n web:\n image:nginx'],
    }),
  ),
})

export type StacksStackFileResponse = Schema.Schema.Type<typeof StacksStackFileResponseSchema>

export const StacksStackGitRedeployPayloadSchema = Schema.Struct({
  Env: Schema.optionalKey(Schema.Array(PortainerPairSchema)),
  Prune: Schema.optionalKey(Schema.Boolean),
  PullImage: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Deprecated(2.36): use RepullImageAndRedeploy instead for cleaner responsibility\nForce a pulling to current image with the original tag though the image is already the latest',
      jsonSchemaExamples: [false],
    }),
  ),
  RepositoryAuthentication: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When true and RepositoryPassword is non-empty, stored credentials are replaced.',
    }),
  ),
  RepositoryPassword: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Non-empty value (with RepositoryAuthentication=true) replaces stored credentials; leave blank to keep them.',
    }),
  ),
  RepositoryReferenceName: Schema.optionalKey(Schema.String),
  RepositoryUsername: Schema.optionalKey(Schema.String),
  RepullImageAndRedeploy: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'RepullImageAndRedeploy indicates whether to force repulling images and redeploying the stack',
    }),
  ),
  StackName: Schema.optionalKey(Schema.String),
})

export type StacksStackGitRedeployPayload = Schema.Schema.Type<
  typeof StacksStackGitRedeployPayloadSchema
>

export const StacksStackGitUpdatePayloadSchema = Schema.Struct({
  AdditionalFiles: Schema.optionalKey(Schema.Array(Schema.String)),
  AutoUpdate: Schema.optionalKey(PortainerAutoUpdateSettingsSchema),
  ConfigFilePath: Schema.optionalKey(Schema.String),
  Env: Schema.optionalKey(Schema.Array(PortainerPairSchema)),
  Prune: Schema.optionalKey(Schema.Boolean),
  RepositoryAuthentication: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
    }),
  ),
  RepositoryPassword: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Deprecated: use SourceID instead. Password used in basic authentication.',
    }),
  ),
  RepositoryReferenceName: Schema.optionalKey(Schema.String),
  RepositoryURL: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
    }),
  ),
  RepositoryUsername: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Deprecated: use SourceID instead. Username used in basic authentication.',
    }),
  ),
  SourceID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
    }),
  ),
  TLSSkipVerify: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Deprecated: use SourceID instead. Skip TLS verification when cloning the Git repository.',
    }),
  ),
})

export type StacksStackGitUpdatePayload = Schema.Schema.Type<
  typeof StacksStackGitUpdatePayloadSchema
>

export const StacksStackMigratePayloadSchema = Schema.Struct({
  EndpointID: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Environment(Endpoint) identifier of the target environment(endpoint) where the stack will be relocated',
    jsonSchemaExamples: [2],
  }),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If provided will rename the migrated stack',
      jsonSchemaExamples: ['new-stack'],
    }),
  ),
  SwarmID: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Swarm cluster identifier, must match the identifier of the cluster where the stack will be relocated',
      jsonSchemaExamples: ['jpofkc0i9uo9wtx1zesuk649w'],
    }),
  ),
})

export type StacksStackMigratePayload = Schema.Schema.Type<typeof StacksStackMigratePayloadSchema>

export const StacksStackResponseSchema = Schema.Struct({
  AdditionalFiles: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Only applies when deploying stack with multiple files',
    }),
  ),
  AutoUpdate: Schema.optionalKey(
    PortainerAutoUpdateSettingsSchema.annotate({
      description: 'The GitOps update settings of a git stack',
    }),
  ),
  CreatedBy: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The username which created this stack',
      jsonSchemaExamples: ['admin'],
    }),
  ),
  CreationDate: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The date in unix time when stack was created',
      jsonSchemaExamples: [1587399600],
    }),
  ),
  CurrentDeploymentInfo: Schema.optionalKey(
    PortainerStackDeploymentInfoSchema.annotate({
      description:
        'CurrentDeploymentInfo records the git repository state at the time of the last actual deployment.',
    }),
  ),
  DeploymentStartStatus: Schema.optionalKey(
    PortainerStackStatusSchema.annotate({
      description:
        'DeploymentStartStatus is the stack status captured when the current\ndeployment starts. It is used by deployment logic during the current\ndeployment attempt and is cleared/replaced when a new deployment begins.',
      jsonSchemaExamples: [1],
    }),
  ),
  DeploymentStatus: Schema.optionalKey(
    Schema.Array(PortainerStackDeploymentStatusSchema).annotate({
      description:
        'DeploymentStatus records the status progression of the current deployment.\nCleared when a new deployment starts.',
    }),
  ),
  EndpointId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Environment(Endpoint) identifier. Reference the environment(endpoint) that will be used for deployment',
      jsonSchemaExamples: [1],
    }),
  ),
  EntryPoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'EntryPoint is the path to the config file relative to the project root.\nNOTE: For git stacks this mirrors GitConfig.ConfigFilePath and the two are kept in sync\nby stackUpdateGit. The deploy command builder (compose_unpacker_cmd_builder) uses this\nfield directly; Kubernetes deploy and git clone operations use GitConfig.ConfigFilePath.',
      jsonSchemaExamples: ['docker-compose.yml'],
    }),
  ),
  Env: Schema.optionalKey(
    Schema.Array(PortainerPairSchema).annotate({
      description: 'A list of environment(endpoint) variables used during stack deployment',
    }),
  ),
  FromAppTemplate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the stack is from a app template',
      jsonSchemaExamples: [false],
    }),
  ),
  GitConfig: Schema.optionalKey(
    GittypesRepoConfigSchema.annotate({
      description:
        'GitConfig is the git repository configuration for git-backed stacks.\nDeprecated: loaded from Source via WorkflowID; kept for DB backwards-compatibility only.\nNon-migration code must not read or write this field; use Source records instead.',
    }),
  ),
  GitSourceId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Stack Identifier',
      jsonSchemaExamples: [1],
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Stack name', jsonSchemaExamples: ['myStack'] }),
  ),
  Namespace: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Kubernetes namespace if stack is a kube application',
      jsonSchemaExamples: ['default'],
    }),
  ),
  Option: Schema.optionalKey(
    PortainerStackOptionSchema.annotate({ description: 'The stack deployment option' }),
  ),
  ProjectPath: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Path on disk to the repository hosting the Stack file',
      jsonSchemaExamples: ['/data/compose/myStack_jpofkc0i9uo9wtx1zesuk649w'],
    }),
  ),
  ResourceControl: Schema.optionalKey(PortainerResourceControlSchema),
  Status: Schema.optionalKey(
    PortainerStackStatusSchema.annotate({
      description: 'Stack status (1 - active, 2 - inactive, 3 - deploying, 4 - error)',
      jsonSchemaExamples: [1],
    }),
  ),
  SwarmId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Cluster identifier of the Swarm cluster where the stack is deployed',
      jsonSchemaExamples: ['jpofkc0i9uo9wtx1zesuk649w'],
    }),
  ),
  Type: Schema.optionalKey(
    PortainerStackTypeSchema.annotate({
      description: 'Stack type. 1 for a Swarm stack, 2 for a Compose stack',
      jsonSchemaExamples: [2],
    }),
  ),
  UpdateDate: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The date in unix time when stack was last updated',
      jsonSchemaExamples: [1587399600],
    }),
  ),
  UpdatedBy: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The username which last updated this stack',
      jsonSchemaExamples: ['bob'],
    }),
  ),
  WorkflowID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'WorkflowID is the ID of the Workflow that owns the Source for this stack.',
    }),
  ),
})

export type StacksStackResponse = Schema.Schema.Type<typeof StacksStackResponseSchema>

export const StacksSwarmStackFromFileContentPayloadSchema = Schema.Struct({
  Env: Schema.optionalKey(
    Schema.Array(PortainerPairSchema).annotate({
      description: 'A list of environment variables used during stack deployment',
    }),
  ),
  FromAppTemplate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the stack is from a app template',
      jsonSchemaExamples: [false],
    }),
  ),
  Name: Schema.String.annotate({
    description: 'Name of the stack',
    jsonSchemaExamples: ['myStack'],
  }),
  StackFileContent: Schema.String.annotate({
    description: 'Content of the Stack file',
    jsonSchemaExamples: ['version: 3\n services:\n web:\n image:nginx'],
  }),
  SwarmID: Schema.String.annotate({
    description: 'Swarm cluster identifier',
    jsonSchemaExamples: ['jpofkc0i9uo9wtx1zesuk649w'],
  }),
})

export type StacksSwarmStackFromFileContentPayload = Schema.Schema.Type<
  typeof StacksSwarmStackFromFileContentPayloadSchema
>

export const StacksSwarmStackFromGitRepositoryPayloadSchema = Schema.Struct({
  AdditionalFiles: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Applicable when deploying with multiple stack files',
      jsonSchemaExamples: [['[nz.compose.yml', ' uat.compose.yml]']],
    }),
  ),
  AutoUpdate: Schema.optionalKey(
    PortainerAutoUpdateSettingsSchema.annotate({
      description: 'Optional GitOps update configuration',
    }),
  ),
  ComposeFile: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('docker-compose.yml')),
  ).annotate({
    description: 'Path to the Stack file inside the Git repository',
    jsonSchemaExamples: ['docker-compose.yml'],
  }),
  Env: Schema.optionalKey(
    Schema.Array(PortainerPairSchema).annotate({
      description: 'A list of environment variables used during stack deployment',
    }),
  ),
  FromAppTemplate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the stack is from a app template',
      jsonSchemaExamples: [false],
    }),
  ),
  Name: Schema.String.annotate({
    description: 'Name of the stack',
    jsonSchemaExamples: ['myStack'],
  }),
  RepositoryAuthentication: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
      jsonSchemaExamples: [true],
    }),
  ),
  RepositoryPassword: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Deprecated: use SourceID instead. Password used in basic authentication.',
      jsonSchemaExamples: ['myGitPassword'],
    }),
  ),
  RepositoryReferenceName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Reference name of a Git repository hosting the Stack file',
      jsonSchemaExamples: ['refs/heads/master'],
    }),
  ),
  RepositoryURL: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
      jsonSchemaExamples: ['https://github.com/openfaas/faas'],
    }),
  ),
  RepositoryUsername: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Deprecated: use SourceID instead. Username used in basic authentication.',
      jsonSchemaExamples: ['myGitUsername'],
    }),
  ),
  SourceID: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
      jsonSchemaExamples: [1],
    }),
  ),
  SwarmID: Schema.String.annotate({
    description: 'Swarm cluster identifier',
    jsonSchemaExamples: ['jpofkc0i9uo9wtx1zesuk649w'],
  }),
  TLSSkipVerify: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
      jsonSchemaExamples: [false],
    }),
  ),
})

export type StacksSwarmStackFromGitRepositoryPayload = Schema.Schema.Type<
  typeof StacksSwarmStackFromGitRepositoryPayloadSchema
>

export const StacksUpdateSwarmStackPayloadSchema = Schema.Struct({
  Env: Schema.optionalKey(
    Schema.Array(PortainerPairSchema).annotate({
      description: 'A list of environment(endpoint) variables used during stack deployment',
    }),
  ),
  Prune: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Prune services that are no longer referenced',
      jsonSchemaExamples: [true],
    }),
  ),
  PullImage: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Deprecated(2.36): use RepullImageAndRedeploy instead for cleaner responsibility\nForce a pulling to current image with the original tag though the image is already the latest',
      jsonSchemaExamples: [false],
    }),
  ),
  RepullImageAndRedeploy: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'RepullImageAndRedeploy indicates whether to force repulling images and redeploying the stack',
    }),
  ),
  StackFileContent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'New content of the Stack file',
      jsonSchemaExamples: ['version: 3\n services:\n web:\n image:nginx'],
    }),
  ),
})

export type StacksUpdateSwarmStackPayload = Schema.Schema.Type<
  typeof StacksUpdateSwarmStackPayloadSchema
>

export const SwarmServiceUpdateResponseSchema = Schema.Struct({
  Warnings: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Optional warning messages' }),
  ),
})

export type SwarmServiceUpdateResponse = Schema.Schema.Type<typeof SwarmServiceUpdateResponseSchema>

export const SystemNodesCountResponseSchema = Schema.Struct({
  nodes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type SystemNodesCountResponse = Schema.Schema.Type<typeof SystemNodesCountResponseSchema>

export const SystemStatusSchema = Schema.Struct({
  InstanceID: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Server Instance ID',
      jsonSchemaExamples: ['299ab403-70a8-4c05-92f7-bf7a994d50df'],
    }),
  ),
  Version: Schema.optionalKey(
    Schema.String.annotate({ description: 'Portainer API version', jsonSchemaExamples: ['2.0.0'] }),
  ),
})

export type SystemStatus = Schema.Schema.Type<typeof SystemStatusSchema>

export const SystemSystemInfoResponseSchema = Schema.Struct({
  agents: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  edgeAgents: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  platform: Schema.optionalKey(PlatformContainerPlatformSchema),
})

export type SystemSystemInfoResponse = Schema.Schema.Type<typeof SystemSystemInfoResponseSchema>

export const SystemVersionResponseSchema = Schema.Struct({
  Build: Schema.optionalKey(BuildBuildInfoSchema),
  DatabaseVersion: Schema.optionalKey(Schema.String),
  Dependencies: Schema.optionalKey(BuildDependenciesInfoSchema),
  LatestVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The latest version available',
      jsonSchemaExamples: ['2.0.0'],
    }),
  ),
  Runtime: Schema.optionalKey(BuildRuntimeInfoSchema),
  ServerEdition: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['CE/EE'] })),
  ServerVersion: Schema.optionalKey(Schema.String),
  UpdateAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether portainer has an update available',
      jsonSchemaExamples: [false],
    }),
  ),
  VersionSupport: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['STS/LTS'] })),
})

export type SystemVersionResponse = Schema.Schema.Type<typeof SystemVersionResponseSchema>

export const TagsTagCreatePayloadSchema = Schema.Struct({
  Name: Schema.String.annotate({ jsonSchemaExamples: ['org/acme'] }),
})

export type TagsTagCreatePayload = Schema.Schema.Type<typeof TagsTagCreatePayloadSchema>

export const TeammembershipsTeamMembershipCreatePayloadSchema = Schema.Struct({
  Role: Schema.Literals([1, 2]).annotate({
    description: 'Role for the user inside the team (1 for leader and 2 for regular member)',
    jsonSchemaExamples: [1],
  }),
  TeamID: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Team identifier',
    jsonSchemaExamples: [1],
  }),
  UserID: Schema.Number.check(Schema.isInt()).annotate({
    description: 'User identifier',
    jsonSchemaExamples: [1],
  }),
})

export type TeammembershipsTeamMembershipCreatePayload = Schema.Schema.Type<
  typeof TeammembershipsTeamMembershipCreatePayloadSchema
>

export const TeammembershipsTeamMembershipUpdatePayloadSchema = Schema.Struct({
  Role: Schema.Literals([1, 2]).annotate({
    description: 'Role for the user inside the team (1 for leader and 2 for regular member)',
    jsonSchemaExamples: [1],
  }),
  TeamID: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Team identifier',
    jsonSchemaExamples: [1],
  }),
  UserID: Schema.Number.check(Schema.isInt()).annotate({
    description: 'User identifier',
    jsonSchemaExamples: [1],
  }),
})

export type TeammembershipsTeamMembershipUpdatePayload = Schema.Schema.Type<
  typeof TeammembershipsTeamMembershipUpdatePayloadSchema
>

export const TeamsTeamCreatePayloadSchema = Schema.Struct({
  Name: Schema.String.annotate({ description: 'Name', jsonSchemaExamples: ['developers'] }),
  TeamLeaders: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'TeamLeaders',
      jsonSchemaExamples: [[3, 5]],
    }),
  ),
})

export type TeamsTeamCreatePayload = Schema.Schema.Type<typeof TeamsTeamCreatePayloadSchema>

export const TeamsTeamUpdatePayloadSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name', jsonSchemaExamples: ['developers'] }),
  ),
})

export type TeamsTeamUpdatePayload = Schema.Schema.Type<typeof TeamsTeamUpdatePayloadSchema>

export const TemplatesFileResponseSchema = Schema.Struct({
  FileContent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The requested file content',
      jsonSchemaExamples: ['version:2'],
    }),
  ),
})

export type TemplatesFileResponse = Schema.Schema.Type<typeof TemplatesFileResponseSchema>

export const TemplatesListResponseSchema = Schema.Struct({
  templates: Schema.optionalKey(Schema.Array(PortainerTemplateSchema)),
  version: Schema.optionalKey(Schema.String),
})

export type TemplatesListResponse = Schema.Schema.Type<typeof TemplatesListResponseSchema>

export const UsersAccessLocationSchema = Schema.Literals(['environment', 'environmentGroup'])

export type UsersAccessLocation = Schema.Schema.Type<typeof UsersAccessLocationSchema>

export const UsersEffectiveAccessEntrySchema = Schema.Struct({
  accessLocation: Schema.optionalKey(UsersAccessLocationSchema),
  endpointId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  endpointName: Schema.optionalKey(Schema.String),
  groupId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  groupName: Schema.optionalKey(Schema.String),
  roleId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  roleName: Schema.optionalKey(Schema.String),
  rolePriority: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teamId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teamName: Schema.optionalKey(Schema.String),
})

export type UsersEffectiveAccessEntry = Schema.Schema.Type<typeof UsersEffectiveAccessEntrySchema>

export const UsersAccessTokenResponseSchema = Schema.Struct({
  apiKey: Schema.optionalKey(PortainerAPIKeySchema),
  rawAPIKey: Schema.optionalKey(Schema.String),
})

export type UsersAccessTokenResponse = Schema.Schema.Type<typeof UsersAccessTokenResponseSchema>

export const UsersAddHelmRepoUrlPayloadSchema = Schema.Struct({
  url: Schema.optionalKey(Schema.String),
})

export type UsersAddHelmRepoUrlPayload = Schema.Schema.Type<typeof UsersAddHelmRepoUrlPayloadSchema>

export const UsersAdminInitPayloadSchema = Schema.Struct({
  Password: Schema.String.annotate({
    description: 'Password for the admin user',
    jsonSchemaExamples: ['admin-password'],
  }),
  Username: Schema.String.annotate({
    description: 'Username for the admin user',
    jsonSchemaExamples: ['admin'],
  }),
})

export type UsersAdminInitPayload = Schema.Schema.Type<typeof UsersAdminInitPayloadSchema>

export const UsersHelmUserRepositoryResponseSchema = Schema.Struct({
  GlobalRepository: Schema.optionalKey(Schema.String),
  UserRepositories: Schema.optionalKey(Schema.Array(PortainerHelmUserRepositorySchema)),
})

export type UsersHelmUserRepositoryResponse = Schema.Schema.Type<
  typeof UsersHelmUserRepositoryResponseSchema
>

export const UsersThemePayloadSchema = Schema.Struct({
  color: Schema.optionalKey(
    Schema.Literals(['dark', 'light', 'highcontrast', 'auto']).annotate({
      description: 'Color represents the color theme of the UI',
      jsonSchemaExamples: ['dark'],
    }),
  ),
})

export type UsersThemePayload = Schema.Schema.Type<typeof UsersThemePayloadSchema>

export const UsersUserAccessTokenCreatePayloadSchema = Schema.Struct({
  description: Schema.String.annotate({ jsonSchemaExamples: ['github-api-key'] }),
  password: Schema.String.annotate({ jsonSchemaExamples: ['password'] }),
})

export type UsersUserAccessTokenCreatePayload = Schema.Schema.Type<
  typeof UsersUserAccessTokenCreatePayloadSchema
>

export const UsersUserCreatePayloadSchema = Schema.Struct({
  Password: Schema.String.annotate({ jsonSchemaExamples: ['cg9Wgky3'] }),
  Role: Schema.Literals([1, 2]).annotate({
    description: 'User role (1 for administrator account and 2 for regular account)',
    jsonSchemaExamples: [2],
  }),
  Username: Schema.String.annotate({ jsonSchemaExamples: ['bob'] }),
})

export type UsersUserCreatePayload = Schema.Schema.Type<typeof UsersUserCreatePayloadSchema>

export const UsersUserUpdatePasswordPayloadSchema = Schema.Struct({
  NewPassword: Schema.String.annotate({
    description: 'New Password',
    jsonSchemaExamples: ['new_passwd'],
  }),
  Password: Schema.String.annotate({
    description: 'Current Password',
    jsonSchemaExamples: ['passwd'],
  }),
})

export type UsersUserUpdatePasswordPayload = Schema.Schema.Type<
  typeof UsersUserUpdatePasswordPayloadSchema
>

export const UsersUserUpdatePayloadSchema = Schema.Struct({
  NewPassword: Schema.String.annotate({ jsonSchemaExamples: ['asfj2emv'] }),
  Password: Schema.String.annotate({ jsonSchemaExamples: ['cg9Wgky3'] }),
  Role: Schema.Literals([1, 2]).annotate({
    description: 'User role (1 for administrator account and 2 for regular account)',
    jsonSchemaExamples: [2],
  }),
  Theme: Schema.optionalKey(UsersThemePayloadSchema),
  UseCache: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
  Username: Schema.String.annotate({ jsonSchemaExamples: ['bob'] }),
})

export type UsersUserUpdatePayload = Schema.Schema.Type<typeof UsersUserUpdatePayloadSchema>

export const V1beta1ContainerMetricsSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Container name corresponding to the one from pod.spec.containers.',
    }),
  ),
  usage: Schema.optionalKey(
    V1ResourceListSchema.annotate({ description: 'The memory usage is the memory working set.' }),
  ),
})

export type V1beta1ContainerMetrics = Schema.Schema.Type<typeof V1beta1ContainerMetricsSchema>

export const V1beta1NodeMetricsSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    }),
  ),
  metadata: Schema.optionalKey(
    V1ObjectMetaSchema.annotate({
      description:
        "Standard object's metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional",
    }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The following fields define time interval from which metrics were\ncollected from the interval [Timestamp-Window, Timestamp].',
    }),
  ),
  usage: Schema.optionalKey(
    V1ResourceListSchema.annotate({ description: 'The memory usage is the memory working set.' }),
  ),
  window: Schema.optionalKey(Schema.String),
})

export type V1beta1NodeMetrics = Schema.Schema.Type<typeof V1beta1NodeMetricsSchema>

export const V1beta1NodeMetricsListSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(V1beta1NodeMetricsSchema).annotate({ description: 'List of node metrics.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    }),
  ),
  metadata: Schema.optionalKey(
    V1ListMetaSchema.annotate({
      description:
        'Standard list metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
    }),
  ),
})

export type V1beta1NodeMetricsList = Schema.Schema.Type<typeof V1beta1NodeMetricsListSchema>

export const V1beta1PodMetricsSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    }),
  ),
  containers: Schema.optionalKey(
    Schema.Array(V1beta1ContainerMetricsSchema).annotate({
      description:
        'Metrics for all containers are collected within the same time window.\n+listType=atomic',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    }),
  ),
  metadata: Schema.optionalKey(
    V1ObjectMetaSchema.annotate({
      description:
        "Standard object's metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional",
    }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The following fields define time interval from which metrics were\ncollected from the interval [Timestamp-Window, Timestamp].',
    }),
  ),
  window: Schema.optionalKey(Schema.String),
})

export type V1beta1PodMetrics = Schema.Schema.Type<typeof V1beta1PodMetricsSchema>

export const V1beta1PodMetricsListSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(V1beta1PodMetricsSchema).annotate({ description: 'List of pod metrics.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    }),
  ),
  metadata: Schema.optionalKey(
    V1ListMetaSchema.annotate({
      description:
        'Standard list metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
    }),
  ),
})

export type V1beta1PodMetricsList = Schema.Schema.Type<typeof V1beta1PodMetricsListSchema>

export const WebhooksWebhookCreatePayloadSchema = Schema.Struct({
  EndpointID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  RegistryID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ResourceID: Schema.optionalKey(Schema.String),
  WebhookType: Schema.optionalKey(
    PortainerWebhookTypeSchema.annotate({ description: 'Type of webhook (1 - service)' }),
  ),
})

export type WebhooksWebhookCreatePayload = Schema.Schema.Type<
  typeof WebhooksWebhookCreatePayloadSchema
>

export const WebhooksWebhookUpdatePayloadSchema = Schema.Struct({
  RegistryID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type WebhooksWebhookUpdatePayload = Schema.Schema.Type<
  typeof WebhooksWebhookUpdatePayloadSchema
>

export const WorkflowsArtifactFileDetailSchema = Schema.Struct({
  hash: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['abc123'] })),
  path: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['portainer.yaml'] })),
  pathError: Schema.optionalKey(Schema.String),
  pathStatus: Schema.optionalKey(SourcesStatusSchema),
  ref: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['refs/heads/main'] })),
  refError: Schema.optionalKey(Schema.String),
  refStatus: Schema.optionalKey(SourcesStatusSchema),
  sourceId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type WorkflowsArtifactFileDetail = Schema.Schema.Type<
  typeof WorkflowsArtifactFileDetailSchema
>

export const WorkflowsArtifactDetailSchema = Schema.Struct({
  autoUpdate: Schema.optionalKey(PortainerAutoUpdateSettingsSchema),
  creationDate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  files: Schema.optionalKey(Schema.Array(WorkflowsArtifactFileDetailSchema)),
  id: Schema.Number.check(Schema.isInt()),
  lastSyncDate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.String,
  platform: Schema.optionalKey(WorkflowsDeploymentPlatformSchema),
  status: Schema.optionalKey(WorkflowsWorkflowStatusObjectSchema),
  target: Schema.optionalKey(WorkflowsTargetSchema),
  type: WorkflowsTypeSchema,
})

export type WorkflowsArtifactDetail = Schema.Schema.Type<typeof WorkflowsArtifactDetailSchema>

export const WorkflowsStatusSummarySchema = Schema.Struct({
  error: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  healthy: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  paused: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  syncing: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  unknown: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type WorkflowsStatusSummary = Schema.Schema.Type<typeof WorkflowsStatusSummarySchema>

export const WorkflowsWorkflowSchema = Schema.Struct({
  artifacts: Schema.optionalKey(Schema.Array(WorkflowsArtifactDetailSchema)),
  creationDate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id: Schema.Number.check(Schema.isInt()),
  lastSyncDate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.String,
  status: WorkflowsWorkflowStatusObjectSchema,
})

export type WorkflowsWorkflow = Schema.Schema.Type<typeof WorkflowsWorkflowSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-API-KEY', type: 'apiKey' }
export const JwtSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const KubernetesK8sDeploymentWriteRequestRequestBody = {
  content: { 'application/json': { schema: KubernetesK8sDeploymentWriteRequestSchema } },
  description: 'Deployment definition',
  required: true,
}
export const KubernetesK8sIngressControllerArrayRequestBody = {
  content: { 'application/json': { schema: Schema.Array(KubernetesK8sIngressControllerSchema) } },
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
  json: Schema.toStandardSchemaV1(AuthAuthenticatePayloadSchema),
  response: Schema.toStandardSchemaV1(AuthAuthenticateResponseSchema),
})

export const postAuthLogoutHandler = defineHandler({})

export const postAuthOauthValidateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AuthOauthPayloadSchema),
  response: Schema.toStandardSchemaV1(AuthAuthenticateResponseSchema),
})

export const postBackupHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BackupBackupPayloadSchema),
})

export const getCustomTemplatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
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
              .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3]))),
          ),
        ),
      ),
      edge: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Array(PortainerCustomTemplateSchema)),
})

export const getCustomTemplatesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(PortainerCustomTemplateSchema),
})

export const putCustomTemplatesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(CustomtemplatesCustomTemplateUpdatePayloadSchema),
  response: Schema.toStandardSchemaV1(PortainerCustomTemplateSchema),
})

export const deleteCustomTemplatesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getCustomTemplatesIdFileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(CustomtemplatesFileResponseSchema),
})

export const putCustomTemplatesIdGitFetchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(CustomtemplatesFileResponseSchema),
})

export const postCustomTemplatesCreateFileHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      Title: Schema.String.annotate({ description: 'Title of the template' }),
      Description: Schema.String.annotate({ description: 'Description of the template' }),
      Note: Schema.String.annotate({
        description: 'A note that will be displayed in the UI. Supports HTML content',
      }),
      Platform: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([1, 2])))
        .annotate({
          description: "Platform associated to the template (1 - 'linux', 2 - 'windows')",
        }),
      Type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
        .annotate({
          description: 'Type of created stack (1 - swarm, 2 - compose, 3 - kubernetes)',
        }),
      File: Schema.instanceOf(File).annotate({ description: 'File' }),
      Logo: Schema.optionalKey(
        Schema.String.annotate({ description: "URL of the template's logo" }),
      ),
      Variables: Schema.optionalKey(
        Schema.String.annotate({ description: 'A json array of variables definitions' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PortainerCustomTemplateSchema),
})

export const postCustomTemplatesCreateRepositoryHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CustomtemplatesCustomTemplateFromGitRepositoryPayloadSchema),
  response: Schema.toStandardSchemaV1(PortainerCustomTemplateSchema),
})

export const postCustomTemplatesCreateStringHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CustomtemplatesCustomTemplateFromFileContentPayloadSchema),
  response: Schema.toStandardSchemaV1(PortainerCustomTemplateSchema),
})

export const getDockerEnvironmentIdContainersContainerIdGpusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      environmentId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      containerId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ContainersContainerGpusResponseSchema),
})

export const getDockerEnvironmentIdDashboardHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      environmentId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(DockerDashboardResponseSchema),
})

export const getDockerEnvironmentIdImagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      environmentId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      withUsage: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Array(ImagesImageResponseSchema)),
})

export const getEdgeGroupsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(EdgegroupsDecoratedEdgeGroupSchema)),
})

export const postEdgeGroupsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(EdgegroupsEdgeGroupCreatePayloadSchema),
  response: Schema.toStandardSchemaV1(PortainerEdgeGroupSchema),
})

export const getEdgeGroupsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(PortainerEdgeGroupSchema),
})

export const putEdgeGroupsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(EdgegroupsEdgeGroupUpdatePayloadSchema),
  response: Schema.toStandardSchemaV1(PortainerEdgeGroupSchema),
})

export const deleteEdgeGroupsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getEdgeJobsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(PortainerEdgeJobSchema)),
})

export const getEdgeJobsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(PortainerEdgeJobSchema),
})

export const putEdgeJobsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(EdgejobsEdgeJobUpdatePayloadSchema),
  response: Schema.toStandardSchemaV1(PortainerEdgeJobSchema),
})

export const deleteEdgeJobsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getEdgeJobsIdFileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(EdgejobsEdgeJobFileResponseSchema),
})

export const getEdgeJobsIdTasksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EdgejobsTaskContainerSchema)),
})

export const getEdgeJobsIdTasksTaskIDLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      taskID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(EdgejobsFileResponseSchema),
})

export const postEdgeJobsIdTasksTaskIDLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      taskID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const deleteEdgeJobsIdTasksTaskIDLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      taskID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const postEdgeJobsCreateFileHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.instanceOf(File).annotate({ description: 'Content of the Stack file' }),
      Name: Schema.String.annotate({ description: 'Name of the stack' }),
      CronExpression: Schema.String.annotate({
        description: 'A cron expression to schedule this job',
      }),
      EdgeGroups: Schema.String.annotate({
        description: 'JSON stringified array of Edge Groups ids',
      }),
      Endpoints: Schema.String.annotate({
        description: 'JSON stringified array of Environment ids',
      }),
      Recurring: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ description: 'If recurring' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PortainerEdgeGroupSchema),
})

export const postEdgeJobsCreateStringHandler = defineHandler({
  json: Schema.toStandardSchemaV1(EdgejobsEdgeJobCreateFromFileContentPayloadSchema),
  response: Schema.toStandardSchemaV1(PortainerEdgeGroupSchema),
})

export const getEdgeStacksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      summarizeStatuses: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Array(PortainerEdgeStackSchema)),
})

export const getEdgeStacksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(PortainerEdgeStackSchema),
})

export const putEdgeStacksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(EdgestacksUpdateEdgeStackPayloadSchema),
  response: Schema.toStandardSchemaV1(PortainerEdgeStackSchema),
})

export const deleteEdgeStacksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getEdgeStacksIdFileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(EdgestacksStackFileResponseSchema),
})

export const putEdgeStacksIdStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(EdgestacksUpdateStatusPayloadSchema),
  response: Schema.toStandardSchemaV1(PortainerEdgeStackSchema),
})

export const postEdgeStacksCreateFileHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ dryrun: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      Name: Schema.String.annotate({
        description:
          'Name of the stack. it must only consist of lowercase alphanumeric characters, hyphens, or underscores as well as start with a letter or number',
      }),
      file: Schema.instanceOf(File).annotate({ description: 'Content of the Stack file' }),
      EdgeGroups: Schema.String.annotate({
        description: 'JSON stringified array of Edge Groups ids',
      }),
      DeploymentType: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({ description: "deploy type 0 - 'compose', 1 - 'kubernetes'" }),
      Registries: Schema.optionalKey(
        Schema.String.annotate({
          description: 'JSON stringified array of Registry ids to use for this stack',
        }),
      ),
      UseManifestNamespaces: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({
            description:
              "Uses the manifest's namespaces instead of the default one, relevant only for kube environments",
          }),
      ),
      PrePullImage: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ description: 'Pre Pull image' }),
      ),
      RetryDeploy: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ description: 'Retry deploy' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PortainerEdgeStackSchema),
})

export const postEdgeStacksCreateRepositoryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ dryrun: Schema.optionalKey(Schema.String) })),
  json: Schema.toStandardSchemaV1(EdgestacksEdgeStackFromGitRepositoryPayloadSchema),
  response: Schema.toStandardSchemaV1(PortainerEdgeStackSchema),
})

export const postEdgeStacksCreateStringHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ dryrun: Schema.optionalKey(Schema.String) })),
  json: Schema.toStandardSchemaV1(EdgestacksEdgeStackFromStringPayloadSchema),
  response: Schema.toStandardSchemaV1(PortainerEdgeStackSchema),
})

export const getEndpointGroupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      size: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Array(EndpointgroupsEndpointGroupResponseSchema)),
})

export const postEndpointGroupsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(EndpointgroupsEndpointGroupCreatePayloadSchema),
  response: Schema.toStandardSchemaV1(PortainerEndpointGroupSchema),
})

export const getEndpointGroupsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      size: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(EndpointgroupsEndpointGroupResponseSchema),
})

export const putEndpointGroupsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(EndpointgroupsEndpointGroupUpdatePayloadSchema),
  response: Schema.toStandardSchemaV1(PortainerEndpointGroupSchema),
})

export const deleteEndpointGroupsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const putEndpointGroupsIdEndpointsEndpointIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      endpointId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const deleteEndpointGroupsIdEndpointsEndpointIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      endpointId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getEndpointsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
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
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(
        Schema.Literals([
          'Name',
          'Group',
          'Status',
          'LastCheckIn',
          'EdgeID',
          'PlatformType',
          'Health',
          'Id',
        ]),
      ),
      order: Schema.optionalKey(Schema.String),
      search: Schema.optionalKey(Schema.String),
      groupIds: Schema.optionalKey(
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
                .check(Schema.isInt()),
            ),
          ),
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
                .check(Schema.isInt()),
            ),
          ),
        ),
      ),
      types: Schema.optionalKey(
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
                .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7]))),
            ),
          ),
        ),
      ),
      platformTypes: Schema.optionalKey(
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
                .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4]))),
            ),
          ),
        ),
      ),
      outdated: Schema.optionalKey(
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
      excludeGroupIds: Schema.optionalKey(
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
                .check(Schema.isInt()),
            ),
          ),
        ),
      ),
      tagIds: Schema.optionalKey(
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
                .check(Schema.isInt()),
            ),
          ),
        ),
      ),
      tagsPartialMatch: Schema.optionalKey(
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
      endpointIds: Schema.optionalKey(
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
                .check(Schema.isInt()),
            ),
          ),
        ),
      ),
      excludeIds: Schema.optionalKey(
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
                .check(Schema.isInt()),
            ),
          ),
        ),
      ),
      agentVersions: Schema.optionalKey(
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
      edgeAsync: Schema.optionalKey(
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
      edgeDeviceUntrusted: Schema.optionalKey(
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
      edgeCheckInPassedSeconds: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      excludeSnapshots: Schema.optionalKey(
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
      name: Schema.optionalKey(Schema.String),
      edgeStackId: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      edgeStackStatus: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]))),
      ),
      edgeGroupIds: Schema.optionalKey(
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
                .check(Schema.isInt()),
            ),
          ),
        ),
      ),
      excludeEdgeGroupIds: Schema.optionalKey(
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
                .check(Schema.isInt()),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PortainerEndpointSchema)),
})

export const postEndpointsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      Name: Schema.String.annotate({
        description:
          'Name that will be used to identify this environment(endpoint) (example: my-environment)',
      }),
      EndpointCreationType: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4, 5])))
        .annotate({
          description:
            'Environment(Endpoint) type. Value must be one of: 1 (Local Docker environment), 2 (Agent environment), 3 (Azure environment), 4 (Edge agent environment) or 5 (Local Kubernetes Environment)',
        }),
      ContainerEngine: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Container engine used by the environment(endpoint). Value must be one of: 'docker' or 'podman'",
        }),
      ),
      URL: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'URL or IP address of a Docker host (example: docker.mydomain.tld:2375). Defaults to local if not specified (Linux: /var/run/docker.sock, Windows: //./pipe/docker_engine). Cannot be empty if EndpointCreationType is set to 4 (Edge agent environment)',
        }),
      ),
      PublicURL: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'URL or IP address where exposed containers will be reachable. Defaults to URL if not specified (example: docker.mydomain.tld:2375)',
        }),
      ),
      GroupID: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({
            description:
              'Environment(Endpoint) group identifier. If not specified will default to 1 (unassigned).',
          }),
      ),
      TLS: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({
            description:
              'Require TLS to connect against this environment(endpoint). Must be true if EndpointCreationType is set to 2 (Agent environment)',
          }),
      ),
      TLSSkipVerify: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({
            description:
              'Skip server verification when using TLS. Must be true if EndpointCreationType is set to 2 (Agent environment)',
          }),
      ),
      TLSSkipClientVerify: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({
            description:
              'Skip client verification when using TLS. Must be true if EndpointCreationType is set to 2 (Agent environment)',
          }),
      ),
      TLSCACertFile: Schema.optionalKey(
        Schema.instanceOf(File).annotate({ description: 'TLS CA certificate file' }),
      ),
      TLSCertFile: Schema.optionalKey(
        Schema.instanceOf(File).annotate({ description: 'TLS client certificate file' }),
      ),
      TLSKeyFile: Schema.optionalKey(
        Schema.instanceOf(File).annotate({ description: 'TLS client key file' }),
      ),
      AzureApplicationID: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Azure application ID. Required if environment(endpoint) type is set to 3',
        }),
      ),
      AzureTenantID: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Azure tenant ID. Required if environment(endpoint) type is set to 3',
        }),
      ),
      AzureAuthenticationKey: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Azure authentication key. Required if environment(endpoint) type is set to 3',
        }),
      ),
      TagIds: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'JSON-parsable array of tag identifiers to which this environment(endpoint) is associated',
        }),
      ),
      EdgeCheckinInterval: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({ description: 'The check in interval for edge agent (in seconds)' }),
      ),
      EdgeTunnelServerAddress: Schema.optionalKey(
        Schema.String.annotate({
          description: 'URL or IP address that will be used to establish a reverse tunnel',
        }),
      ),
      Gpus: Schema.optionalKey(
        Schema.String.annotate({
          description: 'List of GPUs - json stringified array of {name, value} structs',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PortainerEndpointSchema),
})

export const deleteEndpointsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(EndpointsEndpointDeleteBatchPayloadSchema),
  response: Schema.toStandardSchemaV1(EndpointsEndpointDeleteBatchPartialResponseSchema),
})

export const getEndpointsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      excludeSnapshot: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(PortainerEndpointSchema),
})

export const putEndpointsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(EndpointsEndpointUpdatePayloadSchema),
  response: Schema.toStandardSchemaV1(PortainerEndpointSchema),
})

export const deleteEndpointsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const putEndpointsIdAssociationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const postEndpointsIdDockerV2BrowsePutHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ volumeID: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      Path: Schema.String.annotate({ description: 'The destination path to upload the file to' }),
      file: Schema.instanceOf(File).annotate({ description: 'The file to upload' }),
    }),
  ),
})

export const getEndpointsIdDockerhubRegistryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      registryId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointsDockerhubStatusResponseSchema),
})

export const postEndpointsIdEdgeJobsJobIDLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      jobID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getEndpointsIdEdgeStacksStackIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      stackId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(EdgeStackPayloadSchema),
})

export const getEndpointsIdEdgeStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const putEndpointsIdForceupdateserviceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(EndpointsForceUpdateServicePayloadSchema),
  response: Schema.toStandardSchemaV1(SwarmServiceUpdateResponseSchema),
})

export const getEndpointsIdKubernetesHelmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      namespace: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      selector: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ReleaseReleaseElementSchema)),
})

export const postEndpointsIdKubernetesHelmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      dryRun: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(HelmInstallChartPayloadSchema),
  response: Schema.toStandardSchemaV1(ReleaseReleaseSchema),
})

export const getEndpointsIdKubernetesHelmReleaseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      release: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      namespace: Schema.optionalKey(Schema.String),
      showResources: Schema.optionalKey(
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
      revision: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReleaseReleaseSchema),
})

export const deleteEndpointsIdKubernetesHelmReleaseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      release: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.optionalKey(Schema.String) })),
})

export const getEndpointsIdKubernetesHelmReleaseHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      release: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(ReleaseReleaseSchema)),
})

export const postEndpointsIdKubernetesHelmReleaseRollbackHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      release: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      namespace: Schema.optionalKey(Schema.String),
      revision: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      wait: Schema.optionalKey(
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
      waitForJobs: Schema.optionalKey(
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
      recreate: Schema.optionalKey(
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
      force: Schema.optionalKey(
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
      timeout: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReleaseReleaseSchema),
})

export const getEndpointsIdRegistriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(PortainerRegistrySchema)),
})

export const putEndpointsIdRegistriesRegistryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      registryId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(EndpointsRegistryAccessPayloadSchema),
})

export const putEndpointsIdSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(EndpointsEndpointSettingsUpdatePayloadSchema),
  response: Schema.toStandardSchemaV1(PortainerEndpointSchema),
})

export const postEndpointsIdSnapshotHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const postEndpointsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(EndpointsEndpointDeleteBatchPayloadSchema),
  response: Schema.toStandardSchemaV1(EndpointsEndpointDeleteBatchPartialResponseSchema),
})

export const postEndpointsGlobalKeyHandler = defineHandler({})

export const putEndpointsRelationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(EndpointsEndpointUpdateRelationsPayloadSchema),
})

export const postEndpointsSnapshotHandler = defineHandler({})

export const getEndpointsSummaryHandler = defineHandler({
  response: Schema.toStandardSchemaV1(EndpointsEnvironmentSummaryCountsResponseSchema),
})

export const postGitopsRepoFilePreviewHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GitopsRepositoryFilePreviewPayloadSchema),
  response: Schema.toStandardSchemaV1(GitopsFileResponseSchema),
})

export const getGitopsSourcesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(Schema.String),
      start: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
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
          .check(Schema.isInt()),
      ),
      status: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.Literals(['git', 'helm', 'oci'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SourcesSourceSchema)),
})

export const getGitopsSourcesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(SourcesSourceDetailSchema),
})

export const putGitopsSourcesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(SourcesGitSourceUpdatePayloadSchema),
  response: Schema.toStandardSchemaV1(PortainerSourceSchema),
})

export const deleteGitopsSourcesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const putGitopsSourcesIdAccessHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(SourcesSourceAccessUpdatePayloadSchema),
  response: Schema.toStandardSchemaV1(PortainerSourceSchema),
})

export const postGitopsSourcesIdTestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(SourcesGitSourceUpdatePayloadSchema),
  response: Schema.toStandardSchemaV1(SourcesConnectionTestResultSchema),
})

export const getGitopsSourcesIdWorkflowsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SourcesWorkflowSchema)),
})

export const postGitopsSourcesGitHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SourcesGitSourceCreatePayloadSchema),
  response: Schema.toStandardSchemaV1(PortainerSourceSchema),
})

export const getGitopsSourcesSummaryHandler = defineHandler({
  response: Schema.toStandardSchemaV1(WorkflowsStatusSummarySchema),
})

export const postGitopsSourcesTestHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SourcesGitSourceCreatePayloadSchema),
  response: Schema.toStandardSchemaV1(SourcesConnectionTestResultSchema),
})

export const getGitopsWorkflowsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['name', 'status', 'creationDate', 'lastSyncDate'])),
      order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
      start: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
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
          .check(Schema.isInt()),
      ),
      endpointIds: Schema.optionalKey(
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
                .check(Schema.isInt()),
            ),
          ),
        ),
      ),
      status: Schema.optionalKey(
        Schema.Literals(['healthy', 'syncing', 'error', 'paused', 'unknown']),
      ),
      type: Schema.optionalKey(Schema.Literal('stack')),
      platform: Schema.optionalKey(
        Schema.Literals(['dockerStandalone', 'dockerSwarm', 'kubernetes']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(WorkflowsWorkflowSchema)),
})

export const getGitopsWorkflowsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(WorkflowsWorkflowSchema),
})

export const getGitopsWorkflowsSummaryHandler = defineHandler({
  response: Schema.toStandardSchemaV1(WorkflowsStatusSummarySchema),
})

export const getKubernetesIdApplicationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, nodeName: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sApplicationSchema)),
})

export const getKubernetesIdApplicationsCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())),
})

export const postKubernetesIdClusterRoleBindingsDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const postKubernetesIdClusterRolesDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getKubernetesIdClusterrolebindingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sClusterRoleBindingSchema)),
})

export const getKubernetesIdClusterrolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sClusterRoleSchema)),
})

export const getKubernetesIdConfigmapsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      isUsed: Schema.String.check(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sConfigMapSchema)),
})

export const getKubernetesIdConfigmapsCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())),
})

export const getKubernetesIdCronJobsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sCronJobSchema)),
})

export const postKubernetesIdCronJobsDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(KubernetesK8sCronJobDeleteRequestsSchema),
})

export const getKubernetesIdDashboardHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sDashboardSchema)),
})

export const getKubernetesIdDeploymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      labelSelector: Schema.optionalKey(Schema.String),
      fieldSelector: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(KubernetesKubernetesDeploymentListResponseSchema),
})

export const getKubernetesIdDescribeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String,
      kind: Schema.String,
      namespace: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(KubernetesDescribeResourceResponseSchema),
})

export const getKubernetesIdEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ resourceId: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sEventSchema)),
})

export const getKubernetesIdIngressclassesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sIngressClassSchema)),
})

export const getKubernetesIdIngresscontrollersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      allowedOnly: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sIngressControllerSchema)),
})

export const putKubernetesIdIngresscontrollersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sIngressControllerSchema)),
})

export const getKubernetesIdIngressesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      withServices: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sIngressInfoSchema)),
})

export const getKubernetesIdIngressesCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())),
})

export const postKubernetesIdIngressesDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(KubernetesK8sIngressDeleteRequestsSchema),
})

export const getKubernetesIdJobsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includeCronJobChildren: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sJobSchema)),
})

export const postKubernetesIdJobsDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(KubernetesK8sJobDeleteRequestsSchema),
})

export const postKubernetesIdManifestsDryRunHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(KubernetesManifestDryRunPayloadSchema),
  response: Schema.toStandardSchemaV1(KubernetesManifestDryRunResponseSchema),
})

export const getKubernetesIdMaxResourceLimitsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(PortainerK8sNodesLimitsSchema),
})

export const getKubernetesIdMetricsApplicationsResourcesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ node: Schema.String })),
  response: Schema.toStandardSchemaV1(KubernetesK8sApplicationResourceSchema),
})

export const getKubernetesIdMetricsNodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(V1beta1NodeMetricsListSchema),
})

export const getKubernetesIdMetricsNodesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      name: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(V1beta1NodeMetricsSchema),
})

export const getKubernetesIdMetricsPodsNamespaceNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
      name: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(V1beta1PodMetricsSchema),
})

export const getKubernetesIdMetricsPodsNamespaceNamespaceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(V1beta1PodMetricsListSchema),
})

export const getKubernetesIdNamespacesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      withResourceQuota: Schema.optionalKey(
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
      withUnhealthyEvents: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Array(PortainerK8sNamespaceInfoSchema)),
})

export const putKubernetesIdNamespacesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(KubernetesK8sNamespaceDetailsSchema),
  response: Schema.toStandardSchemaV1(PortainerK8sNamespaceInfoSchema),
})

export const postKubernetesIdNamespacesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(KubernetesK8sNamespaceDetailsSchema),
  response: Schema.toStandardSchemaV1(KubernetesKubernetesCreateNamespaceResponseSchema),
})

export const deleteKubernetesIdNamespacesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getKubernetesIdNamespacesNamespaceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      withResourceQuota: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(PortainerK8sNamespaceInfoSchema),
})

export const putKubernetesIdNamespacesNamespaceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(KubernetesK8sNamespaceDetailsSchema),
  response: Schema.toStandardSchemaV1(PortainerK8sNamespaceInfoSchema),
})

export const postKubernetesIdNamespacesNamespaceConfigmapsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(KubernetesK8sConfigMapWriteRequestSchema),
  response: Schema.toStandardSchemaV1(KubernetesK8sConfigMapSchema),
})

export const getKubernetesIdNamespacesNamespaceConfigmapsConfigmapHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
      configmap: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(KubernetesK8sConfigMapSchema),
})

export const putKubernetesIdNamespacesNamespaceConfigmapsConfigmapHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
      configmap: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(KubernetesK8sConfigMapWriteRequestSchema),
  response: Schema.toStandardSchemaV1(KubernetesK8sConfigMapSchema),
})

export const deleteKubernetesIdNamespacesNamespaceConfigmapsConfigmapHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
      configmap: Schema.String,
    }),
  ),
})

export const getKubernetesIdNamespacesNamespaceDeploymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      labelSelector: Schema.optionalKey(Schema.String),
      fieldSelector: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(KubernetesKubernetesDeploymentListResponseSchema),
})

export const postKubernetesIdNamespacesNamespaceDeploymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(KubernetesK8sDeploymentWriteRequestSchema),
  response: Schema.toStandardSchemaV1(KubernetesKubernetesDeploymentResponseSchema),
})

export const getKubernetesIdNamespacesNamespaceDeploymentsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
      name: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(KubernetesKubernetesDeploymentResponseSchema),
})

export const putKubernetesIdNamespacesNamespaceDeploymentsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
      name: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(KubernetesK8sDeploymentWriteRequestSchema),
  response: Schema.toStandardSchemaV1(KubernetesKubernetesDeploymentResponseSchema),
})

export const deleteKubernetesIdNamespacesNamespaceDeploymentsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
      name: Schema.String,
    }),
  ),
})

export const patchKubernetesIdNamespacesNamespaceDeploymentsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
      name: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(KubernetesK8sDeploymentPatchRequestSchema),
  response: Schema.toStandardSchemaV1(KubernetesKubernetesDeploymentResponseSchema),
})

export const postKubernetesIdNamespacesNamespaceDeploymentsNameRollbackHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
      name: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(KubernetesK8sDeploymentRollbackRequestSchema),
  response: Schema.toStandardSchemaV1(KubernetesKubernetesDeploymentResponseSchema),
})

export const putKubernetesIdNamespacesNamespaceDeploymentsNameScaleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
      name: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(KubernetesK8sDeploymentScaleRequestSchema),
  response: Schema.toStandardSchemaV1(KubernetesKubernetesDeploymentResponseSchema),
})

export const getKubernetesIdNamespacesNamespaceEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ resourceId: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sEventSchema)),
})

export const getKubernetesIdNamespacesNamespaceIngresscontrollersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sIngressControllerSchema)),
})

export const putKubernetesIdNamespacesNamespaceIngresscontrollersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sIngressControllerSchema)),
})

export const getKubernetesIdNamespacesNamespaceIngressesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sIngressInfoSchema)),
})

export const putKubernetesIdNamespacesNamespaceIngressesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(KubernetesK8sIngressInfoSchema),
})

export const postKubernetesIdNamespacesNamespaceIngressesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(KubernetesK8sIngressInfoSchema),
})

export const getKubernetesIdNamespacesNamespaceIngressesIngressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
      ingress: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(KubernetesK8sIngressInfoSchema),
})

export const getKubernetesIdNamespacesNamespacePersistentVolumeClaimsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sPersistentVolumeClaimSchema)),
})

export const postKubernetesIdNamespacesNamespacePersistentVolumeClaimsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(KubernetesK8sPersistentVolumeClaimCreateRequestSchema),
  response: Schema.toStandardSchemaV1(KubernetesK8sPersistentVolumeClaimSchema),
})

export const getKubernetesIdNamespacesNamespacePersistentVolumeClaimsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
      name: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(KubernetesK8sPersistentVolumeClaimSchema),
})

export const getKubernetesIdNamespacesNamespacePodsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      labelSelector: Schema.optionalKey(Schema.String),
      fieldSelector: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(KubernetesKubernetesPodListResponseSchema),
})

export const deleteKubernetesIdNamespacesNamespacePodsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
      name: Schema.String,
    }),
  ),
})

export const getKubernetesIdNamespacesNamespacePodsNameLogHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
      name: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      container: Schema.optionalKey(Schema.String),
      tailLines: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      sinceSeconds: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      timestamps: Schema.optionalKey(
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
      previous: Schema.optionalKey(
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
      follow: Schema.optionalKey(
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
})

export const postKubernetesIdNamespacesNamespacePodsNameRestartHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
      name: Schema.String,
    }),
  ),
})

export const getKubernetesIdNamespacesNamespaceReplicasetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      deployment: Schema.optionalKey(Schema.String),
      labelSelector: Schema.optionalKey(Schema.String),
      fieldSelector: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(KubernetesKubernetesReplicaSetListResponseSchema),
})

export const getKubernetesIdNamespacesNamespaceResourceQuotasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(KubernetesKubernetesResourceQuotaListResponseSchema),
})

export const postKubernetesIdNamespacesNamespaceSecretsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(KubernetesK8sSecretWriteRequestSchema),
  response: Schema.toStandardSchemaV1(KubernetesK8sSecretSchema),
})

export const getKubernetesIdNamespacesNamespaceSecretsSecretHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
      secret: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(KubernetesK8sSecretSchema),
})

export const putKubernetesIdNamespacesNamespaceSecretsSecretHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
      secret: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(KubernetesK8sSecretWriteRequestSchema),
  response: Schema.toStandardSchemaV1(KubernetesK8sSecretSchema),
})

export const deleteKubernetesIdNamespacesNamespaceSecretsSecretHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
      secret: Schema.String,
    }),
  ),
})

export const getKubernetesIdNamespacesNamespaceServiceAccountsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
      name: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(KubernetesK8sServiceAccountSchema),
})

export const putKubernetesIdNamespacesNamespaceServiceAccountsNameImagePullSecretsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
        namespace: Schema.String,
        name: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(KubernetesK8sServiceAccountImagePullSecretsUpdatePayloadSchema),
  })

export const getKubernetesIdNamespacesNamespaceServicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sServiceInfoSchema)),
})

export const putKubernetesIdNamespacesNamespaceServicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(KubernetesK8sServiceInfoSchema),
})

export const postKubernetesIdNamespacesNamespaceServicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(KubernetesK8sServiceInfoSchema),
})

export const putKubernetesIdNamespacesNamespaceSystemHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(KubernetesNamespacesToggleSystemPayloadSchema),
})

export const getKubernetesIdNamespacesNamespaceVolumesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      withApplications: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Record(Schema.String, KubernetesK8sVolumeInfoSchema)),
})

export const getKubernetesIdNamespacesCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())),
})

export const getKubernetesIdNodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(KubernetesKubernetesNodeResponseSchema)),
})

export const postKubernetesIdNodesNameDrainHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      name: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(KubernetesDrainNodePayloadSchema),
})

export const getKubernetesIdNodesLimitsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(PortainerK8sNodesLimitsSchema),
})

export const getKubernetesIdPersistentVolumeClaimsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sPersistentVolumeClaimSchema)),
})

export const postKubernetesIdPersistentVolumeClaimsDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sVolumeDeleteRequestSchema)),
})

export const putKubernetesIdPersistentVolumeClaimsResizeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(KubernetesK8sPVCResizeRequestSchema),
})

export const getKubernetesIdPersistentVolumesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sPersistentVolumeSchema)),
})

export const getKubernetesIdPersistentVolumesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      name: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(KubernetesK8sPersistentVolumeSchema),
})

export const postKubernetesIdPersistentVolumesDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const putKubernetesIdPersistentVolumesReclaimPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(KubernetesK8sPVReclaimPolicyRequestSchema),
})

export const getKubernetesIdPodsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      labelSelector: Schema.optionalKey(Schema.String),
      fieldSelector: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(KubernetesKubernetesPodListResponseSchema),
})

export const getKubernetesIdRbacEnabledHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const postKubernetesIdRoleBindingsDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(KubernetesK8sRoleBindingDeleteRequestsSchema),
})

export const getKubernetesIdRolebindingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sRoleBindingSchema)),
})

export const getKubernetesIdRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sRoleSchema)),
})

export const postKubernetesIdRolesDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(KubernetesK8sRoleDeleteRequestsSchema),
})

export const getKubernetesIdSecretsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      isUsed: Schema.String.check(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sSecretSchema)),
})

export const getKubernetesIdSecretsCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())),
})

export const postKubernetesIdServiceAccountsDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(KubernetesK8sServiceAccountDeleteRequestsSchema),
})

export const getKubernetesIdServiceaccountsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sServiceAccountSchema)),
})

export const getKubernetesIdServicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      withApplications: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sServiceInfoSchema)),
})

export const getKubernetesIdServicesCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())),
})

export const postKubernetesIdServicesDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(KubernetesK8sServiceDeleteRequestsSchema),
})

export const getKubernetesIdStorageClassesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sStorageClassSchema)),
})

export const getKubernetesIdStorageClassesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      name: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(KubernetesK8sStorageClassSchema),
})

export const putKubernetesIdStorageClassesNameDefaultHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      name: Schema.String,
    }),
  ),
})

export const postKubernetesIdStorageClassesDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getKubernetesIdVersionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(KubernetesKubernetesVersionResponseSchema),
})

export const getKubernetesIdVolumesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      withApplications: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Record(Schema.String, KubernetesK8sVolumeInfoSchema)),
})

export const getKubernetesIdVolumesNamespaceVolumeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
      volume: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(KubernetesK8sVolumeInfoSchema),
})

export const getKubernetesIdVolumesCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())),
})

export const getKubernetesConfigHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.optionalKey(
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
                .check(Schema.isInt()),
            ),
          ),
        ),
      ),
      excludeIds: Schema.optionalKey(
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
                .check(Schema.isInt()),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postLdapCheckHandler = defineHandler({
  json: Schema.toStandardSchemaV1(LdapCheckPayloadSchema),
})

export const getMotdHandler = defineHandler({ response: Schema.toStandardSchemaV1(MotdMotdSchema) })

export const getRegistriesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(PortainerRegistrySchema)),
})

export const postRegistriesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RegistriesRegistryCreatePayloadSchema),
  response: Schema.toStandardSchemaV1(PortainerRegistrySchema),
})

export const getRegistriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(PortainerRegistrySchema),
})

export const putRegistriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(RegistriesRegistryUpdatePayloadSchema),
  response: Schema.toStandardSchemaV1(PortainerRegistrySchema),
})

export const deleteRegistriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const postRegistriesIdConfigureHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(RegistriesRegistryConfigurePayloadSchema),
})

export const postRegistriesPingHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RegistriesRegistryPingPayloadSchema),
  response: Schema.toStandardSchemaV1(RegistriesRegistryPingResponseSchema),
})

export const postResourceControlsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ResourcecontrolsResourceControlCreatePayloadSchema),
  response: Schema.toStandardSchemaV1(PortainerResourceControlSchema),
})

export const putResourceControlsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(ResourcecontrolsResourceControlUpdatePayloadSchema),
  response: Schema.toStandardSchemaV1(PortainerResourceControlSchema),
})

export const deleteResourceControlsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const postRestoreHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-setup-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(BackupRestorePayloadSchema),
})

export const getRolesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(PortainerRoleSchema)),
})

export const getSettingsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PortainerSettingsSchema),
})

export const putSettingsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SettingsSettingsUpdatePayloadSchema),
  response: Schema.toStandardSchemaV1(PortainerSettingsSchema),
})

export const getSettingsPublicHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SettingsPublicSettingsResponseSchema),
})

export const getSslHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PortainerSSLSettingsSchema),
})

export const putSslHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SslSslUpdatePayloadSchema),
})

export const getStacksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ filters: Schema.optionalKey(Schema.String) })),
})

export const getStacksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(StacksStackResponseSchema),
})

export const putStacksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      endpointId: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(StacksUpdateSwarmStackPayloadSchema),
  response: Schema.toStandardSchemaV1(PortainerStackSchema),
})

export const deleteStacksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      external: Schema.optionalKey(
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
      endpointId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const putStacksIdAssociateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      endpointId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      swarmId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      orphanedRunning: Schema.String.check(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(PortainerStackSchema),
})

export const getStacksIdFileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(StacksStackFileResponseSchema),
})

export const postStacksIdGitHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      endpointId: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(StacksStackGitUpdatePayloadSchema),
  response: Schema.toStandardSchemaV1(StacksStackResponseSchema),
})

export const putStacksIdGitRedeployHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      endpointId: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(StacksStackGitRedeployPayloadSchema),
  response: Schema.toStandardSchemaV1(PortainerStackSchema),
})

export const postStacksIdMigrateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(StacksStackMigratePayloadSchema),
  response: Schema.toStandardSchemaV1(PortainerStackSchema),
})

export const postStacksIdStartHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      endpointId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const postStacksIdStopHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      endpointId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const postStacksCreateKubernetesRepositoryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      endpointId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(StacksKubernetesGitDeploymentPayloadSchema),
  response: Schema.toStandardSchemaV1(StacksCreateKubernetesStackResponseSchema),
})

export const postStacksCreateKubernetesStringHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      endpointId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(StacksKubernetesStringDeploymentPayloadSchema),
  response: Schema.toStandardSchemaV1(StacksCreateKubernetesStackResponseSchema),
})

export const postStacksCreateKubernetesUrlHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      endpointId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(StacksKubernetesManifestURLDeploymentPayloadSchema),
  response: Schema.toStandardSchemaV1(StacksCreateKubernetesStackResponseSchema),
})

export const postStacksCreateStandaloneFileHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      endpointId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      Name: Schema.String.annotate({ description: 'Name of the stack' }),
      Env: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Environment variables passed during deployment, represented as a JSON array [{'name': 'name', 'value': 'value'}].",
        }),
      ),
      file: Schema.optionalKey(Schema.instanceOf(File).annotate({ description: 'Stack file' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(PortainerStackSchema),
})

export const postStacksCreateStandaloneRepositoryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      endpointId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(StacksComposeStackFromGitRepositoryPayloadSchema),
  response: Schema.toStandardSchemaV1(PortainerStackSchema),
})

export const postStacksCreateStandaloneStringHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      endpointId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(StacksComposeStackFromFileContentPayloadSchema),
  response: Schema.toStandardSchemaV1(PortainerStackSchema),
})

export const postStacksCreateSwarmFileHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      endpointId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      Name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the stack' })),
      SwarmID: Schema.optionalKey(
        Schema.String.annotate({ description: 'Swarm cluster identifier.' }),
      ),
      Env: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Environment variables passed during deployment, represented as a JSON array [{'name': 'name', 'value': 'value'}]. Optional",
        }),
      ),
      file: Schema.optionalKey(Schema.instanceOf(File).annotate({ description: 'Stack file' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(PortainerStackSchema),
})

export const postStacksCreateSwarmRepositoryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      endpointId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(StacksSwarmStackFromGitRepositoryPayloadSchema),
  response: Schema.toStandardSchemaV1(PortainerStackSchema),
})

export const postStacksCreateSwarmStringHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      endpointId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(StacksSwarmStackFromFileContentPayloadSchema),
  response: Schema.toStandardSchemaV1(PortainerStackSchema),
})

export const deleteStacksNameNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      external: Schema.optionalKey(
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
      endpointId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const postStacksWebhooksWebhookIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhookID: Schema.String })),
})

export const getStatusHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SystemStatusSchema),
})

export const getSystemInfoHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SystemSystemInfoResponseSchema),
})

export const getSystemNodesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SystemNodesCountResponseSchema),
})

export const getSystemStatusHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SystemStatusSchema),
})

export const postSystemUpgradeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SystemStatusSchema),
})

export const getSystemVersionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SystemVersionResponseSchema),
})

export const getTagsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(PortainerTagSchema)),
})

export const postTagsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TagsTagCreatePayloadSchema),
  response: Schema.toStandardSchemaV1(PortainerTagSchema),
})

export const deleteTagsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getTeamMembershipsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(PortainerTeamMembershipSchema)),
})

export const postTeamMembershipsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TeammembershipsTeamMembershipCreatePayloadSchema),
  response: Schema.toStandardSchemaV1(PortainerTeamMembershipSchema),
})

export const putTeamMembershipsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(TeammembershipsTeamMembershipUpdatePayloadSchema),
  response: Schema.toStandardSchemaV1(PortainerTeamMembershipSchema),
})

export const deleteTeamMembershipsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getTeamsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      onlyLedTeams: Schema.optionalKey(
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
      environmentId: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PortainerTeamSchema)),
})

export const postTeamsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TeamsTeamCreatePayloadSchema),
  response: Schema.toStandardSchemaV1(PortainerTeamSchema),
})

export const getTeamsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(PortainerTeamSchema),
})

export const putTeamsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(TeamsTeamUpdatePayloadSchema),
  response: Schema.toStandardSchemaV1(PortainerTeamSchema),
})

export const deleteTeamsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getTeamsIdMembershipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PortainerTeamMembershipSchema)),
})

export const getTemplatesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(TemplatesListResponseSchema),
})

export const postTemplatesIdFileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(TemplatesFileResponseSchema),
})

export const getTemplatesHelmHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      repo: Schema.String,
      chart: Schema.optionalKey(Schema.String),
      useCache: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getTemplatesHelmCommandHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ command: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      repo: Schema.optionalKey(Schema.String),
      chart: Schema.String,
      version: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postUploadTlsCertificateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ certificate: Schema.Literals(['ca', 'cert', 'key']) }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      folder: Schema.String.annotate({
        description: 'Folder where the TLS file will be stored. Will be created if not existing',
      }),
      file: Schema.instanceOf(File).annotate({ description: 'The file to upload' }),
    }),
  ),
})

export const getUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environmentId: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PortainerUserSchema)),
})

export const postUsersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UsersUserCreatePayloadSchema),
  response: Schema.toStandardSchemaV1(PortainerUserSchema),
})

export const getUsersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(PortainerUserSchema),
})

export const putUsersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(UsersUserUpdatePayloadSchema),
  response: Schema.toStandardSchemaV1(PortainerUserSchema),
})

export const deleteUsersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getUsersIdEffectiveAccessHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UsersEffectiveAccessEntrySchema)),
})

export const getUsersIdHelmRepositoriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(UsersHelmUserRepositoryResponseSchema),
})

export const postUsersIdHelmRepositoriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(UsersAddHelmRepoUrlPayloadSchema),
  response: Schema.toStandardSchemaV1(PortainerHelmUserRepositorySchema),
})

export const deleteUsersIdHelmRepositoriesRepositoryIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      repositoryID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getUsersIdMembershipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(PortainerTeamMembershipSchema),
})

export const putUsersIdPasswdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(UsersUserUpdatePasswordPayloadSchema),
})

export const getUsersIdTokensHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PortainerAPIKeySchema)),
})

export const postUsersIdTokensHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(UsersUserAccessTokenCreatePayloadSchema),
  response: Schema.toStandardSchemaV1(UsersAccessTokenResponseSchema),
})

export const deleteUsersIdTokensKeyIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      keyID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getUsersAdminCheckHandler = defineHandler({})

export const postUsersAdminInitHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-setup-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(UsersAdminInitPayloadSchema),
  response: Schema.toStandardSchemaV1(PortainerUserSchema),
})

export const getUsersMeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PortainerUserSchema),
})

export const getWebhooksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ filters: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(PortainerWebhookSchema)),
})

export const postWebhooksHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WebhooksWebhookCreatePayloadSchema),
  response: Schema.toStandardSchemaV1(PortainerWebhookSchema),
})

export const putWebhooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(WebhooksWebhookUpdatePayloadSchema),
  response: Schema.toStandardSchemaV1(PortainerWebhookSchema),
})

export const postWebhooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const deleteWebhooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getWebsocketAttachHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      endpointId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      nodeName: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getWebsocketExecHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      endpointId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      nodeName: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getWebsocketKubernetesShellHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      endpointId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getWebsocketPodHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      endpointId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      namespace: Schema.String,
      podName: Schema.String,
      containerName: Schema.String,
      command: Schema.String,
    }),
  ),
})
