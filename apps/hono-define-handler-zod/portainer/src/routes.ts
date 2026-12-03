import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AuthAuthenticatePayloadSchema = z.object({
  Password: z.string().meta({ description: 'Password', examples: ['mypassword'] }),
  Username: z.string().meta({ description: 'Username', examples: ['admin'] }),
})

export type AuthAuthenticatePayload = z.infer<typeof AuthAuthenticatePayloadSchema>

export const AuthAuthenticateResponseSchema = z.object({
  jwt: z
    .string()
    .meta({
      description: 'JWT token used to authenticate against the API',
      examples: [
        'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789abcdefghijklmnopqrstuvwxyzAB',
      ],
    })
    .exactOptional(),
})

export type AuthAuthenticateResponse = z.infer<typeof AuthAuthenticateResponseSchema>

export const AuthOauthPayloadSchema = z.object({
  Code: z.string().meta({ description: 'OAuth code returned from OAuth Provided' }).exactOptional(),
})

export type AuthOauthPayload = z.infer<typeof AuthOauthPayloadSchema>

export const BackupBackupPayloadSchema = z.object({ Password: z.string().exactOptional() })

export type BackupBackupPayload = z.infer<typeof BackupBackupPayloadSchema>

export const BackupRestorePayloadSchema = z.object({
  FileContent: z.array(z.int32()).exactOptional(),
  FileName: z.string().exactOptional(),
  Password: z.string().exactOptional(),
})

export type BackupRestorePayload = z.infer<typeof BackupRestorePayloadSchema>

export const BuildBuildInfoSchema = z.object({
  BuildNumber: z.string().exactOptional(),
  GitCommit: z.string().exactOptional(),
  GoVersion: z.string().exactOptional(),
  ImageTag: z.string().exactOptional(),
  NodejsVersion: z.string().exactOptional(),
  PnpmVersion: z.string().exactOptional(),
  WebpackVersion: z.string().exactOptional(),
})

export type BuildBuildInfo = z.infer<typeof BuildBuildInfoSchema>

export const BuildDependenciesInfoSchema = z.object({
  ComposeVersion: z.string().exactOptional(),
  DockerVersion: z.string().exactOptional(),
  HelmVersion: z.string().exactOptional(),
  KubectlVersion: z.string().exactOptional(),
})

export type BuildDependenciesInfo = z.infer<typeof BuildDependenciesInfoSchema>

export const BuildRuntimeInfoSchema = z.object({ Env: z.array(z.string()).exactOptional() })

export type BuildRuntimeInfo = z.infer<typeof BuildRuntimeInfoSchema>

export const ContainersContainerGpusResponseSchema = z.object({ gpus: z.string().exactOptional() })

export type ContainersContainerGpusResponse = z.infer<typeof ContainersContainerGpusResponseSchema>

export const PortainerCustomTemplatePlatformSchema = z.union([
  z.literal(0),
  z.literal(1),
  z.literal(2),
])

export type PortainerCustomTemplatePlatform = z.infer<typeof PortainerCustomTemplatePlatformSchema>

export const PortainerStackTypeSchema = z.union([
  z.literal(0),
  z.literal(1),
  z.literal(2),
  z.literal(3),
])

export type PortainerStackType = z.infer<typeof PortainerStackTypeSchema>

export const PortainerCustomTemplateVariableDefinitionSchema = z.object({
  defaultValue: z
    .string()
    .meta({ examples: ['default value'] })
    .exactOptional(),
  description: z
    .string()
    .meta({ examples: ['Description'] })
    .exactOptional(),
  label: z
    .string()
    .meta({ examples: ['My Variable'] })
    .exactOptional(),
  name: z
    .string()
    .meta({ examples: ['MY_VAR'] })
    .exactOptional(),
})

export type PortainerCustomTemplateVariableDefinition = z.infer<
  typeof PortainerCustomTemplateVariableDefinitionSchema
>

export const CustomtemplatesCustomTemplateFromFileContentPayloadSchema = z.object({
  Description: z
    .string()
    .meta({
      description: 'Description of the template',
      examples: ['High performance web server'],
    }),
  EdgeTemplate: z
    .boolean()
    .meta({
      description: 'EdgeTemplate indicates if this template purpose for Edge Stack',
      examples: [false],
    })
    .exactOptional(),
  FileContent: z.string().meta({ description: 'Content of stack file' }),
  Logo: z
    .string()
    .meta({
      description: "URL of the template's logo",
      examples: ['https://portainer.io/img/logo.svg'],
    })
    .exactOptional(),
  Note: z
    .string()
    .meta({
      description: 'A note that will be displayed in the UI. Supports HTML content',
      examples: ['This is my <b>custom</b> template'],
    })
    .exactOptional(),
  Platform: PortainerCustomTemplatePlatformSchema.meta({
    description:
      "Platform associated to the template.\nValid values are: 1 - 'linux', 2 - 'windows'\nRequired for Docker stacks",
    examples: [1],
  }).exactOptional(),
  Title: z.string().meta({ description: 'Title of the template', examples: ['Nginx'] }),
  Type: PortainerStackTypeSchema.meta({
    description: 'Type of created stack:\n* 1 - swarm\n* 2 - compose\n* 3 - kubernetes',
    examples: [1],
  }),
  Variables: z
    .array(PortainerCustomTemplateVariableDefinitionSchema)
    .meta({ description: 'Definitions of variables in the stack file' })
    .exactOptional(),
})

export type CustomtemplatesCustomTemplateFromFileContentPayload = z.infer<
  typeof CustomtemplatesCustomTemplateFromFileContentPayloadSchema
>

export const CustomtemplatesCustomTemplateFromGitRepositoryPayloadSchema = z.object({
  ComposeFilePathInRepository: z
    .string()
    .default('docker-compose.yml')
    .meta({
      description: 'Path to the Stack file inside the Git repository',
      examples: ['docker-compose.yml'],
    })
    .exactOptional(),
  Description: z
    .string()
    .meta({
      description: 'Description of the template',
      examples: ['High performance web server'],
    }),
  EdgeTemplate: z
    .boolean()
    .meta({
      description: 'EdgeTemplate indicates if this template purpose for Edge Stack',
      examples: [false],
    })
    .exactOptional(),
  IsComposeFormat: z
    .boolean()
    .meta({
      description:
        'IsComposeFormat indicates if the Kubernetes template is created from a Docker Compose file',
      examples: [false],
    })
    .exactOptional(),
  Logo: z
    .string()
    .meta({
      description: "URL of the template's logo",
      examples: ['https://portainer.io/img/logo.svg'],
    })
    .exactOptional(),
  Note: z
    .string()
    .meta({
      description: 'A note that will be displayed in the UI. Supports HTML content',
      examples: ['This is my <b>custom</b> template'],
    })
    .exactOptional(),
  Platform: PortainerCustomTemplatePlatformSchema.meta({
    description:
      "Platform associated to the template.\nValid values are: 1 - 'linux', 2 - 'windows'\nRequired for Docker stacks",
    examples: [1],
  }).exactOptional(),
  RepositoryAuthentication: z
    .boolean()
    .meta({
      description:
        'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
      examples: [true],
    })
    .exactOptional(),
  RepositoryPassword: z
    .string()
    .meta({
      description:
        'Deprecated: use SourceID instead. Password used in basic authentication. Required when RepositoryAuthentication is true.',
      examples: ['myGitPassword'],
    })
    .exactOptional(),
  RepositoryReferenceName: z
    .string()
    .meta({
      description: 'Reference name of a Git repository hosting the Stack file',
      examples: ['refs/heads/master'],
    })
    .exactOptional(),
  RepositoryURL: z
    .string()
    .meta({
      description:
        'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
      examples: ['https://github.com/openfaas/faas'],
    })
    .exactOptional(),
  RepositoryUsername: z
    .string()
    .meta({
      description:
        'Deprecated: use SourceID instead. Username used in basic authentication. Required when RepositoryAuthentication is true.',
      examples: ['myGitUsername'],
    })
    .exactOptional(),
  SourceID: z
    .int()
    .meta({
      description:
        'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
      examples: [1],
    }),
  TLSSkipVerify: z
    .boolean()
    .meta({
      description:
        'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
      examples: [false],
    })
    .exactOptional(),
  Title: z.string().meta({ description: 'Title of the template', examples: ['Nginx'] }),
  Type: PortainerStackTypeSchema.meta({
    description: 'Type of created stack:\n* 1 - swarm\n* 2 - compose\n* 3 - kubernetes',
    examples: [1],
  }),
  Variables: z
    .array(PortainerCustomTemplateVariableDefinitionSchema)
    .meta({ description: 'Definitions of variables in the stack file' })
    .exactOptional(),
})

export type CustomtemplatesCustomTemplateFromGitRepositoryPayload = z.infer<
  typeof CustomtemplatesCustomTemplateFromGitRepositoryPayloadSchema
>

export const CustomtemplatesCustomTemplateUpdatePayloadSchema = z.object({
  ComposeFilePathInRepository: z
    .string()
    .default('docker-compose.yml')
    .meta({
      description: 'Path to the Stack file inside the Git repository',
      examples: ['docker-compose.yml'],
    })
    .exactOptional(),
  Description: z
    .string()
    .meta({
      description: 'Description of the template',
      examples: ['High performance web server'],
    }),
  EdgeTemplate: z
    .boolean()
    .meta({
      description: 'EdgeTemplate indicates if this template purpose for Edge Stack',
      examples: [false],
    })
    .exactOptional(),
  FileContent: z.string().meta({ description: 'Content of stack file' }),
  IsComposeFormat: z
    .boolean()
    .meta({
      description:
        'IsComposeFormat indicates if the Kubernetes template is created from a Docker Compose file',
      examples: [false],
    })
    .exactOptional(),
  Logo: z
    .string()
    .meta({
      description: "URL of the template's logo",
      examples: ['https://portainer.io/img/logo.svg'],
    })
    .exactOptional(),
  Note: z
    .string()
    .meta({
      description: 'A note that will be displayed in the UI. Supports HTML content',
      examples: ['This is my <b>custom</b> template'],
    })
    .exactOptional(),
  Platform: PortainerCustomTemplatePlatformSchema.meta({
    description:
      "Platform associated to the template.\nValid values are: 1 - 'linux', 2 - 'windows'\nRequired for Docker stacks",
    examples: [1],
  }).exactOptional(),
  RepositoryAuthentication: z
    .boolean()
    .meta({
      description:
        'Deprecated: use SourceID instead. Use authentication to clone the Git repository.',
      examples: [true],
    })
    .exactOptional(),
  RepositoryPassword: z
    .string()
    .meta({
      description:
        'Deprecated: use SourceID instead. Password used in basic authentication or token used in token authentication. Required when RepositoryAuthentication is true.',
      examples: ['myGitPassword'],
    })
    .exactOptional(),
  RepositoryReferenceName: z
    .string()
    .meta({
      description: 'Reference name of a Git repository hosting the Stack file',
      examples: ['refs/heads/master'],
    })
    .exactOptional(),
  RepositoryURL: z
    .string()
    .meta({
      description:
        'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
      examples: ['https://github.com/openfaas/faas'],
    })
    .exactOptional(),
  RepositoryUsername: z
    .string()
    .meta({
      description:
        'Deprecated: use SourceID instead. Username used in basic authentication. Required when RepositoryAuthentication is true.',
      examples: ['myGitUsername'],
    })
    .exactOptional(),
  SourceID: z
    .int()
    .meta({
      description:
        'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
      examples: [1],
    })
    .exactOptional(),
  TLSSkipVerify: z
    .boolean()
    .meta({
      description:
        'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
      examples: [false],
    })
    .exactOptional(),
  Title: z.string().meta({ description: 'Title of the template', examples: ['Nginx'] }),
  Type: PortainerStackTypeSchema.meta({
    description: 'Type of created stack (1 - swarm, 2 - compose, 3 - kubernetes)',
    examples: [1],
  }),
  Variables: z
    .array(PortainerCustomTemplateVariableDefinitionSchema)
    .meta({ description: 'Definitions of variables in the stack file' })
    .exactOptional(),
})

export type CustomtemplatesCustomTemplateUpdatePayload = z.infer<
  typeof CustomtemplatesCustomTemplateUpdatePayloadSchema
>

export const CustomtemplatesFileResponseSchema = z.object({
  FileContent: z.string().exactOptional(),
})

export type CustomtemplatesFileResponse = z.infer<typeof CustomtemplatesFileResponseSchema>

export const StatsContainerStatsSchema = z.object({
  healthy: z.int().exactOptional(),
  running: z.int().exactOptional(),
  stopped: z.int().exactOptional(),
  total: z.int().exactOptional(),
  unhealthy: z.int().exactOptional(),
})

export type StatsContainerStats = z.infer<typeof StatsContainerStatsSchema>

export const DockerImagesCountersSchema = z.object({
  size: z.int().exactOptional(),
  total: z.int().exactOptional(),
})

export type DockerImagesCounters = z.infer<typeof DockerImagesCountersSchema>

export const DockerDashboardResponseSchema = z.object({
  containers: StatsContainerStatsSchema.exactOptional(),
  images: DockerImagesCountersSchema.exactOptional(),
  networks: z.int().exactOptional(),
  services: z.int().exactOptional(),
  stacks: z.int().exactOptional(),
  volumes: z.int().exactOptional(),
})

export type DockerDashboardResponse = z.infer<typeof DockerDashboardResponseSchema>

export const EdgeDeployerOptionsPayloadSchema = z.object({
  ForceRecreate: z
    .boolean()
    .meta({
      description:
        'ForceRecreate is a flag indicating if the agent must force the redeployment of the stack.\nThis field is only used when the Force Redeployment is triggered.\nOnce the stack is redeployed, this field will be reset to false.\nFor standard edge agent, this field is used in agent side\nFor async edge agent, this field is used in both agent side and server side.\nThis flag drives `docker compose up --force-recreate` option',
    })
    .exactOptional(),
  Prune: z
    .boolean()
    .meta({
      description:
        'Prune is a flag indicating if the agent must prune the containers or not when creating/updating an edge stack\nThis flag drives `docker compose up --remove-orphans` and `docker stack up --prune` options\nUsed only for EE',
    })
    .exactOptional(),
  RemoveVolumes: z
    .boolean()
    .meta({
      description:
        'RemoveVolumes is a flag indicating if the agent must remove the named volumes declared\nin the compose file and anonymouse volumes attached to containers\nThis flag drives `docker compose down --volumes` option\nUsed only for EE',
    })
    .exactOptional(),
})

export type EdgeDeployerOptionsPayload = z.infer<typeof EdgeDeployerOptionsPayloadSchema>

export const EdgeRegistryCredentialsSchema = z.object({
  Secret: z.string().exactOptional(),
  ServerURL: z.string().exactOptional(),
  Username: z.string().exactOptional(),
})

export type EdgeRegistryCredentials = z.infer<typeof EdgeRegistryCredentialsSchema>

export const FilesystemDirEntrySchema = z.object({
  Content: z.string().exactOptional(),
  IsFile: z.boolean().exactOptional(),
  Name: z.string().exactOptional(),
  Permissions: z.int().exactOptional(),
})

export type FilesystemDirEntry = z.infer<typeof FilesystemDirEntrySchema>

export const PortainerPairSchema = z.object({
  name: z.string().meta({ examples: ['name'] }),
  value: z.string().meta({ examples: ['value'] }),
})

export type PortainerPair = z.infer<typeof PortainerPairSchema>

export const PortainerHelmConfigSchema = z.object({
  Atomic: z
    .boolean()
    .meta({
      description:
        'Atomic enables automatic rollback on deployment failure (equivalent to helm --atomic).\nUsed by both git repo and Helm repository deployments.',
      examples: [true],
    })
    .exactOptional(),
  ChartName: z
    .string()
    .meta({
      description:
        'ChartName is the name of the Helm chart within the repository.\nRequired for Helm repository deployments.',
      examples: ['nginx'],
    })
    .exactOptional(),
  ChartPath: z
    .string()
    .meta({
      description:
        'ChartPath is the path to a Helm chart folder within the cloned git repository.\nUsed exclusively for git repo helm deployments. Mutually exclusive with ChartURL.',
      examples: ['charts/my-app'],
    })
    .exactOptional(),
  ChartURL: z
    .string()
    .meta({
      description:
        'ChartURL is the URL of a Helm chart repository.\nUsed exclusively for Helm repository deployments. Mutually exclusive with ChartPath.',
      examples: ['https://charts.bitnami.com/bitnami'],
    })
    .exactOptional(),
  ChartVersion: z
    .string()
    .meta({
      description:
        'ChartVersion is the version of the Helm chart to deploy. Empty means latest.\nUsed exclusively for Helm repository deployments.',
      examples: ['15.0.0'],
    })
    .exactOptional(),
  Namespace: z
    .string()
    .meta({
      description:
        'Namespace is the Kubernetes namespace to deploy the Helm chart into.\nUsed by both git repo and Helm repository deployments.',
      examples: ['default'],
    })
    .exactOptional(),
  Timeout: z
    .string()
    .meta({
      description:
        'Timeout sets the deadline for Helm operations (equivalent to helm --timeout, e.g. "5m0s").\nUsed by both git repo and Helm repository deployments.',
      examples: ['5m0s'],
    })
    .exactOptional(),
  ValuesFiles: z
    .array(z.string())
    .meta({
      description:
        'ValuesFiles is a list of relative paths to Helm values YAML files within the cloned git repository.\nUsed exclusively for git repo helm deployments.',
      examples: [["['values/prod.yaml'", " 'values/secrets.yaml']"]],
    })
    .exactOptional(),
  ValuesInline: z
    .string()
    .meta({
      description:
        'ValuesInline is the inline YAML string of Helm values.\nUsed exclusively for Helm repository deployments.',
      examples: ['replicaCount: 2'],
    })
    .exactOptional(),
})

export type PortainerHelmConfig = z.infer<typeof PortainerHelmConfigSchema>

export const EdgeStackPayloadSchema = z.object({
  AlwaysCloneGitRepoForRelativePath: z
    .boolean()
    .meta({
      description:
        'AlwaysCloneGitRepoForRelativePath is a flag indicating if the agent must always clone the git repository for relative path.\nThis field is only valid when SupportRelativePath is true.\nUsed only for EE',
    })
    .exactOptional(),
  CreatedBy: z
    .string()
    .meta({
      description:
        'CreatedBy is the username that created this stack\nUsed for adding labels to Kubernetes manifests',
    })
    .exactOptional(),
  CreatedByUserId: z
    .string()
    .meta({
      description:
        'CreatedByUserId is the user ID that created this stack\nUsed for adding labels to Kubernetes manifests',
    })
    .exactOptional(),
  DeployerOptionsPayload: EdgeDeployerOptionsPayloadSchema.exactOptional(),
  DirEntries: z
    .array(FilesystemDirEntrySchema)
    .meta({ description: 'Content of stack folder' })
    .exactOptional(),
  EdgeUpdateID: z
    .int()
    .meta({
      description:
        'EdgeUpdateID is the ID of the edge update related to this stack.\nUsed only for EE',
    })
    .exactOptional(),
  EntryFileName: z.string().meta({ description: 'Name of the stack entry file' }).exactOptional(),
  EnvVars: z
    .array(PortainerPairSchema)
    .meta({
      description:
        'Used only for EE\nEnvVars is a list of environment variables to inject into the stack',
    })
    .exactOptional(),
  FilesystemPath: z.string().meta({ description: 'Mount point for relative path' }).exactOptional(),
  ForceUpdate: z
    .boolean()
    .meta({
      description:
        'ForceUpdate is a flag indicating if the agent must force the update of the stack.\nUsed only for EE',
    })
    .exactOptional(),
  HelmConfig: PortainerHelmConfigSchema.meta({
    description: 'HelmConfig represents the Helm configuration for an edge stack',
  }).exactOptional(),
  ID: z.int().meta({ description: 'ID of the stack' }).exactOptional(),
  Name: z.string().meta({ description: 'Name of the stack' }).exactOptional(),
  Namespace: z
    .string()
    .meta({
      description:
        'Namespace to use for kubernetes stack. Keep empty to use the manifest namespace.',
    })
    .exactOptional(),
  PrePullImage: z
    .boolean()
    .meta({
      description:
        'PrePullImage is a flag indicating if the agent must pull the image before deploying the stack.\nUsed only for EE',
    })
    .exactOptional(),
  RePullImage: z
    .boolean()
    .meta({
      description:
        'RePullImage is a flag indicating if the agent must pull the image if it is already present on the node.\nUsed only for EE',
    })
    .exactOptional(),
  ReadyRePullImage: z
    .boolean()
    .meta({
      description:
        'Used only for EE async edge agent\nReadyRePullImage is a flag to indicate whether the auto update is trigger to re-pull image\nDeprecated(2.36): use DeployerOptionsPayload.ForceRecreate instead',
    })
    .exactOptional(),
  RegistryCredentials: z
    .array(EdgeRegistryCredentialsSchema)
    .meta({
      description:
        'RegistryCredentials holds the credentials for a Docker registry.\nUsed only for EE',
    })
    .exactOptional(),
  RetryDeploy: z
    .boolean()
    .meta({
      description:
        'RetryDeploy is a flag indicating if the agent must retry to deploy the stack if it fails.\nUsed only for EE',
    })
    .exactOptional(),
  RetryPeriod: z
    .int()
    .meta({
      description:
        'RetryPeriod specifies the duration, in seconds, for which the agent should continue attempting to deploy the stack after a failure\nUsed only for EE',
    })
    .exactOptional(),
  RollbackTo: z
    .int()
    .meta({
      description:
        'RollbackTo specifies the stack file version to rollback to (only support to rollback to the last version currently)',
    })
    .exactOptional(),
  StackFileContent: z
    .string()
    .meta({
      description:
        'Content of the stack file (for compatibility to agent version less than 2.19.0)',
    })
    .exactOptional(),
  SupportPerDeviceConfigs: z
    .boolean()
    .meta({ description: 'Whether the edge stack supports per device configs' })
    .exactOptional(),
  SupportRelativePath: z
    .boolean()
    .meta({ description: 'Is relative path supported' })
    .exactOptional(),
  Version: z.int().meta({ description: 'Version of the stack file' }).exactOptional(),
})

export type EdgeStackPayload = z.infer<typeof EdgeStackPayloadSchema>

export const PortainerEndpointTypeSchema = z.union([
  z.literal(0),
  z.literal(1),
  z.literal(2),
  z.literal(3),
  z.literal(4),
  z.literal(5),
  z.literal(6),
  z.literal(7),
])

export type PortainerEndpointType = z.infer<typeof PortainerEndpointTypeSchema>

export const EdgegroupsDecoratedEdgeGroupSchema = z.object({
  Dynamic: z.boolean().exactOptional(),
  EndpointIds: z.int().meta({ description: 'Shadow to avoid exposing in the API' }).exactOptional(),
  EndpointTypes: z.array(PortainerEndpointTypeSchema).exactOptional(),
  Endpoints: z
    .array(z.int())
    .meta({ description: 'Deprecated: only used for API responses' })
    .exactOptional(),
  HasEdgeJob: z.boolean().exactOptional(),
  HasEdgeStack: z.boolean().exactOptional(),
  Id: z
    .int()
    .meta({ description: 'EdgeGroup Identifier', examples: [1] })
    .exactOptional(),
  Name: z.string().exactOptional(),
  PartialMatch: z.boolean().exactOptional(),
  TagIds: z.array(z.int()).exactOptional(),
  TrustedEndpoints: z.array(z.int()).exactOptional(),
})

export type EdgegroupsDecoratedEdgeGroup = z.infer<typeof EdgegroupsDecoratedEdgeGroupSchema>

export const EdgegroupsEdgeGroupCreatePayloadSchema = z.object({
  Dynamic: z.boolean().exactOptional(),
  Endpoints: z.array(z.int()).exactOptional(),
  Name: z.string().exactOptional(),
  PartialMatch: z.boolean().exactOptional(),
  TagIDs: z.array(z.int()).exactOptional(),
})

export type EdgegroupsEdgeGroupCreatePayload = z.infer<
  typeof EdgegroupsEdgeGroupCreatePayloadSchema
>

export const EdgegroupsEdgeGroupUpdatePayloadSchema = z.object({
  Dynamic: z.boolean().exactOptional(),
  Endpoints: z.array(z.int()).exactOptional(),
  Name: z.string().exactOptional(),
  PartialMatch: z.boolean().exactOptional(),
  TagIDs: z.array(z.int()).exactOptional(),
})

export type EdgegroupsEdgeGroupUpdatePayload = z.infer<
  typeof EdgegroupsEdgeGroupUpdatePayloadSchema
>

export const EdgejobsEdgeJobCreateFromFileContentPayloadSchema = z.object({
  CronExpression: z.string().exactOptional(),
  EdgeGroups: z.array(z.int()).exactOptional(),
  Endpoints: z.array(z.int()).exactOptional(),
  FileContent: z.string().exactOptional(),
  Name: z.string().exactOptional(),
  Recurring: z.boolean().exactOptional(),
})

export type EdgejobsEdgeJobCreateFromFileContentPayload = z.infer<
  typeof EdgejobsEdgeJobCreateFromFileContentPayloadSchema
>

export const EdgejobsEdgeJobFileResponseSchema = z.object({
  FileContent: z.string().exactOptional(),
})

export type EdgejobsEdgeJobFileResponse = z.infer<typeof EdgejobsEdgeJobFileResponseSchema>

export const EdgejobsEdgeJobUpdatePayloadSchema = z.object({
  CronExpression: z.string().exactOptional(),
  EdgeGroups: z.array(z.int()).exactOptional(),
  Endpoints: z.array(z.int()).exactOptional(),
  FileContent: z.string().exactOptional(),
  Name: z.string().exactOptional(),
  Recurring: z.boolean().exactOptional(),
})

export type EdgejobsEdgeJobUpdatePayload = z.infer<typeof EdgejobsEdgeJobUpdatePayloadSchema>

export const EdgejobsFileResponseSchema = z.object({ FileContent: z.string().exactOptional() })

export type EdgejobsFileResponse = z.infer<typeof EdgejobsFileResponseSchema>

export const PortainerEdgeJobLogsStatusSchema = z.union([
  z.literal(0),
  z.literal(1),
  z.literal(2),
  z.literal(3),
])

export type PortainerEdgeJobLogsStatus = z.infer<typeof PortainerEdgeJobLogsStatusSchema>

export const EdgejobsTaskContainerSchema = z.object({
  EndpointId: z.int().exactOptional(),
  EndpointName: z.string().exactOptional(),
  Id: z.string().exactOptional(),
  LogsStatus: PortainerEdgeJobLogsStatusSchema.exactOptional(),
})

export type EdgejobsTaskContainer = z.infer<typeof EdgejobsTaskContainerSchema>

export const PortainerEdgeStackDeploymentTypeSchema = z.union([z.literal(0), z.literal(1)])

export type PortainerEdgeStackDeploymentType = z.infer<
  typeof PortainerEdgeStackDeploymentTypeSchema
>

export const EdgestacksEdgeStackFromGitRepositoryPayloadSchema = z.object({
  DeploymentType: PortainerEdgeStackDeploymentTypeSchema.meta({
    description:
      "Deployment type to deploy this stack\nValid values are: 0 - 'compose', 1 - 'kubernetes'\ncompose is enabled only for docker environments\nkubernetes is enabled only for kubernetes environments",
    examples: [0],
  }).exactOptional(),
  EdgeGroups: z
    .array(z.int())
    .meta({ description: 'List of identifiers of EdgeGroups', examples: [[1]] }),
  FilePathInRepository: z
    .string()
    .default('docker-compose.yml')
    .meta({
      description: 'Path to the Stack file inside the Git repository',
      examples: ['docker-compose.yml'],
    })
    .exactOptional(),
  Name: z
    .string()
    .meta({
      description:
        'Name of the stack\nMax length: 255\nName must only contains lowercase characters, numbers, hyphens, or underscores\nName must start with a lowercase character or number\nExample: stack-name or stack_123 or stackName',
      examples: ['stack-name'],
    }),
  Registries: z
    .array(z.int())
    .meta({ description: 'List of Registries to use for this stack' })
    .exactOptional(),
  RepositoryAuthentication: z
    .boolean()
    .meta({
      description:
        'Deprecated: Use SourceID instead. Use basic authentication to clone the Git repository.',
      examples: [true],
    })
    .exactOptional(),
  RepositoryPassword: z
    .string()
    .meta({
      description: 'Deprecated: Use SourceID instead. Password used in basic authentication.',
      examples: ['myGitPassword'],
    })
    .exactOptional(),
  RepositoryReferenceName: z
    .string()
    .meta({
      description: 'Reference name of a Git repository hosting the Stack file',
      examples: ['refs/heads/master'],
    })
    .exactOptional(),
  RepositoryURL: z
    .string()
    .meta({
      description:
        'Deprecated: Use SourceID instead. URL of a Git repository hosting the Stack file.',
      examples: ['https://github.com/openfaas/faas'],
    })
    .exactOptional(),
  RepositoryUsername: z
    .string()
    .meta({
      description: 'Deprecated: Use SourceID instead. Username used in basic authentication.',
      examples: ['myGitUsername'],
    })
    .exactOptional(),
  SourceID: z
    .int()
    .meta({
      description:
        'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
      examples: [1],
    })
    .exactOptional(),
  TLSSkipVerify: z
    .boolean()
    .meta({
      description:
        'Deprecated: Use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
      examples: [false],
    })
    .exactOptional(),
  UseManifestNamespaces: z
    .boolean()
    .meta({ description: "Uses the manifest's namespaces instead of the default one" })
    .exactOptional(),
})

export type EdgestacksEdgeStackFromGitRepositoryPayload = z.infer<
  typeof EdgestacksEdgeStackFromGitRepositoryPayloadSchema
>

export const EdgestacksEdgeStackFromStringPayloadSchema = z.object({
  DeploymentType: PortainerEdgeStackDeploymentTypeSchema.meta({
    description:
      "Deployment type to deploy this stack\nValid values are: 0 - 'compose', 1 - 'kubernetes'\ncompose is enabled only for docker environments\nkubernetes is enabled only for kubernetes environments",
    examples: [0],
  }).exactOptional(),
  EdgeGroups: z
    .array(z.int())
    .meta({ description: 'List of identifiers of EdgeGroups', examples: [[1]] })
    .exactOptional(),
  Name: z
    .string()
    .meta({
      description:
        'Name of the stack\nMax length: 255\nName must only contains lowercase characters, numbers, hyphens, or underscores\nName must start with a lowercase character or number\nExample: stack-name or stack_123 or stackName',
      examples: ['stack-name'],
    }),
  Registries: z
    .array(z.int())
    .meta({ description: 'List of Registries to use for this stack' })
    .exactOptional(),
  StackFileContent: z
    .string()
    .meta({
      description: 'Content of the Stack file',
      examples: ['version: 3\n services:\n web:\n image:nginx'],
    }),
  UseManifestNamespaces: z
    .boolean()
    .meta({ description: "Uses the manifest's namespaces instead of the default one" })
    .exactOptional(),
})

export type EdgestacksEdgeStackFromStringPayload = z.infer<
  typeof EdgestacksEdgeStackFromStringPayloadSchema
>

export const EdgestacksStackFileResponseSchema = z.object({
  StackFileContent: z.string().exactOptional(),
})

export type EdgestacksStackFileResponse = z.infer<typeof EdgestacksStackFileResponseSchema>

export const EdgestacksUpdateEdgeStackPayloadSchema = z.object({
  DeploymentType: PortainerEdgeStackDeploymentTypeSchema.exactOptional(),
  EdgeGroups: z.array(z.int()).exactOptional(),
  StackFileContent: z.string().exactOptional(),
  UpdateVersion: z.boolean().exactOptional(),
  UseManifestNamespaces: z
    .boolean()
    .meta({ description: "Uses the manifest's namespaces instead of the default one" })
    .exactOptional(),
})

export type EdgestacksUpdateEdgeStackPayload = z.infer<
  typeof EdgestacksUpdateEdgeStackPayloadSchema
>

export const PortainerEdgeStackStatusTypeSchema = z.union([
  z.literal(0),
  z.literal(1),
  z.literal(2),
  z.literal(3),
  z.literal(4),
  z.literal(5),
  z.literal(6),
  z.literal(7),
  z.literal(8),
  z.literal(9),
  z.literal(10),
  z.literal(11),
  z.literal(12),
  z.literal(13),
])

export type PortainerEdgeStackStatusType = z.infer<typeof PortainerEdgeStackStatusTypeSchema>

export const EdgestacksUpdateStatusPayloadSchema = z.object({
  EndpointID: z.int().exactOptional(),
  Error: z.string().exactOptional(),
  Status: PortainerEdgeStackStatusTypeSchema.exactOptional(),
  Time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Version: z.int().exactOptional(),
})

export type EdgestacksUpdateStatusPayload = z.infer<typeof EdgestacksUpdateStatusPayloadSchema>

export const EndpointedgeEdgeJobResponseSchema = z.object({
  CollectLogs: z
    .boolean()
    .meta({ description: 'Whether to collect logs', examples: [true] })
    .exactOptional(),
  CronExpression: z
    .string()
    .meta({ description: 'A cron expression to schedule this job', examples: ['* * * * *'] })
    .exactOptional(),
  Id: z
    .int()
    .meta({ description: 'EdgeJob Identifier', examples: [2] })
    .exactOptional(),
  Script: z
    .string()
    .meta({ description: 'Script to run', examples: ['echo hello'] })
    .exactOptional(),
  Version: z
    .int()
    .meta({ description: 'Version of this EdgeJob', examples: [2] })
    .exactOptional(),
})

export type EndpointedgeEdgeJobResponse = z.infer<typeof EndpointedgeEdgeJobResponseSchema>

export const EndpointedgeStackStatusResponseSchema = z.object({
  ID: z
    .int()
    .meta({ description: 'EdgeStack Identifier', examples: [1] })
    .exactOptional(),
  Version: z
    .int()
    .meta({ description: 'Version of this stack', examples: [3] })
    .exactOptional(),
})

export type EndpointedgeStackStatusResponse = z.infer<typeof EndpointedgeStackStatusResponseSchema>

export const EndpointedgeEndpointEdgeStatusInspectResponseSchema = z.object({
  checkin: z
    .int()
    .meta({ description: 'The current value of CheckinInterval', examples: [5] })
    .exactOptional(),
  credentials: z.string().exactOptional(),
  port: z
    .int()
    .meta({ description: 'The tunnel port', examples: [8732] })
    .exactOptional(),
  schedules: z
    .array(EndpointedgeEdgeJobResponseSchema)
    .meta({ description: 'List of requests for jobs to run on the environment(endpoint)' })
    .exactOptional(),
  stacks: z
    .array(EndpointedgeStackStatusResponseSchema)
    .meta({ description: 'List of stacks to be deployed on the environments(endpoints)' })
    .exactOptional(),
  status: z
    .string()
    .meta({
      description: 'Status represents the environment(endpoint) status',
      examples: ['REQUIRED'],
    })
    .exactOptional(),
})

export type EndpointedgeEndpointEdgeStatusInspectResponse = z.infer<
  typeof EndpointedgeEndpointEdgeStatusInspectResponseSchema
>

export const PortainerAccessPolicySchema = z.object({
  Namespaces: z
    .array(z.string())
    .meta({
      description:
        'Namespaces is a list of namespaces that this access policy applies to. Only used for namespaced level roles',
    })
    .exactOptional(),
  RoleId: z
    .int()
    .meta({
      description:
        'Role identifier. Reference the role that will be associated to this access policy',
      examples: [1],
    }),
})

export type PortainerAccessPolicy = z.infer<typeof PortainerAccessPolicySchema>

export const PortainerTeamAccessPoliciesSchema = z.record(z.string(), PortainerAccessPolicySchema)

export type PortainerTeamAccessPolicies = z.infer<typeof PortainerTeamAccessPoliciesSchema>

export const EndpointgroupsEndpointGroupTypeInfoSchema = z.object({
  Docker: z.int(),
  Kubernetes: z.int(),
  Mixed: z.boolean(),
  Podman: z.int(),
})

export type EndpointgroupsEndpointGroupTypeInfo = z.infer<
  typeof EndpointgroupsEndpointGroupTypeInfoSchema
>

export const PortainerUserAccessPoliciesSchema = z.record(z.string(), PortainerAccessPolicySchema)

export type PortainerUserAccessPolicies = z.infer<typeof PortainerUserAccessPoliciesSchema>

export const EndpointgroupsEndpointGroupResponseSchema = z.object({
  Description: z
    .string()
    .meta({
      description: 'Description associated to the environment(endpoint) group',
      examples: ['Environment(Endpoint) group description'],
    }),
  Id: z.int().meta({ description: 'Environment(Endpoint) group Identifier', examples: [1] }),
  Name: z
    .string()
    .meta({ description: 'Environment(Endpoint) group name', examples: ['my-environment-group'] }),
  TagIds: z
    .array(z.int())
    .meta({ description: 'List of tags associated to this environment(endpoint) group' })
    .exactOptional(),
  TeamAccessPolicies: PortainerTeamAccessPoliciesSchema.exactOptional(),
  Total: z.int().exactOptional(),
  TypeInfo: EndpointgroupsEndpointGroupTypeInfoSchema.exactOptional(),
  UserAccessPolicies: PortainerUserAccessPoliciesSchema.exactOptional(),
})

export type EndpointgroupsEndpointGroupResponse = z.infer<
  typeof EndpointgroupsEndpointGroupResponseSchema
>

export const EndpointgroupsEndpointGroupCreatePayloadSchema = z.object({
  AssociatedEndpoints: z
    .array(z.int())
    .meta({
      description: 'List of environment(endpoint) identifiers that will be part of this group',
      examples: [[1, 3]],
    })
    .exactOptional(),
  Description: z
    .string()
    .meta({ description: 'Environment(Endpoint) group description', examples: ['description'] })
    .exactOptional(),
  Name: z
    .string()
    .meta({ description: 'Environment(Endpoint) group name', examples: ['my-environment-group'] }),
  TagIDs: z
    .array(z.int())
    .meta({
      description:
        'List of tag identifiers to which this environment(endpoint) group is associated',
      examples: [[1, 2]],
    })
    .exactOptional(),
})

export type EndpointgroupsEndpointGroupCreatePayload = z.infer<
  typeof EndpointgroupsEndpointGroupCreatePayloadSchema
>

export const EndpointgroupsEndpointGroupUpdatePayloadSchema = z.object({
  AssociatedEndpoints: z
    .array(z.int())
    .meta({
      description: 'List of environment(endpoint) identifiers that will be part of this group',
      examples: [[1, 3]],
    })
    .exactOptional(),
  Description: z
    .string()
    .meta({ description: 'Environment(Endpoint) group description', examples: ['description'] })
    .exactOptional(),
  Name: z
    .string()
    .meta({ description: 'Environment(Endpoint) group name', examples: ['my-environment-group'] })
    .exactOptional(),
  TagIDs: z
    .array(z.int())
    .meta({
      description: 'List of tag identifiers associated to the environment(endpoint) group',
      examples: [[3, 4]],
    })
    .exactOptional(),
  TeamAccessPolicies: PortainerTeamAccessPoliciesSchema.exactOptional(),
  UserAccessPolicies: PortainerUserAccessPoliciesSchema.exactOptional(),
})

export type EndpointgroupsEndpointGroupUpdatePayload = z.infer<
  typeof EndpointgroupsEndpointGroupUpdatePayloadSchema
>

export const EndpointsGroupCountSchema = z.object({
  count: z.int().exactOptional(),
  groupID: z.int().exactOptional(),
  groupName: z.string().exactOptional(),
})

export type EndpointsGroupCount = z.infer<typeof EndpointsGroupCountSchema>

export const EndpointsHealthCountsSchema = z.object({
  down: z.int().exactOptional(),
  heartbeat: z.int().exactOptional(),
  outdated: z.int().exactOptional(),
  up: z.int().exactOptional(),
})

export type EndpointsHealthCounts = z.infer<typeof EndpointsHealthCountsSchema>

export const EndpointsPlatformCountsSchema = z.object({
  azure: z.int().exactOptional(),
  docker: z.int().exactOptional(),
  kubernetes: z.int().exactOptional(),
  podman: z.int().exactOptional(),
})

export type EndpointsPlatformCounts = z.infer<typeof EndpointsPlatformCountsSchema>

export const EndpointsEnvironmentSummaryCountsResponseSchema = z.object({
  byGroup: z.array(EndpointsGroupCountSchema).exactOptional(),
  byHealth: EndpointsHealthCountsSchema.exactOptional(),
  byPlatformType: EndpointsPlatformCountsSchema.exactOptional(),
  down: z.int().exactOptional(),
  outdated: z.int().exactOptional(),
  total: z.int().exactOptional(),
  unassigned: z.int().exactOptional(),
  up: z.int().exactOptional(),
})

export type EndpointsEnvironmentSummaryCountsResponse = z.infer<
  typeof EndpointsEnvironmentSummaryCountsResponseSchema
>

export const EndpointsDockerhubStatusResponseSchema = z.object({
  limit: z.int().meta({ description: 'Daily limit' }).exactOptional(),
  remaining: z.int().meta({ description: 'Remaiming images to pull' }).exactOptional(),
})

export type EndpointsDockerhubStatusResponse = z.infer<
  typeof EndpointsDockerhubStatusResponseSchema
>

export const EndpointsEndpointCreateGlobalKeyResponseSchema = z.object({
  endpointID: z.int().exactOptional(),
})

export type EndpointsEndpointCreateGlobalKeyResponse = z.infer<
  typeof EndpointsEndpointCreateGlobalKeyResponseSchema
>

export const EndpointsEndpointDeleteBatchPartialResponseSchema = z.object({
  deleted: z.array(z.int()).exactOptional(),
  errors: z.array(z.int()).exactOptional(),
})

export type EndpointsEndpointDeleteBatchPartialResponse = z.infer<
  typeof EndpointsEndpointDeleteBatchPartialResponseSchema
>

export const EndpointsEndpointDeleteRequestSchema = z.object({
  deleteCluster: z.boolean().exactOptional(),
  id: z.int().exactOptional(),
})

export type EndpointsEndpointDeleteRequest = z.infer<typeof EndpointsEndpointDeleteRequestSchema>

export const EndpointsEndpointDeleteBatchPayloadSchema = z.object({
  endpoints: z.array(EndpointsEndpointDeleteRequestSchema).exactOptional(),
})

export type EndpointsEndpointDeleteBatchPayload = z.infer<
  typeof EndpointsEndpointDeleteBatchPayloadSchema
>

export const EndpointsEndpointSettingsUpdatePayloadSchema = z.object({
  allowBindMountsForRegularUsers: z
    .boolean()
    .meta({
      description:
        'Whether non-administrator should be able to use bind mounts when creating containers',
      examples: [false],
    })
    .exactOptional(),
  allowContainerCapabilitiesForRegularUsers: z
    .boolean()
    .meta({
      description: 'Whether non-administrator should be able to use container capabilities',
      examples: [true],
    })
    .exactOptional(),
  allowDeviceMappingForRegularUsers: z
    .boolean()
    .meta({
      description: 'Whether non-administrator should be able to use device mapping',
      examples: [true],
    })
    .exactOptional(),
  allowHostNamespaceForRegularUsers: z
    .boolean()
    .meta({
      description: 'Whether non-administrator should be able to use the host pid',
      examples: [true],
    })
    .exactOptional(),
  allowPrivilegedModeForRegularUsers: z
    .boolean()
    .meta({
      description:
        'Whether non-administrator should be able to use privileged mode when creating containers',
      examples: [false],
    })
    .exactOptional(),
  allowSecurityOptForRegularUsers: z
    .boolean()
    .meta({
      description: 'Whether non-administrator should be able to use security-opt settings',
      examples: [true],
    })
    .exactOptional(),
  allowStackManagementForRegularUsers: z
    .boolean()
    .meta({
      description: 'Whether non-administrator should be able to manage stacks',
      examples: [true],
    })
    .exactOptional(),
  allowSysctlSettingForRegularUsers: z
    .boolean()
    .meta({
      description: 'Whether non-administrator should be able to use sysctl settings',
      examples: [true],
    })
    .exactOptional(),
  allowVolumeBrowserForRegularUsers: z
    .boolean()
    .meta({
      description: 'Whether non-administrator should be able to browse volumes',
      examples: [true],
    })
    .exactOptional(),
  enableGPUManagement: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  enableHostManagementFeatures: z
    .boolean()
    .meta({ description: 'Whether host management features are enabled', examples: [true] })
    .exactOptional(),
  gpus: z.array(PortainerPairSchema).exactOptional(),
})

export type EndpointsEndpointSettingsUpdatePayload = z.infer<
  typeof EndpointsEndpointSettingsUpdatePayloadSchema
>

export const PortainerKubernetesIngressClassConfigSchema = z.object({
  Blocked: z.boolean().exactOptional(),
  BlockedNamespaces: z.array(z.string()).exactOptional(),
  Name: z.string(),
  Type: z.string(),
})

export type PortainerKubernetesIngressClassConfig = z.infer<
  typeof PortainerKubernetesIngressClassConfigSchema
>

export const PortainerKubernetesStorageClassConfigSchema = z.object({
  AccessModes: z.array(z.string()).exactOptional(),
  AllowVolumeExpansion: z.boolean(),
  Name: z.string(),
  Provisioner: z.string(),
})

export type PortainerKubernetesStorageClassConfig = z.infer<
  typeof PortainerKubernetesStorageClassConfigSchema
>

export const PortainerKubernetesConfigurationSchema = z.object({
  AllowNoneIngressClass: z.boolean(),
  EnableResourceOverCommit: z.boolean().exactOptional(),
  IngressAvailabilityPerNamespace: z.boolean(),
  IngressClasses: z.array(PortainerKubernetesIngressClassConfigSchema).exactOptional(),
  ResourceOverCommitPercentage: z.int().exactOptional(),
  RestrictDefaultNamespace: z.boolean().exactOptional(),
  StorageClasses: z.array(PortainerKubernetesStorageClassConfigSchema).exactOptional(),
  UseLoadBalancer: z.boolean().exactOptional(),
  UseServerMetrics: z.boolean().exactOptional(),
})

export type PortainerKubernetesConfiguration = z.infer<
  typeof PortainerKubernetesConfigurationSchema
>

export const PortainerKubernetesFlagsSchema = z.object({
  GPUOperator: z.boolean().exactOptional(),
  IsServerIngressClassDetected: z.boolean(),
  IsServerMetricsDetected: z.boolean(),
  IsServerStorageDetected: z.boolean(),
})

export type PortainerKubernetesFlags = z.infer<typeof PortainerKubernetesFlagsSchema>

export const PortainerDiagnosticsDataSchema = z.object({
  DNS: z.record(z.string(), z.string()).exactOptional(),
  Log: z.string().exactOptional(),
  Proxy: z.record(z.string(), z.string()).exactOptional(),
  Telnet: z.record(z.string(), z.string()).exactOptional(),
})

export type PortainerDiagnosticsData = z.infer<typeof PortainerDiagnosticsDataSchema>

export const PortainerPerformanceMetricsSchema = z.object({
  CPUUsage: z.number().exactOptional(),
  DiskUsage: z.number().exactOptional(),
  MemoryUsage: z.number().exactOptional(),
  NetworkUsage: z.number().exactOptional(),
})

export type PortainerPerformanceMetrics = z.infer<typeof PortainerPerformanceMetricsSchema>

export const PortainerKubernetesSnapshotSchema = z.object({
  ClusterType: z.string().exactOptional(),
  DiagnosticsData: PortainerDiagnosticsDataSchema.exactOptional(),
  GPUNodeCount: z.int().exactOptional(),
  KubernetesVersion: z.string(),
  NodeCount: z.int(),
  PerformanceMetrics: PortainerPerformanceMetricsSchema.exactOptional(),
  Time: z.int(),
  TotalCPU: z.int(),
  TotalGPU: z
    .record(
      z.string(),
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
  TotalMemory: z.int(),
})

export type PortainerKubernetesSnapshot = z.infer<typeof PortainerKubernetesSnapshotSchema>

export const PortainerKubernetesDataSchema = z.object({
  Configuration: PortainerKubernetesConfigurationSchema,
  Flags: PortainerKubernetesFlagsSchema,
  Snapshots: z.array(PortainerKubernetesSnapshotSchema).exactOptional(),
})

export type PortainerKubernetesData = z.infer<typeof PortainerKubernetesDataSchema>

export const EndpointsEndpointUpdatePayloadSchema = z.object({
  AzureApplicationID: z
    .string()
    .meta({
      description: 'Azure application ID',
      examples: ['eag7cdo9-o09l-9i83-9dO9-f0b23oe78db4'],
    })
    .exactOptional(),
  AzureAuthenticationKey: z
    .string()
    .meta({
      description: 'Azure authentication key',
      examples: ['cOrXoK/1D35w8YQ8nH1/8ZGwzz45JIYD5jxHKXEQknk='],
    })
    .exactOptional(),
  AzureTenantID: z
    .string()
    .meta({ description: 'Azure tenant ID', examples: ['34ddc78d-4fel-2358-8cc1-df84c8o839f5'] })
    .exactOptional(),
  EdgeCheckinInterval: z
    .int()
    .meta({ description: 'The check in interval for edge agent (in seconds)', examples: [5] })
    .exactOptional(),
  Gpus: z.array(PortainerPairSchema).meta({ description: 'GPUs information' }).exactOptional(),
  GroupID: z
    .int()
    .meta({ description: 'Group identifier', examples: [1] })
    .exactOptional(),
  Kubernetes: PortainerKubernetesDataSchema.meta({
    description: 'Associated Kubernetes data',
  }).exactOptional(),
  Name: z
    .string()
    .meta({
      description: 'Name that will be used to identify this environment(endpoint)',
      examples: ['my-environment'],
    })
    .exactOptional(),
  PublicURL: z
    .string()
    .meta({
      description:
        'URL or IP address where exposed containers will be reachable.\\\nDefaults to URL if not specified',
      examples: ['docker.mydomain.tld:2375'],
    })
    .exactOptional(),
  Status: z
    .int()
    .meta({
      description: 'The status of the environment(endpoint) (1 - up, 2 - down)',
      examples: [1],
    })
    .exactOptional(),
  TLS: z
    .boolean()
    .meta({
      description: 'Require TLS to connect against this environment(endpoint)',
      examples: [true],
    })
    .exactOptional(),
  TLSSkipClientVerify: z
    .boolean()
    .meta({ description: 'Skip client verification when using TLS', examples: [false] })
    .exactOptional(),
  TLSSkipVerify: z
    .boolean()
    .meta({ description: 'Skip server verification when using TLS', examples: [false] })
    .exactOptional(),
  TagIDs: z
    .array(z.int())
    .meta({
      description: 'List of tag identifiers to which this environment(endpoint) is associated',
      examples: [[1, 2]],
    })
    .exactOptional(),
  TeamAccessPolicies: PortainerTeamAccessPoliciesSchema.exactOptional(),
  URL: z
    .string()
    .meta({
      description: 'URL or IP address of a Docker host',
      examples: ['docker.mydomain.tld:2375'],
    })
    .exactOptional(),
  UserAccessPolicies: PortainerUserAccessPoliciesSchema.exactOptional(),
})

export type EndpointsEndpointUpdatePayload = z.infer<typeof EndpointsEndpointUpdatePayloadSchema>

export const EndpointsEndpointUpdateRelationsPayloadSchema = z.object({
  Relations: z
    .record(
      z.string(),
      z.object({
        EdgeGroups: z.array(z.int()).exactOptional(),
        Group: z.int().exactOptional(),
        Tags: z.array(z.int()).exactOptional(),
      }),
    )
    .exactOptional(),
})

export type EndpointsEndpointUpdateRelationsPayload = z.infer<
  typeof EndpointsEndpointUpdateRelationsPayloadSchema
>

export const EndpointsForceUpdateServicePayloadSchema = z.object({
  PullImage: z
    .boolean()
    .meta({ description: 'PullImage if true will pull the image' })
    .exactOptional(),
  ServiceID: z.string().meta({ description: 'ServiceId to update' }).exactOptional(),
})

export type EndpointsForceUpdateServicePayload = z.infer<
  typeof EndpointsForceUpdateServicePayloadSchema
>

export const EndpointsRegistryAccessPayloadSchema = z.object({
  Namespaces: z.array(z.string()).exactOptional(),
  TeamAccessPolicies: PortainerTeamAccessPoliciesSchema.exactOptional(),
  UserAccessPolicies: PortainerUserAccessPoliciesSchema.exactOptional(),
})

export type EndpointsRegistryAccessPayload = z.infer<typeof EndpointsRegistryAccessPayloadSchema>

export const ReleaseHookExecutionSchema = z.object({
  completed_at: z
    .string()
    .meta({ description: 'CompletedAt indicates the date/time this hook was completed.' })
    .exactOptional(),
  phase: z
    .string()
    .meta({ description: 'Phase indicates whether the hook completed successfully' })
    .exactOptional(),
  started_at: z
    .string()
    .meta({ description: 'StartedAt indicates the date/time this hook was started' })
    .exactOptional(),
})

export type ReleaseHookExecution = z.infer<typeof ReleaseHookExecutionSchema>

export const GithubComPortainerPortainerPkgLibhelmReleaseHookSchema = z.object({
  delete_policies: z
    .array(z.string())
    .meta({ description: 'DeletePolicies are the policies that indicate when to delete the hook' })
    .exactOptional(),
  events: z
    .array(z.string())
    .meta({ description: 'Events are the events that this hook fires on.' })
    .exactOptional(),
  kind: z.string().meta({ description: 'Kind is the Kubernetes kind.' }).exactOptional(),
  last_run: ReleaseHookExecutionSchema.meta({
    description: 'LastRun indicates the date/time this was last run.',
  }).exactOptional(),
  manifest: z.string().meta({ description: 'Manifest is the manifest contents.' }).exactOptional(),
  name: z.string().exactOptional(),
  path: z
    .string()
    .meta({ description: 'Path is the chart-relative path to the template.' })
    .exactOptional(),
  weight: z
    .int()
    .meta({ description: 'Weight indicates the sort order for execution among similar Hook type' })
    .exactOptional(),
})

export type GithubComPortainerPortainerPkgLibhelmReleaseHook = z.infer<
  typeof GithubComPortainerPortainerPkgLibhelmReleaseHookSchema
>

export const GitopsFileResponseSchema = z.object({ FileContent: z.string().exactOptional() })

export type GitopsFileResponse = z.infer<typeof GitopsFileResponseSchema>

export const GitopsRepositoryFilePreviewPayloadSchema = z.object({
  password: z
    .string()
    .meta({
      description: 'Password for git authentication.\nDeprecated: use SourceID instead',
      examples: ['myGitPassword'],
    })
    .exactOptional(),
  reference: z
    .string()
    .meta({ examples: ['refs/heads/master'] })
    .exactOptional(),
  repository: z
    .string()
    .meta({
      description: 'URL of a Git repository to preview.\nDeprecated: use SourceID instead',
      examples: ['https://github.com/openfaas/faas'],
    })
    .exactOptional(),
  sourceID: z
    .int()
    .meta({
      description:
        'SourceID resolves URL and auth from the stored Source record.\nWhen set, the inline Repository/Username/Password/TLSSkipVerify fields are ignored.',
      examples: [1],
    })
    .exactOptional(),
  targetFile: z
    .string()
    .meta({
      description: 'Path to file whose content will be read',
      examples: ['docker-compose.yml'],
    })
    .exactOptional(),
  tlsSkipVerify: z
    .boolean()
    .meta({
      description:
        'TLSSkipVerify skips SSL verification when cloning the Git repository.\nDeprecated: use SourceID instead',
      examples: [false],
    })
    .exactOptional(),
  username: z
    .string()
    .meta({
      description: 'Username for git authentication.\nDeprecated: use SourceID instead',
      examples: ['myGitUsername'],
    })
    .exactOptional(),
})

export type GitopsRepositoryFilePreviewPayload = z.infer<
  typeof GitopsRepositoryFilePreviewPayloadSchema
>

export const GittypesGitAuthenticationSchema = z.object({
  AuthorizationType: z.int().exactOptional(),
  GitCredentialID: z
    .int()
    .meta({ examples: [0] })
    .exactOptional(),
  Password: z.string().exactOptional(),
  Provider: z.int().exactOptional(),
  Username: z.string().exactOptional(),
})

export type GittypesGitAuthentication = z.infer<typeof GittypesGitAuthenticationSchema>

export const GittypesGitSourceSchema = z.object({
  Authentication: GittypesGitAuthenticationSchema.exactOptional(),
  TLSSkipVerify: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  URL: z
    .string()
    .meta({ examples: ['https://github.com/portainer/portainer.git'] })
    .exactOptional(),
})

export type GittypesGitSource = z.infer<typeof GittypesGitSourceSchema>

export const GittypesRepoConfigSchema = z.object({
  Authentication: GittypesGitAuthenticationSchema.meta({
    description: 'Git credentials',
  }).exactOptional(),
  ConfigFilePath: z
    .string()
    .meta({
      description:
        'ConfigFilePath is the path to the config file within the repository.\nNOTE: For stacks, this mirrors Stack.EntryPoint and the two are kept in sync by stackUpdateGit.',
      examples: ['docker-compose.yml'],
    })
    .exactOptional(),
  ConfigHash: z
    .string()
    .meta({
      description: 'Repository hash',
      examples: ['bc4c183d756879ea4d173315338110b31004b8e0'],
    })
    .exactOptional(),
  ReferenceName: z
    .string()
    .meta({ description: 'The reference name', examples: ['refs/heads/branch_name'] })
    .exactOptional(),
  TLSSkipVerify: z
    .boolean()
    .meta({
      description: 'TLSSkipVerify skips SSL verification when cloning the Git repository',
      examples: [false],
    })
    .exactOptional(),
  URL: z
    .string()
    .meta({ description: 'The repo url', examples: ['https://github.com/portainer/portainer.git'] })
    .exactOptional(),
})

export type GittypesRepoConfig = z.infer<typeof GittypesRepoConfigSchema>

export const HelmInstallChartPayloadSchema = z.object({
  atomic: z.boolean().exactOptional(),
  chart: z.string().exactOptional(),
  name: z.string().exactOptional(),
  namespace: z.string().exactOptional(),
  repo: z.string().exactOptional(),
  values: z.string().exactOptional(),
  version: z.string().exactOptional(),
})

export type HelmInstallChartPayload = z.infer<typeof HelmInstallChartPayloadSchema>

export const ImagesImageResponseSchema = z.object({
  created: z.int().exactOptional(),
  id: z.string().exactOptional(),
  nodeName: z.string().exactOptional(),
  size: z.int().exactOptional(),
  tags: z.array(z.string()).exactOptional(),
  used: z
    .boolean()
    .meta({
      description:
        'Used is true if the image is used by at least one container\nsupplied only when withUsage is true',
    })
    .exactOptional(),
})

export type ImagesImageResponse = z.infer<typeof ImagesImageResponseSchema>

export const IntstrTypeSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.union([z.literal(0n), z.literal(1n)]))

export type IntstrType = z.infer<typeof IntstrTypeSchema>

export const IntstrIntOrStringSchema = z.object({
  IntVal: z.int().exactOptional(),
  StrVal: z.string().exactOptional(),
  Type: IntstrTypeSchema.exactOptional(),
})

export type IntstrIntOrString = z.infer<typeof IntstrIntOrStringSchema>

export const K8sIoApiCoreV1ConditionStatusSchema = z.enum(['True', 'False', 'Unknown'])

export type K8sIoApiCoreV1ConditionStatus = z.infer<typeof K8sIoApiCoreV1ConditionStatusSchema>

export const K8sIoApiCoreV1HTTPHeaderSchema = z.object({
  name: z
    .string()
    .meta({
      description:
        'The header field name.\nThis will be canonicalized upon output, so case-variant names will be understood as the same header.',
    })
    .exactOptional(),
  value: z.string().meta({ description: 'The header field value' }).exactOptional(),
})

export type K8sIoApiCoreV1HTTPHeader = z.infer<typeof K8sIoApiCoreV1HTTPHeaderSchema>

export const K8sIoApiCoreV1LocalObjectReferenceSchema = z.object({
  name: z
    .string()
    .meta({
      description:
        'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
    })
    .exactOptional(),
})

export type K8sIoApiCoreV1LocalObjectReference = z.infer<
  typeof K8sIoApiCoreV1LocalObjectReferenceSchema
>

export const K8sIoApiCoreV1ObjectReferenceSchema = z.object({
  apiVersion: z
    .string()
    .meta({ description: 'API version of the referent.\n+optional' })
    .exactOptional(),
  fieldPath: z
    .string()
    .meta({
      description:
        'If referring to a piece of an object instead of an entire object, this string\nshould contain a valid JSON/Go field access statement, such as desiredState.manifest.containers[2].\nFor example, if the object reference is to a container within a pod, this would take on a value like:\n"spec.containers{name}" (where "name" refers to the name of the container that triggered\nthe event) or if no container name is specified "spec.containers[2]" (container with\nindex 2 in this pod). This syntax is chosen only to have some well-defined way of\nreferencing a part of an object.\nTODO: this design is not final and this field is subject to change in the future.\n+optional',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Kind of the referent.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'Name of the referent.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional',
    })
    .exactOptional(),
  namespace: z
    .string()
    .meta({
      description:
        'Namespace of the referent.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/\n+optional',
    })
    .exactOptional(),
  resourceVersion: z
    .string()
    .meta({
      description:
        'Specific resourceVersion to which this reference is made, if any.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency\n+optional',
    })
    .exactOptional(),
  uid: z
    .string()
    .meta({
      description:
        'UID of the referent.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#uids\n+optional',
    })
    .exactOptional(),
})

export type K8sIoApiCoreV1ObjectReference = z.infer<typeof K8sIoApiCoreV1ObjectReferenceSchema>

export const K8sIoApiCoreV1ResourceClaimSchema = z.object({
  name: z
    .string()
    .meta({
      description:
        'Name must match the name of one entry in pod.spec.resourceClaims of\nthe Pod where this field is used. It makes that resource available\ninside a container.',
    })
    .exactOptional(),
  request: z
    .string()
    .meta({
      description:
        'Request is the name chosen for a request in the referenced claim.\nIf empty, everything from the claim is made available, otherwise\nonly the result of this request.\n\n+optional',
    })
    .exactOptional(),
})

export type K8sIoApiCoreV1ResourceClaim = z.infer<typeof K8sIoApiCoreV1ResourceClaimSchema>

export const K8sIoApiRbacV1SubjectSchema = z.object({
  apiGroup: z
    .string()
    .meta({
      description:
        'APIGroup holds the API group of the referenced subject.\nDefaults to "" for ServiceAccount subjects.\nDefaults to "rbac.authorization.k8s.io" for User and Group subjects.\n+optional',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Kind of object being referenced. Values defined by this API group are "User", "Group", and "ServiceAccount".\nIf the Authorizer does not recognized the kind value, the Authorizer should report an error.',
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'Name of the object being referenced.\n+required\n+k8s:required' })
    .exactOptional(),
  namespace: z
    .string()
    .meta({
      description:
        'Namespace of the referenced object.  If the object kind is non-namespace, such as "User" or "Group", and this value is not empty\nthe Authorizer should report an error.\n+optional',
    })
    .exactOptional(),
})

export type K8sIoApiRbacV1Subject = z.infer<typeof K8sIoApiRbacV1SubjectSchema>

export const KubernetesConfigurationSchema = z.object({
  ConfigurationOwner: z.string().exactOptional(),
  Data: z.record(z.string(), z.any()).exactOptional(),
  Kind: z.string().exactOptional(),
})

export type KubernetesConfiguration = z.infer<typeof KubernetesConfigurationSchema>

export const KubernetesCustomResourceMetadataSchema = z.object({
  apiVersion: z.string().exactOptional(),
  kind: z.string().exactOptional(),
  name: z.string().exactOptional(),
  plural: z.string().exactOptional(),
  scope: z.string().exactOptional(),
})

export type KubernetesCustomResourceMetadata = z.infer<
  typeof KubernetesCustomResourceMetadataSchema
>

export const KubernetesTLSInfoSchema = z.object({ hosts: z.array(z.string()).exactOptional() })

export type KubernetesTLSInfo = z.infer<typeof KubernetesTLSInfoSchema>

export const KubernetesIngressRuleSchema = z.object({
  Host: z.string().exactOptional(),
  IP: z.string().exactOptional(),
  Path: z.string().exactOptional(),
  TLS: z.array(KubernetesTLSInfoSchema).exactOptional(),
})

export type KubernetesIngressRule = z.infer<typeof KubernetesIngressRuleSchema>

export const KubernetesMetadataSchema = z.object({
  annotations: z.record(z.string(), z.string()).exactOptional(),
  labels: z.record(z.string(), z.string()).exactOptional(),
})

export type KubernetesMetadata = z.infer<typeof KubernetesMetadataSchema>

export const KubernetesK8sApplicationResourceSchema = z.object({
  CpuLimit: z.number().exactOptional(),
  CpuRequest: z.number().exactOptional(),
  MemoryLimit: z.int().exactOptional(),
  MemoryRequest: z.int().exactOptional(),
})

export type KubernetesK8sApplicationResource = z.infer<
  typeof KubernetesK8sApplicationResourceSchema
>

export const KubernetesPodSchema = z.object({
  ContainerName: z.string().exactOptional(),
  CreationDate: z.string().exactOptional(),
  Image: z.string().exactOptional(),
  ImagePullPolicy: z.string().exactOptional(),
  Name: z.string().exactOptional(),
  NodeName: z.string().exactOptional(),
  PodIP: z.string().exactOptional(),
  Resource: KubernetesK8sApplicationResourceSchema.exactOptional(),
  Status: z.string().exactOptional(),
  Uid: z.string().exactOptional(),
})

export type KubernetesPod = z.infer<typeof KubernetesPodSchema>

export const KubernetesPublishedPortSchema = z.object({
  IngressRules: z.array(KubernetesIngressRuleSchema).exactOptional(),
  Port: z.int().exactOptional(),
})

export type KubernetesPublishedPort = z.infer<typeof KubernetesPublishedPortSchema>

export const KubernetesK8sApplicationSchema = z.object({
  Annotations: z.record(z.string(), z.string()).exactOptional(),
  ApplicationOwner: z.string().exactOptional(),
  ApplicationType: z.string().exactOptional(),
  Configurations: z.array(KubernetesConfigurationSchema).exactOptional(),
  Containers: z.array(z.any()).exactOptional(),
  CreationDate: z.string().exactOptional(),
  CustomResourceMetadata: KubernetesCustomResourceMetadataSchema.exactOptional(),
  DeploymentType: z.string().exactOptional(),
  Id: z.string().exactOptional(),
  Image: z.string().exactOptional(),
  Kind: z.string().exactOptional(),
  Labels: z.record(z.string(), z.string()).exactOptional(),
  LoadBalancerIPAddress: z.string().exactOptional(),
  MatchLabels: z.record(z.string(), z.string()).exactOptional(),
  Metadata: KubernetesMetadataSchema.exactOptional(),
  Name: z.string().exactOptional(),
  Namespace: z.string().exactOptional(),
  Pods: z.array(KubernetesPodSchema).exactOptional(),
  PublishedPorts: z.array(KubernetesPublishedPortSchema).exactOptional(),
  Resource: KubernetesK8sApplicationResourceSchema.exactOptional(),
  ResourcePool: z.string().exactOptional(),
  RunningPodsCount: z.int().exactOptional(),
  ServiceId: z.string().exactOptional(),
  ServiceName: z.string().exactOptional(),
  ServiceType: z.string().exactOptional(),
  StackId: z.string().exactOptional(),
  StackKind: z.string().exactOptional(),
  StackName: z.string().exactOptional(),
  Status: z.string().exactOptional(),
  TotalPodsCount: z.int().exactOptional(),
  Uid: z.string().exactOptional(),
})

export type KubernetesK8sApplication = z.infer<typeof KubernetesK8sApplicationSchema>

export const KubernetesK8sClusterRoleSchema = z.object({
  creationDate: z.string().exactOptional(),
  isSystem: z.boolean().exactOptional(),
  name: z.string().exactOptional(),
  uid: z.string().exactOptional(),
})

export type KubernetesK8sClusterRole = z.infer<typeof KubernetesK8sClusterRoleSchema>

export const V1RoleRefSchema = z.object({
  apiGroup: z
    .string()
    .meta({ description: 'APIGroup is the group for the resource being referenced' })
    .exactOptional(),
  kind: z
    .string()
    .meta({ description: 'Kind is the type of resource being referenced' })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description: 'Name is the name of resource being referenced\n+required\n+k8s:required',
    })
    .exactOptional(),
})

export type V1RoleRef = z.infer<typeof V1RoleRefSchema>

export const KubernetesK8sClusterRoleBindingSchema = z.object({
  creationDate: z.string().exactOptional(),
  isSystem: z.boolean().exactOptional(),
  name: z.string().exactOptional(),
  namespace: z.string().exactOptional(),
  roleRef: V1RoleRefSchema.exactOptional(),
  subjects: z.array(K8sIoApiRbacV1SubjectSchema).exactOptional(),
  uid: z.string().exactOptional(),
})

export type KubernetesK8sClusterRoleBinding = z.infer<typeof KubernetesK8sClusterRoleBindingSchema>

export const KubernetesK8sConfigurationOwnerResourceSchema = z.object({
  Id: z.string().exactOptional(),
  Name: z.string().exactOptional(),
  ResourceKind: z.string().exactOptional(),
})

export type KubernetesK8sConfigurationOwnerResource = z.infer<
  typeof KubernetesK8sConfigurationOwnerResourceSchema
>

export const KubernetesK8sConfigMapSchema = z.object({
  Annotations: z.record(z.string(), z.string()).exactOptional(),
  ConfigurationOwner: z.string().exactOptional(),
  ConfigurationOwnerId: z.string().exactOptional(),
  ConfigurationOwners: z.array(KubernetesK8sConfigurationOwnerResourceSchema).exactOptional(),
  CreationDate: z.string().exactOptional(),
  Data: z.record(z.string(), z.string()).exactOptional(),
  IsUsed: z.boolean().exactOptional(),
  Labels: z.record(z.string(), z.string()).exactOptional(),
  Name: z.string().exactOptional(),
  Namespace: z.string().exactOptional(),
  UID: z.string().exactOptional(),
})

export type KubernetesK8sConfigMap = z.infer<typeof KubernetesK8sConfigMapSchema>

export const KubernetesK8sConfigMapWriteRequestSchema = z.object({
  Annotations: z.record(z.string(), z.string()).exactOptional(),
  Data: z.record(z.string(), z.string()).exactOptional(),
  Labels: z.record(z.string(), z.string()).exactOptional(),
  Name: z.string().exactOptional(),
})

export type KubernetesK8sConfigMapWriteRequest = z.infer<
  typeof KubernetesK8sConfigMapWriteRequestSchema
>

export const KubernetesK8sSecretKeyRefSchema = z.object({
  key: z.string().exactOptional(),
  name: z.string().exactOptional(),
})

export type KubernetesK8sSecretKeyRef = z.infer<typeof KubernetesK8sSecretKeyRefSchema>

export const KubernetesK8sEnvVarSchema = z.object({
  name: z.string().exactOptional(),
  secretRef: KubernetesK8sSecretKeyRefSchema.exactOptional(),
  value: z.string().exactOptional(),
})

export type KubernetesK8sEnvVar = z.infer<typeof KubernetesK8sEnvVarSchema>

export const KubernetesK8sContainerPortSchema = z.object({
  containerPort: z.int().exactOptional(),
  name: z.string().exactOptional(),
  protocol: z.string().exactOptional(),
})

export type KubernetesK8sContainerPort = z.infer<typeof KubernetesK8sContainerPortSchema>

export const KubernetesK8sResourceRequirementsSchema = z.object({
  limits: z.record(z.string(), z.string()).exactOptional(),
  requests: z.record(z.string(), z.string()).exactOptional(),
})

export type KubernetesK8sResourceRequirements = z.infer<
  typeof KubernetesK8sResourceRequirementsSchema
>

export const KubernetesK8sVolumeMountSchema = z.object({
  mountPath: z.string().exactOptional(),
  name: z.string().exactOptional(),
  readOnly: z.boolean().exactOptional(),
  subPath: z.string().exactOptional(),
})

export type KubernetesK8sVolumeMount = z.infer<typeof KubernetesK8sVolumeMountSchema>

export const KubernetesK8sContainerSchema = z.object({
  args: z.array(z.string()).exactOptional(),
  command: z.array(z.string()).exactOptional(),
  env: z.array(KubernetesK8sEnvVarSchema).exactOptional(),
  envFromSecrets: z
    .array(z.string())
    .meta({
      description:
        'EnvFromSecrets names secrets whose keys are all exposed as environment\nvariables.',
    })
    .exactOptional(),
  image: z.string().exactOptional(),
  imagePullPolicy: z.string().exactOptional(),
  name: z.string().exactOptional(),
  ports: z.array(KubernetesK8sContainerPortSchema).exactOptional(),
  resources: KubernetesK8sResourceRequirementsSchema.exactOptional(),
  volumeMounts: z.array(KubernetesK8sVolumeMountSchema).exactOptional(),
  workingDir: z.string().exactOptional(),
})

export type KubernetesK8sContainer = z.infer<typeof KubernetesK8sContainerSchema>

export const V1ConfigMapKeySelectorSchema = z.object({
  key: z.string().meta({ description: 'The key to select.' }).exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
    })
    .exactOptional(),
  optional: z
    .boolean()
    .meta({ description: 'Specify whether the ConfigMap or its key must be defined\n+optional' })
    .exactOptional(),
})

export type V1ConfigMapKeySelector = z.infer<typeof V1ConfigMapKeySelectorSchema>

export const V1ObjectFieldSelectorSchema = z.object({
  apiVersion: z
    .string()
    .meta({
      description:
        'Version of the schema the FieldPath is written in terms of, defaults to "v1".\n+optional',
    })
    .exactOptional(),
  fieldPath: z
    .string()
    .meta({ description: 'Path of the field to select in the specified API version.' })
    .exactOptional(),
})

export type V1ObjectFieldSelector = z.infer<typeof V1ObjectFieldSelectorSchema>

export const V1FileKeySelectorSchema = z.object({
  key: z
    .string()
    .meta({
      description:
        "The key within the env file. An invalid key will prevent the pod from starting.\nThe keys defined within a source may consist of any printable ASCII characters except '='.\nDuring Alpha stage of the EnvFiles feature gate, the key size is limited to 128 characters.\n+required",
    })
    .exactOptional(),
  optional: z
    .boolean()
    .meta({
      description:
        "Specify whether the file or its key must be defined. If the file or key\ndoes not exist, then the env var is not published.\nIf optional is set to true and the specified key does not exist,\nthe environment variable will not be set in the Pod's containers.\n\nIf optional is set to false and the specified key does not exist,\nan error will be returned during Pod creation.\n+optional\n+default=false",
    })
    .exactOptional(),
  path: z
    .string()
    .meta({
      description:
        "The path within the volume from which to select the file.\nMust be relative and may not contain the '..' path or start with '..'.\n+required",
    })
    .exactOptional(),
  volumeName: z
    .string()
    .meta({ description: 'The name of the volume mount containing the env file.\n+required' })
    .exactOptional(),
})

export type V1FileKeySelector = z.infer<typeof V1FileKeySelectorSchema>

export const ResourceQuantitySchema = z.object({
  Format: z.enum(['DecimalExponent', 'BinarySI', 'DecimalSI']).exactOptional(),
})

export type ResourceQuantity = z.infer<typeof ResourceQuantitySchema>

export const V1ResourceFieldSelectorSchema = z.object({
  containerName: z
    .string()
    .meta({ description: 'Container name: required for volumes, optional for env vars\n+optional' })
    .exactOptional(),
  divisor: ResourceQuantitySchema.meta({
    description: 'Specifies the output format of the exposed resources, defaults to "1"\n+optional',
  }).exactOptional(),
  resource: z.string().meta({ description: 'Required: resource to select' }).exactOptional(),
})

export type V1ResourceFieldSelector = z.infer<typeof V1ResourceFieldSelectorSchema>

export const V1SecretKeySelectorSchema = z.object({
  key: z
    .string()
    .meta({ description: 'The key of the secret to select from.  Must be a valid secret key.' })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
    })
    .exactOptional(),
  optional: z
    .boolean()
    .meta({ description: 'Specify whether the Secret or its key must be defined\n+optional' })
    .exactOptional(),
})

export type V1SecretKeySelector = z.infer<typeof V1SecretKeySelectorSchema>

export const V1EnvVarSourceSchema = z.object({
  configMapKeyRef: V1ConfigMapKeySelectorSchema.meta({
    description: 'Selects a key of a ConfigMap.\n+optional',
  }).exactOptional(),
  fieldRef: V1ObjectFieldSelectorSchema.meta({
    description:
      "Selects a field of the pod: supports metadata.name, metadata.namespace, `metadata.labels['<KEY>']`, `metadata.annotations['<KEY>']`,\nspec.nodeName, spec.serviceAccountName, status.hostIP, status.podIP, status.podIPs.\n+optional",
  }).exactOptional(),
  fileKeyRef: V1FileKeySelectorSchema.meta({
    description:
      'FileKeyRef selects a key of the env file.\nRequires the EnvFiles feature gate to be enabled.\n\n+featureGate=EnvFiles\n+optional',
  }).exactOptional(),
  resourceFieldRef: V1ResourceFieldSelectorSchema.meta({
    description:
      'Selects a resource of the container: only resources limits and requests\n(limits.cpu, limits.memory, limits.ephemeral-storage, requests.cpu, requests.memory and requests.ephemeral-storage) are currently supported.\n+optional',
  }).exactOptional(),
  secretKeyRef: V1SecretKeySelectorSchema.meta({
    description: "Selects a key of a secret in the pod's namespace\n+optional",
  }).exactOptional(),
})

export type V1EnvVarSource = z.infer<typeof V1EnvVarSourceSchema>

export const V1EnvVarSchema = z.object({
  name: z
    .string()
    .meta({
      description:
        "Name of the environment variable.\nMay consist of any printable ASCII characters except '='.",
    })
    .exactOptional(),
  value: z
    .string()
    .meta({
      description:
        'Variable references $(VAR_NAME) are expanded\nusing the previously defined environment variables in the container and\nany service environment variables. If a variable cannot be resolved,\nthe reference in the input string will be unchanged. Double $$ are reduced\nto a single $, which allows for escaping the $(VAR_NAME) syntax: i.e.\n"$$(VAR_NAME)" will produce the string literal "$(VAR_NAME)".\nEscaped references will never be expanded, regardless of whether the variable\nexists or not.\nDefaults to "".\n+optional',
    })
    .exactOptional(),
  valueFrom: V1EnvVarSourceSchema.meta({
    description:
      "Source for the environment variable's value. Cannot be used if value is not empty.\n+optional",
  }).exactOptional(),
})

export type V1EnvVar = z.infer<typeof V1EnvVarSchema>

export const V1ConfigMapEnvSourceSchema = z.object({
  name: z
    .string()
    .meta({
      description:
        'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
    })
    .exactOptional(),
  optional: z
    .boolean()
    .meta({ description: 'Specify whether the ConfigMap must be defined\n+optional' })
    .exactOptional(),
})

export type V1ConfigMapEnvSource = z.infer<typeof V1ConfigMapEnvSourceSchema>

export const V1SecretEnvSourceSchema = z.object({
  name: z
    .string()
    .meta({
      description:
        'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
    })
    .exactOptional(),
  optional: z
    .boolean()
    .meta({ description: 'Specify whether the Secret must be defined\n+optional' })
    .exactOptional(),
})

export type V1SecretEnvSource = z.infer<typeof V1SecretEnvSourceSchema>

export const V1EnvFromSourceSchema = z.object({
  configMapRef: V1ConfigMapEnvSourceSchema.meta({
    description: 'The ConfigMap to select from\n+optional',
  }).exactOptional(),
  prefix: z
    .string()
    .meta({
      description:
        "Optional text to prepend to the name of each environment variable.\nMay consist of any printable ASCII characters except '='.\n+optional",
    })
    .exactOptional(),
  secretRef: V1SecretEnvSourceSchema.meta({
    description: 'The Secret to select from\n+optional',
  }).exactOptional(),
})

export type V1EnvFromSource = z.infer<typeof V1EnvFromSourceSchema>

export const V1PullPolicySchema = z.enum(['Always', 'Never', 'IfNotPresent'])

export type V1PullPolicy = z.infer<typeof V1PullPolicySchema>

export const V1ExecActionSchema = z.object({
  command: z
    .array(z.string())
    .meta({
      description:
        "Command is the command line to execute inside the container, the working directory for the\ncommand  is root ('/') in the container's filesystem. The command is simply exec'd, it is\nnot run inside a shell, so traditional shell instructions ('|', etc) won't work. To use\na shell, you need to explicitly call out to that shell.\nExit status of 0 is treated as live/healthy and non-zero is unhealthy.\n+optional\n+listType=atomic",
    })
    .exactOptional(),
})

export type V1ExecAction = z.infer<typeof V1ExecActionSchema>

export const V1URISchemeSchema = z.enum(['HTTP', 'HTTPS'])

export type V1URIScheme = z.infer<typeof V1URISchemeSchema>

export const V1HTTPGetActionSchema = z.object({
  host: z
    .string()
    .meta({
      description:
        'Host name to connect to, defaults to the pod IP. You probably want to set\n"Host" in httpHeaders instead.\n+optional',
    })
    .exactOptional(),
  httpHeaders: z
    .array(K8sIoApiCoreV1HTTPHeaderSchema)
    .meta({
      description:
        'Custom headers to set in the request. HTTP allows repeated headers.\n+optional\n+listType=atomic',
    })
    .exactOptional(),
  path: z
    .string()
    .meta({ description: 'Path to access on the HTTP server.\n+optional' })
    .exactOptional(),
  port: IntstrIntOrStringSchema.meta({
    description:
      'Name or number of the port to access on the container.\nNumber must be in the range 1 to 65535.\nName must be an IANA_SVC_NAME.',
  }).exactOptional(),
  scheme: V1URISchemeSchema.meta({
    description: 'Scheme to use for connecting to the host.\nDefaults to HTTP.\n+optional',
  }).exactOptional(),
})

export type V1HTTPGetAction = z.infer<typeof V1HTTPGetActionSchema>

export const V1SleepActionSchema = z.object({
  seconds: z
    .int()
    .meta({ description: 'Seconds is the number of seconds to sleep.' })
    .exactOptional(),
})

export type V1SleepAction = z.infer<typeof V1SleepActionSchema>

export const V1TCPSocketActionSchema = z.object({
  host: z
    .string()
    .meta({ description: 'Optional: Host name to connect to, defaults to the pod IP.\n+optional' })
    .exactOptional(),
  port: IntstrIntOrStringSchema.meta({
    description:
      'Number or name of the port to access on the container.\nNumber must be in the range 1 to 65535.\nName must be an IANA_SVC_NAME.',
  }).exactOptional(),
})

export type V1TCPSocketAction = z.infer<typeof V1TCPSocketActionSchema>

export const V1LifecycleHandlerSchema = z.object({
  exec: V1ExecActionSchema.meta({
    description: 'Exec specifies a command to execute in the container.\n+optional',
  }).exactOptional(),
  httpGet: V1HTTPGetActionSchema.meta({
    description: 'HTTPGet specifies an HTTP GET request to perform.\n+optional',
  }).exactOptional(),
  sleep: V1SleepActionSchema.meta({
    description: 'Sleep represents a duration that the container should sleep.\n+optional',
  }).exactOptional(),
  tcpSocket: V1TCPSocketActionSchema.meta({
    description:
      'Deprecated. TCPSocket is NOT supported as a LifecycleHandler and kept\nfor backward compatibility. There is no validation of this field and\nlifecycle hooks will fail at runtime when it is specified.\n+optional',
  }).exactOptional(),
})

export type V1LifecycleHandler = z.infer<typeof V1LifecycleHandlerSchema>

export const V1SignalSchema = z.enum([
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

export type V1Signal = z.infer<typeof V1SignalSchema>

export const V1LifecycleSchema = z.object({
  postStart: V1LifecycleHandlerSchema.meta({
    description:
      'PostStart is called immediately after a container is created. If the handler fails,\nthe container is terminated and restarted according to its restart policy.\nOther management of the container blocks until the hook completes.\nMore info: https://kubernetes.io/docs/concepts/containers/container-lifecycle-hooks/#container-hooks\n+optional',
  }).exactOptional(),
  preStop: V1LifecycleHandlerSchema.meta({
    description:
      "PreStop is called immediately before a container is terminated due to an\nAPI request or management event such as liveness/startup probe failure,\npreemption, resource contention, etc. The handler is not called if the\ncontainer crashes or exits. The Pod's termination grace period countdown begins before the\nPreStop hook is executed. Regardless of the outcome of the handler, the\ncontainer will eventually terminate within the Pod's termination grace\nperiod (unless delayed by finalizers). Other management of the container blocks until the hook completes\nor until the termination grace period is reached.\nMore info: https://kubernetes.io/docs/concepts/containers/container-lifecycle-hooks/#container-hooks\n+optional",
  }).exactOptional(),
  stopSignal: V1SignalSchema.meta({
    description:
      'StopSignal defines which signal will be sent to a container when it is being stopped.\nIf not specified, the default is defined by the container runtime in use.\nStopSignal can only be set for Pods with a non-empty .spec.os.name\n+optional',
  }).exactOptional(),
})

export type V1Lifecycle = z.infer<typeof V1LifecycleSchema>

export const V1GRPCActionSchema = z.object({
  port: z
    .int()
    .meta({
      description: 'Port number of the gRPC service. Number must be in the range 1 to 65535.',
    })
    .exactOptional(),
  service: z
    .string()
    .meta({
      description:
        'Service is the name of the service to place in the gRPC HealthCheckRequest\n(see https://github.com/grpc/grpc/blob/master/doc/health-checking.md).\n\nIf this is not specified, the default behavior is defined by gRPC.\n+optional\n+default=""',
    })
    .exactOptional(),
})

export type V1GRPCAction = z.infer<typeof V1GRPCActionSchema>

export const V1ProbeSchema = z.object({
  exec: V1ExecActionSchema.meta({
    description: 'Exec specifies a command to execute in the container.\n+optional',
  }).exactOptional(),
  failureThreshold: z
    .int()
    .meta({
      description:
        'Minimum consecutive failures for the probe to be considered failed after having succeeded.\nDefaults to 3. Minimum value is 1.\n+optional',
    })
    .exactOptional(),
  grpc: V1GRPCActionSchema.meta({
    description: 'GRPC specifies a GRPC HealthCheckRequest.\n+optional',
  }).exactOptional(),
  httpGet: V1HTTPGetActionSchema.meta({
    description: 'HTTPGet specifies an HTTP GET request to perform.\n+optional',
  }).exactOptional(),
  initialDelaySeconds: z
    .int()
    .meta({
      description:
        'Number of seconds after the container has started before liveness probes are initiated.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes\n+optional',
    })
    .exactOptional(),
  periodSeconds: z
    .int()
    .meta({
      description:
        'How often (in seconds) to perform the probe.\nDefault to 10 seconds. Minimum value is 1.\n+optional',
    })
    .exactOptional(),
  successThreshold: z
    .int()
    .meta({
      description:
        'Minimum consecutive successes for the probe to be considered successful after having failed.\nDefaults to 1. Must be 1 for liveness and startup. Minimum value is 1.\n+optional',
    })
    .exactOptional(),
  tcpSocket: V1TCPSocketActionSchema.meta({
    description: 'TCPSocket specifies a connection to a TCP port.\n+optional',
  }).exactOptional(),
  terminationGracePeriodSeconds: z
    .int()
    .meta({
      description:
        "Optional duration in seconds the pod needs to terminate gracefully upon probe failure.\nThe grace period is the duration in seconds after the processes running in the pod are sent\na termination signal and the time when the processes are forcibly halted with a kill signal.\nSet this value longer than the expected cleanup time for your process.\nIf this value is nil, the pod's terminationGracePeriodSeconds will be used. Otherwise, this\nvalue overrides the value provided by the pod spec.\nValue must be non-negative integer. The value zero indicates stop immediately via\nthe kill signal (no opportunity to shut down).\nThis is a beta field and requires enabling ProbeTerminationGracePeriod feature gate.\nMinimum value is 1. spec.terminationGracePeriodSeconds is used if unset.\n+optional",
    })
    .exactOptional(),
  timeoutSeconds: z
    .int()
    .meta({
      description:
        'Number of seconds after which the probe times out.\nDefaults to 1 second. Minimum value is 1.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes\n+optional',
    })
    .exactOptional(),
})

export type V1Probe = z.infer<typeof V1ProbeSchema>

export const V1ProtocolSchema = z.enum(['TCP', 'UDP', 'SCTP'])

export type V1Protocol = z.infer<typeof V1ProtocolSchema>

export const V1ContainerPortSchema = z.object({
  containerPort: z
    .int()
    .meta({
      description:
        "Number of port to expose on the pod's IP address.\nThis must be a valid port number, 0 < x < 65536.",
    })
    .exactOptional(),
  hostIP: z
    .string()
    .meta({ description: 'What host IP to bind the external port to.\n+optional' })
    .exactOptional(),
  hostPort: z
    .int()
    .meta({
      description:
        'Number of port to expose on the host.\nIf specified, this must be a valid port number, 0 < x < 65536.\nIf HostNetwork is specified, this must match ContainerPort.\nMost containers do not need this.\n+optional',
    })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'If specified, this must be an IANA_SVC_NAME and unique within the pod. Each\nnamed port in a pod must have a unique name. Name for the port that can be\nreferred to by services.\n+optional',
    })
    .exactOptional(),
  protocol: V1ProtocolSchema.meta({
    description:
      'Protocol for port. Must be UDP, TCP, or SCTP.\nDefaults to "TCP".\n+optional\n+default="TCP"',
  }).exactOptional(),
})

export type V1ContainerPort = z.infer<typeof V1ContainerPortSchema>

export const V1ResourceNameSchema = z.enum([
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

export type V1ResourceName = z.infer<typeof V1ResourceNameSchema>

export const V1ResourceResizeRestartPolicySchema = z.enum(['NotRequired', 'RestartContainer'])

export type V1ResourceResizeRestartPolicy = z.infer<typeof V1ResourceResizeRestartPolicySchema>

export const V1ContainerResizePolicySchema = z.object({
  resourceName: V1ResourceNameSchema.meta({
    description:
      'Name of the resource to which this resource resize policy applies.\nSupported values: cpu, memory.',
  }).exactOptional(),
  restartPolicy: V1ResourceResizeRestartPolicySchema.meta({
    description:
      'Restart policy to apply when specified resource is resized.\nIf not specified, it defaults to NotRequired.',
  }).exactOptional(),
})

export type V1ContainerResizePolicy = z.infer<typeof V1ContainerResizePolicySchema>

export const V1ResourceListSchema = z.record(z.string(), ResourceQuantitySchema)

export type V1ResourceList = z.infer<typeof V1ResourceListSchema>

export const V1ResourceRequirementsSchema = z.object({
  claims: z
    .array(K8sIoApiCoreV1ResourceClaimSchema)
    .meta({
      description:
        'Claims lists the names of resources, defined in spec.resourceClaims,\nthat are used by this container.\n\nThis field depends on the\nDynamicResourceAllocation feature gate.\n\nThis field is immutable. It can only be set for containers.\n\n+listType=map\n+listMapKey=name\n+featureGate=DynamicResourceAllocation\n+optional',
    })
    .exactOptional(),
  limits: V1ResourceListSchema.meta({
    description:
      'Limits describes the maximum amount of compute resources allowed.\nMore info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/\n+optional',
  }).exactOptional(),
  requests: V1ResourceListSchema.meta({
    description:
      'Requests describes the minimum amount of compute resources required.\nIf Requests is omitted for a container, it defaults to Limits if that is explicitly specified,\notherwise to an implementation-defined value. Requests cannot exceed Limits.\nMore info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/\n+optional',
  }).exactOptional(),
})

export type V1ResourceRequirements = z.infer<typeof V1ResourceRequirementsSchema>

export const V1ContainerRestartPolicySchema = z.enum(['Always', 'Never', 'OnFailure'])

export type V1ContainerRestartPolicy = z.infer<typeof V1ContainerRestartPolicySchema>

export const V1ContainerRestartRuleActionSchema = z.enum(['Restart', 'RestartAllContainers'])

export type V1ContainerRestartRuleAction = z.infer<typeof V1ContainerRestartRuleActionSchema>

export const V1ContainerRestartRuleOnExitCodesOperatorSchema = z.enum(['In', 'NotIn'])

export type V1ContainerRestartRuleOnExitCodesOperator = z.infer<
  typeof V1ContainerRestartRuleOnExitCodesOperatorSchema
>

export const V1ContainerRestartRuleOnExitCodesSchema = z.object({
  operator: V1ContainerRestartRuleOnExitCodesOperatorSchema.meta({
    description:
      'Represents the relationship between the container exit code(s) and the\nspecified values. Possible values are:\n- In: the requirement is satisfied if the container exit code is in the\n  set of specified values.\n- NotIn: the requirement is satisfied if the container exit code is\n  not in the set of specified values.\n+required',
  }).exactOptional(),
  values: z
    .array(z.int())
    .meta({
      description:
        'Specifies the set of values to check for container exit codes.\nAt most 255 elements are allowed.\n+optional\n+listType=set',
    })
    .exactOptional(),
})

export type V1ContainerRestartRuleOnExitCodes = z.infer<
  typeof V1ContainerRestartRuleOnExitCodesSchema
>

export const V1ContainerRestartRuleSchema = z.object({
  action: V1ContainerRestartRuleActionSchema.meta({
    description:
      'Specifies the action taken on a container exit if the requirements\nare satisfied. The only possible value is "Restart" to restart the\ncontainer.\n+required',
  }).exactOptional(),
  exitCodes: V1ContainerRestartRuleOnExitCodesSchema.meta({
    description: 'Represents the exit codes to check on container exits.\n+optional\n+oneOf=when',
  }).exactOptional(),
})

export type V1ContainerRestartRule = z.infer<typeof V1ContainerRestartRuleSchema>

export const V1AppArmorProfileTypeSchema = z.enum(['Unconfined', 'RuntimeDefault', 'Localhost'])

export type V1AppArmorProfileType = z.infer<typeof V1AppArmorProfileTypeSchema>

export const V1AppArmorProfileSchema = z.object({
  localhostProfile: z
    .string()
    .meta({
      description:
        'localhostProfile indicates a profile loaded on the node that should be used.\nThe profile must be preconfigured on the node to work.\nMust match the loaded name of the profile.\nMust be set if and only if type is "Localhost".\n+optional',
    })
    .exactOptional(),
  type: V1AppArmorProfileTypeSchema.meta({
    description:
      "type indicates which kind of AppArmor profile will be applied.\nValid options are:\n  Localhost - a profile pre-loaded on the node.\n  RuntimeDefault - the container runtime's default profile.\n  Unconfined - no AppArmor enforcement.\n+unionDiscriminator",
  }).exactOptional(),
})

export type V1AppArmorProfile = z.infer<typeof V1AppArmorProfileSchema>

export const V1CapabilitiesSchema = z.object({
  add: z
    .array(z.string())
    .meta({ description: 'Added capabilities\n+optional\n+listType=atomic' })
    .exactOptional(),
  drop: z
    .array(z.string())
    .meta({ description: 'Removed capabilities\n+optional\n+listType=atomic' })
    .exactOptional(),
})

export type V1Capabilities = z.infer<typeof V1CapabilitiesSchema>

export const V1ProcMountTypeSchema = z.enum(['Default', 'Unmasked'])

export type V1ProcMountType = z.infer<typeof V1ProcMountTypeSchema>

export const V1SELinuxOptionsSchema = z.object({
  level: z
    .string()
    .meta({ description: 'Level is SELinux level label that applies to the container.\n+optional' })
    .exactOptional(),
  role: z
    .string()
    .meta({ description: 'Role is a SELinux role label that applies to the container.\n+optional' })
    .exactOptional(),
  type: z
    .string()
    .meta({ description: 'Type is a SELinux type label that applies to the container.\n+optional' })
    .exactOptional(),
  user: z
    .string()
    .meta({ description: 'User is a SELinux user label that applies to the container.\n+optional' })
    .exactOptional(),
})

export type V1SELinuxOptions = z.infer<typeof V1SELinuxOptionsSchema>

export const V1SeccompProfileTypeSchema = z.enum(['Unconfined', 'RuntimeDefault', 'Localhost'])

export type V1SeccompProfileType = z.infer<typeof V1SeccompProfileTypeSchema>

export const V1SeccompProfileSchema = z.object({
  localhostProfile: z
    .string()
    .meta({
      description:
        'localhostProfile indicates a profile defined in a file on the node should be used.\nThe profile must be preconfigured on the node to work.\nMust be a descending path, relative to the kubelet\'s configured seccomp profile location.\nMust be set if type is "Localhost". Must NOT be set for any other type.\n+optional',
    })
    .exactOptional(),
  type: V1SeccompProfileTypeSchema.meta({
    description:
      'type indicates which kind of seccomp profile will be applied.\nValid options are:\n\nLocalhost - a profile defined in a file on the node should be used.\nRuntimeDefault - the container runtime default profile should be used.\nUnconfined - no profile should be applied.\n+unionDiscriminator',
  }).exactOptional(),
})

export type V1SeccompProfile = z.infer<typeof V1SeccompProfileSchema>

export const V1WindowsSecurityContextOptionsSchema = z.object({
  gmsaCredentialSpec: z
    .string()
    .meta({
      description:
        'GMSACredentialSpec is where the GMSA admission webhook\n(https://github.com/kubernetes-sigs/windows-gmsa) inlines the contents of the\nGMSA credential spec named by the GMSACredentialSpecName field.\n+optional',
    })
    .exactOptional(),
  gmsaCredentialSpecName: z
    .string()
    .meta({
      description:
        'GMSACredentialSpecName is the name of the GMSA credential spec to use.\n+optional',
    })
    .exactOptional(),
  hostProcess: z
    .boolean()
    .meta({
      description:
        "HostProcess determines if a container should be run as a 'Host Process' container.\nAll of a Pod's containers must have the same effective HostProcess value\n(it is not allowed to have a mix of HostProcess containers and non-HostProcess containers).\nIn addition, if HostProcess is true then HostNetwork must also be set to true.\n+optional",
    })
    .exactOptional(),
  runAsUserName: z
    .string()
    .meta({
      description:
        'The UserName in Windows to run the entrypoint of the container process.\nDefaults to the user specified in image metadata if unspecified.\nMay also be set in PodSecurityContext. If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence.\n+optional',
    })
    .exactOptional(),
})

export type V1WindowsSecurityContextOptions = z.infer<typeof V1WindowsSecurityContextOptionsSchema>

export const V1SecurityContextSchema = z.object({
  allowPrivilegeEscalation: z
    .boolean()
    .meta({
      description:
        'AllowPrivilegeEscalation controls whether a process can gain more\nprivileges than its parent process. This bool directly controls if\nthe no_new_privs flag will be set on the container process.\nAllowPrivilegeEscalation is true always when the container is:\n1) run as Privileged\n2) has CAP_SYS_ADMIN\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
    })
    .exactOptional(),
  appArmorProfile: V1AppArmorProfileSchema.meta({
    description:
      "appArmorProfile is the AppArmor options to use by this container. If set, this profile\noverrides the pod's appArmorProfile.\nNote that this field cannot be set when spec.os.name is windows.\n+optional",
  }).exactOptional(),
  capabilities: V1CapabilitiesSchema.meta({
    description:
      'The capabilities to add/drop when running containers.\nDefaults to the default set of capabilities granted by the container runtime.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
  }).exactOptional(),
  privileged: z
    .boolean()
    .meta({
      description:
        'Run container in privileged mode.\nProcesses in privileged containers are essentially equivalent to root on the host.\nDefaults to false.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
    })
    .exactOptional(),
  procMount: V1ProcMountTypeSchema.meta({
    description:
      'procMount denotes the type of proc mount to use for the containers.\nThe default value is Default which uses the container runtime defaults for\nreadonly paths and masked paths.\nThis requires the ProcMountType feature flag to be enabled.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
  }).exactOptional(),
  readOnlyRootFilesystem: z
    .boolean()
    .meta({
      description:
        'Whether this container has a read-only root filesystem.\nDefault is false.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
    })
    .exactOptional(),
  runAsGroup: z
    .int()
    .meta({
      description:
        'The GID to run the entrypoint of the container process.\nUses runtime default if unset.\nMay also be set in PodSecurityContext.  If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
    })
    .exactOptional(),
  runAsNonRoot: z
    .boolean()
    .meta({
      description:
        'Indicates that the container must run as a non-root user.\nIf true, the Kubelet will validate the image at runtime to ensure that it\ndoes not run as UID 0 (root) and fail to start the container if it does.\nIf unset or false, no such validation will be performed.\nMay also be set in PodSecurityContext.  If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence.\n+optional',
    })
    .exactOptional(),
  runAsUser: z
    .int()
    .meta({
      description:
        'The UID to run the entrypoint of the container process.\nDefaults to user specified in image metadata if unspecified.\nMay also be set in PodSecurityContext.  If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
    })
    .exactOptional(),
  seLinuxOptions: V1SELinuxOptionsSchema.meta({
    description:
      'The SELinux context to be applied to the container.\nIf unspecified, the container runtime will allocate a random SELinux context for each\ncontainer.  May also be set in PodSecurityContext.  If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
  }).exactOptional(),
  seccompProfile: V1SeccompProfileSchema.meta({
    description:
      'The seccomp options to use by this container. If seccomp options are\nprovided at both the pod & container level, the container options\noverride the pod options.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
  }).exactOptional(),
  windowsOptions: V1WindowsSecurityContextOptionsSchema.meta({
    description:
      'The Windows specific settings applied to all containers.\nIf unspecified, the options from the PodSecurityContext will be used.\nIf set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence.\nNote that this field cannot be set when spec.os.name is linux.\n+optional',
  }).exactOptional(),
})

export type V1SecurityContext = z.infer<typeof V1SecurityContextSchema>

export const V1TerminationMessagePolicySchema = z.enum(['File', 'FallbackToLogsOnError'])

export type V1TerminationMessagePolicy = z.infer<typeof V1TerminationMessagePolicySchema>

export const V1VolumeDeviceSchema = z.object({
  devicePath: z
    .string()
    .meta({
      description:
        'devicePath is the path inside of the container that the device will be mapped to.',
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'name must match the name of a persistentVolumeClaim in the pod' })
    .exactOptional(),
})

export type V1VolumeDevice = z.infer<typeof V1VolumeDeviceSchema>

export const V1MountPropagationModeSchema = z.enum(['None', 'HostToContainer', 'Bidirectional'])

export type V1MountPropagationMode = z.infer<typeof V1MountPropagationModeSchema>

export const V1RecursiveReadOnlyModeSchema = z.enum(['Disabled', 'IfPossible', 'Enabled'])

export type V1RecursiveReadOnlyMode = z.infer<typeof V1RecursiveReadOnlyModeSchema>

export const V1VolumeMountSchema = z.object({
  mountPath: z
    .string()
    .meta({
      description:
        "Path within the container at which the volume should be mounted.  Must\nnot contain ':'.",
    })
    .exactOptional(),
  mountPropagation: V1MountPropagationModeSchema.meta({
    description:
      'mountPropagation determines how mounts are propagated from the host\nto container and the other way around.\nWhen not set, MountPropagationNone is used.\nThis field is beta in 1.10.\nWhen RecursiveReadOnly is set to IfPossible or to Enabled, MountPropagation must be None or unspecified\n(which defaults to None).\n+optional',
  }).exactOptional(),
  name: z.string().meta({ description: 'This must match the Name of a Volume.' }).exactOptional(),
  readOnly: z
    .boolean()
    .meta({
      description:
        'Mounted read-only if true, read-write otherwise (false or unspecified).\nDefaults to false.\n+optional',
    })
    .exactOptional(),
  recursiveReadOnly: V1RecursiveReadOnlyModeSchema.meta({
    description:
      'RecursiveReadOnly specifies whether read-only mounts should be handled\nrecursively.\n\nIf ReadOnly is false, this field has no meaning and must be unspecified.\n\nIf ReadOnly is true, and this field is set to Disabled, the mount is not made\nrecursively read-only.  If this field is set to IfPossible, the mount is made\nrecursively read-only, if it is supported by the container runtime.  If this\nfield is set to Enabled, the mount is made recursively read-only if it is\nsupported by the container runtime, otherwise the pod will not be started and\nan error will be generated to indicate the reason.\n\nIf this field is set to IfPossible or Enabled, MountPropagation must be set to\nNone (or be unspecified, which defaults to None).\n\nIf this field is not specified, it is treated as an equivalent of Disabled.\n+optional',
  }).exactOptional(),
  subPath: z
    .string()
    .meta({
      description:
        'Path within the volume from which the container\'s volume should be mounted.\nDefaults to "" (volume\'s root).\n+optional',
    })
    .exactOptional(),
  subPathExpr: z
    .string()
    .meta({
      description:
        "Expanded path within the volume from which the container's volume should be mounted.\nBehaves similarly to SubPath but environment variable references $(VAR_NAME) are expanded using the container's environment.\nDefaults to \"\" (volume's root).\nSubPathExpr and SubPath are mutually exclusive.\n+optional",
    })
    .exactOptional(),
})

export type V1VolumeMount = z.infer<typeof V1VolumeMountSchema>

export const V1ContainerSchema = z.object({
  args: z
    .array(z.string())
    .meta({
      description:
        'Arguments to the entrypoint.\nThe container image\'s CMD is used if this is not provided.\nVariable references $(VAR_NAME) are expanded using the container\'s environment. If a variable\ncannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced\nto a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will\nproduce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless\nof whether the variable exists or not. Cannot be updated.\nMore info: https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#running-a-command-in-a-shell\n+optional\n+listType=atomic',
    })
    .exactOptional(),
  command: z
    .array(z.string())
    .meta({
      description:
        'Entrypoint array. Not executed within a shell.\nThe container image\'s ENTRYPOINT is used if this is not provided.\nVariable references $(VAR_NAME) are expanded using the container\'s environment. If a variable\ncannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced\nto a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will\nproduce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless\nof whether the variable exists or not. Cannot be updated.\nMore info: https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#running-a-command-in-a-shell\n+optional\n+listType=atomic',
    })
    .exactOptional(),
  env: z
    .array(V1EnvVarSchema)
    .meta({
      description:
        'List of environment variables to set in the container.\nCannot be updated.\n+optional\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name',
    })
    .exactOptional(),
  envFrom: z
    .array(V1EnvFromSourceSchema)
    .meta({
      description:
        "List of sources to populate environment variables in the container.\nThe keys defined within a source may consist of any printable ASCII characters except '='.\nWhen a key exists in multiple\nsources, the value associated with the last source will take precedence.\nValues defined by an Env with a duplicate key will take precedence.\nCannot be updated.\n+optional\n+listType=atomic",
    })
    .exactOptional(),
  image: z
    .string()
    .meta({
      description:
        'Container image name.\nMore info: https://kubernetes.io/docs/concepts/containers/images\nThis field is optional to allow higher level config management to default or override\ncontainer images in workload controllers like Deployments and StatefulSets.\n+optional',
    })
    .exactOptional(),
  imagePullPolicy: V1PullPolicySchema.meta({
    description:
      'Image pull policy.\nOne of Always, Never, IfNotPresent.\nDefaults to Always if :latest tag is specified, or IfNotPresent otherwise.\nCannot be updated.\nMore info: https://kubernetes.io/docs/concepts/containers/images#updating-images\n+optional',
  }).exactOptional(),
  lifecycle: V1LifecycleSchema.meta({
    description:
      'Actions that the management system should take in response to container lifecycle events.\nCannot be updated.\n+optional',
  }).exactOptional(),
  livenessProbe: V1ProbeSchema.meta({
    description:
      'Periodic probe of container liveness.\nContainer will be restarted if the probe fails.\nCannot be updated.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes\n+optional',
  }).exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'Name of the container specified as a DNS_LABEL.\nEach container in a pod must have a unique name (DNS_LABEL).\nCannot be updated.',
    })
    .exactOptional(),
  ports: z
    .array(V1ContainerPortSchema)
    .meta({
      description:
        'List of ports to expose from the container. Not specifying a port here\nDOES NOT prevent that port from being exposed. Any port which is\nlistening on the default "0.0.0.0" address inside a container will be\naccessible from the network.\nModifying this array with strategic merge patch may corrupt the data.\nFor more information See https://github.com/kubernetes/kubernetes/issues/108255.\nCannot be updated.\n+optional\n+patchMergeKey=containerPort\n+patchStrategy=merge\n+listType=map\n+listMapKey=containerPort\n+listMapKey=protocol',
    })
    .exactOptional(),
  readinessProbe: V1ProbeSchema.meta({
    description:
      'Periodic probe of container service readiness.\nContainer will be removed from service endpoints if the probe fails.\nCannot be updated.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes\n+optional',
  }).exactOptional(),
  resizePolicy: z
    .array(V1ContainerResizePolicySchema)
    .meta({
      description:
        'Resources resize policy for the container.\nThis field cannot be set on ephemeral containers.\n+featureGate=InPlacePodVerticalScaling\n+optional\n+listType=atomic',
    })
    .exactOptional(),
  resources: V1ResourceRequirementsSchema.meta({
    description:
      'Compute Resources required by this container.\nCannot be updated.\nMore info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/\n+optional',
  }).exactOptional(),
  restartPolicy: V1ContainerRestartPolicySchema.meta({
    description:
      'RestartPolicy defines the restart behavior of individual containers in a pod.\nThis overrides the pod-level restart policy. When this field is not specified,\nthe restart behavior is defined by the Pod\'s restart policy and the container type.\nAdditionally, setting the RestartPolicy as "Always" for the init container will\nhave the following effect:\nthis init container will be continually restarted on\nexit until all regular containers have terminated. Once all regular\ncontainers have completed, all init containers with restartPolicy "Always"\nwill be shut down. This lifecycle differs from normal init containers and\nis often referred to as a "sidecar" container. Although this init\ncontainer still starts in the init container sequence, it does not wait\nfor the container to complete before proceeding to the next init\ncontainer. Instead, the next init container starts immediately after this\ninit container is started, or after any startupProbe has successfully\ncompleted.\n+optional',
  }).exactOptional(),
  restartPolicyRules: z
    .array(V1ContainerRestartRuleSchema)
    .meta({
      description:
        "Represents a list of rules to be checked to determine if the\ncontainer should be restarted on exit. The rules are evaluated in\norder. Once a rule matches a container exit condition, the remaining\nrules are ignored. If no rule matches the container exit condition,\nthe Container-level restart policy determines the whether the container\nis restarted or not. Constraints on the rules:\n- At most 20 rules are allowed.\n- Rules can have the same action.\n- Identical rules are not forbidden in validations.\nWhen rules are specified, container MUST set RestartPolicy explicitly\neven it if matches the Pod's RestartPolicy.\n+featureGate=ContainerRestartRules\n+optional\n+listType=atomic",
    })
    .exactOptional(),
  securityContext: V1SecurityContextSchema.meta({
    description:
      'SecurityContext defines the security options the container should be run with.\nIf set, the fields of SecurityContext override the equivalent fields of PodSecurityContext.\nMore info: https://kubernetes.io/docs/tasks/configure-pod-container/security-context/\n+optional',
  }).exactOptional(),
  startupProbe: V1ProbeSchema.meta({
    description:
      "StartupProbe indicates that the Pod has successfully initialized.\nIf specified, no other probes are executed until this completes successfully.\nIf this probe fails, the Pod will be restarted, just as if the livenessProbe failed.\nThis can be used to provide different probe parameters at the beginning of a Pod's lifecycle,\nwhen it might take a long time to load data or warm a cache, than during steady-state operation.\nThis cannot be updated.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes\n+optional",
  }).exactOptional(),
  stdin: z
    .boolean()
    .meta({
      description:
        'Whether this container should allocate a buffer for stdin in the container runtime. If this\nis not set, reads from stdin in the container will always result in EOF.\nDefault is false.\n+optional',
    })
    .exactOptional(),
  stdinOnce: z
    .boolean()
    .meta({
      description:
        'Whether the container runtime should close the stdin channel after it has been opened by\na single attach. When stdin is true the stdin stream will remain open across multiple attach\nsessions. If stdinOnce is set to true, stdin is opened on container start, is empty until the\nfirst client attaches to stdin, and then remains open and accepts data until the client disconnects,\nat which time stdin is closed and remains closed until the container is restarted. If this\nflag is false, a container processes that reads from stdin will never receive an EOF.\nDefault is false\n+optional',
    })
    .exactOptional(),
  terminationMessagePath: z
    .string()
    .meta({
      description:
        "Optional: Path at which the file to which the container's termination message\nwill be written is mounted into the container's filesystem.\nMessage written is intended to be brief final status, such as an assertion failure message.\nWill be truncated by the node if greater than 4096 bytes. The total message length across\nall containers will be limited to 12kb.\nDefaults to /dev/termination-log.\nCannot be updated.\n+optional",
    })
    .exactOptional(),
  terminationMessagePolicy: V1TerminationMessagePolicySchema.meta({
    description:
      'Indicate how the termination message should be populated. File will use the contents of\nterminationMessagePath to populate the container status message on both success and failure.\nFallbackToLogsOnError will use the last chunk of container log output if the termination\nmessage file is empty and the container exited with an error.\nThe log output is limited to 2048 bytes or 80 lines, whichever is smaller.\nDefaults to File.\nCannot be updated.\n+optional',
  }).exactOptional(),
  tty: z
    .boolean()
    .meta({
      description:
        "Whether this container should allocate a TTY for itself, also requires 'stdin' to be true.\nDefault is false.\n+optional",
    })
    .exactOptional(),
  volumeDevices: z
    .array(V1VolumeDeviceSchema)
    .meta({
      description:
        'volumeDevices is the list of block devices to be used by the container.\n+patchMergeKey=devicePath\n+patchStrategy=merge\n+listType=map\n+listMapKey=devicePath\n+optional',
    })
    .exactOptional(),
  volumeMounts: z
    .array(V1VolumeMountSchema)
    .meta({
      description:
        "Pod volumes to mount into the container's filesystem.\nCannot be updated.\n+optional\n+patchMergeKey=mountPath\n+patchStrategy=merge\n+listType=map\n+listMapKey=mountPath",
    })
    .exactOptional(),
  workingDir: z
    .string()
    .meta({
      description:
        "Container's working directory.\nIf not specified, the container runtime's default will be used, which\nmight be configured in the container image.\nCannot be updated.\n+optional",
    })
    .exactOptional(),
})

export type V1Container = z.infer<typeof V1ContainerSchema>

export const KubernetesK8sJobSchema = z.object({
  BackoffLimit: z.int().exactOptional(),
  Command: z.string().exactOptional(),
  Completions: z.int().exactOptional(),
  Container: V1ContainerSchema.exactOptional(),
  Duration: z.string().exactOptional(),
  FailedReason: z.string().exactOptional(),
  FinishTime: z.string().exactOptional(),
  Id: z.string().exactOptional(),
  IsSystem: z.boolean().exactOptional(),
  Name: z.string().exactOptional(),
  Namespace: z.string().exactOptional(),
  PodName: z.string().exactOptional(),
  StartTime: z.string().exactOptional(),
  Status: z.string().exactOptional(),
})

export type KubernetesK8sJob = z.infer<typeof KubernetesK8sJobSchema>

export const KubernetesK8sCronJobSchema = z.object({
  Command: z.string().exactOptional(),
  Id: z.string().exactOptional(),
  IsSystem: z.boolean().exactOptional(),
  Jobs: z.array(KubernetesK8sJobSchema).exactOptional(),
  Name: z.string().exactOptional(),
  Namespace: z.string().exactOptional(),
  Schedule: z.string().exactOptional(),
  Suspend: z.boolean().exactOptional(),
  Timezone: z.string().exactOptional(),
})

export type KubernetesK8sCronJob = z.infer<typeof KubernetesK8sCronJobSchema>

export const KubernetesK8sCronJobDeleteRequestsSchema = z.record(z.string(), z.array(z.string()))

export type KubernetesK8sCronJobDeleteRequests = z.infer<
  typeof KubernetesK8sCronJobDeleteRequestsSchema
>

export const KubernetesK8sDashboardSchema = z.object({
  applicationsCount: z.int().exactOptional(),
  configMapsCount: z.int().exactOptional(),
  ingressesCount: z.int().exactOptional(),
  namespacesCount: z.int().exactOptional(),
  secretsCount: z.int().exactOptional(),
  servicesCount: z.int().exactOptional(),
  volumesCount: z.int().exactOptional(),
})

export type KubernetesK8sDashboard = z.infer<typeof KubernetesK8sDashboardSchema>

export const KubernetesK8sDeploymentPatchRequestSchema = z.object({
  annotations: z.record(z.string(), z.string()).exactOptional(),
  podAnnotations: z.record(z.string(), z.string()).exactOptional(),
})

export type KubernetesK8sDeploymentPatchRequest = z.infer<
  typeof KubernetesK8sDeploymentPatchRequestSchema
>

export const KubernetesK8sDeploymentRollbackRequestSchema = z.object({
  revision: z.int().exactOptional(),
})

export type KubernetesK8sDeploymentRollbackRequest = z.infer<
  typeof KubernetesK8sDeploymentRollbackRequestSchema
>

export const KubernetesK8sDeploymentScaleRequestSchema = z.object({
  replicas: z.int().exactOptional(),
})

export type KubernetesK8sDeploymentScaleRequest = z.infer<
  typeof KubernetesK8sDeploymentScaleRequestSchema
>

export const KubernetesK8sPodVolumeSchema = z.object({
  claimName: z.string().exactOptional(),
  name: z.string().exactOptional(),
})

export type KubernetesK8sPodVolume = z.infer<typeof KubernetesK8sPodVolumeSchema>

export const KubernetesK8sPodTemplateSchema = z.object({
  annotations: z.record(z.string(), z.string()).exactOptional(),
  containers: z.array(KubernetesK8sContainerSchema).exactOptional(),
  labels: z.record(z.string(), z.string()).exactOptional(),
  volumes: z.array(KubernetesK8sPodVolumeSchema).exactOptional(),
})

export type KubernetesK8sPodTemplate = z.infer<typeof KubernetesK8sPodTemplateSchema>

export const KubernetesK8sDeploymentWriteRequestSchema = z.object({
  annotations: z.record(z.string(), z.string()).exactOptional(),
  labels: z.record(z.string(), z.string()).exactOptional(),
  name: z.string().exactOptional(),
  pod: KubernetesK8sPodTemplateSchema.exactOptional(),
  replicas: z.int().exactOptional(),
  selector: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Selector matches the pods this deployment owns. It is immutable once the\ndeployment exists, so it is only read on create.',
    })
    .exactOptional(),
})

export type KubernetesK8sDeploymentWriteRequest = z.infer<
  typeof KubernetesK8sDeploymentWriteRequestSchema
>

export const KubernetesK8sEventInvolvedObjectSchema = z.object({
  kind: z.string().exactOptional(),
  name: z.string().exactOptional(),
  namespace: z.string().exactOptional(),
  uid: z.string().exactOptional(),
})

export type KubernetesK8sEventInvolvedObject = z.infer<
  typeof KubernetesK8sEventInvolvedObjectSchema
>

export const KubernetesK8sEventSchema = z.object({
  count: z.int().exactOptional(),
  eventTime: z.string().exactOptional(),
  firstTimestamp: z.string().exactOptional(),
  involvedObject: KubernetesK8sEventInvolvedObjectSchema.exactOptional(),
  kind: z.string().exactOptional(),
  lastTimestamp: z.string().exactOptional(),
  message: z.string().exactOptional(),
  name: z.string().exactOptional(),
  namespace: z.string().exactOptional(),
  reason: z.string().exactOptional(),
  type: z.string().exactOptional(),
  uid: z.string().exactOptional(),
})

export type KubernetesK8sEvent = z.infer<typeof KubernetesK8sEventSchema>

export const KubernetesK8sIngressClassSchema = z.object({
  Annotations: z.record(z.string(), z.string()).exactOptional(),
  Controller: z.string().exactOptional(),
  IsDefault: z.boolean().exactOptional(),
  Name: z.string().exactOptional(),
})

export type KubernetesK8sIngressClass = z.infer<typeof KubernetesK8sIngressClassSchema>

export const KubernetesK8sIngressControllerSchema = z.object({
  Availability: z.boolean().exactOptional(),
  ClassName: z.string().exactOptional(),
  Name: z.string().exactOptional(),
  New: z.boolean().exactOptional(),
  Type: z.string().exactOptional(),
  Used: z.boolean().exactOptional(),
})

export type KubernetesK8sIngressController = z.infer<typeof KubernetesK8sIngressControllerSchema>

export const KubernetesK8sIngressDeleteRequestsSchema = z.record(z.string(), z.array(z.string()))

export type KubernetesK8sIngressDeleteRequests = z.infer<
  typeof KubernetesK8sIngressDeleteRequestsSchema
>

export const KubernetesK8sIngressPathSchema = z.object({
  HasService: z.boolean().exactOptional(),
  Host: z.string().exactOptional(),
  IngressName: z.string().exactOptional(),
  Path: z.string().exactOptional(),
  PathType: z.string().exactOptional(),
  Port: z.int().exactOptional(),
  PortName: z.string().exactOptional(),
  ServiceName: z.string().exactOptional(),
})

export type KubernetesK8sIngressPath = z.infer<typeof KubernetesK8sIngressPathSchema>

export const KubernetesK8sIngressTLSSchema = z.object({
  Hosts: z.array(z.string()).exactOptional(),
  SecretName: z.string().exactOptional(),
})

export type KubernetesK8sIngressTLS = z.infer<typeof KubernetesK8sIngressTLSSchema>

export const KubernetesK8sIngressInfoSchema = z.object({
  Annotations: z.record(z.string(), z.string()).exactOptional(),
  ClassName: z.string().exactOptional(),
  CreationDate: z.string().exactOptional(),
  Hosts: z.array(z.string()).exactOptional(),
  Labels: z.record(z.string(), z.string()).exactOptional(),
  Name: z.string().exactOptional(),
  Namespace: z.string().exactOptional(),
  Paths: z.array(KubernetesK8sIngressPathSchema).exactOptional(),
  TLS: z.array(KubernetesK8sIngressTLSSchema).exactOptional(),
  Type: z.string().exactOptional(),
  UID: z.string().exactOptional(),
})

export type KubernetesK8sIngressInfo = z.infer<typeof KubernetesK8sIngressInfoSchema>

export const KubernetesK8sJobDeleteRequestsSchema = z.record(z.string(), z.array(z.string()))

export type KubernetesK8sJobDeleteRequests = z.infer<typeof KubernetesK8sJobDeleteRequestsSchema>

export const KubernetesK8sResourceQuotaSchema = z.object({
  cpu: z.string().exactOptional(),
  enabled: z.boolean().exactOptional(),
  memory: z.string().exactOptional(),
})

export type KubernetesK8sResourceQuota = z.infer<typeof KubernetesK8sResourceQuotaSchema>

export const KubernetesK8sNamespaceDetailsSchema = z.object({
  Annotations: z.record(z.string(), z.string()).exactOptional(),
  Name: z.string().exactOptional(),
  Owner: z.string().exactOptional(),
  ResourceQuota: KubernetesK8sResourceQuotaSchema.exactOptional(),
})

export type KubernetesK8sNamespaceDetails = z.infer<typeof KubernetesK8sNamespaceDetailsSchema>

export const KubernetesK8sPVCResizeRequestSchema = z.object({
  name: z.string().exactOptional(),
  namespace: z.string().exactOptional(),
  newSize: z.string().exactOptional(),
})

export type KubernetesK8sPVCResizeRequest = z.infer<typeof KubernetesK8sPVCResizeRequestSchema>

export const V1PersistentVolumeReclaimPolicySchema = z.enum(['Recycle', 'Delete', 'Retain'])

export type V1PersistentVolumeReclaimPolicy = z.infer<typeof V1PersistentVolumeReclaimPolicySchema>

export const KubernetesK8sPVReclaimPolicyRequestSchema = z.object({
  name: z.string().exactOptional(),
  reclaimPolicy: V1PersistentVolumeReclaimPolicySchema.exactOptional(),
})

export type KubernetesK8sPVReclaimPolicyRequest = z.infer<
  typeof KubernetesK8sPVReclaimPolicyRequestSchema
>

export const V1SecretReferenceSchema = z.object({
  name: z
    .string()
    .meta({
      description: 'name is unique within a namespace to reference a secret resource.\n+optional',
    })
    .exactOptional(),
  namespace: z
    .string()
    .meta({
      description:
        'namespace defines the space within which the secret name must be unique.\n+optional',
    })
    .exactOptional(),
})

export type V1SecretReference = z.infer<typeof V1SecretReferenceSchema>

export const V1CSIPersistentVolumeSourceSchema = z.object({
  controllerExpandSecretRef: V1SecretReferenceSchema.meta({
    description:
      'controllerExpandSecretRef is a reference to the secret object containing\nsensitive information to pass to the CSI driver to complete the CSI\nControllerExpandVolume call.\nThis field is optional, and may be empty if no secret is required. If the\nsecret object contains more than one secret, all secrets are passed.\n+optional',
  }).exactOptional(),
  controllerPublishSecretRef: V1SecretReferenceSchema.meta({
    description:
      'controllerPublishSecretRef is a reference to the secret object containing\nsensitive information to pass to the CSI driver to complete the CSI\nControllerPublishVolume and ControllerUnpublishVolume calls.\nThis field is optional, and may be empty if no secret is required. If the\nsecret object contains more than one secret, all secrets are passed.\n+optional',
  }).exactOptional(),
  driver: z
    .string()
    .meta({ description: 'driver is the name of the driver to use for this volume.\nRequired.' })
    .exactOptional(),
  fsType: z
    .string()
    .meta({
      description:
        'fsType to mount. Must be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs".\n+optional',
    })
    .exactOptional(),
  nodeExpandSecretRef: V1SecretReferenceSchema.meta({
    description:
      'nodeExpandSecretRef is a reference to the secret object containing\nsensitive information to pass to the CSI driver to complete the CSI\nNodeExpandVolume call.\nThis field is optional, may be omitted if no secret is required. If the\nsecret object contains more than one secret, all secrets are passed.\n+optional',
  }).exactOptional(),
  nodePublishSecretRef: V1SecretReferenceSchema.meta({
    description:
      'nodePublishSecretRef is a reference to the secret object containing\nsensitive information to pass to the CSI driver to complete the CSI\nNodePublishVolume and NodeUnpublishVolume calls.\nThis field is optional, and may be empty if no secret is required. If the\nsecret object contains more than one secret, all secrets are passed.\n+optional',
  }).exactOptional(),
  nodeStageSecretRef: V1SecretReferenceSchema.meta({
    description:
      'nodeStageSecretRef is a reference to the secret object containing sensitive\ninformation to pass to the CSI driver to complete the CSI NodeStageVolume\nand NodeStageVolume and NodeUnstageVolume calls.\nThis field is optional, and may be empty if no secret is required. If the\nsecret object contains more than one secret, all secrets are passed.\n+optional',
  }).exactOptional(),
  readOnly: z
    .boolean()
    .meta({
      description:
        'readOnly value to pass to ControllerPublishVolumeRequest.\nDefaults to false (read/write).\n+optional',
    })
    .exactOptional(),
  volumeAttributes: z
    .record(z.string(), z.string())
    .meta({ description: 'volumeAttributes of the volume to publish.\n+optional' })
    .exactOptional(),
  volumeHandle: z
    .string()
    .meta({
      description:
        'volumeHandle is the unique volume name returned by the CSI volume\nplugin’s CreateVolume to refer to the volume on all subsequent calls.\nRequired.',
    })
    .exactOptional(),
})

export type V1CSIPersistentVolumeSource = z.infer<typeof V1CSIPersistentVolumeSourceSchema>

export const V1PersistentVolumeAccessModeSchema = z.enum([
  'ReadWriteOnce',
  'ReadOnlyMany',
  'ReadWriteMany',
  'ReadWriteOncePod',
])

export type V1PersistentVolumeAccessMode = z.infer<typeof V1PersistentVolumeAccessModeSchema>

export const V1PersistentVolumePhaseSchema = z.enum([
  'Pending',
  'Available',
  'Bound',
  'Released',
  'Failed',
])

export type V1PersistentVolumePhase = z.infer<typeof V1PersistentVolumePhaseSchema>

export const V1PersistentVolumeModeSchema = z.enum(['Block', 'Filesystem'])

export type V1PersistentVolumeMode = z.infer<typeof V1PersistentVolumeModeSchema>

export const KubernetesK8sPersistentVolumeSchema = z.object({
  accessModes: z.array(z.string()).exactOptional(),
  annotations: z.record(z.string(), z.string()).exactOptional(),
  capacity: V1ResourceListSchema.exactOptional(),
  claimRef: K8sIoApiCoreV1ObjectReferenceSchema.exactOptional(),
  creationDate: z.string().exactOptional(),
  csi: V1CSIPersistentVolumeSourceSchema.exactOptional(),
  humanReadableAccessModes: z.array(V1PersistentVolumeAccessModeSchema).exactOptional(),
  labels: z.record(z.string(), z.string()).exactOptional(),
  name: z.string().exactOptional(),
  persistentVolumeReclaimPolicy: V1PersistentVolumeReclaimPolicySchema.exactOptional(),
  status: V1PersistentVolumePhaseSchema.exactOptional(),
  storageClassName: z.string().exactOptional(),
  volumeMode: V1PersistentVolumeModeSchema.exactOptional(),
})

export type KubernetesK8sPersistentVolume = z.infer<typeof KubernetesK8sPersistentVolumeSchema>

export const V1PersistentVolumeClaimPhaseSchema = z.enum(['Pending', 'Bound', 'Lost'])

export type V1PersistentVolumeClaimPhase = z.infer<typeof V1PersistentVolumeClaimPhaseSchema>

export const KubernetesK8sPersistentVolumeClaimSchema = z.object({
  accessModes: z.array(z.string()).exactOptional(),
  allowVolumeExpansion: z.boolean().exactOptional(),
  creationDate: z.string().exactOptional(),
  humanReadableAccessModes: z.array(V1PersistentVolumeAccessModeSchema).exactOptional(),
  id: z.string().exactOptional(),
  labels: z.record(z.string(), z.string()).exactOptional(),
  name: z.string().exactOptional(),
  namespace: z.string().exactOptional(),
  owningApplications: z.array(KubernetesK8sApplicationSchema).exactOptional(),
  phase: V1PersistentVolumeClaimPhaseSchema.exactOptional(),
  resourcesRequests: V1ResourceListSchema.exactOptional(),
  storage: z.int().exactOptional(),
  storageClass: z.string().exactOptional(),
  storageRequest: z.string().exactOptional(),
  volumeMode: V1PersistentVolumeModeSchema.exactOptional(),
  volumeName: z.string().exactOptional(),
})

export type KubernetesK8sPersistentVolumeClaim = z.infer<
  typeof KubernetesK8sPersistentVolumeClaimSchema
>

export const KubernetesK8sPersistentVolumeClaimCreateRequestSchema = z.object({
  accessModes: z.array(V1PersistentVolumeAccessModeSchema).exactOptional(),
  annotations: z.record(z.string(), z.string()).exactOptional(),
  labels: z.record(z.string(), z.string()).exactOptional(),
  name: z.string().exactOptional(),
  storage: z.string().exactOptional(),
  storageClass: z.string().exactOptional(),
  volumeMode: V1PersistentVolumeModeSchema.exactOptional(),
})

export type KubernetesK8sPersistentVolumeClaimCreateRequest = z.infer<
  typeof KubernetesK8sPersistentVolumeClaimCreateRequestSchema
>

export const KubernetesK8sRoleSchema = z.object({
  creationDate: z.string().exactOptional(),
  isSystem: z
    .boolean()
    .meta({
      description:
        'isSystem is true if prefixed with "system:" or exists in the kube-system namespace\nor is one of the portainer roles',
    })
    .exactOptional(),
  name: z.string().exactOptional(),
  namespace: z.string().exactOptional(),
  uid: z.string().exactOptional(),
})

export type KubernetesK8sRole = z.infer<typeof KubernetesK8sRoleSchema>

export const KubernetesK8sRoleBindingSchema = z.object({
  creationDate: z.string().exactOptional(),
  isSystem: z.boolean().exactOptional(),
  name: z.string().exactOptional(),
  namespace: z.string().exactOptional(),
  roleRef: V1RoleRefSchema.exactOptional(),
  subjects: z.array(K8sIoApiRbacV1SubjectSchema).exactOptional(),
  uid: z.string().exactOptional(),
})

export type KubernetesK8sRoleBinding = z.infer<typeof KubernetesK8sRoleBindingSchema>

export const KubernetesK8sRoleBindingDeleteRequestsSchema = z.record(
  z.string(),
  z.array(z.string()),
)

export type KubernetesK8sRoleBindingDeleteRequests = z.infer<
  typeof KubernetesK8sRoleBindingDeleteRequestsSchema
>

export const KubernetesK8sRoleDeleteRequestsSchema = z.record(z.string(), z.array(z.string()))

export type KubernetesK8sRoleDeleteRequests = z.infer<typeof KubernetesK8sRoleDeleteRequestsSchema>

export const KubernetesK8sSecretSchema = z.object({
  Annotations: z.record(z.string(), z.string()).exactOptional(),
  ConfigurationOwner: z.string().exactOptional(),
  ConfigurationOwnerId: z.string().exactOptional(),
  ConfigurationOwners: z.array(KubernetesK8sConfigurationOwnerResourceSchema).exactOptional(),
  CreationDate: z.string().exactOptional(),
  Data: z.record(z.string(), z.string()).exactOptional(),
  IsUsed: z.boolean().exactOptional(),
  Labels: z.record(z.string(), z.string()).exactOptional(),
  Name: z.string().exactOptional(),
  Namespace: z.string().exactOptional(),
  SecretType: z.string().exactOptional(),
  UID: z.string().exactOptional(),
})

export type KubernetesK8sSecret = z.infer<typeof KubernetesK8sSecretSchema>

export const KubernetesK8sSecretWriteRequestSchema = z.object({
  Annotations: z.record(z.string(), z.string()).exactOptional(),
  Data: z.record(z.string(), z.string()).exactOptional(),
  Labels: z.record(z.string(), z.string()).exactOptional(),
  Name: z.string().exactOptional(),
  SecretType: z.string().exactOptional(),
})

export type KubernetesK8sSecretWriteRequest = z.infer<typeof KubernetesK8sSecretWriteRequestSchema>

export const KubernetesK8sServiceAccountSchema = z.object({
  annotations: z.record(z.string(), z.string()).exactOptional(),
  automountServiceAccountToken: z.boolean().exactOptional(),
  creationDate: z.string().exactOptional(),
  imagePullSecrets: z.array(K8sIoApiCoreV1LocalObjectReferenceSchema).exactOptional(),
  isSystem: z.boolean().exactOptional(),
  labels: z.record(z.string(), z.string()).exactOptional(),
  name: z.string().exactOptional(),
  namespace: z.string().exactOptional(),
  uid: z.string().exactOptional(),
})

export type KubernetesK8sServiceAccount = z.infer<typeof KubernetesK8sServiceAccountSchema>

export const KubernetesK8sServiceAccountDeleteRequestsSchema = z.record(
  z.string(),
  z.array(z.string()),
)

export type KubernetesK8sServiceAccountDeleteRequests = z.infer<
  typeof KubernetesK8sServiceAccountDeleteRequestsSchema
>

export const KubernetesK8sServiceAccountImagePullSecretsUpdatePayloadSchema = z.object({
  secretNames: z.array(z.string()).exactOptional(),
})

export type KubernetesK8sServiceAccountImagePullSecretsUpdatePayload = z.infer<
  typeof KubernetesK8sServiceAccountImagePullSecretsUpdatePayloadSchema
>

export const KubernetesK8sServiceDeleteRequestsSchema = z.record(z.string(), z.array(z.string()))

export type KubernetesK8sServiceDeleteRequests = z.infer<
  typeof KubernetesK8sServiceDeleteRequestsSchema
>

export const KubernetesK8sServiceIngressSchema = z.object({
  Hostname: z.string().exactOptional(),
  IP: z.string().exactOptional(),
})

export type KubernetesK8sServiceIngress = z.infer<typeof KubernetesK8sServiceIngressSchema>

export const KubernetesK8sServicePortSchema = z.object({
  Name: z.string().exactOptional(),
  NodePort: z.int().exactOptional(),
  Port: z.int().exactOptional(),
  Protocol: z.string().exactOptional(),
  TargetPort: z.string().exactOptional(),
})

export type KubernetesK8sServicePort = z.infer<typeof KubernetesK8sServicePortSchema>

export const KubernetesK8sServiceInfoSchema = z.object({
  AllocateLoadBalancerNodePorts: z.boolean().exactOptional(),
  Annotations: z.record(z.string(), z.string()).exactOptional(),
  Applications: z
    .array(KubernetesK8sApplicationSchema)
    .meta({ description: 'serviceList screen' })
    .exactOptional(),
  ClusterIPs: z.array(z.string()).exactOptional(),
  CreationDate: z.string().exactOptional(),
  ExternalIPs: z.array(z.string()).exactOptional(),
  ExternalName: z.string().exactOptional(),
  IngressStatus: z.array(KubernetesK8sServiceIngressSchema).exactOptional(),
  Labels: z.record(z.string(), z.string()).exactOptional(),
  Name: z.string().exactOptional(),
  Namespace: z.string().exactOptional(),
  Ports: z.array(KubernetesK8sServicePortSchema).exactOptional(),
  Selector: z.record(z.string(), z.string()).exactOptional(),
  Type: z.string().exactOptional(),
  UID: z.string().exactOptional(),
})

export type KubernetesK8sServiceInfo = z.infer<typeof KubernetesK8sServiceInfoSchema>

export const KubernetesK8sStorageClassSchema = z.object({
  allowVolumeExpansion: z.boolean().exactOptional(),
  annotations: z.record(z.string(), z.string()).exactOptional(),
  creationDate: z.string().exactOptional(),
  isDefault: z.boolean().exactOptional(),
  labels: z.record(z.string(), z.string()).exactOptional(),
  mountOptions: z.array(z.string()).exactOptional(),
  name: z.string().exactOptional(),
  parameters: z.record(z.string(), z.string()).exactOptional(),
  provisioner: z.string().exactOptional(),
  reclaimPolicy: V1PersistentVolumeReclaimPolicySchema.exactOptional(),
})

export type KubernetesK8sStorageClass = z.infer<typeof KubernetesK8sStorageClassSchema>

export const KubernetesK8sVolumeDeleteRequestSchema = z.object({
  name: z.string().exactOptional(),
  namespace: z.string().exactOptional(),
})

export type KubernetesK8sVolumeDeleteRequest = z.infer<
  typeof KubernetesK8sVolumeDeleteRequestSchema
>

export const KubernetesK8sVolumeInfoSchema = z.object({
  persistentVolume: KubernetesK8sPersistentVolumeSchema.exactOptional(),
  persistentVolumeClaim: KubernetesK8sPersistentVolumeClaimSchema.exactOptional(),
  storageClass: KubernetesK8sStorageClassSchema.exactOptional(),
})

export type KubernetesK8sVolumeInfo = z.infer<typeof KubernetesK8sVolumeInfoSchema>

export const V1FieldsV1Schema = z.object({})

export type V1FieldsV1 = z.infer<typeof V1FieldsV1Schema>

export const V1ManagedFieldsOperationTypeSchema = z.enum(['Apply', 'Update'])

export type V1ManagedFieldsOperationType = z.infer<typeof V1ManagedFieldsOperationTypeSchema>

export const V1ManagedFieldsEntrySchema = z.object({
  apiVersion: z
    .string()
    .meta({
      description:
        'APIVersion defines the version of this resource that this field set\napplies to. The format is "group/version" just like the top-level\nAPIVersion field. It is necessary to track the version of a field\nset because it cannot be automatically converted.',
    })
    .exactOptional(),
  fieldsType: z
    .string()
    .meta({
      description:
        'FieldsType is the discriminator for the different fields format and version.\nThere is currently only one possible value: "FieldsV1"',
    })
    .exactOptional(),
  fieldsV1: V1FieldsV1Schema.meta({
    description:
      'FieldsV1 holds the first JSON version format as described in the "FieldsV1" type.\n+optional',
  }).exactOptional(),
  manager: z
    .string()
    .meta({ description: 'Manager is an identifier of the workflow managing these fields.' })
    .exactOptional(),
  operation: V1ManagedFieldsOperationTypeSchema.meta({
    description:
      "Operation is the type of operation which lead to this ManagedFieldsEntry being created.\nThe only valid values for this field are 'Apply' and 'Update'.",
  }).exactOptional(),
  subresource: z
    .string()
    .meta({
      description:
        'Subresource is the name of the subresource used to update that object, or\nempty string if the object was updated through the main resource. The\nvalue of this field is used to distinguish between managers, even if they\nshare the same name. For example, a status update will be distinct from a\nregular update using the same manager name.\nNote that the APIVersion field is not related to the Subresource field and\nit always corresponds to the version of the main resource.',
    })
    .exactOptional(),
  time: z
    .string()
    .meta({
      description:
        'Time is the timestamp of when the ManagedFields entry was added. The\ntimestamp will also be updated if a field is added, the manager\nchanges any of the owned fields value or removes a field. The\ntimestamp does not update when a field is removed from the entry\nbecause another manager took it over.\n+optional',
    })
    .exactOptional(),
})

export type V1ManagedFieldsEntry = z.infer<typeof V1ManagedFieldsEntrySchema>

export const V1OwnerReferenceSchema = z.object({
  apiVersion: z.string().meta({ description: 'API version of the referent.' }).exactOptional(),
  blockOwnerDeletion: z
    .boolean()
    .meta({
      description:
        'If true, AND if the owner has the "foregroundDeletion" finalizer, then\nthe owner cannot be deleted from the key-value store until this\nreference is removed.\nSee https://kubernetes.io/docs/concepts/architecture/garbage-collection/#foreground-deletion\nfor how the garbage collector interacts with this field and enforces the foreground deletion.\nDefaults to false.\nTo set this field, a user needs "delete" permission of the owner,\notherwise 422 (Unprocessable Entity) will be returned.\n+optional',
    })
    .exactOptional(),
  controller: z
    .boolean()
    .meta({ description: 'If true, this reference points to the managing controller.\n+optional' })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Kind of the referent.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
    })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'Name of the referent.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#names',
    })
    .exactOptional(),
  uid: z
    .string()
    .meta({
      description:
        'UID of the referent.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids',
    })
    .exactOptional(),
})

export type V1OwnerReference = z.infer<typeof V1OwnerReferenceSchema>

export const V1ObjectMetaSchema = z.object({
  annotations: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Annotations is an unstructured key value map stored with a resource that may be\nset by external tools to store and retrieve arbitrary metadata. They are not\nqueryable and should be preserved when modifying objects.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/annotations\n+optional',
    })
    .exactOptional(),
  creationTimestamp: z
    .string()
    .meta({
      description:
        'CreationTimestamp is a timestamp representing the server time when this object was\ncreated. It is not guaranteed to be set in happens-before order across separate operations.\nClients may not set this value. It is represented in RFC3339 form and is in UTC.\n\nPopulated by the system.\nRead-only.\nNull for lists.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional',
    })
    .exactOptional(),
  deletionGracePeriodSeconds: z
    .int()
    .meta({
      description:
        'Number of seconds allowed for this object to gracefully terminate before\nit will be removed from the system. Only set when deletionTimestamp is also set.\nMay only be shortened.\nRead-only.\n+optional',
    })
    .exactOptional(),
  deletionTimestamp: z
    .string()
    .meta({
      description:
        'DeletionTimestamp is RFC 3339 date and time at which this resource will be deleted. This\nfield is set by the server when a graceful deletion is requested by the user, and is not\ndirectly settable by a client. The resource is expected to be deleted (no longer visible\nfrom resource lists, and not reachable by name) after the time in this field, once the\nfinalizers list is empty. As long as the finalizers list contains items, deletion is blocked.\nOnce the deletionTimestamp is set, this value may not be unset or be set further into the\nfuture, although it may be shortened or the resource may be deleted prior to this time.\nFor example, a user may request that a pod is deleted in 30 seconds. The Kubelet will react\nby sending a graceful termination signal to the containers in the pod. After that 30 seconds,\nthe Kubelet will send a hard termination signal (SIGKILL) to the container and after cleanup,\nremove the pod from the API. In the presence of network partitions, this object may still\nexist after this timestamp, until an administrator or automated process can determine the\nresource is fully terminated.\nIf not set, graceful deletion of the object has not been requested.\n\nPopulated by the system when a graceful deletion is requested.\nRead-only.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional',
    })
    .exactOptional(),
  finalizers: z
    .array(z.string())
    .meta({
      description:
        'Must be empty before the object is deleted from the registry. Each entry\nis an identifier for the responsible component that will remove the entry\nfrom the list. If the deletionTimestamp of the object is non-nil, entries\nin this list can only be removed.\nFinalizers may be processed and removed in any order.  Order is NOT enforced\nbecause it introduces significant risk of stuck finalizers.\nfinalizers is a shared field, any actor with permission can reorder it.\nIf the finalizer list is processed in order, then this can lead to a situation\nin which the component responsible for the first finalizer in the list is\nwaiting for a signal (field value, external system, or other) produced by a\ncomponent responsible for a finalizer later in the list, resulting in a deadlock.\nWithout enforced ordering finalizers are free to order amongst themselves and\nare not vulnerable to ordering changes in the list.\n+optional\n+patchStrategy=merge\n+listType=set',
    })
    .exactOptional(),
  generateName: z
    .string()
    .meta({
      description:
        'GenerateName is an optional prefix, used by the server, to generate a unique\nname ONLY IF the Name field has not been provided.\nIf this field is used, the name returned to the client will be different\nthan the name passed. This value will also be combined with a unique suffix.\nThe provided value has the same validation rules as the Name field,\nand may be truncated by the length of the suffix required to make the value\nunique on the server.\n\nIf this field is specified and the generated name exists, the server will return a 409.\n\nApplied only if Name is not specified.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#idempotency\n+optional',
    })
    .exactOptional(),
  generation: z
    .int()
    .meta({
      description:
        'A sequence number representing a specific generation of the desired state.\nPopulated by the system. Read-only.\n+optional',
    })
    .exactOptional(),
  labels: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Map of string keys and values that can be used to organize and categorize\n(scope and select) objects. May match selectors of replication controllers\nand services.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels\n+optional',
    })
    .exactOptional(),
  managedFields: z
    .array(V1ManagedFieldsEntrySchema)
    .meta({
      description:
        "ManagedFields maps workflow-id and version to the set of fields\nthat are managed by that workflow. This is mostly for internal\nhousekeeping, and users typically shouldn't need to set or\nunderstand this field. A workflow can be the user's name, a\ncontroller's name, or the name of a specific apply path like\n\"ci-cd\". The set of fields is always in the version that the\nworkflow used when modifying the object.\n\n+optional\n+listType=atomic",
    })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'Name must be unique within a namespace. Is required when creating resources, although\nsome resources may allow a client to request the generation of an appropriate name\nautomatically. Name is primarily intended for creation idempotence and configuration\ndefinition.\nCannot be updated.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#names\n+optional',
    })
    .exactOptional(),
  namespace: z
    .string()
    .meta({
      description:
        'Namespace defines the space within which each name must be unique. An empty namespace is\nequivalent to the "default" namespace, but "default" is the canonical representation.\nNot all objects are required to be scoped to a namespace - the value of this field for\nthose objects will be empty.\n\nMust be a DNS_LABEL.\nCannot be updated.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces\n+optional',
    })
    .exactOptional(),
  ownerReferences: z
    .array(V1OwnerReferenceSchema)
    .meta({
      description:
        'List of objects depended by this object. If ALL objects in the list have\nbeen deleted, this object will be garbage collected. If this object is managed by a controller,\nthen an entry in this list will point to this controller, with the controller field set to true.\nThere cannot be more than one managing controller.\n+optional\n+patchMergeKey=uid\n+patchStrategy=merge\n+listType=map\n+listMapKey=uid',
    })
    .exactOptional(),
  resourceVersion: z
    .string()
    .meta({
      description:
        'An opaque value that represents the internal version of this object that can\nbe used by clients to determine when objects have changed. May be used for optimistic\nconcurrency, change detection, and the watch operation on a resource or set of resources.\nClients must treat these values as opaque and passed unmodified back to the server.\nThey may only be valid for a particular resource or set of resources.\n\nPopulated by the system.\nRead-only.\nValue must be treated as opaque by clients and .\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency\n+optional',
    })
    .exactOptional(),
  selfLink: z
    .string()
    .meta({
      description:
        'Deprecated: selfLink is a legacy read-only field that is no longer populated by the system.\n+optional',
    })
    .exactOptional(),
  uid: z
    .string()
    .meta({
      description:
        'UID is the unique in time and space value for this object. It is typically generated by\nthe server on successful creation of a resource and is not allowed to change on PUT\noperations.\n\nPopulated by the system.\nRead-only.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids\n+optional',
    })
    .exactOptional(),
})

export type V1ObjectMeta = z.infer<typeof V1ObjectMetaSchema>

export const V1FinalizerNameSchema = z.literal('kubernetes')

export type V1FinalizerName = z.infer<typeof V1FinalizerNameSchema>

export const V1NamespaceSpecSchema = z.object({
  finalizers: z
    .array(V1FinalizerNameSchema)
    .meta({
      description:
        'Finalizers is an opaque list of values that must be empty to permanently remove object from storage.\nMore info: https://kubernetes.io/docs/tasks/administer-cluster/namespaces/\n+optional\n+listType=atomic',
    })
    .exactOptional(),
})

export type V1NamespaceSpec = z.infer<typeof V1NamespaceSpecSchema>

export const V1NamespaceConditionTypeSchema = z.enum([
  'NamespaceDeletionDiscoveryFailure',
  'NamespaceDeletionContentFailure',
  'NamespaceDeletionGroupVersionParsingFailure',
  'NamespaceContentRemaining',
  'NamespaceFinalizersRemaining',
])

export type V1NamespaceConditionType = z.infer<typeof V1NamespaceConditionTypeSchema>

export const V1NamespaceConditionSchema = z.object({
  lastTransitionTime: z
    .string()
    .meta({
      description: 'Last time the condition transitioned from one status to another.\n+optional',
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'Human-readable message indicating details about last transition.\n+optional',
    })
    .exactOptional(),
  reason: z
    .string()
    .meta({
      description:
        "Unique, one-word, CamelCase reason for the condition's last transition.\n+optional",
    })
    .exactOptional(),
  status: K8sIoApiCoreV1ConditionStatusSchema.meta({
    description: 'Status of the condition, one of True, False, Unknown.',
  }).exactOptional(),
  type: V1NamespaceConditionTypeSchema.meta({
    description: 'Type of namespace controller condition.',
  }).exactOptional(),
})

export type V1NamespaceCondition = z.infer<typeof V1NamespaceConditionSchema>

export const V1NamespacePhaseSchema = z.enum(['Active', 'Terminating'])

export type V1NamespacePhase = z.infer<typeof V1NamespacePhaseSchema>

export const V1NamespaceStatusSchema = z.object({
  conditions: z
    .array(V1NamespaceConditionSchema)
    .meta({
      description:
        "Represents the latest available observations of a namespace's current state.\n+optional\n+patchMergeKey=type\n+patchStrategy=merge\n+listType=map\n+listMapKey=type",
    })
    .exactOptional(),
  phase: V1NamespacePhaseSchema.meta({
    description:
      'Phase is the current lifecycle phase of the namespace.\nMore info: https://kubernetes.io/docs/tasks/administer-cluster/namespaces/\n+optional',
  }).exactOptional(),
})

export type V1NamespaceStatus = z.infer<typeof V1NamespaceStatusSchema>

export const KubernetesKubernetesCreateNamespaceResponseSchema = z.object({
  apiVersion: z
    .string()
    .meta({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    })
    .exactOptional(),
  metadata: V1ObjectMetaSchema.meta({
    description:
      "Standard object's metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional",
  }).exactOptional(),
  spec: V1NamespaceSpecSchema.meta({
    description:
      'Spec defines the behavior of the Namespace.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
  }).exactOptional(),
  status: V1NamespaceStatusSchema.meta({
    description:
      'Status describes the current status of a Namespace.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
  }).exactOptional(),
})

export type KubernetesKubernetesCreateNamespaceResponse = z.infer<
  typeof KubernetesKubernetesCreateNamespaceResponseSchema
>

export const V1LabelSelectorOperatorSchema = z.enum(['In', 'NotIn', 'Exists', 'DoesNotExist'])

export type V1LabelSelectorOperator = z.infer<typeof V1LabelSelectorOperatorSchema>

export const V1LabelSelectorRequirementSchema = z.object({
  key: z
    .string()
    .meta({ description: 'key is the label key that the selector applies to.' })
    .exactOptional(),
  operator: V1LabelSelectorOperatorSchema.meta({
    description:
      "operator represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists and DoesNotExist.",
  }).exactOptional(),
  values: z
    .array(z.string())
    .meta({
      description:
        'values is an array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. This array is replaced during a strategic\nmerge patch.\n+optional\n+listType=atomic',
    })
    .exactOptional(),
})

export type V1LabelSelectorRequirement = z.infer<typeof V1LabelSelectorRequirementSchema>

export const V1LabelSelectorSchema = z.object({
  matchExpressions: z
    .array(V1LabelSelectorRequirementSchema)
    .meta({
      description:
        'matchExpressions is a list of label selector requirements. The requirements are ANDed.\n+optional\n+listType=atomic',
    })
    .exactOptional(),
  matchLabels: z
    .record(z.string(), z.string())
    .meta({
      description:
        'matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels\nmap is equivalent to an element of matchExpressions, whose key field is "key", the\noperator is "In", and the values array contains only "value". The requirements are ANDed.\n+optional',
    })
    .exactOptional(),
})

export type V1LabelSelector = z.infer<typeof V1LabelSelectorSchema>

export const V1RollingUpdateDeploymentSchema = z.object({
  maxSurge: IntstrIntOrStringSchema.meta({
    description:
      'The maximum number of pods that can be scheduled above the desired number of\npods.\nValue can be an absolute number (ex: 5) or a percentage of desired pods (ex: 10%).\nThis can not be 0 if MaxUnavailable is 0.\nAbsolute number is calculated from percentage by rounding up.\nDefaults to 25%.\nExample: when this is set to 30%, the new ReplicaSet can be scaled up immediately when\nthe rolling update starts, such that the total number of old and new pods do not exceed\n130% of desired pods. Once old pods have been killed,\nnew ReplicaSet can be scaled up further, ensuring that total number of pods running\nat any time during the update is at most 130% of desired pods.\n+optional',
  }).exactOptional(),
  maxUnavailable: IntstrIntOrStringSchema.meta({
    description:
      'The maximum number of pods that can be unavailable during the update.\nValue can be an absolute number (ex: 5) or a percentage of desired pods (ex: 10%).\nAbsolute number is calculated from percentage by rounding down.\nThis can not be 0 if MaxSurge is 0.\nDefaults to 25%.\nExample: when this is set to 30%, the old ReplicaSet can be scaled down to 70% of desired pods\nimmediately when the rolling update starts. Once new pods are ready, old ReplicaSet\ncan be scaled down further, followed by scaling up the new ReplicaSet, ensuring\nthat the total number of pods available at all times during the update is at\nleast 70% of desired pods.\n+optional',
  }).exactOptional(),
})

export type V1RollingUpdateDeployment = z.infer<typeof V1RollingUpdateDeploymentSchema>

export const V1DeploymentStrategyTypeSchema = z.enum(['Recreate', 'RollingUpdate'])

export type V1DeploymentStrategyType = z.infer<typeof V1DeploymentStrategyTypeSchema>

export const V1DeploymentStrategySchema = z.object({
  rollingUpdate: V1RollingUpdateDeploymentSchema.meta({
    description:
      'Rolling update config params. Present only if DeploymentStrategyType =\nRollingUpdate.\n---\nTODO: Update this to follow our convention for oneOf, whatever we decide it\nto be.\n+optional',
  }).exactOptional(),
  type: V1DeploymentStrategyTypeSchema.meta({
    description:
      'Type of deployment. Can be "Recreate" or "RollingUpdate". Default is RollingUpdate.\n+optional',
  }).exactOptional(),
})

export type V1DeploymentStrategy = z.infer<typeof V1DeploymentStrategySchema>

export const V1NodeSelectorOperatorSchema = z.enum([
  'In',
  'NotIn',
  'Exists',
  'DoesNotExist',
  'Gt',
  'Lt',
])

export type V1NodeSelectorOperator = z.infer<typeof V1NodeSelectorOperatorSchema>

export const V1NodeSelectorRequirementSchema = z.object({
  key: z
    .string()
    .meta({ description: 'The label key that the selector applies to.' })
    .exactOptional(),
  operator: V1NodeSelectorOperatorSchema.meta({
    description:
      "Represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists, DoesNotExist. Gt, and Lt.",
  }).exactOptional(),
  values: z
    .array(z.string())
    .meta({
      description:
        'An array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. If the operator is Gt or Lt, the values\narray must have a single element, which will be interpreted as an integer.\nThis array is replaced during a strategic merge patch.\n+optional\n+listType=atomic',
    })
    .exactOptional(),
})

export type V1NodeSelectorRequirement = z.infer<typeof V1NodeSelectorRequirementSchema>

export const V1NodeSelectorTermSchema = z.object({
  matchExpressions: z
    .array(V1NodeSelectorRequirementSchema)
    .meta({
      description:
        "A list of node selector requirements by node's labels.\n+optional\n+listType=atomic",
    })
    .exactOptional(),
  matchFields: z
    .array(V1NodeSelectorRequirementSchema)
    .meta({
      description:
        "A list of node selector requirements by node's fields.\n+optional\n+listType=atomic",
    })
    .exactOptional(),
})

export type V1NodeSelectorTerm = z.infer<typeof V1NodeSelectorTermSchema>

export const V1PreferredSchedulingTermSchema = z.object({
  preference: V1NodeSelectorTermSchema.meta({
    description: 'A node selector term, associated with the corresponding weight.',
  }).exactOptional(),
  weight: z
    .int()
    .meta({
      description:
        'Weight associated with matching the corresponding nodeSelectorTerm, in the range 1-100.',
    })
    .exactOptional(),
})

export type V1PreferredSchedulingTerm = z.infer<typeof V1PreferredSchedulingTermSchema>

export const V1NodeSelectorSchema = z.object({
  nodeSelectorTerms: z
    .array(V1NodeSelectorTermSchema)
    .meta({
      description: 'Required. A list of node selector terms. The terms are ORed.\n+listType=atomic',
    })
    .exactOptional(),
})

export type V1NodeSelector = z.infer<typeof V1NodeSelectorSchema>

export const V1NodeAffinitySchema = z.object({
  preferredDuringSchedulingIgnoredDuringExecution: z
    .array(V1PreferredSchedulingTermSchema)
    .meta({
      description:
        'The scheduler will prefer to schedule pods to nodes that satisfy\nthe affinity expressions specified by this field, but it may choose\na node that violates one or more of the expressions. The node that is\nmost preferred is the one with the greatest sum of weights, i.e.\nfor each node that meets all of the scheduling requirements (resource\nrequest, requiredDuringScheduling affinity expressions, etc.),\ncompute a sum by iterating through the elements of this field and adding\n"weight" to the sum if the node matches the corresponding matchExpressions; the\nnode(s) with the highest sum are the most preferred.\n+optional\n+listType=atomic',
    })
    .exactOptional(),
  requiredDuringSchedulingIgnoredDuringExecution: V1NodeSelectorSchema.meta({
    description:
      'If the affinity requirements specified by this field are not met at\nscheduling time, the pod will not be scheduled onto the node.\nIf the affinity requirements specified by this field cease to be met\nat some point during pod execution (e.g. due to an update), the system\nmay or may not try to eventually evict the pod from its node.\n+optional',
  }).exactOptional(),
})

export type V1NodeAffinity = z.infer<typeof V1NodeAffinitySchema>

export const V1PodAffinityTermSchema = z.object({
  labelSelector: V1LabelSelectorSchema.meta({
    description:
      "A label query over a set of resources, in this case pods.\nIf it's null, this PodAffinityTerm matches with no Pods.\n+optional",
  }).exactOptional(),
  matchLabelKeys: z
    .array(z.string())
    .meta({
      description:
        "MatchLabelKeys is a set of pod label keys to select which pods will\nbe taken into consideration. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are merged with `labelSelector` as `key in (value)`\nto select the group of existing pods which pods will be taken into consideration\nfor the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming\npod labels will be ignored. The default value is empty.\nThe same key is forbidden to exist in both matchLabelKeys and labelSelector.\nAlso, matchLabelKeys cannot be set when labelSelector isn't set.\n\n+listType=atomic\n+optional",
    })
    .exactOptional(),
  mismatchLabelKeys: z
    .array(z.string())
    .meta({
      description:
        "MismatchLabelKeys is a set of pod label keys to select which pods will\nbe taken into consideration. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are merged with `labelSelector` as `key notin (value)`\nto select the group of existing pods which pods will be taken into consideration\nfor the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming\npod labels will be ignored. The default value is empty.\nThe same key is forbidden to exist in both mismatchLabelKeys and labelSelector.\nAlso, mismatchLabelKeys cannot be set when labelSelector isn't set.\n\n+listType=atomic\n+optional",
    })
    .exactOptional(),
  namespaceSelector: V1LabelSelectorSchema.meta({
    description:
      'A label query over the set of namespaces that the term applies to.\nThe term is applied to the union of the namespaces selected by this field\nand the ones listed in the namespaces field.\nnull selector and null or empty namespaces list means "this pod\'s namespace".\nAn empty selector ({}) matches all namespaces.\n+optional',
  }).exactOptional(),
  namespaces: z
    .array(z.string())
    .meta({
      description:
        'namespaces specifies a static list of namespace names that the term applies to.\nThe term is applied to the union of the namespaces listed in this field\nand the ones selected by namespaceSelector.\nnull or empty namespaces list and null namespaceSelector means "this pod\'s namespace".\n+optional\n+listType=atomic',
    })
    .exactOptional(),
  topologyKey: z
    .string()
    .meta({
      description:
        'This pod should be co-located (affinity) or not co-located (anti-affinity) with the pods matching\nthe labelSelector in the specified namespaces, where co-located is defined as running on a node\nwhose value of the label with key topologyKey matches that of any node on which any of the\nselected pods is running.\nEmpty topologyKey is not allowed.',
    })
    .exactOptional(),
})

export type V1PodAffinityTerm = z.infer<typeof V1PodAffinityTermSchema>

export const V1WeightedPodAffinityTermSchema = z.object({
  podAffinityTerm: V1PodAffinityTermSchema.meta({
    description: 'Required. A pod affinity term, associated with the corresponding weight.',
  }).exactOptional(),
  weight: z
    .int()
    .meta({
      description:
        'weight associated with matching the corresponding podAffinityTerm,\nin the range 1-100.',
    })
    .exactOptional(),
})

export type V1WeightedPodAffinityTerm = z.infer<typeof V1WeightedPodAffinityTermSchema>

export const V1PodAffinitySchema = z.object({
  preferredDuringSchedulingIgnoredDuringExecution: z
    .array(V1WeightedPodAffinityTermSchema)
    .meta({
      description:
        'The scheduler will prefer to schedule pods to nodes that satisfy\nthe affinity expressions specified by this field, but it may choose\na node that violates one or more of the expressions. The node that is\nmost preferred is the one with the greatest sum of weights, i.e.\nfor each node that meets all of the scheduling requirements (resource\nrequest, requiredDuringScheduling affinity expressions, etc.),\ncompute a sum by iterating through the elements of this field and adding\n"weight" to the sum if the node has pods which matches the corresponding podAffinityTerm; the\nnode(s) with the highest sum are the most preferred.\n+optional\n+listType=atomic',
    })
    .exactOptional(),
  requiredDuringSchedulingIgnoredDuringExecution: z
    .array(V1PodAffinityTermSchema)
    .meta({
      description:
        'If the affinity requirements specified by this field are not met at\nscheduling time, the pod will not be scheduled onto the node.\nIf the affinity requirements specified by this field cease to be met\nat some point during pod execution (e.g. due to a pod label update), the\nsystem may or may not try to eventually evict the pod from its node.\nWhen there are multiple elements, the lists of nodes corresponding to each\npodAffinityTerm are intersected, i.e. all terms must be satisfied.\n+optional\n+listType=atomic',
    })
    .exactOptional(),
})

export type V1PodAffinity = z.infer<typeof V1PodAffinitySchema>

export const V1PodAntiAffinitySchema = z.object({
  preferredDuringSchedulingIgnoredDuringExecution: z
    .array(V1WeightedPodAffinityTermSchema)
    .meta({
      description:
        'The scheduler will prefer to schedule pods to nodes that satisfy\nthe anti-affinity expressions specified by this field, but it may choose\na node that violates one or more of the expressions. The node that is\nmost preferred is the one with the greatest sum of weights, i.e.\nfor each node that meets all of the scheduling requirements (resource\nrequest, requiredDuringScheduling anti-affinity expressions, etc.),\ncompute a sum by iterating through the elements of this field and subtracting\n"weight" from the sum if the node has pods which matches the corresponding podAffinityTerm; the\nnode(s) with the highest sum are the most preferred.\n+optional\n+listType=atomic',
    })
    .exactOptional(),
  requiredDuringSchedulingIgnoredDuringExecution: z
    .array(V1PodAffinityTermSchema)
    .meta({
      description:
        'If the anti-affinity requirements specified by this field are not met at\nscheduling time, the pod will not be scheduled onto the node.\nIf the anti-affinity requirements specified by this field cease to be met\nat some point during pod execution (e.g. due to a pod label update), the\nsystem may or may not try to eventually evict the pod from its node.\nWhen there are multiple elements, the lists of nodes corresponding to each\npodAffinityTerm are intersected, i.e. all terms must be satisfied.\n+optional\n+listType=atomic',
    })
    .exactOptional(),
})

export type V1PodAntiAffinity = z.infer<typeof V1PodAntiAffinitySchema>

export const V1AffinitySchema = z.object({
  nodeAffinity: V1NodeAffinitySchema.meta({
    description: 'Describes node affinity scheduling rules for the pod.\n+optional',
  }).exactOptional(),
  podAffinity: V1PodAffinitySchema.meta({
    description:
      'Describes pod affinity scheduling rules (e.g. co-locate this pod in the same node, zone, etc. as some other pod(s)).\n+optional',
  }).exactOptional(),
  podAntiAffinity: V1PodAntiAffinitySchema.meta({
    description:
      'Describes pod anti-affinity scheduling rules (e.g. avoid putting this pod in the same node, zone, etc. as some other pod(s)).\n+optional',
  }).exactOptional(),
})

export type V1Affinity = z.infer<typeof V1AffinitySchema>

export const V1PodDNSConfigOptionSchema = z.object({
  name: z
    .string()
    .meta({ description: "Name is this DNS resolver option's name.\nRequired." })
    .exactOptional(),
  value: z
    .string()
    .meta({ description: "Value is this DNS resolver option's value.\n+optional" })
    .exactOptional(),
})

export type V1PodDNSConfigOption = z.infer<typeof V1PodDNSConfigOptionSchema>

export const V1PodDNSConfigSchema = z.object({
  nameservers: z
    .array(z.string())
    .meta({
      description:
        'A list of DNS name server IP addresses.\nThis will be appended to the base nameservers generated from DNSPolicy.\nDuplicated nameservers will be removed.\n+optional\n+listType=atomic',
    })
    .exactOptional(),
  options: z
    .array(V1PodDNSConfigOptionSchema)
    .meta({
      description:
        'A list of DNS resolver options.\nThis will be merged with the base options generated from DNSPolicy.\nDuplicated entries will be removed. Resolution options given in Options\nwill override those that appear in the base DNSPolicy.\n+optional\n+listType=atomic',
    })
    .exactOptional(),
  searches: z
    .array(z.string())
    .meta({
      description:
        'A list of DNS search domains for host-name lookup.\nThis will be appended to the base search paths generated from DNSPolicy.\nDuplicated search paths will be removed.\n+optional\n+listType=atomic',
    })
    .exactOptional(),
})

export type V1PodDNSConfig = z.infer<typeof V1PodDNSConfigSchema>

export const V1DNSPolicySchema = z.enum([
  'ClusterFirstWithHostNet',
  'ClusterFirst',
  'Default',
  'None',
])

export type V1DNSPolicy = z.infer<typeof V1DNSPolicySchema>

export const V1EphemeralContainerSchema = z.object({
  args: z
    .array(z.string())
    .meta({
      description:
        'Arguments to the entrypoint.\nThe image\'s CMD is used if this is not provided.\nVariable references $(VAR_NAME) are expanded using the container\'s environment. If a variable\ncannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced\nto a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will\nproduce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless\nof whether the variable exists or not. Cannot be updated.\nMore info: https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#running-a-command-in-a-shell\n+optional\n+listType=atomic',
    })
    .exactOptional(),
  command: z
    .array(z.string())
    .meta({
      description:
        'Entrypoint array. Not executed within a shell.\nThe image\'s ENTRYPOINT is used if this is not provided.\nVariable references $(VAR_NAME) are expanded using the container\'s environment. If a variable\ncannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced\nto a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will\nproduce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless\nof whether the variable exists or not. Cannot be updated.\nMore info: https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#running-a-command-in-a-shell\n+optional\n+listType=atomic',
    })
    .exactOptional(),
  env: z
    .array(V1EnvVarSchema)
    .meta({
      description:
        'List of environment variables to set in the container.\nCannot be updated.\n+optional\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name',
    })
    .exactOptional(),
  envFrom: z
    .array(V1EnvFromSourceSchema)
    .meta({
      description:
        "List of sources to populate environment variables in the container.\nThe keys defined within a source may consist of any printable ASCII characters except '='.\nWhen a key exists in multiple\nsources, the value associated with the last source will take precedence.\nValues defined by an Env with a duplicate key will take precedence.\nCannot be updated.\n+optional\n+listType=atomic",
    })
    .exactOptional(),
  image: z
    .string()
    .meta({
      description:
        'Container image name.\nMore info: https://kubernetes.io/docs/concepts/containers/images',
    })
    .exactOptional(),
  imagePullPolicy: V1PullPolicySchema.meta({
    description:
      'Image pull policy.\nOne of Always, Never, IfNotPresent.\nDefaults to Always if :latest tag is specified, or IfNotPresent otherwise.\nCannot be updated.\nMore info: https://kubernetes.io/docs/concepts/containers/images#updating-images\n+optional',
  }).exactOptional(),
  lifecycle: V1LifecycleSchema.meta({
    description: 'Lifecycle is not allowed for ephemeral containers.\n+optional',
  }).exactOptional(),
  livenessProbe: V1ProbeSchema.meta({
    description: 'Probes are not allowed for ephemeral containers.\n+optional',
  }).exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'Name of the ephemeral container specified as a DNS_LABEL.\nThis name must be unique among all containers, init containers and ephemeral containers.',
    })
    .exactOptional(),
  ports: z
    .array(V1ContainerPortSchema)
    .meta({
      description:
        'Ports are not allowed for ephemeral containers.\n+optional\n+patchMergeKey=containerPort\n+patchStrategy=merge\n+listType=map\n+listMapKey=containerPort\n+listMapKey=protocol',
    })
    .exactOptional(),
  readinessProbe: V1ProbeSchema.meta({
    description: 'Probes are not allowed for ephemeral containers.\n+optional',
  }).exactOptional(),
  resizePolicy: z
    .array(V1ContainerResizePolicySchema)
    .meta({
      description:
        'Resources resize policy for the container.\n+featureGate=InPlacePodVerticalScaling\n+optional\n+listType=atomic',
    })
    .exactOptional(),
  resources: V1ResourceRequirementsSchema.meta({
    description:
      'Resources are not allowed for ephemeral containers. Ephemeral containers use spare resources\nalready allocated to the pod.\n+optional',
  }).exactOptional(),
  restartPolicy: V1ContainerRestartPolicySchema.meta({
    description:
      'Restart policy for the container to manage the restart behavior of each\ncontainer within a pod.\nYou cannot set this field on ephemeral containers.\n+optional',
  }).exactOptional(),
  restartPolicyRules: z
    .array(V1ContainerRestartRuleSchema)
    .meta({
      description:
        'Represents a list of rules to be checked to determine if the\ncontainer should be restarted on exit. You cannot set this field on\nephemeral containers.\n+featureGate=ContainerRestartRules\n+optional\n+listType=atomic',
    })
    .exactOptional(),
  securityContext: V1SecurityContextSchema.meta({
    description:
      'Optional: SecurityContext defines the security options the ephemeral container should be run with.\nIf set, the fields of SecurityContext override the equivalent fields of PodSecurityContext.\n+optional',
  }).exactOptional(),
  startupProbe: V1ProbeSchema.meta({
    description: 'Probes are not allowed for ephemeral containers.\n+optional',
  }).exactOptional(),
  stdin: z
    .boolean()
    .meta({
      description:
        'Whether this container should allocate a buffer for stdin in the container runtime. If this\nis not set, reads from stdin in the container will always result in EOF.\nDefault is false.\n+optional',
    })
    .exactOptional(),
  stdinOnce: z
    .boolean()
    .meta({
      description:
        'Whether the container runtime should close the stdin channel after it has been opened by\na single attach. When stdin is true the stdin stream will remain open across multiple attach\nsessions. If stdinOnce is set to true, stdin is opened on container start, is empty until the\nfirst client attaches to stdin, and then remains open and accepts data until the client disconnects,\nat which time stdin is closed and remains closed until the container is restarted. If this\nflag is false, a container processes that reads from stdin will never receive an EOF.\nDefault is false\n+optional',
    })
    .exactOptional(),
  targetContainerName: z
    .string()
    .meta({
      description:
        'If set, the name of the container from PodSpec that this ephemeral container targets.\nThe ephemeral container will be run in the namespaces (IPC, PID, etc) of this container.\nIf not set then the ephemeral container uses the namespaces configured in the Pod spec.\n\nThe container runtime must implement support for this feature. If the runtime does not\nsupport namespace targeting then the result of setting this field is undefined.\n+optional',
    })
    .exactOptional(),
  terminationMessagePath: z
    .string()
    .meta({
      description:
        "Optional: Path at which the file to which the container's termination message\nwill be written is mounted into the container's filesystem.\nMessage written is intended to be brief final status, such as an assertion failure message.\nWill be truncated by the node if greater than 4096 bytes. The total message length across\nall containers will be limited to 12kb.\nDefaults to /dev/termination-log.\nCannot be updated.\n+optional",
    })
    .exactOptional(),
  terminationMessagePolicy: V1TerminationMessagePolicySchema.meta({
    description:
      'Indicate how the termination message should be populated. File will use the contents of\nterminationMessagePath to populate the container status message on both success and failure.\nFallbackToLogsOnError will use the last chunk of container log output if the termination\nmessage file is empty and the container exited with an error.\nThe log output is limited to 2048 bytes or 80 lines, whichever is smaller.\nDefaults to File.\nCannot be updated.\n+optional',
  }).exactOptional(),
  tty: z
    .boolean()
    .meta({
      description:
        "Whether this container should allocate a TTY for itself, also requires 'stdin' to be true.\nDefault is false.\n+optional",
    })
    .exactOptional(),
  volumeDevices: z
    .array(V1VolumeDeviceSchema)
    .meta({
      description:
        'volumeDevices is the list of block devices to be used by the container.\n+patchMergeKey=devicePath\n+patchStrategy=merge\n+listType=map\n+listMapKey=devicePath\n+optional',
    })
    .exactOptional(),
  volumeMounts: z
    .array(V1VolumeMountSchema)
    .meta({
      description:
        "Pod volumes to mount into the container's filesystem. Subpath mounts are not allowed for ephemeral containers.\nCannot be updated.\n+optional\n+patchMergeKey=mountPath\n+patchStrategy=merge\n+listType=map\n+listMapKey=mountPath",
    })
    .exactOptional(),
  workingDir: z
    .string()
    .meta({
      description:
        "Container's working directory.\nIf not specified, the container runtime's default will be used, which\nmight be configured in the container image.\nCannot be updated.\n+optional",
    })
    .exactOptional(),
})

export type V1EphemeralContainer = z.infer<typeof V1EphemeralContainerSchema>

export const V1HostAliasSchema = z.object({
  hostnames: z
    .array(z.string())
    .meta({ description: 'Hostnames for the above IP address.\n+listType=atomic' })
    .exactOptional(),
  ip: z
    .string()
    .meta({ description: 'IP address of the host file entry.\n+required' })
    .exactOptional(),
})

export type V1HostAlias = z.infer<typeof V1HostAliasSchema>

export const V1OSNameSchema = z.enum(['linux', 'windows'])

export type V1OSName = z.infer<typeof V1OSNameSchema>

export const V1PodOSSchema = z.object({
  name: V1OSNameSchema.meta({
    description:
      'Name is the name of the operating system. The currently supported values are linux and windows.\nAdditional value may be defined in future and can be one of:\nhttps://github.com/opencontainers/runtime-spec/blob/master/config.md#platform-specific-configuration\nClients should expect to handle additional values and treat unrecognized values in this field as os: null',
  }).exactOptional(),
})

export type V1PodOS = z.infer<typeof V1PodOSSchema>

export const V1PreemptionPolicySchema = z.enum(['PreemptLowerPriority', 'Never'])

export type V1PreemptionPolicy = z.infer<typeof V1PreemptionPolicySchema>

export const V1PodConditionTypeSchema = z.enum([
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

export type V1PodConditionType = z.infer<typeof V1PodConditionTypeSchema>

export const V1PodReadinessGateSchema = z.object({
  conditionType: V1PodConditionTypeSchema.meta({
    description:
      "ConditionType refers to a condition in the pod's condition list with matching type.",
  }).exactOptional(),
})

export type V1PodReadinessGate = z.infer<typeof V1PodReadinessGateSchema>

export const V1PodResourceClaimSchema = z.object({
  name: z
    .string()
    .meta({
      description:
        'Name uniquely identifies this resource claim inside the pod.\nThis must be a DNS_LABEL.',
    })
    .exactOptional(),
  resourceClaimName: z
    .string()
    .meta({
      description:
        'ResourceClaimName is the name of a ResourceClaim object in the same\nnamespace as this pod.\n\nExactly one of ResourceClaimName and ResourceClaimTemplateName must\nbe set.',
    })
    .exactOptional(),
  resourceClaimTemplateName: z
    .string()
    .meta({
      description:
        'ResourceClaimTemplateName is the name of a ResourceClaimTemplate\nobject in the same namespace as this pod.\n\nThe template will be used to create a new ResourceClaim, which will\nbe bound to this pod. When this pod is deleted, the ResourceClaim\nwill also be deleted. The pod name and resource name, along with a\ngenerated component, will be used to form a unique name for the\nResourceClaim, which will be recorded in pod.status.resourceClaimStatuses.\n\nThis field is immutable and no changes will be made to the\ncorresponding ResourceClaim by the control plane after creating the\nResourceClaim.\n\nExactly one of ResourceClaimName and ResourceClaimTemplateName must\nbe set.',
    })
    .exactOptional(),
})

export type V1PodResourceClaim = z.infer<typeof V1PodResourceClaimSchema>

export const V1RestartPolicySchema = z.enum(['Always', 'OnFailure', 'Never'])

export type V1RestartPolicy = z.infer<typeof V1RestartPolicySchema>

export const V1PodSchedulingGateSchema = z.object({
  name: z
    .string()
    .meta({
      description:
        'Name of the scheduling gate.\nEach scheduling gate must have a unique name field.',
    })
    .exactOptional(),
})

export type V1PodSchedulingGate = z.infer<typeof V1PodSchedulingGateSchema>

export const V1PodFSGroupChangePolicySchema = z.enum(['OnRootMismatch', 'Always'])

export type V1PodFSGroupChangePolicy = z.infer<typeof V1PodFSGroupChangePolicySchema>

export const V1PodSELinuxChangePolicySchema = z.enum(['Recursive', 'MountOption'])

export type V1PodSELinuxChangePolicy = z.infer<typeof V1PodSELinuxChangePolicySchema>

export const V1SupplementalGroupsPolicySchema = z.enum(['Merge', 'Strict'])

export type V1SupplementalGroupsPolicy = z.infer<typeof V1SupplementalGroupsPolicySchema>

export const V1SysctlSchema = z.object({
  name: z.string().meta({ description: 'Name of a property to set' }).exactOptional(),
  value: z.string().meta({ description: 'Value of a property to set' }).exactOptional(),
})

export type V1Sysctl = z.infer<typeof V1SysctlSchema>

export const V1PodSecurityContextSchema = z.object({
  appArmorProfile: V1AppArmorProfileSchema.meta({
    description:
      'appArmorProfile is the AppArmor options to use by the containers in this pod.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
  }).exactOptional(),
  fsGroup: z
    .int()
    .meta({
      description:
        "A special supplemental group that applies to all containers in a pod.\nSome volume types allow the Kubelet to change the ownership of that volume\nto be owned by the pod:\n\n1. The owning GID will be the FSGroup\n2. The setgid bit is set (new files created in the volume will be owned by FSGroup)\n3. The permission bits are OR'd with rw-rw----\n\nIf unset, the Kubelet will not modify the ownership and permissions of any volume.\nNote that this field cannot be set when spec.os.name is windows.\n+optional",
    })
    .exactOptional(),
  fsGroupChangePolicy: V1PodFSGroupChangePolicySchema.meta({
    description:
      'fsGroupChangePolicy defines behavior of changing ownership and permission of the volume\nbefore being exposed inside Pod. This field will only apply to\nvolume types which support fsGroup based ownership(and permissions).\nIt will have no effect on ephemeral volume types such as: secret, configmaps\nand emptydir.\nValid values are "OnRootMismatch" and "Always". If not specified, "Always" is used.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
  }).exactOptional(),
  runAsGroup: z
    .int()
    .meta({
      description:
        'The GID to run the entrypoint of the container process.\nUses runtime default if unset.\nMay also be set in SecurityContext.  If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence\nfor that container.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
    })
    .exactOptional(),
  runAsNonRoot: z
    .boolean()
    .meta({
      description:
        'Indicates that the container must run as a non-root user.\nIf true, the Kubelet will validate the image at runtime to ensure that it\ndoes not run as UID 0 (root) and fail to start the container if it does.\nIf unset or false, no such validation will be performed.\nMay also be set in SecurityContext.  If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence.\n+optional',
    })
    .exactOptional(),
  runAsUser: z
    .int()
    .meta({
      description:
        'The UID to run the entrypoint of the container process.\nDefaults to user specified in image metadata if unspecified.\nMay also be set in SecurityContext.  If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence\nfor that container.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
    })
    .exactOptional(),
  seLinuxChangePolicy: V1PodSELinuxChangePolicySchema.meta({
    description:
      'seLinuxChangePolicy defines how the container\'s SELinux label is applied to all volumes used by the Pod.\nIt has no effect on nodes that do not support SELinux or to volumes does not support SELinux.\nValid values are "MountOption" and "Recursive".\n\n"Recursive" means relabeling of all files on all Pod volumes by the container runtime.\nThis may be slow for large volumes, but allows mixing privileged and unprivileged Pods sharing the same volume on the same node.\n\n"MountOption" mounts all eligible Pod volumes with `-o context` mount option.\nThis requires all Pods that share the same volume to use the same SELinux label.\nIt is not possible to share the same volume among privileged and unprivileged Pods.\nEligible volumes are in-tree FibreChannel and iSCSI volumes, and all CSI volumes\nwhose CSI driver announces SELinux support by setting spec.seLinuxMount: true in their\nCSIDriver instance. Other volumes are always re-labelled recursively.\n"MountOption" value is allowed only when SELinuxMount feature gate is enabled.\n\nIf not specified and SELinuxMount feature gate is enabled, "MountOption" is used.\nIf not specified and SELinuxMount feature gate is disabled, "MountOption" is used for ReadWriteOncePod volumes\nand "Recursive" for all other volumes.\n\nThis field affects only Pods that have SELinux label set, either in PodSecurityContext or in SecurityContext of all containers.\n\nAll Pods that use the same volume should use the same seLinuxChangePolicy, otherwise some pods can get stuck in ContainerCreating state.\nNote that this field cannot be set when spec.os.name is windows.\n+featureGate=SELinuxChangePolicy\n+optional',
  }).exactOptional(),
  seLinuxOptions: V1SELinuxOptionsSchema.meta({
    description:
      'The SELinux context to be applied to all containers.\nIf unspecified, the container runtime will allocate a random SELinux context for each\ncontainer.  May also be set in SecurityContext.  If set in\nboth SecurityContext and PodSecurityContext, the value specified in SecurityContext\ntakes precedence for that container.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
  }).exactOptional(),
  seccompProfile: V1SeccompProfileSchema.meta({
    description:
      'The seccomp options to use by the containers in this pod.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
  }).exactOptional(),
  supplementalGroups: z
    .array(z.int())
    .meta({
      description:
        "A list of groups applied to the first process run in each container, in\naddition to the container's primary GID and fsGroup (if specified).  If\nthe SupplementalGroupsPolicy feature is enabled, the\nsupplementalGroupsPolicy field determines whether these are in addition\nto or instead of any group memberships defined in the container image.\nIf unspecified, no additional groups are added, though group memberships\ndefined in the container image may still be used, depending on the\nsupplementalGroupsPolicy field.\nNote that this field cannot be set when spec.os.name is windows.\n+optional\n+listType=atomic",
    })
    .exactOptional(),
  supplementalGroupsPolicy: V1SupplementalGroupsPolicySchema.meta({
    description:
      'Defines how supplemental groups of the first container processes are calculated.\nValid values are "Merge" and "Strict". If not specified, "Merge" is used.\n(Alpha) Using the field requires the SupplementalGroupsPolicy feature gate to be enabled\nand the container runtime must implement support for this feature.\nNote that this field cannot be set when spec.os.name is windows.\nTODO: update the default value to "Merge" when spec.os.name is not windows in v1.34\n+featureGate=SupplementalGroupsPolicy\n+optional',
  }).exactOptional(),
  sysctls: z
    .array(V1SysctlSchema)
    .meta({
      description:
        'Sysctls hold a list of namespaced sysctls used for the pod. Pods with unsupported\nsysctls (by the container runtime) might fail to launch.\nNote that this field cannot be set when spec.os.name is windows.\n+optional\n+listType=atomic',
    })
    .exactOptional(),
  windowsOptions: V1WindowsSecurityContextOptionsSchema.meta({
    description:
      "The Windows specific settings applied to all containers.\nIf unspecified, the options within a container's SecurityContext will be used.\nIf set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence.\nNote that this field cannot be set when spec.os.name is linux.\n+optional",
  }).exactOptional(),
})

export type V1PodSecurityContext = z.infer<typeof V1PodSecurityContextSchema>

export const V1TaintEffectSchema = z.enum(['NoSchedule', 'PreferNoSchedule', 'NoExecute'])

export type V1TaintEffect = z.infer<typeof V1TaintEffectSchema>

export const V1TolerationOperatorSchema = z.enum(['Exists', 'Equal', 'Lt', 'Gt'])

export type V1TolerationOperator = z.infer<typeof V1TolerationOperatorSchema>

export const V1TolerationSchema = z.object({
  effect: V1TaintEffectSchema.meta({
    description:
      'Effect indicates the taint effect to match. Empty means match all taint effects.\nWhen specified, allowed values are NoSchedule, PreferNoSchedule and NoExecute.\n+optional',
  }).exactOptional(),
  key: z
    .string()
    .meta({
      description:
        'Key is the taint key that the toleration applies to. Empty means match all taint keys.\nIf the key is empty, operator must be Exists; this combination means to match all values and all keys.\n+optional',
    })
    .exactOptional(),
  operator: V1TolerationOperatorSchema.meta({
    description:
      "Operator represents a key's relationship to the value.\nValid operators are Exists, Equal, Lt, and Gt. Defaults to Equal.\nExists is equivalent to wildcard for value, so that a pod can\ntolerate all taints of a particular category.\nLt and Gt perform numeric comparisons (requires feature gate TaintTolerationComparisonOperators).\n+optional",
  }).exactOptional(),
  tolerationSeconds: z
    .int()
    .meta({
      description:
        'TolerationSeconds represents the period of time the toleration (which must be\nof effect NoExecute, otherwise this field is ignored) tolerates the taint. By default,\nit is not set, which means tolerate the taint forever (do not evict). Zero and\nnegative values will be treated as 0 (evict immediately) by the system.\n+optional',
    })
    .exactOptional(),
  value: z
    .string()
    .meta({
      description:
        'Value is the taint value the toleration matches to.\nIf the operator is Exists, the value should be empty, otherwise just a regular string.\n+optional',
    })
    .exactOptional(),
})

export type V1Toleration = z.infer<typeof V1TolerationSchema>

export const V1NodeInclusionPolicySchema = z.enum(['Ignore', 'Honor'])

export type V1NodeInclusionPolicy = z.infer<typeof V1NodeInclusionPolicySchema>

export const V1UnsatisfiableConstraintActionSchema = z.enum(['DoNotSchedule', 'ScheduleAnyway'])

export type V1UnsatisfiableConstraintAction = z.infer<typeof V1UnsatisfiableConstraintActionSchema>

export const V1TopologySpreadConstraintSchema = z.object({
  labelSelector: V1LabelSelectorSchema.meta({
    description:
      'LabelSelector is used to find matching pods.\nPods that match this label selector are counted to determine the number of pods\nin their corresponding topology domain.\n+optional',
  }).exactOptional(),
  matchLabelKeys: z
    .array(z.string())
    .meta({
      description:
        "MatchLabelKeys is a set of pod label keys to select the pods over which\nspreading will be calculated. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are ANDed with labelSelector\nto select the group of existing pods over which spreading will be calculated\nfor the incoming pod. The same key is forbidden to exist in both MatchLabelKeys and LabelSelector.\nMatchLabelKeys cannot be set when LabelSelector isn't set.\nKeys that don't exist in the incoming pod labels will\nbe ignored. A null or empty list means only match against labelSelector.\n\nThis is a beta field and requires the MatchLabelKeysInPodTopologySpread feature gate to be enabled (enabled by default).\n+listType=atomic\n+optional",
    })
    .exactOptional(),
  maxSkew: z
    .int()
    .meta({
      description:
        "MaxSkew describes the degree to which pods may be unevenly distributed.\nWhen `whenUnsatisfiable=DoNotSchedule`, it is the maximum permitted difference\nbetween the number of matching pods in the target topology and the global minimum.\nThe global minimum is the minimum number of matching pods in an eligible domain\nor zero if the number of eligible domains is less than MinDomains.\nFor example, in a 3-zone cluster, MaxSkew is set to 1, and pods with the same\nlabelSelector spread as 2/2/1:\nIn this case, the global minimum is 1.\n+-------+-------+-------+\n| zone1 | zone2 | zone3 |\n+-------+-------+-------+\n|  P P  |  P P  |   P   |\n+-------+-------+-------+\n- if MaxSkew is 1, incoming pod can only be scheduled to zone3 to become 2/2/2;\nscheduling it onto zone1(zone2) would make the ActualSkew(3-1) on zone1(zone2)\nviolate MaxSkew(1).\n- if MaxSkew is 2, incoming pod can be scheduled onto any zone.\nWhen `whenUnsatisfiable=ScheduleAnyway`, it is used to give higher precedence\nto topologies that satisfy it.\nIt's a required field. Default value is 1 and 0 is not allowed.",
    })
    .exactOptional(),
  minDomains: z
    .int()
    .meta({
      description:
        'MinDomains indicates a minimum number of eligible domains.\nWhen the number of eligible domains with matching topology keys is less than minDomains,\nPod Topology Spread treats "global minimum" as 0, and then the calculation of Skew is performed.\nAnd when the number of eligible domains with matching topology keys equals or greater than minDomains,\nthis value has no effect on scheduling.\nAs a result, when the number of eligible domains is less than minDomains,\nscheduler won\'t schedule more than maxSkew Pods to those domains.\nIf value is nil, the constraint behaves as if MinDomains is equal to 1.\nValid values are integers greater than 0.\nWhen value is not nil, WhenUnsatisfiable must be DoNotSchedule.\n\nFor example, in a 3-zone cluster, MaxSkew is set to 2, MinDomains is set to 5 and pods with the same\nlabelSelector spread as 2/2/2:\n+-------+-------+-------+\n| zone1 | zone2 | zone3 |\n+-------+-------+-------+\n|  P P  |  P P  |  P P  |\n+-------+-------+-------+\nThe number of domains is less than 5(MinDomains), so "global minimum" is treated as 0.\nIn this situation, new pod with the same labelSelector cannot be scheduled,\nbecause computed skew will be 3(3 - 0) if new Pod is scheduled to any of the three zones,\nit will violate MaxSkew.\n+optional',
    })
    .exactOptional(),
  nodeAffinityPolicy: V1NodeInclusionPolicySchema.meta({
    description:
      "NodeAffinityPolicy indicates how we will treat Pod's nodeAffinity/nodeSelector\nwhen calculating pod topology spread skew. Options are:\n- Honor: only nodes matching nodeAffinity/nodeSelector are included in the calculations.\n- Ignore: nodeAffinity/nodeSelector are ignored. All nodes are included in the calculations.\n\nIf this value is nil, the behavior is equivalent to the Honor policy.\n+optional",
  }).exactOptional(),
  nodeTaintsPolicy: V1NodeInclusionPolicySchema.meta({
    description:
      'NodeTaintsPolicy indicates how we will treat node taints when calculating\npod topology spread skew. Options are:\n- Honor: nodes without taints, along with tainted nodes for which the incoming pod\nhas a toleration, are included.\n- Ignore: node taints are ignored. All nodes are included.\n\nIf this value is nil, the behavior is equivalent to the Ignore policy.\n+optional',
  }).exactOptional(),
  topologyKey: z
    .string()
    .meta({
      description:
        'TopologyKey is the key of node labels. Nodes that have a label with this key\nand identical values are considered to be in the same topology.\nWe consider each <key, value> as a "bucket", and try to put balanced number\nof pods into each bucket.\nWe define a domain as a particular instance of a topology.\nAlso, we define an eligible domain as a domain whose nodes meet the requirements of\nnodeAffinityPolicy and nodeTaintsPolicy.\ne.g. If TopologyKey is "kubernetes.io/hostname", each Node is a domain of that topology.\nAnd, if TopologyKey is "topology.kubernetes.io/zone", each zone is a domain of that topology.\nIt\'s a required field.',
    })
    .exactOptional(),
  whenUnsatisfiable: V1UnsatisfiableConstraintActionSchema.meta({
    description:
      'WhenUnsatisfiable indicates how to deal with a pod if it doesn\'t satisfy\nthe spread constraint.\n- DoNotSchedule (default) tells the scheduler not to schedule it.\n- ScheduleAnyway tells the scheduler to schedule the pod in any location,\n  but giving higher precedence to topologies that would help reduce the\n  skew.\nA constraint is considered "Unsatisfiable" for an incoming pod\nif and only if every possible node assignment for that pod would violate\n"MaxSkew" on some topology.\nFor example, in a 3-zone cluster, MaxSkew is set to 1, and pods with the same\nlabelSelector spread as 3/1/1:\n+-------+-------+-------+\n| zone1 | zone2 | zone3 |\n+-------+-------+-------+\n| P P P |   P   |   P   |\n+-------+-------+-------+\nIf WhenUnsatisfiable is set to DoNotSchedule, incoming pod can only be scheduled\nto zone2(zone3) to become 3/2/1(3/1/2) as ActualSkew(2-1) on zone2(zone3) satisfies\nMaxSkew(1). In other words, the cluster can still be imbalanced, but scheduler\nwon\'t make it *more* imbalanced.\nIt\'s a required field.',
  }).exactOptional(),
})

export type V1TopologySpreadConstraint = z.infer<typeof V1TopologySpreadConstraintSchema>

export const V1AWSElasticBlockStoreVolumeSourceSchema = z.object({
  fsType: z
    .string()
    .meta({
      description:
        'fsType is the filesystem type of the volume that you want to mount.\nTip: Ensure that the filesystem type is supported by the host operating system.\nExamples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore\nTODO: how do we prevent errors in the filesystem from compromising the machine\n+optional',
    })
    .exactOptional(),
  partition: z
    .int()
    .meta({
      description:
        'partition is the partition in the volume that you want to mount.\nIf omitted, the default is to mount by volume name.\nExamples: For volume /dev/sda1, you specify the partition as "1".\nSimilarly, the volume partition for /dev/sda is "0" (or you can leave the property empty).\n+optional',
    })
    .exactOptional(),
  readOnly: z
    .boolean()
    .meta({
      description:
        'readOnly value true will force the readOnly setting in VolumeMounts.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore\n+optional',
    })
    .exactOptional(),
  volumeID: z
    .string()
    .meta({
      description:
        'volumeID is unique ID of the persistent disk resource in AWS (Amazon EBS volume).\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore',
    })
    .exactOptional(),
})

export type V1AWSElasticBlockStoreVolumeSource = z.infer<
  typeof V1AWSElasticBlockStoreVolumeSourceSchema
>

export const V1AzureDataDiskCachingModeSchema = z.enum(['None', 'ReadOnly', 'ReadWrite'])

export type V1AzureDataDiskCachingMode = z.infer<typeof V1AzureDataDiskCachingModeSchema>

export const V1AzureDataDiskKindSchema = z.enum(['Shared', 'Dedicated', 'Managed'])

export type V1AzureDataDiskKind = z.infer<typeof V1AzureDataDiskKindSchema>

export const V1AzureDiskVolumeSourceSchema = z.object({
  cachingMode: V1AzureDataDiskCachingModeSchema.meta({
    description:
      'cachingMode is the Host Caching mode: None, Read Only, Read Write.\n+optional\n+default=ref(AzureDataDiskCachingReadWrite)',
  }).exactOptional(),
  diskName: z
    .string()
    .meta({ description: 'diskName is the Name of the data disk in the blob storage' })
    .exactOptional(),
  diskURI: z
    .string()
    .meta({ description: 'diskURI is the URI of data disk in the blob storage' })
    .exactOptional(),
  fsType: z
    .string()
    .meta({
      description:
        'fsType is Filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\n+optional\n+default="ext4"',
    })
    .exactOptional(),
  kind: V1AzureDataDiskKindSchema.meta({
    description:
      'kind expected values are Shared: multiple blob disks per storage account  Dedicated: single blob disk per storage account  Managed: azure managed data disk (only in managed availability set). defaults to shared\n+default=ref(AzureSharedBlobDisk)',
  }).exactOptional(),
  readOnly: z
    .boolean()
    .meta({
      description:
        'readOnly Defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\n+optional\n+default=false',
    })
    .exactOptional(),
})

export type V1AzureDiskVolumeSource = z.infer<typeof V1AzureDiskVolumeSourceSchema>

export const V1AzureFileVolumeSourceSchema = z.object({
  readOnly: z
    .boolean()
    .meta({
      description:
        'readOnly defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\n+optional',
    })
    .exactOptional(),
  secretName: z
    .string()
    .meta({
      description:
        'secretName is the  name of secret that contains Azure Storage Account Name and Key',
    })
    .exactOptional(),
  shareName: z.string().meta({ description: 'shareName is the azure share Name' }).exactOptional(),
})

export type V1AzureFileVolumeSource = z.infer<typeof V1AzureFileVolumeSourceSchema>

export const V1CephFSVolumeSourceSchema = z.object({
  monitors: z
    .array(z.string())
    .meta({
      description:
        'monitors is Required: Monitors is a collection of Ceph monitors\nMore info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it\n+listType=atomic',
    })
    .exactOptional(),
  path: z
    .string()
    .meta({
      description:
        'path is Optional: Used as the mounted root, rather than the full Ceph tree, default is /\n+optional',
    })
    .exactOptional(),
  readOnly: z
    .boolean()
    .meta({
      description:
        'readOnly is Optional: Defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\nMore info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it\n+optional',
    })
    .exactOptional(),
  secretFile: z
    .string()
    .meta({
      description:
        'secretFile is Optional: SecretFile is the path to key ring for User, default is /etc/ceph/user.secret\nMore info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it\n+optional',
    })
    .exactOptional(),
  secretRef: K8sIoApiCoreV1LocalObjectReferenceSchema.meta({
    description:
      'secretRef is Optional: SecretRef is reference to the authentication secret for User, default is empty.\nMore info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it\n+optional',
  }).exactOptional(),
  user: z
    .string()
    .meta({
      description:
        'user is optional: User is the rados user name, default is admin\nMore info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it\n+optional',
    })
    .exactOptional(),
})

export type V1CephFSVolumeSource = z.infer<typeof V1CephFSVolumeSourceSchema>

export const V1CinderVolumeSourceSchema = z.object({
  fsType: z
    .string()
    .meta({
      description:
        'fsType is the filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nExamples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\nMore info: https://examples.k8s.io/mysql-cinder-pd/README.md\n+optional',
    })
    .exactOptional(),
  readOnly: z
    .boolean()
    .meta({
      description:
        'readOnly defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\nMore info: https://examples.k8s.io/mysql-cinder-pd/README.md\n+optional',
    })
    .exactOptional(),
  secretRef: K8sIoApiCoreV1LocalObjectReferenceSchema.meta({
    description:
      'secretRef is optional: points to a secret object containing parameters used to connect\nto OpenStack.\n+optional',
  }).exactOptional(),
  volumeID: z
    .string()
    .meta({
      description:
        'volumeID used to identify the volume in cinder.\nMore info: https://examples.k8s.io/mysql-cinder-pd/README.md',
    })
    .exactOptional(),
})

export type V1CinderVolumeSource = z.infer<typeof V1CinderVolumeSourceSchema>

export const V1KeyToPathSchema = z.object({
  key: z.string().meta({ description: 'key is the key to project.' }).exactOptional(),
  mode: z
    .int()
    .meta({
      description:
        'mode is Optional: mode bits used to set permissions on this file.\nMust be an octal value between 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values for mode bits.\nIf not specified, the volume defaultMode will be used.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set.\n+optional',
    })
    .exactOptional(),
  path: z
    .string()
    .meta({
      description:
        "path is the relative path of the file to map the key to.\nMay not be an absolute path.\nMay not contain the path element '..'.\nMay not start with the string '..'.",
    })
    .exactOptional(),
})

export type V1KeyToPath = z.infer<typeof V1KeyToPathSchema>

export const V1ConfigMapVolumeSourceSchema = z.object({
  defaultMode: z
    .int()
    .meta({
      description:
        'defaultMode is optional: mode bits used to set permissions on created files by default.\nMust be an octal value between 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values for mode bits.\nDefaults to 0644.\nDirectories within the path are not affected by this setting.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set.\n+optional',
    })
    .exactOptional(),
  items: z
    .array(V1KeyToPathSchema)
    .meta({
      description:
        "items if unspecified, each key-value pair in the Data field of the referenced\nConfigMap will be projected into the volume as a file whose name is the\nkey and content is the value. If specified, the listed keys will be\nprojected into the specified paths, and unlisted keys will not be\npresent. If a key is specified which is not present in the ConfigMap,\nthe volume setup will error unless it is marked optional. Paths must be\nrelative and may not contain the '..' path or start with '..'.\n+optional\n+listType=atomic",
    })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
    })
    .exactOptional(),
  optional: z
    .boolean()
    .meta({
      description: 'optional specify whether the ConfigMap or its keys must be defined\n+optional',
    })
    .exactOptional(),
})

export type V1ConfigMapVolumeSource = z.infer<typeof V1ConfigMapVolumeSourceSchema>

export const V1CSIVolumeSourceSchema = z.object({
  driver: z
    .string()
    .meta({
      description:
        'driver is the name of the CSI driver that handles this volume.\nConsult with your admin for the correct name as registered in the cluster.',
    })
    .exactOptional(),
  fsType: z
    .string()
    .meta({
      description:
        'fsType to mount. Ex. "ext4", "xfs", "ntfs".\nIf not provided, the empty value is passed to the associated CSI driver\nwhich will determine the default filesystem to apply.\n+optional',
    })
    .exactOptional(),
  nodePublishSecretRef: K8sIoApiCoreV1LocalObjectReferenceSchema.meta({
    description:
      'nodePublishSecretRef is a reference to the secret object containing\nsensitive information to pass to the CSI driver to complete the CSI\nNodePublishVolume and NodeUnpublishVolume calls.\nThis field is optional, and  may be empty if no secret is required. If the\nsecret object contains more than one secret, all secret references are passed.\n+optional',
  }).exactOptional(),
  readOnly: z
    .boolean()
    .meta({
      description:
        'readOnly specifies a read-only configuration for the volume.\nDefaults to false (read/write).\n+optional',
    })
    .exactOptional(),
  volumeAttributes: z
    .record(z.string(), z.string())
    .meta({
      description:
        "volumeAttributes stores driver-specific properties that are passed to the CSI\ndriver. Consult your driver's documentation for supported values.\n+optional",
    })
    .exactOptional(),
})

export type V1CSIVolumeSource = z.infer<typeof V1CSIVolumeSourceSchema>

export const V1DownwardAPIVolumeFileSchema = z.object({
  fieldRef: V1ObjectFieldSelectorSchema.meta({
    description:
      'Required: Selects a field of the pod: only annotations, labels, name, namespace and uid are supported.\n+optional',
  }).exactOptional(),
  mode: z
    .int()
    .meta({
      description:
        'Optional: mode bits used to set permissions on this file, must be an octal value\nbetween 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values for mode bits.\nIf not specified, the volume defaultMode will be used.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set.\n+optional',
    })
    .exactOptional(),
  path: z
    .string()
    .meta({
      description:
        "Required: Path is  the relative path name of the file to be created. Must not be absolute or contain the '..' path. Must be utf-8 encoded. The first item of the relative path must not start with '..'",
    })
    .exactOptional(),
  resourceFieldRef: V1ResourceFieldSelectorSchema.meta({
    description:
      'Selects a resource of the container: only resources limits and requests\n(limits.cpu, limits.memory, requests.cpu and requests.memory) are currently supported.\n+optional',
  }).exactOptional(),
})

export type V1DownwardAPIVolumeFile = z.infer<typeof V1DownwardAPIVolumeFileSchema>

export const V1DownwardAPIVolumeSourceSchema = z.object({
  defaultMode: z
    .int()
    .meta({
      description:
        'Optional: mode bits to use on created files by default. Must be a\nOptional: mode bits used to set permissions on created files by default.\nMust be an octal value between 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values for mode bits.\nDefaults to 0644.\nDirectories within the path are not affected by this setting.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set.\n+optional',
    })
    .exactOptional(),
  items: z
    .array(V1DownwardAPIVolumeFileSchema)
    .meta({
      description: 'Items is a list of downward API volume file\n+optional\n+listType=atomic',
    })
    .exactOptional(),
})

export type V1DownwardAPIVolumeSource = z.infer<typeof V1DownwardAPIVolumeSourceSchema>

export const V1StorageMediumSchema = z.enum(['', 'Memory', 'HugePages', 'HugePages-'])

export type V1StorageMedium = z.infer<typeof V1StorageMediumSchema>

export const V1EmptyDirVolumeSourceSchema = z.object({
  medium: V1StorageMediumSchema.meta({
    description:
      'medium represents what type of storage medium should back this directory.\nThe default is "" which means to use the node\'s default medium.\nMust be an empty string (default) or Memory.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#emptydir\n+optional',
  }).exactOptional(),
  sizeLimit: ResourceQuantitySchema.meta({
    description:
      'sizeLimit is the total amount of local storage required for this EmptyDir volume.\nThe size limit is also applicable for memory medium.\nThe maximum usage on memory medium EmptyDir would be the minimum value between\nthe SizeLimit specified here and the sum of memory limits of all containers in a pod.\nThe default is nil which means that the limit is undefined.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#emptydir\n+optional',
  }).exactOptional(),
})

export type V1EmptyDirVolumeSource = z.infer<typeof V1EmptyDirVolumeSourceSchema>

export const V1TypedLocalObjectReferenceSchema = z.object({
  apiGroup: z
    .string()
    .meta({
      description:
        'APIGroup is the group for the resource being referenced.\nIf APIGroup is not specified, the specified Kind must be in the core API group.\nFor any other third-party types, APIGroup is required.\n+optional',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({ description: 'Kind is the type of resource being referenced' })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'Name is the name of resource being referenced' })
    .exactOptional(),
})

export type V1TypedLocalObjectReference = z.infer<typeof V1TypedLocalObjectReferenceSchema>

export const V1TypedObjectReferenceSchema = z.object({
  apiGroup: z
    .string()
    .meta({
      description:
        'APIGroup is the group for the resource being referenced.\nIf APIGroup is not specified, the specified Kind must be in the core API group.\nFor any other third-party types, APIGroup is required.\n+optional',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({ description: 'Kind is the type of resource being referenced' })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'Name is the name of resource being referenced' })
    .exactOptional(),
  namespace: z
    .string()
    .meta({
      description:
        "Namespace is the namespace of resource being referenced\nNote that when a namespace is specified, a gateway.networking.k8s.io/ReferenceGrant object is required in the referent namespace to allow that namespace's owner to accept the reference. See the ReferenceGrant documentation for details.\n(Alpha) This field requires the CrossNamespaceVolumeDataSource feature gate to be enabled.\n+featureGate=CrossNamespaceVolumeDataSource\n+optional",
    })
    .exactOptional(),
})

export type V1TypedObjectReference = z.infer<typeof V1TypedObjectReferenceSchema>

export const V1VolumeResourceRequirementsSchema = z.object({
  limits: V1ResourceListSchema.meta({
    description:
      'Limits describes the maximum amount of compute resources allowed.\nMore info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/\n+optional',
  }).exactOptional(),
  requests: V1ResourceListSchema.meta({
    description:
      'Requests describes the minimum amount of compute resources required.\nIf Requests is omitted for a container, it defaults to Limits if that is explicitly specified,\notherwise to an implementation-defined value. Requests cannot exceed Limits.\nMore info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/\n+optional',
  }).exactOptional(),
})

export type V1VolumeResourceRequirements = z.infer<typeof V1VolumeResourceRequirementsSchema>

export const V1PersistentVolumeClaimSpecSchema = z.object({
  accessModes: z
    .array(V1PersistentVolumeAccessModeSchema)
    .meta({
      description:
        'accessModes contains the desired access modes the volume should have.\nMore info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#access-modes-1\n+optional\n+listType=atomic',
    })
    .exactOptional(),
  dataSource: V1TypedLocalObjectReferenceSchema.meta({
    description:
      'dataSource field can be used to specify either:\n* An existing VolumeSnapshot object (snapshot.storage.k8s.io/VolumeSnapshot)\n* An existing PVC (PersistentVolumeClaim)\nIf the provisioner or an external controller can support the specified data source,\nit will create a new volume based on the contents of the specified data source.\nWhen the AnyVolumeDataSource feature gate is enabled, dataSource contents will be copied to dataSourceRef,\nand dataSourceRef contents will be copied to dataSource when dataSourceRef.namespace is not specified.\nIf the namespace is specified, then dataSourceRef will not be copied to dataSource.\n+optional',
  }).exactOptional(),
  dataSourceRef: V1TypedObjectReferenceSchema.meta({
    description:
      "dataSourceRef specifies the object from which to populate the volume with data, if a non-empty\nvolume is desired. This may be any object from a non-empty API group (non\ncore object) or a PersistentVolumeClaim object.\nWhen this field is specified, volume binding will only succeed if the type of\nthe specified object matches some installed volume populator or dynamic\nprovisioner.\nThis field will replace the functionality of the dataSource field and as such\nif both fields are non-empty, they must have the same value. For backwards\ncompatibility, when namespace isn't specified in dataSourceRef,\nboth fields (dataSource and dataSourceRef) will be set to the same\nvalue automatically if one of them is empty and the other is non-empty.\nWhen namespace is specified in dataSourceRef,\ndataSource isn't set to the same value and must be empty.\nThere are three important differences between dataSource and dataSourceRef:\n* While dataSource only allows two specific types of objects, dataSourceRef\n  allows any non-core object, as well as PersistentVolumeClaim objects.\n* While dataSource ignores disallowed values (dropping them), dataSourceRef\n  preserves all values, and generates an error if a disallowed value is\n  specified.\n* While dataSource only allows local objects, dataSourceRef allows objects\n  in any namespaces.\n(Beta) Using this field requires the AnyVolumeDataSource feature gate to be enabled.\n(Alpha) Using the namespace field of dataSourceRef requires the CrossNamespaceVolumeDataSource feature gate to be enabled.\n+optional",
  }).exactOptional(),
  resources: V1VolumeResourceRequirementsSchema.meta({
    description:
      'resources represents the minimum resources the volume should have.\nUsers are allowed to specify resource requirements\nthat are lower than previous value but must still be higher than capacity recorded in the\nstatus field of the claim.\nMore info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#resources\n+optional',
  }).exactOptional(),
  selector: V1LabelSelectorSchema.meta({
    description: 'selector is a label query over volumes to consider for binding.\n+optional',
  }).exactOptional(),
  storageClassName: z
    .string()
    .meta({
      description:
        'storageClassName is the name of the StorageClass required by the claim.\nMore info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#class-1\n+optional',
    })
    .exactOptional(),
  volumeAttributesClassName: z
    .string()
    .meta({
      description:
        'volumeAttributesClassName may be used to set the VolumeAttributesClass used by this claim.\nIf specified, the CSI driver will create or update the volume with the attributes defined\nin the corresponding VolumeAttributesClass. This has a different purpose than storageClassName,\nit can be changed after the claim is created. An empty string or nil value indicates that no\nVolumeAttributesClass will be applied to the claim. If the claim enters an Infeasible error state,\nthis field can be reset to its previous value (including nil) to cancel the modification.\nIf the resource referred to by volumeAttributesClass does not exist, this PersistentVolumeClaim will be\nset to a Pending state, as reflected by the modifyVolumeStatus field, until such as a resource\nexists.\nMore info: https://kubernetes.io/docs/concepts/storage/volume-attributes-classes/\n+featureGate=VolumeAttributesClass\n+optional',
    })
    .exactOptional(),
  volumeMode: V1PersistentVolumeModeSchema.meta({
    description:
      'volumeMode defines what type of volume is required by the claim.\nValue of Filesystem is implied when not included in claim spec.\n+optional',
  }).exactOptional(),
  volumeName: z
    .string()
    .meta({
      description:
        'volumeName is the binding reference to the PersistentVolume backing this claim.\n+optional',
    })
    .exactOptional(),
})

export type V1PersistentVolumeClaimSpec = z.infer<typeof V1PersistentVolumeClaimSpecSchema>

export const V1PersistentVolumeClaimTemplateSchema = z.object({
  metadata: V1ObjectMetaSchema.meta({
    description:
      'May contain labels and annotations that will be copied into the PVC\nwhen creating it. No other fields are allowed and will be rejected during\nvalidation.\n\n+optional',
  }).exactOptional(),
  spec: V1PersistentVolumeClaimSpecSchema.meta({
    description:
      'The specification for the PersistentVolumeClaim. The entire content is\ncopied unchanged into the PVC that gets created from this\ntemplate. The same fields as in a PersistentVolumeClaim\nare also valid here.',
  }).exactOptional(),
})

export type V1PersistentVolumeClaimTemplate = z.infer<typeof V1PersistentVolumeClaimTemplateSchema>

export const V1EphemeralVolumeSourceSchema = z.object({
  volumeClaimTemplate: V1PersistentVolumeClaimTemplateSchema.meta({
    description:
      'Will be used to create a stand-alone PVC to provision the volume.\nThe pod in which this EphemeralVolumeSource is embedded will be the\nowner of the PVC, i.e. the PVC will be deleted together with the\npod.  The name of the PVC will be `<pod name>-<volume name>` where\n`<volume name>` is the name from the `PodSpec.Volumes` array\nentry. Pod validation will reject the pod if the concatenated name\nis not valid for a PVC (for example, too long).\n\nAn existing PVC with that name that is not owned by the pod\nwill *not* be used for the pod to avoid using an unrelated\nvolume by mistake. Starting the pod is then blocked until\nthe unrelated PVC is removed. If such a pre-created PVC is\nmeant to be used by the pod, the PVC has to updated with an\nowner reference to the pod once the pod exists. Normally\nthis should not be necessary, but it may be useful when\nmanually reconstructing a broken cluster.\n\nThis field is read-only and no changes will be made by Kubernetes\nto the PVC after it has been created.\n\nRequired, must not be nil.',
  }).exactOptional(),
})

export type V1EphemeralVolumeSource = z.infer<typeof V1EphemeralVolumeSourceSchema>

export const V1FCVolumeSourceSchema = z.object({
  fsType: z
    .string()
    .meta({
      description:
        'fsType is the filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\nTODO: how do we prevent errors in the filesystem from compromising the machine\n+optional',
    })
    .exactOptional(),
  lun: z
    .int()
    .meta({ description: 'lun is Optional: FC target lun number\n+optional' })
    .exactOptional(),
  readOnly: z
    .boolean()
    .meta({
      description:
        'readOnly is Optional: Defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\n+optional',
    })
    .exactOptional(),
  targetWWNs: z
    .array(z.string())
    .meta({
      description:
        'targetWWNs is Optional: FC target worldwide names (WWNs)\n+optional\n+listType=atomic',
    })
    .exactOptional(),
  wwids: z
    .array(z.string())
    .meta({
      description:
        'wwids Optional: FC volume world wide identifiers (wwids)\nEither wwids or combination of targetWWNs and lun must be set, but not both simultaneously.\n+optional\n+listType=atomic',
    })
    .exactOptional(),
})

export type V1FCVolumeSource = z.infer<typeof V1FCVolumeSourceSchema>

export const V1FlexVolumeSourceSchema = z.object({
  driver: z
    .string()
    .meta({ description: 'driver is the name of the driver to use for this volume.' })
    .exactOptional(),
  fsType: z
    .string()
    .meta({
      description:
        'fsType is the filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs". The default filesystem depends on FlexVolume script.\n+optional',
    })
    .exactOptional(),
  options: z
    .record(z.string(), z.string())
    .meta({
      description: 'options is Optional: this field holds extra command options if any.\n+optional',
    })
    .exactOptional(),
  readOnly: z
    .boolean()
    .meta({
      description:
        'readOnly is Optional: defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\n+optional',
    })
    .exactOptional(),
  secretRef: K8sIoApiCoreV1LocalObjectReferenceSchema.meta({
    description:
      'secretRef is Optional: secretRef is reference to the secret object containing\nsensitive information to pass to the plugin scripts. This may be\nempty if no secret object is specified. If the secret object\ncontains more than one secret, all secrets are passed to the plugin\nscripts.\n+optional',
  }).exactOptional(),
})

export type V1FlexVolumeSource = z.infer<typeof V1FlexVolumeSourceSchema>

export const V1FlockerVolumeSourceSchema = z.object({
  datasetName: z
    .string()
    .meta({
      description:
        'datasetName is Name of the dataset stored as metadata -> name on the dataset for Flocker\nshould be considered as deprecated\n+optional',
    })
    .exactOptional(),
  datasetUUID: z
    .string()
    .meta({
      description:
        'datasetUUID is the UUID of the dataset. This is unique identifier of a Flocker dataset\n+optional',
    })
    .exactOptional(),
})

export type V1FlockerVolumeSource = z.infer<typeof V1FlockerVolumeSourceSchema>

export const V1GCEPersistentDiskVolumeSourceSchema = z.object({
  fsType: z
    .string()
    .meta({
      description:
        'fsType is filesystem type of the volume that you want to mount.\nTip: Ensure that the filesystem type is supported by the host operating system.\nExamples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk\nTODO: how do we prevent errors in the filesystem from compromising the machine\n+optional',
    })
    .exactOptional(),
  partition: z
    .int()
    .meta({
      description:
        'partition is the partition in the volume that you want to mount.\nIf omitted, the default is to mount by volume name.\nExamples: For volume /dev/sda1, you specify the partition as "1".\nSimilarly, the volume partition for /dev/sda is "0" (or you can leave the property empty).\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk\n+optional',
    })
    .exactOptional(),
  pdName: z
    .string()
    .meta({
      description:
        'pdName is unique name of the PD resource in GCE. Used to identify the disk in GCE.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk',
    })
    .exactOptional(),
  readOnly: z
    .boolean()
    .meta({
      description:
        'readOnly here will force the ReadOnly setting in VolumeMounts.\nDefaults to false.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk\n+optional',
    })
    .exactOptional(),
})

export type V1GCEPersistentDiskVolumeSource = z.infer<typeof V1GCEPersistentDiskVolumeSourceSchema>

export const V1GitRepoVolumeSourceSchema = z.object({
  directory: z
    .string()
    .meta({
      description:
        "directory is the target directory name.\nMust not contain or start with '..'.  If '.' is supplied, the volume directory will be the\ngit repository.  Otherwise, if specified, the volume will contain the git repository in\nthe subdirectory with the given name.\n+optional",
    })
    .exactOptional(),
  repository: z.string().meta({ description: 'repository is the URL' }).exactOptional(),
  revision: z
    .string()
    .meta({ description: 'revision is the commit hash for the specified revision.\n+optional' })
    .exactOptional(),
})

export type V1GitRepoVolumeSource = z.infer<typeof V1GitRepoVolumeSourceSchema>

export const V1GlusterfsVolumeSourceSchema = z.object({
  endpoints: z
    .string()
    .meta({ description: 'endpoints is the endpoint name that details Glusterfs topology.' })
    .exactOptional(),
  path: z
    .string()
    .meta({
      description:
        'path is the Glusterfs volume path.\nMore info: https://examples.k8s.io/volumes/glusterfs/README.md#create-a-pod',
    })
    .exactOptional(),
  readOnly: z
    .boolean()
    .meta({
      description:
        'readOnly here will force the Glusterfs volume to be mounted with read-only permissions.\nDefaults to false.\nMore info: https://examples.k8s.io/volumes/glusterfs/README.md#create-a-pod\n+optional',
    })
    .exactOptional(),
})

export type V1GlusterfsVolumeSource = z.infer<typeof V1GlusterfsVolumeSourceSchema>

export const V1HostPathTypeSchema = z.enum([
  '',
  'DirectoryOrCreate',
  'Directory',
  'FileOrCreate',
  'File',
  'Socket',
  'CharDevice',
  'BlockDevice',
])

export type V1HostPathType = z.infer<typeof V1HostPathTypeSchema>

export const V1HostPathVolumeSourceSchema = z.object({
  path: z
    .string()
    .meta({
      description:
        'path of the directory on the host.\nIf the path is a symlink, it will follow the link to the real path.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#hostpath',
    })
    .exactOptional(),
  type: V1HostPathTypeSchema.meta({
    description:
      'type for HostPath Volume\nDefaults to ""\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#hostpath\n+optional',
  }).exactOptional(),
})

export type V1HostPathVolumeSource = z.infer<typeof V1HostPathVolumeSourceSchema>

export const V1ImageVolumeSourceSchema = z.object({
  pullPolicy: V1PullPolicySchema.meta({
    description:
      "Policy for pulling OCI objects. Possible values are:\nAlways: the kubelet always attempts to pull the reference. Container creation will fail If the pull fails.\nNever: the kubelet never pulls the reference and only uses a local image or artifact. Container creation will fail if the reference isn't present.\nIfNotPresent: the kubelet pulls if the reference isn't already present on disk. Container creation will fail if the reference isn't present and the pull fails.\nDefaults to Always if :latest tag is specified, or IfNotPresent otherwise.\n+optional",
  }).exactOptional(),
  reference: z
    .string()
    .meta({
      description:
        'Required: Image or artifact reference to be used.\nBehaves in the same way as pod.spec.containers[*].image.\nPull secrets will be assembled in the same way as for the container image by looking up node credentials, SA image pull secrets, and pod spec image pull secrets.\nMore info: https://kubernetes.io/docs/concepts/containers/images\nThis field is optional to allow higher level config management to default or override\ncontainer images in workload controllers like Deployments and StatefulSets.\n+optional',
    })
    .exactOptional(),
})

export type V1ImageVolumeSource = z.infer<typeof V1ImageVolumeSourceSchema>

export const V1ISCSIVolumeSourceSchema = z.object({
  chapAuthDiscovery: z
    .boolean()
    .meta({
      description:
        'chapAuthDiscovery defines whether support iSCSI Discovery CHAP authentication\n+optional',
    })
    .exactOptional(),
  chapAuthSession: z
    .boolean()
    .meta({
      description:
        'chapAuthSession defines whether support iSCSI Session CHAP authentication\n+optional',
    })
    .exactOptional(),
  fsType: z
    .string()
    .meta({
      description:
        'fsType is the filesystem type of the volume that you want to mount.\nTip: Ensure that the filesystem type is supported by the host operating system.\nExamples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#iscsi\nTODO: how do we prevent errors in the filesystem from compromising the machine\n+optional',
    })
    .exactOptional(),
  initiatorName: z
    .string()
    .meta({
      description:
        'initiatorName is the custom iSCSI Initiator Name.\nIf initiatorName is specified with iscsiInterface simultaneously, new iSCSI interface\n<target portal>:<volume name> will be created for the connection.\n+optional',
    })
    .exactOptional(),
  iqn: z.string().meta({ description: 'iqn is the target iSCSI Qualified Name.' }).exactOptional(),
  iscsiInterface: z
    .string()
    .meta({
      description:
        'iscsiInterface is the interface Name that uses an iSCSI transport.\nDefaults to \'default\' (tcp).\n+optional\n+default="default"',
    })
    .exactOptional(),
  lun: z.int().meta({ description: 'lun represents iSCSI Target Lun number.' }).exactOptional(),
  portals: z
    .array(z.string())
    .meta({
      description:
        'portals is the iSCSI Target Portal List. The portal is either an IP or ip_addr:port if the port\nis other than default (typically TCP ports 860 and 3260).\n+optional\n+listType=atomic',
    })
    .exactOptional(),
  readOnly: z
    .boolean()
    .meta({
      description:
        'readOnly here will force the ReadOnly setting in VolumeMounts.\nDefaults to false.\n+optional',
    })
    .exactOptional(),
  secretRef: K8sIoApiCoreV1LocalObjectReferenceSchema.meta({
    description:
      'secretRef is the CHAP Secret for iSCSI target and initiator authentication\n+optional',
  }).exactOptional(),
  targetPortal: z
    .string()
    .meta({
      description:
        'targetPortal is iSCSI Target Portal. The Portal is either an IP or ip_addr:port if the port\nis other than default (typically TCP ports 860 and 3260).',
    })
    .exactOptional(),
})

export type V1ISCSIVolumeSource = z.infer<typeof V1ISCSIVolumeSourceSchema>

export const V1NFSVolumeSourceSchema = z.object({
  path: z
    .string()
    .meta({
      description:
        'path that is exported by the NFS server.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#nfs',
    })
    .exactOptional(),
  readOnly: z
    .boolean()
    .meta({
      description:
        'readOnly here will force the NFS export to be mounted with read-only permissions.\nDefaults to false.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#nfs\n+optional',
    })
    .exactOptional(),
  server: z
    .string()
    .meta({
      description:
        'server is the hostname or IP address of the NFS server.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#nfs',
    })
    .exactOptional(),
})

export type V1NFSVolumeSource = z.infer<typeof V1NFSVolumeSourceSchema>

export const V1PersistentVolumeClaimVolumeSourceSchema = z.object({
  claimName: z
    .string()
    .meta({
      description:
        'claimName is the name of a PersistentVolumeClaim in the same namespace as the pod using this volume.\nMore info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#persistentvolumeclaims',
    })
    .exactOptional(),
  readOnly: z
    .boolean()
    .meta({
      description:
        'readOnly Will force the ReadOnly setting in VolumeMounts.\nDefault false.\n+optional',
    })
    .exactOptional(),
})

export type V1PersistentVolumeClaimVolumeSource = z.infer<
  typeof V1PersistentVolumeClaimVolumeSourceSchema
>

export const V1PhotonPersistentDiskVolumeSourceSchema = z.object({
  fsType: z
    .string()
    .meta({
      description:
        'fsType is the filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.',
    })
    .exactOptional(),
  pdID: z
    .string()
    .meta({ description: 'pdID is the ID that identifies Photon Controller persistent disk' })
    .exactOptional(),
})

export type V1PhotonPersistentDiskVolumeSource = z.infer<
  typeof V1PhotonPersistentDiskVolumeSourceSchema
>

export const V1PortworxVolumeSourceSchema = z.object({
  fsType: z
    .string()
    .meta({
      description:
        'fSType represents the filesystem type to mount\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs". Implicitly inferred to be "ext4" if unspecified.',
    })
    .exactOptional(),
  readOnly: z
    .boolean()
    .meta({
      description:
        'readOnly defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\n+optional',
    })
    .exactOptional(),
  volumeID: z
    .string()
    .meta({ description: 'volumeID uniquely identifies a Portworx volume' })
    .exactOptional(),
})

export type V1PortworxVolumeSource = z.infer<typeof V1PortworxVolumeSourceSchema>

export const V1ClusterTrustBundleProjectionSchema = z.object({
  labelSelector: V1LabelSelectorSchema.meta({
    description:
      'Select all ClusterTrustBundles that match this label selector.  Only has\neffect if signerName is set.  Mutually-exclusive with name.  If unset,\ninterpreted as "match nothing".  If set but empty, interpreted as "match\neverything".\n+optional',
  }).exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'Select a single ClusterTrustBundle by object name.  Mutually-exclusive\nwith signerName and labelSelector.\n+optional',
    })
    .exactOptional(),
  optional: z
    .boolean()
    .meta({
      description:
        "If true, don't block pod startup if the referenced ClusterTrustBundle(s)\naren't available.  If using name, then the named ClusterTrustBundle is\nallowed not to exist.  If using signerName, then the combination of\nsignerName and labelSelector is allowed to match zero\nClusterTrustBundles.\n+optional",
    })
    .exactOptional(),
  path: z
    .string()
    .meta({ description: 'Relative path from the volume root to write the bundle.' })
    .exactOptional(),
  signerName: z
    .string()
    .meta({
      description:
        'Select all ClusterTrustBundles that match this signer name.\nMutually-exclusive with name.  The contents of all selected\nClusterTrustBundles will be unified and deduplicated.\n+optional',
    })
    .exactOptional(),
})

export type V1ClusterTrustBundleProjection = z.infer<typeof V1ClusterTrustBundleProjectionSchema>

export const V1ConfigMapProjectionSchema = z.object({
  items: z
    .array(V1KeyToPathSchema)
    .meta({
      description:
        "items if unspecified, each key-value pair in the Data field of the referenced\nConfigMap will be projected into the volume as a file whose name is the\nkey and content is the value. If specified, the listed keys will be\nprojected into the specified paths, and unlisted keys will not be\npresent. If a key is specified which is not present in the ConfigMap,\nthe volume setup will error unless it is marked optional. Paths must be\nrelative and may not contain the '..' path or start with '..'.\n+optional\n+listType=atomic",
    })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
    })
    .exactOptional(),
  optional: z
    .boolean()
    .meta({
      description: 'optional specify whether the ConfigMap or its keys must be defined\n+optional',
    })
    .exactOptional(),
})

export type V1ConfigMapProjection = z.infer<typeof V1ConfigMapProjectionSchema>

export const V1DownwardAPIProjectionSchema = z.object({
  items: z
    .array(V1DownwardAPIVolumeFileSchema)
    .meta({ description: 'Items is a list of DownwardAPIVolume file\n+optional\n+listType=atomic' })
    .exactOptional(),
})

export type V1DownwardAPIProjection = z.infer<typeof V1DownwardAPIProjectionSchema>

export const V1PodCertificateProjectionSchema = z.object({
  certificateChainPath: z
    .string()
    .meta({
      description:
        'Write the certificate chain at this path in the projected volume.\n\nMost applications should use credentialBundlePath.  When using keyPath\nand certificateChainPath, your application needs to check that the key\nand leaf certificate are consistent, because it is possible to read the\nfiles mid-rotation.\n\n+optional',
    })
    .exactOptional(),
  credentialBundlePath: z
    .string()
    .meta({
      description:
        "Write the credential bundle at this path in the projected volume.\n\nThe credential bundle is a single file that contains multiple PEM blocks.\nThe first PEM block is a PRIVATE KEY block, containing a PKCS#8 private\nkey.\n\nThe remaining blocks are CERTIFICATE blocks, containing the issued\ncertificate chain from the signer (leaf and any intermediates).\n\nUsing credentialBundlePath lets your Pod's application code make a single\natomic read that retrieves a consistent key and certificate chain.  If you\nproject them to separate files, your application code will need to\nadditionally check that the leaf certificate was issued to the key.\n\n+optional",
    })
    .exactOptional(),
  keyPath: z
    .string()
    .meta({
      description:
        'Write the key at this path in the projected volume.\n\nMost applications should use credentialBundlePath.  When using keyPath\nand certificateChainPath, your application needs to check that the key\nand leaf certificate are consistent, because it is possible to read the\nfiles mid-rotation.\n\n+optional',
    })
    .exactOptional(),
  keyType: z
    .string()
    .meta({
      description:
        'The type of keypair Kubelet will generate for the pod.\n\nValid values are "RSA3072", "RSA4096", "ECDSAP256", "ECDSAP384",\n"ECDSAP521", and "ED25519".\n\n+required',
    })
    .exactOptional(),
  maxExpirationSeconds: z
    .int()
    .meta({
      description:
        'maxExpirationSeconds is the maximum lifetime permitted for the\ncertificate.\n\nKubelet copies this value verbatim into the PodCertificateRequests it\ngenerates for this projection.\n\nIf omitted, kube-apiserver will set it to 86400(24 hours). kube-apiserver\nwill reject values shorter than 3600 (1 hour).  The maximum allowable\nvalue is 7862400 (91 days).\n\nThe signer implementation is then free to issue a certificate with any\nlifetime *shorter* than MaxExpirationSeconds, but no shorter than 3600\nseconds (1 hour).  This constraint is enforced by kube-apiserver.\n`kubernetes.io` signers will never issue certificates with a lifetime\nlonger than 24 hours.\n\n+optional',
    })
    .exactOptional(),
  signerName: z
    .string()
    .meta({
      description: "Kubelet's generated CSRs will be addressed to this signer.\n\n+required",
    })
    .exactOptional(),
  userAnnotations: z
    .record(z.string(), z.string())
    .meta({
      description:
        'userAnnotations allow pod authors to pass additional information to\nthe signer implementation.  Kubernetes does not restrict or validate this\nmetadata in any way.\n\nThese values are copied verbatim into the `spec.unverifiedUserAnnotations` field of\nthe PodCertificateRequest objects that Kubelet creates.\n\nEntries are subject to the same validation as object metadata annotations,\nwith the addition that all keys must be domain-prefixed. No restrictions\nare placed on values, except an overall size limitation on the entire field.\n\nSigners should document the keys and values they support. Signers should\ndeny requests that contain keys they do not recognize.',
    })
    .exactOptional(),
})

export type V1PodCertificateProjection = z.infer<typeof V1PodCertificateProjectionSchema>

export const V1SecretProjectionSchema = z.object({
  items: z
    .array(V1KeyToPathSchema)
    .meta({
      description:
        "items if unspecified, each key-value pair in the Data field of the referenced\nSecret will be projected into the volume as a file whose name is the\nkey and content is the value. If specified, the listed keys will be\nprojected into the specified paths, and unlisted keys will not be\npresent. If a key is specified which is not present in the Secret,\nthe volume setup will error unless it is marked optional. Paths must be\nrelative and may not contain the '..' path or start with '..'.\n+optional\n+listType=atomic",
    })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
    })
    .exactOptional(),
  optional: z
    .boolean()
    .meta({
      description:
        'optional field specify whether the Secret or its key must be defined\n+optional',
    })
    .exactOptional(),
})

export type V1SecretProjection = z.infer<typeof V1SecretProjectionSchema>

export const V1ServiceAccountTokenProjectionSchema = z.object({
  audience: z
    .string()
    .meta({
      description:
        'audience is the intended audience of the token. A recipient of a token\nmust identify itself with an identifier specified in the audience of the\ntoken, and otherwise should reject the token. The audience defaults to the\nidentifier of the apiserver.\n+optional',
    })
    .exactOptional(),
  expirationSeconds: z
    .int()
    .meta({
      description:
        'expirationSeconds is the requested duration of validity of the service\naccount token. As the token approaches expiration, the kubelet volume\nplugin will proactively rotate the service account token. The kubelet will\nstart trying to rotate the token if the token is older than 80 percent of\nits time to live or if the token is older than 24 hours.Defaults to 1 hour\nand must be at least 10 minutes.\n+optional',
    })
    .exactOptional(),
  path: z
    .string()
    .meta({
      description:
        'path is the path relative to the mount point of the file to project the\ntoken into.',
    })
    .exactOptional(),
})

export type V1ServiceAccountTokenProjection = z.infer<typeof V1ServiceAccountTokenProjectionSchema>

export const V1VolumeProjectionSchema = z.object({
  clusterTrustBundle: V1ClusterTrustBundleProjectionSchema.meta({
    description:
      'ClusterTrustBundle allows a pod to access the `.spec.trustBundle` field\nof ClusterTrustBundle objects in an auto-updating file.\n\nAlpha, gated by the ClusterTrustBundleProjection feature gate.\n\nClusterTrustBundle objects can either be selected by name, or by the\ncombination of signer name and a label selector.\n\nKubelet performs aggressive normalization of the PEM contents written\ninto the pod filesystem.  Esoteric PEM features such as inter-block\ncomments and block headers are stripped.  Certificates are deduplicated.\nThe ordering of certificates within the file is arbitrary, and Kubelet\nmay change the order over time.\n\n+featureGate=ClusterTrustBundleProjection\n+optional',
  }).exactOptional(),
  configMap: V1ConfigMapProjectionSchema.meta({
    description: 'configMap information about the configMap data to project\n+optional',
  }).exactOptional(),
  downwardAPI: V1DownwardAPIProjectionSchema.meta({
    description: 'downwardAPI information about the downwardAPI data to project\n+optional',
  }).exactOptional(),
  podCertificate: V1PodCertificateProjectionSchema.meta({
    description:
      "Projects an auto-rotating credential bundle (private key and certificate\nchain) that the pod can use either as a TLS client or server.\n\nKubelet generates a private key and uses it to send a\nPodCertificateRequest to the named signer.  Once the signer approves the\nrequest and issues a certificate chain, Kubelet writes the key and\ncertificate chain to the pod filesystem.  The pod does not start until\ncertificates have been issued for each podCertificate projected volume\nsource in its spec.\n\nKubelet will begin trying to rotate the certificate at the time indicated\nby the signer using the PodCertificateRequest.Status.BeginRefreshAt\ntimestamp.\n\nKubelet can write a single file, indicated by the credentialBundlePath\nfield, or separate files, indicated by the keyPath and\ncertificateChainPath fields.\n\nThe credential bundle is a single file in PEM format.  The first PEM\nentry is the private key (in PKCS#8 format), and the remaining PEM\nentries are the certificate chain issued by the signer (typically,\nsigners will return their certificate chain in leaf-to-root order).\n\nPrefer using the credential bundle format, since your application code\ncan read it atomically.  If you use keyPath and certificateChainPath,\nyour application must make two separate file reads. If these coincide\nwith a certificate rotation, it is possible that the private key and leaf\ncertificate you read may not correspond to each other.  Your application\nwill need to check for this condition, and re-read until they are\nconsistent.\n\nThe named signer controls chooses the format of the certificate it\nissues; consult the signer implementation's documentation to learn how to\nuse the certificates it issues.\n\n+featureGate=PodCertificateProjection\n+optional",
  }).exactOptional(),
  secret: V1SecretProjectionSchema.meta({
    description: 'secret information about the secret data to project\n+optional',
  }).exactOptional(),
  serviceAccountToken: V1ServiceAccountTokenProjectionSchema.meta({
    description:
      'serviceAccountToken is information about the serviceAccountToken data to project\n+optional',
  }).exactOptional(),
})

export type V1VolumeProjection = z.infer<typeof V1VolumeProjectionSchema>

export const V1ProjectedVolumeSourceSchema = z.object({
  defaultMode: z
    .int()
    .meta({
      description:
        'defaultMode are the mode bits used to set permissions on created files by default.\nMust be an octal value between 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values for mode bits.\nDirectories within the path are not affected by this setting.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set.\n+optional',
    })
    .exactOptional(),
  sources: z
    .array(V1VolumeProjectionSchema)
    .meta({
      description:
        'sources is the list of volume projections. Each entry in this list\nhandles one source.\n+optional\n+listType=atomic',
    })
    .exactOptional(),
})

export type V1ProjectedVolumeSource = z.infer<typeof V1ProjectedVolumeSourceSchema>

export const V1QuobyteVolumeSourceSchema = z.object({
  group: z
    .string()
    .meta({ description: 'group to map volume access to\nDefault is no group\n+optional' })
    .exactOptional(),
  readOnly: z
    .boolean()
    .meta({
      description:
        'readOnly here will force the Quobyte volume to be mounted with read-only permissions.\nDefaults to false.\n+optional',
    })
    .exactOptional(),
  registry: z
    .string()
    .meta({
      description:
        'registry represents a single or multiple Quobyte Registry services\nspecified as a string as host:port pair (multiple entries are separated with commas)\nwhich acts as the central registry for volumes',
    })
    .exactOptional(),
  tenant: z
    .string()
    .meta({
      description:
        'tenant owning the given Quobyte volume in the Backend\nUsed with dynamically provisioned Quobyte volumes, value is set by the plugin\n+optional',
    })
    .exactOptional(),
  user: z
    .string()
    .meta({
      description: 'user to map volume access to\nDefaults to serivceaccount user\n+optional',
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description: 'volume is a string that references an already created Quobyte volume by name.',
    })
    .exactOptional(),
})

export type V1QuobyteVolumeSource = z.infer<typeof V1QuobyteVolumeSourceSchema>

export const V1RBDVolumeSourceSchema = z.object({
  fsType: z
    .string()
    .meta({
      description:
        'fsType is the filesystem type of the volume that you want to mount.\nTip: Ensure that the filesystem type is supported by the host operating system.\nExamples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#rbd\nTODO: how do we prevent errors in the filesystem from compromising the machine\n+optional',
    })
    .exactOptional(),
  image: z
    .string()
    .meta({
      description:
        'image is the rados image name.\nMore info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
    })
    .exactOptional(),
  keyring: z
    .string()
    .meta({
      description:
        'keyring is the path to key ring for RBDUser.\nDefault is /etc/ceph/keyring.\nMore info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it\n+optional\n+default="/etc/ceph/keyring"',
    })
    .exactOptional(),
  monitors: z
    .array(z.string())
    .meta({
      description:
        'monitors is a collection of Ceph monitors.\nMore info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it\n+listType=atomic',
    })
    .exactOptional(),
  pool: z
    .string()
    .meta({
      description:
        'pool is the rados pool name.\nDefault is rbd.\nMore info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it\n+optional\n+default="rbd"',
    })
    .exactOptional(),
  readOnly: z
    .boolean()
    .meta({
      description:
        'readOnly here will force the ReadOnly setting in VolumeMounts.\nDefaults to false.\nMore info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it\n+optional',
    })
    .exactOptional(),
  secretRef: K8sIoApiCoreV1LocalObjectReferenceSchema.meta({
    description:
      'secretRef is name of the authentication secret for RBDUser. If provided\noverrides keyring.\nDefault is nil.\nMore info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it\n+optional',
  }).exactOptional(),
  user: z
    .string()
    .meta({
      description:
        'user is the rados user name.\nDefault is admin.\nMore info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it\n+optional\n+default="admin"',
    })
    .exactOptional(),
})

export type V1RBDVolumeSource = z.infer<typeof V1RBDVolumeSourceSchema>

export const V1ScaleIOVolumeSourceSchema = z.object({
  fsType: z
    .string()
    .meta({
      description:
        'fsType is the filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs".\nDefault is "xfs".\n+optional\n+default="xfs"',
    })
    .exactOptional(),
  gateway: z
    .string()
    .meta({ description: 'gateway is the host address of the ScaleIO API Gateway.' })
    .exactOptional(),
  protectionDomain: z
    .string()
    .meta({
      description:
        'protectionDomain is the name of the ScaleIO Protection Domain for the configured storage.\n+optional',
    })
    .exactOptional(),
  readOnly: z
    .boolean()
    .meta({
      description:
        'readOnly Defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\n+optional',
    })
    .exactOptional(),
  secretRef: K8sIoApiCoreV1LocalObjectReferenceSchema.meta({
    description:
      'secretRef references to the secret for ScaleIO user and other\nsensitive information. If this is not provided, Login operation will fail.',
  }).exactOptional(),
  sslEnabled: z
    .boolean()
    .meta({
      description:
        'sslEnabled Flag enable/disable SSL communication with Gateway, default false\n+optional',
    })
    .exactOptional(),
  storageMode: z
    .string()
    .meta({
      description:
        'storageMode indicates whether the storage for a volume should be ThickProvisioned or ThinProvisioned.\nDefault is ThinProvisioned.\n+optional\n+default="ThinProvisioned"',
    })
    .exactOptional(),
  storagePool: z
    .string()
    .meta({
      description:
        'storagePool is the ScaleIO Storage Pool associated with the protection domain.\n+optional',
    })
    .exactOptional(),
  system: z
    .string()
    .meta({ description: 'system is the name of the storage system as configured in ScaleIO.' })
    .exactOptional(),
  volumeName: z
    .string()
    .meta({
      description:
        'volumeName is the name of a volume already created in the ScaleIO system\nthat is associated with this volume source.',
    })
    .exactOptional(),
})

export type V1ScaleIOVolumeSource = z.infer<typeof V1ScaleIOVolumeSourceSchema>

export const V1SecretVolumeSourceSchema = z.object({
  defaultMode: z
    .int()
    .meta({
      description:
        'defaultMode is Optional: mode bits used to set permissions on created files by default.\nMust be an octal value between 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values\nfor mode bits. Defaults to 0644.\nDirectories within the path are not affected by this setting.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set.\n+optional',
    })
    .exactOptional(),
  items: z
    .array(V1KeyToPathSchema)
    .meta({
      description:
        "items If unspecified, each key-value pair in the Data field of the referenced\nSecret will be projected into the volume as a file whose name is the\nkey and content is the value. If specified, the listed keys will be\nprojected into the specified paths, and unlisted keys will not be\npresent. If a key is specified which is not present in the Secret,\nthe volume setup will error unless it is marked optional. Paths must be\nrelative and may not contain the '..' path or start with '..'.\n+optional\n+listType=atomic",
    })
    .exactOptional(),
  optional: z
    .boolean()
    .meta({
      description:
        'optional field specify whether the Secret or its keys must be defined\n+optional',
    })
    .exactOptional(),
  secretName: z
    .string()
    .meta({
      description:
        "secretName is the name of the secret in the pod's namespace to use.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#secret\n+optional",
    })
    .exactOptional(),
})

export type V1SecretVolumeSource = z.infer<typeof V1SecretVolumeSourceSchema>

export const V1StorageOSVolumeSourceSchema = z.object({
  fsType: z
    .string()
    .meta({
      description:
        'fsType is the filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\n+optional',
    })
    .exactOptional(),
  readOnly: z
    .boolean()
    .meta({
      description:
        'readOnly defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\n+optional',
    })
    .exactOptional(),
  secretRef: K8sIoApiCoreV1LocalObjectReferenceSchema.meta({
    description:
      'secretRef specifies the secret to use for obtaining the StorageOS API\ncredentials.  If not specified, default values will be attempted.\n+optional',
  }).exactOptional(),
  volumeName: z
    .string()
    .meta({
      description:
        'volumeName is the human-readable name of the StorageOS volume.  Volume\nnames are only unique within a namespace.',
    })
    .exactOptional(),
  volumeNamespace: z
    .string()
    .meta({
      description:
        'volumeNamespace specifies the scope of the volume within StorageOS.  If no\nnamespace is specified then the Pod\'s namespace will be used.  This allows the\nKubernetes name scoping to be mirrored within StorageOS for tighter integration.\nSet VolumeName to any name to override the default behaviour.\nSet to "default" if you are not using namespaces within StorageOS.\nNamespaces that do not pre-exist within StorageOS will be created.\n+optional',
    })
    .exactOptional(),
})

export type V1StorageOSVolumeSource = z.infer<typeof V1StorageOSVolumeSourceSchema>

export const V1VsphereVirtualDiskVolumeSourceSchema = z.object({
  fsType: z
    .string()
    .meta({
      description:
        'fsType is filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\n+optional',
    })
    .exactOptional(),
  storagePolicyID: z
    .string()
    .meta({
      description:
        'storagePolicyID is the storage Policy Based Management (SPBM) profile ID associated with the StoragePolicyName.\n+optional',
    })
    .exactOptional(),
  storagePolicyName: z
    .string()
    .meta({
      description:
        'storagePolicyName is the storage Policy Based Management (SPBM) profile name.\n+optional',
    })
    .exactOptional(),
  volumePath: z
    .string()
    .meta({ description: 'volumePath is the path that identifies vSphere volume vmdk' })
    .exactOptional(),
})

export type V1VsphereVirtualDiskVolumeSource = z.infer<
  typeof V1VsphereVirtualDiskVolumeSourceSchema
>

export const V1VolumeSchema = z.object({
  awsElasticBlockStore: V1AWSElasticBlockStoreVolumeSourceSchema.meta({
    description:
      "awsElasticBlockStore represents an AWS Disk resource that is attached to a\nkubelet's host machine and then exposed to the pod.\nDeprecated: AWSElasticBlockStore is deprecated. All operations for the in-tree\nawsElasticBlockStore type are redirected to the ebs.csi.aws.com CSI driver.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore\n+optional",
  }).exactOptional(),
  azureDisk: V1AzureDiskVolumeSourceSchema.meta({
    description:
      'azureDisk represents an Azure Data Disk mount on the host and bind mount to the pod.\nDeprecated: AzureDisk is deprecated. All operations for the in-tree azureDisk type\nare redirected to the disk.csi.azure.com CSI driver.\n+optional',
  }).exactOptional(),
  azureFile: V1AzureFileVolumeSourceSchema.meta({
    description:
      'azureFile represents an Azure File Service mount on the host and bind mount to the pod.\nDeprecated: AzureFile is deprecated. All operations for the in-tree azureFile type\nare redirected to the file.csi.azure.com CSI driver.\n+optional',
  }).exactOptional(),
  cephfs: V1CephFSVolumeSourceSchema.meta({
    description:
      "cephFS represents a Ceph FS mount on the host that shares a pod's lifetime.\nDeprecated: CephFS is deprecated and the in-tree cephfs type is no longer supported.\n+optional",
  }).exactOptional(),
  cinder: V1CinderVolumeSourceSchema.meta({
    description:
      'cinder represents a cinder volume attached and mounted on kubelets host machine.\nDeprecated: Cinder is deprecated. All operations for the in-tree cinder type\nare redirected to the cinder.csi.openstack.org CSI driver.\nMore info: https://examples.k8s.io/mysql-cinder-pd/README.md\n+optional',
  }).exactOptional(),
  configMap: V1ConfigMapVolumeSourceSchema.meta({
    description: 'configMap represents a configMap that should populate this volume\n+optional',
  }).exactOptional(),
  csi: V1CSIVolumeSourceSchema.meta({
    description:
      'csi (Container Storage Interface) represents ephemeral storage that is handled by certain external CSI drivers.\n+optional',
  }).exactOptional(),
  downwardAPI: V1DownwardAPIVolumeSourceSchema.meta({
    description:
      'downwardAPI represents downward API about the pod that should populate this volume\n+optional',
  }).exactOptional(),
  emptyDir: V1EmptyDirVolumeSourceSchema.meta({
    description:
      "emptyDir represents a temporary directory that shares a pod's lifetime.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#emptydir\n+optional",
  }).exactOptional(),
  ephemeral: V1EphemeralVolumeSourceSchema.meta({
    description:
      "ephemeral represents a volume that is handled by a cluster storage driver.\nThe volume's lifecycle is tied to the pod that defines it - it will be created before the pod starts,\nand deleted when the pod is removed.\n\nUse this if:\na) the volume is only needed while the pod runs,\nb) features of normal volumes like restoring from snapshot or capacity\n   tracking are needed,\nc) the storage driver is specified through a storage class, and\nd) the storage driver supports dynamic volume provisioning through\n   a PersistentVolumeClaim (see EphemeralVolumeSource for more\n   information on the connection between this volume type\n   and PersistentVolumeClaim).\n\nUse PersistentVolumeClaim or one of the vendor-specific\nAPIs for volumes that persist for longer than the lifecycle\nof an individual pod.\n\nUse CSI for light-weight local ephemeral volumes if the CSI driver is meant to\nbe used that way - see the documentation of the driver for\nmore information.\n\nA pod can use both types of ephemeral volumes and\npersistent volumes at the same time.\n\n+optional",
  }).exactOptional(),
  fc: V1FCVolumeSourceSchema.meta({
    description:
      "fc represents a Fibre Channel resource that is attached to a kubelet's host machine and then exposed to the pod.\n+optional",
  }).exactOptional(),
  flexVolume: V1FlexVolumeSourceSchema.meta({
    description:
      'flexVolume represents a generic volume resource that is\nprovisioned/attached using an exec based plugin.\nDeprecated: FlexVolume is deprecated. Consider using a CSIDriver instead.\n+optional',
  }).exactOptional(),
  flocker: V1FlockerVolumeSourceSchema.meta({
    description:
      "flocker represents a Flocker volume attached to a kubelet's host machine. This depends on the Flocker control service being running.\nDeprecated: Flocker is deprecated and the in-tree flocker type is no longer supported.\n+optional",
  }).exactOptional(),
  gcePersistentDisk: V1GCEPersistentDiskVolumeSourceSchema.meta({
    description:
      "gcePersistentDisk represents a GCE Disk resource that is attached to a\nkubelet's host machine and then exposed to the pod.\nDeprecated: GCEPersistentDisk is deprecated. All operations for the in-tree\ngcePersistentDisk type are redirected to the pd.csi.storage.gke.io CSI driver.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk\n+optional",
  }).exactOptional(),
  gitRepo: V1GitRepoVolumeSourceSchema.meta({
    description:
      "gitRepo represents a git repository at a particular revision.\nDeprecated: GitRepo is deprecated. To provision a container with a git repo, mount an\nEmptyDir into an InitContainer that clones the repo using git, then mount the EmptyDir\ninto the Pod's container.\n+optional",
  }).exactOptional(),
  glusterfs: V1GlusterfsVolumeSourceSchema.meta({
    description:
      "glusterfs represents a Glusterfs mount on the host that shares a pod's lifetime.\nDeprecated: Glusterfs is deprecated and the in-tree glusterfs type is no longer supported.\n+optional",
  }).exactOptional(),
  hostPath: V1HostPathVolumeSourceSchema.meta({
    description:
      'hostPath represents a pre-existing file or directory on the host\nmachine that is directly exposed to the container. This is generally\nused for system agents or other privileged things that are allowed\nto see the host machine. Most containers will NOT need this.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#hostpath\n---\nTODO(jonesdl) We need to restrict who can use host directory mounts and who can/can not\nmount host directories as read/write.\n+optional',
  }).exactOptional(),
  image: V1ImageVolumeSourceSchema.meta({
    description:
      "image represents an OCI object (a container image or artifact) pulled and mounted on the kubelet's host machine.\nThe volume is resolved at pod startup depending on which PullPolicy value is provided:\n\n- Always: the kubelet always attempts to pull the reference. Container creation will fail If the pull fails.\n- Never: the kubelet never pulls the reference and only uses a local image or artifact. Container creation will fail if the reference isn't present.\n- IfNotPresent: the kubelet pulls if the reference isn't already present on disk. Container creation will fail if the reference isn't present and the pull fails.\n\nThe volume gets re-resolved if the pod gets deleted and recreated, which means that new remote content will become available on pod recreation.\nA failure to resolve or pull the image during pod startup will block containers from starting and may add significant latency. Failures will be retried using normal volume backoff and will be reported on the pod reason and message.\nThe types of objects that may be mounted by this volume are defined by the container runtime implementation on a host machine and at minimum must include all valid types supported by the container image field.\nThe OCI object gets mounted in a single directory (spec.containers[*].volumeMounts.mountPath) by merging the manifest layers in the same way as for container images.\nThe volume will be mounted read-only (ro) and non-executable files (noexec).\nSub path mounts for containers are not supported (spec.containers[*].volumeMounts.subpath) before 1.33.\nThe field spec.securityContext.fsGroupChangePolicy has no effect on this volume type.\n+featureGate=ImageVolume\n+optional",
  }).exactOptional(),
  iscsi: V1ISCSIVolumeSourceSchema.meta({
    description:
      "iscsi represents an ISCSI Disk resource that is attached to a\nkubelet's host machine and then exposed to the pod.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes/#iscsi\n+optional",
  }).exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'name of the volume.\nMust be a DNS_LABEL and unique within the pod.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
    })
    .exactOptional(),
  nfs: V1NFSVolumeSourceSchema.meta({
    description:
      "nfs represents an NFS mount on the host that shares a pod's lifetime\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#nfs\n+optional",
  }).exactOptional(),
  persistentVolumeClaim: V1PersistentVolumeClaimVolumeSourceSchema.meta({
    description:
      'persistentVolumeClaimVolumeSource represents a reference to a\nPersistentVolumeClaim in the same namespace.\nMore info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#persistentvolumeclaims\n+optional',
  }).exactOptional(),
  photonPersistentDisk: V1PhotonPersistentDiskVolumeSourceSchema.meta({
    description:
      'photonPersistentDisk represents a PhotonController persistent disk attached and mounted on kubelets host machine.\nDeprecated: PhotonPersistentDisk is deprecated and the in-tree photonPersistentDisk type is no longer supported.',
  }).exactOptional(),
  portworxVolume: V1PortworxVolumeSourceSchema.meta({
    description:
      'portworxVolume represents a portworx volume attached and mounted on kubelets host machine.\nDeprecated: PortworxVolume is deprecated. All operations for the in-tree portworxVolume type\nare redirected to the pxd.portworx.com CSI driver when the CSIMigrationPortworx feature-gate\nis on.\n+optional',
  }).exactOptional(),
  projected: V1ProjectedVolumeSourceSchema.meta({
    description: 'projected items for all in one resources secrets, configmaps, and downward API',
  }).exactOptional(),
  quobyte: V1QuobyteVolumeSourceSchema.meta({
    description:
      "quobyte represents a Quobyte mount on the host that shares a pod's lifetime.\nDeprecated: Quobyte is deprecated and the in-tree quobyte type is no longer supported.\n+optional",
  }).exactOptional(),
  rbd: V1RBDVolumeSourceSchema.meta({
    description:
      "rbd represents a Rados Block Device mount on the host that shares a pod's lifetime.\nDeprecated: RBD is deprecated and the in-tree rbd type is no longer supported.\n+optional",
  }).exactOptional(),
  scaleIO: V1ScaleIOVolumeSourceSchema.meta({
    description:
      'scaleIO represents a ScaleIO persistent volume attached and mounted on Kubernetes nodes.\nDeprecated: ScaleIO is deprecated and the in-tree scaleIO type is no longer supported.\n+optional',
  }).exactOptional(),
  secret: V1SecretVolumeSourceSchema.meta({
    description:
      'secret represents a secret that should populate this volume.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#secret\n+optional',
  }).exactOptional(),
  storageos: V1StorageOSVolumeSourceSchema.meta({
    description:
      'storageOS represents a StorageOS volume attached and mounted on Kubernetes nodes.\nDeprecated: StorageOS is deprecated and the in-tree storageos type is no longer supported.\n+optional',
  }).exactOptional(),
  vsphereVolume: V1VsphereVirtualDiskVolumeSourceSchema.meta({
    description:
      'vsphereVolume represents a vSphere volume attached and mounted on kubelets host machine.\nDeprecated: VsphereVolume is deprecated. All operations for the in-tree vsphereVolume type\nare redirected to the csi.vsphere.vmware.com CSI driver.\n+optional',
  }).exactOptional(),
})

export type V1Volume = z.infer<typeof V1VolumeSchema>

export const V1WorkloadReferenceSchema = z.object({
  name: z
    .string()
    .meta({
      description:
        "Name defines the name of the Workload object this Pod belongs to.\nWorkload must be in the same namespace as the Pod.\nIf it doesn't match any existing Workload, the Pod will remain unschedulable\nuntil a Workload object is created and observed by the kube-scheduler.\nIt must be a DNS subdomain.\n\n+required",
    })
    .exactOptional(),
  podGroup: z
    .string()
    .meta({
      description:
        "PodGroup is the name of the PodGroup within the Workload that this Pod\nbelongs to. If it doesn't match any existing PodGroup within the Workload,\nthe Pod will remain unschedulable until the Workload object is recreated\nand observed by the kube-scheduler. It must be a DNS label.\n\n+required",
    })
    .exactOptional(),
  podGroupReplicaKey: z
    .string()
    .meta({
      description:
        'PodGroupReplicaKey specifies the replica key of the PodGroup to which this\nPod belongs. It is used to distinguish pods belonging to different replicas\nof the same pod group. The pod group policy is applied separately to each replica.\nWhen set, it must be a DNS label.\n\n+optional',
    })
    .exactOptional(),
})

export type V1WorkloadReference = z.infer<typeof V1WorkloadReferenceSchema>

export const V1PodSpecSchema = z.object({
  activeDeadlineSeconds: z
    .int()
    .meta({
      description:
        'Optional duration in seconds the pod may be active on the node relative to\nStartTime before the system will actively try to mark it failed and kill associated containers.\nValue must be a positive integer.\n+optional',
    })
    .exactOptional(),
  affinity: V1AffinitySchema.meta({
    description: "If specified, the pod's scheduling constraints\n+optional",
  }).exactOptional(),
  automountServiceAccountToken: z
    .boolean()
    .meta({
      description:
        'AutomountServiceAccountToken indicates whether a service account token should be automatically mounted.\n+optional',
    })
    .exactOptional(),
  containers: z
    .array(V1ContainerSchema)
    .meta({
      description:
        'List of containers belonging to the pod.\nContainers cannot currently be added or removed.\nThere must be at least one container in a Pod.\nCannot be updated.\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name',
    })
    .exactOptional(),
  dnsConfig: V1PodDNSConfigSchema.meta({
    description:
      'Specifies the DNS parameters of a pod.\nParameters specified here will be merged to the generated DNS\nconfiguration based on DNSPolicy.\n+optional',
  }).exactOptional(),
  dnsPolicy: V1DNSPolicySchema.meta({
    description:
      "Set DNS policy for the pod.\nDefaults to \"ClusterFirst\".\nValid values are 'ClusterFirstWithHostNet', 'ClusterFirst', 'Default' or 'None'.\nDNS parameters given in DNSConfig will be merged with the policy selected with DNSPolicy.\nTo have DNS options set along with hostNetwork, you have to specify DNS policy\nexplicitly to 'ClusterFirstWithHostNet'.\n+optional",
  }).exactOptional(),
  enableServiceLinks: z
    .boolean()
    .meta({
      description:
        "EnableServiceLinks indicates whether information about services should be injected into pod's\nenvironment variables, matching the syntax of Docker links.\nOptional: Defaults to true.\n+optional",
    })
    .exactOptional(),
  ephemeralContainers: z
    .array(V1EphemeralContainerSchema)
    .meta({
      description:
        "List of ephemeral containers run in this pod. Ephemeral containers may be run in an existing\npod to perform user-initiated actions such as debugging. This list cannot be specified when\ncreating a pod, and it cannot be modified by updating the pod spec. In order to add an\nephemeral container to an existing pod, use the pod's ephemeralcontainers subresource.\n+optional\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name",
    })
    .exactOptional(),
  hostAliases: z
    .array(V1HostAliasSchema)
    .meta({
      description:
        "HostAliases is an optional list of hosts and IPs that will be injected into the pod's hosts\nfile if specified.\n+optional\n+patchMergeKey=ip\n+patchStrategy=merge\n+listType=map\n+listMapKey=ip",
    })
    .exactOptional(),
  hostIPC: z
    .boolean()
    .meta({
      description:
        "Use the host's ipc namespace.\nOptional: Default to false.\n+k8s:conversion-gen=false\n+optional",
    })
    .exactOptional(),
  hostNetwork: z
    .boolean()
    .meta({
      description:
        "Host networking requested for this pod. Use the host's network namespace.\nWhen using HostNetwork you should specify ports so the scheduler is aware.\nWhen `hostNetwork` is true, specified `hostPort` fields in port definitions must match `containerPort`,\nand unspecified `hostPort` fields in port definitions are defaulted to match `containerPort`.\nDefault to false.\n+k8s:conversion-gen=false\n+optional",
    })
    .exactOptional(),
  hostPID: z
    .boolean()
    .meta({
      description:
        "Use the host's pid namespace.\nOptional: Default to false.\n+k8s:conversion-gen=false\n+optional",
    })
    .exactOptional(),
  hostUsers: z
    .boolean()
    .meta({
      description:
        "Use the host's user namespace.\nOptional: Default to true.\nIf set to true or not present, the pod will be run in the host user namespace, useful\nfor when the pod needs a feature only available to the host user namespace, such as\nloading a kernel module with CAP_SYS_MODULE.\nWhen set to false, a new userns is created for the pod. Setting false is useful for\nmitigating container breakout vulnerabilities even allowing users to run their\ncontainers as root without actually having root privileges on the host.\nThis field is alpha-level and is only honored by servers that enable the UserNamespacesSupport feature.\n+k8s:conversion-gen=false\n+optional",
    })
    .exactOptional(),
  hostname: z
    .string()
    .meta({
      description:
        "Specifies the hostname of the Pod\nIf not specified, the pod's hostname will be set to a system-defined value.\n+optional",
    })
    .exactOptional(),
  hostnameOverride: z
    .string()
    .meta({
      description:
        "HostnameOverride specifies an explicit override for the pod's hostname as perceived by the pod.\nThis field only specifies the pod's hostname and does not affect its DNS records.\nWhen this field is set to a non-empty string:\n- It takes precedence over the values set in `hostname` and `subdomain`.\n- The Pod's hostname will be set to this value.\n- `setHostnameAsFQDN` must be nil or set to false.\n- `hostNetwork` must be set to false.\n\nThis field must be a valid DNS subdomain as defined in RFC 1123 and contain at most 64 characters.\nRequires the HostnameOverride feature gate to be enabled.\n\n+featureGate=HostnameOverride\n+optional",
    })
    .exactOptional(),
  imagePullSecrets: z
    .array(K8sIoApiCoreV1LocalObjectReferenceSchema)
    .meta({
      description:
        'ImagePullSecrets is an optional list of references to secrets in the same namespace to use for pulling any of the images used by this PodSpec.\nIf specified, these secrets will be passed to individual puller implementations for them to use.\nMore info: https://kubernetes.io/docs/concepts/containers/images#specifying-imagepullsecrets-on-a-pod\n+optional\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name',
    })
    .exactOptional(),
  initContainers: z
    .array(V1ContainerSchema)
    .meta({
      description:
        'List of initialization containers belonging to the pod.\nInit containers are executed in order prior to containers being started. If any\ninit container fails, the pod is considered to have failed and is handled according\nto its restartPolicy. The name for an init container or normal container must be\nunique among all containers.\nInit containers may not have Lifecycle actions, Readiness probes, Liveness probes, or Startup probes.\nThe resourceRequirements of an init container are taken into account during scheduling\nby finding the highest request/limit for each resource type, and then using the max of\nthat value or the sum of the normal containers. Limits are applied to init containers\nin a similar fashion.\nInit containers cannot currently be added or removed.\nCannot be updated.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/init-containers/\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name',
    })
    .exactOptional(),
  nodeName: z
    .string()
    .meta({
      description:
        'NodeName indicates in which node this pod is scheduled.\nIf empty, this pod is a candidate for scheduling by the scheduler defined in schedulerName.\nOnce this field is set, the kubelet for this node becomes responsible for the lifecycle of this pod.\nThis field should not be used to express a desire for the pod to be scheduled on a specific node.\nhttps://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#nodename\n+optional',
    })
    .exactOptional(),
  nodeSelector: z
    .record(z.string(), z.string())
    .meta({
      description:
        "NodeSelector is a selector which must be true for the pod to fit on a node.\nSelector which must match a node's labels for the pod to be scheduled on that node.\nMore info: https://kubernetes.io/docs/concepts/configuration/assign-pod-node/\n+optional\n+mapType=atomic",
    })
    .exactOptional(),
  os: V1PodOSSchema.meta({
    description:
      'Specifies the OS of the containers in the pod.\nSome pod and container fields are restricted if this is set.\n\nIf the OS field is set to linux, the following fields must be unset:\n-securityContext.windowsOptions\n\nIf the OS field is set to windows, following fields must be unset:\n- spec.hostPID\n- spec.hostIPC\n- spec.hostUsers\n- spec.resources\n- spec.securityContext.appArmorProfile\n- spec.securityContext.seLinuxOptions\n- spec.securityContext.seccompProfile\n- spec.securityContext.fsGroup\n- spec.securityContext.fsGroupChangePolicy\n- spec.securityContext.sysctls\n- spec.shareProcessNamespace\n- spec.securityContext.runAsUser\n- spec.securityContext.runAsGroup\n- spec.securityContext.supplementalGroups\n- spec.securityContext.supplementalGroupsPolicy\n- spec.containers[*].securityContext.appArmorProfile\n- spec.containers[*].securityContext.seLinuxOptions\n- spec.containers[*].securityContext.seccompProfile\n- spec.containers[*].securityContext.capabilities\n- spec.containers[*].securityContext.readOnlyRootFilesystem\n- spec.containers[*].securityContext.privileged\n- spec.containers[*].securityContext.allowPrivilegeEscalation\n- spec.containers[*].securityContext.procMount\n- spec.containers[*].securityContext.runAsUser\n- spec.containers[*].securityContext.runAsGroup\n+optional',
  }).exactOptional(),
  overhead: V1ResourceListSchema.meta({
    description:
      'Overhead represents the resource overhead associated with running a pod for a given RuntimeClass.\nThis field will be autopopulated at admission time by the RuntimeClass admission controller. If\nthe RuntimeClass admission controller is enabled, overhead must not be set in Pod create requests.\nThe RuntimeClass admission controller will reject Pod create requests which have the overhead already\nset. If RuntimeClass is configured and selected in the PodSpec, Overhead will be set to the value\ndefined in the corresponding RuntimeClass, otherwise it will remain unset and treated as zero.\nMore info: https://git.k8s.io/enhancements/keps/sig-node/688-pod-overhead/README.md\n+optional',
  }).exactOptional(),
  preemptionPolicy: V1PreemptionPolicySchema.meta({
    description:
      'PreemptionPolicy is the Policy for preempting pods with lower priority.\nOne of Never, PreemptLowerPriority.\nDefaults to PreemptLowerPriority if unset.\n+optional',
  }).exactOptional(),
  priority: z
    .int()
    .meta({
      description:
        'The priority value. Various system components use this field to find the\npriority of the pod. When Priority Admission Controller is enabled, it\nprevents users from setting this field. The admission controller populates\nthis field from PriorityClassName.\nThe higher the value, the higher the priority.\n+optional',
    })
    .exactOptional(),
  priorityClassName: z
    .string()
    .meta({
      description:
        'If specified, indicates the pod\'s priority. "system-node-critical" and\n"system-cluster-critical" are two special keywords which indicate the\nhighest priorities with the former being the highest priority. Any other\nname must be defined by creating a PriorityClass object with that name.\nIf not specified, the pod priority will be default or zero if there is no\ndefault.\n+optional',
    })
    .exactOptional(),
  readinessGates: z
    .array(V1PodReadinessGateSchema)
    .meta({
      description:
        'If specified, all readiness gates will be evaluated for pod readiness.\nA pod is ready when all its containers are ready AND\nall conditions specified in the readiness gates have status equal to "True"\nMore info: https://git.k8s.io/enhancements/keps/sig-network/580-pod-readiness-gates\n+optional\n+listType=atomic',
    })
    .exactOptional(),
  resourceClaims: z
    .array(V1PodResourceClaimSchema)
    .meta({
      description:
        'ResourceClaims defines which ResourceClaims must be allocated\nand reserved before the Pod is allowed to start. The resources\nwill be made available to those containers which consume them\nby name.\n\nThis is a stable field but requires that the\nDynamicResourceAllocation feature gate is enabled.\n\nThis field is immutable.\n\n+patchMergeKey=name\n+patchStrategy=merge,retainKeys\n+listType=map\n+listMapKey=name\n+featureGate=DynamicResourceAllocation\n+optional',
    })
    .exactOptional(),
  resources: V1ResourceRequirementsSchema.meta({
    description:
      'Resources is the total amount of CPU and Memory resources required by all\ncontainers in the pod. It supports specifying Requests and Limits for\n"cpu", "memory" and "hugepages-" resource names only. ResourceClaims are not supported.\n\nThis field enables fine-grained control over resource allocation for the\nentire pod, allowing resource sharing among containers in a pod.\nTODO: For beta graduation, expand this comment with a detailed explanation.\n\nThis is an alpha field and requires enabling the PodLevelResources feature\ngate.\n\n+featureGate=PodLevelResources\n+optional',
  }).exactOptional(),
  restartPolicy: V1RestartPolicySchema.meta({
    description:
      'Restart policy for all containers within the pod.\nOne of Always, OnFailure, Never. In some contexts, only a subset of those values may be permitted.\nDefault to Always.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/#restart-policy\n+optional',
  }).exactOptional(),
  runtimeClassName: z
    .string()
    .meta({
      description:
        'RuntimeClassName refers to a RuntimeClass object in the node.k8s.io group, which should be used\nto run this pod.  If no RuntimeClass resource matches the named class, the pod will not be run.\nIf unset or empty, the "legacy" RuntimeClass will be used, which is an implicit class with an\nempty definition that uses the default runtime handler.\nMore info: https://git.k8s.io/enhancements/keps/sig-node/585-runtime-class\n+optional',
    })
    .exactOptional(),
  schedulerName: z
    .string()
    .meta({
      description:
        'If specified, the pod will be dispatched by specified scheduler.\nIf not specified, the pod will be dispatched by default scheduler.\n+optional',
    })
    .exactOptional(),
  schedulingGates: z
    .array(V1PodSchedulingGateSchema)
    .meta({
      description:
        'SchedulingGates is an opaque list of values that if specified will block scheduling the pod.\nIf schedulingGates is not empty, the pod will stay in the SchedulingGated state and the\nscheduler will not attempt to schedule the pod.\n\nSchedulingGates can only be set at pod creation time, and be removed only afterwards.\n\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name\n+optional',
    })
    .exactOptional(),
  securityContext: V1PodSecurityContextSchema.meta({
    description:
      'SecurityContext holds pod-level security attributes and common container settings.\nOptional: Defaults to empty.  See type description for default values of each field.\n+optional',
  }).exactOptional(),
  serviceAccount: z
    .string()
    .meta({
      description:
        'DeprecatedServiceAccount is a deprecated alias for ServiceAccountName.\nDeprecated: Use serviceAccountName instead.\n+k8s:conversion-gen=false\n+optional',
    })
    .exactOptional(),
  serviceAccountName: z
    .string()
    .meta({
      description:
        'ServiceAccountName is the name of the ServiceAccount to use to run this pod.\nMore info: https://kubernetes.io/docs/tasks/configure-pod-container/configure-service-account/\n+optional',
    })
    .exactOptional(),
  setHostnameAsFQDN: z
    .boolean()
    .meta({
      description:
        "If true the pod's hostname will be configured as the pod's FQDN, rather than the leaf name (the default).\nIn Linux containers, this means setting the FQDN in the hostname field of the kernel (the nodename field of struct utsname).\nIn Windows containers, this means setting the registry value of hostname for the registry key HKEY_LOCAL_MACHINE\\\\SYSTEM\\\\CurrentControlSet\\\\Services\\\\Tcpip\\\\Parameters to FQDN.\nIf a pod does not have FQDN, this has no effect.\nDefault to false.\n+optional",
    })
    .exactOptional(),
  shareProcessNamespace: z
    .boolean()
    .meta({
      description:
        'Share a single process namespace between all of the containers in a pod.\nWhen this is set containers will be able to view and signal processes from other containers\nin the same pod, and the first process in each container will not be assigned PID 1.\nHostPID and ShareProcessNamespace cannot both be set.\nOptional: Default to false.\n+k8s:conversion-gen=false\n+optional',
    })
    .exactOptional(),
  subdomain: z
    .string()
    .meta({
      description:
        'If specified, the fully qualified Pod hostname will be "<hostname>.<subdomain>.<pod namespace>.svc.<cluster domain>".\nIf not specified, the pod will not have a domainname at all.\n+optional',
    })
    .exactOptional(),
  terminationGracePeriodSeconds: z
    .int()
    .meta({
      description:
        'Optional duration in seconds the pod needs to terminate gracefully. May be decreased in delete request.\nValue must be non-negative integer. The value zero indicates stop immediately via\nthe kill signal (no opportunity to shut down).\nIf this value is nil, the default grace period will be used instead.\nThe grace period is the duration in seconds after the processes running in the pod are sent\na termination signal and the time when the processes are forcibly halted with a kill signal.\nSet this value longer than the expected cleanup time for your process.\nDefaults to 30 seconds.\n+optional',
    })
    .exactOptional(),
  tolerations: z
    .array(V1TolerationSchema)
    .meta({ description: "If specified, the pod's tolerations.\n+optional\n+listType=atomic" })
    .exactOptional(),
  topologySpreadConstraints: z
    .array(V1TopologySpreadConstraintSchema)
    .meta({
      description:
        'TopologySpreadConstraints describes how a group of pods ought to spread across topology\ndomains. Scheduler will schedule pods in a way which abides by the constraints.\nAll topologySpreadConstraints are ANDed.\n+optional\n+patchMergeKey=topologyKey\n+patchStrategy=merge\n+listType=map\n+listMapKey=topologyKey\n+listMapKey=whenUnsatisfiable',
    })
    .exactOptional(),
  volumes: z
    .array(V1VolumeSchema)
    .meta({
      description:
        'List of volumes that can be mounted by containers belonging to the pod.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes\n+optional\n+patchMergeKey=name\n+patchStrategy=merge,retainKeys\n+listType=map\n+listMapKey=name',
    })
    .exactOptional(),
  workloadRef: V1WorkloadReferenceSchema.meta({
    description:
      'WorkloadRef provides a reference to the Workload object that this Pod belongs to.\nThis field is used by the scheduler to identify the PodGroup and apply the\ncorrect group scheduling policies. The Workload object referenced\nby this field may not exist at the time the Pod is created.\nThis field is immutable, but a Workload object with the same name\nmay be recreated with different policies. Doing this during pod scheduling\nmay result in the placement not conforming to the expected policies.\n\n+featureGate=GenericWorkload\n+optional',
  }).exactOptional(),
})

export type V1PodSpec = z.infer<typeof V1PodSpecSchema>

export const V1PodTemplateSpecSchema = z.object({
  metadata: V1ObjectMetaSchema.meta({
    description:
      "Standard object's metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional",
  }).exactOptional(),
  spec: V1PodSpecSchema.meta({
    description:
      'Specification of the desired behavior of the pod.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
  }).exactOptional(),
})

export type V1PodTemplateSpec = z.infer<typeof V1PodTemplateSpecSchema>

export const V1DeploymentSpecSchema = z.object({
  minReadySeconds: z
    .int()
    .meta({
      description:
        'Minimum number of seconds for which a newly created pod should be ready\nwithout any of its container crashing, for it to be considered available.\nDefaults to 0 (pod will be considered available as soon as it is ready)\n+optional',
    })
    .exactOptional(),
  paused: z
    .boolean()
    .meta({ description: 'Indicates that the deployment is paused.\n+optional' })
    .exactOptional(),
  progressDeadlineSeconds: z
    .int()
    .meta({
      description:
        'The maximum time in seconds for a deployment to make progress before it\nis considered to be failed. The deployment controller will continue to\nprocess failed deployments and a condition with a ProgressDeadlineExceeded\nreason will be surfaced in the deployment status. Note that progress will\nnot be estimated during the time a deployment is paused. Defaults to 600s.',
    })
    .exactOptional(),
  replicas: z
    .int()
    .meta({
      description:
        'Number of desired pods. This is a pointer to distinguish between explicit\nzero and not specified. Defaults to 1.\n+optional',
    })
    .exactOptional(),
  revisionHistoryLimit: z
    .int()
    .meta({
      description:
        'The number of old ReplicaSets to retain to allow rollback.\nThis is a pointer to distinguish between explicit zero and not specified.\nDefaults to 10.\n+optional',
    })
    .exactOptional(),
  selector: V1LabelSelectorSchema.meta({
    description:
      "Label selector for pods. Existing ReplicaSets whose pods are\nselected by this will be the ones affected by this deployment.\nIt must match the pod template's labels.",
  }).exactOptional(),
  strategy: V1DeploymentStrategySchema.meta({
    description:
      'The deployment strategy to use to replace existing pods with new ones.\n+optional\n+patchStrategy=retainKeys',
  }).exactOptional(),
  template: V1PodTemplateSpecSchema.meta({
    description:
      'Template describes the pods that will be created.\nThe only allowed template.spec.restartPolicy value is "Always".',
  }).exactOptional(),
})

export type V1DeploymentSpec = z.infer<typeof V1DeploymentSpecSchema>

export const V1DeploymentConditionTypeSchema = z.enum([
  'Available',
  'Progressing',
  'ReplicaFailure',
])

export type V1DeploymentConditionType = z.infer<typeof V1DeploymentConditionTypeSchema>

export const V1DeploymentConditionSchema = z.object({
  lastTransitionTime: z
    .string()
    .meta({ description: 'Last time the condition transitioned from one status to another.' })
    .exactOptional(),
  lastUpdateTime: z
    .string()
    .meta({ description: 'The last time this condition was updated.' })
    .exactOptional(),
  message: z
    .string()
    .meta({ description: 'A human readable message indicating details about the transition.' })
    .exactOptional(),
  reason: z
    .string()
    .meta({ description: "The reason for the condition's last transition." })
    .exactOptional(),
  status: K8sIoApiCoreV1ConditionStatusSchema.meta({
    description: 'Status of the condition, one of True, False, Unknown.',
  }).exactOptional(),
  type: V1DeploymentConditionTypeSchema.meta({
    description: 'Type of deployment condition.',
  }).exactOptional(),
})

export type V1DeploymentCondition = z.infer<typeof V1DeploymentConditionSchema>

export const V1DeploymentStatusSchema = z.object({
  availableReplicas: z
    .int()
    .meta({
      description:
        'Total number of available non-terminating pods (ready for at least minReadySeconds) targeted by this deployment.\n+optional',
    })
    .exactOptional(),
  collisionCount: z
    .int()
    .meta({
      description:
        'Count of hash collisions for the Deployment. The Deployment controller uses this\nfield as a collision avoidance mechanism when it needs to create the name for the\nnewest ReplicaSet.\n+optional',
    })
    .exactOptional(),
  conditions: z
    .array(V1DeploymentConditionSchema)
    .meta({
      description:
        "Represents the latest available observations of a deployment's current state.\n+patchMergeKey=type\n+patchStrategy=merge\n+listType=map\n+listMapKey=type",
    })
    .exactOptional(),
  observedGeneration: z
    .int()
    .meta({ description: 'The generation observed by the deployment controller.\n+optional' })
    .exactOptional(),
  readyReplicas: z
    .int()
    .meta({
      description:
        'Total number of non-terminating pods targeted by this Deployment with a Ready Condition.\n+optional',
    })
    .exactOptional(),
  replicas: z
    .int()
    .meta({
      description:
        'Total number of non-terminating pods targeted by this deployment (their labels match the selector).\n+optional',
    })
    .exactOptional(),
  terminatingReplicas: z
    .int()
    .meta({
      description:
        'Total number of terminating pods targeted by this deployment. Terminating pods have a non-null\n.metadata.deletionTimestamp and have not yet reached the Failed or Succeeded .status.phase.\n\nThis is a beta field and requires enabling DeploymentReplicaSetTerminatingReplicas feature (enabled by default).\n+optional',
    })
    .exactOptional(),
  unavailableReplicas: z
    .int()
    .meta({
      description:
        'Total number of unavailable pods targeted by this deployment. This is the total number of\npods that are still required for the deployment to have 100% available capacity. They may\neither be pods that are running but not yet available or pods that still have not been created.\n+optional',
    })
    .exactOptional(),
  updatedReplicas: z
    .int()
    .meta({
      description:
        'Total number of non-terminating pods targeted by this deployment that have the desired template spec.\n+optional',
    })
    .exactOptional(),
})

export type V1DeploymentStatus = z.infer<typeof V1DeploymentStatusSchema>

export const V1DeploymentSchema = z.object({
  apiVersion: z
    .string()
    .meta({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    })
    .exactOptional(),
  metadata: V1ObjectMetaSchema.meta({
    description:
      "Standard object's metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional",
  }).exactOptional(),
  spec: V1DeploymentSpecSchema.meta({
    description: 'Specification of the desired behavior of the Deployment.\n+optional',
  }).exactOptional(),
  status: V1DeploymentStatusSchema.meta({
    description: 'Most recently observed status of the Deployment.\n+optional',
  }).exactOptional(),
})

export type V1Deployment = z.infer<typeof V1DeploymentSchema>

export const V1ListMetaSchema = z.object({
  continue: z
    .string()
    .meta({
      description:
        'continue may be set if the user set a limit on the number of items returned, and indicates that\nthe server has more data available. The value is opaque and may be used to issue another request\nto the endpoint that served this list to retrieve the next set of available objects. Continuing a\nconsistent list may not be possible if the server configuration has changed or more than a few\nminutes have passed. The resourceVersion field returned when using this continue value will be\nidentical to the value in the first response, unless you have received this token from an error\nmessage.',
    })
    .exactOptional(),
  remainingItemCount: z
    .int()
    .meta({
      description:
        'remainingItemCount is the number of subsequent items in the list which are not included in this\nlist response. If the list request contained label or field selectors, then the number of\nremaining items is unknown and the field will be left unset and omitted during serialization.\nIf the list is complete (either because it is not chunking or because this is the last chunk),\nthen there are no more remaining items and this field will be left unset and omitted during\nserialization.\nServers older than v1.15 do not set this field.\nThe intended use of the remainingItemCount is *estimating* the size of a collection. Clients\nshould not rely on the remainingItemCount to be set or to be exact.\n+optional',
    })
    .exactOptional(),
  resourceVersion: z
    .string()
    .meta({
      description:
        "String that identifies the server's internal version of this object that\ncan be used by clients to determine when objects have changed.\nValue must be treated as opaque by clients and passed unmodified back to the server.\nPopulated by the system.\nRead-only.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency\n+optional",
    })
    .exactOptional(),
  selfLink: z
    .string()
    .meta({
      description:
        'Deprecated: selfLink is a legacy read-only field that is no longer populated by the system.\n+optional',
    })
    .exactOptional(),
})

export type V1ListMeta = z.infer<typeof V1ListMetaSchema>

export const KubernetesKubernetesDeploymentListResponseSchema = z.object({
  apiVersion: z
    .string()
    .meta({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    })
    .exactOptional(),
  items: z
    .array(V1DeploymentSchema)
    .meta({ description: 'Items is the list of Deployments.' })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    })
    .exactOptional(),
  metadata: V1ListMetaSchema.meta({
    description: 'Standard list metadata.\n+optional',
  }).exactOptional(),
})

export type KubernetesKubernetesDeploymentListResponse = z.infer<
  typeof KubernetesKubernetesDeploymentListResponseSchema
>

export const KubernetesKubernetesDeploymentResponseSchema = z.object({
  apiVersion: z
    .string()
    .meta({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    })
    .exactOptional(),
  metadata: V1ObjectMetaSchema.meta({
    description:
      "Standard object's metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional",
  }).exactOptional(),
  spec: V1DeploymentSpecSchema.meta({
    description: 'Specification of the desired behavior of the Deployment.\n+optional',
  }).exactOptional(),
  status: V1DeploymentStatusSchema.meta({
    description: 'Most recently observed status of the Deployment.\n+optional',
  }).exactOptional(),
})

export type KubernetesKubernetesDeploymentResponse = z.infer<
  typeof KubernetesKubernetesDeploymentResponseSchema
>

export const V1ConfigMapNodeConfigSourceSchema = z.object({
  kubeletConfigKey: z
    .string()
    .meta({
      description:
        'KubeletConfigKey declares which key of the referenced ConfigMap corresponds to the KubeletConfiguration structure\nThis field is required in all cases.',
    })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'Name is the metadata.name of the referenced ConfigMap.\nThis field is required in all cases.',
    })
    .exactOptional(),
  namespace: z
    .string()
    .meta({
      description:
        'Namespace is the metadata.namespace of the referenced ConfigMap.\nThis field is required in all cases.',
    })
    .exactOptional(),
  resourceVersion: z
    .string()
    .meta({
      description:
        'ResourceVersion is the metadata.ResourceVersion of the referenced ConfigMap.\nThis field is forbidden in Node.Spec, and required in Node.Status.\n+optional',
    })
    .exactOptional(),
  uid: z
    .string()
    .meta({
      description:
        'UID is the metadata.UID of the referenced ConfigMap.\nThis field is forbidden in Node.Spec, and required in Node.Status.\n+optional',
    })
    .exactOptional(),
})

export type V1ConfigMapNodeConfigSource = z.infer<typeof V1ConfigMapNodeConfigSourceSchema>

export const V1NodeConfigSourceSchema = z.object({
  configMap: V1ConfigMapNodeConfigSourceSchema.meta({
    description: "ConfigMap is a reference to a Node's ConfigMap",
  }).exactOptional(),
})

export type V1NodeConfigSource = z.infer<typeof V1NodeConfigSourceSchema>

export const V1TaintSchema = z.object({
  effect: V1TaintEffectSchema.meta({
    description:
      'Required. The effect of the taint on pods\nthat do not tolerate the taint.\nValid effects are NoSchedule, PreferNoSchedule and NoExecute.',
  }).exactOptional(),
  key: z
    .string()
    .meta({ description: 'Required. The taint key to be applied to a node.' })
    .exactOptional(),
  timeAdded: z
    .string()
    .meta({ description: 'TimeAdded represents the time at which the taint was added.\n+optional' })
    .exactOptional(),
  value: z
    .string()
    .meta({ description: 'The taint value corresponding to the taint key.\n+optional' })
    .exactOptional(),
})

export type V1Taint = z.infer<typeof V1TaintSchema>

export const V1NodeSpecSchema = z.object({
  configSource: V1NodeConfigSourceSchema.meta({
    description:
      "Deprecated: Previously used to specify the source of the node's configuration for the DynamicKubeletConfig feature. This feature is removed.\n+optional",
  }).exactOptional(),
  externalID: z
    .string()
    .meta({
      description:
        'Deprecated. Not all kubelets will set this field. Remove field after 1.13.\nsee: https://issues.k8s.io/61966\n+optional',
    })
    .exactOptional(),
  podCIDR: z
    .string()
    .meta({ description: 'PodCIDR represents the pod IP range assigned to the node.\n+optional' })
    .exactOptional(),
  podCIDRs: z
    .array(z.string())
    .meta({
      description:
        'podCIDRs represents the IP ranges assigned to the node for usage by Pods on that node. If this\nfield is specified, the 0th entry must match the podCIDR field. It may contain at most 1 value for\neach of IPv4 and IPv6.\n+optional\n+patchStrategy=merge\n+listType=set',
    })
    .exactOptional(),
  providerID: z
    .string()
    .meta({
      description:
        'ID of the node assigned by the cloud provider in the format: <ProviderName>://<ProviderSpecificNodeID>\n+optional',
    })
    .exactOptional(),
  taints: z
    .array(V1TaintSchema)
    .meta({ description: "If specified, the node's taints.\n+optional\n+listType=atomic" })
    .exactOptional(),
  unschedulable: z
    .boolean()
    .meta({
      description:
        'Unschedulable controls node schedulability of new pods. By default, node is schedulable.\nMore info: https://kubernetes.io/docs/concepts/nodes/node/#manual-node-administration\n+optional',
    })
    .exactOptional(),
})

export type V1NodeSpec = z.infer<typeof V1NodeSpecSchema>

export const V1NodeAddressTypeSchema = z.enum([
  'Hostname',
  'InternalIP',
  'ExternalIP',
  'InternalDNS',
  'ExternalDNS',
])

export type V1NodeAddressType = z.infer<typeof V1NodeAddressTypeSchema>

export const V1NodeAddressSchema = z.object({
  address: z.string().meta({ description: 'The node address.' }).exactOptional(),
  type: V1NodeAddressTypeSchema.meta({
    description: 'Node address type, one of Hostname, ExternalIP or InternalIP.',
  }).exactOptional(),
})

export type V1NodeAddress = z.infer<typeof V1NodeAddressSchema>

export const V1NodeConditionTypeSchema = z.enum([
  'Ready',
  'MemoryPressure',
  'DiskPressure',
  'PIDPressure',
  'NetworkUnavailable',
])

export type V1NodeConditionType = z.infer<typeof V1NodeConditionTypeSchema>

export const V1NodeConditionSchema = z.object({
  lastHeartbeatTime: z
    .string()
    .meta({ description: 'Last time we got an update on a given condition.\n+optional' })
    .exactOptional(),
  lastTransitionTime: z
    .string()
    .meta({ description: 'Last time the condition transit from one status to another.\n+optional' })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'Human readable message indicating details about last transition.\n+optional',
    })
    .exactOptional(),
  reason: z
    .string()
    .meta({ description: "(brief) reason for the condition's last transition.\n+optional" })
    .exactOptional(),
  status: K8sIoApiCoreV1ConditionStatusSchema.meta({
    description: 'Status of the condition, one of True, False, Unknown.',
  }).exactOptional(),
  type: V1NodeConditionTypeSchema.meta({ description: 'Type of node condition.' }).exactOptional(),
})

export type V1NodeCondition = z.infer<typeof V1NodeConditionSchema>

export const V1NodeConfigStatusSchema = z.object({
  active: V1NodeConfigSourceSchema.meta({
    description:
      'Active reports the checkpointed config the node is actively using.\nActive will represent either the current version of the Assigned config,\nor the current LastKnownGood config, depending on whether attempting to use the\nAssigned config results in an error.\n+optional',
  }).exactOptional(),
  assigned: V1NodeConfigSourceSchema.meta({
    description:
      'Assigned reports the checkpointed config the node will try to use.\nWhen Node.Spec.ConfigSource is updated, the node checkpoints the associated\nconfig payload to local disk, along with a record indicating intended\nconfig. The node refers to this record to choose its config checkpoint, and\nreports this record in Assigned. Assigned only updates in the status after\nthe record has been checkpointed to disk. When the Kubelet is restarted,\nit tries to make the Assigned config the Active config by loading and\nvalidating the checkpointed payload identified by Assigned.\n+optional',
  }).exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Error describes any problems reconciling the Spec.ConfigSource to the Active config.\nErrors may occur, for example, attempting to checkpoint Spec.ConfigSource to the local Assigned\nrecord, attempting to checkpoint the payload associated with Spec.ConfigSource, attempting\nto load or validate the Assigned config, etc.\nErrors may occur at different points while syncing config. Earlier errors (e.g. download or\ncheckpointing errors) will not result in a rollback to LastKnownGood, and may resolve across\nKubelet retries. Later errors (e.g. loading or validating a checkpointed config) will result in\na rollback to LastKnownGood. In the latter case, it is usually possible to resolve the error\nby fixing the config assigned in Spec.ConfigSource.\nYou can find additional information for debugging by searching the error message in the Kubelet log.\nError is a human-readable description of the error state; machines can check whether or not Error\nis empty, but should not rely on the stability of the Error text across Kubelet versions.\n+optional',
    })
    .exactOptional(),
  lastKnownGood: V1NodeConfigSourceSchema.meta({
    description:
      "LastKnownGood reports the checkpointed config the node will fall back to\nwhen it encounters an error attempting to use the Assigned config.\nThe Assigned config becomes the LastKnownGood config when the node determines\nthat the Assigned config is stable and correct.\nThis is currently implemented as a 10-minute soak period starting when the local\nrecord of Assigned config is updated. If the Assigned config is Active at the end\nof this period, it becomes the LastKnownGood. Note that if Spec.ConfigSource is\nreset to nil (use local defaults), the LastKnownGood is also immediately reset to nil,\nbecause the local default config is always assumed good.\nYou should not make assumptions about the node's method of determining config stability\nand correctness, as this may change or become configurable in the future.\n+optional",
  }).exactOptional(),
})

export type V1NodeConfigStatus = z.infer<typeof V1NodeConfigStatusSchema>

export const V1DaemonEndpointSchema = z.object({
  Port: z.int().meta({ description: 'Port number of the given endpoint.' }).exactOptional(),
})

export type V1DaemonEndpoint = z.infer<typeof V1DaemonEndpointSchema>

export const V1NodeDaemonEndpointsSchema = z.object({
  kubeletEndpoint: V1DaemonEndpointSchema.meta({
    description: 'Endpoint on which Kubelet is listening.\n+optional',
  }).exactOptional(),
})

export type V1NodeDaemonEndpoints = z.infer<typeof V1NodeDaemonEndpointsSchema>

export const V1NodeFeaturesSchema = z.object({
  supplementalGroupsPolicy: z
    .boolean()
    .meta({
      description:
        'SupplementalGroupsPolicy is set to true if the runtime supports SupplementalGroupsPolicy and ContainerUser.\n+optional',
    })
    .exactOptional(),
})

export type V1NodeFeatures = z.infer<typeof V1NodeFeaturesSchema>

export const V1ContainerImageSchema = z.object({
  names: z
    .array(z.string())
    .meta({
      description:
        'Names by which this image is known.\ne.g. ["kubernetes.example/hyperkube:v1.0.7", "cloud-vendor.registry.example/cloud-vendor/hyperkube:v1.0.7"]\n+optional\n+listType=atomic',
    })
    .exactOptional(),
  sizeBytes: z
    .int()
    .meta({ description: 'The size of the image in bytes.\n+optional' })
    .exactOptional(),
})

export type V1ContainerImage = z.infer<typeof V1ContainerImageSchema>

export const V1NodeSwapStatusSchema = z.object({
  capacity: z
    .int()
    .meta({ description: 'Total amount of swap memory in bytes.\n+optional' })
    .exactOptional(),
})

export type V1NodeSwapStatus = z.infer<typeof V1NodeSwapStatusSchema>

export const V1NodeSystemInfoSchema = z.object({
  architecture: z
    .string()
    .meta({ description: 'The Architecture reported by the node' })
    .exactOptional(),
  bootID: z.string().meta({ description: 'Boot ID reported by the node.' }).exactOptional(),
  containerRuntimeVersion: z
    .string()
    .meta({
      description:
        'ContainerRuntime Version reported by the node through runtime remote API (e.g. containerd://1.4.2).',
    })
    .exactOptional(),
  kernelVersion: z
    .string()
    .meta({
      description:
        "Kernel Version reported by the node from 'uname -r' (e.g. 3.16.0-0.bpo.4-amd64).",
    })
    .exactOptional(),
  kubeProxyVersion: z
    .string()
    .meta({ description: 'Deprecated: KubeProxy Version reported by the node.' })
    .exactOptional(),
  kubeletVersion: z
    .string()
    .meta({ description: 'Kubelet Version reported by the node.' })
    .exactOptional(),
  machineID: z
    .string()
    .meta({
      description:
        'MachineID reported by the node. For unique machine identification\nin the cluster this field is preferred. Learn more from man(5)\nmachine-id: http://man7.org/linux/man-pages/man5/machine-id.5.html',
    })
    .exactOptional(),
  operatingSystem: z
    .string()
    .meta({ description: 'The Operating System reported by the node' })
    .exactOptional(),
  osImage: z
    .string()
    .meta({
      description:
        'OS Image reported by the node from /etc/os-release (e.g. Debian GNU/Linux 7 (wheezy)).',
    })
    .exactOptional(),
  swap: V1NodeSwapStatusSchema.meta({
    description: 'Swap Info reported by the node.',
  }).exactOptional(),
  systemUUID: z
    .string()
    .meta({
      description:
        'SystemUUID reported by the node. For unique machine identification\nMachineID is preferred. This field is specific to Red Hat hosts\nhttps://access.redhat.com/documentation/en-us/red_hat_subscription_management/1/html/rhsm/uuid',
    })
    .exactOptional(),
})

export type V1NodeSystemInfo = z.infer<typeof V1NodeSystemInfoSchema>

export const V1NodePhaseSchema = z.enum(['Pending', 'Running', 'Terminated'])

export type V1NodePhase = z.infer<typeof V1NodePhaseSchema>

export const V1NodeRuntimeHandlerFeaturesSchema = z.object({
  recursiveReadOnlyMounts: z
    .boolean()
    .meta({
      description:
        'RecursiveReadOnlyMounts is set to true if the runtime handler supports RecursiveReadOnlyMounts.\n+optional',
    })
    .exactOptional(),
  userNamespaces: z
    .boolean()
    .meta({
      description:
        'UserNamespaces is set to true if the runtime handler supports UserNamespaces, including for volumes.\n+featureGate=UserNamespacesSupport\n+optional',
    })
    .exactOptional(),
})

export type V1NodeRuntimeHandlerFeatures = z.infer<typeof V1NodeRuntimeHandlerFeaturesSchema>

export const V1NodeRuntimeHandlerSchema = z.object({
  features: V1NodeRuntimeHandlerFeaturesSchema.meta({
    description: 'Supported features.\n+optional',
  }).exactOptional(),
  name: z
    .string()
    .meta({
      description: 'Runtime handler name.\nEmpty for the default runtime handler.\n+optional',
    })
    .exactOptional(),
})

export type V1NodeRuntimeHandler = z.infer<typeof V1NodeRuntimeHandlerSchema>

export const V1AttachedVolumeSchema = z.object({
  devicePath: z
    .string()
    .meta({
      description: 'DevicePath represents the device path where the volume should be available',
    })
    .exactOptional(),
  name: z.string().meta({ description: 'Name of the attached volume' }).exactOptional(),
})

export type V1AttachedVolume = z.infer<typeof V1AttachedVolumeSchema>

export const V1NodeStatusSchema = z.object({
  addresses: z
    .array(V1NodeAddressSchema)
    .meta({
      description:
        "List of addresses reachable to the node.\nQueried from cloud provider, if available.\nMore info: https://kubernetes.io/docs/reference/node/node-status/#addresses\nNote: This field is declared as mergeable, but the merge key is not sufficiently\nunique, which can cause data corruption when it is merged. Callers should instead\nuse a full-replacement patch. See https://pr.k8s.io/79391 for an example.\nConsumers should assume that addresses can change during the\nlifetime of a Node. However, there are some exceptions where this may not\nbe possible, such as Pods that inherit a Node's address in its own status or\nconsumers of the downward API (status.hostIP).\n+optional\n+patchMergeKey=type\n+patchStrategy=merge\n+listType=map\n+listMapKey=type",
    })
    .exactOptional(),
  allocatable: V1ResourceListSchema.meta({
    description:
      'Allocatable represents the resources of a node that are available for scheduling.\nDefaults to Capacity.\n+optional',
  }).exactOptional(),
  capacity: V1ResourceListSchema.meta({
    description:
      'Capacity represents the total resources of a node.\nMore info: https://kubernetes.io/docs/reference/node/node-status/#capacity\n+optional',
  }).exactOptional(),
  conditions: z
    .array(V1NodeConditionSchema)
    .meta({
      description:
        'Conditions is an array of current observed node conditions.\nMore info: https://kubernetes.io/docs/reference/node/node-status/#condition\n+optional\n+patchMergeKey=type\n+patchStrategy=merge\n+listType=map\n+listMapKey=type',
    })
    .exactOptional(),
  config: V1NodeConfigStatusSchema.meta({
    description:
      'Status of the config assigned to the node via the dynamic Kubelet config feature.\n+optional',
  }).exactOptional(),
  daemonEndpoints: V1NodeDaemonEndpointsSchema.meta({
    description: 'Endpoints of daemons running on the Node.\n+optional',
  }).exactOptional(),
  declaredFeatures: z
    .array(z.string())
    .meta({
      description:
        'DeclaredFeatures represents the features related to feature gates that are declared by the node.\n+featureGate=NodeDeclaredFeatures\n+optional\n+listType=atomic',
    })
    .exactOptional(),
  features: V1NodeFeaturesSchema.meta({
    description:
      'Features describes the set of features implemented by the CRI implementation.\n+featureGate=SupplementalGroupsPolicy\n+optional',
  }).exactOptional(),
  images: z
    .array(V1ContainerImageSchema)
    .meta({ description: 'List of container images on this node\n+optional\n+listType=atomic' })
    .exactOptional(),
  nodeInfo: V1NodeSystemInfoSchema.meta({
    description:
      'Set of ids/uuids to uniquely identify the node.\nMore info: https://kubernetes.io/docs/reference/node/node-status/#info\n+optional',
  }).exactOptional(),
  phase: V1NodePhaseSchema.meta({
    description:
      'NodePhase is the recently observed lifecycle phase of the node.\nMore info: https://kubernetes.io/docs/concepts/nodes/node/#phase\nThe field is never populated, and now is deprecated.\n+optional',
  }).exactOptional(),
  runtimeHandlers: z
    .array(V1NodeRuntimeHandlerSchema)
    .meta({
      description:
        'The available runtime handlers.\n+featureGate=UserNamespacesSupport\n+optional\n+listType=atomic',
    })
    .exactOptional(),
  volumesAttached: z
    .array(V1AttachedVolumeSchema)
    .meta({
      description: 'List of volumes that are attached to the node.\n+optional\n+listType=atomic',
    })
    .exactOptional(),
  volumesInUse: z
    .array(z.string())
    .meta({
      description:
        'List of attachable volumes in use (mounted) by the node.\n+optional\n+listType=atomic',
    })
    .exactOptional(),
})

export type V1NodeStatus = z.infer<typeof V1NodeStatusSchema>

export const KubernetesKubernetesNodeResponseSchema = z.object({
  apiVersion: z
    .string()
    .meta({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    })
    .exactOptional(),
  metadata: V1ObjectMetaSchema.meta({
    description:
      "Standard object's metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional",
  }).exactOptional(),
  spec: V1NodeSpecSchema.meta({
    description:
      'Spec defines the behavior of a node.\nhttps://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
  }).exactOptional(),
  status: V1NodeStatusSchema.meta({
    description:
      'Most recently observed status of the node.\nPopulated by the system.\nRead-only.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
  }).exactOptional(),
})

export type KubernetesKubernetesNodeResponse = z.infer<
  typeof KubernetesKubernetesNodeResponseSchema
>

export const V1PodConditionSchema = z.object({
  lastProbeTime: z
    .string()
    .meta({ description: 'Last time we probed the condition.\n+optional' })
    .exactOptional(),
  lastTransitionTime: z
    .string()
    .meta({
      description: 'Last time the condition transitioned from one status to another.\n+optional',
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'Human-readable message indicating details about last transition.\n+optional',
    })
    .exactOptional(),
  observedGeneration: z
    .int()
    .meta({
      description:
        'If set, this represents the .metadata.generation that the pod condition was set based upon.\nThe PodObservedGenerationTracking feature gate must be enabled to use this field.\n+featureGate=PodObservedGenerationTracking\n+optional',
    })
    .exactOptional(),
  reason: z
    .string()
    .meta({
      description:
        "Unique, one-word, CamelCase reason for the condition's last transition.\n+optional",
    })
    .exactOptional(),
  status: K8sIoApiCoreV1ConditionStatusSchema.meta({
    description:
      'Status is the status of the condition.\nCan be True, False, Unknown.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-conditions',
  }).exactOptional(),
  type: V1PodConditionTypeSchema.meta({
    description:
      'Type is the type of the condition.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-conditions',
  }).exactOptional(),
})

export type V1PodCondition = z.infer<typeof V1PodConditionSchema>

export const V1ResourceHealthStatusSchema = z.enum(['Healthy', 'Unhealthy', 'Unknown'])

export type V1ResourceHealthStatus = z.infer<typeof V1ResourceHealthStatusSchema>

export const V1ResourceHealthSchema = z.object({
  health: V1ResourceHealthStatusSchema.meta({
    description:
      "Health of the resource.\ncan be one of:\n - Healthy: operates as normal\n - Unhealthy: reported unhealthy. We consider this a temporary health issue\n              since we do not have a mechanism today to distinguish\n              temporary and permanent issues.\n - Unknown: The status cannot be determined.\n            For example, Device Plugin got unregistered and hasn't been re-registered since.\n\nIn future we may want to introduce the PermanentlyUnhealthy Status.",
  }).exactOptional(),
  resourceID: z
    .string()
    .meta({
      description:
        'ResourceID is the unique identifier of the resource. See the ResourceID type for more information.',
    })
    .exactOptional(),
})

export type V1ResourceHealth = z.infer<typeof V1ResourceHealthSchema>

export const V1ResourceStatusSchema = z.object({
  name: V1ResourceNameSchema.meta({
    description:
      'Name of the resource. Must be unique within the pod and in case of non-DRA resource, match one of the resources from the pod spec.\nFor DRA resources, the value must be "claim:<claim_name>/<request>".\nWhen this status is reported about a container, the "claim_name" and "request" must match one of the claims of this container.\n+required',
  }).exactOptional(),
  resources: z
    .array(V1ResourceHealthSchema)
    .meta({
      description:
        'List of unique resources health. Each element in the list contains an unique resource ID and its health.\nAt a minimum, for the lifetime of a Pod, resource ID must uniquely identify the resource allocated to the Pod on the Node.\nIf other Pod on the same Node reports the status with the same resource ID, it must be the same resource they share.\nSee ResourceID type definition for a specific format it has in various use cases.\n+listType=map\n+listMapKey=resourceID',
    })
    .exactOptional(),
})

export type V1ResourceStatus = z.infer<typeof V1ResourceStatusSchema>

export const V1ContainerStateRunningSchema = z.object({
  startedAt: z
    .string()
    .meta({ description: 'Time at which the container was last (re-)started\n+optional' })
    .exactOptional(),
})

export type V1ContainerStateRunning = z.infer<typeof V1ContainerStateRunningSchema>

export const V1ContainerStateTerminatedSchema = z.object({
  containerID: z
    .string()
    .meta({ description: "Container's ID in the format '<type>://<container_id>'\n+optional" })
    .exactOptional(),
  exitCode: z
    .int()
    .meta({ description: 'Exit status from the last termination of the container' })
    .exactOptional(),
  finishedAt: z
    .string()
    .meta({ description: 'Time at which the container last terminated\n+optional' })
    .exactOptional(),
  message: z
    .string()
    .meta({ description: 'Message regarding the last termination of the container\n+optional' })
    .exactOptional(),
  reason: z
    .string()
    .meta({ description: '(brief) reason from the last termination of the container\n+optional' })
    .exactOptional(),
  signal: z
    .int()
    .meta({ description: 'Signal from the last termination of the container\n+optional' })
    .exactOptional(),
  startedAt: z
    .string()
    .meta({ description: 'Time at which previous execution of the container started\n+optional' })
    .exactOptional(),
})

export type V1ContainerStateTerminated = z.infer<typeof V1ContainerStateTerminatedSchema>

export const V1ContainerStateWaitingSchema = z.object({
  message: z
    .string()
    .meta({ description: 'Message regarding why the container is not yet running.\n+optional' })
    .exactOptional(),
  reason: z
    .string()
    .meta({ description: '(brief) reason the container is not yet running.\n+optional' })
    .exactOptional(),
})

export type V1ContainerStateWaiting = z.infer<typeof V1ContainerStateWaitingSchema>

export const V1ContainerStateSchema = z.object({
  running: V1ContainerStateRunningSchema.meta({
    description: 'Details about a running container\n+optional',
  }).exactOptional(),
  terminated: V1ContainerStateTerminatedSchema.meta({
    description: 'Details about a terminated container\n+optional',
  }).exactOptional(),
  waiting: V1ContainerStateWaitingSchema.meta({
    description: 'Details about a waiting container\n+optional',
  }).exactOptional(),
})

export type V1ContainerState = z.infer<typeof V1ContainerStateSchema>

export const V1LinuxContainerUserSchema = z.object({
  gid: z
    .int()
    .meta({
      description:
        'GID is the primary gid initially attached to the first process in the container',
    })
    .exactOptional(),
  supplementalGroups: z
    .array(z.int())
    .meta({
      description:
        'SupplementalGroups are the supplemental groups initially attached to the first process in the container\n+optional\n+listType=atomic',
    })
    .exactOptional(),
  uid: z
    .int()
    .meta({
      description:
        'UID is the primary uid initially attached to the first process in the container',
    })
    .exactOptional(),
})

export type V1LinuxContainerUser = z.infer<typeof V1LinuxContainerUserSchema>

export const V1ContainerUserSchema = z.object({
  linux: V1LinuxContainerUserSchema.meta({
    description:
      'Linux holds user identity information initially attached to the first process of the containers in Linux.\nNote that the actual running identity can be changed if the process has enough privilege to do so.\n+optional',
  }).exactOptional(),
})

export type V1ContainerUser = z.infer<typeof V1ContainerUserSchema>

export const V1VolumeMountStatusSchema = z.object({
  mountPath: z
    .string()
    .meta({ description: 'MountPath corresponds to the original VolumeMount.' })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'Name corresponds to the name of the original VolumeMount.' })
    .exactOptional(),
  readOnly: z
    .boolean()
    .meta({ description: 'ReadOnly corresponds to the original VolumeMount.\n+optional' })
    .exactOptional(),
  recursiveReadOnly: V1RecursiveReadOnlyModeSchema.meta({
    description:
      'RecursiveReadOnly must be set to Disabled, Enabled, or unspecified (for non-readonly mounts).\nAn IfPossible value in the original VolumeMount must be translated to Disabled or Enabled,\ndepending on the mount result.\n+optional',
  }).exactOptional(),
})

export type V1VolumeMountStatus = z.infer<typeof V1VolumeMountStatusSchema>

export const V1ContainerStatusSchema = z.object({
  allocatedResources: V1ResourceListSchema.meta({
    description:
      'AllocatedResources represents the compute resources allocated for this container by the\nnode. Kubelet sets this value to Container.Resources.Requests upon successful pod admission\nand after successfully admitting desired pod resize.\n+featureGate=InPlacePodVerticalScalingAllocatedStatus\n+optional',
  }).exactOptional(),
  allocatedResourcesStatus: z
    .array(V1ResourceStatusSchema)
    .meta({
      description:
        'AllocatedResourcesStatus represents the status of various resources\nallocated for this Pod.\n+featureGate=ResourceHealthStatus\n+optional\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name',
    })
    .exactOptional(),
  containerID: z
    .string()
    .meta({
      description:
        'ContainerID is the ID of the container in the format \'<type>://<container_id>\'.\nWhere type is a container runtime identifier, returned from Version call of CRI API\n(for example "containerd").\n+optional',
    })
    .exactOptional(),
  image: z
    .string()
    .meta({
      description:
        'Image is the name of container image that the container is running.\nThe container image may not match the image used in the PodSpec,\nas it may have been resolved by the runtime.\nMore info: https://kubernetes.io/docs/concepts/containers/images.',
    })
    .exactOptional(),
  imageID: z
    .string()
    .meta({
      description:
        "ImageID is the image ID of the container's image. The image ID may not\nmatch the image ID of the image used in the PodSpec, as it may have been\nresolved by the runtime.",
    })
    .exactOptional(),
  lastState: V1ContainerStateSchema.meta({
    description:
      'LastTerminationState holds the last termination state of the container to\nhelp debug container crashes and restarts. This field is not\npopulated if the container is still running and RestartCount is 0.\n+optional',
  }).exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'Name is a DNS_LABEL representing the unique name of the container.\nEach container in a pod must have a unique name across all container types.\nCannot be updated.',
    })
    .exactOptional(),
  ready: z
    .boolean()
    .meta({
      description:
        'Ready specifies whether the container is currently passing its readiness check.\nThe value will change as readiness probes keep executing. If no readiness\nprobes are specified, this field defaults to true once the container is\nfully started (see Started field).\n\nThe value is typically used to determine whether a container is ready to\naccept traffic.',
    })
    .exactOptional(),
  resources: V1ResourceRequirementsSchema.meta({
    description:
      'Resources represents the compute resource requests and limits that have been successfully\nenacted on the running container after it has been started or has been successfully resized.\n+featureGate=InPlacePodVerticalScaling\n+optional',
  }).exactOptional(),
  restartCount: z
    .int()
    .meta({
      description:
        'RestartCount holds the number of times the container has been restarted.\nKubelet makes an effort to always increment the value, but there\nare cases when the state may be lost due to node restarts and then the value\nmay be reset to 0. The value is never negative.',
    })
    .exactOptional(),
  started: z
    .boolean()
    .meta({
      description:
        'Started indicates whether the container has finished its postStart lifecycle hook\nand passed its startup probe.\nInitialized as false, becomes true after startupProbe is considered\nsuccessful. Resets to false when the container is restarted, or if kubelet\nloses state temporarily. In both cases, startup probes will run again.\nIs always true when no startupProbe is defined and container is running and\nhas passed the postStart lifecycle hook. The null value must be treated the\nsame as false.\n+optional',
    })
    .exactOptional(),
  state: V1ContainerStateSchema.meta({
    description: "State holds details about the container's current condition.\n+optional",
  }).exactOptional(),
  stopSignal: V1SignalSchema.meta({
    description:
      'StopSignal reports the effective stop signal for this container\n+featureGate=ContainerStopSignals\n+optional',
  }).exactOptional(),
  user: V1ContainerUserSchema.meta({
    description:
      'User represents user identity information initially attached to the first process of the container\n+featureGate=SupplementalGroupsPolicy\n+optional',
  }).exactOptional(),
  volumeMounts: z
    .array(V1VolumeMountStatusSchema)
    .meta({
      description:
        'Status of volume mounts.\n+optional\n+patchMergeKey=mountPath\n+patchStrategy=merge\n+listType=map\n+listMapKey=mountPath',
    })
    .exactOptional(),
})

export type V1ContainerStatus = z.infer<typeof V1ContainerStatusSchema>

export const V1ContainerExtendedResourceRequestSchema = z.object({
  containerName: z
    .string()
    .meta({ description: 'The name of the container requesting resources.' })
    .exactOptional(),
  requestName: z
    .string()
    .meta({
      description:
        'The name of the request in the special ResourceClaim which corresponds to the extended resource.',
    })
    .exactOptional(),
  resourceName: z
    .string()
    .meta({
      description: 'The name of the extended resource in that container which gets backed by DRA.',
    })
    .exactOptional(),
})

export type V1ContainerExtendedResourceRequest = z.infer<
  typeof V1ContainerExtendedResourceRequestSchema
>

export const V1PodExtendedResourceClaimStatusSchema = z.object({
  requestMappings: z
    .array(V1ContainerExtendedResourceRequestSchema)
    .meta({
      description:
        'RequestMappings identifies the mapping of <container, extended resource backed by DRA> to  device request\nin the generated ResourceClaim.\n+listType=atomic',
    })
    .exactOptional(),
  resourceClaimName: z
    .string()
    .meta({
      description:
        'ResourceClaimName is the name of the ResourceClaim that was\ngenerated for the Pod in the namespace of the Pod.',
    })
    .exactOptional(),
})

export type V1PodExtendedResourceClaimStatus = z.infer<
  typeof V1PodExtendedResourceClaimStatusSchema
>

export const V1HostIPSchema = z.object({
  ip: z
    .string()
    .meta({ description: 'IP is the IP address assigned to the host\n+required' })
    .exactOptional(),
})

export type V1HostIP = z.infer<typeof V1HostIPSchema>

export const V1PodPhaseSchema = z.enum(['Pending', 'Running', 'Succeeded', 'Failed', 'Unknown'])

export type V1PodPhase = z.infer<typeof V1PodPhaseSchema>

export const V1PodIPSchema = z.object({
  ip: z
    .string()
    .meta({ description: 'IP is the IP address assigned to the pod\n+required' })
    .exactOptional(),
})

export type V1PodIP = z.infer<typeof V1PodIPSchema>

export const V1PodQOSClassSchema = z.enum(['Guaranteed', 'Burstable', 'BestEffort'])

export type V1PodQOSClass = z.infer<typeof V1PodQOSClassSchema>

export const V1PodResizeStatusSchema = z.enum(['InProgress', 'Deferred', 'Infeasible'])

export type V1PodResizeStatus = z.infer<typeof V1PodResizeStatusSchema>

export const V1PodResourceClaimStatusSchema = z.object({
  name: z
    .string()
    .meta({
      description:
        'Name uniquely identifies this resource claim inside the pod.\nThis must match the name of an entry in pod.spec.resourceClaims,\nwhich implies that the string must be a DNS_LABEL.',
    })
    .exactOptional(),
  resourceClaimName: z
    .string()
    .meta({
      description:
        'ResourceClaimName is the name of the ResourceClaim that was\ngenerated for the Pod in the namespace of the Pod. If this is\nunset, then generating a ResourceClaim was not necessary. The\npod.spec.resourceClaims entry can be ignored in this case.\n\n+optional',
    })
    .exactOptional(),
})

export type V1PodResourceClaimStatus = z.infer<typeof V1PodResourceClaimStatusSchema>

export const V1PodStatusSchema = z.object({
  allocatedResources: V1ResourceListSchema.meta({
    description:
      'AllocatedResources is the total requests allocated for this pod by the node.\nIf pod-level requests are not set, this will be the total requests aggregated\nacross containers in the pod.\n+featureGate=InPlacePodLevelResourcesVerticalScaling\n+optional',
  }).exactOptional(),
  conditions: z
    .array(V1PodConditionSchema)
    .meta({
      description:
        'Current service state of pod.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-conditions\n+optional\n+patchMergeKey=type\n+patchStrategy=merge\n+listType=map\n+listMapKey=type',
    })
    .exactOptional(),
  containerStatuses: z
    .array(V1ContainerStatusSchema)
    .meta({
      description:
        'Statuses of containers in this pod.\nEach container in the pod should have at most one status in this list,\nand all statuses should be for containers in the pod.\nHowever this is not enforced.\nIf a status for a non-existent container is present in the list, or the list has duplicate names,\nthe behavior of various Kubernetes components is not defined and those statuses might be\nignored.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-and-container-status\n+optional\n+listType=atomic',
    })
    .exactOptional(),
  ephemeralContainerStatuses: z
    .array(V1ContainerStatusSchema)
    .meta({
      description:
        'Statuses for any ephemeral containers that have run in this pod.\nEach ephemeral container in the pod should have at most one status in this list,\nand all statuses should be for containers in the pod.\nHowever this is not enforced.\nIf a status for a non-existent container is present in the list, or the list has duplicate names,\nthe behavior of various Kubernetes components is not defined and those statuses might be\nignored.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-and-container-status\n+optional\n+listType=atomic',
    })
    .exactOptional(),
  extendedResourceClaimStatus: V1PodExtendedResourceClaimStatusSchema.meta({
    description:
      'Status of extended resource claim backed by DRA.\n+featureGate=DRAExtendedResource\n+optional',
  }).exactOptional(),
  hostIP: z
    .string()
    .meta({
      description:
        'hostIP holds the IP address of the host to which the pod is assigned. Empty if the pod has not started yet.\nA pod can be assigned to a node that has a problem in kubelet which in turns mean that HostIP will\nnot be updated even if there is a node is assigned to pod\n+optional',
    })
    .exactOptional(),
  hostIPs: z
    .array(V1HostIPSchema)
    .meta({
      description:
        'hostIPs holds the IP addresses allocated to the host. If this field is specified, the first entry must\nmatch the hostIP field. This list is empty if the pod has not started yet.\nA pod can be assigned to a node that has a problem in kubelet which in turns means that HostIPs will\nnot be updated even if there is a node is assigned to this pod.\n+optional\n+patchStrategy=merge\n+patchMergeKey=ip\n+listType=atomic',
    })
    .exactOptional(),
  initContainerStatuses: z
    .array(V1ContainerStatusSchema)
    .meta({
      description:
        'Statuses of init containers in this pod. The most recent successful non-restartable\ninit container will have ready = true, the most recently started container will have\nstartTime set.\nEach init container in the pod should have at most one status in this list,\nand all statuses should be for containers in the pod.\nHowever this is not enforced.\nIf a status for a non-existent container is present in the list, or the list has duplicate names,\nthe behavior of various Kubernetes components is not defined and those statuses might be\nignored.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/#pod-and-container-status\n+listType=atomic',
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description:
        'A human readable message indicating details about why the pod is in this condition.\n+optional',
    })
    .exactOptional(),
  nominatedNodeName: z
    .string()
    .meta({
      description:
        'nominatedNodeName is set only when this pod preempts other pods on the node, but it cannot be\nscheduled right away as preemption victims receive their graceful termination periods.\nThis field does not guarantee that the pod will be scheduled on this node. Scheduler may decide\nto place the pod elsewhere if other nodes become available sooner. Scheduler may also decide to\ngive the resources on this node to a higher priority pod that is created after preemption.\nAs a result, this field may be different than PodSpec.nodeName when the pod is\nscheduled.\n+optional',
    })
    .exactOptional(),
  observedGeneration: z
    .int()
    .meta({
      description:
        'If set, this represents the .metadata.generation that the pod status was set based upon.\nThe PodObservedGenerationTracking feature gate must be enabled to use this field.\n+featureGate=PodObservedGenerationTracking\n+optional',
    })
    .exactOptional(),
  phase: V1PodPhaseSchema.meta({
    description:
      "The phase of a Pod is a simple, high-level summary of where the Pod is in its lifecycle.\nThe conditions array, the reason and message fields, and the individual container status\narrays contain more detail about the pod's status.\nThere are five possible phase values:\n\nPending: The pod has been accepted by the Kubernetes system, but one or more of the\ncontainer images has not been created. This includes time before being scheduled as\nwell as time spent downloading images over the network, which could take a while.\nRunning: The pod has been bound to a node, and all of the containers have been created.\nAt least one container is still running, or is in the process of starting or restarting.\nSucceeded: All containers in the pod have terminated in success, and will not be restarted.\nFailed: All containers in the pod have terminated, and at least one container has\nterminated in failure. The container either exited with non-zero status or was terminated\nby the system.\nUnknown: For some reason the state of the pod could not be obtained, typically due to an\nerror in communicating with the host of the pod.\n\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-phase\n+optional",
  }).exactOptional(),
  podIP: z
    .string()
    .meta({
      description:
        'podIP address allocated to the pod. Routable at least within the cluster.\nEmpty if not yet allocated.\n+optional',
    })
    .exactOptional(),
  podIPs: z
    .array(V1PodIPSchema)
    .meta({
      description:
        'podIPs holds the IP addresses allocated to the pod. If this field is specified, the 0th entry must\nmatch the podIP field. Pods may be allocated at most 1 value for each of IPv4 and IPv6. This list\nis empty if no IPs have been allocated yet.\n+optional\n+patchStrategy=merge\n+patchMergeKey=ip\n+listType=map\n+listMapKey=ip',
    })
    .exactOptional(),
  qosClass: V1PodQOSClassSchema.meta({
    description:
      'The Quality of Service (QOS) classification assigned to the pod based on resource requirements\nSee PodQOSClass type for available QOS classes\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-qos/#quality-of-service-classes\n+optional',
  }).exactOptional(),
  reason: z
    .string()
    .meta({
      description:
        "A brief CamelCase message indicating details about why the pod is in this state.\ne.g. 'Evicted'\n+optional",
    })
    .exactOptional(),
  resize: V1PodResizeStatusSchema.meta({
    description:
      'Status of resources resize desired for pod\'s containers.\nIt is empty if no resources resize is pending.\nAny changes to container resources will automatically set this to "Proposed"\nDeprecated: Resize status is moved to two pod conditions PodResizePending and PodResizeInProgress.\nPodResizePending will track states where the spec has been resized, but the Kubelet has not yet allocated the resources.\nPodResizeInProgress will track in-progress resizes, and should be present whenever allocated resources != acknowledged resources.\n+featureGate=InPlacePodVerticalScaling\n+optional',
  }).exactOptional(),
  resourceClaimStatuses: z
    .array(V1PodResourceClaimStatusSchema)
    .meta({
      description:
        'Status of resource claims.\n+patchMergeKey=name\n+patchStrategy=merge,retainKeys\n+listType=map\n+listMapKey=name\n+featureGate=DynamicResourceAllocation\n+optional',
    })
    .exactOptional(),
  resources: V1ResourceRequirementsSchema.meta({
    description:
      'Resources represents the compute resource requests and limits that have been\napplied at the pod level if pod-level requests or limits are set in\nPodSpec.Resources\n+featureGate=InPlacePodLevelResourcesVerticalScaling\n+optional',
  }).exactOptional(),
  startTime: z
    .string()
    .meta({
      description:
        'RFC 3339 date and time at which the object was acknowledged by the Kubelet.\nThis is before the Kubelet pulled the container image(s) for the pod.\n+optional',
    })
    .exactOptional(),
})

export type V1PodStatus = z.infer<typeof V1PodStatusSchema>

export const V1PodSchema = z.object({
  apiVersion: z
    .string()
    .meta({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    })
    .exactOptional(),
  metadata: V1ObjectMetaSchema.meta({
    description:
      "Standard object's metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional",
  }).exactOptional(),
  spec: V1PodSpecSchema.meta({
    description:
      'Specification of the desired behavior of the pod.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
  }).exactOptional(),
  status: V1PodStatusSchema.meta({
    description:
      'Most recently observed status of the pod.\nThis data may not be up to date.\nPopulated by the system.\nRead-only.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
  }).exactOptional(),
})

export type V1Pod = z.infer<typeof V1PodSchema>

export const KubernetesKubernetesPodListResponseSchema = z.object({
  apiVersion: z
    .string()
    .meta({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    })
    .exactOptional(),
  items: z
    .array(V1PodSchema)
    .meta({
      description:
        'List of pods.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    })
    .exactOptional(),
  metadata: V1ListMetaSchema.meta({
    description:
      'Standard list metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
  }).exactOptional(),
})

export type KubernetesKubernetesPodListResponse = z.infer<
  typeof KubernetesKubernetesPodListResponseSchema
>

export const V1ReplicaSetSpecSchema = z.object({
  minReadySeconds: z
    .int()
    .meta({
      description:
        'Minimum number of seconds for which a newly created pod should be ready\nwithout any of its container crashing, for it to be considered available.\nDefaults to 0 (pod will be considered available as soon as it is ready)\n+optional',
    })
    .exactOptional(),
  replicas: z
    .int()
    .meta({
      description:
        'Replicas is the number of desired pods.\nThis is a pointer to distinguish between explicit zero and unspecified.\nDefaults to 1.\nMore info: https://kubernetes.io/docs/concepts/workloads/controllers/replicaset\n+optional',
    })
    .exactOptional(),
  selector: V1LabelSelectorSchema.meta({
    description:
      "Selector is a label query over pods that should match the replica count.\nLabel keys and values that must match in order to be controlled by this replica set.\nIt must match the pod template's labels.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/#label-selectors",
  }).exactOptional(),
  template: V1PodTemplateSpecSchema.meta({
    description:
      'Template is the object that describes the pod that will be created if\ninsufficient replicas are detected.\nMore info: https://kubernetes.io/docs/concepts/workloads/controllers/replicaset/#pod-template\n+optional',
  }).exactOptional(),
})

export type V1ReplicaSetSpec = z.infer<typeof V1ReplicaSetSpecSchema>

export const V1ReplicaSetConditionTypeSchema = z.literal('ReplicaFailure')

export type V1ReplicaSetConditionType = z.infer<typeof V1ReplicaSetConditionTypeSchema>

export const V1ReplicaSetConditionSchema = z.object({
  lastTransitionTime: z
    .string()
    .meta({
      description:
        'The last time the condition transitioned from one status to another.\n+optional',
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human readable message indicating details about the transition.\n+optional',
    })
    .exactOptional(),
  reason: z
    .string()
    .meta({ description: "The reason for the condition's last transition.\n+optional" })
    .exactOptional(),
  status: K8sIoApiCoreV1ConditionStatusSchema.meta({
    description: 'Status of the condition, one of True, False, Unknown.',
  }).exactOptional(),
  type: V1ReplicaSetConditionTypeSchema.meta({
    description: 'Type of replica set condition.',
  }).exactOptional(),
})

export type V1ReplicaSetCondition = z.infer<typeof V1ReplicaSetConditionSchema>

export const V1ReplicaSetStatusSchema = z.object({
  availableReplicas: z
    .int()
    .meta({
      description:
        'The number of available non-terminating pods (ready for at least minReadySeconds) for this replica set.\n+optional',
    })
    .exactOptional(),
  conditions: z
    .array(V1ReplicaSetConditionSchema)
    .meta({
      description:
        "Represents the latest available observations of a replica set's current state.\n+optional\n+patchMergeKey=type\n+patchStrategy=merge\n+listType=map\n+listMapKey=type",
    })
    .exactOptional(),
  fullyLabeledReplicas: z
    .int()
    .meta({
      description:
        'The number of non-terminating pods that have labels matching the labels of the pod template of the replicaset.\n+optional',
    })
    .exactOptional(),
  observedGeneration: z
    .int()
    .meta({
      description:
        'ObservedGeneration reflects the generation of the most recently observed ReplicaSet.\n+optional',
    })
    .exactOptional(),
  readyReplicas: z
    .int()
    .meta({
      description:
        'The number of non-terminating pods targeted by this ReplicaSet with a Ready Condition.\n+optional',
    })
    .exactOptional(),
  replicas: z
    .int()
    .meta({
      description:
        'Replicas is the most recently observed number of non-terminating pods.\nMore info: https://kubernetes.io/docs/concepts/workloads/controllers/replicaset',
    })
    .exactOptional(),
  terminatingReplicas: z
    .int()
    .meta({
      description:
        'The number of terminating pods for this replica set. Terminating pods have a non-null .metadata.deletionTimestamp\nand have not yet reached the Failed or Succeeded .status.phase.\n\nThis is a beta field and requires enabling DeploymentReplicaSetTerminatingReplicas feature (enabled by default).\n+optional',
    })
    .exactOptional(),
})

export type V1ReplicaSetStatus = z.infer<typeof V1ReplicaSetStatusSchema>

export const V1ReplicaSetSchema = z.object({
  apiVersion: z
    .string()
    .meta({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    })
    .exactOptional(),
  metadata: V1ObjectMetaSchema.meta({
    description:
      "If the Labels of a ReplicaSet are empty, they are defaulted to\nbe the same as the Pod(s) that the ReplicaSet manages.\nStandard object's metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional",
  }).exactOptional(),
  spec: V1ReplicaSetSpecSchema.meta({
    description:
      'Spec defines the specification of the desired behavior of the ReplicaSet.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
  }).exactOptional(),
  status: V1ReplicaSetStatusSchema.meta({
    description:
      'Status is the most recently observed status of the ReplicaSet.\nThis data may be out of date by some window of time.\nPopulated by the system.\nRead-only.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
  }).exactOptional(),
})

export type V1ReplicaSet = z.infer<typeof V1ReplicaSetSchema>

export const KubernetesKubernetesReplicaSetListResponseSchema = z.object({
  apiVersion: z
    .string()
    .meta({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    })
    .exactOptional(),
  items: z
    .array(V1ReplicaSetSchema)
    .meta({
      description:
        'List of ReplicaSets.\nMore info: https://kubernetes.io/docs/concepts/workloads/controllers/replicaset',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    })
    .exactOptional(),
  metadata: V1ListMetaSchema.meta({
    description:
      'Standard list metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
  }).exactOptional(),
})

export type KubernetesKubernetesReplicaSetListResponse = z.infer<
  typeof KubernetesKubernetesReplicaSetListResponseSchema
>

export const V1ScopeSelectorOperatorSchema = z.enum(['In', 'NotIn', 'Exists', 'DoesNotExist'])

export type V1ScopeSelectorOperator = z.infer<typeof V1ScopeSelectorOperatorSchema>

export const V1ResourceQuotaScopeSchema = z.enum([
  'Terminating',
  'NotTerminating',
  'BestEffort',
  'NotBestEffort',
  'PriorityClass',
  'CrossNamespacePodAffinity',
  'VolumeAttributesClass',
])

export type V1ResourceQuotaScope = z.infer<typeof V1ResourceQuotaScopeSchema>

export const V1ScopedResourceSelectorRequirementSchema = z.object({
  operator: V1ScopeSelectorOperatorSchema.meta({
    description:
      "Represents a scope's relationship to a set of values.\nValid operators are In, NotIn, Exists, DoesNotExist.",
  }).exactOptional(),
  scopeName: V1ResourceQuotaScopeSchema.meta({
    description: 'The name of the scope that the selector applies to.',
  }).exactOptional(),
  values: z
    .array(z.string())
    .meta({
      description:
        'An array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty.\nThis array is replaced during a strategic merge patch.\n+optional\n+listType=atomic',
    })
    .exactOptional(),
})

export type V1ScopedResourceSelectorRequirement = z.infer<
  typeof V1ScopedResourceSelectorRequirementSchema
>

export const V1ScopeSelectorSchema = z.object({
  matchExpressions: z
    .array(V1ScopedResourceSelectorRequirementSchema)
    .meta({
      description:
        'A list of scope selector requirements by scope of the resources.\n+optional\n+listType=atomic',
    })
    .exactOptional(),
})

export type V1ScopeSelector = z.infer<typeof V1ScopeSelectorSchema>

export const V1ResourceQuotaSpecSchema = z.object({
  hard: V1ResourceListSchema.meta({
    description:
      'hard is the set of desired hard limits for each named resource.\nMore info: https://kubernetes.io/docs/concepts/policy/resource-quotas/\n+optional',
  }).exactOptional(),
  scopeSelector: V1ScopeSelectorSchema.meta({
    description:
      'scopeSelector is also a collection of filters like scopes that must match each object tracked by a quota\nbut expressed using ScopeSelectorOperator in combination with possible values.\nFor a resource to match, both scopes AND scopeSelector (if specified in spec), must be matched.\n+optional',
  }).exactOptional(),
  scopes: z
    .array(V1ResourceQuotaScopeSchema)
    .meta({
      description:
        'A collection of filters that must match each object tracked by a quota.\nIf not specified, the quota matches all objects.\n+optional\n+listType=atomic',
    })
    .exactOptional(),
})

export type V1ResourceQuotaSpec = z.infer<typeof V1ResourceQuotaSpecSchema>

export const V1ResourceQuotaStatusSchema = z.object({
  hard: V1ResourceListSchema.meta({
    description:
      'Hard is the set of enforced hard limits for each named resource.\nMore info: https://kubernetes.io/docs/concepts/policy/resource-quotas/\n+optional',
  }).exactOptional(),
  used: V1ResourceListSchema.meta({
    description:
      'Used is the current observed total usage of the resource in the namespace.\n+optional',
  }).exactOptional(),
})

export type V1ResourceQuotaStatus = z.infer<typeof V1ResourceQuotaStatusSchema>

export const V1ResourceQuotaSchema = z.object({
  apiVersion: z
    .string()
    .meta({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    })
    .exactOptional(),
  metadata: V1ObjectMetaSchema.meta({
    description:
      "Standard object's metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional",
  }).exactOptional(),
  spec: V1ResourceQuotaSpecSchema.meta({
    description:
      'Spec defines the desired quota.\nhttps://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
  }).exactOptional(),
  status: V1ResourceQuotaStatusSchema.meta({
    description:
      'Status defines the actual enforced quota and its current usage.\nhttps://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
  }).exactOptional(),
})

export type V1ResourceQuota = z.infer<typeof V1ResourceQuotaSchema>

export const KubernetesKubernetesResourceQuotaListResponseSchema = z.object({
  apiVersion: z
    .string()
    .meta({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    })
    .exactOptional(),
  items: z
    .array(V1ResourceQuotaSchema)
    .meta({
      description:
        'Items is a list of ResourceQuota objects.\nMore info: https://kubernetes.io/docs/concepts/policy/resource-quotas/',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    })
    .exactOptional(),
  metadata: V1ListMetaSchema.meta({
    description:
      'Standard list metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
  }).exactOptional(),
})

export type KubernetesKubernetesResourceQuotaListResponse = z.infer<
  typeof KubernetesKubernetesResourceQuotaListResponseSchema
>

export const KubernetesDescribeResourceResponseSchema = z.object({
  describe: z.string().exactOptional(),
})

export type KubernetesDescribeResourceResponse = z.infer<
  typeof KubernetesDescribeResourceResponseSchema
>

export const KubernetesDrainNodePayloadSchema = z.object({
  DeleteEmptyDirData: z
    .boolean()
    .meta({
      description:
        'DeleteEmptyDirData allows eviction of pods using emptyDir volumes, whose data is lost once the pod is deleted.',
      examples: [true],
    })
    .exactOptional(),
  DisableEviction: z
    .boolean()
    .meta({
      description:
        'DisableEviction forces the use of direct pod deletion instead of the eviction API, ignoring any configured PodDisruptionBudgets.',
      examples: [false],
    })
    .exactOptional(),
  Force: z
    .boolean()
    .meta({
      description: 'Force allows deletion of standalone pods not managed by a controller.',
      examples: [false],
    })
    .exactOptional(),
  GracePeriodSeconds: z
    .int()
    .meta({
      description:
        "GracePeriodSeconds overrides each pod's termination grace period. -1 uses the pod's own grace period.",
      examples: [-1],
    })
    .exactOptional(),
  IgnoreDaemonSets: z
    .boolean()
    .meta({
      description:
        'IgnoreDaemonSets skips DaemonSet-managed pods, which would otherwise block the drain.',
      examples: [true],
    })
    .exactOptional(),
  TimeoutSeconds: z
    .int()
    .meta({
      description:
        'TimeoutSeconds is the overall time to wait for the drain to complete. Defaults to 60 when omitted.',
      examples: [60],
    })
    .exactOptional(),
})

export type KubernetesDrainNodePayload = z.infer<typeof KubernetesDrainNodePayloadSchema>

export const KubernetesKubernetesVersionResponseSchema = z.object({
  buildDate: z.string().exactOptional(),
  compiler: z.string().exactOptional(),
  emulationMajor: z
    .string()
    .meta({ description: 'EmulationMajor is the major version of the emulation version' })
    .exactOptional(),
  emulationMinor: z
    .string()
    .meta({ description: 'EmulationMinor is the minor version of the emulation version' })
    .exactOptional(),
  gitCommit: z.string().exactOptional(),
  gitTreeState: z.string().exactOptional(),
  gitVersion: z.string().exactOptional(),
  goVersion: z.string().exactOptional(),
  major: z
    .string()
    .meta({ description: 'Major is the major version of the binary version' })
    .exactOptional(),
  minCompatibilityMajor: z
    .string()
    .meta({
      description:
        'MinCompatibilityMajor is the major version of the minimum compatibility version',
    })
    .exactOptional(),
  minCompatibilityMinor: z
    .string()
    .meta({
      description:
        'MinCompatibilityMinor is the minor version of the minimum compatibility version',
    })
    .exactOptional(),
  minor: z
    .string()
    .meta({ description: 'Minor is the minor version of the binary version' })
    .exactOptional(),
  platform: z.string().exactOptional(),
  supportsPodRestart: z
    .boolean()
    .meta({
      description:
        'SupportsPodRestart is true when the cluster exposes the `pods/restart`\nsubresource via API discovery — i.e. the feature gate is enabled and\nthe cluster version is recent enough. This is the authoritative\nsignal for whether Portainer can call the pod-restart endpoint, and\nis preferred over a raw Kubernetes-version comparison.',
    })
    .exactOptional(),
})

export type KubernetesKubernetesVersionResponse = z.infer<
  typeof KubernetesKubernetesVersionResponseSchema
>

export const KubernetesManifestDryRunPayloadSchema = z.object({
  manifests: z
    .array(z.string())
    .meta({
      description:
        'The manifests to validate. Each entry may hold several YAML documents separated by "---".',
      examples: [['apiVersion: v1\nkind: ConfigMap\nmetadata:\n  name: app-config']],
    })
    .exactOptional(),
  namespace: z
    .string()
    .meta({
      description:
        'The namespace applied to namespaced resources that do not declare one. A resource declaring a different namespace is rejected.',
      examples: ['default'],
    })
    .exactOptional(),
})

export type KubernetesManifestDryRunPayload = z.infer<typeof KubernetesManifestDryRunPayloadSchema>

export const KubernetesManifestDryRunResultSchema = z.object({
  documentIndex: z
    .int()
    .meta({
      description:
        'The zero-based position of the document among the non-empty documents of all manifests. It identifies a document rejected before its resource could be named, such as malformed YAML.',
      examples: [0],
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({ examples: ['ConfigMap'] })
    .exactOptional(),
  message: z
    .string()
    .meta({ description: 'The reason the resource was rejected. Empty when the resource passed.' })
    .exactOptional(),
  name: z
    .string()
    .meta({ examples: ['app-config'] })
    .exactOptional(),
  namespace: z
    .string()
    .meta({ examples: ['default'] })
    .exactOptional(),
  status: z
    .string()
    .meta({ description: 'Either "pass" or "fail".', examples: ['pass'] })
    .exactOptional(),
})

export type KubernetesManifestDryRunResult = z.infer<typeof KubernetesManifestDryRunResultSchema>

export const KubernetesManifestDryRunResponseSchema = z.object({
  results: z.array(KubernetesManifestDryRunResultSchema).exactOptional(),
})

export type KubernetesManifestDryRunResponse = z.infer<
  typeof KubernetesManifestDryRunResponseSchema
>

export const KubernetesNamespacesToggleSystemPayloadSchema = z.object({
  System: z
    .boolean()
    .meta({
      description: 'Toggle the system state of this namespace to true or false',
      examples: [true],
    })
    .exactOptional(),
})

export type KubernetesNamespacesToggleSystemPayload = z.infer<
  typeof KubernetesNamespacesToggleSystemPayloadSchema
>

export const PortainerLDAPGroupSearchSettingsSchema = z.object({
  GroupAttribute: z
    .string()
    .meta({
      description: 'LDAP attribute which denotes the group membership',
      examples: ['member'],
    })
    .exactOptional(),
  GroupBaseDN: z
    .string()
    .meta({
      description:
        'The distinguished name of the element from which the LDAP server will search for groups',
      examples: ['dc=ldap,dc=domain,dc=tld'],
    })
    .exactOptional(),
  GroupFilter: z
    .string()
    .meta({
      description: 'The LDAP search filter used to select group elements, optional',
      examples: ['(objectClass=account'],
    })
    .exactOptional(),
})

export type PortainerLDAPGroupSearchSettings = z.infer<
  typeof PortainerLDAPGroupSearchSettingsSchema
>

export const PortainerLDAPSearchSettingsSchema = z.object({
  BaseDN: z
    .string()
    .meta({
      description:
        'The distinguished name of the element from which the LDAP server will search for users',
      examples: ['dc=ldap,dc=domain,dc=tld'],
    })
    .exactOptional(),
  Filter: z
    .string()
    .meta({
      description: 'Optional LDAP search filter used to select user elements',
      examples: ['(objectClass=account)'],
    })
    .exactOptional(),
  UserNameAttribute: z
    .string()
    .meta({ description: 'LDAP attribute which denotes the username', examples: ['uid'] })
    .exactOptional(),
})

export type PortainerLDAPSearchSettings = z.infer<typeof PortainerLDAPSearchSettingsSchema>

export const PortainerTLSConfigurationSchema = z.object({
  TLS: z.boolean().meta({ description: 'Use TLS', examples: [true] }),
  TLSCACert: z
    .string()
    .meta({ description: 'Path to the TLS CA certificate file', examples: ['/data/tls/ca.pem'] })
    .exactOptional(),
  TLSCert: z
    .string()
    .meta({
      description: 'Path to the TLS client certificate file',
      examples: ['/data/tls/cert.pem'],
    })
    .exactOptional(),
  TLSKey: z
    .string()
    .meta({ description: 'Path to the TLS client key file', examples: ['/data/tls/key.pem'] })
    .exactOptional(),
  TLSSkipVerify: z
    .boolean()
    .meta({
      description: 'Skip the verification of the server TLS certificate',
      examples: [false],
    }),
})

export type PortainerTLSConfiguration = z.infer<typeof PortainerTLSConfigurationSchema>

export const PortainerLDAPSettingsSchema = z.object({
  AnonymousMode: z
    .boolean()
    .meta({
      description:
        'Enable this option if the server is configured for Anonymous access. When enabled, ReaderDN and Password will not be used',
      examples: [true],
    })
    .exactOptional(),
  AutoCreateUsers: z
    .boolean()
    .meta({
      description: 'Automatically provision users and assign them to matching LDAP group names',
      examples: [true],
    })
    .exactOptional(),
  GroupSearchSettings: z.array(PortainerLDAPGroupSearchSettingsSchema).exactOptional(),
  Password: z
    .string()
    .meta({
      description: 'Password of the account that will be used to search users',
      examples: ['readonly-password'],
    })
    .exactOptional(),
  ReaderDN: z
    .string()
    .meta({
      description: 'Account that will be used to search for users',
      examples: ['cn=readonly-account,dc=ldap,dc=domain,dc=tld'],
    })
    .exactOptional(),
  SearchSettings: z.array(PortainerLDAPSearchSettingsSchema).exactOptional(),
  StartTLS: z
    .boolean()
    .meta({ description: 'Whether LDAP connection should use StartTLS', examples: [true] })
    .exactOptional(),
  TLSConfig: PortainerTLSConfigurationSchema.exactOptional(),
  URL: z
    .string()
    .meta({
      description: 'URL or IP address of the LDAP server',
      examples: ['myldap.domain.tld:389'],
    })
    .exactOptional(),
})

export type PortainerLDAPSettings = z.infer<typeof PortainerLDAPSettingsSchema>

export const LdapCheckPayloadSchema = z.object({
  LDAPSettings: PortainerLDAPSettingsSchema.exactOptional(),
})

export type LdapCheckPayload = z.infer<typeof LdapCheckPayloadSchema>

export const MotdMotdSchema = z.object({
  ContentLayout: z.record(z.string(), z.string()).exactOptional(),
  Hash: z.array(z.int()).exactOptional(),
  Message: z.string().exactOptional(),
  Style: z.string().exactOptional(),
  Title: z.string().exactOptional(),
})

export type MotdMotd = z.infer<typeof MotdMotdSchema>

export const Oauth2AuthStyleSchema = z.union([z.literal(0), z.literal(1), z.literal(2)])

export type Oauth2AuthStyle = z.infer<typeof Oauth2AuthStyleSchema>

export const PlatformContainerPlatformSchema = z.enum([
  'Docker',
  'Docker Standalone',
  'Docker Swarm',
  'Kubernetes',
  'Podman',
])

export type PlatformContainerPlatform = z.infer<typeof PlatformContainerPlatformSchema>

export const PortainerAPIKeySchema = z.object({
  dateCreated: z
    .int()
    .meta({ description: 'Unix timestamp (UTC) when the API key was created' })
    .exactOptional(),
  description: z
    .string()
    .meta({ examples: ['portainer-api-key'] })
    .exactOptional(),
  digest: z
    .string()
    .meta({ description: 'Digest represents SHA256 hash of the raw API key' })
    .exactOptional(),
  id: z
    .int()
    .meta({ examples: [1] })
    .exactOptional(),
  lastUsed: z
    .int()
    .meta({ description: 'Unix timestamp (UTC) when the API key was last used' })
    .exactOptional(),
  prefix: z.string().meta({ description: 'API key identifier (7 char prefix)' }).exactOptional(),
  userId: z
    .int()
    .meta({ examples: [1] })
    .exactOptional(),
})

export type PortainerAPIKey = z.infer<typeof PortainerAPIKeySchema>

export const PortainerSourceStatusSchema = z.union([z.literal(0), z.literal(1), z.literal(2)])

export type PortainerSourceStatus = z.infer<typeof PortainerSourceStatusSchema>

export const PortainerArtifactFileSchema = z.object({
  hash: z
    .string()
    .meta({ examples: ['abc123'] })
    .exactOptional(),
  path: z
    .string()
    .meta({ examples: ['portainer.yaml'] })
    .exactOptional(),
  pathError: z.string().exactOptional(),
  pathStatus: PortainerSourceStatusSchema.exactOptional(),
  ref: z
    .string()
    .meta({ examples: ['refs/heads/main'] })
    .exactOptional(),
  refError: z.string().exactOptional(),
  refStatus: PortainerSourceStatusSchema.exactOptional(),
  sourceId: z.int().exactOptional(),
})

export type PortainerArtifactFile = z.infer<typeof PortainerArtifactFileSchema>

export const PortainerArtifactSchema = z.object({
  edgeGroups: z.array(z.int()).exactOptional(),
  edgeStackId: z.int().exactOptional(),
  envGroups: z.array(z.int()).exactOptional(),
  envIds: z.array(z.int()).exactOptional(),
  files: z.array(PortainerArtifactFileSchema).exactOptional(),
  stackId: z.int().exactOptional(),
})

export type PortainerArtifact = z.infer<typeof PortainerArtifactSchema>

export const PortainerAuthenticationMethodSchema = z.union([
  z.literal(0),
  z.literal(1),
  z.literal(2),
  z.literal(3),
])

export type PortainerAuthenticationMethod = z.infer<typeof PortainerAuthenticationMethodSchema>

export const PortainerAuthorizationsSchema = z.record(z.string(), z.boolean())

export type PortainerAuthorizations = z.infer<typeof PortainerAuthorizationsSchema>

export const PortainerAutoUpdateSettingsSchema = z.object({
  ForcePullImage: z
    .boolean()
    .meta({ description: 'Pull latest image', examples: [false] })
    .exactOptional(),
  ForceUpdate: z
    .boolean()
    .meta({ description: 'Force update ignores repo changes', examples: [false] })
    .exactOptional(),
  Interval: z
    .string()
    .meta({
      description:
        'Auto update interval\nDeprecated: polling interval now lives on the associated Source (Source.Interval).\nKept for DB backwards-compatibility only; new code must not read or write this field.',
      examples: ['1m30s'],
    })
    .exactOptional(),
  JobID: z
    .string()
    .meta({ description: 'Autoupdate job id', examples: ['15'] })
    .exactOptional(),
  Webhook: z
    .string()
    .meta({
      description: 'A UUID generated from client',
      examples: ['05de31a2-79fa-4644-9c12-faa67e5c49f0'],
    })
    .exactOptional(),
})

export type PortainerAutoUpdateSettings = z.infer<typeof PortainerAutoUpdateSettingsSchema>

export const PortainerAzureCredentialsSchema = z.object({
  ApplicationID: z
    .string()
    .meta({
      description: 'Azure application ID',
      examples: ['eag7cdo9-o09l-9i83-9dO9-f0b23oe78db4'],
    }),
  AuthenticationKey: z
    .string()
    .meta({
      description: 'Azure authentication key',
      examples: ['cOrXoK/1D35w8YQ8nH1/8ZGwzz45JIYD5jxHKXEQknk='],
    }),
  TenantID: z
    .string()
    .meta({ description: 'Azure tenant ID', examples: ['34ddc78d-4fel-2358-8cc1-df84c8o839f5'] }),
})

export type PortainerAzureCredentials = z.infer<typeof PortainerAzureCredentialsSchema>

export const PortainerResourceAccessLevelSchema = z.union([z.literal(0), z.literal(1)])

export type PortainerResourceAccessLevel = z.infer<typeof PortainerResourceAccessLevelSchema>

export const PortainerTeamResourceAccessSchema = z.object({
  AccessLevel: PortainerResourceAccessLevelSchema.exactOptional(),
  TeamId: z.int().exactOptional(),
})

export type PortainerTeamResourceAccess = z.infer<typeof PortainerTeamResourceAccessSchema>

export const PortainerResourceControlTypeSchema = z.union([
  z.literal(0),
  z.literal(1),
  z.literal(2),
  z.literal(3),
  z.literal(4),
  z.literal(5),
  z.literal(6),
  z.literal(7),
  z.literal(8),
  z.literal(9),
])

export type PortainerResourceControlType = z.infer<typeof PortainerResourceControlTypeSchema>

export const PortainerUserResourceAccessSchema = z.object({
  AccessLevel: PortainerResourceAccessLevelSchema.exactOptional(),
  UserId: z.int().exactOptional(),
})

export type PortainerUserResourceAccess = z.infer<typeof PortainerUserResourceAccessSchema>

export const PortainerResourceControlSchema = z.object({
  AccessLevel: PortainerResourceAccessLevelSchema.exactOptional(),
  AdministratorsOnly: z
    .boolean()
    .meta({ description: 'Permit access to resource only to admins', examples: [true] })
    .exactOptional(),
  Id: z
    .int()
    .meta({ description: 'ResourceControl Identifier', examples: [1] })
    .exactOptional(),
  OwnerId: z
    .int()
    .meta({ description: 'Deprecated fields\nDeprecated in DBVersion == 2' })
    .exactOptional(),
  Public: z
    .boolean()
    .meta({ description: 'Permit access to the associated resource to any user', examples: [true] })
    .exactOptional(),
  ResourceId: z
    .string()
    .meta({
      description:
        'Docker resource identifier on which access control will be applied.\\\nIn the case of a resource control applied to a stack, use the stack name as identifier',
      examples: ['617c5f22bb9b023d6daab7cba43a57576f83492867bc767d1c59416b065e5f08'],
    })
    .exactOptional(),
  SubResourceIds: z
    .array(z.string())
    .meta({
      description: 'List of Docker resources that will inherit this access control',
      examples: [['617c5f22bb9b023d6daab7cba43a57576f83492867bc767d1c59416b065e5f08']],
    })
    .exactOptional(),
  System: z.boolean().exactOptional(),
  TeamAccesses: z.array(PortainerTeamResourceAccessSchema).exactOptional(),
  Type: PortainerResourceControlTypeSchema.meta({
    description:
      'Type of Docker resource. Valid values are: 1- container, 2 -service\n3 - volume, 4 - secret, 5 - stack, 6 - config or 7 - custom template',
    examples: [1],
  }).exactOptional(),
  UserAccesses: z.array(PortainerUserResourceAccessSchema).exactOptional(),
})

export type PortainerResourceControl = z.infer<typeof PortainerResourceControlSchema>

export const PortainerCustomTemplateSchema = z.object({
  CreatedByUserId: z
    .int()
    .meta({ description: 'User identifier who created this template', examples: [3] })
    .exactOptional(),
  Description: z
    .string()
    .meta({ description: 'Description of the template', examples: ['High performance web server'] })
    .exactOptional(),
  EdgeTemplate: z
    .boolean()
    .meta({
      description: 'EdgeTemplate indicates if this template purpose for Edge Stack',
      examples: [false],
    })
    .exactOptional(),
  EntryPoint: z
    .string()
    .meta({ description: 'Path to the Stack file', examples: ['docker-compose.yml'] })
    .exactOptional(),
  GitConfig: GittypesRepoConfigSchema.exactOptional(),
  Id: z
    .int()
    .meta({ description: 'CustomTemplate Identifier', examples: [1] })
    .exactOptional(),
  IsComposeFormat: z
    .boolean()
    .meta({
      description:
        'IsComposeFormat indicates if the Kubernetes template is created from a Docker Compose file',
      examples: [false],
    })
    .exactOptional(),
  Logo: z
    .string()
    .meta({
      description: "URL of the template's logo",
      examples: ['https://portainer.io/img/logo.svg'],
    })
    .exactOptional(),
  Note: z
    .string()
    .meta({
      description: 'A note that will be displayed in the UI. Supports HTML content',
      examples: ['This is my <b>custom</b> template'],
    })
    .exactOptional(),
  Platform: PortainerCustomTemplatePlatformSchema.meta({
    description:
      "Platform associated to the template.\nValid values are: 1 - 'linux', 2 - 'windows'",
    examples: [1],
  }).exactOptional(),
  ProjectPath: z
    .string()
    .meta({
      description: 'Path on disk to the repository hosting the Stack file',
      examples: ['/data/custom_template/3'],
    })
    .exactOptional(),
  ResourceControl: PortainerResourceControlSchema.exactOptional(),
  Title: z
    .string()
    .meta({ description: 'Title of the template', examples: ['Nginx'] })
    .exactOptional(),
  Type: PortainerStackTypeSchema.meta({
    description: 'Type of created stack:\n* 1 - swarm\n* 2 - compose\n* 3 - kubernetes',
    examples: [1],
  }).exactOptional(),
  Variables: z.array(PortainerCustomTemplateVariableDefinitionSchema).exactOptional(),
  artifact: PortainerArtifactSchema.exactOptional(),
})

export type PortainerCustomTemplate = z.infer<typeof PortainerCustomTemplateSchema>

export const PortainerDockerSnapshotRawSchema = z.object({})

export type PortainerDockerSnapshotRaw = z.infer<typeof PortainerDockerSnapshotRawSchema>

export const PortainerDockerSnapshotSchema = z.object({
  ContainerCount: z.int(),
  DiagnosticsData: PortainerDiagnosticsDataSchema.exactOptional(),
  DockerSnapshotRaw: PortainerDockerSnapshotRawSchema.exactOptional(),
  DockerVersion: z.string(),
  GpuUseAll: z.boolean(),
  GpuUseList: z.array(z.string()).exactOptional(),
  HealthyContainerCount: z.int(),
  ImageCount: z.int(),
  IsPodman: z.boolean(),
  NodeCount: z.int(),
  PerformanceMetrics: PortainerPerformanceMetricsSchema.exactOptional(),
  RunningContainerCount: z.int(),
  ServiceCount: z.int(),
  StackCount: z.int(),
  StoppedContainerCount: z.int(),
  Swarm: z.boolean(),
  Time: z.int(),
  TotalCPU: z.int(),
  TotalMemory: z.int(),
  UnhealthyContainerCount: z.int(),
  VolumeCount: z.int(),
})

export type PortainerDockerSnapshot = z.infer<typeof PortainerDockerSnapshotSchema>

export const PortainerEcrDataSchema = z.object({
  Region: z
    .string()
    .meta({ examples: ['ap-southeast-2'] })
    .exactOptional(),
})

export type PortainerEcrData = z.infer<typeof PortainerEcrDataSchema>

export const PortainerEdgeSchema = z.object({
  AsyncMode: z
    .boolean()
    .meta({ description: 'Deprecated 2.18', examples: [false] })
    .exactOptional(),
  CommandInterval: z
    .int()
    .meta({
      description:
        'The command list interval for edge agent - used in edge async mode (in seconds)',
      examples: [5],
    })
    .exactOptional(),
  PingInterval: z
    .int()
    .meta({
      description: 'The ping interval for edge agent - used in edge async mode (in seconds)',
      examples: [5],
    })
    .exactOptional(),
  SnapshotInterval: z
    .int()
    .meta({
      description: 'The snapshot interval for edge agent - used in edge async mode (in seconds)',
      examples: [5],
    })
    .exactOptional(),
})

export type PortainerEdge = z.infer<typeof PortainerEdgeSchema>

export const RoarRoarPortainerEndpointIDSchema = z.object({})

export type RoarRoarPortainerEndpointID = z.infer<typeof RoarRoarPortainerEndpointIDSchema>

export const PortainerEdgeGroupSchema = z.object({
  Dynamic: z.boolean().exactOptional(),
  EndpointIds: RoarRoarPortainerEndpointIDSchema.exactOptional(),
  Endpoints: z
    .array(z.int())
    .meta({ description: 'Deprecated: only used for API responses' })
    .exactOptional(),
  Id: z
    .int()
    .meta({ description: 'EdgeGroup Identifier', examples: [1] })
    .exactOptional(),
  Name: z.string().exactOptional(),
  PartialMatch: z.boolean().exactOptional(),
  TagIds: z.array(z.int()).exactOptional(),
})

export type PortainerEdgeGroup = z.infer<typeof PortainerEdgeGroupSchema>

export const PortainerEdgeJobEndpointMetaSchema = z.object({
  CollectLogs: z.boolean().exactOptional(),
  LogsStatus: PortainerEdgeJobLogsStatusSchema.exactOptional(),
})

export type PortainerEdgeJobEndpointMeta = z.infer<typeof PortainerEdgeJobEndpointMetaSchema>

export const PortainerEdgeJobSchema = z.object({
  Created: z.int().exactOptional(),
  CronExpression: z.string().exactOptional(),
  EdgeGroups: z.array(z.int()).exactOptional(),
  Endpoints: z.record(z.string(), PortainerEdgeJobEndpointMetaSchema).exactOptional(),
  GroupLogsCollection: z
    .record(z.string(), PortainerEdgeJobEndpointMetaSchema)
    .meta({ description: 'Field used for log collection of Endpoints belonging to EdgeGroups' })
    .exactOptional(),
  Id: z
    .int()
    .meta({ description: 'EdgeJob Identifier', examples: [1] })
    .exactOptional(),
  Name: z.string().exactOptional(),
  Recurring: z.boolean().exactOptional(),
  ScriptPath: z.string().exactOptional(),
  Version: z.int().exactOptional(),
})

export type PortainerEdgeJob = z.infer<typeof PortainerEdgeJobSchema>

export const PortainerStackDeploymentInfoSchema = z.object({
  AdditionalFiles: z
    .array(z.string())
    .meta({ description: 'AdditionalFiles are the additional files used for deploying the stack' })
    .exactOptional(),
  ConfigFilePath: z
    .string()
    .meta({
      description:
        'ConfigFilePath is the path to the config file in the git repository used for deploying the stack',
    })
    .exactOptional(),
  ConfigHash: z
    .string()
    .meta({
      description:
        'ConfigHash is the commit hash of the git repository used for deploying the stack',
    })
    .exactOptional(),
  FileVersion: z
    .int()
    .meta({ description: 'FileVersion is the version of the stack file, used to detect changes' })
    .exactOptional(),
  ReferenceName: z
    .string()
    .meta({
      description: 'ReferenceName is the git reference (branch/tag) used for deploying the stack',
    })
    .exactOptional(),
  RepositoryURL: z
    .string()
    .meta({ description: 'RepositoryURL is the git repository URL used for deploying the stack' })
    .exactOptional(),
  SourceID: z
    .int()
    .meta({ description: 'SourceID is the Source used for deploying the stack' })
    .exactOptional(),
  Version: z
    .int()
    .meta({
      description:
        'Version is the version of the stack and also is the deployed version in edge agent',
    })
    .exactOptional(),
})

export type PortainerStackDeploymentInfo = z.infer<typeof PortainerStackDeploymentInfoSchema>

export const PortainerEdgeStackStatusDetailsSchema = z.object({
  Acknowledged: z.boolean().exactOptional(),
  Error: z.boolean().exactOptional(),
  ImagesPulled: z.boolean().exactOptional(),
  Ok: z.boolean().exactOptional(),
  Pending: z.boolean().exactOptional(),
  RemoteUpdateSuccess: z.boolean().exactOptional(),
  Remove: z.boolean().exactOptional(),
})

export type PortainerEdgeStackStatusDetails = z.infer<typeof PortainerEdgeStackStatusDetailsSchema>

export const PortainerEdgeStackDeploymentStatusSchema = z.object({
  Error: z.string().exactOptional(),
  RollbackTo: z.int().meta({ description: 'EE only feature' }).exactOptional(),
  Time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Type: PortainerEdgeStackStatusTypeSchema.exactOptional(),
  Version: z.int().exactOptional(),
})

export type PortainerEdgeStackDeploymentStatus = z.infer<
  typeof PortainerEdgeStackDeploymentStatusSchema
>

export const PortainerEdgeStackStatusSchema = z.object({
  DeploymentInfo: PortainerStackDeploymentInfoSchema.meta({
    description: 'EE only feature',
  }).exactOptional(),
  Details: PortainerEdgeStackStatusDetailsSchema.meta({
    description: 'Deprecated',
  }).exactOptional(),
  EndpointID: z.int().exactOptional(),
  Error: z.string().meta({ description: 'Deprecated' }).exactOptional(),
  ReadyRePullImage: z
    .boolean()
    .meta({
      description:
        'ReadyRePullImage is a flag to indicate whether the auto update is trigger to re-pull image',
    })
    .exactOptional(),
  Status: z.array(PortainerEdgeStackDeploymentStatusSchema).exactOptional(),
  Type: PortainerEdgeStackStatusTypeSchema.meta({ description: 'Deprecated' }).exactOptional(),
})

export type PortainerEdgeStackStatus = z.infer<typeof PortainerEdgeStackStatusSchema>

export const PortainerEdgeStackSchema = z.object({
  CreatedBy: z
    .string()
    .meta({ description: 'The username which created this stack', examples: ['admin'] })
    .exactOptional(),
  CreatedByUserId: z
    .string()
    .meta({ description: 'The username id which created this stack', examples: ['1'] })
    .exactOptional(),
  CreationDate: z
    .int()
    .meta({ description: 'StatusArray    map[EndpointID][]EdgeStackStatus `json:"StatusArray"`' })
    .exactOptional(),
  DeploymentType: PortainerEdgeStackDeploymentTypeSchema.exactOptional(),
  EdgeGroups: z.array(z.int()).exactOptional(),
  EntryPoint: z.string().exactOptional(),
  Id: z
    .int()
    .meta({ description: 'EdgeStack Identifier', examples: [1] })
    .exactOptional(),
  ManifestPath: z.string().exactOptional(),
  Name: z.string().exactOptional(),
  NumDeployments: z.int().exactOptional(),
  ProjectPath: z.string().exactOptional(),
  Status: z.record(z.string(), PortainerEdgeStackStatusSchema).exactOptional(),
  UseManifestNamespaces: z
    .boolean()
    .meta({ description: "Uses the manifest's namespaces instead of the default one" })
    .exactOptional(),
  Version: z.int().exactOptional(),
})

export type PortainerEdgeStack = z.infer<typeof PortainerEdgeStackSchema>

export const PortainerEnvironmentAgentDataSchema = z.object({
  Version: z
    .string()
    .meta({ examples: ['1.0.0'] })
    .exactOptional(),
})

export type PortainerEnvironmentAgentData = z.infer<typeof PortainerEnvironmentAgentDataSchema>

export const PortainerEnvironmentEdgeSettingsSchema = z.object({
  AsyncMode: z
    .boolean()
    .meta({ description: 'Whether the device has been started in edge async mode' }),
  CommandInterval: z
    .int()
    .meta({
      description: 'The command list interval for edge agent - used in edge async mode [seconds]',
      examples: [60],
    }),
  PingInterval: z
    .int()
    .meta({
      description: 'The ping interval for edge agent - used in edge async mode [seconds]',
      examples: [60],
    }),
  SnapshotInterval: z
    .int()
    .meta({
      description: 'The snapshot interval for edge agent - used in edge async mode [seconds]',
      examples: [60],
    }),
})

export type PortainerEnvironmentEdgeSettings = z.infer<
  typeof PortainerEnvironmentEdgeSettingsSchema
>

export const PortainerEndpointSecuritySettingsSchema = z.object({
  allowBindMountsForRegularUsers: z
    .boolean()
    .meta({
      description:
        'Whether non-administrator should be able to use bind mounts when creating containers',
      examples: [false],
    }),
  allowContainerCapabilitiesForRegularUsers: z
    .boolean()
    .meta({
      description: 'Whether non-administrator should be able to use container capabilities',
      examples: [true],
    }),
  allowDeviceMappingForRegularUsers: z
    .boolean()
    .meta({
      description: 'Whether non-administrator should be able to use device mapping',
      examples: [true],
    }),
  allowHostNamespaceForRegularUsers: z
    .boolean()
    .meta({
      description: 'Whether non-administrator should be able to use the host pid',
      examples: [true],
    }),
  allowPrivilegedModeForRegularUsers: z
    .boolean()
    .meta({
      description:
        'Whether non-administrator should be able to use privileged mode when creating containers',
      examples: [false],
    }),
  allowSecurityOptForRegularUsers: z
    .boolean()
    .meta({
      description: 'Whether non-administrator should be able to use security-opt settings',
      examples: [true],
    }),
  allowStackManagementForRegularUsers: z
    .boolean()
    .meta({
      description: 'Whether non-administrator should be able to manage stacks',
      examples: [true],
    }),
  allowSysctlSettingForRegularUsers: z
    .boolean()
    .meta({
      description: 'Whether non-administrator should be able to use sysctl settings',
      examples: [true],
    }),
  allowVolumeBrowserForRegularUsers: z
    .boolean()
    .meta({
      description: 'Whether non-administrator should be able to browse volumes',
      examples: [true],
    }),
  enableHostManagementFeatures: z
    .boolean()
    .meta({ description: 'Whether host management features are enabled', examples: [true] }),
})

export type PortainerEndpointSecuritySettings = z.infer<
  typeof PortainerEndpointSecuritySettingsSchema
>

export const PortainerEndpointStatusSchema = z.union([z.literal(0), z.literal(1), z.literal(2)])

export type PortainerEndpointStatus = z.infer<typeof PortainerEndpointStatusSchema>

export const PortainerEndpointSchema = z.object({
  Agent: PortainerEnvironmentAgentDataSchema,
  AzureCredentials: PortainerAzureCredentialsSchema.exactOptional(),
  ComposeSyntaxMaxVersion: z
    .string()
    .meta({ description: 'Maximum version of docker-compose', examples: ['3.8'] }),
  ContainerEngine: z
    .string()
    .meta({
      description:
        "ContainerEngine represents the container engine type. This can be 'docker' or 'podman' when interacting directly with these environments, otherwise '' for kubernetes environments.",
      examples: ['docker'],
    }),
  Edge: PortainerEnvironmentEdgeSettingsSchema,
  EdgeCheckinInterval: z
    .int()
    .meta({ description: 'The check in interval for edge agent (in seconds)', examples: [5] }),
  EdgeID: z
    .string()
    .meta({
      description: 'The identifier of the edge agent associated with this environment(endpoint)',
    })
    .exactOptional(),
  EdgeKey: z.string().meta({ description: 'The key which is used to map the agent to Portainer' }),
  EnableGPUManagement: z.boolean().exactOptional(),
  Gpus: z.array(PortainerPairSchema).exactOptional(),
  GroupId: z.int().meta({ description: 'Environment(Endpoint) group identifier', examples: [1] }),
  Heartbeat: z
    .boolean()
    .meta({
      description: 'Heartbeat indicates the heartbeat status of an edge environment',
      examples: [true],
    })
    .exactOptional(),
  Id: z.int().meta({ description: 'Environment(Endpoint) Identifier', examples: [1] }),
  Kubernetes: PortainerKubernetesDataSchema.meta({ description: 'Associated Kubernetes data' }),
  LastCheckInDate: z
    .int()
    .meta({ description: 'LastCheckInDate mark last check-in date on checkin' }),
  Name: z
    .string()
    .meta({ description: 'Environment(Endpoint) name', examples: ['my-environment'] }),
  PublicURL: z
    .string()
    .meta({
      description: 'URL or IP address where exposed containers will be reachable',
      examples: ['docker.mydomain.tld:2375'],
    }),
  SecuritySettings: PortainerEndpointSecuritySettingsSchema.meta({
    description: 'Environment(Endpoint) specific security settings',
  }),
  Snapshots: z
    .array(PortainerDockerSnapshotSchema)
    .meta({ description: 'List of snapshots' })
    .exactOptional(),
  Status: PortainerEndpointStatusSchema.meta({
    description:
      'The status of the environment(endpoint) (1 - up, 2 - down, 3 - provisioning, 4 - error)',
    examples: [1],
  }).exactOptional(),
  TLSConfig: PortainerTLSConfigurationSchema,
  TagIds: z
    .array(z.int())
    .meta({
      description: 'List of tag identifiers to which this environment(endpoint) is associated',
    })
    .exactOptional(),
  TeamAccessPolicies: PortainerTeamAccessPoliciesSchema.meta({
    description: 'List of team identifiers authorized to connect to this environment(endpoint)',
  }).exactOptional(),
  Type: PortainerEndpointTypeSchema.meta({
    description:
      'Environment(Endpoint) environment(endpoint) type. 1 for a Docker environment(endpoint), 2 for an agent on Docker environment(endpoint) or 3 for an Azure environment(endpoint).',
    examples: [1],
  }),
  URL: z
    .string()
    .meta({
      description: 'URL or IP address of the Docker host associated to this environment(endpoint)',
      examples: ['docker.mydomain.tld:2375'],
    }),
  UserAccessPolicies: PortainerUserAccessPoliciesSchema.meta({
    description: 'List of user identifiers authorized to connect to this environment(endpoint)',
  }).exactOptional(),
  UserTrusted: z
    .boolean()
    .meta({ description: 'Whether the device has been trusted or not by the user' })
    .exactOptional(),
})

export type PortainerEndpoint = z.infer<typeof PortainerEndpointSchema>

export const PortainerEndpointGroupSchema = z.object({
  Description: z
    .string()
    .meta({
      description: 'Description associated to the environment(endpoint) group',
      examples: ['Environment(Endpoint) group description'],
    }),
  Id: z.int().meta({ description: 'Environment(Endpoint) group Identifier', examples: [1] }),
  Name: z
    .string()
    .meta({ description: 'Environment(Endpoint) group name', examples: ['my-environment-group'] }),
  TagIds: z
    .array(z.int())
    .meta({ description: 'List of tags associated to this environment(endpoint) group' })
    .exactOptional(),
  TeamAccessPolicies: PortainerTeamAccessPoliciesSchema.exactOptional(),
  UserAccessPolicies: PortainerUserAccessPoliciesSchema.exactOptional(),
})

export type PortainerEndpointGroup = z.infer<typeof PortainerEndpointGroupSchema>

export const PortainerGithubRegistryDataSchema = z.object({
  OrganisationName: z.string().exactOptional(),
  UseOrganisation: z.boolean().exactOptional(),
})

export type PortainerGithubRegistryData = z.infer<typeof PortainerGithubRegistryDataSchema>

export const PortainerGitlabRegistryDataSchema = z.object({
  InstanceURL: z.string().exactOptional(),
  ProjectId: z.int().exactOptional(),
  ProjectPath: z.string().exactOptional(),
})

export type PortainerGitlabRegistryData = z.infer<typeof PortainerGitlabRegistryDataSchema>

export const PortainerGlobalDeploymentOptionsSchema = z.object({
  hideStacksFunctionality: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
})

export type PortainerGlobalDeploymentOptions = z.infer<
  typeof PortainerGlobalDeploymentOptionsSchema
>

export const PortainerHelmUserRepositorySchema = z.object({
  Id: z
    .int()
    .meta({ description: 'Membership Identifier', examples: [1] })
    .exactOptional(),
  URL: z
    .string()
    .meta({ description: 'Helm repository URL', examples: ['https://charts.bitnami.com/bitnami'] })
    .exactOptional(),
  UserId: z
    .int()
    .meta({ description: 'User identifier', examples: [1] })
    .exactOptional(),
})

export type PortainerHelmUserRepository = z.infer<typeof PortainerHelmUserRepositorySchema>

export const PortainerInternalAuthSettingsSchema = z.object({
  RequiredPasswordLength: z.int().exactOptional(),
})

export type PortainerInternalAuthSettings = z.infer<typeof PortainerInternalAuthSettingsSchema>

export const PortainerK8sNamespaceInfoSchema = z.object({
  Annotations: z.record(z.string(), z.string()).exactOptional(),
  CreationDate: z.string().exactOptional(),
  Id: z.string().exactOptional(),
  IsDefault: z.boolean().exactOptional(),
  IsSystem: z.boolean().exactOptional(),
  Name: z.string().exactOptional(),
  NamespaceOwner: z.string().exactOptional(),
  ResourceQuota: V1ResourceQuotaSchema.exactOptional(),
  Status: V1NamespaceStatusSchema.exactOptional(),
  UnhealthyEventCount: z.int().exactOptional(),
})

export type PortainerK8sNamespaceInfo = z.infer<typeof PortainerK8sNamespaceInfoSchema>

export const PortainerK8sNodeLimitsSchema = z.object({
  CPU: z.int().exactOptional(),
  Memory: z.int().exactOptional(),
})

export type PortainerK8sNodeLimits = z.infer<typeof PortainerK8sNodeLimitsSchema>

export const PortainerK8sNodesLimitsSchema = z.record(z.string(), PortainerK8sNodeLimitsSchema)

export type PortainerK8sNodesLimits = z.infer<typeof PortainerK8sNodesLimitsSchema>

export const PortainerMembershipRoleSchema = z.union([z.literal(0), z.literal(1), z.literal(2)])

export type PortainerMembershipRole = z.infer<typeof PortainerMembershipRoleSchema>

export const PortainerOAuthSettingsSchema = z.object({
  AccessTokenURI: z.string().exactOptional(),
  AuthStyle: Oauth2AuthStyleSchema.exactOptional(),
  AuthorizationURI: z.string().exactOptional(),
  ClientID: z.string().exactOptional(),
  ClientSecret: z.string().exactOptional(),
  DefaultTeamID: z.int().exactOptional(),
  KubeSecretKey: z.array(z.int()).exactOptional(),
  LogoutURI: z.string().exactOptional(),
  OAuthAutoCreateUsers: z.boolean().exactOptional(),
  RedirectURI: z.string().exactOptional(),
  ResourceURI: z.string().exactOptional(),
  SSO: z.boolean().exactOptional(),
  Scopes: z.string().exactOptional(),
  UserIdentifier: z.string().exactOptional(),
})

export type PortainerOAuthSettings = z.infer<typeof PortainerOAuthSettingsSchema>

export const PortainerQuayRegistryDataSchema = z.object({
  OrganisationName: z.string().exactOptional(),
  UseOrganisation: z.boolean().exactOptional(),
})

export type PortainerQuayRegistryData = z.infer<typeof PortainerQuayRegistryDataSchema>

export const PortainerRegistryTypeSchema = z.union([
  z.literal(0),
  z.literal(1),
  z.literal(2),
  z.literal(3),
  z.literal(4),
  z.literal(5),
  z.literal(6),
  z.literal(7),
  z.literal(8),
])

export type PortainerRegistryType = z.infer<typeof PortainerRegistryTypeSchema>

export const PortainerRegistryManagementConfigurationSchema = z.object({
  AccessToken: z.string().exactOptional(),
  AccessTokenExpiry: z.int().exactOptional(),
  Authentication: z.boolean().exactOptional(),
  Ecr: PortainerEcrDataSchema.exactOptional(),
  Password: z.string().exactOptional(),
  TLSConfig: PortainerTLSConfigurationSchema.exactOptional(),
  Type: PortainerRegistryTypeSchema.exactOptional(),
  Username: z.string().exactOptional(),
})

export type PortainerRegistryManagementConfiguration = z.infer<
  typeof PortainerRegistryManagementConfigurationSchema
>

export const PortainerRegistryAccessPoliciesSchema = z.object({
  Namespaces: z
    .array(z.string())
    .meta({
      description:
        'Kubernetes specific fields (with kubernetes, namespaces have access to a registry, if users/teams have access to the same namespace, they have access to the registry)',
    })
    .exactOptional(),
  TeamAccessPolicies: PortainerTeamAccessPoliciesSchema.exactOptional(),
  UserAccessPolicies: PortainerUserAccessPoliciesSchema.meta({
    description: 'Docker specific fields (with docker, users/teams have access to a registry)',
  }).exactOptional(),
})

export type PortainerRegistryAccessPolicies = z.infer<typeof PortainerRegistryAccessPoliciesSchema>

export const PortainerRegistryAccessesSchema = z.record(
  z.string(),
  PortainerRegistryAccessPoliciesSchema,
)

export type PortainerRegistryAccesses = z.infer<typeof PortainerRegistryAccessesSchema>

export const PortainerRegistrySchema = z.object({
  AccessToken: z.string().meta({ description: 'Stores temporary access token' }).exactOptional(),
  AccessTokenExpiry: z.int().exactOptional(),
  Authentication: z
    .boolean()
    .meta({ description: 'Is authentication against this registry enabled', examples: [true] })
    .exactOptional(),
  AuthorizedTeams: z
    .array(z.int())
    .meta({ description: 'Deprecated in DBVersion == 18' })
    .exactOptional(),
  AuthorizedUsers: z
    .array(z.int())
    .meta({ description: 'Deprecated in DBVersion == 18' })
    .exactOptional(),
  BaseURL: z
    .string()
    .meta({
      description: 'Base URL, introduced for ProGet registry',
      examples: ['registry.mydomain.tld:2375'],
    })
    .exactOptional(),
  Ecr: PortainerEcrDataSchema.exactOptional(),
  Github: PortainerGithubRegistryDataSchema.exactOptional(),
  Gitlab: PortainerGitlabRegistryDataSchema.exactOptional(),
  Id: z
    .int()
    .meta({ description: 'Registry Identifier', examples: [1] })
    .exactOptional(),
  ManagementConfiguration: PortainerRegistryManagementConfigurationSchema.exactOptional(),
  Name: z
    .string()
    .meta({ description: 'Registry Name', examples: ['my-registry'] })
    .exactOptional(),
  Password: z
    .string()
    .meta({
      description: 'Password or SecretAccessKey used to authenticate against this registry',
      examples: ['registry_password'],
    })
    .exactOptional(),
  Quay: PortainerQuayRegistryDataSchema.exactOptional(),
  RegistryAccesses: PortainerRegistryAccessesSchema.exactOptional(),
  TeamAccessPolicies: PortainerTeamAccessPoliciesSchema.meta({
    description: 'Deprecated in DBVersion == 31',
  }).exactOptional(),
  Type: PortainerRegistryTypeSchema.meta({
    description:
      'Registry Type (1 - Quay, 2 - Azure, 3 - Custom, 4 - Gitlab, 5 - ProGet, 6 - DockerHub, 7 - ECR)',
  }).exactOptional(),
  URL: z
    .string()
    .meta({
      description: 'URL or IP address of the Docker registry',
      examples: ['registry.mydomain.tld:2375'],
    })
    .exactOptional(),
  UserAccessPolicies: PortainerUserAccessPoliciesSchema.meta({
    description: 'Deprecated fields\nDeprecated in DBVersion == 31',
  }).exactOptional(),
  Username: z
    .string()
    .meta({
      description: 'Username or AccessKeyID used to authenticate against this registry',
      examples: ['registry user'],
    })
    .exactOptional(),
})

export type PortainerRegistry = z.infer<typeof PortainerRegistrySchema>

export const PortainerRoleSchema = z.object({
  Authorizations: PortainerAuthorizationsSchema.meta({
    description: 'Authorizations associated to a role',
  }).exactOptional(),
  Description: z
    .string()
    .meta({
      description: 'Role description',
      examples: ['Read-only access of all resources in an environment(endpoint)'],
    })
    .exactOptional(),
  Id: z
    .int()
    .meta({ description: 'Role Identifier', examples: [1] })
    .exactOptional(),
  Name: z
    .string()
    .meta({ description: 'Role name', examples: ['HelpDesk'] })
    .exactOptional(),
  Priority: z.int().exactOptional(),
})

export type PortainerRole = z.infer<typeof PortainerRoleSchema>

export const PortainerSSLSettingsSchema = z.object({
  certPath: z.string().exactOptional(),
  httpEnabled: z.boolean().exactOptional(),
  keyPath: z.string().exactOptional(),
  selfSigned: z.boolean().exactOptional(),
})

export type PortainerSSLSettings = z.infer<typeof PortainerSSLSettingsSchema>

export const PortainerSettingsSchema = z.object({
  AgentSecret: z
    .string()
    .meta({ description: 'Container environment parameter AGENT_SECRET' })
    .exactOptional(),
  AllowBindMountsForRegularUsers: z.boolean().exactOptional(),
  AllowContainerCapabilitiesForRegularUsers: z.boolean().exactOptional(),
  AllowDeviceMappingForRegularUsers: z.boolean().exactOptional(),
  AllowHostNamespaceForRegularUsers: z.boolean().exactOptional(),
  AllowPrivilegedModeForRegularUsers: z.boolean().exactOptional(),
  AllowStackManagementForRegularUsers: z.boolean().exactOptional(),
  AllowVolumeBrowserForRegularUsers: z.boolean().exactOptional(),
  AuthenticationMethod: PortainerAuthenticationMethodSchema.meta({
    description:
      'Active authentication method for the Portainer instance. Valid values are: 1 for internal, 2 for LDAP, or 3 for oauth',
    examples: [1],
  }).exactOptional(),
  BlackListedLabels: z
    .array(PortainerPairSchema)
    .meta({
      description:
        'A list of label name & value that will be used to hide containers when querying containers',
    })
    .exactOptional(),
  DisplayDonationHeader: z.boolean().meta({ description: 'Deprecated fields' }).exactOptional(),
  DisplayExternalContributors: z.boolean().exactOptional(),
  Edge: PortainerEdgeSchema.exactOptional(),
  EdgeAgentCheckinInterval: z
    .int()
    .meta({
      description: 'The default check in interval for edge agent (in seconds)',
      examples: [5],
    })
    .exactOptional(),
  EdgePortainerUrl: z
    .string()
    .meta({ description: 'EdgePortainerURL is the URL that is exposed to edge agents' })
    .exactOptional(),
  EnableEdgeComputeFeatures: z
    .boolean()
    .meta({ description: 'Whether edge compute features are enabled' })
    .exactOptional(),
  EnableHostManagementFeatures: z
    .boolean()
    .meta({ description: 'Deprecated fields v26' })
    .exactOptional(),
  EnforceEdgeID: z
    .boolean()
    .meta({
      description: 'EnforceEdgeID makes Portainer store the Edge ID instead of accepting anyone',
      examples: [false],
    })
    .exactOptional(),
  FeatureFlagSettings: z.record(z.string(), z.boolean()).exactOptional(),
  ForceSecureCookies: z
    .boolean()
    .meta({
      description:
        'ForceSecureCookies forces the Secure attribute on auth cookies regardless of detected scheme.\nEnable when Portainer runs behind a TLS-terminating proxy.',
      examples: [false],
    })
    .exactOptional(),
  GlobalDeploymentOptions: PortainerGlobalDeploymentOptionsSchema.meta({
    description: 'Deployment options for encouraging git ops workflows',
  }).exactOptional(),
  HelmRepositoryURL: z
    .string()
    .meta({
      description: 'Helm repository URL, defaults to "https://charts.bitnami.com/bitnami"',
      examples: ['https://charts.bitnami.com/bitnami'],
    })
    .exactOptional(),
  InternalAuthSettings: PortainerInternalAuthSettingsSchema.exactOptional(),
  IsDockerDesktopExtension: z.boolean().exactOptional(),
  KubeconfigExpiry: z
    .string()
    .meta({ description: 'The expiry of a Kubeconfig', examples: ['24h'] })
    .exactOptional(),
  KubectlShellImage: z
    .string()
    .meta({
      description: 'KubectlImage, defaults to portainer/kubectl-shell',
      examples: ['portainer/kubectl-shell'],
    })
    .exactOptional(),
  LDAPSettings: PortainerLDAPSettingsSchema.exactOptional(),
  LogoURL: z
    .string()
    .meta({
      description:
        'URL to a logo that will be displayed on the login page as well as on top of the sidebar. Will use default Portainer logo when value is empty string',
      examples: ['https://mycompany.mydomain.tld/logo.png'],
    })
    .exactOptional(),
  OAuthSettings: PortainerOAuthSettingsSchema.exactOptional(),
  SnapshotInterval: z
    .string()
    .meta({
      description: 'The interval in which environment(endpoint) snapshots are created',
      examples: ['5m'],
    })
    .exactOptional(),
  TemplatesURL: z
    .string()
    .meta({
      description:
        'URL to the templates that will be displayed in the UI when navigating to App Templates',
      examples: ['https://raw.githubusercontent.com/portainer/templates/master/templates.json'],
    })
    .exactOptional(),
  TrustOnFirstConnect: z
    .boolean()
    .meta({
      description: 'TrustOnFirstConnect makes Portainer accepting edge agent connection by default',
      examples: [false],
    })
    .exactOptional(),
  UserSessionTimeout: z
    .string()
    .meta({ description: 'The duration of a user session', examples: ['5m'] })
    .exactOptional(),
})

export type PortainerSettings = z.infer<typeof PortainerSettingsSchema>

export const PortainerSourceTypeSchema = z.union([
  z.literal(0),
  z.literal(1),
  z.literal(2),
  z.literal(3),
])

export type PortainerSourceType = z.infer<typeof PortainerSourceTypeSchema>

export const PortainerSourceSchema = z.object({
  administratorsOnly: z.boolean().exactOptional(),
  git: GittypesGitSourceSchema.exactOptional(),
  helm: PortainerHelmConfigSchema.exactOptional(),
  id: z
    .int()
    .meta({ examples: [1] })
    .exactOptional(),
  interval: z
    .string()
    .meta({ examples: ['5m'] })
    .exactOptional(),
  lastSync: z
    .int()
    .meta({ examples: [1587399600] })
    .exactOptional(),
  name: z
    .string()
    .meta({ examples: ['my-source'] })
    .exactOptional(),
  ownerID: z.int().exactOptional(),
  public: z.boolean().exactOptional(),
  registry: PortainerRegistrySchema.exactOptional(),
  status: PortainerSourceStatusSchema.exactOptional(),
  statusError: z.string().exactOptional(),
  teamAccesses: z.array(z.int()).exactOptional(),
  type: PortainerSourceTypeSchema.meta({ examples: [1] }).exactOptional(),
  userAccesses: z.array(z.int()).exactOptional(),
})

export type PortainerSource = z.infer<typeof PortainerSourceSchema>

export const PortainerStackStatusSchema = z.union([
  z.literal(0),
  z.literal(1),
  z.literal(2),
  z.literal(3),
  z.literal(4),
])

export type PortainerStackStatus = z.infer<typeof PortainerStackStatusSchema>

export const PortainerStackDeploymentStatusSchema = z.object({
  Message: z.string().meta({ description: 'populated on Error entries' }).exactOptional(),
  Status: PortainerStackStatusSchema.exactOptional(),
  Time: z.int().exactOptional(),
})

export type PortainerStackDeploymentStatus = z.infer<typeof PortainerStackDeploymentStatusSchema>

export const PortainerStackOptionSchema = z.object({
  HelmAtomic: z
    .boolean()
    .meta({
      description:
        'Enable atomic rollback on failure (Helm --atomic flag for Kubernetes Helm stacks)',
      examples: [false],
    })
    .exactOptional(),
  Prune: z
    .boolean()
    .meta({ description: 'Prune services that are no longer referenced', examples: [false] })
    .exactOptional(),
})

export type PortainerStackOption = z.infer<typeof PortainerStackOptionSchema>

export const PortainerStackSchema = z.object({
  AdditionalFiles: z
    .array(z.string())
    .meta({ description: 'Only applies when deploying stack with multiple files' })
    .exactOptional(),
  AutoUpdate: PortainerAutoUpdateSettingsSchema.meta({
    description: 'The GitOps update settings of a git stack',
  }).exactOptional(),
  CreatedBy: z
    .string()
    .meta({ description: 'The username which created this stack', examples: ['admin'] })
    .exactOptional(),
  CreationDate: z
    .int()
    .meta({ description: 'The date in unix time when stack was created', examples: [1587399600] })
    .exactOptional(),
  CurrentDeploymentInfo: PortainerStackDeploymentInfoSchema.meta({
    description:
      'CurrentDeploymentInfo records the git repository state at the time of the last actual deployment.',
  }).exactOptional(),
  DeploymentStartStatus: PortainerStackStatusSchema.meta({
    description:
      'DeploymentStartStatus is the stack status captured when the current\ndeployment starts. It is used by deployment logic during the current\ndeployment attempt and is cleared/replaced when a new deployment begins.',
    examples: [1],
  }).exactOptional(),
  DeploymentStatus: z
    .array(PortainerStackDeploymentStatusSchema)
    .meta({
      description:
        'DeploymentStatus records the status progression of the current deployment.\nCleared when a new deployment starts.',
    })
    .exactOptional(),
  EndpointId: z
    .int()
    .meta({
      description:
        'Environment(Endpoint) identifier. Reference the environment(endpoint) that will be used for deployment',
      examples: [1],
    })
    .exactOptional(),
  EntryPoint: z
    .string()
    .meta({
      description:
        'EntryPoint is the path to the config file relative to the project root.\nNOTE: For git stacks this mirrors GitConfig.ConfigFilePath and the two are kept in sync\nby stackUpdateGit. The deploy command builder (compose_unpacker_cmd_builder) uses this\nfield directly; Kubernetes deploy and git clone operations use GitConfig.ConfigFilePath.',
      examples: ['docker-compose.yml'],
    })
    .exactOptional(),
  Env: z
    .array(PortainerPairSchema)
    .meta({ description: 'A list of environment(endpoint) variables used during stack deployment' })
    .exactOptional(),
  FromAppTemplate: z
    .boolean()
    .meta({ description: 'Whether the stack is from a app template', examples: [false] })
    .exactOptional(),
  GitConfig: GittypesRepoConfigSchema.meta({
    description:
      'GitConfig is the git repository configuration for git-backed stacks.\nDeprecated: loaded from Source via WorkflowID; kept for DB backwards-compatibility only.\nNon-migration code must not read or write this field; use Source records instead.',
  }).exactOptional(),
  Id: z
    .int()
    .meta({ description: 'Stack Identifier', examples: [1] })
    .exactOptional(),
  Name: z
    .string()
    .meta({ description: 'Stack name', examples: ['myStack'] })
    .exactOptional(),
  Namespace: z
    .string()
    .meta({
      description: 'Kubernetes namespace if stack is a kube application',
      examples: ['default'],
    })
    .exactOptional(),
  Option: PortainerStackOptionSchema.meta({
    description: 'The stack deployment option',
  }).exactOptional(),
  ProjectPath: z
    .string()
    .meta({
      description: 'Path on disk to the repository hosting the Stack file',
      examples: ['/data/compose/myStack_jpofkc0i9uo9wtx1zesuk649w'],
    })
    .exactOptional(),
  ResourceControl: PortainerResourceControlSchema.exactOptional(),
  Status: PortainerStackStatusSchema.meta({
    description: 'Stack status (1 - active, 2 - inactive, 3 - deploying, 4 - error)',
    examples: [1],
  }).exactOptional(),
  SwarmId: z
    .string()
    .meta({
      description: 'Cluster identifier of the Swarm cluster where the stack is deployed',
      examples: ['jpofkc0i9uo9wtx1zesuk649w'],
    })
    .exactOptional(),
  Type: PortainerStackTypeSchema.meta({
    description: 'Stack type. 1 for a Swarm stack, 2 for a Compose stack',
    examples: [2],
  }).exactOptional(),
  UpdateDate: z
    .int()
    .meta({
      description: 'The date in unix time when stack was last updated',
      examples: [1587399600],
    })
    .exactOptional(),
  UpdatedBy: z
    .string()
    .meta({ description: 'The username which last updated this stack', examples: ['bob'] })
    .exactOptional(),
  WorkflowID: z
    .int()
    .meta({
      description: 'WorkflowID is the ID of the Workflow that owns the Source for this stack.',
    })
    .exactOptional(),
})

export type PortainerStack = z.infer<typeof PortainerStackSchema>

export const PortainerTagSchema = z.object({
  EndpointGroups: z
    .record(z.string(), z.boolean())
    .meta({ description: 'A set of environment(endpoint) group ids that have this tag' })
    .exactOptional(),
  Endpoints: z
    .record(z.string(), z.boolean())
    .meta({ description: 'A set of environment(endpoint) ids that have this tag' })
    .exactOptional(),
  ID: z
    .int()
    .meta({ description: 'Tag identifier', examples: [1] })
    .exactOptional(),
  Name: z
    .string()
    .meta({ description: 'Tag name', examples: ['org/acme'] })
    .exactOptional(),
})

export type PortainerTag = z.infer<typeof PortainerTagSchema>

export const PortainerTeamSchema = z.object({
  DenyPortainerAccess: z
    .boolean()
    .meta({
      description: 'Whether members of this team are denied access to Portainer itself (EE only)',
      examples: [false],
    })
    .exactOptional(),
  Id: z
    .int()
    .meta({ description: 'Team Identifier', examples: [1] })
    .exactOptional(),
  Name: z
    .string()
    .meta({ description: 'Team name', examples: ['developers'] })
    .exactOptional(),
})

export type PortainerTeam = z.infer<typeof PortainerTeamSchema>

export const PortainerTeamMembershipSchema = z.object({
  Id: z
    .int()
    .meta({ description: 'Membership Identifier', examples: [1] })
    .exactOptional(),
  Role: PortainerMembershipRoleSchema.meta({
    description: 'Team role (1 for team leader and 2 for team member)',
    examples: [1],
  }).exactOptional(),
  TeamID: z
    .int()
    .meta({ description: 'Team identifier', examples: [1] })
    .exactOptional(),
  UserID: z
    .int()
    .meta({ description: 'User identifier', examples: [1] })
    .exactOptional(),
})

export type PortainerTeamMembership = z.infer<typeof PortainerTeamMembershipSchema>

export const PortainerTemplateEnvSelectSchema = z.object({
  default: z
    .boolean()
    .meta({ description: 'Will set this choice as the default choice', examples: [false] })
    .exactOptional(),
  text: z
    .string()
    .meta({ description: 'Some text that will displayed as a choice', examples: ['text value'] })
    .exactOptional(),
  value: z
    .string()
    .meta({ description: 'A value that will be associated to the choice', examples: ['value'] })
    .exactOptional(),
})

export type PortainerTemplateEnvSelect = z.infer<typeof PortainerTemplateEnvSelectSchema>

export const PortainerTemplateEnvSchema = z.object({
  default: z
    .string()
    .meta({
      description: 'Default value that will be set for the variable',
      examples: ['default_value'],
    })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description: 'Content of the tooltip that will be generated in the UI',
      examples: ['MySQL root account password'],
    })
    .exactOptional(),
  label: z
    .string()
    .meta({
      description: 'Text for the label that will be generated in the UI',
      examples: ['Root password'],
    })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description: 'name of the environment(endpoint) variable',
      examples: ['MYSQL_ROOT_PASSWORD'],
    })
    .exactOptional(),
  preset: z
    .boolean()
    .meta({
      description: 'If set to true, will not generate any input for this variable in the UI',
      examples: [false],
    })
    .exactOptional(),
  select: z
    .array(PortainerTemplateEnvSelectSchema)
    .meta({
      description: 'A list of name/value that will be used to generate a dropdown in the UI',
    })
    .exactOptional(),
})

export type PortainerTemplateEnv = z.infer<typeof PortainerTemplateEnvSchema>

export const PortainerTemplateRepositorySchema = z.object({
  stackfile: z
    .string()
    .meta({
      description: 'Path to the stack file inside the git repository',
      examples: ['./subfolder/docker-compose.yml'],
    })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description:
        'URL of a git repository used to deploy a stack template. Mandatory for a Swarm/Compose stack template',
      examples: ['https://github.com/portainer/portainer-compose'],
    })
    .exactOptional(),
})

export type PortainerTemplateRepository = z.infer<typeof PortainerTemplateRepositorySchema>

export const PortainerTemplateTypeSchema = z.union([
  z.literal(0),
  z.literal(1),
  z.literal(2),
  z.literal(3),
])

export type PortainerTemplateType = z.infer<typeof PortainerTemplateTypeSchema>

export const PortainerTemplateVolumeSchema = z.object({
  bind: z
    .string()
    .meta({ description: 'Path on the host', examples: ['/tmp'] })
    .exactOptional(),
  container: z
    .string()
    .meta({ description: 'Path inside the container', examples: ['/data'] })
    .exactOptional(),
  readonly: z
    .boolean()
    .meta({ description: 'Whether the volume used should be readonly', examples: [true] })
    .exactOptional(),
})

export type PortainerTemplateVolume = z.infer<typeof PortainerTemplateVolumeSchema>

export const PortainerTemplateSchema = z.object({
  administrator_only: z
    .boolean()
    .meta({
      description: 'Whether the template should be available to administrators only',
      examples: [true],
    })
    .exactOptional(),
  categories: z
    .array(z.string())
    .meta({
      description: 'A list of categories associated to the template',
      examples: [['database']],
    })
    .exactOptional(),
  command: z
    .string()
    .meta({
      description: 'The command that will be executed in a container template',
      examples: ['ls -lah'],
    })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'Description of the template', examples: ['High performance web server'] })
    .exactOptional(),
  env: z
    .array(PortainerTemplateEnvSchema)
    .meta({
      description: 'A list of environment(endpoint) variables used during the template deployment',
    })
    .exactOptional(),
  hostname: z
    .string()
    .meta({ description: 'Container hostname', examples: ['mycontainer'] })
    .exactOptional(),
  id: z
    .int()
    .meta({ description: 'Mandatory container/stack fields\nTemplate Identifier', examples: [1] })
    .exactOptional(),
  image: z
    .string()
    .meta({
      description:
        'Mandatory container fields\nImage associated to a container template. Mandatory for a container template',
      examples: ['nginx:latest'],
    })
    .exactOptional(),
  interactive: z
    .boolean()
    .meta({
      description:
        'Whether the container should be started in\ninteractive mode (-i -t equivalent on the CLI)',
      examples: [true],
    })
    .exactOptional(),
  labels: z.array(PortainerPairSchema).meta({ description: 'Container labels' }).exactOptional(),
  logo: z
    .string()
    .meta({
      description: "URL of the template's logo",
      examples: ['https://portainer.io/img/logo.svg'],
    })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'Optional stack/container fields\nDefault name for the stack/container to be used on deployment',
      examples: ['mystackname'],
    })
    .exactOptional(),
  network: z
    .string()
    .meta({
      description:
        'Name of a network that will be used on container deployment if it exists inside the environment(endpoint)',
      examples: ['mynet'],
    })
    .exactOptional(),
  note: z
    .string()
    .meta({
      description: 'A note that will be displayed in the UI. Supports HTML content',
      examples: ['This is my <b>custom</b> template'],
    })
    .exactOptional(),
  platform: z
    .string()
    .meta({
      description:
        "Platform associated to the template.\nValid values are: 'linux', 'windows' or leave empty for multi-platform",
      examples: ['linux'],
    })
    .exactOptional(),
  ports: z
    .array(z.string())
    .meta({ description: 'A list of ports exposed by the container', examples: [['8080:80/tcp']] })
    .exactOptional(),
  privileged: z
    .boolean()
    .meta({
      description: 'Whether the container should be started in privileged mode',
      examples: [true],
    })
    .exactOptional(),
  registry: z
    .string()
    .meta({
      description:
        'Optional container fields\nThe URL of a registry associated to the image for a container template',
      examples: ['quay.io'],
    })
    .exactOptional(),
  repository: PortainerTemplateRepositorySchema.meta({
    description: 'Mandatory stack fields',
  }).exactOptional(),
  restart_policy: z
    .string()
    .meta({ description: 'Container restart policy', examples: ['on-failure'] })
    .exactOptional(),
  stackFile: z
    .string()
    .meta({ description: 'Mandatory Edge stack fields\nStack file used for this template' })
    .exactOptional(),
  title: z
    .string()
    .meta({ description: 'Title of the template', examples: ['Nginx'] })
    .exactOptional(),
  type: PortainerTemplateTypeSchema.meta({
    description:
      'Template type. Valid values are: 1 (container), 2 (Swarm stack), 3 (Compose stack), 4 (Compose edge stack)',
    examples: [1],
  }).exactOptional(),
  volumes: z
    .array(PortainerTemplateVolumeSchema)
    .meta({ description: 'A list of volumes used during the container template deployment' })
    .exactOptional(),
})

export type PortainerTemplate = z.infer<typeof PortainerTemplateSchema>

export const PortainerUserRoleSchema = z.union([z.literal(0), z.literal(1), z.literal(2)])

export type PortainerUserRole = z.infer<typeof PortainerUserRoleSchema>

export const PortainerUserThemeSettingsSchema = z.object({
  color: z
    .enum(['dark', 'light', 'highcontrast', 'auto', ''])
    .meta({ description: 'Color represents the color theme of the UI', examples: ['dark'] })
    .exactOptional(),
})

export type PortainerUserThemeSettings = z.infer<typeof PortainerUserThemeSettingsSchema>

export const PortainerUserSchema = z.object({
  Id: z.int().meta({ description: 'User Identifier', examples: [1] }),
  Role: PortainerUserRoleSchema.meta({
    description: 'User role (1 for administrator account and 2 for regular account)',
    examples: [1],
  }),
  ThemeSettings: PortainerUserThemeSettingsSchema.exactOptional(),
  TokenIssueAt: z
    .int()
    .meta({ examples: [1] })
    .exactOptional(),
  UseCache: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  Username: z.string().meta({ examples: ['bob'] }),
})

export type PortainerUser = z.infer<typeof PortainerUserSchema>

export const PortainerWebhookTypeSchema = z.union([z.literal(0), z.literal(1)])

export type PortainerWebhookType = z.infer<typeof PortainerWebhookTypeSchema>

export const PortainerWebhookSchema = z.object({
  EndpointId: z.int().exactOptional(),
  Id: z
    .int()
    .meta({ description: 'Webhook Identifier', examples: [1] })
    .exactOptional(),
  RegistryId: z.int().exactOptional(),
  ResourceId: z.string().exactOptional(),
  Token: z.string().exactOptional(),
  Type: PortainerWebhookTypeSchema.meta({
    description: 'Type of webhook (1 - service)',
  }).exactOptional(),
})

export type PortainerWebhook = z.infer<typeof PortainerWebhookSchema>

export const RegistriesRegistryConfigurePayloadSchema = z.object({
  Authentication: z
    .boolean()
    .meta({ description: 'Is authentication against this registry enabled', examples: [false] }),
  Password: z
    .string()
    .meta({
      description:
        'Password used to authenticate against this registry. required when Authentication is true',
      examples: ['registry_password'],
    })
    .exactOptional(),
  Region: z.string().meta({ description: 'ECR region' }).exactOptional(),
  TLS: z
    .boolean()
    .meta({ description: 'Use TLS', examples: [true] })
    .exactOptional(),
  TLSCACertFile: z
    .array(z.int32())
    .meta({ description: 'The TLS CA certificate file' })
    .exactOptional(),
  TLSCertFile: z
    .array(z.int32())
    .meta({ description: 'The TLS client certificate file' })
    .exactOptional(),
  TLSKeyFile: z.array(z.int32()).meta({ description: 'The TLS client key file' }).exactOptional(),
  TLSSkipVerify: z
    .boolean()
    .meta({ description: 'Skip the verification of the server TLS certificate', examples: [false] })
    .exactOptional(),
  Username: z
    .string()
    .meta({
      description:
        'Username used to authenticate against this registry. Required when Authentication is true',
      examples: ['registry_user'],
    })
    .exactOptional(),
})

export type RegistriesRegistryConfigurePayload = z.infer<
  typeof RegistriesRegistryConfigurePayloadSchema
>

export const RegistriesRegistryCreatePayloadSchema = z.object({
  Authentication: z
    .boolean()
    .meta({ description: 'Is authentication against this registry enabled', examples: [false] }),
  BaseURL: z
    .string()
    .meta({
      description: 'BaseURL required for ProGet registry',
      examples: ['registry.mydomain.tld:2375'],
    })
    .exactOptional(),
  Ecr: PortainerEcrDataSchema.meta({
    description: 'ECR specific details, required when type = 7',
  }).exactOptional(),
  Gitlab: PortainerGitlabRegistryDataSchema.meta({
    description: 'Gitlab specific details, required when type = 4',
  }).exactOptional(),
  Name: z
    .string()
    .meta({
      description: 'Name that will be used to identify this registry',
      examples: ['my-registry'],
    }),
  Password: z
    .string()
    .meta({
      description:
        'Password used to authenticate against this registry. required when Authentication is true',
      examples: ['registry_password'],
    })
    .exactOptional(),
  Quay: PortainerQuayRegistryDataSchema.meta({
    description: 'Quay specific details, required when type = 1',
  }).exactOptional(),
  TLS: z
    .boolean()
    .meta({ description: 'Use TLS', examples: [true] })
    .exactOptional(),
  Type: PortainerRegistryTypeSchema.meta({
    description:
      'Registry Type. Valid values are:\n\t1 (Quay.io),\n\t2 (Azure container registry),\n\t3 (custom registry),\n\t4 (Gitlab registry),\n\t5 (ProGet registry),\n\t6 (DockerHub)\n\t7 (ECR)',
    examples: [1],
  }),
  URL: z
    .string()
    .meta({
      description: 'URL or IP address of the Docker registry',
      examples: ['registry.mydomain.tld:2375/feed'],
    }),
  Username: z
    .string()
    .meta({
      description:
        'Username used to authenticate against this registry. Required when Authentication is true',
      examples: ['registry_user'],
    })
    .exactOptional(),
})

export type RegistriesRegistryCreatePayload = z.infer<typeof RegistriesRegistryCreatePayloadSchema>

export const RegistriesRegistryPingPayloadSchema = z.object({
  Password: z
    .string()
    .meta({
      description: 'Password used to authenticate against this registry',
      examples: ['registry_password'],
    })
    .exactOptional(),
  TLS: z
    .boolean()
    .meta({ description: 'Use TLS', examples: [true] })
    .exactOptional(),
  Type: PortainerRegistryTypeSchema.meta({
    description:
      'Registry Type. Valid values are:\n\t1 (Quay.io),\n\t2 (Azure container registry),\n\t3 (custom registry),\n\t4 (Gitlab registry),\n\t5 (ProGet registry),\n\t6 (DockerHub)\n\t7 (ECR)\n\t8 (Github registry)',
    examples: [6],
  }),
  URL: z
    .string()
    .meta({
      description: 'URL or IP address of the Docker registry',
      examples: ['registry-1.docker.io'],
    }),
  Username: z
    .string()
    .meta({
      description: 'Username used to authenticate against this registry',
      examples: ['registry_user'],
    })
    .exactOptional(),
})

export type RegistriesRegistryPingPayload = z.infer<typeof RegistriesRegistryPingPayloadSchema>

export const RegistriesRegistryPingResponseSchema = z.object({
  message: z
    .string()
    .meta({
      description: 'Message provides details about the connection test result',
      examples: ['Registry connection successful'],
    })
    .exactOptional(),
  success: z
    .boolean()
    .meta({
      description: 'Success indicates if the registry connection was successful',
      examples: [true],
    })
    .exactOptional(),
})

export type RegistriesRegistryPingResponse = z.infer<typeof RegistriesRegistryPingResponseSchema>

export const RegistriesRegistryUpdatePayloadSchema = z.object({
  Authentication: z
    .boolean()
    .meta({ description: 'Is authentication against this registry enabled', examples: [false] }),
  BaseURL: z
    .string()
    .meta({
      description: 'BaseURL is used for quay registry',
      examples: ['registry.mydomain.tld:2375'],
    })
    .exactOptional(),
  Ecr: PortainerEcrDataSchema.meta({ description: 'ECR data' }).exactOptional(),
  Name: z
    .string()
    .meta({
      description: 'Name that will be used to identify this registry',
      examples: ['my-registry'],
    }),
  Password: z
    .string()
    .meta({
      description:
        'Password used to authenticate against this registry. required when Authentication is true',
      examples: ['registry_password'],
    })
    .exactOptional(),
  Quay: PortainerQuayRegistryDataSchema.meta({ description: 'Quay data' }).exactOptional(),
  RegistryAccesses: PortainerRegistryAccessesSchema.meta({
    description: 'Registry access control',
  }).exactOptional(),
  URL: z
    .string()
    .meta({
      description: 'URL or IP address of the Docker registry',
      examples: ['registry.mydomain.tld:2375'],
    }),
  Username: z
    .string()
    .meta({
      description:
        'Username used to authenticate against this registry. Required when Authentication is true',
      examples: ['registry_user'],
    })
    .exactOptional(),
})

export type RegistriesRegistryUpdatePayload = z.infer<typeof RegistriesRegistryUpdatePayloadSchema>

export const ReleaseFileSchema = z.object({
  data: z
    .array(z.int())
    .meta({ description: 'Data is the template as byte data.' })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'Name is the path-like name of the template.' })
    .exactOptional(),
})

export type ReleaseFile = z.infer<typeof ReleaseFileSchema>

export const ReleaseDependencySchema = z.object({
  alias: z
    .string()
    .meta({ description: 'Alias usable alias to be used for the chart' })
    .exactOptional(),
  condition: z
    .string()
    .meta({
      description:
        'A yaml path that resolves to a boolean, used for enabling/disabling charts (e.g. subchart1.enabled )',
    })
    .exactOptional(),
  enabled: z
    .boolean()
    .meta({ description: 'Enabled bool determines if chart should be loaded' })
    .exactOptional(),
  'import-values': z
    .array(z.any())
    .meta({
      description:
        'ImportValues holds the mapping of source values to parent key to be imported. Each item can be a\nstring or pair of child/parent sublist items.',
    })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description:
        "Name is the name of the dependency.\n\nThis must mach the name in the dependency's Chart.yaml.",
    })
    .exactOptional(),
  repository: z
    .string()
    .meta({
      description:
        'The URL to the repository.\n\nAppending `index.yaml` to this string should result in a URL that can be\nused to fetch the repository index.',
    })
    .exactOptional(),
  tags: z
    .array(z.string())
    .meta({ description: 'Tags can be used to group charts for enabling/disabling together' })
    .exactOptional(),
  version: z
    .string()
    .meta({
      description:
        'Version is the version (range) of this chart.\n\nA lock file will always produce a single version, while a dependency\nmay contain a semantic version range.',
    })
    .exactOptional(),
})

export type ReleaseDependency = z.infer<typeof ReleaseDependencySchema>

export const ReleaseLockSchema = z.object({
  dependencies: z
    .array(ReleaseDependencySchema)
    .meta({
      description: 'Dependencies is the list of dependencies that this lock file has locked.',
    })
    .exactOptional(),
  digest: z
    .string()
    .meta({ description: 'Digest is a hash of the dependencies in Chart.yaml.' })
    .exactOptional(),
  generated: z
    .string()
    .meta({ description: 'Generated is the date the lock file was last generated.' })
    .exactOptional(),
})

export type ReleaseLock = z.infer<typeof ReleaseLockSchema>

export const ReleaseMaintainerSchema = z.object({
  email: z
    .string()
    .meta({ description: 'Email is an optional email address to contact the named maintainer' })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'Name is a user name or organization name' })
    .exactOptional(),
  url: z
    .string()
    .meta({ description: 'URL is an optional URL to an address for the named maintainer' })
    .exactOptional(),
})

export type ReleaseMaintainer = z.infer<typeof ReleaseMaintainerSchema>

export const ReleaseMetadataSchema = z.object({
  annotations: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Annotations are additional mappings uninterpreted by Helm,\nmade available for inspection by other applications.',
    })
    .exactOptional(),
  apiVersion: z
    .string()
    .meta({ description: 'The API Version of this chart. Required.' })
    .exactOptional(),
  appVersion: z
    .string()
    .meta({ description: 'The version of the application enclosed inside of this chart.' })
    .exactOptional(),
  condition: z
    .string()
    .meta({ description: 'The condition to check to enable chart' })
    .exactOptional(),
  dependencies: z
    .array(ReleaseDependencySchema)
    .meta({ description: 'Dependencies are a list of dependencies for a chart.' })
    .exactOptional(),
  deprecated: z
    .boolean()
    .meta({ description: 'Whether or not this chart is deprecated' })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'A one-sentence description of the chart' })
    .exactOptional(),
  home: z
    .string()
    .meta({ description: 'The URL to a relevant project page, git repo, or contact person' })
    .exactOptional(),
  icon: z.string().meta({ description: 'The URL to an icon file.' }).exactOptional(),
  keywords: z.array(z.string()).meta({ description: 'A list of string keywords' }).exactOptional(),
  kubeVersion: z
    .string()
    .meta({
      description:
        'KubeVersion is a SemVer constraint specifying the version of Kubernetes required.',
    })
    .exactOptional(),
  maintainers: z
    .array(ReleaseMaintainerSchema)
    .meta({
      description: 'A list of name and URL/email address combinations for the maintainer(s)',
    })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the chart. Required.' }).exactOptional(),
  sources: z
    .array(z.string())
    .meta({ description: 'Source is the URL to the source code of this chart' })
    .exactOptional(),
  tags: z.string().meta({ description: 'The tags to check to enable chart' }).exactOptional(),
  type: z
    .string()
    .meta({ description: 'Specifies the chart type: application or library' })
    .exactOptional(),
  version: z
    .string()
    .meta({ description: 'A SemVer 2 conformant version string of the chart. Required.' })
    .exactOptional(),
})

export type ReleaseMetadata = z.infer<typeof ReleaseMetadataSchema>

export const ReleaseChartSchema = z.object({
  files: z
    .array(ReleaseFileSchema)
    .meta({
      description: 'Files are miscellaneous files in a chart archive,\ne.g. README, LICENSE, etc.',
    })
    .exactOptional(),
  lock: ReleaseLockSchema.meta({
    description: 'Lock is the contents of Chart.lock.',
  }).exactOptional(),
  metadata: ReleaseMetadataSchema.meta({
    description: 'Metadata is the contents of the Chartfile.',
  }).exactOptional(),
  schema: z
    .array(z.int())
    .meta({ description: 'Schema is an optional JSON schema for imposing structure on Values' })
    .exactOptional(),
  templates: z
    .array(ReleaseFileSchema)
    .meta({ description: 'Templates for this chart.' })
    .exactOptional(),
  values: z
    .record(z.string(), z.any())
    .meta({ description: 'Values are default config for this chart.' })
    .exactOptional(),
})

export type ReleaseChart = z.infer<typeof ReleaseChartSchema>

export const ReleaseChartReferenceSchema = z.object({
  chartPath: z.string().exactOptional(),
  registryID: z.int().exactOptional(),
  repoURL: z.string().exactOptional(),
})

export type ReleaseChartReference = z.infer<typeof ReleaseChartReferenceSchema>

export const UnstructuredUnstructuredSchema = z.object({
  Object: z
    .any()
    .meta({
      description:
        'Object is a JSON compatible map with string, float, int, bool, []interface{}, or\nmap[string]interface{}\nchildren.',
    })
    .exactOptional(),
})

export type UnstructuredUnstructured = z.infer<typeof UnstructuredUnstructuredSchema>

export const ReleaseInfoSchema = z.object({
  deleted: z
    .string()
    .meta({ description: 'Deleted tracks when this object was deleted.' })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'Description is human-friendly "log entry" about this release.' })
    .exactOptional(),
  first_deployed: z
    .string()
    .meta({ description: 'FirstDeployed is when the release was first deployed.' })
    .exactOptional(),
  last_deployed: z
    .string()
    .meta({ description: 'LastDeployed is when the release was last deployed.' })
    .exactOptional(),
  notes: z
    .string()
    .meta({ description: 'Contains the rendered templates/NOTES.txt if available' })
    .exactOptional(),
  resources: z
    .array(UnstructuredUnstructuredSchema)
    .meta({ description: 'Resources is the list of resources that are part of the release' })
    .exactOptional(),
  status: z
    .string()
    .meta({ description: 'Status is the current state of the release' })
    .exactOptional(),
})

export type ReleaseInfo = z.infer<typeof ReleaseInfoSchema>

export const ReleaseValuesSchema = z.object({
  computedValues: z.string().exactOptional(),
  userSuppliedValues: z.string().exactOptional(),
})

export type ReleaseValues = z.infer<typeof ReleaseValuesSchema>

export const ReleaseReleaseSchema = z.object({
  appVersion: z
    .string()
    .meta({ description: 'AppVersion is the app version of the release.' })
    .exactOptional(),
  chart: ReleaseChartSchema.meta({
    description: 'Chart is the chart that was released.',
  }).exactOptional(),
  chartReference: ReleaseChartReferenceSchema.meta({
    description: 'ChartReference are the labels that are used to identify the chart source.',
  }).exactOptional(),
  config: z
    .record(z.string(), z.any())
    .meta({
      description:
        'Config is the set of extra Values added to the chart.\nThese values override the default values inside of the chart.',
    })
    .exactOptional(),
  hooks: z
    .array(GithubComPortainerPortainerPkgLibhelmReleaseHookSchema)
    .meta({ description: 'Hooks are all of the hooks declared for this release.' })
    .exactOptional(),
  info: ReleaseInfoSchema.meta({
    description: 'Info provides information about a release',
  }).exactOptional(),
  manifest: z
    .string()
    .meta({ description: 'Manifest is the string representation of the rendered template.' })
    .exactOptional(),
  name: z.string().meta({ description: 'Name is the name of the release' }).exactOptional(),
  namespace: z
    .string()
    .meta({ description: 'Namespace is the kubernetes namespace of the release.' })
    .exactOptional(),
  stackID: z
    .int()
    .meta({
      description:
        'StackID is the ID of the Portainer stack associated with this release (if using GitOps)',
    })
    .exactOptional(),
  values: ReleaseValuesSchema.meta({
    description: 'Values are the values used to deploy the chart.',
  }).exactOptional(),
  version: z
    .int()
    .meta({ description: 'Version is an int which represents the revision of the release.' })
    .exactOptional(),
})

export type ReleaseRelease = z.infer<typeof ReleaseReleaseSchema>

export const ReleaseReleaseElementSchema = z.object({
  appVersion: z.string().exactOptional(),
  chart: z.string().exactOptional(),
  name: z.string().exactOptional(),
  namespace: z.string().exactOptional(),
  revision: z.string().exactOptional(),
  status: z.string().exactOptional(),
  updated: z.string().exactOptional(),
})

export type ReleaseReleaseElement = z.infer<typeof ReleaseReleaseElementSchema>

export const ResourcecontrolsResourceControlCreatePayloadSchema = z.object({
  AdministratorsOnly: z
    .boolean()
    .meta({ description: 'Permit access to resource only to admins', examples: [true] })
    .exactOptional(),
  Public: z
    .boolean()
    .meta({ description: 'Permit access to the associated resource to any user', examples: [true] })
    .exactOptional(),
  ResourceID: z
    .string()
    .meta({ examples: ['617c5f22bb9b023d6daab7cba43a57576f83492867bc767d1c59416b065e5f08'] }),
  SubResourceIDs: z
    .array(z.string())
    .meta({
      description: 'List of Docker resources that will inherit this access control',
      examples: [['617c5f22bb9b023d6daab7cba43a57576f83492867bc767d1c59416b065e5f08']],
    })
    .exactOptional(),
  Teams: z
    .array(z.int())
    .meta({
      description: 'List of team identifiers with access to the associated resource',
      examples: [[56, 7]],
    })
    .exactOptional(),
  Type: PortainerResourceControlTypeSchema.meta({
    description:
      'Type of Resource. Valid values are: 1 - container, 2 - service\n3 - volume, 4 - network, 5 - secret, 6 - stack, 7 - config, 8 - custom template, 9 - azure-container-group',
    examples: [1],
  }),
  Users: z
    .array(z.int())
    .meta({
      description: 'List of user identifiers with access to the associated resource',
      examples: [[1, 4]],
    })
    .exactOptional(),
})

export type ResourcecontrolsResourceControlCreatePayload = z.infer<
  typeof ResourcecontrolsResourceControlCreatePayloadSchema
>

export const ResourcecontrolsResourceControlUpdatePayloadSchema = z.object({
  AdministratorsOnly: z
    .boolean()
    .meta({ description: 'Permit access to resource only to admins', examples: [true] })
    .exactOptional(),
  Public: z
    .boolean()
    .meta({ description: 'Permit access to the associated resource to any user', examples: [true] })
    .exactOptional(),
  Teams: z
    .array(z.int())
    .meta({
      description: 'List of team identifiers with access to the associated resource',
      examples: [[7]],
    })
    .exactOptional(),
  Users: z
    .array(z.int())
    .meta({
      description: 'List of user identifiers with access to the associated resource',
      examples: [[4]],
    })
    .exactOptional(),
})

export type ResourcecontrolsResourceControlUpdatePayload = z.infer<
  typeof ResourcecontrolsResourceControlUpdatePayloadSchema
>

export const SettingsPublicSettingsResponseSchema = z.object({
  AuthenticationMethod: PortainerAuthenticationMethodSchema.meta({
    description:
      'Active authentication method for the Portainer instance. Valid values are: 1 for internal, 2 for LDAP, or 3 for oauth',
    examples: [1],
  }).exactOptional(),
  Edge: z
    .object({
      CheckinInterval: z
        .int()
        .meta({
          description:
            'The check in interval for edge agent (in seconds) - used in non async mode [seconds]',
          examples: [60],
        })
        .exactOptional(),
      CommandInterval: z
        .int()
        .meta({
          description:
            'The command list interval for edge agent - used in edge async mode [seconds]',
          examples: [60],
        })
        .exactOptional(),
      PingInterval: z
        .int()
        .meta({
          description: 'The ping interval for edge agent - used in edge async mode [seconds]',
          examples: [60],
        })
        .exactOptional(),
      SnapshotInterval: z
        .int()
        .meta({
          description: 'The snapshot interval for edge agent - used in edge async mode [seconds]',
          examples: [60],
        })
        .exactOptional(),
    })
    .exactOptional(),
  EnableEdgeComputeFeatures: z
    .boolean()
    .meta({ description: 'Whether edge compute features are enabled', examples: [true] })
    .exactOptional(),
  Features: z
    .record(z.string(), z.boolean())
    .meta({ description: 'Supported feature flags' })
    .exactOptional(),
  GlobalDeploymentOptions: PortainerGlobalDeploymentOptionsSchema.meta({
    description: 'Deployment options for encouraging deployment as code',
  }).exactOptional(),
  IsDockerDesktopExtension: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  KubeconfigExpiry: z
    .string()
    .default('0')
    .meta({ description: 'The expiry of a Kubeconfig', examples: ['24h'] })
    .exactOptional(),
  LogoURL: z
    .string()
    .meta({
      description:
        'URL to a logo that will be displayed on the login page as well as on top of the sidebar. Will use default Portainer logo when value is empty string',
      examples: ['https://mycompany.mydomain.tld/logo.png'],
    })
    .exactOptional(),
  OAuthLoginURI: z
    .string()
    .meta({ description: 'The URL used for oauth login', examples: ['https://gitlab.com/oauth'] })
    .exactOptional(),
  OAuthLogoutURI: z
    .string()
    .meta({
      description: 'The URL used for oauth logout',
      examples: ['https://gitlab.com/oauth/logout'],
    })
    .exactOptional(),
  RequiredPasswordLength: z
    .int()
    .meta({
      description:
        'The minimum required length for a password of any user when using internal auth mode',
      examples: [1],
    })
    .exactOptional(),
  RequiresSetupToken: z
    .boolean()
    .meta({
      description:
        'Whether the setup wizard must send the X-Setup-Token header for admin init / restore',
      examples: [false],
    })
    .exactOptional(),
  TeamSync: z
    .boolean()
    .meta({ description: 'Whether team sync is enabled', examples: [true] })
    .exactOptional(),
})

export type SettingsPublicSettingsResponse = z.infer<typeof SettingsPublicSettingsResponseSchema>

export const SettingsSettingsUpdatePayloadSchema = z.object({
  AuthenticationMethod: z
    .int()
    .meta({
      description:
        'Active authentication method for the Portainer instance. Valid values are: 1 for internal, 2 for LDAP, or 3 for oauth',
      examples: [1],
    })
    .exactOptional(),
  BlackListedLabels: z
    .array(PortainerPairSchema)
    .meta({
      description:
        'A list of label name & value that will be used to hide containers when querying containers',
    })
    .exactOptional(),
  EdgeAgentCheckinInterval: z
    .int()
    .meta({ examples: [5] })
    .exactOptional(),
  EdgePortainerURL: z
    .string()
    .meta({ description: 'EdgePortainerURL is the URL that is exposed to edge agents' })
    .exactOptional(),
  EnableEdgeComputeFeatures: z
    .boolean()
    .meta({ description: 'Whether edge compute features are enabled', examples: [true] })
    .exactOptional(),
  EnforceEdgeID: z
    .boolean()
    .meta({
      description: 'EnforceEdgeID makes Portainer store the Edge ID instead of accepting anyone',
      examples: [false],
    })
    .exactOptional(),
  ForceSecureCookies: z
    .boolean()
    .meta({
      description:
        'ForceSecureCookies forces the Secure attribute on auth cookies regardless of the detected scheme',
      examples: [false],
    })
    .exactOptional(),
  GlobalDeploymentOptions: PortainerGlobalDeploymentOptionsSchema.meta({
    description: 'Deployment options for encouraging deployment as code',
  }).exactOptional(),
  HelmRepositoryURL: z
    .string()
    .meta({ description: 'Helm repository URL', examples: ['https://charts.bitnami.com/bitnami'] })
    .exactOptional(),
  InternalAuthSettings: PortainerInternalAuthSettingsSchema.exactOptional(),
  KubeconfigExpiry: z
    .string()
    .default('0')
    .meta({ description: 'The expiry of a Kubeconfig', examples: ['24h'] })
    .exactOptional(),
  KubectlShellImage: z
    .string()
    .meta({ description: 'Kubectl Shell Image', examples: ['portainer/kubectl-shell:latest'] })
    .exactOptional(),
  LDAPSettings: PortainerLDAPSettingsSchema.exactOptional(),
  LogoURL: z
    .string()
    .meta({
      description:
        'URL to a logo that will be displayed on the login page as well as on top of the sidebar. Will use default Portainer logo when value is empty string',
      examples: ['https://mycompany.mydomain.tld/logo.png'],
    })
    .exactOptional(),
  OAuthSettings: PortainerOAuthSettingsSchema.exactOptional(),
  SnapshotInterval: z
    .string()
    .meta({
      description: 'The interval in which environment(endpoint) snapshots are created',
      examples: ['5m'],
    })
    .exactOptional(),
  TemplatesURL: z
    .string()
    .meta({
      description:
        'URL to the templates that will be displayed in the UI when navigating to App Templates',
      examples: ['https://raw.githubusercontent.com/portainer/templates/master/templates.json'],
    })
    .exactOptional(),
  TrustOnFirstConnect: z
    .boolean()
    .meta({
      description: 'TrustOnFirstConnect makes Portainer accepting edge agent connection by default',
      examples: [false],
    })
    .exactOptional(),
  UserSessionTimeout: z
    .string()
    .meta({ description: 'The duration of a user session', examples: ['5m'] })
    .exactOptional(),
})

export type SettingsSettingsUpdatePayload = z.infer<typeof SettingsSettingsUpdatePayloadSchema>

export const SourcesConnectionTestResultSchema = z.object({
  error: z.string().exactOptional(),
  success: z.boolean().exactOptional(),
})

export type SourcesConnectionTestResult = z.infer<typeof SourcesConnectionTestResultSchema>

export const SourcesGitAuthenticationPayloadSchema = z.object({
  password: z.string().exactOptional(),
  username: z.string().exactOptional(),
})

export type SourcesGitAuthenticationPayload = z.infer<typeof SourcesGitAuthenticationPayloadSchema>

export const SourcesGitAuthenticationUpdatePayloadSchema = z.object({
  password: z.string().exactOptional(),
  username: z.string().exactOptional(),
})

export type SourcesGitAuthenticationUpdatePayload = z.infer<
  typeof SourcesGitAuthenticationUpdatePayloadSchema
>

export const SourcesGitSourceCreatePayloadSchema = z.object({
  administratorsOnly: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  authentication: SourcesGitAuthenticationPayloadSchema.exactOptional(),
  interval: z.string().exactOptional(),
  name: z.string().exactOptional(),
  public: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  teamAccesses: z.array(z.int()).exactOptional(),
  tlsSkipVerify: z.boolean().exactOptional(),
  url: z.string(),
  userAccesses: z.array(z.int()).exactOptional(),
})

export type SourcesGitSourceCreatePayload = z.infer<typeof SourcesGitSourceCreatePayloadSchema>

export const SourcesGitSourceUpdatePayloadSchema = z.object({
  authentication: SourcesGitAuthenticationUpdatePayloadSchema.exactOptional(),
  interval: z.string().exactOptional(),
  name: z.string().exactOptional(),
  tlsSkipVerify: z.boolean().exactOptional(),
  url: z.string().exactOptional(),
})

export type SourcesGitSourceUpdatePayload = z.infer<typeof SourcesGitSourceUpdatePayloadSchema>

export const WorkflowsStatusSchema = z.enum(['healthy', 'syncing', 'error', 'paused', 'unknown'])

export type WorkflowsStatus = z.infer<typeof WorkflowsStatusSchema>

export const SourcesSourceTypeSchema = z.enum(['git', 'helm', 'oci'])

export type SourcesSourceType = z.infer<typeof SourcesSourceTypeSchema>

export const SourcesSourceSchema = z.object({
  environments: z.int().exactOptional(),
  error: z.string().exactOptional(),
  id: z.int(),
  interval: z
    .string()
    .meta({ examples: ['5m'] })
    .exactOptional(),
  lastSync: z.int().exactOptional(),
  name: z.string(),
  status: WorkflowsStatusSchema,
  type: SourcesSourceTypeSchema,
  url: z.string(),
  usedBy: z.int().exactOptional(),
})

export type SourcesSource = z.infer<typeof SourcesSourceSchema>

export const SourcesSourceAccessSchema = z.object({
  public: z.boolean().exactOptional(),
  teams: z.array(z.int()).exactOptional(),
  users: z.array(z.int()).exactOptional(),
})

export type SourcesSourceAccess = z.infer<typeof SourcesSourceAccessSchema>

export const SourcesSourceAccessUpdatePayloadSchema = z.object({
  public: z.boolean().exactOptional(),
  teams: z.array(z.int()).exactOptional(),
  users: z.array(z.int()).exactOptional(),
})

export type SourcesSourceAccessUpdatePayload = z.infer<
  typeof SourcesSourceAccessUpdatePayloadSchema
>

export const SourcesGitAuthInfoSchema = z.object({ username: z.string().exactOptional() })

export type SourcesGitAuthInfo = z.infer<typeof SourcesGitAuthInfoSchema>

export const SourcesConnectionInfoSchema = z.object({
  authentication: SourcesGitAuthInfoSchema.exactOptional(),
  tlsSkipVerify: z.boolean().exactOptional(),
})

export type SourcesConnectionInfo = z.infer<typeof SourcesConnectionInfoSchema>

export const SourcesSourceDetailSchema = z.object({
  access: SourcesSourceAccessSchema.exactOptional(),
  connection: SourcesConnectionInfoSchema,
  error: z.string().exactOptional(),
  id: z.int(),
  interval: z
    .string()
    .meta({ examples: ['5m'] })
    .exactOptional(),
  lastSync: z.int().exactOptional(),
  name: z.string(),
  status: WorkflowsStatusSchema,
  type: SourcesSourceTypeSchema,
  url: z.string(),
})

export type SourcesSourceDetail = z.infer<typeof SourcesSourceDetailSchema>

export const SourcesStatusSchema = z.enum(['unknown', 'healthy', 'error'])

export type SourcesStatus = z.infer<typeof SourcesStatusSchema>

export const WorkflowsDeploymentPlatformSchema = z.enum([
  'dockerStandalone',
  'dockerSwarm',
  'kubernetes',
])

export type WorkflowsDeploymentPlatform = z.infer<typeof WorkflowsDeploymentPlatformSchema>

export const WorkflowsWorkflowPhaseStatusSchema = z.object({
  error: z.string().exactOptional(),
  status: WorkflowsStatusSchema.exactOptional(),
})

export type WorkflowsWorkflowPhaseStatus = z.infer<typeof WorkflowsWorkflowPhaseStatusSchema>

export const WorkflowsWorkflowStatusObjectSchema = z.object({
  artifact: WorkflowsWorkflowPhaseStatusSchema.exactOptional(),
  source: WorkflowsWorkflowPhaseStatusSchema.exactOptional(),
  target: WorkflowsWorkflowPhaseStatusSchema.exactOptional(),
})

export type WorkflowsWorkflowStatusObject = z.infer<typeof WorkflowsWorkflowStatusObjectSchema>

export const WorkflowsTargetSchema = z.object({
  edgeGroupIds: z.array(z.int()).exactOptional(),
  endpointId: z.int().exactOptional(),
  groupStatus: z.record(z.string(), WorkflowsStatusSchema).exactOptional(),
  namespace: z.string().exactOptional(),
  resolvedEndpointIds: z.array(z.int()).exactOptional(),
})

export type WorkflowsTarget = z.infer<typeof WorkflowsTargetSchema>

export const WorkflowsTypeSchema = z.enum(['stack', 'edgeStack'])

export type WorkflowsType = z.infer<typeof WorkflowsTypeSchema>

export const SourcesWorkflowSchema = z.object({
  creationDate: z.int().exactOptional(),
  gitConfig: GittypesRepoConfigSchema.exactOptional(),
  id: z.int(),
  lastSyncDate: z.int().exactOptional(),
  name: z.string(),
  platform: WorkflowsDeploymentPlatformSchema,
  sourceId: z.int().exactOptional(),
  status: WorkflowsWorkflowStatusObjectSchema,
  target: WorkflowsTargetSchema,
  type: WorkflowsTypeSchema,
})

export type SourcesWorkflow = z.infer<typeof SourcesWorkflowSchema>

export const SslSslUpdatePayloadSchema = z.object({
  Cert: z.string().meta({ description: 'SSL Certificates' }).exactOptional(),
  HTTPEnabled: z.boolean().exactOptional(),
  Key: z.string().exactOptional(),
})

export type SslSslUpdatePayload = z.infer<typeof SslSslUpdatePayloadSchema>

export const StacksComposeStackFromFileContentPayloadSchema = z.object({
  Env: z
    .array(PortainerPairSchema)
    .meta({ description: 'A list of environment variables used during stack deployment' })
    .exactOptional(),
  FromAppTemplate: z
    .boolean()
    .meta({ description: 'Whether the stack is from a app template', examples: [false] })
    .exactOptional(),
  Name: z.string().meta({ description: 'Name of the stack', examples: ['myStack'] }),
  StackFileContent: z
    .string()
    .meta({
      description: 'Content of the Stack file',
      examples: ['version: 3\n services:\n web:\n image:nginx'],
    }),
})

export type StacksComposeStackFromFileContentPayload = z.infer<
  typeof StacksComposeStackFromFileContentPayloadSchema
>

export const StacksComposeStackFromGitRepositoryPayloadSchema = z.object({
  AdditionalFiles: z
    .array(z.string())
    .meta({
      description: 'Applicable when deploying with multiple stack files',
      examples: [['[nz.compose.yml', ' uat.compose.yml]']],
    })
    .exactOptional(),
  AutoUpdate: PortainerAutoUpdateSettingsSchema.meta({
    description: 'Optional GitOps update configuration',
  }).exactOptional(),
  ComposeFile: z
    .string()
    .default('docker-compose.yml')
    .meta({
      description: 'Path to the Stack file inside the Git repository',
      examples: ['docker-compose.yml'],
    })
    .exactOptional(),
  Env: z
    .array(PortainerPairSchema)
    .meta({ description: 'A list of environment variables used during stack deployment' })
    .exactOptional(),
  FromAppTemplate: z
    .boolean()
    .meta({ description: 'Whether the stack is from a app template', examples: [false] })
    .exactOptional(),
  Name: z.string().meta({ description: 'Name of the stack', examples: ['myStack'] }),
  RepositoryAuthentication: z
    .boolean()
    .meta({
      description:
        'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
      examples: [true],
    })
    .exactOptional(),
  RepositoryPassword: z
    .string()
    .meta({
      description: 'Deprecated: use SourceID instead. Password used in basic authentication.',
      examples: ['myGitPassword'],
    })
    .exactOptional(),
  RepositoryReferenceName: z
    .string()
    .meta({
      description: 'Reference name of a Git repository hosting the Stack file',
      examples: ['refs/heads/master'],
    })
    .exactOptional(),
  RepositoryURL: z
    .string()
    .meta({
      description:
        'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
      examples: ['https://github.com/openfaas/faas'],
    })
    .exactOptional(),
  RepositoryUsername: z
    .string()
    .meta({
      description: 'Deprecated: use SourceID instead. Username used in basic authentication.',
      examples: ['myGitUsername'],
    })
    .exactOptional(),
  SourceID: z
    .int()
    .meta({
      description:
        'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
      examples: [1],
    })
    .exactOptional(),
  TLSSkipVerify: z
    .boolean()
    .meta({
      description:
        'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
      examples: [false],
    })
    .exactOptional(),
})

export type StacksComposeStackFromGitRepositoryPayload = z.infer<
  typeof StacksComposeStackFromGitRepositoryPayloadSchema
>

export const StacksCreateKubernetesStackResponseSchema = z.object({
  Output: z.string().exactOptional(),
})

export type StacksCreateKubernetesStackResponse = z.infer<
  typeof StacksCreateKubernetesStackResponseSchema
>

export const StacksKubernetesGitDeploymentPayloadSchema = z.object({
  AdditionalFiles: z.array(z.string()).exactOptional(),
  AutoUpdate: PortainerAutoUpdateSettingsSchema.exactOptional(),
  ComposeFormat: z.boolean().exactOptional(),
  ManifestFile: z.string().exactOptional(),
  Namespace: z.string().exactOptional(),
  RepositoryAuthentication: z
    .boolean()
    .meta({
      description:
        'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
    })
    .exactOptional(),
  RepositoryPassword: z
    .string()
    .meta({
      description: 'Deprecated: use SourceID instead. Password used in basic authentication.',
    })
    .exactOptional(),
  RepositoryReferenceName: z
    .string()
    .meta({
      description:
        'Deprecated: use SourceID instead. Reference name of a Git repository hosting the Stack file.',
    })
    .exactOptional(),
  RepositoryURL: z
    .string()
    .meta({
      description:
        'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
    })
    .exactOptional(),
  RepositoryUsername: z
    .string()
    .meta({
      description: 'Deprecated: use SourceID instead. Username used in basic authentication.',
    })
    .exactOptional(),
  SourceID: z
    .int()
    .meta({
      description:
        'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
      examples: [1],
    })
    .exactOptional(),
  StackName: z.string().exactOptional(),
  TLSSkipVerify: z
    .boolean()
    .meta({
      description:
        'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
      examples: [false],
    })
    .exactOptional(),
})

export type StacksKubernetesGitDeploymentPayload = z.infer<
  typeof StacksKubernetesGitDeploymentPayloadSchema
>

export const StacksKubernetesManifestURLDeploymentPayloadSchema = z.object({
  ComposeFormat: z.boolean().exactOptional(),
  ManifestURL: z.string().exactOptional(),
  Namespace: z.string().exactOptional(),
  StackName: z.string().exactOptional(),
})

export type StacksKubernetesManifestURLDeploymentPayload = z.infer<
  typeof StacksKubernetesManifestURLDeploymentPayloadSchema
>

export const StacksKubernetesStringDeploymentPayloadSchema = z.object({
  ComposeFormat: z.boolean().exactOptional(),
  FromAppTemplate: z
    .boolean()
    .meta({ description: 'Whether the stack is from a app template', examples: [false] })
    .exactOptional(),
  Namespace: z.string().exactOptional(),
  StackFileContent: z.string().exactOptional(),
  StackName: z.string().exactOptional(),
})

export type StacksKubernetesStringDeploymentPayload = z.infer<
  typeof StacksKubernetesStringDeploymentPayloadSchema
>

export const StacksStackFileResponseSchema = z.object({
  StackFileContent: z
    .string()
    .meta({
      description: 'Content of the Stack file',
      examples: ['version: 3\n services:\n web:\n image:nginx'],
    })
    .exactOptional(),
})

export type StacksStackFileResponse = z.infer<typeof StacksStackFileResponseSchema>

export const StacksStackGitRedeployPayloadSchema = z.object({
  Env: z.array(PortainerPairSchema).exactOptional(),
  Prune: z.boolean().exactOptional(),
  PullImage: z
    .boolean()
    .meta({
      description:
        'Deprecated(2.36): use RepullImageAndRedeploy instead for cleaner responsibility\nForce a pulling to current image with the original tag though the image is already the latest',
      examples: [false],
    })
    .exactOptional(),
  RepositoryAuthentication: z
    .boolean()
    .meta({
      description:
        'When true and RepositoryPassword is non-empty, stored credentials are replaced.',
    })
    .exactOptional(),
  RepositoryPassword: z
    .string()
    .meta({
      description:
        'Non-empty value (with RepositoryAuthentication=true) replaces stored credentials; leave blank to keep them.',
    })
    .exactOptional(),
  RepositoryReferenceName: z.string().exactOptional(),
  RepositoryUsername: z.string().exactOptional(),
  RepullImageAndRedeploy: z
    .boolean()
    .meta({
      description:
        'RepullImageAndRedeploy indicates whether to force repulling images and redeploying the stack',
    })
    .exactOptional(),
  StackName: z.string().exactOptional(),
})

export type StacksStackGitRedeployPayload = z.infer<typeof StacksStackGitRedeployPayloadSchema>

export const StacksStackGitUpdatePayloadSchema = z.object({
  AdditionalFiles: z.array(z.string()).exactOptional(),
  AutoUpdate: PortainerAutoUpdateSettingsSchema.exactOptional(),
  ConfigFilePath: z.string().exactOptional(),
  Env: z.array(PortainerPairSchema).exactOptional(),
  Prune: z.boolean().exactOptional(),
  RepositoryAuthentication: z
    .boolean()
    .meta({
      description:
        'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
    })
    .exactOptional(),
  RepositoryPassword: z
    .string()
    .meta({
      description: 'Deprecated: use SourceID instead. Password used in basic authentication.',
    })
    .exactOptional(),
  RepositoryReferenceName: z.string().exactOptional(),
  RepositoryURL: z
    .string()
    .meta({
      description:
        'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
    })
    .exactOptional(),
  RepositoryUsername: z
    .string()
    .meta({
      description: 'Deprecated: use SourceID instead. Username used in basic authentication.',
    })
    .exactOptional(),
  SourceID: z
    .int()
    .meta({
      description:
        'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
    })
    .exactOptional(),
  TLSSkipVerify: z
    .boolean()
    .meta({
      description:
        'Deprecated: use SourceID instead. Skip TLS verification when cloning the Git repository.',
    })
    .exactOptional(),
})

export type StacksStackGitUpdatePayload = z.infer<typeof StacksStackGitUpdatePayloadSchema>

export const StacksStackMigratePayloadSchema = z.object({
  EndpointID: z
    .int()
    .meta({
      description:
        'Environment(Endpoint) identifier of the target environment(endpoint) where the stack will be relocated',
      examples: [2],
    }),
  Name: z
    .string()
    .meta({ description: 'If provided will rename the migrated stack', examples: ['new-stack'] })
    .exactOptional(),
  SwarmID: z
    .string()
    .meta({
      description:
        'Swarm cluster identifier, must match the identifier of the cluster where the stack will be relocated',
      examples: ['jpofkc0i9uo9wtx1zesuk649w'],
    })
    .exactOptional(),
})

export type StacksStackMigratePayload = z.infer<typeof StacksStackMigratePayloadSchema>

export const StacksStackResponseSchema = z.object({
  AdditionalFiles: z
    .array(z.string())
    .meta({ description: 'Only applies when deploying stack with multiple files' })
    .exactOptional(),
  AutoUpdate: PortainerAutoUpdateSettingsSchema.meta({
    description: 'The GitOps update settings of a git stack',
  }).exactOptional(),
  CreatedBy: z
    .string()
    .meta({ description: 'The username which created this stack', examples: ['admin'] })
    .exactOptional(),
  CreationDate: z
    .int()
    .meta({ description: 'The date in unix time when stack was created', examples: [1587399600] })
    .exactOptional(),
  CurrentDeploymentInfo: PortainerStackDeploymentInfoSchema.meta({
    description:
      'CurrentDeploymentInfo records the git repository state at the time of the last actual deployment.',
  }).exactOptional(),
  DeploymentStartStatus: PortainerStackStatusSchema.meta({
    description:
      'DeploymentStartStatus is the stack status captured when the current\ndeployment starts. It is used by deployment logic during the current\ndeployment attempt and is cleared/replaced when a new deployment begins.',
    examples: [1],
  }).exactOptional(),
  DeploymentStatus: z
    .array(PortainerStackDeploymentStatusSchema)
    .meta({
      description:
        'DeploymentStatus records the status progression of the current deployment.\nCleared when a new deployment starts.',
    })
    .exactOptional(),
  EndpointId: z
    .int()
    .meta({
      description:
        'Environment(Endpoint) identifier. Reference the environment(endpoint) that will be used for deployment',
      examples: [1],
    })
    .exactOptional(),
  EntryPoint: z
    .string()
    .meta({
      description:
        'EntryPoint is the path to the config file relative to the project root.\nNOTE: For git stacks this mirrors GitConfig.ConfigFilePath and the two are kept in sync\nby stackUpdateGit. The deploy command builder (compose_unpacker_cmd_builder) uses this\nfield directly; Kubernetes deploy and git clone operations use GitConfig.ConfigFilePath.',
      examples: ['docker-compose.yml'],
    })
    .exactOptional(),
  Env: z
    .array(PortainerPairSchema)
    .meta({ description: 'A list of environment(endpoint) variables used during stack deployment' })
    .exactOptional(),
  FromAppTemplate: z
    .boolean()
    .meta({ description: 'Whether the stack is from a app template', examples: [false] })
    .exactOptional(),
  GitConfig: GittypesRepoConfigSchema.meta({
    description:
      'GitConfig is the git repository configuration for git-backed stacks.\nDeprecated: loaded from Source via WorkflowID; kept for DB backwards-compatibility only.\nNon-migration code must not read or write this field; use Source records instead.',
  }).exactOptional(),
  GitSourceId: z.int().exactOptional(),
  Id: z
    .int()
    .meta({ description: 'Stack Identifier', examples: [1] })
    .exactOptional(),
  Name: z
    .string()
    .meta({ description: 'Stack name', examples: ['myStack'] })
    .exactOptional(),
  Namespace: z
    .string()
    .meta({
      description: 'Kubernetes namespace if stack is a kube application',
      examples: ['default'],
    })
    .exactOptional(),
  Option: PortainerStackOptionSchema.meta({
    description: 'The stack deployment option',
  }).exactOptional(),
  ProjectPath: z
    .string()
    .meta({
      description: 'Path on disk to the repository hosting the Stack file',
      examples: ['/data/compose/myStack_jpofkc0i9uo9wtx1zesuk649w'],
    })
    .exactOptional(),
  ResourceControl: PortainerResourceControlSchema.exactOptional(),
  Status: PortainerStackStatusSchema.meta({
    description: 'Stack status (1 - active, 2 - inactive, 3 - deploying, 4 - error)',
    examples: [1],
  }).exactOptional(),
  SwarmId: z
    .string()
    .meta({
      description: 'Cluster identifier of the Swarm cluster where the stack is deployed',
      examples: ['jpofkc0i9uo9wtx1zesuk649w'],
    })
    .exactOptional(),
  Type: PortainerStackTypeSchema.meta({
    description: 'Stack type. 1 for a Swarm stack, 2 for a Compose stack',
    examples: [2],
  }).exactOptional(),
  UpdateDate: z
    .int()
    .meta({
      description: 'The date in unix time when stack was last updated',
      examples: [1587399600],
    })
    .exactOptional(),
  UpdatedBy: z
    .string()
    .meta({ description: 'The username which last updated this stack', examples: ['bob'] })
    .exactOptional(),
  WorkflowID: z
    .int()
    .meta({
      description: 'WorkflowID is the ID of the Workflow that owns the Source for this stack.',
    })
    .exactOptional(),
})

export type StacksStackResponse = z.infer<typeof StacksStackResponseSchema>

export const StacksSwarmStackFromFileContentPayloadSchema = z.object({
  Env: z
    .array(PortainerPairSchema)
    .meta({ description: 'A list of environment variables used during stack deployment' })
    .exactOptional(),
  FromAppTemplate: z
    .boolean()
    .meta({ description: 'Whether the stack is from a app template', examples: [false] })
    .exactOptional(),
  Name: z.string().meta({ description: 'Name of the stack', examples: ['myStack'] }),
  StackFileContent: z
    .string()
    .meta({
      description: 'Content of the Stack file',
      examples: ['version: 3\n services:\n web:\n image:nginx'],
    }),
  SwarmID: z
    .string()
    .meta({ description: 'Swarm cluster identifier', examples: ['jpofkc0i9uo9wtx1zesuk649w'] }),
})

export type StacksSwarmStackFromFileContentPayload = z.infer<
  typeof StacksSwarmStackFromFileContentPayloadSchema
>

export const StacksSwarmStackFromGitRepositoryPayloadSchema = z.object({
  AdditionalFiles: z
    .array(z.string())
    .meta({
      description: 'Applicable when deploying with multiple stack files',
      examples: [['[nz.compose.yml', ' uat.compose.yml]']],
    })
    .exactOptional(),
  AutoUpdate: PortainerAutoUpdateSettingsSchema.meta({
    description: 'Optional GitOps update configuration',
  }).exactOptional(),
  ComposeFile: z
    .string()
    .default('docker-compose.yml')
    .meta({
      description: 'Path to the Stack file inside the Git repository',
      examples: ['docker-compose.yml'],
    })
    .exactOptional(),
  Env: z
    .array(PortainerPairSchema)
    .meta({ description: 'A list of environment variables used during stack deployment' })
    .exactOptional(),
  FromAppTemplate: z
    .boolean()
    .meta({ description: 'Whether the stack is from a app template', examples: [false] })
    .exactOptional(),
  Name: z.string().meta({ description: 'Name of the stack', examples: ['myStack'] }),
  RepositoryAuthentication: z
    .boolean()
    .meta({
      description:
        'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
      examples: [true],
    })
    .exactOptional(),
  RepositoryPassword: z
    .string()
    .meta({
      description: 'Deprecated: use SourceID instead. Password used in basic authentication.',
      examples: ['myGitPassword'],
    })
    .exactOptional(),
  RepositoryReferenceName: z
    .string()
    .meta({
      description: 'Reference name of a Git repository hosting the Stack file',
      examples: ['refs/heads/master'],
    })
    .exactOptional(),
  RepositoryURL: z
    .string()
    .meta({
      description:
        'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
      examples: ['https://github.com/openfaas/faas'],
    })
    .exactOptional(),
  RepositoryUsername: z
    .string()
    .meta({
      description: 'Deprecated: use SourceID instead. Username used in basic authentication.',
      examples: ['myGitUsername'],
    })
    .exactOptional(),
  SourceID: z
    .int()
    .meta({
      description:
        'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
      examples: [1],
    })
    .exactOptional(),
  SwarmID: z
    .string()
    .meta({ description: 'Swarm cluster identifier', examples: ['jpofkc0i9uo9wtx1zesuk649w'] }),
  TLSSkipVerify: z
    .boolean()
    .meta({
      description:
        'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
      examples: [false],
    })
    .exactOptional(),
})

export type StacksSwarmStackFromGitRepositoryPayload = z.infer<
  typeof StacksSwarmStackFromGitRepositoryPayloadSchema
>

export const StacksUpdateSwarmStackPayloadSchema = z.object({
  Env: z
    .array(PortainerPairSchema)
    .meta({ description: 'A list of environment(endpoint) variables used during stack deployment' })
    .exactOptional(),
  Prune: z
    .boolean()
    .meta({ description: 'Prune services that are no longer referenced', examples: [true] })
    .exactOptional(),
  PullImage: z
    .boolean()
    .meta({
      description:
        'Deprecated(2.36): use RepullImageAndRedeploy instead for cleaner responsibility\nForce a pulling to current image with the original tag though the image is already the latest',
      examples: [false],
    })
    .exactOptional(),
  RepullImageAndRedeploy: z
    .boolean()
    .meta({
      description:
        'RepullImageAndRedeploy indicates whether to force repulling images and redeploying the stack',
    })
    .exactOptional(),
  StackFileContent: z
    .string()
    .meta({
      description: 'New content of the Stack file',
      examples: ['version: 3\n services:\n web:\n image:nginx'],
    })
    .exactOptional(),
})

export type StacksUpdateSwarmStackPayload = z.infer<typeof StacksUpdateSwarmStackPayloadSchema>

export const SwarmServiceUpdateResponseSchema = z.object({
  Warnings: z.array(z.string()).meta({ description: 'Optional warning messages' }).exactOptional(),
})

export type SwarmServiceUpdateResponse = z.infer<typeof SwarmServiceUpdateResponseSchema>

export const SystemNodesCountResponseSchema = z.object({ nodes: z.int().exactOptional() })

export type SystemNodesCountResponse = z.infer<typeof SystemNodesCountResponseSchema>

export const SystemStatusSchema = z.object({
  InstanceID: z
    .string()
    .meta({ description: 'Server Instance ID', examples: ['299ab403-70a8-4c05-92f7-bf7a994d50df'] })
    .exactOptional(),
  Version: z
    .string()
    .meta({ description: 'Portainer API version', examples: ['2.0.0'] })
    .exactOptional(),
})

export type SystemStatus = z.infer<typeof SystemStatusSchema>

export const SystemSystemInfoResponseSchema = z.object({
  agents: z.int().exactOptional(),
  edgeAgents: z.int().exactOptional(),
  platform: PlatformContainerPlatformSchema.exactOptional(),
})

export type SystemSystemInfoResponse = z.infer<typeof SystemSystemInfoResponseSchema>

export const SystemVersionResponseSchema = z.object({
  Build: BuildBuildInfoSchema.exactOptional(),
  DatabaseVersion: z.string().exactOptional(),
  Dependencies: BuildDependenciesInfoSchema.exactOptional(),
  LatestVersion: z
    .string()
    .meta({ description: 'The latest version available', examples: ['2.0.0'] })
    .exactOptional(),
  Runtime: BuildRuntimeInfoSchema.exactOptional(),
  ServerEdition: z
    .string()
    .meta({ examples: ['CE/EE'] })
    .exactOptional(),
  ServerVersion: z.string().exactOptional(),
  UpdateAvailable: z
    .boolean()
    .meta({ description: 'Whether portainer has an update available', examples: [false] })
    .exactOptional(),
  VersionSupport: z
    .string()
    .meta({ examples: ['STS/LTS'] })
    .exactOptional(),
})

export type SystemVersionResponse = z.infer<typeof SystemVersionResponseSchema>

export const TagsTagCreatePayloadSchema = z.object({
  Name: z.string().meta({ examples: ['org/acme'] }),
})

export type TagsTagCreatePayload = z.infer<typeof TagsTagCreatePayloadSchema>

export const TeammembershipsTeamMembershipCreatePayloadSchema = z.object({
  Role: z
    .union([z.literal(1), z.literal(2)])
    .meta({
      description: 'Role for the user inside the team (1 for leader and 2 for regular member)',
      examples: [1],
    }),
  TeamID: z.int().meta({ description: 'Team identifier', examples: [1] }),
  UserID: z.int().meta({ description: 'User identifier', examples: [1] }),
})

export type TeammembershipsTeamMembershipCreatePayload = z.infer<
  typeof TeammembershipsTeamMembershipCreatePayloadSchema
>

export const TeammembershipsTeamMembershipUpdatePayloadSchema = z.object({
  Role: z
    .union([z.literal(1), z.literal(2)])
    .meta({
      description: 'Role for the user inside the team (1 for leader and 2 for regular member)',
      examples: [1],
    }),
  TeamID: z.int().meta({ description: 'Team identifier', examples: [1] }),
  UserID: z.int().meta({ description: 'User identifier', examples: [1] }),
})

export type TeammembershipsTeamMembershipUpdatePayload = z.infer<
  typeof TeammembershipsTeamMembershipUpdatePayloadSchema
>

export const TeamsTeamCreatePayloadSchema = z.object({
  Name: z.string().meta({ description: 'Name', examples: ['developers'] }),
  TeamLeaders: z
    .array(z.int())
    .meta({ description: 'TeamLeaders', examples: [[3, 5]] })
    .exactOptional(),
})

export type TeamsTeamCreatePayload = z.infer<typeof TeamsTeamCreatePayloadSchema>

export const TeamsTeamUpdatePayloadSchema = z.object({
  Name: z
    .string()
    .meta({ description: 'Name', examples: ['developers'] })
    .exactOptional(),
})

export type TeamsTeamUpdatePayload = z.infer<typeof TeamsTeamUpdatePayloadSchema>

export const TemplatesFileResponseSchema = z.object({
  FileContent: z
    .string()
    .meta({ description: 'The requested file content', examples: ['version:2'] })
    .exactOptional(),
})

export type TemplatesFileResponse = z.infer<typeof TemplatesFileResponseSchema>

export const TemplatesListResponseSchema = z.object({
  templates: z.array(PortainerTemplateSchema).exactOptional(),
  version: z.string().exactOptional(),
})

export type TemplatesListResponse = z.infer<typeof TemplatesListResponseSchema>

export const UsersAccessLocationSchema = z.enum(['environment', 'environmentGroup'])

export type UsersAccessLocation = z.infer<typeof UsersAccessLocationSchema>

export const UsersEffectiveAccessEntrySchema = z.object({
  accessLocation: UsersAccessLocationSchema.exactOptional(),
  endpointId: z.int().exactOptional(),
  endpointName: z.string().exactOptional(),
  groupId: z.int().exactOptional(),
  groupName: z.string().exactOptional(),
  roleId: z.int().exactOptional(),
  roleName: z.string().exactOptional(),
  rolePriority: z.int().exactOptional(),
  teamId: z.int().exactOptional(),
  teamName: z.string().exactOptional(),
})

export type UsersEffectiveAccessEntry = z.infer<typeof UsersEffectiveAccessEntrySchema>

export const UsersAccessTokenResponseSchema = z.object({
  apiKey: PortainerAPIKeySchema.exactOptional(),
  rawAPIKey: z.string().exactOptional(),
})

export type UsersAccessTokenResponse = z.infer<typeof UsersAccessTokenResponseSchema>

export const UsersAddHelmRepoUrlPayloadSchema = z.object({ url: z.string().exactOptional() })

export type UsersAddHelmRepoUrlPayload = z.infer<typeof UsersAddHelmRepoUrlPayloadSchema>

export const UsersAdminInitPayloadSchema = z.object({
  Password: z
    .string()
    .meta({ description: 'Password for the admin user', examples: ['admin-password'] }),
  Username: z.string().meta({ description: 'Username for the admin user', examples: ['admin'] }),
})

export type UsersAdminInitPayload = z.infer<typeof UsersAdminInitPayloadSchema>

export const UsersHelmUserRepositoryResponseSchema = z.object({
  GlobalRepository: z.string().exactOptional(),
  UserRepositories: z.array(PortainerHelmUserRepositorySchema).exactOptional(),
})

export type UsersHelmUserRepositoryResponse = z.infer<typeof UsersHelmUserRepositoryResponseSchema>

export const UsersThemePayloadSchema = z.object({
  color: z
    .enum(['dark', 'light', 'highcontrast', 'auto'])
    .meta({ description: 'Color represents the color theme of the UI', examples: ['dark'] })
    .exactOptional(),
})

export type UsersThemePayload = z.infer<typeof UsersThemePayloadSchema>

export const UsersUserAccessTokenCreatePayloadSchema = z.object({
  description: z.string().meta({ examples: ['github-api-key'] }),
  password: z.string().meta({ examples: ['password'] }),
})

export type UsersUserAccessTokenCreatePayload = z.infer<
  typeof UsersUserAccessTokenCreatePayloadSchema
>

export const UsersUserCreatePayloadSchema = z.object({
  Password: z.string().meta({ examples: ['cg9Wgky3'] }),
  Role: z
    .union([z.literal(1), z.literal(2)])
    .meta({
      description: 'User role (1 for administrator account and 2 for regular account)',
      examples: [2],
    }),
  Username: z.string().meta({ examples: ['bob'] }),
})

export type UsersUserCreatePayload = z.infer<typeof UsersUserCreatePayloadSchema>

export const UsersUserUpdatePasswordPayloadSchema = z.object({
  NewPassword: z.string().meta({ description: 'New Password', examples: ['new_passwd'] }),
  Password: z.string().meta({ description: 'Current Password', examples: ['passwd'] }),
})

export type UsersUserUpdatePasswordPayload = z.infer<typeof UsersUserUpdatePasswordPayloadSchema>

export const UsersUserUpdatePayloadSchema = z.object({
  NewPassword: z.string().meta({ examples: ['asfj2emv'] }),
  Password: z.string().meta({ examples: ['cg9Wgky3'] }),
  Role: z
    .union([z.literal(1), z.literal(2)])
    .meta({
      description: 'User role (1 for administrator account and 2 for regular account)',
      examples: [2],
    }),
  Theme: UsersThemePayloadSchema.exactOptional(),
  UseCache: z.boolean().meta({ examples: [true] }),
  Username: z.string().meta({ examples: ['bob'] }),
})

export type UsersUserUpdatePayload = z.infer<typeof UsersUserUpdatePayloadSchema>

export const V1beta1ContainerMetricsSchema = z.object({
  name: z
    .string()
    .meta({ description: 'Container name corresponding to the one from pod.spec.containers.' })
    .exactOptional(),
  usage: V1ResourceListSchema.meta({
    description: 'The memory usage is the memory working set.',
  }).exactOptional(),
})

export type V1beta1ContainerMetrics = z.infer<typeof V1beta1ContainerMetricsSchema>

export const V1beta1NodeMetricsSchema = z.object({
  apiVersion: z
    .string()
    .meta({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    })
    .exactOptional(),
  metadata: V1ObjectMetaSchema.meta({
    description:
      "Standard object's metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional",
  }).exactOptional(),
  timestamp: z
    .string()
    .meta({
      description:
        'The following fields define time interval from which metrics were\ncollected from the interval [Timestamp-Window, Timestamp].',
    })
    .exactOptional(),
  usage: V1ResourceListSchema.meta({
    description: 'The memory usage is the memory working set.',
  }).exactOptional(),
  window: z.string().exactOptional(),
})

export type V1beta1NodeMetrics = z.infer<typeof V1beta1NodeMetricsSchema>

export const V1beta1NodeMetricsListSchema = z.object({
  apiVersion: z
    .string()
    .meta({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    })
    .exactOptional(),
  items: z
    .array(V1beta1NodeMetricsSchema)
    .meta({ description: 'List of node metrics.' })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    })
    .exactOptional(),
  metadata: V1ListMetaSchema.meta({
    description:
      'Standard list metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  }).exactOptional(),
})

export type V1beta1NodeMetricsList = z.infer<typeof V1beta1NodeMetricsListSchema>

export const V1beta1PodMetricsSchema = z.object({
  apiVersion: z
    .string()
    .meta({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    })
    .exactOptional(),
  containers: z
    .array(V1beta1ContainerMetricsSchema)
    .meta({
      description:
        'Metrics for all containers are collected within the same time window.\n+listType=atomic',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    })
    .exactOptional(),
  metadata: V1ObjectMetaSchema.meta({
    description:
      "Standard object's metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional",
  }).exactOptional(),
  timestamp: z
    .string()
    .meta({
      description:
        'The following fields define time interval from which metrics were\ncollected from the interval [Timestamp-Window, Timestamp].',
    })
    .exactOptional(),
  window: z.string().exactOptional(),
})

export type V1beta1PodMetrics = z.infer<typeof V1beta1PodMetricsSchema>

export const V1beta1PodMetricsListSchema = z.object({
  apiVersion: z
    .string()
    .meta({
      description:
        'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
    })
    .exactOptional(),
  items: z
    .array(V1beta1PodMetricsSchema)
    .meta({ description: 'List of pod metrics.' })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
    })
    .exactOptional(),
  metadata: V1ListMetaSchema.meta({
    description:
      'Standard list metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  }).exactOptional(),
})

export type V1beta1PodMetricsList = z.infer<typeof V1beta1PodMetricsListSchema>

export const WebhooksWebhookCreatePayloadSchema = z.object({
  EndpointID: z.int().exactOptional(),
  RegistryID: z.int().exactOptional(),
  ResourceID: z.string().exactOptional(),
  WebhookType: PortainerWebhookTypeSchema.meta({
    description: 'Type of webhook (1 - service)',
  }).exactOptional(),
})

export type WebhooksWebhookCreatePayload = z.infer<typeof WebhooksWebhookCreatePayloadSchema>

export const WebhooksWebhookUpdatePayloadSchema = z.object({ RegistryID: z.int().exactOptional() })

export type WebhooksWebhookUpdatePayload = z.infer<typeof WebhooksWebhookUpdatePayloadSchema>

export const WorkflowsArtifactFileDetailSchema = z.object({
  hash: z
    .string()
    .meta({ examples: ['abc123'] })
    .exactOptional(),
  path: z
    .string()
    .meta({ examples: ['portainer.yaml'] })
    .exactOptional(),
  pathError: z.string().exactOptional(),
  pathStatus: SourcesStatusSchema.exactOptional(),
  ref: z
    .string()
    .meta({ examples: ['refs/heads/main'] })
    .exactOptional(),
  refError: z.string().exactOptional(),
  refStatus: SourcesStatusSchema.exactOptional(),
  sourceId: z.int().exactOptional(),
})

export type WorkflowsArtifactFileDetail = z.infer<typeof WorkflowsArtifactFileDetailSchema>

export const WorkflowsArtifactDetailSchema = z.object({
  autoUpdate: PortainerAutoUpdateSettingsSchema.exactOptional(),
  creationDate: z.int().exactOptional(),
  files: z.array(WorkflowsArtifactFileDetailSchema).exactOptional(),
  id: z.int(),
  lastSyncDate: z.int().exactOptional(),
  name: z.string(),
  platform: WorkflowsDeploymentPlatformSchema.exactOptional(),
  status: WorkflowsWorkflowStatusObjectSchema.exactOptional(),
  target: WorkflowsTargetSchema.exactOptional(),
  type: WorkflowsTypeSchema,
})

export type WorkflowsArtifactDetail = z.infer<typeof WorkflowsArtifactDetailSchema>

export const WorkflowsStatusSummarySchema = z.object({
  error: z.int().exactOptional(),
  healthy: z.int().exactOptional(),
  paused: z.int().exactOptional(),
  syncing: z.int().exactOptional(),
  unknown: z.int().exactOptional(),
})

export type WorkflowsStatusSummary = z.infer<typeof WorkflowsStatusSummarySchema>

export const WorkflowsWorkflowSchema = z.object({
  artifacts: z.array(WorkflowsArtifactDetailSchema).exactOptional(),
  creationDate: z.int().exactOptional(),
  id: z.int(),
  lastSyncDate: z.int().exactOptional(),
  name: z.string(),
  status: WorkflowsWorkflowStatusObjectSchema,
})

export type WorkflowsWorkflow = z.infer<typeof WorkflowsWorkflowSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-API-KEY', type: 'apiKey' }
export const JwtSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const KubernetesK8sDeploymentWriteRequestRequestBody = {
  content: { 'application/json': { schema: KubernetesK8sDeploymentWriteRequestSchema } },
  description: 'Deployment definition',
  required: true,
}
export const KubernetesK8sIngressControllerArrayRequestBody = {
  content: { 'application/json': { schema: z.array(KubernetesK8sIngressControllerSchema) } },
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
  query: z.object({
    type: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(
        z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(1), z.literal(2), z.literal(3)]),
        ),
      ),
    ),
    edge: z.stringbool().exactOptional(),
  }),
  response: z.array(PortainerCustomTemplateSchema),
})

export const getCustomTemplatesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: PortainerCustomTemplateSchema,
})

export const putCustomTemplatesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: CustomtemplatesCustomTemplateUpdatePayloadSchema,
  response: PortainerCustomTemplateSchema,
})

export const deleteCustomTemplatesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getCustomTemplatesIdFileHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: CustomtemplatesFileResponseSchema,
})

export const putCustomTemplatesIdGitFetchHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: CustomtemplatesFileResponseSchema,
})

export const postCustomTemplatesCreateFileHandler = defineHandler({
  form: z.object({
    Title: z.string().meta({ description: 'Title of the template' }),
    Description: z.string().meta({ description: 'Description of the template' }),
    Note: z
      .string()
      .meta({ description: 'A note that will be displayed in the UI. Supports HTML content' }),
    Platform: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2)]),
      )
      .meta({ description: "Platform associated to the template (1 - 'linux', 2 - 'windows')" }),
    Type: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2), z.literal(3)]),
      )
      .meta({ description: 'Type of created stack (1 - swarm, 2 - compose, 3 - kubernetes)' }),
    File: z.file().meta({ description: 'File' }),
    Logo: z.string().meta({ description: "URL of the template's logo" }).exactOptional(),
    Variables: z
      .string()
      .meta({ description: 'A json array of variables definitions' })
      .exactOptional(),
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
  param: z.object({
    environmentId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    containerId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ContainersContainerGpusResponseSchema,
})

export const getDockerEnvironmentIdDashboardHandler = defineHandler({
  param: z.object({
    environmentId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: DockerDashboardResponseSchema,
})

export const getDockerEnvironmentIdImagesHandler = defineHandler({
  param: z.object({
    environmentId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ withUsage: z.stringbool().exactOptional() }),
  response: z.array(ImagesImageResponseSchema),
})

export const getEdgeGroupsHandler = defineHandler({
  response: z.array(EdgegroupsDecoratedEdgeGroupSchema),
})

export const postEdgeGroupsHandler = defineHandler({
  json: EdgegroupsEdgeGroupCreatePayloadSchema,
  response: PortainerEdgeGroupSchema,
})

export const getEdgeGroupsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: PortainerEdgeGroupSchema,
})

export const putEdgeGroupsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: EdgegroupsEdgeGroupUpdatePayloadSchema,
  response: PortainerEdgeGroupSchema,
})

export const deleteEdgeGroupsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getEdgeJobsHandler = defineHandler({ response: z.array(PortainerEdgeJobSchema) })

export const getEdgeJobsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: PortainerEdgeJobSchema,
})

export const putEdgeJobsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: EdgejobsEdgeJobUpdatePayloadSchema,
  response: PortainerEdgeJobSchema,
})

export const deleteEdgeJobsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getEdgeJobsIdFileHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: EdgejobsEdgeJobFileResponseSchema,
})

export const getEdgeJobsIdTasksHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.array(EdgejobsTaskContainerSchema),
})

export const getEdgeJobsIdTasksTaskIDLogsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    taskID: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: EdgejobsFileResponseSchema,
})

export const postEdgeJobsIdTasksTaskIDLogsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    taskID: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const deleteEdgeJobsIdTasksTaskIDLogsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    taskID: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const postEdgeJobsCreateFileHandler = defineHandler({
  form: z.object({
    file: z.file().meta({ description: 'Content of the Stack file' }),
    Name: z.string().meta({ description: 'Name of the stack' }),
    CronExpression: z.string().meta({ description: 'A cron expression to schedule this job' }),
    EdgeGroups: z.string().meta({ description: 'JSON stringified array of Edge Groups ids' }),
    Endpoints: z.string().meta({ description: 'JSON stringified array of Environment ids' }),
    Recurring: z.stringbool().meta({ description: 'If recurring' }).exactOptional(),
  }),
  response: PortainerEdgeGroupSchema,
})

export const postEdgeJobsCreateStringHandler = defineHandler({
  json: EdgejobsEdgeJobCreateFromFileContentPayloadSchema,
  response: PortainerEdgeGroupSchema,
})

export const getEdgeStacksHandler = defineHandler({
  query: z.object({ summarizeStatuses: z.stringbool().exactOptional() }),
  response: z.array(PortainerEdgeStackSchema),
})

export const getEdgeStacksIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: PortainerEdgeStackSchema,
})

export const putEdgeStacksIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: EdgestacksUpdateEdgeStackPayloadSchema,
  response: PortainerEdgeStackSchema,
})

export const deleteEdgeStacksIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getEdgeStacksIdFileHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: EdgestacksStackFileResponseSchema,
})

export const putEdgeStacksIdStatusHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: EdgestacksUpdateStatusPayloadSchema,
  response: PortainerEdgeStackSchema,
})

export const postEdgeStacksCreateFileHandler = defineHandler({
  query: z.object({ dryrun: z.string().exactOptional() }),
  form: z.object({
    Name: z
      .string()
      .meta({
        description:
          'Name of the stack. it must only consist of lowercase alphanumeric characters, hyphens, or underscores as well as start with a letter or number',
      }),
    file: z.file().meta({ description: 'Content of the Stack file' }),
    EdgeGroups: z.string().meta({ description: 'JSON stringified array of Edge Groups ids' }),
    DeploymentType: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: "deploy type 0 - 'compose', 1 - 'kubernetes'" }),
    Registries: z
      .string()
      .meta({ description: 'JSON stringified array of Registry ids to use for this stack' })
      .exactOptional(),
    UseManifestNamespaces: z
      .stringbool()
      .meta({
        description:
          "Uses the manifest's namespaces instead of the default one, relevant only for kube environments",
      })
      .exactOptional(),
    PrePullImage: z.stringbool().meta({ description: 'Pre Pull image' }).exactOptional(),
    RetryDeploy: z.stringbool().meta({ description: 'Retry deploy' }).exactOptional(),
  }),
  response: PortainerEdgeStackSchema,
})

export const postEdgeStacksCreateRepositoryHandler = defineHandler({
  query: z.object({ dryrun: z.string().exactOptional() }),
  json: EdgestacksEdgeStackFromGitRepositoryPayloadSchema,
  response: PortainerEdgeStackSchema,
})

export const postEdgeStacksCreateStringHandler = defineHandler({
  query: z.object({ dryrun: z.string().exactOptional() }),
  json: EdgestacksEdgeStackFromStringPayloadSchema,
  response: PortainerEdgeStackSchema,
})

export const getEndpointGroupsHandler = defineHandler({
  query: z.object({ size: z.stringbool().exactOptional() }),
  response: z.array(EndpointgroupsEndpointGroupResponseSchema),
})

export const postEndpointGroupsHandler = defineHandler({
  json: EndpointgroupsEndpointGroupCreatePayloadSchema,
  response: PortainerEndpointGroupSchema,
})

export const getEndpointGroupsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ size: z.stringbool().exactOptional() }),
  response: EndpointgroupsEndpointGroupResponseSchema,
})

export const putEndpointGroupsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: EndpointgroupsEndpointGroupUpdatePayloadSchema,
  response: PortainerEndpointGroupSchema,
})

export const deleteEndpointGroupsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const putEndpointGroupsIdEndpointsEndpointIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    endpointId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const deleteEndpointGroupsIdEndpointsEndpointIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    endpointId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getEndpointsHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z
      .enum(['Name', 'Group', 'Status', 'LastCheckIn', 'EdgeID', 'PlatformType', 'Health', 'Id'])
      .exactOptional(),
    order: z.string().exactOptional(),
    search: z.string().exactOptional(),
    groupIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    types: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(2),
              z.literal(3),
              z.literal(4),
              z.literal(5),
              z.literal(6),
              z.literal(7),
            ]),
          ),
        ),
      )
      .exactOptional(),
    platformTypes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
          ),
        ),
      )
      .exactOptional(),
    outdated: z.stringbool().exactOptional(),
    excludeGroupIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    tagIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    tagsPartialMatch: z.stringbool().exactOptional(),
    endpointIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    excludeIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    agentVersions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    edgeAsync: z.stringbool().exactOptional(),
    edgeDeviceUntrusted: z.stringbool().exactOptional(),
    edgeCheckInPassedSeconds: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    excludeSnapshots: z.stringbool().exactOptional(),
    name: z.string().exactOptional(),
    edgeStackId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    edgeStackStatus: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(0),
          z.literal(1),
          z.literal(2),
          z.literal(3),
          z.literal(4),
          z.literal(5),
          z.literal(6),
          z.literal(7),
          z.literal(8),
          z.literal(9),
          z.literal(10),
          z.literal(11),
          z.literal(12),
          z.literal(13),
        ]),
      )
      .exactOptional(),
    edgeGroupIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    excludeEdgeGroupIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
  }),
  response: z.array(PortainerEndpointSchema),
})

export const postEndpointsHandler = defineHandler({
  form: z.object({
    Name: z
      .string()
      .meta({
        description:
          'Name that will be used to identify this environment(endpoint) (example: my-environment)',
      }),
    EndpointCreationType: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(0),
          z.literal(1),
          z.literal(2),
          z.literal(3),
          z.literal(4),
          z.literal(5),
        ]),
      )
      .meta({
        description:
          'Environment(Endpoint) type. Value must be one of: 1 (Local Docker environment), 2 (Agent environment), 3 (Azure environment), 4 (Edge agent environment) or 5 (Local Kubernetes Environment)',
      }),
    ContainerEngine: z
      .string()
      .meta({
        description:
          "Container engine used by the environment(endpoint). Value must be one of: 'docker' or 'podman'",
      })
      .exactOptional(),
    URL: z
      .string()
      .meta({
        description:
          'URL or IP address of a Docker host (example: docker.mydomain.tld:2375). Defaults to local if not specified (Linux: /var/run/docker.sock, Windows: //./pipe/docker_engine). Cannot be empty if EndpointCreationType is set to 4 (Edge agent environment)',
      })
      .exactOptional(),
    PublicURL: z
      .string()
      .meta({
        description:
          'URL or IP address where exposed containers will be reachable. Defaults to URL if not specified (example: docker.mydomain.tld:2375)',
      })
      .exactOptional(),
    GroupID: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          'Environment(Endpoint) group identifier. If not specified will default to 1 (unassigned).',
      })
      .exactOptional(),
    TLS: z
      .stringbool()
      .meta({
        description:
          'Require TLS to connect against this environment(endpoint). Must be true if EndpointCreationType is set to 2 (Agent environment)',
      })
      .exactOptional(),
    TLSSkipVerify: z
      .stringbool()
      .meta({
        description:
          'Skip server verification when using TLS. Must be true if EndpointCreationType is set to 2 (Agent environment)',
      })
      .exactOptional(),
    TLSSkipClientVerify: z
      .stringbool()
      .meta({
        description:
          'Skip client verification when using TLS. Must be true if EndpointCreationType is set to 2 (Agent environment)',
      })
      .exactOptional(),
    TLSCACertFile: z.file().meta({ description: 'TLS CA certificate file' }).exactOptional(),
    TLSCertFile: z.file().meta({ description: 'TLS client certificate file' }).exactOptional(),
    TLSKeyFile: z.file().meta({ description: 'TLS client key file' }).exactOptional(),
    AzureApplicationID: z
      .string()
      .meta({
        description: 'Azure application ID. Required if environment(endpoint) type is set to 3',
      })
      .exactOptional(),
    AzureTenantID: z
      .string()
      .meta({ description: 'Azure tenant ID. Required if environment(endpoint) type is set to 3' })
      .exactOptional(),
    AzureAuthenticationKey: z
      .string()
      .meta({
        description: 'Azure authentication key. Required if environment(endpoint) type is set to 3',
      })
      .exactOptional(),
    TagIds: z
      .string()
      .meta({
        description:
          'JSON-parsable array of tag identifiers to which this environment(endpoint) is associated',
      })
      .exactOptional(),
    EdgeCheckinInterval: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'The check in interval for edge agent (in seconds)' })
      .exactOptional(),
    EdgeTunnelServerAddress: z
      .string()
      .meta({ description: 'URL or IP address that will be used to establish a reverse tunnel' })
      .exactOptional(),
    Gpus: z
      .string()
      .meta({ description: 'List of GPUs - json stringified array of {name, value} structs' })
      .exactOptional(),
  }),
  response: PortainerEndpointSchema,
})

export const deleteEndpointsHandler = defineHandler({
  json: EndpointsEndpointDeleteBatchPayloadSchema,
  response: EndpointsEndpointDeleteBatchPartialResponseSchema,
})

export const getEndpointsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ excludeSnapshot: z.stringbool().exactOptional() }),
  response: PortainerEndpointSchema,
})

export const putEndpointsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: EndpointsEndpointUpdatePayloadSchema,
  response: PortainerEndpointSchema,
})

export const deleteEndpointsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const putEndpointsIdAssociationHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const postEndpointsIdDockerV2BrowsePutHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ volumeID: z.string().exactOptional() }),
  form: z.object({
    Path: z.string().meta({ description: 'The destination path to upload the file to' }),
    file: z.file().meta({ description: 'The file to upload' }),
  }),
})

export const getEndpointsIdDockerhubRegistryIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    registryId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: EndpointsDockerhubStatusResponseSchema,
})

export const postEndpointsIdEdgeJobsJobIDLogsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    jobID: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getEndpointsIdEdgeStacksStackIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    stackId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: EdgeStackPayloadSchema,
})

export const getEndpointsIdEdgeStatusHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const putEndpointsIdForceupdateserviceHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: EndpointsForceUpdateServicePayloadSchema,
  response: SwarmServiceUpdateResponseSchema,
})

export const getEndpointsIdKubernetesHelmHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    namespace: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    selector: z.string().exactOptional(),
  }),
  response: z.array(ReleaseReleaseElementSchema),
})

export const postEndpointsIdKubernetesHelmHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ dryRun: z.stringbool().exactOptional() }),
  json: HelmInstallChartPayloadSchema,
  response: ReleaseReleaseSchema,
})

export const getEndpointsIdKubernetesHelmReleaseHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    release: z.string(),
  }),
  query: z.object({
    namespace: z.string().exactOptional(),
    showResources: z.stringbool().exactOptional(),
    revision: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: ReleaseReleaseSchema,
})

export const deleteEndpointsIdKubernetesHelmReleaseHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    release: z.string(),
  }),
  query: z.object({ namespace: z.string().exactOptional() }),
})

export const getEndpointsIdKubernetesHelmReleaseHistoryHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    release: z.string(),
  }),
  query: z.object({ namespace: z.string().exactOptional() }),
  response: z.array(ReleaseReleaseSchema),
})

export const postEndpointsIdKubernetesHelmReleaseRollbackHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    release: z.string(),
  }),
  query: z.object({
    namespace: z.string().exactOptional(),
    revision: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    wait: z.stringbool().exactOptional(),
    waitForJobs: z.stringbool().exactOptional(),
    recreate: z.stringbool().exactOptional(),
    force: z.stringbool().exactOptional(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: ReleaseReleaseSchema,
})

export const getEndpointsIdRegistriesHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ namespace: z.string().exactOptional() }),
  response: z.array(PortainerRegistrySchema),
})

export const putEndpointsIdRegistriesRegistryIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    registryId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: EndpointsRegistryAccessPayloadSchema,
})

export const putEndpointsIdSettingsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: EndpointsEndpointSettingsUpdatePayloadSchema,
  response: PortainerEndpointSchema,
})

export const postEndpointsIdSnapshotHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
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
  query: z.object({
    search: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    order: z.string().exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    status: z.string().exactOptional(),
    type: z.enum(['git', 'helm', 'oci']).exactOptional(),
  }),
  response: z.array(SourcesSourceSchema),
})

export const getGitopsSourcesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: SourcesSourceDetailSchema,
})

export const putGitopsSourcesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: SourcesGitSourceUpdatePayloadSchema,
  response: PortainerSourceSchema,
})

export const deleteGitopsSourcesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const putGitopsSourcesIdAccessHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: SourcesSourceAccessUpdatePayloadSchema,
  response: PortainerSourceSchema,
})

export const postGitopsSourcesIdTestHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: SourcesGitSourceUpdatePayloadSchema,
  response: SourcesConnectionTestResultSchema,
})

export const getGitopsSourcesIdWorkflowsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.array(SourcesWorkflowSchema),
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
  query: z.object({
    search: z.string().exactOptional(),
    sort: z.enum(['name', 'status', 'creationDate', 'lastSyncDate']).exactOptional(),
    order: z.enum(['asc', 'desc']).exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    endpointIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    status: z.enum(['healthy', 'syncing', 'error', 'paused', 'unknown']).exactOptional(),
    type: z.literal('stack').exactOptional(),
    platform: z.enum(['dockerStandalone', 'dockerSwarm', 'kubernetes']).exactOptional(),
  }),
  response: z.array(WorkflowsWorkflowSchema),
})

export const getGitopsWorkflowsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: WorkflowsWorkflowSchema,
})

export const getGitopsWorkflowsSummaryHandler = defineHandler({
  response: WorkflowsStatusSummarySchema,
})

export const getKubernetesIdApplicationsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ namespace: z.string(), nodeName: z.string() }),
  response: z.array(KubernetesK8sApplicationSchema),
})

export const getKubernetesIdApplicationsCountHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.int(),
})

export const postKubernetesIdClusterRoleBindingsDeleteHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.array(z.string()),
})

export const postKubernetesIdClusterRolesDeleteHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.array(z.string()),
})

export const getKubernetesIdClusterrolebindingsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.array(KubernetesK8sClusterRoleBindingSchema),
})

export const getKubernetesIdClusterrolesHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.array(KubernetesK8sClusterRoleSchema),
})

export const getKubernetesIdConfigmapsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ isUsed: z.stringbool() }),
  response: z.array(KubernetesK8sConfigMapSchema),
})

export const getKubernetesIdConfigmapsCountHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.int(),
})

export const getKubernetesIdCronJobsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.array(KubernetesK8sCronJobSchema),
})

export const postKubernetesIdCronJobsDeleteHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: KubernetesK8sCronJobDeleteRequestsSchema,
})

export const getKubernetesIdDashboardHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.array(KubernetesK8sDashboardSchema),
})

export const getKubernetesIdDeploymentsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    labelSelector: z.string().exactOptional(),
    fieldSelector: z.string().exactOptional(),
  }),
  response: KubernetesKubernetesDeploymentListResponseSchema,
})

export const getKubernetesIdDescribeHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ name: z.string(), kind: z.string(), namespace: z.string().exactOptional() }),
  response: KubernetesDescribeResourceResponseSchema,
})

export const getKubernetesIdEventsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ resourceId: z.string().exactOptional() }),
  response: z.array(KubernetesK8sEventSchema),
})

export const getKubernetesIdIngressclassesHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.array(KubernetesK8sIngressClassSchema),
})

export const getKubernetesIdIngresscontrollersHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ allowedOnly: z.stringbool().exactOptional() }),
  response: z.array(KubernetesK8sIngressControllerSchema),
})

export const putKubernetesIdIngresscontrollersHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.array(KubernetesK8sIngressControllerSchema),
})

export const getKubernetesIdIngressesHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ withServices: z.stringbool().exactOptional() }),
  response: z.array(KubernetesK8sIngressInfoSchema),
})

export const getKubernetesIdIngressesCountHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.int(),
})

export const postKubernetesIdIngressesDeleteHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: KubernetesK8sIngressDeleteRequestsSchema,
})

export const getKubernetesIdJobsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ includeCronJobChildren: z.stringbool().exactOptional() }),
  response: z.array(KubernetesK8sJobSchema),
})

export const postKubernetesIdJobsDeleteHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: KubernetesK8sJobDeleteRequestsSchema,
})

export const postKubernetesIdManifestsDryRunHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: KubernetesManifestDryRunPayloadSchema,
  response: KubernetesManifestDryRunResponseSchema,
})

export const getKubernetesIdMaxResourceLimitsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: PortainerK8sNodesLimitsSchema,
})

export const getKubernetesIdMetricsApplicationsResourcesHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ node: z.string() }),
  response: KubernetesK8sApplicationResourceSchema,
})

export const getKubernetesIdMetricsNodesHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: V1beta1NodeMetricsListSchema,
})

export const getKubernetesIdMetricsNodesNameHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    name: z.string(),
  }),
  response: V1beta1NodeMetricsSchema,
})

export const getKubernetesIdMetricsPodsNamespaceNameHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
    name: z.string(),
  }),
  response: V1beta1PodMetricsSchema,
})

export const getKubernetesIdMetricsPodsNamespaceNamespaceHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
  }),
  response: V1beta1PodMetricsListSchema,
})

export const getKubernetesIdNamespacesHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    withResourceQuota: z.stringbool().exactOptional(),
    withUnhealthyEvents: z.stringbool().exactOptional(),
  }),
  response: z.array(PortainerK8sNamespaceInfoSchema),
})

export const putKubernetesIdNamespacesHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
  }),
  json: KubernetesK8sNamespaceDetailsSchema,
  response: PortainerK8sNamespaceInfoSchema,
})

export const postKubernetesIdNamespacesHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: KubernetesK8sNamespaceDetailsSchema,
  response: KubernetesKubernetesCreateNamespaceResponseSchema,
})

export const deleteKubernetesIdNamespacesHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.array(z.string()),
})

export const getKubernetesIdNamespacesNamespaceHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
  }),
  query: z.object({ withResourceQuota: z.stringbool().exactOptional() }),
  response: PortainerK8sNamespaceInfoSchema,
})

export const putKubernetesIdNamespacesNamespaceHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
  }),
  json: KubernetesK8sNamespaceDetailsSchema,
  response: PortainerK8sNamespaceInfoSchema,
})

export const postKubernetesIdNamespacesNamespaceConfigmapsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
  }),
  json: KubernetesK8sConfigMapWriteRequestSchema,
  response: KubernetesK8sConfigMapSchema,
})

export const getKubernetesIdNamespacesNamespaceConfigmapsConfigmapHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
    configmap: z.string(),
  }),
  response: KubernetesK8sConfigMapSchema,
})

export const putKubernetesIdNamespacesNamespaceConfigmapsConfigmapHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
    configmap: z.string(),
  }),
  json: KubernetesK8sConfigMapWriteRequestSchema,
  response: KubernetesK8sConfigMapSchema,
})

export const deleteKubernetesIdNamespacesNamespaceConfigmapsConfigmapHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
    configmap: z.string(),
  }),
})

export const getKubernetesIdNamespacesNamespaceDeploymentsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
  }),
  query: z.object({
    labelSelector: z.string().exactOptional(),
    fieldSelector: z.string().exactOptional(),
  }),
  response: KubernetesKubernetesDeploymentListResponseSchema,
})

export const postKubernetesIdNamespacesNamespaceDeploymentsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
  }),
  json: KubernetesK8sDeploymentWriteRequestSchema,
  response: KubernetesKubernetesDeploymentResponseSchema,
})

export const getKubernetesIdNamespacesNamespaceDeploymentsNameHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
    name: z.string(),
  }),
  response: KubernetesKubernetesDeploymentResponseSchema,
})

export const putKubernetesIdNamespacesNamespaceDeploymentsNameHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
    name: z.string(),
  }),
  json: KubernetesK8sDeploymentWriteRequestSchema,
  response: KubernetesKubernetesDeploymentResponseSchema,
})

export const deleteKubernetesIdNamespacesNamespaceDeploymentsNameHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
    name: z.string(),
  }),
})

export const patchKubernetesIdNamespacesNamespaceDeploymentsNameHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
    name: z.string(),
  }),
  json: KubernetesK8sDeploymentPatchRequestSchema,
  response: KubernetesKubernetesDeploymentResponseSchema,
})

export const postKubernetesIdNamespacesNamespaceDeploymentsNameRollbackHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
    name: z.string(),
  }),
  json: KubernetesK8sDeploymentRollbackRequestSchema,
  response: KubernetesKubernetesDeploymentResponseSchema,
})

export const putKubernetesIdNamespacesNamespaceDeploymentsNameScaleHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
    name: z.string(),
  }),
  json: KubernetesK8sDeploymentScaleRequestSchema,
  response: KubernetesKubernetesDeploymentResponseSchema,
})

export const getKubernetesIdNamespacesNamespaceEventsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
  }),
  query: z.object({ resourceId: z.string().exactOptional() }),
  response: z.array(KubernetesK8sEventSchema),
})

export const getKubernetesIdNamespacesNamespaceIngresscontrollersHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
  }),
  response: z.array(KubernetesK8sIngressControllerSchema),
})

export const putKubernetesIdNamespacesNamespaceIngresscontrollersHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
  }),
  json: z.array(KubernetesK8sIngressControllerSchema),
})

export const getKubernetesIdNamespacesNamespaceIngressesHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
  }),
  response: z.array(KubernetesK8sIngressInfoSchema),
})

export const putKubernetesIdNamespacesNamespaceIngressesHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
  }),
  json: KubernetesK8sIngressInfoSchema,
})

export const postKubernetesIdNamespacesNamespaceIngressesHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
  }),
  json: KubernetesK8sIngressInfoSchema,
})

export const getKubernetesIdNamespacesNamespaceIngressesIngressHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
    ingress: z.string(),
  }),
  response: KubernetesK8sIngressInfoSchema,
})

export const getKubernetesIdNamespacesNamespacePersistentVolumeClaimsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
  }),
  response: z.array(KubernetesK8sPersistentVolumeClaimSchema),
})

export const postKubernetesIdNamespacesNamespacePersistentVolumeClaimsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
  }),
  json: KubernetesK8sPersistentVolumeClaimCreateRequestSchema,
  response: KubernetesK8sPersistentVolumeClaimSchema,
})

export const getKubernetesIdNamespacesNamespacePersistentVolumeClaimsNameHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
    name: z.string(),
  }),
  response: KubernetesK8sPersistentVolumeClaimSchema,
})

export const getKubernetesIdNamespacesNamespacePodsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
  }),
  query: z.object({
    labelSelector: z.string().exactOptional(),
    fieldSelector: z.string().exactOptional(),
  }),
  response: KubernetesKubernetesPodListResponseSchema,
})

export const deleteKubernetesIdNamespacesNamespacePodsNameHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
    name: z.string(),
  }),
})

export const getKubernetesIdNamespacesNamespacePodsNameLogHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
    name: z.string(),
  }),
  query: z.object({
    container: z.string().exactOptional(),
    tailLines: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sinceSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    timestamps: z.stringbool().exactOptional(),
    previous: z.stringbool().exactOptional(),
    follow: z.stringbool().exactOptional(),
  }),
})

export const postKubernetesIdNamespacesNamespacePodsNameRestartHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
    name: z.string(),
  }),
})

export const getKubernetesIdNamespacesNamespaceReplicasetsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
  }),
  query: z.object({
    deployment: z.string().exactOptional(),
    labelSelector: z.string().exactOptional(),
    fieldSelector: z.string().exactOptional(),
  }),
  response: KubernetesKubernetesReplicaSetListResponseSchema,
})

export const getKubernetesIdNamespacesNamespaceResourceQuotasHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
  }),
  response: KubernetesKubernetesResourceQuotaListResponseSchema,
})

export const postKubernetesIdNamespacesNamespaceSecretsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
  }),
  json: KubernetesK8sSecretWriteRequestSchema,
  response: KubernetesK8sSecretSchema,
})

export const getKubernetesIdNamespacesNamespaceSecretsSecretHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
    secret: z.string(),
  }),
  response: KubernetesK8sSecretSchema,
})

export const putKubernetesIdNamespacesNamespaceSecretsSecretHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
    secret: z.string(),
  }),
  json: KubernetesK8sSecretWriteRequestSchema,
  response: KubernetesK8sSecretSchema,
})

export const deleteKubernetesIdNamespacesNamespaceSecretsSecretHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
    secret: z.string(),
  }),
})

export const getKubernetesIdNamespacesNamespaceServiceAccountsNameHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
    name: z.string(),
  }),
  response: KubernetesK8sServiceAccountSchema,
})

export const putKubernetesIdNamespacesNamespaceServiceAccountsNameImagePullSecretsHandler =
  defineHandler({
    param: z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      namespace: z.string(),
      name: z.string(),
    }),
    json: KubernetesK8sServiceAccountImagePullSecretsUpdatePayloadSchema,
  })

export const getKubernetesIdNamespacesNamespaceServicesHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
  }),
  response: z.array(KubernetesK8sServiceInfoSchema),
})

export const putKubernetesIdNamespacesNamespaceServicesHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
  }),
  json: KubernetesK8sServiceInfoSchema,
})

export const postKubernetesIdNamespacesNamespaceServicesHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
  }),
  json: KubernetesK8sServiceInfoSchema,
})

export const putKubernetesIdNamespacesNamespaceSystemHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
  }),
  json: KubernetesNamespacesToggleSystemPayloadSchema,
})

export const getKubernetesIdNamespacesNamespaceVolumesHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
  }),
  query: z.object({ withApplications: z.stringbool().exactOptional() }),
  response: z.record(z.string(), KubernetesK8sVolumeInfoSchema),
})

export const getKubernetesIdNamespacesCountHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.int(),
})

export const getKubernetesIdNodesHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.array(KubernetesKubernetesNodeResponseSchema),
})

export const postKubernetesIdNodesNameDrainHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    name: z.string(),
  }),
  json: KubernetesDrainNodePayloadSchema,
})

export const getKubernetesIdNodesLimitsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: PortainerK8sNodesLimitsSchema,
})

export const getKubernetesIdPersistentVolumeClaimsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.array(KubernetesK8sPersistentVolumeClaimSchema),
})

export const postKubernetesIdPersistentVolumeClaimsDeleteHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.array(KubernetesK8sVolumeDeleteRequestSchema),
})

export const putKubernetesIdPersistentVolumeClaimsResizeHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: KubernetesK8sPVCResizeRequestSchema,
})

export const getKubernetesIdPersistentVolumesHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.array(KubernetesK8sPersistentVolumeSchema),
})

export const getKubernetesIdPersistentVolumesNameHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    name: z.string(),
  }),
  response: KubernetesK8sPersistentVolumeSchema,
})

export const postKubernetesIdPersistentVolumesDeleteHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.array(z.string()),
})

export const putKubernetesIdPersistentVolumesReclaimPolicyHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: KubernetesK8sPVReclaimPolicyRequestSchema,
})

export const getKubernetesIdPodsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    labelSelector: z.string().exactOptional(),
    fieldSelector: z.string().exactOptional(),
  }),
  response: KubernetesKubernetesPodListResponseSchema,
})

export const getKubernetesIdRbacEnabledHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.boolean(),
})

export const postKubernetesIdRoleBindingsDeleteHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: KubernetesK8sRoleBindingDeleteRequestsSchema,
})

export const getKubernetesIdRolebindingsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.array(KubernetesK8sRoleBindingSchema),
})

export const getKubernetesIdRolesHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.array(KubernetesK8sRoleSchema),
})

export const postKubernetesIdRolesDeleteHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: KubernetesK8sRoleDeleteRequestsSchema,
})

export const getKubernetesIdSecretsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ isUsed: z.stringbool() }),
  response: z.array(KubernetesK8sSecretSchema),
})

export const getKubernetesIdSecretsCountHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.int(),
})

export const postKubernetesIdServiceAccountsDeleteHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: KubernetesK8sServiceAccountDeleteRequestsSchema,
})

export const getKubernetesIdServiceaccountsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.array(KubernetesK8sServiceAccountSchema),
})

export const getKubernetesIdServicesHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ withApplications: z.stringbool().exactOptional() }),
  response: z.array(KubernetesK8sServiceInfoSchema),
})

export const getKubernetesIdServicesCountHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.int(),
})

export const postKubernetesIdServicesDeleteHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: KubernetesK8sServiceDeleteRequestsSchema,
})

export const getKubernetesIdStorageClassesHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.array(KubernetesK8sStorageClassSchema),
})

export const getKubernetesIdStorageClassesNameHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    name: z.string(),
  }),
  response: KubernetesK8sStorageClassSchema,
})

export const putKubernetesIdStorageClassesNameDefaultHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    name: z.string(),
  }),
})

export const postKubernetesIdStorageClassesDeleteHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.array(z.string()),
})

export const getKubernetesIdVersionHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: KubernetesKubernetesVersionResponseSchema,
})

export const getKubernetesIdVolumesHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ withApplications: z.stringbool().exactOptional() }),
  response: z.record(z.string(), KubernetesK8sVolumeInfoSchema),
})

export const getKubernetesIdVolumesNamespaceVolumeHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
    volume: z.string(),
  }),
  response: KubernetesK8sVolumeInfoSchema,
})

export const getKubernetesIdVolumesCountHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.int(),
})

export const getKubernetesConfigHandler = defineHandler({
  query: z.object({
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    excludeIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
  }),
  response: z.any(),
})

export const postLdapCheckHandler = defineHandler({ json: LdapCheckPayloadSchema })

export const getMotdHandler = defineHandler({ response: MotdMotdSchema })

export const getRegistriesHandler = defineHandler({ response: z.array(PortainerRegistrySchema) })

export const postRegistriesHandler = defineHandler({
  json: RegistriesRegistryCreatePayloadSchema,
  response: PortainerRegistrySchema,
})

export const getRegistriesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: PortainerRegistrySchema,
})

export const putRegistriesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: RegistriesRegistryUpdatePayloadSchema,
  response: PortainerRegistrySchema,
})

export const deleteRegistriesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const postRegistriesIdConfigureHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: ResourcecontrolsResourceControlUpdatePayloadSchema,
  response: PortainerResourceControlSchema,
})

export const deleteResourceControlsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const postRestoreHandler = defineHandler({
  header: z.object({ 'x-setup-token': z.string().exactOptional() }),
  json: BackupRestorePayloadSchema,
})

export const getRolesHandler = defineHandler({ response: z.array(PortainerRoleSchema) })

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
  query: z.object({ filters: z.string().exactOptional() }),
})

export const getStacksIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: StacksStackResponseSchema,
})

export const putStacksIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    endpointId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  json: StacksUpdateSwarmStackPayloadSchema,
  response: PortainerStackSchema,
})

export const deleteStacksIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    external: z.stringbool().exactOptional(),
    endpointId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const putStacksIdAssociateHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    endpointId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    swarmId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    orphanedRunning: z.stringbool(),
  }),
  response: PortainerStackSchema,
})

export const getStacksIdFileHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: StacksStackFileResponseSchema,
})

export const postStacksIdGitHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    endpointId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  json: StacksStackGitUpdatePayloadSchema,
  response: StacksStackResponseSchema,
})

export const putStacksIdGitRedeployHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    endpointId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  json: StacksStackGitRedeployPayloadSchema,
  response: PortainerStackSchema,
})

export const postStacksIdMigrateHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: StacksStackMigratePayloadSchema,
  response: PortainerStackSchema,
})

export const postStacksIdStartHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    endpointId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const postStacksIdStopHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    endpointId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const postStacksCreateKubernetesRepositoryHandler = defineHandler({
  query: z.object({
    endpointId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: StacksKubernetesGitDeploymentPayloadSchema,
  response: StacksCreateKubernetesStackResponseSchema,
})

export const postStacksCreateKubernetesStringHandler = defineHandler({
  query: z.object({
    endpointId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: StacksKubernetesStringDeploymentPayloadSchema,
  response: StacksCreateKubernetesStackResponseSchema,
})

export const postStacksCreateKubernetesUrlHandler = defineHandler({
  query: z.object({
    endpointId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: StacksKubernetesManifestURLDeploymentPayloadSchema,
  response: StacksCreateKubernetesStackResponseSchema,
})

export const postStacksCreateStandaloneFileHandler = defineHandler({
  query: z.object({
    endpointId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  form: z.object({
    Name: z.string().meta({ description: 'Name of the stack' }),
    Env: z
      .string()
      .meta({
        description:
          "Environment variables passed during deployment, represented as a JSON array [{'name': 'name', 'value': 'value'}].",
      })
      .exactOptional(),
    file: z.file().meta({ description: 'Stack file' }).exactOptional(),
  }),
  response: PortainerStackSchema,
})

export const postStacksCreateStandaloneRepositoryHandler = defineHandler({
  query: z.object({
    endpointId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: StacksComposeStackFromGitRepositoryPayloadSchema,
  response: PortainerStackSchema,
})

export const postStacksCreateStandaloneStringHandler = defineHandler({
  query: z.object({
    endpointId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: StacksComposeStackFromFileContentPayloadSchema,
  response: PortainerStackSchema,
})

export const postStacksCreateSwarmFileHandler = defineHandler({
  query: z.object({
    endpointId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  form: z.object({
    Name: z.string().meta({ description: 'Name of the stack' }).exactOptional(),
    SwarmID: z.string().meta({ description: 'Swarm cluster identifier.' }).exactOptional(),
    Env: z
      .string()
      .meta({
        description:
          "Environment variables passed during deployment, represented as a JSON array [{'name': 'name', 'value': 'value'}]. Optional",
      })
      .exactOptional(),
    file: z.file().meta({ description: 'Stack file' }).exactOptional(),
  }),
  response: PortainerStackSchema,
})

export const postStacksCreateSwarmRepositoryHandler = defineHandler({
  query: z.object({
    endpointId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: StacksSwarmStackFromGitRepositoryPayloadSchema,
  response: PortainerStackSchema,
})

export const postStacksCreateSwarmStringHandler = defineHandler({
  query: z.object({
    endpointId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: StacksSwarmStackFromFileContentPayloadSchema,
  response: PortainerStackSchema,
})

export const deleteStacksNameNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    external: z.stringbool().exactOptional(),
    endpointId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const postStacksWebhooksWebhookIDHandler = defineHandler({
  param: z.object({ webhookID: z.string() }),
})

export const getStatusHandler = defineHandler({ response: SystemStatusSchema })

export const getSystemInfoHandler = defineHandler({ response: SystemSystemInfoResponseSchema })

export const getSystemNodesHandler = defineHandler({ response: SystemNodesCountResponseSchema })

export const getSystemStatusHandler = defineHandler({ response: SystemStatusSchema })

export const postSystemUpgradeHandler = defineHandler({ response: SystemStatusSchema })

export const getSystemVersionHandler = defineHandler({ response: SystemVersionResponseSchema })

export const getTagsHandler = defineHandler({ response: z.array(PortainerTagSchema) })

export const postTagsHandler = defineHandler({
  json: TagsTagCreatePayloadSchema,
  response: PortainerTagSchema,
})

export const deleteTagsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getTeamMembershipsHandler = defineHandler({
  response: z.array(PortainerTeamMembershipSchema),
})

export const postTeamMembershipsHandler = defineHandler({
  json: TeammembershipsTeamMembershipCreatePayloadSchema,
  response: PortainerTeamMembershipSchema,
})

export const putTeamMembershipsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: TeammembershipsTeamMembershipUpdatePayloadSchema,
  response: PortainerTeamMembershipSchema,
})

export const deleteTeamMembershipsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getTeamsHandler = defineHandler({
  query: z.object({
    onlyLedTeams: z.stringbool().exactOptional(),
    environmentId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(PortainerTeamSchema),
})

export const postTeamsHandler = defineHandler({
  json: TeamsTeamCreatePayloadSchema,
  response: PortainerTeamSchema,
})

export const getTeamsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: PortainerTeamSchema,
})

export const putTeamsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: TeamsTeamUpdatePayloadSchema,
  response: PortainerTeamSchema,
})

export const deleteTeamsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getTeamsIdMembershipsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.array(PortainerTeamMembershipSchema),
})

export const getTemplatesHandler = defineHandler({ response: TemplatesListResponseSchema })

export const postTemplatesIdFileHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: TemplatesFileResponseSchema,
})

export const getTemplatesHelmHandler = defineHandler({
  query: z.object({
    repo: z.string(),
    chart: z.string().exactOptional(),
    useCache: z.string().exactOptional(),
  }),
  response: z.string(),
})

export const getTemplatesHelmCommandHandler = defineHandler({
  param: z.object({ command: z.string() }),
  query: z.object({
    repo: z.string().exactOptional(),
    chart: z.string(),
    version: z.string().exactOptional(),
  }),
})

export const postUploadTlsCertificateHandler = defineHandler({
  param: z.object({ certificate: z.enum(['ca', 'cert', 'key']) }),
  form: z.object({
    folder: z
      .string()
      .meta({
        description: 'Folder where the TLS file will be stored. Will be created if not existing',
      }),
    file: z.file().meta({ description: 'The file to upload' }),
  }),
})

export const getUsersHandler = defineHandler({
  query: z.object({
    environmentId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(PortainerUserSchema),
})

export const postUsersHandler = defineHandler({
  json: UsersUserCreatePayloadSchema,
  response: PortainerUserSchema,
})

export const getUsersIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: PortainerUserSchema,
})

export const putUsersIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: UsersUserUpdatePayloadSchema,
  response: PortainerUserSchema,
})

export const deleteUsersIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getUsersIdEffectiveAccessHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.array(UsersEffectiveAccessEntrySchema),
})

export const getUsersIdHelmRepositoriesHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: UsersHelmUserRepositoryResponseSchema,
})

export const postUsersIdHelmRepositoriesHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: UsersAddHelmRepoUrlPayloadSchema,
  response: PortainerHelmUserRepositorySchema,
})

export const deleteUsersIdHelmRepositoriesRepositoryIDHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    repositoryID: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getUsersIdMembershipsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: PortainerTeamMembershipSchema,
})

export const putUsersIdPasswdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: UsersUserUpdatePasswordPayloadSchema,
})

export const getUsersIdTokensHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.array(PortainerAPIKeySchema),
})

export const postUsersIdTokensHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: UsersUserAccessTokenCreatePayloadSchema,
  response: UsersAccessTokenResponseSchema,
})

export const deleteUsersIdTokensKeyIDHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    keyID: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getUsersAdminCheckHandler = defineHandler({})

export const postUsersAdminInitHandler = defineHandler({
  header: z.object({ 'x-setup-token': z.string().exactOptional() }),
  json: UsersAdminInitPayloadSchema,
  response: PortainerUserSchema,
})

export const getUsersMeHandler = defineHandler({ response: PortainerUserSchema })

export const getWebhooksHandler = defineHandler({
  query: z.object({ filters: z.string().exactOptional() }),
  response: z.array(PortainerWebhookSchema),
})

export const postWebhooksHandler = defineHandler({
  json: WebhooksWebhookCreatePayloadSchema,
  response: PortainerWebhookSchema,
})

export const putWebhooksIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WebhooksWebhookUpdatePayloadSchema,
  response: PortainerWebhookSchema,
})

export const postWebhooksIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const deleteWebhooksIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getWebsocketAttachHandler = defineHandler({
  query: z.object({
    endpointId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    nodeName: z.string().exactOptional(),
  }),
})

export const getWebsocketExecHandler = defineHandler({
  query: z.object({
    endpointId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    nodeName: z.string().exactOptional(),
  }),
})

export const getWebsocketKubernetesShellHandler = defineHandler({
  query: z.object({
    endpointId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getWebsocketPodHandler = defineHandler({
  query: z.object({
    endpointId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    namespace: z.string(),
    podName: z.string(),
    containerName: z.string(),
    command: z.string(),
  }),
})
