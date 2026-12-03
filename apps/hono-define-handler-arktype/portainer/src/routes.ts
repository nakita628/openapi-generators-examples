import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AuthAuthenticatePayloadSchema = type({
  Password: type('string').describe('Password'),
  Username: type('string').describe('Username'),
})

export type AuthAuthenticatePayload = typeof AuthAuthenticatePayloadSchema.infer

export const AuthAuthenticateResponseSchema = type({
  'jwt?': type('string').describe('JWT token used to authenticate against the API'),
})

export type AuthAuthenticateResponse = typeof AuthAuthenticateResponseSchema.infer

export const AuthOauthPayloadSchema = type({
  'Code?': type('string').describe('OAuth code returned from OAuth Provided'),
})

export type AuthOauthPayload = typeof AuthOauthPayloadSchema.infer

export const BackupBackupPayloadSchema = type({ 'Password?': 'string' })

export type BackupBackupPayload = typeof BackupBackupPayloadSchema.infer

export const BackupRestorePayloadSchema = type({
  'FileContent?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  'FileName?': 'string',
  'Password?': 'string',
})

export type BackupRestorePayload = typeof BackupRestorePayloadSchema.infer

export const BuildBuildInfoSchema = type({
  'BuildNumber?': 'string',
  'GitCommit?': 'string',
  'GoVersion?': 'string',
  'ImageTag?': 'string',
  'NodejsVersion?': 'string',
  'PnpmVersion?': 'string',
  'WebpackVersion?': 'string',
})

export type BuildBuildInfo = typeof BuildBuildInfoSchema.infer

export const BuildDependenciesInfoSchema = type({
  'ComposeVersion?': 'string',
  'DockerVersion?': 'string',
  'HelmVersion?': 'string',
  'KubectlVersion?': 'string',
})

export type BuildDependenciesInfo = typeof BuildDependenciesInfoSchema.infer

export const BuildRuntimeInfoSchema = type({ 'Env?': 'string[]' })

export type BuildRuntimeInfo = typeof BuildRuntimeInfoSchema.infer

export const ContainersContainerGpusResponseSchema = type({ 'gpus?': 'string' })

export type ContainersContainerGpusResponse = typeof ContainersContainerGpusResponseSchema.infer

export const PortainerCustomTemplatePlatformSchema = type('0 | 1 | 2')

export type PortainerCustomTemplatePlatform = typeof PortainerCustomTemplatePlatformSchema.infer

export const PortainerStackTypeSchema = type('0 | 1 | 2 | 3')

export type PortainerStackType = typeof PortainerStackTypeSchema.infer

export const PortainerCustomTemplateVariableDefinitionSchema = type({
  'defaultValue?': 'string',
  'description?': 'string',
  'label?': 'string',
  'name?': 'string',
})

export type PortainerCustomTemplateVariableDefinition =
  typeof PortainerCustomTemplateVariableDefinitionSchema.infer

export const CustomtemplatesCustomTemplateFromFileContentPayloadSchema = type({
  Description: type('string').describe('Description of the template'),
  'EdgeTemplate?': type('boolean').describe(
    'EdgeTemplate indicates if this template purpose for Edge Stack',
  ),
  FileContent: type('string').describe('Content of stack file'),
  'Logo?': type('string').describe("URL of the template's logo"),
  'Note?': type('string').describe(
    'A note that will be displayed in the UI. Supports HTML content',
  ),
  'Platform?': PortainerCustomTemplatePlatformSchema.describe(
    "Platform associated to the template.\nValid values are: 1 - 'linux', 2 - 'windows'\nRequired for Docker stacks",
  ),
  Title: type('string').describe('Title of the template'),
  Type: PortainerStackTypeSchema.describe(
    'Type of created stack:\n* 1 - swarm\n* 2 - compose\n* 3 - kubernetes',
  ),
  'Variables?': type(PortainerCustomTemplateVariableDefinitionSchema)
    .array()
    .describe('Definitions of variables in the stack file'),
})

export type CustomtemplatesCustomTemplateFromFileContentPayload =
  typeof CustomtemplatesCustomTemplateFromFileContentPayloadSchema.infer

export const CustomtemplatesCustomTemplateFromGitRepositoryPayloadSchema = type({
  'ComposeFilePathInRepository?': type('string').describe(
    'Path to the Stack file inside the Git repository',
  ),
  Description: type('string').describe('Description of the template'),
  'EdgeTemplate?': type('boolean').describe(
    'EdgeTemplate indicates if this template purpose for Edge Stack',
  ),
  'IsComposeFormat?': type('boolean').describe(
    'IsComposeFormat indicates if the Kubernetes template is created from a Docker Compose file',
  ),
  'Logo?': type('string').describe("URL of the template's logo"),
  'Note?': type('string').describe(
    'A note that will be displayed in the UI. Supports HTML content',
  ),
  'Platform?': PortainerCustomTemplatePlatformSchema.describe(
    "Platform associated to the template.\nValid values are: 1 - 'linux', 2 - 'windows'\nRequired for Docker stacks",
  ),
  'RepositoryAuthentication?': type('boolean').describe(
    'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
  ),
  'RepositoryPassword?': type('string').describe(
    'Deprecated: use SourceID instead. Password used in basic authentication. Required when RepositoryAuthentication is true.',
  ),
  'RepositoryReferenceName?': type('string').describe(
    'Reference name of a Git repository hosting the Stack file',
  ),
  'RepositoryURL?': type('string').describe(
    'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
  ),
  'RepositoryUsername?': type('string').describe(
    'Deprecated: use SourceID instead. Username used in basic authentication. Required when RepositoryAuthentication is true.',
  ),
  SourceID: type('number.integer').describe(
    'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
  ),
  'TLSSkipVerify?': type('boolean').describe(
    'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
  ),
  Title: type('string').describe('Title of the template'),
  Type: PortainerStackTypeSchema.describe(
    'Type of created stack:\n* 1 - swarm\n* 2 - compose\n* 3 - kubernetes',
  ),
  'Variables?': type(PortainerCustomTemplateVariableDefinitionSchema)
    .array()
    .describe('Definitions of variables in the stack file'),
})

export type CustomtemplatesCustomTemplateFromGitRepositoryPayload =
  typeof CustomtemplatesCustomTemplateFromGitRepositoryPayloadSchema.infer

export const CustomtemplatesCustomTemplateUpdatePayloadSchema = type({
  'ComposeFilePathInRepository?': type('string').describe(
    'Path to the Stack file inside the Git repository',
  ),
  Description: type('string').describe('Description of the template'),
  'EdgeTemplate?': type('boolean').describe(
    'EdgeTemplate indicates if this template purpose for Edge Stack',
  ),
  FileContent: type('string').describe('Content of stack file'),
  'IsComposeFormat?': type('boolean').describe(
    'IsComposeFormat indicates if the Kubernetes template is created from a Docker Compose file',
  ),
  'Logo?': type('string').describe("URL of the template's logo"),
  'Note?': type('string').describe(
    'A note that will be displayed in the UI. Supports HTML content',
  ),
  'Platform?': PortainerCustomTemplatePlatformSchema.describe(
    "Platform associated to the template.\nValid values are: 1 - 'linux', 2 - 'windows'\nRequired for Docker stacks",
  ),
  'RepositoryAuthentication?': type('boolean').describe(
    'Deprecated: use SourceID instead. Use authentication to clone the Git repository.',
  ),
  'RepositoryPassword?': type('string').describe(
    'Deprecated: use SourceID instead. Password used in basic authentication or token used in token authentication. Required when RepositoryAuthentication is true.',
  ),
  'RepositoryReferenceName?': type('string').describe(
    'Reference name of a Git repository hosting the Stack file',
  ),
  'RepositoryURL?': type('string').describe(
    'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
  ),
  'RepositoryUsername?': type('string').describe(
    'Deprecated: use SourceID instead. Username used in basic authentication. Required when RepositoryAuthentication is true.',
  ),
  'SourceID?': type('number.integer').describe(
    'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
  ),
  'TLSSkipVerify?': type('boolean').describe(
    'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
  ),
  Title: type('string').describe('Title of the template'),
  Type: PortainerStackTypeSchema.describe(
    'Type of created stack (1 - swarm, 2 - compose, 3 - kubernetes)',
  ),
  'Variables?': type(PortainerCustomTemplateVariableDefinitionSchema)
    .array()
    .describe('Definitions of variables in the stack file'),
})

export type CustomtemplatesCustomTemplateUpdatePayload =
  typeof CustomtemplatesCustomTemplateUpdatePayloadSchema.infer

export const CustomtemplatesFileResponseSchema = type({ 'FileContent?': 'string' })

export type CustomtemplatesFileResponse = typeof CustomtemplatesFileResponseSchema.infer

export const StatsContainerStatsSchema = type({
  'healthy?': 'number.integer',
  'running?': 'number.integer',
  'stopped?': 'number.integer',
  'total?': 'number.integer',
  'unhealthy?': 'number.integer',
})

export type StatsContainerStats = typeof StatsContainerStatsSchema.infer

export const DockerImagesCountersSchema = type({
  'size?': 'number.integer',
  'total?': 'number.integer',
})

export type DockerImagesCounters = typeof DockerImagesCountersSchema.infer

export const DockerDashboardResponseSchema = type({
  'containers?': StatsContainerStatsSchema,
  'images?': DockerImagesCountersSchema,
  'networks?': 'number.integer',
  'services?': 'number.integer',
  'stacks?': 'number.integer',
  'volumes?': 'number.integer',
})

export type DockerDashboardResponse = typeof DockerDashboardResponseSchema.infer

export const EdgeDeployerOptionsPayloadSchema = type({
  'ForceRecreate?': type('boolean').describe(
    'ForceRecreate is a flag indicating if the agent must force the redeployment of the stack.\nThis field is only used when the Force Redeployment is triggered.\nOnce the stack is redeployed, this field will be reset to false.\nFor standard edge agent, this field is used in agent side\nFor async edge agent, this field is used in both agent side and server side.\nThis flag drives `docker compose up --force-recreate` option',
  ),
  'Prune?': type('boolean').describe(
    'Prune is a flag indicating if the agent must prune the containers or not when creating/updating an edge stack\nThis flag drives `docker compose up --remove-orphans` and `docker stack up --prune` options\nUsed only for EE',
  ),
  'RemoveVolumes?': type('boolean').describe(
    'RemoveVolumes is a flag indicating if the agent must remove the named volumes declared\nin the compose file and anonymouse volumes attached to containers\nThis flag drives `docker compose down --volumes` option\nUsed only for EE',
  ),
})

export type EdgeDeployerOptionsPayload = typeof EdgeDeployerOptionsPayloadSchema.infer

export const EdgeRegistryCredentialsSchema = type({
  'Secret?': 'string',
  'ServerURL?': 'string',
  'Username?': 'string',
})

export type EdgeRegistryCredentials = typeof EdgeRegistryCredentialsSchema.infer

export const FilesystemDirEntrySchema = type({
  'Content?': 'string',
  'IsFile?': 'boolean',
  'Name?': 'string',
  'Permissions?': 'number.integer',
})

export type FilesystemDirEntry = typeof FilesystemDirEntrySchema.infer

export const PortainerPairSchema = type({ name: 'string', value: 'string' })

export type PortainerPair = typeof PortainerPairSchema.infer

export const PortainerHelmConfigSchema = type({
  'Atomic?': type('boolean').describe(
    'Atomic enables automatic rollback on deployment failure (equivalent to helm --atomic).\nUsed by both git repo and Helm repository deployments.',
  ),
  'ChartName?': type('string').describe(
    'ChartName is the name of the Helm chart within the repository.\nRequired for Helm repository deployments.',
  ),
  'ChartPath?': type('string').describe(
    'ChartPath is the path to a Helm chart folder within the cloned git repository.\nUsed exclusively for git repo helm deployments. Mutually exclusive with ChartURL.',
  ),
  'ChartURL?': type('string').describe(
    'ChartURL is the URL of a Helm chart repository.\nUsed exclusively for Helm repository deployments. Mutually exclusive with ChartPath.',
  ),
  'ChartVersion?': type('string').describe(
    'ChartVersion is the version of the Helm chart to deploy. Empty means latest.\nUsed exclusively for Helm repository deployments.',
  ),
  'Namespace?': type('string').describe(
    'Namespace is the Kubernetes namespace to deploy the Helm chart into.\nUsed by both git repo and Helm repository deployments.',
  ),
  'Timeout?': type('string').describe(
    'Timeout sets the deadline for Helm operations (equivalent to helm --timeout, e.g. "5m0s").\nUsed by both git repo and Helm repository deployments.',
  ),
  'ValuesFiles?': type('string[]').describe(
    'ValuesFiles is a list of relative paths to Helm values YAML files within the cloned git repository.\nUsed exclusively for git repo helm deployments.',
  ),
  'ValuesInline?': type('string').describe(
    'ValuesInline is the inline YAML string of Helm values.\nUsed exclusively for Helm repository deployments.',
  ),
})

export type PortainerHelmConfig = typeof PortainerHelmConfigSchema.infer

export const EdgeStackPayloadSchema = type({
  'AlwaysCloneGitRepoForRelativePath?': type('boolean').describe(
    'AlwaysCloneGitRepoForRelativePath is a flag indicating if the agent must always clone the git repository for relative path.\nThis field is only valid when SupportRelativePath is true.\nUsed only for EE',
  ),
  'CreatedBy?': type('string').describe(
    'CreatedBy is the username that created this stack\nUsed for adding labels to Kubernetes manifests',
  ),
  'CreatedByUserId?': type('string').describe(
    'CreatedByUserId is the user ID that created this stack\nUsed for adding labels to Kubernetes manifests',
  ),
  'DeployerOptionsPayload?': EdgeDeployerOptionsPayloadSchema,
  'DirEntries?': type(FilesystemDirEntrySchema).array().describe('Content of stack folder'),
  'EdgeUpdateID?': type('number.integer').describe(
    'EdgeUpdateID is the ID of the edge update related to this stack.\nUsed only for EE',
  ),
  'EntryFileName?': type('string').describe('Name of the stack entry file'),
  'EnvVars?': type(PortainerPairSchema)
    .array()
    .describe(
      'Used only for EE\nEnvVars is a list of environment variables to inject into the stack',
    ),
  'FilesystemPath?': type('string').describe('Mount point for relative path'),
  'ForceUpdate?': type('boolean').describe(
    'ForceUpdate is a flag indicating if the agent must force the update of the stack.\nUsed only for EE',
  ),
  'HelmConfig?': PortainerHelmConfigSchema.describe(
    'HelmConfig represents the Helm configuration for an edge stack',
  ),
  'ID?': type('number.integer').describe('ID of the stack'),
  'Name?': type('string').describe('Name of the stack'),
  'Namespace?': type('string').describe(
    'Namespace to use for kubernetes stack. Keep empty to use the manifest namespace.',
  ),
  'PrePullImage?': type('boolean').describe(
    'PrePullImage is a flag indicating if the agent must pull the image before deploying the stack.\nUsed only for EE',
  ),
  'RePullImage?': type('boolean').describe(
    'RePullImage is a flag indicating if the agent must pull the image if it is already present on the node.\nUsed only for EE',
  ),
  'ReadyRePullImage?': type('boolean').describe(
    'Used only for EE async edge agent\nReadyRePullImage is a flag to indicate whether the auto update is trigger to re-pull image\nDeprecated(2.36): use DeployerOptionsPayload.ForceRecreate instead',
  ),
  'RegistryCredentials?': type(EdgeRegistryCredentialsSchema)
    .array()
    .describe('RegistryCredentials holds the credentials for a Docker registry.\nUsed only for EE'),
  'RetryDeploy?': type('boolean').describe(
    'RetryDeploy is a flag indicating if the agent must retry to deploy the stack if it fails.\nUsed only for EE',
  ),
  'RetryPeriod?': type('number.integer').describe(
    'RetryPeriod specifies the duration, in seconds, for which the agent should continue attempting to deploy the stack after a failure\nUsed only for EE',
  ),
  'RollbackTo?': type('number.integer').describe(
    'RollbackTo specifies the stack file version to rollback to (only support to rollback to the last version currently)',
  ),
  'StackFileContent?': type('string').describe(
    'Content of the stack file (for compatibility to agent version less than 2.19.0)',
  ),
  'SupportPerDeviceConfigs?': type('boolean').describe(
    'Whether the edge stack supports per device configs',
  ),
  'SupportRelativePath?': type('boolean').describe('Is relative path supported'),
  'Version?': type('number.integer').describe('Version of the stack file'),
})

export type EdgeStackPayload = typeof EdgeStackPayloadSchema.infer

export const PortainerEndpointTypeSchema = type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7')

export type PortainerEndpointType = typeof PortainerEndpointTypeSchema.infer

export const EdgegroupsDecoratedEdgeGroupSchema = type({
  'Dynamic?': 'boolean',
  'EndpointIds?': type('number.integer').describe('Shadow to avoid exposing in the API'),
  'EndpointTypes?': type(PortainerEndpointTypeSchema).array(),
  'Endpoints?': type('number.integer[]').describe('Deprecated: only used for API responses'),
  'HasEdgeJob?': 'boolean',
  'HasEdgeStack?': 'boolean',
  'Id?': type('number.integer').describe('EdgeGroup Identifier'),
  'Name?': 'string',
  'PartialMatch?': 'boolean',
  'TagIds?': 'number.integer[]',
  'TrustedEndpoints?': 'number.integer[]',
})

export type EdgegroupsDecoratedEdgeGroup = typeof EdgegroupsDecoratedEdgeGroupSchema.infer

export const EdgegroupsEdgeGroupCreatePayloadSchema = type({
  'Dynamic?': 'boolean',
  'Endpoints?': 'number.integer[]',
  'Name?': 'string',
  'PartialMatch?': 'boolean',
  'TagIDs?': 'number.integer[]',
})

export type EdgegroupsEdgeGroupCreatePayload = typeof EdgegroupsEdgeGroupCreatePayloadSchema.infer

export const EdgegroupsEdgeGroupUpdatePayloadSchema = type({
  'Dynamic?': 'boolean',
  'Endpoints?': 'number.integer[]',
  'Name?': 'string',
  'PartialMatch?': 'boolean',
  'TagIDs?': 'number.integer[]',
})

export type EdgegroupsEdgeGroupUpdatePayload = typeof EdgegroupsEdgeGroupUpdatePayloadSchema.infer

export const EdgejobsEdgeJobCreateFromFileContentPayloadSchema = type({
  'CronExpression?': 'string',
  'EdgeGroups?': 'number.integer[]',
  'Endpoints?': 'number.integer[]',
  'FileContent?': 'string',
  'Name?': 'string',
  'Recurring?': 'boolean',
})

export type EdgejobsEdgeJobCreateFromFileContentPayload =
  typeof EdgejobsEdgeJobCreateFromFileContentPayloadSchema.infer

export const EdgejobsEdgeJobFileResponseSchema = type({ 'FileContent?': 'string' })

export type EdgejobsEdgeJobFileResponse = typeof EdgejobsEdgeJobFileResponseSchema.infer

export const EdgejobsEdgeJobUpdatePayloadSchema = type({
  'CronExpression?': 'string',
  'EdgeGroups?': 'number.integer[]',
  'Endpoints?': 'number.integer[]',
  'FileContent?': 'string',
  'Name?': 'string',
  'Recurring?': 'boolean',
})

export type EdgejobsEdgeJobUpdatePayload = typeof EdgejobsEdgeJobUpdatePayloadSchema.infer

export const EdgejobsFileResponseSchema = type({ 'FileContent?': 'string' })

export type EdgejobsFileResponse = typeof EdgejobsFileResponseSchema.infer

export const PortainerEdgeJobLogsStatusSchema = type('0 | 1 | 2 | 3')

export type PortainerEdgeJobLogsStatus = typeof PortainerEdgeJobLogsStatusSchema.infer

export const EdgejobsTaskContainerSchema = type({
  'EndpointId?': 'number.integer',
  'EndpointName?': 'string',
  'Id?': 'string',
  'LogsStatus?': PortainerEdgeJobLogsStatusSchema,
})

export type EdgejobsTaskContainer = typeof EdgejobsTaskContainerSchema.infer

export const PortainerEdgeStackDeploymentTypeSchema = type('0 | 1')

export type PortainerEdgeStackDeploymentType = typeof PortainerEdgeStackDeploymentTypeSchema.infer

export const EdgestacksEdgeStackFromGitRepositoryPayloadSchema = type({
  'DeploymentType?': PortainerEdgeStackDeploymentTypeSchema.describe(
    "Deployment type to deploy this stack\nValid values are: 0 - 'compose', 1 - 'kubernetes'\ncompose is enabled only for docker environments\nkubernetes is enabled only for kubernetes environments",
  ),
  EdgeGroups: type('number.integer[]').describe('List of identifiers of EdgeGroups'),
  'FilePathInRepository?': type('string').describe(
    'Path to the Stack file inside the Git repository',
  ),
  Name: type('string').describe(
    'Name of the stack\nMax length: 255\nName must only contains lowercase characters, numbers, hyphens, or underscores\nName must start with a lowercase character or number\nExample: stack-name or stack_123 or stackName',
  ),
  'Registries?': type('number.integer[]').describe('List of Registries to use for this stack'),
  'RepositoryAuthentication?': type('boolean').describe(
    'Deprecated: Use SourceID instead. Use basic authentication to clone the Git repository.',
  ),
  'RepositoryPassword?': type('string').describe(
    'Deprecated: Use SourceID instead. Password used in basic authentication.',
  ),
  'RepositoryReferenceName?': type('string').describe(
    'Reference name of a Git repository hosting the Stack file',
  ),
  'RepositoryURL?': type('string').describe(
    'Deprecated: Use SourceID instead. URL of a Git repository hosting the Stack file.',
  ),
  'RepositoryUsername?': type('string').describe(
    'Deprecated: Use SourceID instead. Username used in basic authentication.',
  ),
  'SourceID?': type('number.integer').describe(
    'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
  ),
  'TLSSkipVerify?': type('boolean').describe(
    'Deprecated: Use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
  ),
  'UseManifestNamespaces?': type('boolean').describe(
    "Uses the manifest's namespaces instead of the default one",
  ),
})

export type EdgestacksEdgeStackFromGitRepositoryPayload =
  typeof EdgestacksEdgeStackFromGitRepositoryPayloadSchema.infer

export const EdgestacksEdgeStackFromStringPayloadSchema = type({
  'DeploymentType?': PortainerEdgeStackDeploymentTypeSchema.describe(
    "Deployment type to deploy this stack\nValid values are: 0 - 'compose', 1 - 'kubernetes'\ncompose is enabled only for docker environments\nkubernetes is enabled only for kubernetes environments",
  ),
  'EdgeGroups?': type('number.integer[]').describe('List of identifiers of EdgeGroups'),
  Name: type('string').describe(
    'Name of the stack\nMax length: 255\nName must only contains lowercase characters, numbers, hyphens, or underscores\nName must start with a lowercase character or number\nExample: stack-name or stack_123 or stackName',
  ),
  'Registries?': type('number.integer[]').describe('List of Registries to use for this stack'),
  StackFileContent: type('string').describe('Content of the Stack file'),
  'UseManifestNamespaces?': type('boolean').describe(
    "Uses the manifest's namespaces instead of the default one",
  ),
})

export type EdgestacksEdgeStackFromStringPayload =
  typeof EdgestacksEdgeStackFromStringPayloadSchema.infer

export const EdgestacksStackFileResponseSchema = type({ 'StackFileContent?': 'string' })

export type EdgestacksStackFileResponse = typeof EdgestacksStackFileResponseSchema.infer

export const EdgestacksUpdateEdgeStackPayloadSchema = type({
  'DeploymentType?': PortainerEdgeStackDeploymentTypeSchema,
  'EdgeGroups?': 'number.integer[]',
  'StackFileContent?': 'string',
  'UpdateVersion?': 'boolean',
  'UseManifestNamespaces?': type('boolean').describe(
    "Uses the manifest's namespaces instead of the default one",
  ),
})

export type EdgestacksUpdateEdgeStackPayload = typeof EdgestacksUpdateEdgeStackPayloadSchema.infer

export const PortainerEdgeStackStatusTypeSchema = type.enumerated(
  0,
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10,
  11,
  12,
  13,
)

export type PortainerEdgeStackStatusType = typeof PortainerEdgeStackStatusTypeSchema.infer

export const EdgestacksUpdateStatusPayloadSchema = type({
  'EndpointID?': 'number.integer',
  'Error?': 'string',
  'Status?': PortainerEdgeStackStatusTypeSchema,
  'Time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Version?': 'number.integer',
})

export type EdgestacksUpdateStatusPayload = typeof EdgestacksUpdateStatusPayloadSchema.infer

export const EndpointedgeEdgeJobResponseSchema = type({
  'CollectLogs?': type('boolean').describe('Whether to collect logs'),
  'CronExpression?': type('string').describe('A cron expression to schedule this job'),
  'Id?': type('number.integer').describe('EdgeJob Identifier'),
  'Script?': type('string').describe('Script to run'),
  'Version?': type('number.integer').describe('Version of this EdgeJob'),
})

export type EndpointedgeEdgeJobResponse = typeof EndpointedgeEdgeJobResponseSchema.infer

export const EndpointedgeStackStatusResponseSchema = type({
  'ID?': type('number.integer').describe('EdgeStack Identifier'),
  'Version?': type('number.integer').describe('Version of this stack'),
})

export type EndpointedgeStackStatusResponse = typeof EndpointedgeStackStatusResponseSchema.infer

export const EndpointedgeEndpointEdgeStatusInspectResponseSchema = type({
  'checkin?': type('number.integer').describe('The current value of CheckinInterval'),
  'credentials?': 'string',
  'port?': type('number.integer').describe('The tunnel port'),
  'schedules?': type(EndpointedgeEdgeJobResponseSchema)
    .array()
    .describe('List of requests for jobs to run on the environment(endpoint)'),
  'stacks?': type(EndpointedgeStackStatusResponseSchema)
    .array()
    .describe('List of stacks to be deployed on the environments(endpoints)'),
  'status?': type('string').describe('Status represents the environment(endpoint) status'),
})

export type EndpointedgeEndpointEdgeStatusInspectResponse =
  typeof EndpointedgeEndpointEdgeStatusInspectResponseSchema.infer

export const PortainerAccessPolicySchema = type({
  'Namespaces?': type('string[]').describe(
    'Namespaces is a list of namespaces that this access policy applies to. Only used for namespaced level roles',
  ),
  RoleId: type('number.integer').describe(
    'Role identifier. Reference the role that will be associated to this access policy',
  ),
})

export type PortainerAccessPolicy = typeof PortainerAccessPolicySchema.infer

export const PortainerTeamAccessPoliciesSchema = type({ '[string]': PortainerAccessPolicySchema })

export type PortainerTeamAccessPolicies = typeof PortainerTeamAccessPoliciesSchema.infer

export const EndpointgroupsEndpointGroupTypeInfoSchema = type({
  Docker: 'number.integer',
  Kubernetes: 'number.integer',
  Mixed: 'boolean',
  Podman: 'number.integer',
})

export type EndpointgroupsEndpointGroupTypeInfo =
  typeof EndpointgroupsEndpointGroupTypeInfoSchema.infer

export const PortainerUserAccessPoliciesSchema = type({ '[string]': PortainerAccessPolicySchema })

export type PortainerUserAccessPolicies = typeof PortainerUserAccessPoliciesSchema.infer

export const EndpointgroupsEndpointGroupResponseSchema = type({
  Description: type('string').describe('Description associated to the environment(endpoint) group'),
  Id: type('number.integer').describe('Environment(Endpoint) group Identifier'),
  Name: type('string').describe('Environment(Endpoint) group name'),
  'TagIds?': type('number.integer[]').describe(
    'List of tags associated to this environment(endpoint) group',
  ),
  'TeamAccessPolicies?': PortainerTeamAccessPoliciesSchema,
  'Total?': 'number.integer',
  'TypeInfo?': EndpointgroupsEndpointGroupTypeInfoSchema,
  'UserAccessPolicies?': PortainerUserAccessPoliciesSchema,
})

export type EndpointgroupsEndpointGroupResponse =
  typeof EndpointgroupsEndpointGroupResponseSchema.infer

export const EndpointgroupsEndpointGroupCreatePayloadSchema = type({
  'AssociatedEndpoints?': type('number.integer[]').describe(
    'List of environment(endpoint) identifiers that will be part of this group',
  ),
  'Description?': type('string').describe('Environment(Endpoint) group description'),
  Name: type('string').describe('Environment(Endpoint) group name'),
  'TagIDs?': type('number.integer[]').describe(
    'List of tag identifiers to which this environment(endpoint) group is associated',
  ),
})

export type EndpointgroupsEndpointGroupCreatePayload =
  typeof EndpointgroupsEndpointGroupCreatePayloadSchema.infer

export const EndpointgroupsEndpointGroupUpdatePayloadSchema = type({
  'AssociatedEndpoints?': type('number.integer[]').describe(
    'List of environment(endpoint) identifiers that will be part of this group',
  ),
  'Description?': type('string').describe('Environment(Endpoint) group description'),
  'Name?': type('string').describe('Environment(Endpoint) group name'),
  'TagIDs?': type('number.integer[]').describe(
    'List of tag identifiers associated to the environment(endpoint) group',
  ),
  'TeamAccessPolicies?': PortainerTeamAccessPoliciesSchema,
  'UserAccessPolicies?': PortainerUserAccessPoliciesSchema,
})

export type EndpointgroupsEndpointGroupUpdatePayload =
  typeof EndpointgroupsEndpointGroupUpdatePayloadSchema.infer

export const EndpointsGroupCountSchema = type({
  'count?': 'number.integer',
  'groupID?': 'number.integer',
  'groupName?': 'string',
})

export type EndpointsGroupCount = typeof EndpointsGroupCountSchema.infer

export const EndpointsHealthCountsSchema = type({
  'down?': 'number.integer',
  'heartbeat?': 'number.integer',
  'outdated?': 'number.integer',
  'up?': 'number.integer',
})

export type EndpointsHealthCounts = typeof EndpointsHealthCountsSchema.infer

export const EndpointsPlatformCountsSchema = type({
  'azure?': 'number.integer',
  'docker?': 'number.integer',
  'kubernetes?': 'number.integer',
  'podman?': 'number.integer',
})

export type EndpointsPlatformCounts = typeof EndpointsPlatformCountsSchema.infer

export const EndpointsEnvironmentSummaryCountsResponseSchema = type({
  'byGroup?': type(EndpointsGroupCountSchema).array(),
  'byHealth?': EndpointsHealthCountsSchema,
  'byPlatformType?': EndpointsPlatformCountsSchema,
  'down?': 'number.integer',
  'outdated?': 'number.integer',
  'total?': 'number.integer',
  'unassigned?': 'number.integer',
  'up?': 'number.integer',
})

export type EndpointsEnvironmentSummaryCountsResponse =
  typeof EndpointsEnvironmentSummaryCountsResponseSchema.infer

export const EndpointsDockerhubStatusResponseSchema = type({
  'limit?': type('number.integer').describe('Daily limit'),
  'remaining?': type('number.integer').describe('Remaiming images to pull'),
})

export type EndpointsDockerhubStatusResponse = typeof EndpointsDockerhubStatusResponseSchema.infer

export const EndpointsEndpointCreateGlobalKeyResponseSchema = type({
  'endpointID?': 'number.integer',
})

export type EndpointsEndpointCreateGlobalKeyResponse =
  typeof EndpointsEndpointCreateGlobalKeyResponseSchema.infer

export const EndpointsEndpointDeleteBatchPartialResponseSchema = type({
  'deleted?': 'number.integer[]',
  'errors?': 'number.integer[]',
})

export type EndpointsEndpointDeleteBatchPartialResponse =
  typeof EndpointsEndpointDeleteBatchPartialResponseSchema.infer

export const EndpointsEndpointDeleteRequestSchema = type({
  'deleteCluster?': 'boolean',
  'id?': 'number.integer',
})

export type EndpointsEndpointDeleteRequest = typeof EndpointsEndpointDeleteRequestSchema.infer

export const EndpointsEndpointDeleteBatchPayloadSchema = type({
  'endpoints?': type(EndpointsEndpointDeleteRequestSchema).array(),
})

export type EndpointsEndpointDeleteBatchPayload =
  typeof EndpointsEndpointDeleteBatchPayloadSchema.infer

export const EndpointsEndpointSettingsUpdatePayloadSchema = type({
  'allowBindMountsForRegularUsers?': type('boolean').describe(
    'Whether non-administrator should be able to use bind mounts when creating containers',
  ),
  'allowContainerCapabilitiesForRegularUsers?': type('boolean').describe(
    'Whether non-administrator should be able to use container capabilities',
  ),
  'allowDeviceMappingForRegularUsers?': type('boolean').describe(
    'Whether non-administrator should be able to use device mapping',
  ),
  'allowHostNamespaceForRegularUsers?': type('boolean').describe(
    'Whether non-administrator should be able to use the host pid',
  ),
  'allowPrivilegedModeForRegularUsers?': type('boolean').describe(
    'Whether non-administrator should be able to use privileged mode when creating containers',
  ),
  'allowSecurityOptForRegularUsers?': type('boolean').describe(
    'Whether non-administrator should be able to use security-opt settings',
  ),
  'allowStackManagementForRegularUsers?': type('boolean').describe(
    'Whether non-administrator should be able to manage stacks',
  ),
  'allowSysctlSettingForRegularUsers?': type('boolean').describe(
    'Whether non-administrator should be able to use sysctl settings',
  ),
  'allowVolumeBrowserForRegularUsers?': type('boolean').describe(
    'Whether non-administrator should be able to browse volumes',
  ),
  'enableGPUManagement?': 'boolean',
  'enableHostManagementFeatures?': type('boolean').describe(
    'Whether host management features are enabled',
  ),
  'gpus?': type(PortainerPairSchema).array(),
})

export type EndpointsEndpointSettingsUpdatePayload =
  typeof EndpointsEndpointSettingsUpdatePayloadSchema.infer

export const PortainerKubernetesIngressClassConfigSchema = type({
  'Blocked?': 'boolean',
  'BlockedNamespaces?': 'string[]',
  Name: 'string',
  Type: 'string',
})

export type PortainerKubernetesIngressClassConfig =
  typeof PortainerKubernetesIngressClassConfigSchema.infer

export const PortainerKubernetesStorageClassConfigSchema = type({
  'AccessModes?': 'string[]',
  AllowVolumeExpansion: 'boolean',
  Name: 'string',
  Provisioner: 'string',
})

export type PortainerKubernetesStorageClassConfig =
  typeof PortainerKubernetesStorageClassConfigSchema.infer

export const PortainerKubernetesConfigurationSchema = type({
  AllowNoneIngressClass: 'boolean',
  'EnableResourceOverCommit?': 'boolean',
  IngressAvailabilityPerNamespace: 'boolean',
  'IngressClasses?': type(PortainerKubernetesIngressClassConfigSchema).array(),
  'ResourceOverCommitPercentage?': 'number.integer',
  'RestrictDefaultNamespace?': 'boolean',
  'StorageClasses?': type(PortainerKubernetesStorageClassConfigSchema).array(),
  'UseLoadBalancer?': 'boolean',
  'UseServerMetrics?': 'boolean',
})

export type PortainerKubernetesConfiguration = typeof PortainerKubernetesConfigurationSchema.infer

export const PortainerKubernetesFlagsSchema = type({
  'GPUOperator?': 'boolean',
  IsServerIngressClassDetected: 'boolean',
  IsServerMetricsDetected: 'boolean',
  IsServerStorageDetected: 'boolean',
})

export type PortainerKubernetesFlags = typeof PortainerKubernetesFlagsSchema.infer

export const PortainerDiagnosticsDataSchema = type({
  'DNS?': type({ '[string]': 'string' }),
  'Log?': 'string',
  'Proxy?': type({ '[string]': 'string' }),
  'Telnet?': type({ '[string]': 'string' }),
})

export type PortainerDiagnosticsData = typeof PortainerDiagnosticsDataSchema.infer

export const PortainerPerformanceMetricsSchema = type({
  'CPUUsage?': 'number',
  'DiskUsage?': 'number',
  'MemoryUsage?': 'number',
  'NetworkUsage?': 'number',
})

export type PortainerPerformanceMetrics = typeof PortainerPerformanceMetricsSchema.infer

export const PortainerKubernetesSnapshotSchema = type({
  'ClusterType?': 'string',
  'DiagnosticsData?': PortainerDiagnosticsDataSchema,
  'GPUNodeCount?': 'number.integer',
  KubernetesVersion: 'string',
  NodeCount: 'number.integer',
  'PerformanceMetrics?': PortainerPerformanceMetricsSchema,
  Time: 'number.integer',
  TotalCPU: 'number.integer',
  'TotalGPU?': type({
    '[string]': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  TotalMemory: 'number.integer',
})

export type PortainerKubernetesSnapshot = typeof PortainerKubernetesSnapshotSchema.infer

export const PortainerKubernetesDataSchema = type({
  Configuration: PortainerKubernetesConfigurationSchema,
  Flags: PortainerKubernetesFlagsSchema,
  'Snapshots?': type(PortainerKubernetesSnapshotSchema).array(),
})

export type PortainerKubernetesData = typeof PortainerKubernetesDataSchema.infer

export const EndpointsEndpointUpdatePayloadSchema = type({
  'AzureApplicationID?': type('string').describe('Azure application ID'),
  'AzureAuthenticationKey?': type('string').describe('Azure authentication key'),
  'AzureTenantID?': type('string').describe('Azure tenant ID'),
  'EdgeCheckinInterval?': type('number.integer').describe(
    'The check in interval for edge agent (in seconds)',
  ),
  'Gpus?': type(PortainerPairSchema).array().describe('GPUs information'),
  'GroupID?': type('number.integer').describe('Group identifier'),
  'Kubernetes?': PortainerKubernetesDataSchema.describe('Associated Kubernetes data'),
  'Name?': type('string').describe('Name that will be used to identify this environment(endpoint)'),
  'PublicURL?': type('string').describe(
    'URL or IP address where exposed containers will be reachable.\\\nDefaults to URL if not specified',
  ),
  'Status?': type('number.integer').describe(
    'The status of the environment(endpoint) (1 - up, 2 - down)',
  ),
  'TLS?': type('boolean').describe('Require TLS to connect against this environment(endpoint)'),
  'TLSSkipClientVerify?': type('boolean').describe('Skip client verification when using TLS'),
  'TLSSkipVerify?': type('boolean').describe('Skip server verification when using TLS'),
  'TagIDs?': type('number.integer[]').describe(
    'List of tag identifiers to which this environment(endpoint) is associated',
  ),
  'TeamAccessPolicies?': PortainerTeamAccessPoliciesSchema,
  'URL?': type('string').describe('URL or IP address of a Docker host'),
  'UserAccessPolicies?': PortainerUserAccessPoliciesSchema,
})

export type EndpointsEndpointUpdatePayload = typeof EndpointsEndpointUpdatePayloadSchema.infer

export const EndpointsEndpointUpdateRelationsPayloadSchema = type({
  'Relations?': type({
    '[string]': type({
      'EdgeGroups?': 'number.integer[]',
      'Group?': 'number.integer',
      'Tags?': 'number.integer[]',
    }),
  }),
})

export type EndpointsEndpointUpdateRelationsPayload =
  typeof EndpointsEndpointUpdateRelationsPayloadSchema.infer

export const EndpointsForceUpdateServicePayloadSchema = type({
  'PullImage?': type('boolean').describe('PullImage if true will pull the image'),
  'ServiceID?': type('string').describe('ServiceId to update'),
})

export type EndpointsForceUpdateServicePayload =
  typeof EndpointsForceUpdateServicePayloadSchema.infer

export const EndpointsRegistryAccessPayloadSchema = type({
  'Namespaces?': 'string[]',
  'TeamAccessPolicies?': PortainerTeamAccessPoliciesSchema,
  'UserAccessPolicies?': PortainerUserAccessPoliciesSchema,
})

export type EndpointsRegistryAccessPayload = typeof EndpointsRegistryAccessPayloadSchema.infer

export const ReleaseHookExecutionSchema = type({
  'completed_at?': type('string').describe(
    'CompletedAt indicates the date/time this hook was completed.',
  ),
  'phase?': type('string').describe('Phase indicates whether the hook completed successfully'),
  'started_at?': type('string').describe('StartedAt indicates the date/time this hook was started'),
})

export type ReleaseHookExecution = typeof ReleaseHookExecutionSchema.infer

export const GithubComPortainerPortainerPkgLibhelmReleaseHookSchema = type({
  'delete_policies?': type('string[]').describe(
    'DeletePolicies are the policies that indicate when to delete the hook',
  ),
  'events?': type('string[]').describe('Events are the events that this hook fires on.'),
  'kind?': type('string').describe('Kind is the Kubernetes kind.'),
  'last_run?': ReleaseHookExecutionSchema.describe(
    'LastRun indicates the date/time this was last run.',
  ),
  'manifest?': type('string').describe('Manifest is the manifest contents.'),
  'name?': 'string',
  'path?': type('string').describe('Path is the chart-relative path to the template.'),
  'weight?': type('number.integer').describe(
    'Weight indicates the sort order for execution among similar Hook type',
  ),
})

export type GithubComPortainerPortainerPkgLibhelmReleaseHook =
  typeof GithubComPortainerPortainerPkgLibhelmReleaseHookSchema.infer

export const GitopsFileResponseSchema = type({ 'FileContent?': 'string' })

export type GitopsFileResponse = typeof GitopsFileResponseSchema.infer

export const GitopsRepositoryFilePreviewPayloadSchema = type({
  'password?': type('string').describe(
    'Password for git authentication.\nDeprecated: use SourceID instead',
  ),
  'reference?': 'string',
  'repository?': type('string').describe(
    'URL of a Git repository to preview.\nDeprecated: use SourceID instead',
  ),
  'sourceID?': type('number.integer').describe(
    'SourceID resolves URL and auth from the stored Source record.\nWhen set, the inline Repository/Username/Password/TLSSkipVerify fields are ignored.',
  ),
  'targetFile?': type('string').describe('Path to file whose content will be read'),
  'tlsSkipVerify?': type('boolean').describe(
    'TLSSkipVerify skips SSL verification when cloning the Git repository.\nDeprecated: use SourceID instead',
  ),
  'username?': type('string').describe(
    'Username for git authentication.\nDeprecated: use SourceID instead',
  ),
})

export type GitopsRepositoryFilePreviewPayload =
  typeof GitopsRepositoryFilePreviewPayloadSchema.infer

export const GittypesGitAuthenticationSchema = type({
  'AuthorizationType?': 'number.integer',
  'GitCredentialID?': 'number.integer',
  'Password?': 'string',
  'Provider?': 'number.integer',
  'Username?': 'string',
})

export type GittypesGitAuthentication = typeof GittypesGitAuthenticationSchema.infer

export const GittypesGitSourceSchema = type({
  'Authentication?': GittypesGitAuthenticationSchema,
  'TLSSkipVerify?': 'boolean',
  'URL?': 'string',
})

export type GittypesGitSource = typeof GittypesGitSourceSchema.infer

export const GittypesRepoConfigSchema = type({
  'Authentication?': GittypesGitAuthenticationSchema.describe('Git credentials'),
  'ConfigFilePath?': type('string').describe(
    'ConfigFilePath is the path to the config file within the repository.\nNOTE: For stacks, this mirrors Stack.EntryPoint and the two are kept in sync by stackUpdateGit.',
  ),
  'ConfigHash?': type('string').describe('Repository hash'),
  'ReferenceName?': type('string').describe('The reference name'),
  'TLSSkipVerify?': type('boolean').describe(
    'TLSSkipVerify skips SSL verification when cloning the Git repository',
  ),
  'URL?': type('string').describe('The repo url'),
})

export type GittypesRepoConfig = typeof GittypesRepoConfigSchema.infer

export const HelmInstallChartPayloadSchema = type({
  'atomic?': 'boolean',
  'chart?': 'string',
  'name?': 'string',
  'namespace?': 'string',
  'repo?': 'string',
  'values?': 'string',
  'version?': 'string',
})

export type HelmInstallChartPayload = typeof HelmInstallChartPayloadSchema.infer

export const ImagesImageResponseSchema = type({
  'created?': 'number.integer',
  'id?': 'string',
  'nodeName?': 'string',
  'size?': 'number.integer',
  'tags?': 'string[]',
  'used?': type('boolean').describe(
    'Used is true if the image is used by at least one container\nsupplied only when withUsage is true',
  ),
})

export type ImagesImageResponse = typeof ImagesImageResponseSchema.infer

export const IntstrTypeSchema = type('bigint | number.integer')
  .or(/^-?\d+$/)
  .pipe((data) => BigInt(data))
  .to('0n | 1n')

export type IntstrType = typeof IntstrTypeSchema.infer

export const IntstrIntOrStringSchema = type({
  'IntVal?': 'number.integer',
  'StrVal?': 'string',
  'Type?': IntstrTypeSchema,
})

export type IntstrIntOrString = typeof IntstrIntOrStringSchema.infer

export const K8sIoApiCoreV1ConditionStatusSchema = type("'True' | 'False' | 'Unknown'")

export type K8sIoApiCoreV1ConditionStatus = typeof K8sIoApiCoreV1ConditionStatusSchema.infer

export const K8sIoApiCoreV1HTTPHeaderSchema = type({
  'name?': type('string').describe(
    'The header field name.\nThis will be canonicalized upon output, so case-variant names will be understood as the same header.',
  ),
  'value?': type('string').describe('The header field value'),
})

export type K8sIoApiCoreV1HTTPHeader = typeof K8sIoApiCoreV1HTTPHeaderSchema.infer

export const K8sIoApiCoreV1LocalObjectReferenceSchema = type({
  'name?': type('string').describe(
    'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
  ),
})

export type K8sIoApiCoreV1LocalObjectReference =
  typeof K8sIoApiCoreV1LocalObjectReferenceSchema.infer

export const K8sIoApiCoreV1ObjectReferenceSchema = type({
  'apiVersion?': type('string').describe('API version of the referent.\n+optional'),
  'fieldPath?': type('string').describe(
    'If referring to a piece of an object instead of an entire object, this string\nshould contain a valid JSON/Go field access statement, such as desiredState.manifest.containers[2].\nFor example, if the object reference is to a container within a pod, this would take on a value like:\n"spec.containers{name}" (where "name" refers to the name of the container that triggered\nthe event) or if no container name is specified "spec.containers[2]" (container with\nindex 2 in this pod). This syntax is chosen only to have some well-defined way of\nreferencing a part of an object.\nTODO: this design is not final and this field is subject to change in the future.\n+optional',
  ),
  'kind?': type('string').describe(
    'Kind of the referent.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
  ),
  'name?': type('string').describe(
    'Name of the referent.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional',
  ),
  'namespace?': type('string').describe(
    'Namespace of the referent.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/\n+optional',
  ),
  'resourceVersion?': type('string').describe(
    'Specific resourceVersion to which this reference is made, if any.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency\n+optional',
  ),
  'uid?': type('string').describe(
    'UID of the referent.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#uids\n+optional',
  ),
})

export type K8sIoApiCoreV1ObjectReference = typeof K8sIoApiCoreV1ObjectReferenceSchema.infer

export const K8sIoApiCoreV1ResourceClaimSchema = type({
  'name?': type('string').describe(
    'Name must match the name of one entry in pod.spec.resourceClaims of\nthe Pod where this field is used. It makes that resource available\ninside a container.',
  ),
  'request?': type('string').describe(
    'Request is the name chosen for a request in the referenced claim.\nIf empty, everything from the claim is made available, otherwise\nonly the result of this request.\n\n+optional',
  ),
})

export type K8sIoApiCoreV1ResourceClaim = typeof K8sIoApiCoreV1ResourceClaimSchema.infer

export const K8sIoApiRbacV1SubjectSchema = type({
  'apiGroup?': type('string').describe(
    'APIGroup holds the API group of the referenced subject.\nDefaults to "" for ServiceAccount subjects.\nDefaults to "rbac.authorization.k8s.io" for User and Group subjects.\n+optional',
  ),
  'kind?': type('string').describe(
    'Kind of object being referenced. Values defined by this API group are "User", "Group", and "ServiceAccount".\nIf the Authorizer does not recognized the kind value, the Authorizer should report an error.',
  ),
  'name?': type('string').describe(
    'Name of the object being referenced.\n+required\n+k8s:required',
  ),
  'namespace?': type('string').describe(
    'Namespace of the referenced object.  If the object kind is non-namespace, such as "User" or "Group", and this value is not empty\nthe Authorizer should report an error.\n+optional',
  ),
})

export type K8sIoApiRbacV1Subject = typeof K8sIoApiRbacV1SubjectSchema.infer

export const KubernetesConfigurationSchema = type({
  'ConfigurationOwner?': 'string',
  'Data?': type({ '[string]': 'unknown' }),
  'Kind?': 'string',
})

export type KubernetesConfiguration = typeof KubernetesConfigurationSchema.infer

export const KubernetesCustomResourceMetadataSchema = type({
  'apiVersion?': 'string',
  'kind?': 'string',
  'name?': 'string',
  'plural?': 'string',
  'scope?': 'string',
})

export type KubernetesCustomResourceMetadata = typeof KubernetesCustomResourceMetadataSchema.infer

export const KubernetesTLSInfoSchema = type({ 'hosts?': 'string[]' })

export type KubernetesTLSInfo = typeof KubernetesTLSInfoSchema.infer

export const KubernetesIngressRuleSchema = type({
  'Host?': 'string',
  'IP?': 'string',
  'Path?': 'string',
  'TLS?': type(KubernetesTLSInfoSchema).array(),
})

export type KubernetesIngressRule = typeof KubernetesIngressRuleSchema.infer

export const KubernetesMetadataSchema = type({
  'annotations?': type({ '[string]': 'string' }),
  'labels?': type({ '[string]': 'string' }),
})

export type KubernetesMetadata = typeof KubernetesMetadataSchema.infer

export const KubernetesK8sApplicationResourceSchema = type({
  'CpuLimit?': 'number',
  'CpuRequest?': 'number',
  'MemoryLimit?': 'number.integer',
  'MemoryRequest?': 'number.integer',
})

export type KubernetesK8sApplicationResource = typeof KubernetesK8sApplicationResourceSchema.infer

export const KubernetesPodSchema = type({
  'ContainerName?': 'string',
  'CreationDate?': 'string',
  'Image?': 'string',
  'ImagePullPolicy?': 'string',
  'Name?': 'string',
  'NodeName?': 'string',
  'PodIP?': 'string',
  'Resource?': KubernetesK8sApplicationResourceSchema,
  'Status?': 'string',
  'Uid?': 'string',
})

export type KubernetesPod = typeof KubernetesPodSchema.infer

export const KubernetesPublishedPortSchema = type({
  'IngressRules?': type(KubernetesIngressRuleSchema).array(),
  'Port?': 'number.integer',
})

export type KubernetesPublishedPort = typeof KubernetesPublishedPortSchema.infer

export const KubernetesK8sApplicationSchema = type({
  'Annotations?': type({ '[string]': 'string' }),
  'ApplicationOwner?': 'string',
  'ApplicationType?': 'string',
  'Configurations?': type(KubernetesConfigurationSchema).array(),
  'Containers?': 'unknown[]',
  'CreationDate?': 'string',
  'CustomResourceMetadata?': KubernetesCustomResourceMetadataSchema,
  'DeploymentType?': 'string',
  'Id?': 'string',
  'Image?': 'string',
  'Kind?': 'string',
  'Labels?': type({ '[string]': 'string' }),
  'LoadBalancerIPAddress?': 'string',
  'MatchLabels?': type({ '[string]': 'string' }),
  'Metadata?': KubernetesMetadataSchema,
  'Name?': 'string',
  'Namespace?': 'string',
  'Pods?': type(KubernetesPodSchema).array(),
  'PublishedPorts?': type(KubernetesPublishedPortSchema).array(),
  'Resource?': KubernetesK8sApplicationResourceSchema,
  'ResourcePool?': 'string',
  'RunningPodsCount?': 'number.integer',
  'ServiceId?': 'string',
  'ServiceName?': 'string',
  'ServiceType?': 'string',
  'StackId?': 'string',
  'StackKind?': 'string',
  'StackName?': 'string',
  'Status?': 'string',
  'TotalPodsCount?': 'number.integer',
  'Uid?': 'string',
})

export type KubernetesK8sApplication = typeof KubernetesK8sApplicationSchema.infer

export const KubernetesK8sClusterRoleSchema = type({
  'creationDate?': 'string',
  'isSystem?': 'boolean',
  'name?': 'string',
  'uid?': 'string',
})

export type KubernetesK8sClusterRole = typeof KubernetesK8sClusterRoleSchema.infer

export const V1RoleRefSchema = type({
  'apiGroup?': type('string').describe('APIGroup is the group for the resource being referenced'),
  'kind?': type('string').describe('Kind is the type of resource being referenced'),
  'name?': type('string').describe(
    'Name is the name of resource being referenced\n+required\n+k8s:required',
  ),
})

export type V1RoleRef = typeof V1RoleRefSchema.infer

export const KubernetesK8sClusterRoleBindingSchema = type({
  'creationDate?': 'string',
  'isSystem?': 'boolean',
  'name?': 'string',
  'namespace?': 'string',
  'roleRef?': V1RoleRefSchema,
  'subjects?': type(K8sIoApiRbacV1SubjectSchema).array(),
  'uid?': 'string',
})

export type KubernetesK8sClusterRoleBinding = typeof KubernetesK8sClusterRoleBindingSchema.infer

export const KubernetesK8sConfigurationOwnerResourceSchema = type({
  'Id?': 'string',
  'Name?': 'string',
  'ResourceKind?': 'string',
})

export type KubernetesK8sConfigurationOwnerResource =
  typeof KubernetesK8sConfigurationOwnerResourceSchema.infer

export const KubernetesK8sConfigMapSchema = type({
  'Annotations?': type({ '[string]': 'string' }),
  'ConfigurationOwner?': 'string',
  'ConfigurationOwnerId?': 'string',
  'ConfigurationOwners?': type(KubernetesK8sConfigurationOwnerResourceSchema).array(),
  'CreationDate?': 'string',
  'Data?': type({ '[string]': 'string' }),
  'IsUsed?': 'boolean',
  'Labels?': type({ '[string]': 'string' }),
  'Name?': 'string',
  'Namespace?': 'string',
  'UID?': 'string',
})

export type KubernetesK8sConfigMap = typeof KubernetesK8sConfigMapSchema.infer

export const KubernetesK8sConfigMapWriteRequestSchema = type({
  'Annotations?': type({ '[string]': 'string' }),
  'Data?': type({ '[string]': 'string' }),
  'Labels?': type({ '[string]': 'string' }),
  'Name?': 'string',
})

export type KubernetesK8sConfigMapWriteRequest =
  typeof KubernetesK8sConfigMapWriteRequestSchema.infer

export const KubernetesK8sSecretKeyRefSchema = type({ 'key?': 'string', 'name?': 'string' })

export type KubernetesK8sSecretKeyRef = typeof KubernetesK8sSecretKeyRefSchema.infer

export const KubernetesK8sEnvVarSchema = type({
  'name?': 'string',
  'secretRef?': KubernetesK8sSecretKeyRefSchema,
  'value?': 'string',
})

export type KubernetesK8sEnvVar = typeof KubernetesK8sEnvVarSchema.infer

export const KubernetesK8sContainerPortSchema = type({
  'containerPort?': 'number.integer',
  'name?': 'string',
  'protocol?': 'string',
})

export type KubernetesK8sContainerPort = typeof KubernetesK8sContainerPortSchema.infer

export const KubernetesK8sResourceRequirementsSchema = type({
  'limits?': type({ '[string]': 'string' }),
  'requests?': type({ '[string]': 'string' }),
})

export type KubernetesK8sResourceRequirements = typeof KubernetesK8sResourceRequirementsSchema.infer

export const KubernetesK8sVolumeMountSchema = type({
  'mountPath?': 'string',
  'name?': 'string',
  'readOnly?': 'boolean',
  'subPath?': 'string',
})

export type KubernetesK8sVolumeMount = typeof KubernetesK8sVolumeMountSchema.infer

export const KubernetesK8sContainerSchema = type({
  'args?': 'string[]',
  'command?': 'string[]',
  'env?': type(KubernetesK8sEnvVarSchema).array(),
  'envFromSecrets?': type('string[]').describe(
    'EnvFromSecrets names secrets whose keys are all exposed as environment\nvariables.',
  ),
  'image?': 'string',
  'imagePullPolicy?': 'string',
  'name?': 'string',
  'ports?': type(KubernetesK8sContainerPortSchema).array(),
  'resources?': KubernetesK8sResourceRequirementsSchema,
  'volumeMounts?': type(KubernetesK8sVolumeMountSchema).array(),
  'workingDir?': 'string',
})

export type KubernetesK8sContainer = typeof KubernetesK8sContainerSchema.infer

export const V1ConfigMapKeySelectorSchema = type({
  'key?': type('string').describe('The key to select.'),
  'name?': type('string').describe(
    'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
  ),
  'optional?': type('boolean').describe(
    'Specify whether the ConfigMap or its key must be defined\n+optional',
  ),
})

export type V1ConfigMapKeySelector = typeof V1ConfigMapKeySelectorSchema.infer

export const V1ObjectFieldSelectorSchema = type({
  'apiVersion?': type('string').describe(
    'Version of the schema the FieldPath is written in terms of, defaults to "v1".\n+optional',
  ),
  'fieldPath?': type('string').describe(
    'Path of the field to select in the specified API version.',
  ),
})

export type V1ObjectFieldSelector = typeof V1ObjectFieldSelectorSchema.infer

export const V1FileKeySelectorSchema = type({
  'key?': type('string').describe(
    "The key within the env file. An invalid key will prevent the pod from starting.\nThe keys defined within a source may consist of any printable ASCII characters except '='.\nDuring Alpha stage of the EnvFiles feature gate, the key size is limited to 128 characters.\n+required",
  ),
  'optional?': type('boolean').describe(
    "Specify whether the file or its key must be defined. If the file or key\ndoes not exist, then the env var is not published.\nIf optional is set to true and the specified key does not exist,\nthe environment variable will not be set in the Pod's containers.\n\nIf optional is set to false and the specified key does not exist,\nan error will be returned during Pod creation.\n+optional\n+default=false",
  ),
  'path?': type('string').describe(
    "The path within the volume from which to select the file.\nMust be relative and may not contain the '..' path or start with '..'.\n+required",
  ),
  'volumeName?': type('string').describe(
    'The name of the volume mount containing the env file.\n+required',
  ),
})

export type V1FileKeySelector = typeof V1FileKeySelectorSchema.infer

export const ResourceQuantitySchema = type({
  'Format?': "'DecimalExponent' | 'BinarySI' | 'DecimalSI'",
})

export type ResourceQuantity = typeof ResourceQuantitySchema.infer

export const V1ResourceFieldSelectorSchema = type({
  'containerName?': type('string').describe(
    'Container name: required for volumes, optional for env vars\n+optional',
  ),
  'divisor?': ResourceQuantitySchema.describe(
    'Specifies the output format of the exposed resources, defaults to "1"\n+optional',
  ),
  'resource?': type('string').describe('Required: resource to select'),
})

export type V1ResourceFieldSelector = typeof V1ResourceFieldSelectorSchema.infer

export const V1SecretKeySelectorSchema = type({
  'key?': type('string').describe(
    'The key of the secret to select from.  Must be a valid secret key.',
  ),
  'name?': type('string').describe(
    'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
  ),
  'optional?': type('boolean').describe(
    'Specify whether the Secret or its key must be defined\n+optional',
  ),
})

export type V1SecretKeySelector = typeof V1SecretKeySelectorSchema.infer

export const V1EnvVarSourceSchema = type({
  'configMapKeyRef?': V1ConfigMapKeySelectorSchema.describe(
    'Selects a key of a ConfigMap.\n+optional',
  ),
  'fieldRef?': V1ObjectFieldSelectorSchema.describe(
    "Selects a field of the pod: supports metadata.name, metadata.namespace, `metadata.labels['<KEY>']`, `metadata.annotations['<KEY>']`,\nspec.nodeName, spec.serviceAccountName, status.hostIP, status.podIP, status.podIPs.\n+optional",
  ),
  'fileKeyRef?': V1FileKeySelectorSchema.describe(
    'FileKeyRef selects a key of the env file.\nRequires the EnvFiles feature gate to be enabled.\n\n+featureGate=EnvFiles\n+optional',
  ),
  'resourceFieldRef?': V1ResourceFieldSelectorSchema.describe(
    'Selects a resource of the container: only resources limits and requests\n(limits.cpu, limits.memory, limits.ephemeral-storage, requests.cpu, requests.memory and requests.ephemeral-storage) are currently supported.\n+optional',
  ),
  'secretKeyRef?': V1SecretKeySelectorSchema.describe(
    "Selects a key of a secret in the pod's namespace\n+optional",
  ),
})

export type V1EnvVarSource = typeof V1EnvVarSourceSchema.infer

export const V1EnvVarSchema = type({
  'name?': type('string').describe(
    "Name of the environment variable.\nMay consist of any printable ASCII characters except '='.",
  ),
  'value?': type('string').describe(
    'Variable references $(VAR_NAME) are expanded\nusing the previously defined environment variables in the container and\nany service environment variables. If a variable cannot be resolved,\nthe reference in the input string will be unchanged. Double $$ are reduced\nto a single $, which allows for escaping the $(VAR_NAME) syntax: i.e.\n"$$(VAR_NAME)" will produce the string literal "$(VAR_NAME)".\nEscaped references will never be expanded, regardless of whether the variable\nexists or not.\nDefaults to "".\n+optional',
  ),
  'valueFrom?': V1EnvVarSourceSchema.describe(
    "Source for the environment variable's value. Cannot be used if value is not empty.\n+optional",
  ),
})

export type V1EnvVar = typeof V1EnvVarSchema.infer

export const V1ConfigMapEnvSourceSchema = type({
  'name?': type('string').describe(
    'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
  ),
  'optional?': type('boolean').describe('Specify whether the ConfigMap must be defined\n+optional'),
})

export type V1ConfigMapEnvSource = typeof V1ConfigMapEnvSourceSchema.infer

export const V1SecretEnvSourceSchema = type({
  'name?': type('string').describe(
    'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
  ),
  'optional?': type('boolean').describe('Specify whether the Secret must be defined\n+optional'),
})

export type V1SecretEnvSource = typeof V1SecretEnvSourceSchema.infer

export const V1EnvFromSourceSchema = type({
  'configMapRef?': V1ConfigMapEnvSourceSchema.describe('The ConfigMap to select from\n+optional'),
  'prefix?': type('string').describe(
    "Optional text to prepend to the name of each environment variable.\nMay consist of any printable ASCII characters except '='.\n+optional",
  ),
  'secretRef?': V1SecretEnvSourceSchema.describe('The Secret to select from\n+optional'),
})

export type V1EnvFromSource = typeof V1EnvFromSourceSchema.infer

export const V1PullPolicySchema = type("'Always' | 'Never' | 'IfNotPresent'")

export type V1PullPolicy = typeof V1PullPolicySchema.infer

export const V1ExecActionSchema = type({
  'command?': type('string[]').describe(
    "Command is the command line to execute inside the container, the working directory for the\ncommand  is root ('/') in the container's filesystem. The command is simply exec'd, it is\nnot run inside a shell, so traditional shell instructions ('|', etc) won't work. To use\na shell, you need to explicitly call out to that shell.\nExit status of 0 is treated as live/healthy and non-zero is unhealthy.\n+optional\n+listType=atomic",
  ),
})

export type V1ExecAction = typeof V1ExecActionSchema.infer

export const V1URISchemeSchema = type("'HTTP' | 'HTTPS'")

export type V1URIScheme = typeof V1URISchemeSchema.infer

export const V1HTTPGetActionSchema = type({
  'host?': type('string').describe(
    'Host name to connect to, defaults to the pod IP. You probably want to set\n"Host" in httpHeaders instead.\n+optional',
  ),
  'httpHeaders?': type(K8sIoApiCoreV1HTTPHeaderSchema)
    .array()
    .describe(
      'Custom headers to set in the request. HTTP allows repeated headers.\n+optional\n+listType=atomic',
    ),
  'path?': type('string').describe('Path to access on the HTTP server.\n+optional'),
  'port?': IntstrIntOrStringSchema.describe(
    'Name or number of the port to access on the container.\nNumber must be in the range 1 to 65535.\nName must be an IANA_SVC_NAME.',
  ),
  'scheme?': V1URISchemeSchema.describe(
    'Scheme to use for connecting to the host.\nDefaults to HTTP.\n+optional',
  ),
})

export type V1HTTPGetAction = typeof V1HTTPGetActionSchema.infer

export const V1SleepActionSchema = type({
  'seconds?': type('number.integer').describe('Seconds is the number of seconds to sleep.'),
})

export type V1SleepAction = typeof V1SleepActionSchema.infer

export const V1TCPSocketActionSchema = type({
  'host?': type('string').describe(
    'Optional: Host name to connect to, defaults to the pod IP.\n+optional',
  ),
  'port?': IntstrIntOrStringSchema.describe(
    'Number or name of the port to access on the container.\nNumber must be in the range 1 to 65535.\nName must be an IANA_SVC_NAME.',
  ),
})

export type V1TCPSocketAction = typeof V1TCPSocketActionSchema.infer

export const V1LifecycleHandlerSchema = type({
  'exec?': V1ExecActionSchema.describe(
    'Exec specifies a command to execute in the container.\n+optional',
  ),
  'httpGet?': V1HTTPGetActionSchema.describe(
    'HTTPGet specifies an HTTP GET request to perform.\n+optional',
  ),
  'sleep?': V1SleepActionSchema.describe(
    'Sleep represents a duration that the container should sleep.\n+optional',
  ),
  'tcpSocket?': V1TCPSocketActionSchema.describe(
    'Deprecated. TCPSocket is NOT supported as a LifecycleHandler and kept\nfor backward compatibility. There is no validation of this field and\nlifecycle hooks will fail at runtime when it is specified.\n+optional',
  ),
})

export type V1LifecycleHandler = typeof V1LifecycleHandlerSchema.infer

export const V1SignalSchema = type.enumerated(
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
)

export type V1Signal = typeof V1SignalSchema.infer

export const V1LifecycleSchema = type({
  'postStart?': V1LifecycleHandlerSchema.describe(
    'PostStart is called immediately after a container is created. If the handler fails,\nthe container is terminated and restarted according to its restart policy.\nOther management of the container blocks until the hook completes.\nMore info: https://kubernetes.io/docs/concepts/containers/container-lifecycle-hooks/#container-hooks\n+optional',
  ),
  'preStop?': V1LifecycleHandlerSchema.describe(
    "PreStop is called immediately before a container is terminated due to an\nAPI request or management event such as liveness/startup probe failure,\npreemption, resource contention, etc. The handler is not called if the\ncontainer crashes or exits. The Pod's termination grace period countdown begins before the\nPreStop hook is executed. Regardless of the outcome of the handler, the\ncontainer will eventually terminate within the Pod's termination grace\nperiod (unless delayed by finalizers). Other management of the container blocks until the hook completes\nor until the termination grace period is reached.\nMore info: https://kubernetes.io/docs/concepts/containers/container-lifecycle-hooks/#container-hooks\n+optional",
  ),
  'stopSignal?': V1SignalSchema.describe(
    'StopSignal defines which signal will be sent to a container when it is being stopped.\nIf not specified, the default is defined by the container runtime in use.\nStopSignal can only be set for Pods with a non-empty .spec.os.name\n+optional',
  ),
})

export type V1Lifecycle = typeof V1LifecycleSchema.infer

export const V1GRPCActionSchema = type({
  'port?': type('number.integer').describe(
    'Port number of the gRPC service. Number must be in the range 1 to 65535.',
  ),
  'service?': type('string').describe(
    'Service is the name of the service to place in the gRPC HealthCheckRequest\n(see https://github.com/grpc/grpc/blob/master/doc/health-checking.md).\n\nIf this is not specified, the default behavior is defined by gRPC.\n+optional\n+default=""',
  ),
})

export type V1GRPCAction = typeof V1GRPCActionSchema.infer

export const V1ProbeSchema = type({
  'exec?': V1ExecActionSchema.describe(
    'Exec specifies a command to execute in the container.\n+optional',
  ),
  'failureThreshold?': type('number.integer').describe(
    'Minimum consecutive failures for the probe to be considered failed after having succeeded.\nDefaults to 3. Minimum value is 1.\n+optional',
  ),
  'grpc?': V1GRPCActionSchema.describe('GRPC specifies a GRPC HealthCheckRequest.\n+optional'),
  'httpGet?': V1HTTPGetActionSchema.describe(
    'HTTPGet specifies an HTTP GET request to perform.\n+optional',
  ),
  'initialDelaySeconds?': type('number.integer').describe(
    'Number of seconds after the container has started before liveness probes are initiated.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes\n+optional',
  ),
  'periodSeconds?': type('number.integer').describe(
    'How often (in seconds) to perform the probe.\nDefault to 10 seconds. Minimum value is 1.\n+optional',
  ),
  'successThreshold?': type('number.integer').describe(
    'Minimum consecutive successes for the probe to be considered successful after having failed.\nDefaults to 1. Must be 1 for liveness and startup. Minimum value is 1.\n+optional',
  ),
  'tcpSocket?': V1TCPSocketActionSchema.describe(
    'TCPSocket specifies a connection to a TCP port.\n+optional',
  ),
  'terminationGracePeriodSeconds?': type('number.integer').describe(
    "Optional duration in seconds the pod needs to terminate gracefully upon probe failure.\nThe grace period is the duration in seconds after the processes running in the pod are sent\na termination signal and the time when the processes are forcibly halted with a kill signal.\nSet this value longer than the expected cleanup time for your process.\nIf this value is nil, the pod's terminationGracePeriodSeconds will be used. Otherwise, this\nvalue overrides the value provided by the pod spec.\nValue must be non-negative integer. The value zero indicates stop immediately via\nthe kill signal (no opportunity to shut down).\nThis is a beta field and requires enabling ProbeTerminationGracePeriod feature gate.\nMinimum value is 1. spec.terminationGracePeriodSeconds is used if unset.\n+optional",
  ),
  'timeoutSeconds?': type('number.integer').describe(
    'Number of seconds after which the probe times out.\nDefaults to 1 second. Minimum value is 1.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes\n+optional',
  ),
})

export type V1Probe = typeof V1ProbeSchema.infer

export const V1ProtocolSchema = type("'TCP' | 'UDP' | 'SCTP'")

export type V1Protocol = typeof V1ProtocolSchema.infer

export const V1ContainerPortSchema = type({
  'containerPort?': type('number.integer').describe(
    "Number of port to expose on the pod's IP address.\nThis must be a valid port number, 0 < x < 65536.",
  ),
  'hostIP?': type('string').describe('What host IP to bind the external port to.\n+optional'),
  'hostPort?': type('number.integer').describe(
    'Number of port to expose on the host.\nIf specified, this must be a valid port number, 0 < x < 65536.\nIf HostNetwork is specified, this must match ContainerPort.\nMost containers do not need this.\n+optional',
  ),
  'name?': type('string').describe(
    'If specified, this must be an IANA_SVC_NAME and unique within the pod. Each\nnamed port in a pod must have a unique name. Name for the port that can be\nreferred to by services.\n+optional',
  ),
  'protocol?': V1ProtocolSchema.describe(
    'Protocol for port. Must be UDP, TCP, or SCTP.\nDefaults to "TCP".\n+optional\n+default="TCP"',
  ),
})

export type V1ContainerPort = typeof V1ContainerPortSchema.infer

export const V1ResourceNameSchema = type.enumerated(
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
)

export type V1ResourceName = typeof V1ResourceNameSchema.infer

export const V1ResourceResizeRestartPolicySchema = type("'NotRequired' | 'RestartContainer'")

export type V1ResourceResizeRestartPolicy = typeof V1ResourceResizeRestartPolicySchema.infer

export const V1ContainerResizePolicySchema = type({
  'resourceName?': V1ResourceNameSchema.describe(
    'Name of the resource to which this resource resize policy applies.\nSupported values: cpu, memory.',
  ),
  'restartPolicy?': V1ResourceResizeRestartPolicySchema.describe(
    'Restart policy to apply when specified resource is resized.\nIf not specified, it defaults to NotRequired.',
  ),
})

export type V1ContainerResizePolicy = typeof V1ContainerResizePolicySchema.infer

export const V1ResourceListSchema = type({ '[string]': ResourceQuantitySchema })

export type V1ResourceList = typeof V1ResourceListSchema.infer

export const V1ResourceRequirementsSchema = type({
  'claims?': type(K8sIoApiCoreV1ResourceClaimSchema)
    .array()
    .describe(
      'Claims lists the names of resources, defined in spec.resourceClaims,\nthat are used by this container.\n\nThis field depends on the\nDynamicResourceAllocation feature gate.\n\nThis field is immutable. It can only be set for containers.\n\n+listType=map\n+listMapKey=name\n+featureGate=DynamicResourceAllocation\n+optional',
    ),
  'limits?': V1ResourceListSchema.describe(
    'Limits describes the maximum amount of compute resources allowed.\nMore info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/\n+optional',
  ),
  'requests?': V1ResourceListSchema.describe(
    'Requests describes the minimum amount of compute resources required.\nIf Requests is omitted for a container, it defaults to Limits if that is explicitly specified,\notherwise to an implementation-defined value. Requests cannot exceed Limits.\nMore info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/\n+optional',
  ),
})

export type V1ResourceRequirements = typeof V1ResourceRequirementsSchema.infer

export const V1ContainerRestartPolicySchema = type("'Always' | 'Never' | 'OnFailure'")

export type V1ContainerRestartPolicy = typeof V1ContainerRestartPolicySchema.infer

export const V1ContainerRestartRuleActionSchema = type("'Restart' | 'RestartAllContainers'")

export type V1ContainerRestartRuleAction = typeof V1ContainerRestartRuleActionSchema.infer

export const V1ContainerRestartRuleOnExitCodesOperatorSchema = type("'In' | 'NotIn'")

export type V1ContainerRestartRuleOnExitCodesOperator =
  typeof V1ContainerRestartRuleOnExitCodesOperatorSchema.infer

export const V1ContainerRestartRuleOnExitCodesSchema = type({
  'operator?': V1ContainerRestartRuleOnExitCodesOperatorSchema.describe(
    'Represents the relationship between the container exit code(s) and the\nspecified values. Possible values are:\n- In: the requirement is satisfied if the container exit code is in the\n  set of specified values.\n- NotIn: the requirement is satisfied if the container exit code is\n  not in the set of specified values.\n+required',
  ),
  'values?': type('number.integer[]').describe(
    'Specifies the set of values to check for container exit codes.\nAt most 255 elements are allowed.\n+optional\n+listType=set',
  ),
})

export type V1ContainerRestartRuleOnExitCodes = typeof V1ContainerRestartRuleOnExitCodesSchema.infer

export const V1ContainerRestartRuleSchema = type({
  'action?': V1ContainerRestartRuleActionSchema.describe(
    'Specifies the action taken on a container exit if the requirements\nare satisfied. The only possible value is "Restart" to restart the\ncontainer.\n+required',
  ),
  'exitCodes?': V1ContainerRestartRuleOnExitCodesSchema.describe(
    'Represents the exit codes to check on container exits.\n+optional\n+oneOf=when',
  ),
})

export type V1ContainerRestartRule = typeof V1ContainerRestartRuleSchema.infer

export const V1AppArmorProfileTypeSchema = type("'Unconfined' | 'RuntimeDefault' | 'Localhost'")

export type V1AppArmorProfileType = typeof V1AppArmorProfileTypeSchema.infer

export const V1AppArmorProfileSchema = type({
  'localhostProfile?': type('string').describe(
    'localhostProfile indicates a profile loaded on the node that should be used.\nThe profile must be preconfigured on the node to work.\nMust match the loaded name of the profile.\nMust be set if and only if type is "Localhost".\n+optional',
  ),
  'type?': V1AppArmorProfileTypeSchema.describe(
    "type indicates which kind of AppArmor profile will be applied.\nValid options are:\n  Localhost - a profile pre-loaded on the node.\n  RuntimeDefault - the container runtime's default profile.\n  Unconfined - no AppArmor enforcement.\n+unionDiscriminator",
  ),
})

export type V1AppArmorProfile = typeof V1AppArmorProfileSchema.infer

export const V1CapabilitiesSchema = type({
  'add?': type('string[]').describe('Added capabilities\n+optional\n+listType=atomic'),
  'drop?': type('string[]').describe('Removed capabilities\n+optional\n+listType=atomic'),
})

export type V1Capabilities = typeof V1CapabilitiesSchema.infer

export const V1ProcMountTypeSchema = type("'Default' | 'Unmasked'")

export type V1ProcMountType = typeof V1ProcMountTypeSchema.infer

export const V1SELinuxOptionsSchema = type({
  'level?': type('string').describe(
    'Level is SELinux level label that applies to the container.\n+optional',
  ),
  'role?': type('string').describe(
    'Role is a SELinux role label that applies to the container.\n+optional',
  ),
  'type?': type('string').describe(
    'Type is a SELinux type label that applies to the container.\n+optional',
  ),
  'user?': type('string').describe(
    'User is a SELinux user label that applies to the container.\n+optional',
  ),
})

export type V1SELinuxOptions = typeof V1SELinuxOptionsSchema.infer

export const V1SeccompProfileTypeSchema = type("'Unconfined' | 'RuntimeDefault' | 'Localhost'")

export type V1SeccompProfileType = typeof V1SeccompProfileTypeSchema.infer

export const V1SeccompProfileSchema = type({
  'localhostProfile?': type('string').describe(
    'localhostProfile indicates a profile defined in a file on the node should be used.\nThe profile must be preconfigured on the node to work.\nMust be a descending path, relative to the kubelet\'s configured seccomp profile location.\nMust be set if type is "Localhost". Must NOT be set for any other type.\n+optional',
  ),
  'type?': V1SeccompProfileTypeSchema.describe(
    'type indicates which kind of seccomp profile will be applied.\nValid options are:\n\nLocalhost - a profile defined in a file on the node should be used.\nRuntimeDefault - the container runtime default profile should be used.\nUnconfined - no profile should be applied.\n+unionDiscriminator',
  ),
})

export type V1SeccompProfile = typeof V1SeccompProfileSchema.infer

export const V1WindowsSecurityContextOptionsSchema = type({
  'gmsaCredentialSpec?': type('string').describe(
    'GMSACredentialSpec is where the GMSA admission webhook\n(https://github.com/kubernetes-sigs/windows-gmsa) inlines the contents of the\nGMSA credential spec named by the GMSACredentialSpecName field.\n+optional',
  ),
  'gmsaCredentialSpecName?': type('string').describe(
    'GMSACredentialSpecName is the name of the GMSA credential spec to use.\n+optional',
  ),
  'hostProcess?': type('boolean').describe(
    "HostProcess determines if a container should be run as a 'Host Process' container.\nAll of a Pod's containers must have the same effective HostProcess value\n(it is not allowed to have a mix of HostProcess containers and non-HostProcess containers).\nIn addition, if HostProcess is true then HostNetwork must also be set to true.\n+optional",
  ),
  'runAsUserName?': type('string').describe(
    'The UserName in Windows to run the entrypoint of the container process.\nDefaults to the user specified in image metadata if unspecified.\nMay also be set in PodSecurityContext. If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence.\n+optional',
  ),
})

export type V1WindowsSecurityContextOptions = typeof V1WindowsSecurityContextOptionsSchema.infer

export const V1SecurityContextSchema = type({
  'allowPrivilegeEscalation?': type('boolean').describe(
    'AllowPrivilegeEscalation controls whether a process can gain more\nprivileges than its parent process. This bool directly controls if\nthe no_new_privs flag will be set on the container process.\nAllowPrivilegeEscalation is true always when the container is:\n1) run as Privileged\n2) has CAP_SYS_ADMIN\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
  ),
  'appArmorProfile?': V1AppArmorProfileSchema.describe(
    "appArmorProfile is the AppArmor options to use by this container. If set, this profile\noverrides the pod's appArmorProfile.\nNote that this field cannot be set when spec.os.name is windows.\n+optional",
  ),
  'capabilities?': V1CapabilitiesSchema.describe(
    'The capabilities to add/drop when running containers.\nDefaults to the default set of capabilities granted by the container runtime.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
  ),
  'privileged?': type('boolean').describe(
    'Run container in privileged mode.\nProcesses in privileged containers are essentially equivalent to root on the host.\nDefaults to false.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
  ),
  'procMount?': V1ProcMountTypeSchema.describe(
    'procMount denotes the type of proc mount to use for the containers.\nThe default value is Default which uses the container runtime defaults for\nreadonly paths and masked paths.\nThis requires the ProcMountType feature flag to be enabled.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
  ),
  'readOnlyRootFilesystem?': type('boolean').describe(
    'Whether this container has a read-only root filesystem.\nDefault is false.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
  ),
  'runAsGroup?': type('number.integer').describe(
    'The GID to run the entrypoint of the container process.\nUses runtime default if unset.\nMay also be set in PodSecurityContext.  If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
  ),
  'runAsNonRoot?': type('boolean').describe(
    'Indicates that the container must run as a non-root user.\nIf true, the Kubelet will validate the image at runtime to ensure that it\ndoes not run as UID 0 (root) and fail to start the container if it does.\nIf unset or false, no such validation will be performed.\nMay also be set in PodSecurityContext.  If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence.\n+optional',
  ),
  'runAsUser?': type('number.integer').describe(
    'The UID to run the entrypoint of the container process.\nDefaults to user specified in image metadata if unspecified.\nMay also be set in PodSecurityContext.  If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
  ),
  'seLinuxOptions?': V1SELinuxOptionsSchema.describe(
    'The SELinux context to be applied to the container.\nIf unspecified, the container runtime will allocate a random SELinux context for each\ncontainer.  May also be set in PodSecurityContext.  If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
  ),
  'seccompProfile?': V1SeccompProfileSchema.describe(
    'The seccomp options to use by this container. If seccomp options are\nprovided at both the pod & container level, the container options\noverride the pod options.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
  ),
  'windowsOptions?': V1WindowsSecurityContextOptionsSchema.describe(
    'The Windows specific settings applied to all containers.\nIf unspecified, the options from the PodSecurityContext will be used.\nIf set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence.\nNote that this field cannot be set when spec.os.name is linux.\n+optional',
  ),
})

export type V1SecurityContext = typeof V1SecurityContextSchema.infer

export const V1TerminationMessagePolicySchema = type("'File' | 'FallbackToLogsOnError'")

export type V1TerminationMessagePolicy = typeof V1TerminationMessagePolicySchema.infer

export const V1VolumeDeviceSchema = type({
  'devicePath?': type('string').describe(
    'devicePath is the path inside of the container that the device will be mapped to.',
  ),
  'name?': type('string').describe(
    'name must match the name of a persistentVolumeClaim in the pod',
  ),
})

export type V1VolumeDevice = typeof V1VolumeDeviceSchema.infer

export const V1MountPropagationModeSchema = type("'None' | 'HostToContainer' | 'Bidirectional'")

export type V1MountPropagationMode = typeof V1MountPropagationModeSchema.infer

export const V1RecursiveReadOnlyModeSchema = type("'Disabled' | 'IfPossible' | 'Enabled'")

export type V1RecursiveReadOnlyMode = typeof V1RecursiveReadOnlyModeSchema.infer

export const V1VolumeMountSchema = type({
  'mountPath?': type('string').describe(
    "Path within the container at which the volume should be mounted.  Must\nnot contain ':'.",
  ),
  'mountPropagation?': V1MountPropagationModeSchema.describe(
    'mountPropagation determines how mounts are propagated from the host\nto container and the other way around.\nWhen not set, MountPropagationNone is used.\nThis field is beta in 1.10.\nWhen RecursiveReadOnly is set to IfPossible or to Enabled, MountPropagation must be None or unspecified\n(which defaults to None).\n+optional',
  ),
  'name?': type('string').describe('This must match the Name of a Volume.'),
  'readOnly?': type('boolean').describe(
    'Mounted read-only if true, read-write otherwise (false or unspecified).\nDefaults to false.\n+optional',
  ),
  'recursiveReadOnly?': V1RecursiveReadOnlyModeSchema.describe(
    'RecursiveReadOnly specifies whether read-only mounts should be handled\nrecursively.\n\nIf ReadOnly is false, this field has no meaning and must be unspecified.\n\nIf ReadOnly is true, and this field is set to Disabled, the mount is not made\nrecursively read-only.  If this field is set to IfPossible, the mount is made\nrecursively read-only, if it is supported by the container runtime.  If this\nfield is set to Enabled, the mount is made recursively read-only if it is\nsupported by the container runtime, otherwise the pod will not be started and\nan error will be generated to indicate the reason.\n\nIf this field is set to IfPossible or Enabled, MountPropagation must be set to\nNone (or be unspecified, which defaults to None).\n\nIf this field is not specified, it is treated as an equivalent of Disabled.\n+optional',
  ),
  'subPath?': type('string').describe(
    'Path within the volume from which the container\'s volume should be mounted.\nDefaults to "" (volume\'s root).\n+optional',
  ),
  'subPathExpr?': type('string').describe(
    "Expanded path within the volume from which the container's volume should be mounted.\nBehaves similarly to SubPath but environment variable references $(VAR_NAME) are expanded using the container's environment.\nDefaults to \"\" (volume's root).\nSubPathExpr and SubPath are mutually exclusive.\n+optional",
  ),
})

export type V1VolumeMount = typeof V1VolumeMountSchema.infer

export const V1ContainerSchema = type({
  'args?': type('string[]').describe(
    'Arguments to the entrypoint.\nThe container image\'s CMD is used if this is not provided.\nVariable references $(VAR_NAME) are expanded using the container\'s environment. If a variable\ncannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced\nto a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will\nproduce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless\nof whether the variable exists or not. Cannot be updated.\nMore info: https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#running-a-command-in-a-shell\n+optional\n+listType=atomic',
  ),
  'command?': type('string[]').describe(
    'Entrypoint array. Not executed within a shell.\nThe container image\'s ENTRYPOINT is used if this is not provided.\nVariable references $(VAR_NAME) are expanded using the container\'s environment. If a variable\ncannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced\nto a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will\nproduce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless\nof whether the variable exists or not. Cannot be updated.\nMore info: https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#running-a-command-in-a-shell\n+optional\n+listType=atomic',
  ),
  'env?': type(V1EnvVarSchema)
    .array()
    .describe(
      'List of environment variables to set in the container.\nCannot be updated.\n+optional\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name',
    ),
  'envFrom?': type(V1EnvFromSourceSchema)
    .array()
    .describe(
      "List of sources to populate environment variables in the container.\nThe keys defined within a source may consist of any printable ASCII characters except '='.\nWhen a key exists in multiple\nsources, the value associated with the last source will take precedence.\nValues defined by an Env with a duplicate key will take precedence.\nCannot be updated.\n+optional\n+listType=atomic",
    ),
  'image?': type('string').describe(
    'Container image name.\nMore info: https://kubernetes.io/docs/concepts/containers/images\nThis field is optional to allow higher level config management to default or override\ncontainer images in workload controllers like Deployments and StatefulSets.\n+optional',
  ),
  'imagePullPolicy?': V1PullPolicySchema.describe(
    'Image pull policy.\nOne of Always, Never, IfNotPresent.\nDefaults to Always if :latest tag is specified, or IfNotPresent otherwise.\nCannot be updated.\nMore info: https://kubernetes.io/docs/concepts/containers/images#updating-images\n+optional',
  ),
  'lifecycle?': V1LifecycleSchema.describe(
    'Actions that the management system should take in response to container lifecycle events.\nCannot be updated.\n+optional',
  ),
  'livenessProbe?': V1ProbeSchema.describe(
    'Periodic probe of container liveness.\nContainer will be restarted if the probe fails.\nCannot be updated.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes\n+optional',
  ),
  'name?': type('string').describe(
    'Name of the container specified as a DNS_LABEL.\nEach container in a pod must have a unique name (DNS_LABEL).\nCannot be updated.',
  ),
  'ports?': type(V1ContainerPortSchema)
    .array()
    .describe(
      'List of ports to expose from the container. Not specifying a port here\nDOES NOT prevent that port from being exposed. Any port which is\nlistening on the default "0.0.0.0" address inside a container will be\naccessible from the network.\nModifying this array with strategic merge patch may corrupt the data.\nFor more information See https://github.com/kubernetes/kubernetes/issues/108255.\nCannot be updated.\n+optional\n+patchMergeKey=containerPort\n+patchStrategy=merge\n+listType=map\n+listMapKey=containerPort\n+listMapKey=protocol',
    ),
  'readinessProbe?': V1ProbeSchema.describe(
    'Periodic probe of container service readiness.\nContainer will be removed from service endpoints if the probe fails.\nCannot be updated.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes\n+optional',
  ),
  'resizePolicy?': type(V1ContainerResizePolicySchema)
    .array()
    .describe(
      'Resources resize policy for the container.\nThis field cannot be set on ephemeral containers.\n+featureGate=InPlacePodVerticalScaling\n+optional\n+listType=atomic',
    ),
  'resources?': V1ResourceRequirementsSchema.describe(
    'Compute Resources required by this container.\nCannot be updated.\nMore info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/\n+optional',
  ),
  'restartPolicy?': V1ContainerRestartPolicySchema.describe(
    'RestartPolicy defines the restart behavior of individual containers in a pod.\nThis overrides the pod-level restart policy. When this field is not specified,\nthe restart behavior is defined by the Pod\'s restart policy and the container type.\nAdditionally, setting the RestartPolicy as "Always" for the init container will\nhave the following effect:\nthis init container will be continually restarted on\nexit until all regular containers have terminated. Once all regular\ncontainers have completed, all init containers with restartPolicy "Always"\nwill be shut down. This lifecycle differs from normal init containers and\nis often referred to as a "sidecar" container. Although this init\ncontainer still starts in the init container sequence, it does not wait\nfor the container to complete before proceeding to the next init\ncontainer. Instead, the next init container starts immediately after this\ninit container is started, or after any startupProbe has successfully\ncompleted.\n+optional',
  ),
  'restartPolicyRules?': type(V1ContainerRestartRuleSchema)
    .array()
    .describe(
      "Represents a list of rules to be checked to determine if the\ncontainer should be restarted on exit. The rules are evaluated in\norder. Once a rule matches a container exit condition, the remaining\nrules are ignored. If no rule matches the container exit condition,\nthe Container-level restart policy determines the whether the container\nis restarted or not. Constraints on the rules:\n- At most 20 rules are allowed.\n- Rules can have the same action.\n- Identical rules are not forbidden in validations.\nWhen rules are specified, container MUST set RestartPolicy explicitly\neven it if matches the Pod's RestartPolicy.\n+featureGate=ContainerRestartRules\n+optional\n+listType=atomic",
    ),
  'securityContext?': V1SecurityContextSchema.describe(
    'SecurityContext defines the security options the container should be run with.\nIf set, the fields of SecurityContext override the equivalent fields of PodSecurityContext.\nMore info: https://kubernetes.io/docs/tasks/configure-pod-container/security-context/\n+optional',
  ),
  'startupProbe?': V1ProbeSchema.describe(
    "StartupProbe indicates that the Pod has successfully initialized.\nIf specified, no other probes are executed until this completes successfully.\nIf this probe fails, the Pod will be restarted, just as if the livenessProbe failed.\nThis can be used to provide different probe parameters at the beginning of a Pod's lifecycle,\nwhen it might take a long time to load data or warm a cache, than during steady-state operation.\nThis cannot be updated.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes\n+optional",
  ),
  'stdin?': type('boolean').describe(
    'Whether this container should allocate a buffer for stdin in the container runtime. If this\nis not set, reads from stdin in the container will always result in EOF.\nDefault is false.\n+optional',
  ),
  'stdinOnce?': type('boolean').describe(
    'Whether the container runtime should close the stdin channel after it has been opened by\na single attach. When stdin is true the stdin stream will remain open across multiple attach\nsessions. If stdinOnce is set to true, stdin is opened on container start, is empty until the\nfirst client attaches to stdin, and then remains open and accepts data until the client disconnects,\nat which time stdin is closed and remains closed until the container is restarted. If this\nflag is false, a container processes that reads from stdin will never receive an EOF.\nDefault is false\n+optional',
  ),
  'terminationMessagePath?': type('string').describe(
    "Optional: Path at which the file to which the container's termination message\nwill be written is mounted into the container's filesystem.\nMessage written is intended to be brief final status, such as an assertion failure message.\nWill be truncated by the node if greater than 4096 bytes. The total message length across\nall containers will be limited to 12kb.\nDefaults to /dev/termination-log.\nCannot be updated.\n+optional",
  ),
  'terminationMessagePolicy?': V1TerminationMessagePolicySchema.describe(
    'Indicate how the termination message should be populated. File will use the contents of\nterminationMessagePath to populate the container status message on both success and failure.\nFallbackToLogsOnError will use the last chunk of container log output if the termination\nmessage file is empty and the container exited with an error.\nThe log output is limited to 2048 bytes or 80 lines, whichever is smaller.\nDefaults to File.\nCannot be updated.\n+optional',
  ),
  'tty?': type('boolean').describe(
    "Whether this container should allocate a TTY for itself, also requires 'stdin' to be true.\nDefault is false.\n+optional",
  ),
  'volumeDevices?': type(V1VolumeDeviceSchema)
    .array()
    .describe(
      'volumeDevices is the list of block devices to be used by the container.\n+patchMergeKey=devicePath\n+patchStrategy=merge\n+listType=map\n+listMapKey=devicePath\n+optional',
    ),
  'volumeMounts?': type(V1VolumeMountSchema)
    .array()
    .describe(
      "Pod volumes to mount into the container's filesystem.\nCannot be updated.\n+optional\n+patchMergeKey=mountPath\n+patchStrategy=merge\n+listType=map\n+listMapKey=mountPath",
    ),
  'workingDir?': type('string').describe(
    "Container's working directory.\nIf not specified, the container runtime's default will be used, which\nmight be configured in the container image.\nCannot be updated.\n+optional",
  ),
})

export type V1Container = typeof V1ContainerSchema.infer

export const KubernetesK8sJobSchema = type({
  'BackoffLimit?': 'number.integer',
  'Command?': 'string',
  'Completions?': 'number.integer',
  'Container?': V1ContainerSchema,
  'Duration?': 'string',
  'FailedReason?': 'string',
  'FinishTime?': 'string',
  'Id?': 'string',
  'IsSystem?': 'boolean',
  'Name?': 'string',
  'Namespace?': 'string',
  'PodName?': 'string',
  'StartTime?': 'string',
  'Status?': 'string',
})

export type KubernetesK8sJob = typeof KubernetesK8sJobSchema.infer

export const KubernetesK8sCronJobSchema = type({
  'Command?': 'string',
  'Id?': 'string',
  'IsSystem?': 'boolean',
  'Jobs?': type(KubernetesK8sJobSchema).array(),
  'Name?': 'string',
  'Namespace?': 'string',
  'Schedule?': 'string',
  'Suspend?': 'boolean',
  'Timezone?': 'string',
})

export type KubernetesK8sCronJob = typeof KubernetesK8sCronJobSchema.infer

export const KubernetesK8sCronJobDeleteRequestsSchema = type({ '[string]': 'string[]' })

export type KubernetesK8sCronJobDeleteRequests =
  typeof KubernetesK8sCronJobDeleteRequestsSchema.infer

export const KubernetesK8sDashboardSchema = type({
  'applicationsCount?': 'number.integer',
  'configMapsCount?': 'number.integer',
  'ingressesCount?': 'number.integer',
  'namespacesCount?': 'number.integer',
  'secretsCount?': 'number.integer',
  'servicesCount?': 'number.integer',
  'volumesCount?': 'number.integer',
})

export type KubernetesK8sDashboard = typeof KubernetesK8sDashboardSchema.infer

export const KubernetesK8sDeploymentPatchRequestSchema = type({
  'annotations?': type({ '[string]': 'string' }),
  'podAnnotations?': type({ '[string]': 'string' }),
})

export type KubernetesK8sDeploymentPatchRequest =
  typeof KubernetesK8sDeploymentPatchRequestSchema.infer

export const KubernetesK8sDeploymentRollbackRequestSchema = type({ 'revision?': 'number.integer' })

export type KubernetesK8sDeploymentRollbackRequest =
  typeof KubernetesK8sDeploymentRollbackRequestSchema.infer

export const KubernetesK8sDeploymentScaleRequestSchema = type({ 'replicas?': 'number.integer' })

export type KubernetesK8sDeploymentScaleRequest =
  typeof KubernetesK8sDeploymentScaleRequestSchema.infer

export const KubernetesK8sPodVolumeSchema = type({ 'claimName?': 'string', 'name?': 'string' })

export type KubernetesK8sPodVolume = typeof KubernetesK8sPodVolumeSchema.infer

export const KubernetesK8sPodTemplateSchema = type({
  'annotations?': type({ '[string]': 'string' }),
  'containers?': type(KubernetesK8sContainerSchema).array(),
  'labels?': type({ '[string]': 'string' }),
  'volumes?': type(KubernetesK8sPodVolumeSchema).array(),
})

export type KubernetesK8sPodTemplate = typeof KubernetesK8sPodTemplateSchema.infer

export const KubernetesK8sDeploymentWriteRequestSchema = type({
  'annotations?': type({ '[string]': 'string' }),
  'labels?': type({ '[string]': 'string' }),
  'name?': 'string',
  'pod?': KubernetesK8sPodTemplateSchema,
  'replicas?': 'number.integer',
  'selector?': type({ '[string]': 'string' }).describe(
    'Selector matches the pods this deployment owns. It is immutable once the\ndeployment exists, so it is only read on create.',
  ),
})

export type KubernetesK8sDeploymentWriteRequest =
  typeof KubernetesK8sDeploymentWriteRequestSchema.infer

export const KubernetesK8sEventInvolvedObjectSchema = type({
  'kind?': 'string',
  'name?': 'string',
  'namespace?': 'string',
  'uid?': 'string',
})

export type KubernetesK8sEventInvolvedObject = typeof KubernetesK8sEventInvolvedObjectSchema.infer

export const KubernetesK8sEventSchema = type({
  'count?': 'number.integer',
  'eventTime?': 'string',
  'firstTimestamp?': 'string',
  'involvedObject?': KubernetesK8sEventInvolvedObjectSchema,
  'kind?': 'string',
  'lastTimestamp?': 'string',
  'message?': 'string',
  'name?': 'string',
  'namespace?': 'string',
  'reason?': 'string',
  'type?': 'string',
  'uid?': 'string',
})

export type KubernetesK8sEvent = typeof KubernetesK8sEventSchema.infer

export const KubernetesK8sIngressClassSchema = type({
  'Annotations?': type({ '[string]': 'string' }),
  'Controller?': 'string',
  'IsDefault?': 'boolean',
  'Name?': 'string',
})

export type KubernetesK8sIngressClass = typeof KubernetesK8sIngressClassSchema.infer

export const KubernetesK8sIngressControllerSchema = type({
  'Availability?': 'boolean',
  'ClassName?': 'string',
  'Name?': 'string',
  'New?': 'boolean',
  'Type?': 'string',
  'Used?': 'boolean',
})

export type KubernetesK8sIngressController = typeof KubernetesK8sIngressControllerSchema.infer

export const KubernetesK8sIngressDeleteRequestsSchema = type({ '[string]': 'string[]' })

export type KubernetesK8sIngressDeleteRequests =
  typeof KubernetesK8sIngressDeleteRequestsSchema.infer

export const KubernetesK8sIngressPathSchema = type({
  'HasService?': 'boolean',
  'Host?': 'string',
  'IngressName?': 'string',
  'Path?': 'string',
  'PathType?': 'string',
  'Port?': 'number.integer',
  'PortName?': 'string',
  'ServiceName?': 'string',
})

export type KubernetesK8sIngressPath = typeof KubernetesK8sIngressPathSchema.infer

export const KubernetesK8sIngressTLSSchema = type({ 'Hosts?': 'string[]', 'SecretName?': 'string' })

export type KubernetesK8sIngressTLS = typeof KubernetesK8sIngressTLSSchema.infer

export const KubernetesK8sIngressInfoSchema = type({
  'Annotations?': type({ '[string]': 'string' }),
  'ClassName?': 'string',
  'CreationDate?': 'string',
  'Hosts?': 'string[]',
  'Labels?': type({ '[string]': 'string' }),
  'Name?': 'string',
  'Namespace?': 'string',
  'Paths?': type(KubernetesK8sIngressPathSchema).array(),
  'TLS?': type(KubernetesK8sIngressTLSSchema).array(),
  'Type?': 'string',
  'UID?': 'string',
})

export type KubernetesK8sIngressInfo = typeof KubernetesK8sIngressInfoSchema.infer

export const KubernetesK8sJobDeleteRequestsSchema = type({ '[string]': 'string[]' })

export type KubernetesK8sJobDeleteRequests = typeof KubernetesK8sJobDeleteRequestsSchema.infer

export const KubernetesK8sResourceQuotaSchema = type({
  'cpu?': 'string',
  'enabled?': 'boolean',
  'memory?': 'string',
})

export type KubernetesK8sResourceQuota = typeof KubernetesK8sResourceQuotaSchema.infer

export const KubernetesK8sNamespaceDetailsSchema = type({
  'Annotations?': type({ '[string]': 'string' }),
  'Name?': 'string',
  'Owner?': 'string',
  'ResourceQuota?': KubernetesK8sResourceQuotaSchema,
})

export type KubernetesK8sNamespaceDetails = typeof KubernetesK8sNamespaceDetailsSchema.infer

export const KubernetesK8sPVCResizeRequestSchema = type({
  'name?': 'string',
  'namespace?': 'string',
  'newSize?': 'string',
})

export type KubernetesK8sPVCResizeRequest = typeof KubernetesK8sPVCResizeRequestSchema.infer

export const V1PersistentVolumeReclaimPolicySchema = type("'Recycle' | 'Delete' | 'Retain'")

export type V1PersistentVolumeReclaimPolicy = typeof V1PersistentVolumeReclaimPolicySchema.infer

export const KubernetesK8sPVReclaimPolicyRequestSchema = type({
  'name?': 'string',
  'reclaimPolicy?': V1PersistentVolumeReclaimPolicySchema,
})

export type KubernetesK8sPVReclaimPolicyRequest =
  typeof KubernetesK8sPVReclaimPolicyRequestSchema.infer

export const V1SecretReferenceSchema = type({
  'name?': type('string').describe(
    'name is unique within a namespace to reference a secret resource.\n+optional',
  ),
  'namespace?': type('string').describe(
    'namespace defines the space within which the secret name must be unique.\n+optional',
  ),
})

export type V1SecretReference = typeof V1SecretReferenceSchema.infer

export const V1CSIPersistentVolumeSourceSchema = type({
  'controllerExpandSecretRef?': V1SecretReferenceSchema.describe(
    'controllerExpandSecretRef is a reference to the secret object containing\nsensitive information to pass to the CSI driver to complete the CSI\nControllerExpandVolume call.\nThis field is optional, and may be empty if no secret is required. If the\nsecret object contains more than one secret, all secrets are passed.\n+optional',
  ),
  'controllerPublishSecretRef?': V1SecretReferenceSchema.describe(
    'controllerPublishSecretRef is a reference to the secret object containing\nsensitive information to pass to the CSI driver to complete the CSI\nControllerPublishVolume and ControllerUnpublishVolume calls.\nThis field is optional, and may be empty if no secret is required. If the\nsecret object contains more than one secret, all secrets are passed.\n+optional',
  ),
  'driver?': type('string').describe(
    'driver is the name of the driver to use for this volume.\nRequired.',
  ),
  'fsType?': type('string').describe(
    'fsType to mount. Must be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs".\n+optional',
  ),
  'nodeExpandSecretRef?': V1SecretReferenceSchema.describe(
    'nodeExpandSecretRef is a reference to the secret object containing\nsensitive information to pass to the CSI driver to complete the CSI\nNodeExpandVolume call.\nThis field is optional, may be omitted if no secret is required. If the\nsecret object contains more than one secret, all secrets are passed.\n+optional',
  ),
  'nodePublishSecretRef?': V1SecretReferenceSchema.describe(
    'nodePublishSecretRef is a reference to the secret object containing\nsensitive information to pass to the CSI driver to complete the CSI\nNodePublishVolume and NodeUnpublishVolume calls.\nThis field is optional, and may be empty if no secret is required. If the\nsecret object contains more than one secret, all secrets are passed.\n+optional',
  ),
  'nodeStageSecretRef?': V1SecretReferenceSchema.describe(
    'nodeStageSecretRef is a reference to the secret object containing sensitive\ninformation to pass to the CSI driver to complete the CSI NodeStageVolume\nand NodeStageVolume and NodeUnstageVolume calls.\nThis field is optional, and may be empty if no secret is required. If the\nsecret object contains more than one secret, all secrets are passed.\n+optional',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly value to pass to ControllerPublishVolumeRequest.\nDefaults to false (read/write).\n+optional',
  ),
  'volumeAttributes?': type({ '[string]': 'string' }).describe(
    'volumeAttributes of the volume to publish.\n+optional',
  ),
  'volumeHandle?': type('string').describe(
    'volumeHandle is the unique volume name returned by the CSI volume\nplugin’s CreateVolume to refer to the volume on all subsequent calls.\nRequired.',
  ),
})

export type V1CSIPersistentVolumeSource = typeof V1CSIPersistentVolumeSourceSchema.infer

export const V1PersistentVolumeAccessModeSchema = type(
  "'ReadWriteOnce' | 'ReadOnlyMany' | 'ReadWriteMany' | 'ReadWriteOncePod'",
)

export type V1PersistentVolumeAccessMode = typeof V1PersistentVolumeAccessModeSchema.infer

export const V1PersistentVolumePhaseSchema = type(
  "'Pending' | 'Available' | 'Bound' | 'Released' | 'Failed'",
)

export type V1PersistentVolumePhase = typeof V1PersistentVolumePhaseSchema.infer

export const V1PersistentVolumeModeSchema = type("'Block' | 'Filesystem'")

export type V1PersistentVolumeMode = typeof V1PersistentVolumeModeSchema.infer

export const KubernetesK8sPersistentVolumeSchema = type({
  'accessModes?': 'string[]',
  'annotations?': type({ '[string]': 'string' }),
  'capacity?': V1ResourceListSchema,
  'claimRef?': K8sIoApiCoreV1ObjectReferenceSchema,
  'creationDate?': 'string',
  'csi?': V1CSIPersistentVolumeSourceSchema,
  'humanReadableAccessModes?': type(V1PersistentVolumeAccessModeSchema).array(),
  'labels?': type({ '[string]': 'string' }),
  'name?': 'string',
  'persistentVolumeReclaimPolicy?': V1PersistentVolumeReclaimPolicySchema,
  'status?': V1PersistentVolumePhaseSchema,
  'storageClassName?': 'string',
  'volumeMode?': V1PersistentVolumeModeSchema,
})

export type KubernetesK8sPersistentVolume = typeof KubernetesK8sPersistentVolumeSchema.infer

export const V1PersistentVolumeClaimPhaseSchema = type("'Pending' | 'Bound' | 'Lost'")

export type V1PersistentVolumeClaimPhase = typeof V1PersistentVolumeClaimPhaseSchema.infer

export const KubernetesK8sPersistentVolumeClaimSchema = type({
  'accessModes?': 'string[]',
  'allowVolumeExpansion?': 'boolean',
  'creationDate?': 'string',
  'humanReadableAccessModes?': type(V1PersistentVolumeAccessModeSchema).array(),
  'id?': 'string',
  'labels?': type({ '[string]': 'string' }),
  'name?': 'string',
  'namespace?': 'string',
  'owningApplications?': type(KubernetesK8sApplicationSchema).array(),
  'phase?': V1PersistentVolumeClaimPhaseSchema,
  'resourcesRequests?': V1ResourceListSchema,
  'storage?': 'number.integer',
  'storageClass?': 'string',
  'storageRequest?': 'string',
  'volumeMode?': V1PersistentVolumeModeSchema,
  'volumeName?': 'string',
})

export type KubernetesK8sPersistentVolumeClaim =
  typeof KubernetesK8sPersistentVolumeClaimSchema.infer

export const KubernetesK8sPersistentVolumeClaimCreateRequestSchema = type({
  'accessModes?': type(V1PersistentVolumeAccessModeSchema).array(),
  'annotations?': type({ '[string]': 'string' }),
  'labels?': type({ '[string]': 'string' }),
  'name?': 'string',
  'storage?': 'string',
  'storageClass?': 'string',
  'volumeMode?': V1PersistentVolumeModeSchema,
})

export type KubernetesK8sPersistentVolumeClaimCreateRequest =
  typeof KubernetesK8sPersistentVolumeClaimCreateRequestSchema.infer

export const KubernetesK8sRoleSchema = type({
  'creationDate?': 'string',
  'isSystem?': type('boolean').describe(
    'isSystem is true if prefixed with "system:" or exists in the kube-system namespace\nor is one of the portainer roles',
  ),
  'name?': 'string',
  'namespace?': 'string',
  'uid?': 'string',
})

export type KubernetesK8sRole = typeof KubernetesK8sRoleSchema.infer

export const KubernetesK8sRoleBindingSchema = type({
  'creationDate?': 'string',
  'isSystem?': 'boolean',
  'name?': 'string',
  'namespace?': 'string',
  'roleRef?': V1RoleRefSchema,
  'subjects?': type(K8sIoApiRbacV1SubjectSchema).array(),
  'uid?': 'string',
})

export type KubernetesK8sRoleBinding = typeof KubernetesK8sRoleBindingSchema.infer

export const KubernetesK8sRoleBindingDeleteRequestsSchema = type({ '[string]': 'string[]' })

export type KubernetesK8sRoleBindingDeleteRequests =
  typeof KubernetesK8sRoleBindingDeleteRequestsSchema.infer

export const KubernetesK8sRoleDeleteRequestsSchema = type({ '[string]': 'string[]' })

export type KubernetesK8sRoleDeleteRequests = typeof KubernetesK8sRoleDeleteRequestsSchema.infer

export const KubernetesK8sSecretSchema = type({
  'Annotations?': type({ '[string]': 'string' }),
  'ConfigurationOwner?': 'string',
  'ConfigurationOwnerId?': 'string',
  'ConfigurationOwners?': type(KubernetesK8sConfigurationOwnerResourceSchema).array(),
  'CreationDate?': 'string',
  'Data?': type({ '[string]': 'string' }),
  'IsUsed?': 'boolean',
  'Labels?': type({ '[string]': 'string' }),
  'Name?': 'string',
  'Namespace?': 'string',
  'SecretType?': 'string',
  'UID?': 'string',
})

export type KubernetesK8sSecret = typeof KubernetesK8sSecretSchema.infer

export const KubernetesK8sSecretWriteRequestSchema = type({
  'Annotations?': type({ '[string]': 'string' }),
  'Data?': type({ '[string]': 'string' }),
  'Labels?': type({ '[string]': 'string' }),
  'Name?': 'string',
  'SecretType?': 'string',
})

export type KubernetesK8sSecretWriteRequest = typeof KubernetesK8sSecretWriteRequestSchema.infer

export const KubernetesK8sServiceAccountSchema = type({
  'annotations?': type({ '[string]': 'string' }),
  'automountServiceAccountToken?': 'boolean',
  'creationDate?': 'string',
  'imagePullSecrets?': type(K8sIoApiCoreV1LocalObjectReferenceSchema).array(),
  'isSystem?': 'boolean',
  'labels?': type({ '[string]': 'string' }),
  'name?': 'string',
  'namespace?': 'string',
  'uid?': 'string',
})

export type KubernetesK8sServiceAccount = typeof KubernetesK8sServiceAccountSchema.infer

export const KubernetesK8sServiceAccountDeleteRequestsSchema = type({ '[string]': 'string[]' })

export type KubernetesK8sServiceAccountDeleteRequests =
  typeof KubernetesK8sServiceAccountDeleteRequestsSchema.infer

export const KubernetesK8sServiceAccountImagePullSecretsUpdatePayloadSchema = type({
  'secretNames?': 'string[]',
})

export type KubernetesK8sServiceAccountImagePullSecretsUpdatePayload =
  typeof KubernetesK8sServiceAccountImagePullSecretsUpdatePayloadSchema.infer

export const KubernetesK8sServiceDeleteRequestsSchema = type({ '[string]': 'string[]' })

export type KubernetesK8sServiceDeleteRequests =
  typeof KubernetesK8sServiceDeleteRequestsSchema.infer

export const KubernetesK8sServiceIngressSchema = type({ 'Hostname?': 'string', 'IP?': 'string' })

export type KubernetesK8sServiceIngress = typeof KubernetesK8sServiceIngressSchema.infer

export const KubernetesK8sServicePortSchema = type({
  'Name?': 'string',
  'NodePort?': 'number.integer',
  'Port?': 'number.integer',
  'Protocol?': 'string',
  'TargetPort?': 'string',
})

export type KubernetesK8sServicePort = typeof KubernetesK8sServicePortSchema.infer

export const KubernetesK8sServiceInfoSchema = type({
  'AllocateLoadBalancerNodePorts?': 'boolean',
  'Annotations?': type({ '[string]': 'string' }),
  'Applications?': type(KubernetesK8sApplicationSchema).array().describe('serviceList screen'),
  'ClusterIPs?': 'string[]',
  'CreationDate?': 'string',
  'ExternalIPs?': 'string[]',
  'ExternalName?': 'string',
  'IngressStatus?': type(KubernetesK8sServiceIngressSchema).array(),
  'Labels?': type({ '[string]': 'string' }),
  'Name?': 'string',
  'Namespace?': 'string',
  'Ports?': type(KubernetesK8sServicePortSchema).array(),
  'Selector?': type({ '[string]': 'string' }),
  'Type?': 'string',
  'UID?': 'string',
})

export type KubernetesK8sServiceInfo = typeof KubernetesK8sServiceInfoSchema.infer

export const KubernetesK8sStorageClassSchema = type({
  'allowVolumeExpansion?': 'boolean',
  'annotations?': type({ '[string]': 'string' }),
  'creationDate?': 'string',
  'isDefault?': 'boolean',
  'labels?': type({ '[string]': 'string' }),
  'mountOptions?': 'string[]',
  'name?': 'string',
  'parameters?': type({ '[string]': 'string' }),
  'provisioner?': 'string',
  'reclaimPolicy?': V1PersistentVolumeReclaimPolicySchema,
})

export type KubernetesK8sStorageClass = typeof KubernetesK8sStorageClassSchema.infer

export const KubernetesK8sVolumeDeleteRequestSchema = type({
  'name?': 'string',
  'namespace?': 'string',
})

export type KubernetesK8sVolumeDeleteRequest = typeof KubernetesK8sVolumeDeleteRequestSchema.infer

export const KubernetesK8sVolumeInfoSchema = type({
  'persistentVolume?': KubernetesK8sPersistentVolumeSchema,
  'persistentVolumeClaim?': KubernetesK8sPersistentVolumeClaimSchema,
  'storageClass?': KubernetesK8sStorageClassSchema,
})

export type KubernetesK8sVolumeInfo = typeof KubernetesK8sVolumeInfoSchema.infer

export const V1FieldsV1Schema = type({})

export type V1FieldsV1 = typeof V1FieldsV1Schema.infer

export const V1ManagedFieldsOperationTypeSchema = type("'Apply' | 'Update'")

export type V1ManagedFieldsOperationType = typeof V1ManagedFieldsOperationTypeSchema.infer

export const V1ManagedFieldsEntrySchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the version of this resource that this field set\napplies to. The format is "group/version" just like the top-level\nAPIVersion field. It is necessary to track the version of a field\nset because it cannot be automatically converted.',
  ),
  'fieldsType?': type('string').describe(
    'FieldsType is the discriminator for the different fields format and version.\nThere is currently only one possible value: "FieldsV1"',
  ),
  'fieldsV1?': V1FieldsV1Schema.describe(
    'FieldsV1 holds the first JSON version format as described in the "FieldsV1" type.\n+optional',
  ),
  'manager?': type('string').describe(
    'Manager is an identifier of the workflow managing these fields.',
  ),
  'operation?': V1ManagedFieldsOperationTypeSchema.describe(
    "Operation is the type of operation which lead to this ManagedFieldsEntry being created.\nThe only valid values for this field are 'Apply' and 'Update'.",
  ),
  'subresource?': type('string').describe(
    'Subresource is the name of the subresource used to update that object, or\nempty string if the object was updated through the main resource. The\nvalue of this field is used to distinguish between managers, even if they\nshare the same name. For example, a status update will be distinct from a\nregular update using the same manager name.\nNote that the APIVersion field is not related to the Subresource field and\nit always corresponds to the version of the main resource.',
  ),
  'time?': type('string').describe(
    'Time is the timestamp of when the ManagedFields entry was added. The\ntimestamp will also be updated if a field is added, the manager\nchanges any of the owned fields value or removes a field. The\ntimestamp does not update when a field is removed from the entry\nbecause another manager took it over.\n+optional',
  ),
})

export type V1ManagedFieldsEntry = typeof V1ManagedFieldsEntrySchema.infer

export const V1OwnerReferenceSchema = type({
  'apiVersion?': type('string').describe('API version of the referent.'),
  'blockOwnerDeletion?': type('boolean').describe(
    'If true, AND if the owner has the "foregroundDeletion" finalizer, then\nthe owner cannot be deleted from the key-value store until this\nreference is removed.\nSee https://kubernetes.io/docs/concepts/architecture/garbage-collection/#foreground-deletion\nfor how the garbage collector interacts with this field and enforces the foreground deletion.\nDefaults to false.\nTo set this field, a user needs "delete" permission of the owner,\notherwise 422 (Unprocessable Entity) will be returned.\n+optional',
  ),
  'controller?': type('boolean').describe(
    'If true, this reference points to the managing controller.\n+optional',
  ),
  'kind?': type('string').describe(
    'Kind of the referent.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'name?': type('string').describe(
    'Name of the referent.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#names',
  ),
  'uid?': type('string').describe(
    'UID of the referent.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids',
  ),
})

export type V1OwnerReference = typeof V1OwnerReferenceSchema.infer

export const V1ObjectMetaSchema = type({
  'annotations?': type({ '[string]': 'string' }).describe(
    'Annotations is an unstructured key value map stored with a resource that may be\nset by external tools to store and retrieve arbitrary metadata. They are not\nqueryable and should be preserved when modifying objects.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/annotations\n+optional',
  ),
  'creationTimestamp?': type('string').describe(
    'CreationTimestamp is a timestamp representing the server time when this object was\ncreated. It is not guaranteed to be set in happens-before order across separate operations.\nClients may not set this value. It is represented in RFC3339 form and is in UTC.\n\nPopulated by the system.\nRead-only.\nNull for lists.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional',
  ),
  'deletionGracePeriodSeconds?': type('number.integer').describe(
    'Number of seconds allowed for this object to gracefully terminate before\nit will be removed from the system. Only set when deletionTimestamp is also set.\nMay only be shortened.\nRead-only.\n+optional',
  ),
  'deletionTimestamp?': type('string').describe(
    'DeletionTimestamp is RFC 3339 date and time at which this resource will be deleted. This\nfield is set by the server when a graceful deletion is requested by the user, and is not\ndirectly settable by a client. The resource is expected to be deleted (no longer visible\nfrom resource lists, and not reachable by name) after the time in this field, once the\nfinalizers list is empty. As long as the finalizers list contains items, deletion is blocked.\nOnce the deletionTimestamp is set, this value may not be unset or be set further into the\nfuture, although it may be shortened or the resource may be deleted prior to this time.\nFor example, a user may request that a pod is deleted in 30 seconds. The Kubelet will react\nby sending a graceful termination signal to the containers in the pod. After that 30 seconds,\nthe Kubelet will send a hard termination signal (SIGKILL) to the container and after cleanup,\nremove the pod from the API. In the presence of network partitions, this object may still\nexist after this timestamp, until an administrator or automated process can determine the\nresource is fully terminated.\nIf not set, graceful deletion of the object has not been requested.\n\nPopulated by the system when a graceful deletion is requested.\nRead-only.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional',
  ),
  'finalizers?': type('string[]').describe(
    'Must be empty before the object is deleted from the registry. Each entry\nis an identifier for the responsible component that will remove the entry\nfrom the list. If the deletionTimestamp of the object is non-nil, entries\nin this list can only be removed.\nFinalizers may be processed and removed in any order.  Order is NOT enforced\nbecause it introduces significant risk of stuck finalizers.\nfinalizers is a shared field, any actor with permission can reorder it.\nIf the finalizer list is processed in order, then this can lead to a situation\nin which the component responsible for the first finalizer in the list is\nwaiting for a signal (field value, external system, or other) produced by a\ncomponent responsible for a finalizer later in the list, resulting in a deadlock.\nWithout enforced ordering finalizers are free to order amongst themselves and\nare not vulnerable to ordering changes in the list.\n+optional\n+patchStrategy=merge\n+listType=set',
  ),
  'generateName?': type('string').describe(
    'GenerateName is an optional prefix, used by the server, to generate a unique\nname ONLY IF the Name field has not been provided.\nIf this field is used, the name returned to the client will be different\nthan the name passed. This value will also be combined with a unique suffix.\nThe provided value has the same validation rules as the Name field,\nand may be truncated by the length of the suffix required to make the value\nunique on the server.\n\nIf this field is specified and the generated name exists, the server will return a 409.\n\nApplied only if Name is not specified.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#idempotency\n+optional',
  ),
  'generation?': type('number.integer').describe(
    'A sequence number representing a specific generation of the desired state.\nPopulated by the system. Read-only.\n+optional',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Map of string keys and values that can be used to organize and categorize\n(scope and select) objects. May match selectors of replication controllers\nand services.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels\n+optional',
  ),
  'managedFields?': type(V1ManagedFieldsEntrySchema)
    .array()
    .describe(
      "ManagedFields maps workflow-id and version to the set of fields\nthat are managed by that workflow. This is mostly for internal\nhousekeeping, and users typically shouldn't need to set or\nunderstand this field. A workflow can be the user's name, a\ncontroller's name, or the name of a specific apply path like\n\"ci-cd\". The set of fields is always in the version that the\nworkflow used when modifying the object.\n\n+optional\n+listType=atomic",
    ),
  'name?': type('string').describe(
    'Name must be unique within a namespace. Is required when creating resources, although\nsome resources may allow a client to request the generation of an appropriate name\nautomatically. Name is primarily intended for creation idempotence and configuration\ndefinition.\nCannot be updated.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#names\n+optional',
  ),
  'namespace?': type('string').describe(
    'Namespace defines the space within which each name must be unique. An empty namespace is\nequivalent to the "default" namespace, but "default" is the canonical representation.\nNot all objects are required to be scoped to a namespace - the value of this field for\nthose objects will be empty.\n\nMust be a DNS_LABEL.\nCannot be updated.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces\n+optional',
  ),
  'ownerReferences?': type(V1OwnerReferenceSchema)
    .array()
    .describe(
      'List of objects depended by this object. If ALL objects in the list have\nbeen deleted, this object will be garbage collected. If this object is managed by a controller,\nthen an entry in this list will point to this controller, with the controller field set to true.\nThere cannot be more than one managing controller.\n+optional\n+patchMergeKey=uid\n+patchStrategy=merge\n+listType=map\n+listMapKey=uid',
    ),
  'resourceVersion?': type('string').describe(
    'An opaque value that represents the internal version of this object that can\nbe used by clients to determine when objects have changed. May be used for optimistic\nconcurrency, change detection, and the watch operation on a resource or set of resources.\nClients must treat these values as opaque and passed unmodified back to the server.\nThey may only be valid for a particular resource or set of resources.\n\nPopulated by the system.\nRead-only.\nValue must be treated as opaque by clients and .\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency\n+optional',
  ),
  'selfLink?': type('string').describe(
    'Deprecated: selfLink is a legacy read-only field that is no longer populated by the system.\n+optional',
  ),
  'uid?': type('string').describe(
    'UID is the unique in time and space value for this object. It is typically generated by\nthe server on successful creation of a resource and is not allowed to change on PUT\noperations.\n\nPopulated by the system.\nRead-only.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids\n+optional',
  ),
})

export type V1ObjectMeta = typeof V1ObjectMetaSchema.infer

export const V1FinalizerNameSchema = type("'kubernetes'")

export type V1FinalizerName = typeof V1FinalizerNameSchema.infer

export const V1NamespaceSpecSchema = type({
  'finalizers?': type(V1FinalizerNameSchema)
    .array()
    .describe(
      'Finalizers is an opaque list of values that must be empty to permanently remove object from storage.\nMore info: https://kubernetes.io/docs/tasks/administer-cluster/namespaces/\n+optional\n+listType=atomic',
    ),
})

export type V1NamespaceSpec = typeof V1NamespaceSpecSchema.infer

export const V1NamespaceConditionTypeSchema = type(
  "'NamespaceDeletionDiscoveryFailure' | 'NamespaceDeletionContentFailure' | 'NamespaceDeletionGroupVersionParsingFailure' | 'NamespaceContentRemaining' | 'NamespaceFinalizersRemaining'",
)

export type V1NamespaceConditionType = typeof V1NamespaceConditionTypeSchema.infer

export const V1NamespaceConditionSchema = type({
  'lastTransitionTime?': type('string').describe(
    'Last time the condition transitioned from one status to another.\n+optional',
  ),
  'message?': type('string').describe(
    'Human-readable message indicating details about last transition.\n+optional',
  ),
  'reason?': type('string').describe(
    "Unique, one-word, CamelCase reason for the condition's last transition.\n+optional",
  ),
  'status?': K8sIoApiCoreV1ConditionStatusSchema.describe(
    'Status of the condition, one of True, False, Unknown.',
  ),
  'type?': V1NamespaceConditionTypeSchema.describe('Type of namespace controller condition.'),
})

export type V1NamespaceCondition = typeof V1NamespaceConditionSchema.infer

export const V1NamespacePhaseSchema = type("'Active' | 'Terminating'")

export type V1NamespacePhase = typeof V1NamespacePhaseSchema.infer

export const V1NamespaceStatusSchema = type({
  'conditions?': type(V1NamespaceConditionSchema)
    .array()
    .describe(
      "Represents the latest available observations of a namespace's current state.\n+optional\n+patchMergeKey=type\n+patchStrategy=merge\n+listType=map\n+listMapKey=type",
    ),
  'phase?': V1NamespacePhaseSchema.describe(
    'Phase is the current lifecycle phase of the namespace.\nMore info: https://kubernetes.io/docs/tasks/administer-cluster/namespaces/\n+optional',
  ),
})

export type V1NamespaceStatus = typeof V1NamespaceStatusSchema.infer

export const KubernetesKubernetesCreateNamespaceResponseSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
  ),
  'metadata?': V1ObjectMetaSchema.describe(
    "Standard object's metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional",
  ),
  'spec?': V1NamespaceSpecSchema.describe(
    'Spec defines the behavior of the Namespace.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
  ),
  'status?': V1NamespaceStatusSchema.describe(
    'Status describes the current status of a Namespace.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
  ),
})

export type KubernetesKubernetesCreateNamespaceResponse =
  typeof KubernetesKubernetesCreateNamespaceResponseSchema.infer

export const V1LabelSelectorOperatorSchema = type("'In' | 'NotIn' | 'Exists' | 'DoesNotExist'")

export type V1LabelSelectorOperator = typeof V1LabelSelectorOperatorSchema.infer

export const V1LabelSelectorRequirementSchema = type({
  'key?': type('string').describe('key is the label key that the selector applies to.'),
  'operator?': V1LabelSelectorOperatorSchema.describe(
    "operator represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists and DoesNotExist.",
  ),
  'values?': type('string[]').describe(
    'values is an array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. This array is replaced during a strategic\nmerge patch.\n+optional\n+listType=atomic',
  ),
})

export type V1LabelSelectorRequirement = typeof V1LabelSelectorRequirementSchema.infer

export const V1LabelSelectorSchema = type({
  'matchExpressions?': type(V1LabelSelectorRequirementSchema)
    .array()
    .describe(
      'matchExpressions is a list of label selector requirements. The requirements are ANDed.\n+optional\n+listType=atomic',
    ),
  'matchLabels?': type({ '[string]': 'string' }).describe(
    'matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels\nmap is equivalent to an element of matchExpressions, whose key field is "key", the\noperator is "In", and the values array contains only "value". The requirements are ANDed.\n+optional',
  ),
})

export type V1LabelSelector = typeof V1LabelSelectorSchema.infer

export const V1RollingUpdateDeploymentSchema = type({
  'maxSurge?': IntstrIntOrStringSchema.describe(
    'The maximum number of pods that can be scheduled above the desired number of\npods.\nValue can be an absolute number (ex: 5) or a percentage of desired pods (ex: 10%).\nThis can not be 0 if MaxUnavailable is 0.\nAbsolute number is calculated from percentage by rounding up.\nDefaults to 25%.\nExample: when this is set to 30%, the new ReplicaSet can be scaled up immediately when\nthe rolling update starts, such that the total number of old and new pods do not exceed\n130% of desired pods. Once old pods have been killed,\nnew ReplicaSet can be scaled up further, ensuring that total number of pods running\nat any time during the update is at most 130% of desired pods.\n+optional',
  ),
  'maxUnavailable?': IntstrIntOrStringSchema.describe(
    'The maximum number of pods that can be unavailable during the update.\nValue can be an absolute number (ex: 5) or a percentage of desired pods (ex: 10%).\nAbsolute number is calculated from percentage by rounding down.\nThis can not be 0 if MaxSurge is 0.\nDefaults to 25%.\nExample: when this is set to 30%, the old ReplicaSet can be scaled down to 70% of desired pods\nimmediately when the rolling update starts. Once new pods are ready, old ReplicaSet\ncan be scaled down further, followed by scaling up the new ReplicaSet, ensuring\nthat the total number of pods available at all times during the update is at\nleast 70% of desired pods.\n+optional',
  ),
})

export type V1RollingUpdateDeployment = typeof V1RollingUpdateDeploymentSchema.infer

export const V1DeploymentStrategyTypeSchema = type("'Recreate' | 'RollingUpdate'")

export type V1DeploymentStrategyType = typeof V1DeploymentStrategyTypeSchema.infer

export const V1DeploymentStrategySchema = type({
  'rollingUpdate?': V1RollingUpdateDeploymentSchema.describe(
    'Rolling update config params. Present only if DeploymentStrategyType =\nRollingUpdate.\n---\nTODO: Update this to follow our convention for oneOf, whatever we decide it\nto be.\n+optional',
  ),
  'type?': V1DeploymentStrategyTypeSchema.describe(
    'Type of deployment. Can be "Recreate" or "RollingUpdate". Default is RollingUpdate.\n+optional',
  ),
})

export type V1DeploymentStrategy = typeof V1DeploymentStrategySchema.infer

export const V1NodeSelectorOperatorSchema = type(
  "'In' | 'NotIn' | 'Exists' | 'DoesNotExist' | 'Gt' | 'Lt'",
)

export type V1NodeSelectorOperator = typeof V1NodeSelectorOperatorSchema.infer

export const V1NodeSelectorRequirementSchema = type({
  'key?': type('string').describe('The label key that the selector applies to.'),
  'operator?': V1NodeSelectorOperatorSchema.describe(
    "Represents a key's relationship to a set of values.\nValid operators are In, NotIn, Exists, DoesNotExist. Gt, and Lt.",
  ),
  'values?': type('string[]').describe(
    'An array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty. If the operator is Gt or Lt, the values\narray must have a single element, which will be interpreted as an integer.\nThis array is replaced during a strategic merge patch.\n+optional\n+listType=atomic',
  ),
})

export type V1NodeSelectorRequirement = typeof V1NodeSelectorRequirementSchema.infer

export const V1NodeSelectorTermSchema = type({
  'matchExpressions?': type(V1NodeSelectorRequirementSchema)
    .array()
    .describe(
      "A list of node selector requirements by node's labels.\n+optional\n+listType=atomic",
    ),
  'matchFields?': type(V1NodeSelectorRequirementSchema)
    .array()
    .describe(
      "A list of node selector requirements by node's fields.\n+optional\n+listType=atomic",
    ),
})

export type V1NodeSelectorTerm = typeof V1NodeSelectorTermSchema.infer

export const V1PreferredSchedulingTermSchema = type({
  'preference?': V1NodeSelectorTermSchema.describe(
    'A node selector term, associated with the corresponding weight.',
  ),
  'weight?': type('number.integer').describe(
    'Weight associated with matching the corresponding nodeSelectorTerm, in the range 1-100.',
  ),
})

export type V1PreferredSchedulingTerm = typeof V1PreferredSchedulingTermSchema.infer

export const V1NodeSelectorSchema = type({
  'nodeSelectorTerms?': type(V1NodeSelectorTermSchema)
    .array()
    .describe('Required. A list of node selector terms. The terms are ORed.\n+listType=atomic'),
})

export type V1NodeSelector = typeof V1NodeSelectorSchema.infer

export const V1NodeAffinitySchema = type({
  'preferredDuringSchedulingIgnoredDuringExecution?': type(V1PreferredSchedulingTermSchema)
    .array()
    .describe(
      'The scheduler will prefer to schedule pods to nodes that satisfy\nthe affinity expressions specified by this field, but it may choose\na node that violates one or more of the expressions. The node that is\nmost preferred is the one with the greatest sum of weights, i.e.\nfor each node that meets all of the scheduling requirements (resource\nrequest, requiredDuringScheduling affinity expressions, etc.),\ncompute a sum by iterating through the elements of this field and adding\n"weight" to the sum if the node matches the corresponding matchExpressions; the\nnode(s) with the highest sum are the most preferred.\n+optional\n+listType=atomic',
    ),
  'requiredDuringSchedulingIgnoredDuringExecution?': V1NodeSelectorSchema.describe(
    'If the affinity requirements specified by this field are not met at\nscheduling time, the pod will not be scheduled onto the node.\nIf the affinity requirements specified by this field cease to be met\nat some point during pod execution (e.g. due to an update), the system\nmay or may not try to eventually evict the pod from its node.\n+optional',
  ),
})

export type V1NodeAffinity = typeof V1NodeAffinitySchema.infer

export const V1PodAffinityTermSchema = type({
  'labelSelector?': V1LabelSelectorSchema.describe(
    "A label query over a set of resources, in this case pods.\nIf it's null, this PodAffinityTerm matches with no Pods.\n+optional",
  ),
  'matchLabelKeys?': type('string[]').describe(
    "MatchLabelKeys is a set of pod label keys to select which pods will\nbe taken into consideration. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are merged with `labelSelector` as `key in (value)`\nto select the group of existing pods which pods will be taken into consideration\nfor the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming\npod labels will be ignored. The default value is empty.\nThe same key is forbidden to exist in both matchLabelKeys and labelSelector.\nAlso, matchLabelKeys cannot be set when labelSelector isn't set.\n\n+listType=atomic\n+optional",
  ),
  'mismatchLabelKeys?': type('string[]').describe(
    "MismatchLabelKeys is a set of pod label keys to select which pods will\nbe taken into consideration. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are merged with `labelSelector` as `key notin (value)`\nto select the group of existing pods which pods will be taken into consideration\nfor the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming\npod labels will be ignored. The default value is empty.\nThe same key is forbidden to exist in both mismatchLabelKeys and labelSelector.\nAlso, mismatchLabelKeys cannot be set when labelSelector isn't set.\n\n+listType=atomic\n+optional",
  ),
  'namespaceSelector?': V1LabelSelectorSchema.describe(
    'A label query over the set of namespaces that the term applies to.\nThe term is applied to the union of the namespaces selected by this field\nand the ones listed in the namespaces field.\nnull selector and null or empty namespaces list means "this pod\'s namespace".\nAn empty selector ({}) matches all namespaces.\n+optional',
  ),
  'namespaces?': type('string[]').describe(
    'namespaces specifies a static list of namespace names that the term applies to.\nThe term is applied to the union of the namespaces listed in this field\nand the ones selected by namespaceSelector.\nnull or empty namespaces list and null namespaceSelector means "this pod\'s namespace".\n+optional\n+listType=atomic',
  ),
  'topologyKey?': type('string').describe(
    'This pod should be co-located (affinity) or not co-located (anti-affinity) with the pods matching\nthe labelSelector in the specified namespaces, where co-located is defined as running on a node\nwhose value of the label with key topologyKey matches that of any node on which any of the\nselected pods is running.\nEmpty topologyKey is not allowed.',
  ),
})

export type V1PodAffinityTerm = typeof V1PodAffinityTermSchema.infer

export const V1WeightedPodAffinityTermSchema = type({
  'podAffinityTerm?': V1PodAffinityTermSchema.describe(
    'Required. A pod affinity term, associated with the corresponding weight.',
  ),
  'weight?': type('number.integer').describe(
    'weight associated with matching the corresponding podAffinityTerm,\nin the range 1-100.',
  ),
})

export type V1WeightedPodAffinityTerm = typeof V1WeightedPodAffinityTermSchema.infer

export const V1PodAffinitySchema = type({
  'preferredDuringSchedulingIgnoredDuringExecution?': type(V1WeightedPodAffinityTermSchema)
    .array()
    .describe(
      'The scheduler will prefer to schedule pods to nodes that satisfy\nthe affinity expressions specified by this field, but it may choose\na node that violates one or more of the expressions. The node that is\nmost preferred is the one with the greatest sum of weights, i.e.\nfor each node that meets all of the scheduling requirements (resource\nrequest, requiredDuringScheduling affinity expressions, etc.),\ncompute a sum by iterating through the elements of this field and adding\n"weight" to the sum if the node has pods which matches the corresponding podAffinityTerm; the\nnode(s) with the highest sum are the most preferred.\n+optional\n+listType=atomic',
    ),
  'requiredDuringSchedulingIgnoredDuringExecution?': type(V1PodAffinityTermSchema)
    .array()
    .describe(
      'If the affinity requirements specified by this field are not met at\nscheduling time, the pod will not be scheduled onto the node.\nIf the affinity requirements specified by this field cease to be met\nat some point during pod execution (e.g. due to a pod label update), the\nsystem may or may not try to eventually evict the pod from its node.\nWhen there are multiple elements, the lists of nodes corresponding to each\npodAffinityTerm are intersected, i.e. all terms must be satisfied.\n+optional\n+listType=atomic',
    ),
})

export type V1PodAffinity = typeof V1PodAffinitySchema.infer

export const V1PodAntiAffinitySchema = type({
  'preferredDuringSchedulingIgnoredDuringExecution?': type(V1WeightedPodAffinityTermSchema)
    .array()
    .describe(
      'The scheduler will prefer to schedule pods to nodes that satisfy\nthe anti-affinity expressions specified by this field, but it may choose\na node that violates one or more of the expressions. The node that is\nmost preferred is the one with the greatest sum of weights, i.e.\nfor each node that meets all of the scheduling requirements (resource\nrequest, requiredDuringScheduling anti-affinity expressions, etc.),\ncompute a sum by iterating through the elements of this field and subtracting\n"weight" from the sum if the node has pods which matches the corresponding podAffinityTerm; the\nnode(s) with the highest sum are the most preferred.\n+optional\n+listType=atomic',
    ),
  'requiredDuringSchedulingIgnoredDuringExecution?': type(V1PodAffinityTermSchema)
    .array()
    .describe(
      'If the anti-affinity requirements specified by this field are not met at\nscheduling time, the pod will not be scheduled onto the node.\nIf the anti-affinity requirements specified by this field cease to be met\nat some point during pod execution (e.g. due to a pod label update), the\nsystem may or may not try to eventually evict the pod from its node.\nWhen there are multiple elements, the lists of nodes corresponding to each\npodAffinityTerm are intersected, i.e. all terms must be satisfied.\n+optional\n+listType=atomic',
    ),
})

export type V1PodAntiAffinity = typeof V1PodAntiAffinitySchema.infer

export const V1AffinitySchema = type({
  'nodeAffinity?': V1NodeAffinitySchema.describe(
    'Describes node affinity scheduling rules for the pod.\n+optional',
  ),
  'podAffinity?': V1PodAffinitySchema.describe(
    'Describes pod affinity scheduling rules (e.g. co-locate this pod in the same node, zone, etc. as some other pod(s)).\n+optional',
  ),
  'podAntiAffinity?': V1PodAntiAffinitySchema.describe(
    'Describes pod anti-affinity scheduling rules (e.g. avoid putting this pod in the same node, zone, etc. as some other pod(s)).\n+optional',
  ),
})

export type V1Affinity = typeof V1AffinitySchema.infer

export const V1PodDNSConfigOptionSchema = type({
  'name?': type('string').describe("Name is this DNS resolver option's name.\nRequired."),
  'value?': type('string').describe("Value is this DNS resolver option's value.\n+optional"),
})

export type V1PodDNSConfigOption = typeof V1PodDNSConfigOptionSchema.infer

export const V1PodDNSConfigSchema = type({
  'nameservers?': type('string[]').describe(
    'A list of DNS name server IP addresses.\nThis will be appended to the base nameservers generated from DNSPolicy.\nDuplicated nameservers will be removed.\n+optional\n+listType=atomic',
  ),
  'options?': type(V1PodDNSConfigOptionSchema)
    .array()
    .describe(
      'A list of DNS resolver options.\nThis will be merged with the base options generated from DNSPolicy.\nDuplicated entries will be removed. Resolution options given in Options\nwill override those that appear in the base DNSPolicy.\n+optional\n+listType=atomic',
    ),
  'searches?': type('string[]').describe(
    'A list of DNS search domains for host-name lookup.\nThis will be appended to the base search paths generated from DNSPolicy.\nDuplicated search paths will be removed.\n+optional\n+listType=atomic',
  ),
})

export type V1PodDNSConfig = typeof V1PodDNSConfigSchema.infer

export const V1DNSPolicySchema = type(
  "'ClusterFirstWithHostNet' | 'ClusterFirst' | 'Default' | 'None'",
)

export type V1DNSPolicy = typeof V1DNSPolicySchema.infer

export const V1EphemeralContainerSchema = type({
  'args?': type('string[]').describe(
    'Arguments to the entrypoint.\nThe image\'s CMD is used if this is not provided.\nVariable references $(VAR_NAME) are expanded using the container\'s environment. If a variable\ncannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced\nto a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will\nproduce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless\nof whether the variable exists or not. Cannot be updated.\nMore info: https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#running-a-command-in-a-shell\n+optional\n+listType=atomic',
  ),
  'command?': type('string[]').describe(
    'Entrypoint array. Not executed within a shell.\nThe image\'s ENTRYPOINT is used if this is not provided.\nVariable references $(VAR_NAME) are expanded using the container\'s environment. If a variable\ncannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced\nto a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will\nproduce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless\nof whether the variable exists or not. Cannot be updated.\nMore info: https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#running-a-command-in-a-shell\n+optional\n+listType=atomic',
  ),
  'env?': type(V1EnvVarSchema)
    .array()
    .describe(
      'List of environment variables to set in the container.\nCannot be updated.\n+optional\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name',
    ),
  'envFrom?': type(V1EnvFromSourceSchema)
    .array()
    .describe(
      "List of sources to populate environment variables in the container.\nThe keys defined within a source may consist of any printable ASCII characters except '='.\nWhen a key exists in multiple\nsources, the value associated with the last source will take precedence.\nValues defined by an Env with a duplicate key will take precedence.\nCannot be updated.\n+optional\n+listType=atomic",
    ),
  'image?': type('string').describe(
    'Container image name.\nMore info: https://kubernetes.io/docs/concepts/containers/images',
  ),
  'imagePullPolicy?': V1PullPolicySchema.describe(
    'Image pull policy.\nOne of Always, Never, IfNotPresent.\nDefaults to Always if :latest tag is specified, or IfNotPresent otherwise.\nCannot be updated.\nMore info: https://kubernetes.io/docs/concepts/containers/images#updating-images\n+optional',
  ),
  'lifecycle?': V1LifecycleSchema.describe(
    'Lifecycle is not allowed for ephemeral containers.\n+optional',
  ),
  'livenessProbe?': V1ProbeSchema.describe(
    'Probes are not allowed for ephemeral containers.\n+optional',
  ),
  'name?': type('string').describe(
    'Name of the ephemeral container specified as a DNS_LABEL.\nThis name must be unique among all containers, init containers and ephemeral containers.',
  ),
  'ports?': type(V1ContainerPortSchema)
    .array()
    .describe(
      'Ports are not allowed for ephemeral containers.\n+optional\n+patchMergeKey=containerPort\n+patchStrategy=merge\n+listType=map\n+listMapKey=containerPort\n+listMapKey=protocol',
    ),
  'readinessProbe?': V1ProbeSchema.describe(
    'Probes are not allowed for ephemeral containers.\n+optional',
  ),
  'resizePolicy?': type(V1ContainerResizePolicySchema)
    .array()
    .describe(
      'Resources resize policy for the container.\n+featureGate=InPlacePodVerticalScaling\n+optional\n+listType=atomic',
    ),
  'resources?': V1ResourceRequirementsSchema.describe(
    'Resources are not allowed for ephemeral containers. Ephemeral containers use spare resources\nalready allocated to the pod.\n+optional',
  ),
  'restartPolicy?': V1ContainerRestartPolicySchema.describe(
    'Restart policy for the container to manage the restart behavior of each\ncontainer within a pod.\nYou cannot set this field on ephemeral containers.\n+optional',
  ),
  'restartPolicyRules?': type(V1ContainerRestartRuleSchema)
    .array()
    .describe(
      'Represents a list of rules to be checked to determine if the\ncontainer should be restarted on exit. You cannot set this field on\nephemeral containers.\n+featureGate=ContainerRestartRules\n+optional\n+listType=atomic',
    ),
  'securityContext?': V1SecurityContextSchema.describe(
    'Optional: SecurityContext defines the security options the ephemeral container should be run with.\nIf set, the fields of SecurityContext override the equivalent fields of PodSecurityContext.\n+optional',
  ),
  'startupProbe?': V1ProbeSchema.describe(
    'Probes are not allowed for ephemeral containers.\n+optional',
  ),
  'stdin?': type('boolean').describe(
    'Whether this container should allocate a buffer for stdin in the container runtime. If this\nis not set, reads from stdin in the container will always result in EOF.\nDefault is false.\n+optional',
  ),
  'stdinOnce?': type('boolean').describe(
    'Whether the container runtime should close the stdin channel after it has been opened by\na single attach. When stdin is true the stdin stream will remain open across multiple attach\nsessions. If stdinOnce is set to true, stdin is opened on container start, is empty until the\nfirst client attaches to stdin, and then remains open and accepts data until the client disconnects,\nat which time stdin is closed and remains closed until the container is restarted. If this\nflag is false, a container processes that reads from stdin will never receive an EOF.\nDefault is false\n+optional',
  ),
  'targetContainerName?': type('string').describe(
    'If set, the name of the container from PodSpec that this ephemeral container targets.\nThe ephemeral container will be run in the namespaces (IPC, PID, etc) of this container.\nIf not set then the ephemeral container uses the namespaces configured in the Pod spec.\n\nThe container runtime must implement support for this feature. If the runtime does not\nsupport namespace targeting then the result of setting this field is undefined.\n+optional',
  ),
  'terminationMessagePath?': type('string').describe(
    "Optional: Path at which the file to which the container's termination message\nwill be written is mounted into the container's filesystem.\nMessage written is intended to be brief final status, such as an assertion failure message.\nWill be truncated by the node if greater than 4096 bytes. The total message length across\nall containers will be limited to 12kb.\nDefaults to /dev/termination-log.\nCannot be updated.\n+optional",
  ),
  'terminationMessagePolicy?': V1TerminationMessagePolicySchema.describe(
    'Indicate how the termination message should be populated. File will use the contents of\nterminationMessagePath to populate the container status message on both success and failure.\nFallbackToLogsOnError will use the last chunk of container log output if the termination\nmessage file is empty and the container exited with an error.\nThe log output is limited to 2048 bytes or 80 lines, whichever is smaller.\nDefaults to File.\nCannot be updated.\n+optional',
  ),
  'tty?': type('boolean').describe(
    "Whether this container should allocate a TTY for itself, also requires 'stdin' to be true.\nDefault is false.\n+optional",
  ),
  'volumeDevices?': type(V1VolumeDeviceSchema)
    .array()
    .describe(
      'volumeDevices is the list of block devices to be used by the container.\n+patchMergeKey=devicePath\n+patchStrategy=merge\n+listType=map\n+listMapKey=devicePath\n+optional',
    ),
  'volumeMounts?': type(V1VolumeMountSchema)
    .array()
    .describe(
      "Pod volumes to mount into the container's filesystem. Subpath mounts are not allowed for ephemeral containers.\nCannot be updated.\n+optional\n+patchMergeKey=mountPath\n+patchStrategy=merge\n+listType=map\n+listMapKey=mountPath",
    ),
  'workingDir?': type('string').describe(
    "Container's working directory.\nIf not specified, the container runtime's default will be used, which\nmight be configured in the container image.\nCannot be updated.\n+optional",
  ),
})

export type V1EphemeralContainer = typeof V1EphemeralContainerSchema.infer

export const V1HostAliasSchema = type({
  'hostnames?': type('string[]').describe('Hostnames for the above IP address.\n+listType=atomic'),
  'ip?': type('string').describe('IP address of the host file entry.\n+required'),
})

export type V1HostAlias = typeof V1HostAliasSchema.infer

export const V1OSNameSchema = type("'linux' | 'windows'")

export type V1OSName = typeof V1OSNameSchema.infer

export const V1PodOSSchema = type({
  'name?': V1OSNameSchema.describe(
    'Name is the name of the operating system. The currently supported values are linux and windows.\nAdditional value may be defined in future and can be one of:\nhttps://github.com/opencontainers/runtime-spec/blob/master/config.md#platform-specific-configuration\nClients should expect to handle additional values and treat unrecognized values in this field as os: null',
  ),
})

export type V1PodOS = typeof V1PodOSSchema.infer

export const V1PreemptionPolicySchema = type("'PreemptLowerPriority' | 'Never'")

export type V1PreemptionPolicy = typeof V1PreemptionPolicySchema.infer

export const V1PodConditionTypeSchema = type(
  "'ContainersReady' | 'Initialized' | 'Ready' | 'PodScheduled' | 'DisruptionTarget' | 'PodReadyToStartContainers' | 'PodResizePending' | 'PodResizeInProgress' | 'AllContainersRestarting'",
)

export type V1PodConditionType = typeof V1PodConditionTypeSchema.infer

export const V1PodReadinessGateSchema = type({
  'conditionType?': V1PodConditionTypeSchema.describe(
    "ConditionType refers to a condition in the pod's condition list with matching type.",
  ),
})

export type V1PodReadinessGate = typeof V1PodReadinessGateSchema.infer

export const V1PodResourceClaimSchema = type({
  'name?': type('string').describe(
    'Name uniquely identifies this resource claim inside the pod.\nThis must be a DNS_LABEL.',
  ),
  'resourceClaimName?': type('string').describe(
    'ResourceClaimName is the name of a ResourceClaim object in the same\nnamespace as this pod.\n\nExactly one of ResourceClaimName and ResourceClaimTemplateName must\nbe set.',
  ),
  'resourceClaimTemplateName?': type('string').describe(
    'ResourceClaimTemplateName is the name of a ResourceClaimTemplate\nobject in the same namespace as this pod.\n\nThe template will be used to create a new ResourceClaim, which will\nbe bound to this pod. When this pod is deleted, the ResourceClaim\nwill also be deleted. The pod name and resource name, along with a\ngenerated component, will be used to form a unique name for the\nResourceClaim, which will be recorded in pod.status.resourceClaimStatuses.\n\nThis field is immutable and no changes will be made to the\ncorresponding ResourceClaim by the control plane after creating the\nResourceClaim.\n\nExactly one of ResourceClaimName and ResourceClaimTemplateName must\nbe set.',
  ),
})

export type V1PodResourceClaim = typeof V1PodResourceClaimSchema.infer

export const V1RestartPolicySchema = type("'Always' | 'OnFailure' | 'Never'")

export type V1RestartPolicy = typeof V1RestartPolicySchema.infer

export const V1PodSchedulingGateSchema = type({
  'name?': type('string').describe(
    'Name of the scheduling gate.\nEach scheduling gate must have a unique name field.',
  ),
})

export type V1PodSchedulingGate = typeof V1PodSchedulingGateSchema.infer

export const V1PodFSGroupChangePolicySchema = type("'OnRootMismatch' | 'Always'")

export type V1PodFSGroupChangePolicy = typeof V1PodFSGroupChangePolicySchema.infer

export const V1PodSELinuxChangePolicySchema = type("'Recursive' | 'MountOption'")

export type V1PodSELinuxChangePolicy = typeof V1PodSELinuxChangePolicySchema.infer

export const V1SupplementalGroupsPolicySchema = type("'Merge' | 'Strict'")

export type V1SupplementalGroupsPolicy = typeof V1SupplementalGroupsPolicySchema.infer

export const V1SysctlSchema = type({
  'name?': type('string').describe('Name of a property to set'),
  'value?': type('string').describe('Value of a property to set'),
})

export type V1Sysctl = typeof V1SysctlSchema.infer

export const V1PodSecurityContextSchema = type({
  'appArmorProfile?': V1AppArmorProfileSchema.describe(
    'appArmorProfile is the AppArmor options to use by the containers in this pod.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
  ),
  'fsGroup?': type('number.integer').describe(
    "A special supplemental group that applies to all containers in a pod.\nSome volume types allow the Kubelet to change the ownership of that volume\nto be owned by the pod:\n\n1. The owning GID will be the FSGroup\n2. The setgid bit is set (new files created in the volume will be owned by FSGroup)\n3. The permission bits are OR'd with rw-rw----\n\nIf unset, the Kubelet will not modify the ownership and permissions of any volume.\nNote that this field cannot be set when spec.os.name is windows.\n+optional",
  ),
  'fsGroupChangePolicy?': V1PodFSGroupChangePolicySchema.describe(
    'fsGroupChangePolicy defines behavior of changing ownership and permission of the volume\nbefore being exposed inside Pod. This field will only apply to\nvolume types which support fsGroup based ownership(and permissions).\nIt will have no effect on ephemeral volume types such as: secret, configmaps\nand emptydir.\nValid values are "OnRootMismatch" and "Always". If not specified, "Always" is used.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
  ),
  'runAsGroup?': type('number.integer').describe(
    'The GID to run the entrypoint of the container process.\nUses runtime default if unset.\nMay also be set in SecurityContext.  If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence\nfor that container.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
  ),
  'runAsNonRoot?': type('boolean').describe(
    'Indicates that the container must run as a non-root user.\nIf true, the Kubelet will validate the image at runtime to ensure that it\ndoes not run as UID 0 (root) and fail to start the container if it does.\nIf unset or false, no such validation will be performed.\nMay also be set in SecurityContext.  If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence.\n+optional',
  ),
  'runAsUser?': type('number.integer').describe(
    'The UID to run the entrypoint of the container process.\nDefaults to user specified in image metadata if unspecified.\nMay also be set in SecurityContext.  If set in both SecurityContext and\nPodSecurityContext, the value specified in SecurityContext takes precedence\nfor that container.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
  ),
  'seLinuxChangePolicy?': V1PodSELinuxChangePolicySchema.describe(
    'seLinuxChangePolicy defines how the container\'s SELinux label is applied to all volumes used by the Pod.\nIt has no effect on nodes that do not support SELinux or to volumes does not support SELinux.\nValid values are "MountOption" and "Recursive".\n\n"Recursive" means relabeling of all files on all Pod volumes by the container runtime.\nThis may be slow for large volumes, but allows mixing privileged and unprivileged Pods sharing the same volume on the same node.\n\n"MountOption" mounts all eligible Pod volumes with `-o context` mount option.\nThis requires all Pods that share the same volume to use the same SELinux label.\nIt is not possible to share the same volume among privileged and unprivileged Pods.\nEligible volumes are in-tree FibreChannel and iSCSI volumes, and all CSI volumes\nwhose CSI driver announces SELinux support by setting spec.seLinuxMount: true in their\nCSIDriver instance. Other volumes are always re-labelled recursively.\n"MountOption" value is allowed only when SELinuxMount feature gate is enabled.\n\nIf not specified and SELinuxMount feature gate is enabled, "MountOption" is used.\nIf not specified and SELinuxMount feature gate is disabled, "MountOption" is used for ReadWriteOncePod volumes\nand "Recursive" for all other volumes.\n\nThis field affects only Pods that have SELinux label set, either in PodSecurityContext or in SecurityContext of all containers.\n\nAll Pods that use the same volume should use the same seLinuxChangePolicy, otherwise some pods can get stuck in ContainerCreating state.\nNote that this field cannot be set when spec.os.name is windows.\n+featureGate=SELinuxChangePolicy\n+optional',
  ),
  'seLinuxOptions?': V1SELinuxOptionsSchema.describe(
    'The SELinux context to be applied to all containers.\nIf unspecified, the container runtime will allocate a random SELinux context for each\ncontainer.  May also be set in SecurityContext.  If set in\nboth SecurityContext and PodSecurityContext, the value specified in SecurityContext\ntakes precedence for that container.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
  ),
  'seccompProfile?': V1SeccompProfileSchema.describe(
    'The seccomp options to use by the containers in this pod.\nNote that this field cannot be set when spec.os.name is windows.\n+optional',
  ),
  'supplementalGroups?': type('number.integer[]').describe(
    "A list of groups applied to the first process run in each container, in\naddition to the container's primary GID and fsGroup (if specified).  If\nthe SupplementalGroupsPolicy feature is enabled, the\nsupplementalGroupsPolicy field determines whether these are in addition\nto or instead of any group memberships defined in the container image.\nIf unspecified, no additional groups are added, though group memberships\ndefined in the container image may still be used, depending on the\nsupplementalGroupsPolicy field.\nNote that this field cannot be set when spec.os.name is windows.\n+optional\n+listType=atomic",
  ),
  'supplementalGroupsPolicy?': V1SupplementalGroupsPolicySchema.describe(
    'Defines how supplemental groups of the first container processes are calculated.\nValid values are "Merge" and "Strict". If not specified, "Merge" is used.\n(Alpha) Using the field requires the SupplementalGroupsPolicy feature gate to be enabled\nand the container runtime must implement support for this feature.\nNote that this field cannot be set when spec.os.name is windows.\nTODO: update the default value to "Merge" when spec.os.name is not windows in v1.34\n+featureGate=SupplementalGroupsPolicy\n+optional',
  ),
  'sysctls?': type(V1SysctlSchema)
    .array()
    .describe(
      'Sysctls hold a list of namespaced sysctls used for the pod. Pods with unsupported\nsysctls (by the container runtime) might fail to launch.\nNote that this field cannot be set when spec.os.name is windows.\n+optional\n+listType=atomic',
    ),
  'windowsOptions?': V1WindowsSecurityContextOptionsSchema.describe(
    "The Windows specific settings applied to all containers.\nIf unspecified, the options within a container's SecurityContext will be used.\nIf set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence.\nNote that this field cannot be set when spec.os.name is linux.\n+optional",
  ),
})

export type V1PodSecurityContext = typeof V1PodSecurityContextSchema.infer

export const V1TaintEffectSchema = type("'NoSchedule' | 'PreferNoSchedule' | 'NoExecute'")

export type V1TaintEffect = typeof V1TaintEffectSchema.infer

export const V1TolerationOperatorSchema = type("'Exists' | 'Equal' | 'Lt' | 'Gt'")

export type V1TolerationOperator = typeof V1TolerationOperatorSchema.infer

export const V1TolerationSchema = type({
  'effect?': V1TaintEffectSchema.describe(
    'Effect indicates the taint effect to match. Empty means match all taint effects.\nWhen specified, allowed values are NoSchedule, PreferNoSchedule and NoExecute.\n+optional',
  ),
  'key?': type('string').describe(
    'Key is the taint key that the toleration applies to. Empty means match all taint keys.\nIf the key is empty, operator must be Exists; this combination means to match all values and all keys.\n+optional',
  ),
  'operator?': V1TolerationOperatorSchema.describe(
    "Operator represents a key's relationship to the value.\nValid operators are Exists, Equal, Lt, and Gt. Defaults to Equal.\nExists is equivalent to wildcard for value, so that a pod can\ntolerate all taints of a particular category.\nLt and Gt perform numeric comparisons (requires feature gate TaintTolerationComparisonOperators).\n+optional",
  ),
  'tolerationSeconds?': type('number.integer').describe(
    'TolerationSeconds represents the period of time the toleration (which must be\nof effect NoExecute, otherwise this field is ignored) tolerates the taint. By default,\nit is not set, which means tolerate the taint forever (do not evict). Zero and\nnegative values will be treated as 0 (evict immediately) by the system.\n+optional',
  ),
  'value?': type('string').describe(
    'Value is the taint value the toleration matches to.\nIf the operator is Exists, the value should be empty, otherwise just a regular string.\n+optional',
  ),
})

export type V1Toleration = typeof V1TolerationSchema.infer

export const V1NodeInclusionPolicySchema = type("'Ignore' | 'Honor'")

export type V1NodeInclusionPolicy = typeof V1NodeInclusionPolicySchema.infer

export const V1UnsatisfiableConstraintActionSchema = type("'DoNotSchedule' | 'ScheduleAnyway'")

export type V1UnsatisfiableConstraintAction = typeof V1UnsatisfiableConstraintActionSchema.infer

export const V1TopologySpreadConstraintSchema = type({
  'labelSelector?': V1LabelSelectorSchema.describe(
    'LabelSelector is used to find matching pods.\nPods that match this label selector are counted to determine the number of pods\nin their corresponding topology domain.\n+optional',
  ),
  'matchLabelKeys?': type('string[]').describe(
    "MatchLabelKeys is a set of pod label keys to select the pods over which\nspreading will be calculated. The keys are used to lookup values from the\nincoming pod labels, those key-value labels are ANDed with labelSelector\nto select the group of existing pods over which spreading will be calculated\nfor the incoming pod. The same key is forbidden to exist in both MatchLabelKeys and LabelSelector.\nMatchLabelKeys cannot be set when LabelSelector isn't set.\nKeys that don't exist in the incoming pod labels will\nbe ignored. A null or empty list means only match against labelSelector.\n\nThis is a beta field and requires the MatchLabelKeysInPodTopologySpread feature gate to be enabled (enabled by default).\n+listType=atomic\n+optional",
  ),
  'maxSkew?': type('number.integer').describe(
    "MaxSkew describes the degree to which pods may be unevenly distributed.\nWhen `whenUnsatisfiable=DoNotSchedule`, it is the maximum permitted difference\nbetween the number of matching pods in the target topology and the global minimum.\nThe global minimum is the minimum number of matching pods in an eligible domain\nor zero if the number of eligible domains is less than MinDomains.\nFor example, in a 3-zone cluster, MaxSkew is set to 1, and pods with the same\nlabelSelector spread as 2/2/1:\nIn this case, the global minimum is 1.\n+-------+-------+-------+\n| zone1 | zone2 | zone3 |\n+-------+-------+-------+\n|  P P  |  P P  |   P   |\n+-------+-------+-------+\n- if MaxSkew is 1, incoming pod can only be scheduled to zone3 to become 2/2/2;\nscheduling it onto zone1(zone2) would make the ActualSkew(3-1) on zone1(zone2)\nviolate MaxSkew(1).\n- if MaxSkew is 2, incoming pod can be scheduled onto any zone.\nWhen `whenUnsatisfiable=ScheduleAnyway`, it is used to give higher precedence\nto topologies that satisfy it.\nIt's a required field. Default value is 1 and 0 is not allowed.",
  ),
  'minDomains?': type('number.integer').describe(
    'MinDomains indicates a minimum number of eligible domains.\nWhen the number of eligible domains with matching topology keys is less than minDomains,\nPod Topology Spread treats "global minimum" as 0, and then the calculation of Skew is performed.\nAnd when the number of eligible domains with matching topology keys equals or greater than minDomains,\nthis value has no effect on scheduling.\nAs a result, when the number of eligible domains is less than minDomains,\nscheduler won\'t schedule more than maxSkew Pods to those domains.\nIf value is nil, the constraint behaves as if MinDomains is equal to 1.\nValid values are integers greater than 0.\nWhen value is not nil, WhenUnsatisfiable must be DoNotSchedule.\n\nFor example, in a 3-zone cluster, MaxSkew is set to 2, MinDomains is set to 5 and pods with the same\nlabelSelector spread as 2/2/2:\n+-------+-------+-------+\n| zone1 | zone2 | zone3 |\n+-------+-------+-------+\n|  P P  |  P P  |  P P  |\n+-------+-------+-------+\nThe number of domains is less than 5(MinDomains), so "global minimum" is treated as 0.\nIn this situation, new pod with the same labelSelector cannot be scheduled,\nbecause computed skew will be 3(3 - 0) if new Pod is scheduled to any of the three zones,\nit will violate MaxSkew.\n+optional',
  ),
  'nodeAffinityPolicy?': V1NodeInclusionPolicySchema.describe(
    "NodeAffinityPolicy indicates how we will treat Pod's nodeAffinity/nodeSelector\nwhen calculating pod topology spread skew. Options are:\n- Honor: only nodes matching nodeAffinity/nodeSelector are included in the calculations.\n- Ignore: nodeAffinity/nodeSelector are ignored. All nodes are included in the calculations.\n\nIf this value is nil, the behavior is equivalent to the Honor policy.\n+optional",
  ),
  'nodeTaintsPolicy?': V1NodeInclusionPolicySchema.describe(
    'NodeTaintsPolicy indicates how we will treat node taints when calculating\npod topology spread skew. Options are:\n- Honor: nodes without taints, along with tainted nodes for which the incoming pod\nhas a toleration, are included.\n- Ignore: node taints are ignored. All nodes are included.\n\nIf this value is nil, the behavior is equivalent to the Ignore policy.\n+optional',
  ),
  'topologyKey?': type('string').describe(
    'TopologyKey is the key of node labels. Nodes that have a label with this key\nand identical values are considered to be in the same topology.\nWe consider each <key, value> as a "bucket", and try to put balanced number\nof pods into each bucket.\nWe define a domain as a particular instance of a topology.\nAlso, we define an eligible domain as a domain whose nodes meet the requirements of\nnodeAffinityPolicy and nodeTaintsPolicy.\ne.g. If TopologyKey is "kubernetes.io/hostname", each Node is a domain of that topology.\nAnd, if TopologyKey is "topology.kubernetes.io/zone", each zone is a domain of that topology.\nIt\'s a required field.',
  ),
  'whenUnsatisfiable?': V1UnsatisfiableConstraintActionSchema.describe(
    'WhenUnsatisfiable indicates how to deal with a pod if it doesn\'t satisfy\nthe spread constraint.\n- DoNotSchedule (default) tells the scheduler not to schedule it.\n- ScheduleAnyway tells the scheduler to schedule the pod in any location,\n  but giving higher precedence to topologies that would help reduce the\n  skew.\nA constraint is considered "Unsatisfiable" for an incoming pod\nif and only if every possible node assignment for that pod would violate\n"MaxSkew" on some topology.\nFor example, in a 3-zone cluster, MaxSkew is set to 1, and pods with the same\nlabelSelector spread as 3/1/1:\n+-------+-------+-------+\n| zone1 | zone2 | zone3 |\n+-------+-------+-------+\n| P P P |   P   |   P   |\n+-------+-------+-------+\nIf WhenUnsatisfiable is set to DoNotSchedule, incoming pod can only be scheduled\nto zone2(zone3) to become 3/2/1(3/1/2) as ActualSkew(2-1) on zone2(zone3) satisfies\nMaxSkew(1). In other words, the cluster can still be imbalanced, but scheduler\nwon\'t make it *more* imbalanced.\nIt\'s a required field.',
  ),
})

export type V1TopologySpreadConstraint = typeof V1TopologySpreadConstraintSchema.infer

export const V1AWSElasticBlockStoreVolumeSourceSchema = type({
  'fsType?': type('string').describe(
    'fsType is the filesystem type of the volume that you want to mount.\nTip: Ensure that the filesystem type is supported by the host operating system.\nExamples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore\nTODO: how do we prevent errors in the filesystem from compromising the machine\n+optional',
  ),
  'partition?': type('number.integer').describe(
    'partition is the partition in the volume that you want to mount.\nIf omitted, the default is to mount by volume name.\nExamples: For volume /dev/sda1, you specify the partition as "1".\nSimilarly, the volume partition for /dev/sda is "0" (or you can leave the property empty).\n+optional',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly value true will force the readOnly setting in VolumeMounts.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore\n+optional',
  ),
  'volumeID?': type('string').describe(
    'volumeID is unique ID of the persistent disk resource in AWS (Amazon EBS volume).\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore',
  ),
})

export type V1AWSElasticBlockStoreVolumeSource =
  typeof V1AWSElasticBlockStoreVolumeSourceSchema.infer

export const V1AzureDataDiskCachingModeSchema = type("'None' | 'ReadOnly' | 'ReadWrite'")

export type V1AzureDataDiskCachingMode = typeof V1AzureDataDiskCachingModeSchema.infer

export const V1AzureDataDiskKindSchema = type("'Shared' | 'Dedicated' | 'Managed'")

export type V1AzureDataDiskKind = typeof V1AzureDataDiskKindSchema.infer

export const V1AzureDiskVolumeSourceSchema = type({
  'cachingMode?': V1AzureDataDiskCachingModeSchema.describe(
    'cachingMode is the Host Caching mode: None, Read Only, Read Write.\n+optional\n+default=ref(AzureDataDiskCachingReadWrite)',
  ),
  'diskName?': type('string').describe('diskName is the Name of the data disk in the blob storage'),
  'diskURI?': type('string').describe('diskURI is the URI of data disk in the blob storage'),
  'fsType?': type('string').describe(
    'fsType is Filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\n+optional\n+default="ext4"',
  ),
  'kind?': V1AzureDataDiskKindSchema.describe(
    'kind expected values are Shared: multiple blob disks per storage account  Dedicated: single blob disk per storage account  Managed: azure managed data disk (only in managed availability set). defaults to shared\n+default=ref(AzureSharedBlobDisk)',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly Defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\n+optional\n+default=false',
  ),
})

export type V1AzureDiskVolumeSource = typeof V1AzureDiskVolumeSourceSchema.infer

export const V1AzureFileVolumeSourceSchema = type({
  'readOnly?': type('boolean').describe(
    'readOnly defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\n+optional',
  ),
  'secretName?': type('string').describe(
    'secretName is the  name of secret that contains Azure Storage Account Name and Key',
  ),
  'shareName?': type('string').describe('shareName is the azure share Name'),
})

export type V1AzureFileVolumeSource = typeof V1AzureFileVolumeSourceSchema.infer

export const V1CephFSVolumeSourceSchema = type({
  'monitors?': type('string[]').describe(
    'monitors is Required: Monitors is a collection of Ceph monitors\nMore info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it\n+listType=atomic',
  ),
  'path?': type('string').describe(
    'path is Optional: Used as the mounted root, rather than the full Ceph tree, default is /\n+optional',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly is Optional: Defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\nMore info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it\n+optional',
  ),
  'secretFile?': type('string').describe(
    'secretFile is Optional: SecretFile is the path to key ring for User, default is /etc/ceph/user.secret\nMore info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it\n+optional',
  ),
  'secretRef?': K8sIoApiCoreV1LocalObjectReferenceSchema.describe(
    'secretRef is Optional: SecretRef is reference to the authentication secret for User, default is empty.\nMore info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it\n+optional',
  ),
  'user?': type('string').describe(
    'user is optional: User is the rados user name, default is admin\nMore info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it\n+optional',
  ),
})

export type V1CephFSVolumeSource = typeof V1CephFSVolumeSourceSchema.infer

export const V1CinderVolumeSourceSchema = type({
  'fsType?': type('string').describe(
    'fsType is the filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nExamples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\nMore info: https://examples.k8s.io/mysql-cinder-pd/README.md\n+optional',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\nMore info: https://examples.k8s.io/mysql-cinder-pd/README.md\n+optional',
  ),
  'secretRef?': K8sIoApiCoreV1LocalObjectReferenceSchema.describe(
    'secretRef is optional: points to a secret object containing parameters used to connect\nto OpenStack.\n+optional',
  ),
  'volumeID?': type('string').describe(
    'volumeID used to identify the volume in cinder.\nMore info: https://examples.k8s.io/mysql-cinder-pd/README.md',
  ),
})

export type V1CinderVolumeSource = typeof V1CinderVolumeSourceSchema.infer

export const V1KeyToPathSchema = type({
  'key?': type('string').describe('key is the key to project.'),
  'mode?': type('number.integer').describe(
    'mode is Optional: mode bits used to set permissions on this file.\nMust be an octal value between 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values for mode bits.\nIf not specified, the volume defaultMode will be used.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set.\n+optional',
  ),
  'path?': type('string').describe(
    "path is the relative path of the file to map the key to.\nMay not be an absolute path.\nMay not contain the path element '..'.\nMay not start with the string '..'.",
  ),
})

export type V1KeyToPath = typeof V1KeyToPathSchema.infer

export const V1ConfigMapVolumeSourceSchema = type({
  'defaultMode?': type('number.integer').describe(
    'defaultMode is optional: mode bits used to set permissions on created files by default.\nMust be an octal value between 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values for mode bits.\nDefaults to 0644.\nDirectories within the path are not affected by this setting.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set.\n+optional',
  ),
  'items?': type(V1KeyToPathSchema)
    .array()
    .describe(
      "items if unspecified, each key-value pair in the Data field of the referenced\nConfigMap will be projected into the volume as a file whose name is the\nkey and content is the value. If specified, the listed keys will be\nprojected into the specified paths, and unlisted keys will not be\npresent. If a key is specified which is not present in the ConfigMap,\nthe volume setup will error unless it is marked optional. Paths must be\nrelative and may not contain the '..' path or start with '..'.\n+optional\n+listType=atomic",
    ),
  'name?': type('string').describe(
    'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
  ),
  'optional?': type('boolean').describe(
    'optional specify whether the ConfigMap or its keys must be defined\n+optional',
  ),
})

export type V1ConfigMapVolumeSource = typeof V1ConfigMapVolumeSourceSchema.infer

export const V1CSIVolumeSourceSchema = type({
  'driver?': type('string').describe(
    'driver is the name of the CSI driver that handles this volume.\nConsult with your admin for the correct name as registered in the cluster.',
  ),
  'fsType?': type('string').describe(
    'fsType to mount. Ex. "ext4", "xfs", "ntfs".\nIf not provided, the empty value is passed to the associated CSI driver\nwhich will determine the default filesystem to apply.\n+optional',
  ),
  'nodePublishSecretRef?': K8sIoApiCoreV1LocalObjectReferenceSchema.describe(
    'nodePublishSecretRef is a reference to the secret object containing\nsensitive information to pass to the CSI driver to complete the CSI\nNodePublishVolume and NodeUnpublishVolume calls.\nThis field is optional, and  may be empty if no secret is required. If the\nsecret object contains more than one secret, all secret references are passed.\n+optional',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly specifies a read-only configuration for the volume.\nDefaults to false (read/write).\n+optional',
  ),
  'volumeAttributes?': type({ '[string]': 'string' }).describe(
    "volumeAttributes stores driver-specific properties that are passed to the CSI\ndriver. Consult your driver's documentation for supported values.\n+optional",
  ),
})

export type V1CSIVolumeSource = typeof V1CSIVolumeSourceSchema.infer

export const V1DownwardAPIVolumeFileSchema = type({
  'fieldRef?': V1ObjectFieldSelectorSchema.describe(
    'Required: Selects a field of the pod: only annotations, labels, name, namespace and uid are supported.\n+optional',
  ),
  'mode?': type('number.integer').describe(
    'Optional: mode bits used to set permissions on this file, must be an octal value\nbetween 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values for mode bits.\nIf not specified, the volume defaultMode will be used.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set.\n+optional',
  ),
  'path?': type('string').describe(
    "Required: Path is  the relative path name of the file to be created. Must not be absolute or contain the '..' path. Must be utf-8 encoded. The first item of the relative path must not start with '..'",
  ),
  'resourceFieldRef?': V1ResourceFieldSelectorSchema.describe(
    'Selects a resource of the container: only resources limits and requests\n(limits.cpu, limits.memory, requests.cpu and requests.memory) are currently supported.\n+optional',
  ),
})

export type V1DownwardAPIVolumeFile = typeof V1DownwardAPIVolumeFileSchema.infer

export const V1DownwardAPIVolumeSourceSchema = type({
  'defaultMode?': type('number.integer').describe(
    'Optional: mode bits to use on created files by default. Must be a\nOptional: mode bits used to set permissions on created files by default.\nMust be an octal value between 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values for mode bits.\nDefaults to 0644.\nDirectories within the path are not affected by this setting.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set.\n+optional',
  ),
  'items?': type(V1DownwardAPIVolumeFileSchema)
    .array()
    .describe('Items is a list of downward API volume file\n+optional\n+listType=atomic'),
})

export type V1DownwardAPIVolumeSource = typeof V1DownwardAPIVolumeSourceSchema.infer

export const V1StorageMediumSchema = type("'' | 'Memory' | 'HugePages' | 'HugePages-'")

export type V1StorageMedium = typeof V1StorageMediumSchema.infer

export const V1EmptyDirVolumeSourceSchema = type({
  'medium?': V1StorageMediumSchema.describe(
    'medium represents what type of storage medium should back this directory.\nThe default is "" which means to use the node\'s default medium.\nMust be an empty string (default) or Memory.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#emptydir\n+optional',
  ),
  'sizeLimit?': ResourceQuantitySchema.describe(
    'sizeLimit is the total amount of local storage required for this EmptyDir volume.\nThe size limit is also applicable for memory medium.\nThe maximum usage on memory medium EmptyDir would be the minimum value between\nthe SizeLimit specified here and the sum of memory limits of all containers in a pod.\nThe default is nil which means that the limit is undefined.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#emptydir\n+optional',
  ),
})

export type V1EmptyDirVolumeSource = typeof V1EmptyDirVolumeSourceSchema.infer

export const V1TypedLocalObjectReferenceSchema = type({
  'apiGroup?': type('string').describe(
    'APIGroup is the group for the resource being referenced.\nIf APIGroup is not specified, the specified Kind must be in the core API group.\nFor any other third-party types, APIGroup is required.\n+optional',
  ),
  'kind?': type('string').describe('Kind is the type of resource being referenced'),
  'name?': type('string').describe('Name is the name of resource being referenced'),
})

export type V1TypedLocalObjectReference = typeof V1TypedLocalObjectReferenceSchema.infer

export const V1TypedObjectReferenceSchema = type({
  'apiGroup?': type('string').describe(
    'APIGroup is the group for the resource being referenced.\nIf APIGroup is not specified, the specified Kind must be in the core API group.\nFor any other third-party types, APIGroup is required.\n+optional',
  ),
  'kind?': type('string').describe('Kind is the type of resource being referenced'),
  'name?': type('string').describe('Name is the name of resource being referenced'),
  'namespace?': type('string').describe(
    "Namespace is the namespace of resource being referenced\nNote that when a namespace is specified, a gateway.networking.k8s.io/ReferenceGrant object is required in the referent namespace to allow that namespace's owner to accept the reference. See the ReferenceGrant documentation for details.\n(Alpha) This field requires the CrossNamespaceVolumeDataSource feature gate to be enabled.\n+featureGate=CrossNamespaceVolumeDataSource\n+optional",
  ),
})

export type V1TypedObjectReference = typeof V1TypedObjectReferenceSchema.infer

export const V1VolumeResourceRequirementsSchema = type({
  'limits?': V1ResourceListSchema.describe(
    'Limits describes the maximum amount of compute resources allowed.\nMore info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/\n+optional',
  ),
  'requests?': V1ResourceListSchema.describe(
    'Requests describes the minimum amount of compute resources required.\nIf Requests is omitted for a container, it defaults to Limits if that is explicitly specified,\notherwise to an implementation-defined value. Requests cannot exceed Limits.\nMore info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/\n+optional',
  ),
})

export type V1VolumeResourceRequirements = typeof V1VolumeResourceRequirementsSchema.infer

export const V1PersistentVolumeClaimSpecSchema = type({
  'accessModes?': type(V1PersistentVolumeAccessModeSchema)
    .array()
    .describe(
      'accessModes contains the desired access modes the volume should have.\nMore info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#access-modes-1\n+optional\n+listType=atomic',
    ),
  'dataSource?': V1TypedLocalObjectReferenceSchema.describe(
    'dataSource field can be used to specify either:\n* An existing VolumeSnapshot object (snapshot.storage.k8s.io/VolumeSnapshot)\n* An existing PVC (PersistentVolumeClaim)\nIf the provisioner or an external controller can support the specified data source,\nit will create a new volume based on the contents of the specified data source.\nWhen the AnyVolumeDataSource feature gate is enabled, dataSource contents will be copied to dataSourceRef,\nand dataSourceRef contents will be copied to dataSource when dataSourceRef.namespace is not specified.\nIf the namespace is specified, then dataSourceRef will not be copied to dataSource.\n+optional',
  ),
  'dataSourceRef?': V1TypedObjectReferenceSchema.describe(
    "dataSourceRef specifies the object from which to populate the volume with data, if a non-empty\nvolume is desired. This may be any object from a non-empty API group (non\ncore object) or a PersistentVolumeClaim object.\nWhen this field is specified, volume binding will only succeed if the type of\nthe specified object matches some installed volume populator or dynamic\nprovisioner.\nThis field will replace the functionality of the dataSource field and as such\nif both fields are non-empty, they must have the same value. For backwards\ncompatibility, when namespace isn't specified in dataSourceRef,\nboth fields (dataSource and dataSourceRef) will be set to the same\nvalue automatically if one of them is empty and the other is non-empty.\nWhen namespace is specified in dataSourceRef,\ndataSource isn't set to the same value and must be empty.\nThere are three important differences between dataSource and dataSourceRef:\n* While dataSource only allows two specific types of objects, dataSourceRef\n  allows any non-core object, as well as PersistentVolumeClaim objects.\n* While dataSource ignores disallowed values (dropping them), dataSourceRef\n  preserves all values, and generates an error if a disallowed value is\n  specified.\n* While dataSource only allows local objects, dataSourceRef allows objects\n  in any namespaces.\n(Beta) Using this field requires the AnyVolumeDataSource feature gate to be enabled.\n(Alpha) Using the namespace field of dataSourceRef requires the CrossNamespaceVolumeDataSource feature gate to be enabled.\n+optional",
  ),
  'resources?': V1VolumeResourceRequirementsSchema.describe(
    'resources represents the minimum resources the volume should have.\nUsers are allowed to specify resource requirements\nthat are lower than previous value but must still be higher than capacity recorded in the\nstatus field of the claim.\nMore info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#resources\n+optional',
  ),
  'selector?': V1LabelSelectorSchema.describe(
    'selector is a label query over volumes to consider for binding.\n+optional',
  ),
  'storageClassName?': type('string').describe(
    'storageClassName is the name of the StorageClass required by the claim.\nMore info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#class-1\n+optional',
  ),
  'volumeAttributesClassName?': type('string').describe(
    'volumeAttributesClassName may be used to set the VolumeAttributesClass used by this claim.\nIf specified, the CSI driver will create or update the volume with the attributes defined\nin the corresponding VolumeAttributesClass. This has a different purpose than storageClassName,\nit can be changed after the claim is created. An empty string or nil value indicates that no\nVolumeAttributesClass will be applied to the claim. If the claim enters an Infeasible error state,\nthis field can be reset to its previous value (including nil) to cancel the modification.\nIf the resource referred to by volumeAttributesClass does not exist, this PersistentVolumeClaim will be\nset to a Pending state, as reflected by the modifyVolumeStatus field, until such as a resource\nexists.\nMore info: https://kubernetes.io/docs/concepts/storage/volume-attributes-classes/\n+featureGate=VolumeAttributesClass\n+optional',
  ),
  'volumeMode?': V1PersistentVolumeModeSchema.describe(
    'volumeMode defines what type of volume is required by the claim.\nValue of Filesystem is implied when not included in claim spec.\n+optional',
  ),
  'volumeName?': type('string').describe(
    'volumeName is the binding reference to the PersistentVolume backing this claim.\n+optional',
  ),
})

export type V1PersistentVolumeClaimSpec = typeof V1PersistentVolumeClaimSpecSchema.infer

export const V1PersistentVolumeClaimTemplateSchema = type({
  'metadata?': V1ObjectMetaSchema.describe(
    'May contain labels and annotations that will be copied into the PVC\nwhen creating it. No other fields are allowed and will be rejected during\nvalidation.\n\n+optional',
  ),
  'spec?': V1PersistentVolumeClaimSpecSchema.describe(
    'The specification for the PersistentVolumeClaim. The entire content is\ncopied unchanged into the PVC that gets created from this\ntemplate. The same fields as in a PersistentVolumeClaim\nare also valid here.',
  ),
})

export type V1PersistentVolumeClaimTemplate = typeof V1PersistentVolumeClaimTemplateSchema.infer

export const V1EphemeralVolumeSourceSchema = type({
  'volumeClaimTemplate?': V1PersistentVolumeClaimTemplateSchema.describe(
    'Will be used to create a stand-alone PVC to provision the volume.\nThe pod in which this EphemeralVolumeSource is embedded will be the\nowner of the PVC, i.e. the PVC will be deleted together with the\npod.  The name of the PVC will be `<pod name>-<volume name>` where\n`<volume name>` is the name from the `PodSpec.Volumes` array\nentry. Pod validation will reject the pod if the concatenated name\nis not valid for a PVC (for example, too long).\n\nAn existing PVC with that name that is not owned by the pod\nwill *not* be used for the pod to avoid using an unrelated\nvolume by mistake. Starting the pod is then blocked until\nthe unrelated PVC is removed. If such a pre-created PVC is\nmeant to be used by the pod, the PVC has to updated with an\nowner reference to the pod once the pod exists. Normally\nthis should not be necessary, but it may be useful when\nmanually reconstructing a broken cluster.\n\nThis field is read-only and no changes will be made by Kubernetes\nto the PVC after it has been created.\n\nRequired, must not be nil.',
  ),
})

export type V1EphemeralVolumeSource = typeof V1EphemeralVolumeSourceSchema.infer

export const V1FCVolumeSourceSchema = type({
  'fsType?': type('string').describe(
    'fsType is the filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\nTODO: how do we prevent errors in the filesystem from compromising the machine\n+optional',
  ),
  'lun?': type('number.integer').describe('lun is Optional: FC target lun number\n+optional'),
  'readOnly?': type('boolean').describe(
    'readOnly is Optional: Defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\n+optional',
  ),
  'targetWWNs?': type('string[]').describe(
    'targetWWNs is Optional: FC target worldwide names (WWNs)\n+optional\n+listType=atomic',
  ),
  'wwids?': type('string[]').describe(
    'wwids Optional: FC volume world wide identifiers (wwids)\nEither wwids or combination of targetWWNs and lun must be set, but not both simultaneously.\n+optional\n+listType=atomic',
  ),
})

export type V1FCVolumeSource = typeof V1FCVolumeSourceSchema.infer

export const V1FlexVolumeSourceSchema = type({
  'driver?': type('string').describe('driver is the name of the driver to use for this volume.'),
  'fsType?': type('string').describe(
    'fsType is the filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs". The default filesystem depends on FlexVolume script.\n+optional',
  ),
  'options?': type({ '[string]': 'string' }).describe(
    'options is Optional: this field holds extra command options if any.\n+optional',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly is Optional: defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\n+optional',
  ),
  'secretRef?': K8sIoApiCoreV1LocalObjectReferenceSchema.describe(
    'secretRef is Optional: secretRef is reference to the secret object containing\nsensitive information to pass to the plugin scripts. This may be\nempty if no secret object is specified. If the secret object\ncontains more than one secret, all secrets are passed to the plugin\nscripts.\n+optional',
  ),
})

export type V1FlexVolumeSource = typeof V1FlexVolumeSourceSchema.infer

export const V1FlockerVolumeSourceSchema = type({
  'datasetName?': type('string').describe(
    'datasetName is Name of the dataset stored as metadata -> name on the dataset for Flocker\nshould be considered as deprecated\n+optional',
  ),
  'datasetUUID?': type('string').describe(
    'datasetUUID is the UUID of the dataset. This is unique identifier of a Flocker dataset\n+optional',
  ),
})

export type V1FlockerVolumeSource = typeof V1FlockerVolumeSourceSchema.infer

export const V1GCEPersistentDiskVolumeSourceSchema = type({
  'fsType?': type('string').describe(
    'fsType is filesystem type of the volume that you want to mount.\nTip: Ensure that the filesystem type is supported by the host operating system.\nExamples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk\nTODO: how do we prevent errors in the filesystem from compromising the machine\n+optional',
  ),
  'partition?': type('number.integer').describe(
    'partition is the partition in the volume that you want to mount.\nIf omitted, the default is to mount by volume name.\nExamples: For volume /dev/sda1, you specify the partition as "1".\nSimilarly, the volume partition for /dev/sda is "0" (or you can leave the property empty).\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk\n+optional',
  ),
  'pdName?': type('string').describe(
    'pdName is unique name of the PD resource in GCE. Used to identify the disk in GCE.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly here will force the ReadOnly setting in VolumeMounts.\nDefaults to false.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk\n+optional',
  ),
})

export type V1GCEPersistentDiskVolumeSource = typeof V1GCEPersistentDiskVolumeSourceSchema.infer

export const V1GitRepoVolumeSourceSchema = type({
  'directory?': type('string').describe(
    "directory is the target directory name.\nMust not contain or start with '..'.  If '.' is supplied, the volume directory will be the\ngit repository.  Otherwise, if specified, the volume will contain the git repository in\nthe subdirectory with the given name.\n+optional",
  ),
  'repository?': type('string').describe('repository is the URL'),
  'revision?': type('string').describe(
    'revision is the commit hash for the specified revision.\n+optional',
  ),
})

export type V1GitRepoVolumeSource = typeof V1GitRepoVolumeSourceSchema.infer

export const V1GlusterfsVolumeSourceSchema = type({
  'endpoints?': type('string').describe(
    'endpoints is the endpoint name that details Glusterfs topology.',
  ),
  'path?': type('string').describe(
    'path is the Glusterfs volume path.\nMore info: https://examples.k8s.io/volumes/glusterfs/README.md#create-a-pod',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly here will force the Glusterfs volume to be mounted with read-only permissions.\nDefaults to false.\nMore info: https://examples.k8s.io/volumes/glusterfs/README.md#create-a-pod\n+optional',
  ),
})

export type V1GlusterfsVolumeSource = typeof V1GlusterfsVolumeSourceSchema.infer

export const V1HostPathTypeSchema = type(
  "'' | 'DirectoryOrCreate' | 'Directory' | 'FileOrCreate' | 'File' | 'Socket' | 'CharDevice' | 'BlockDevice'",
)

export type V1HostPathType = typeof V1HostPathTypeSchema.infer

export const V1HostPathVolumeSourceSchema = type({
  'path?': type('string').describe(
    'path of the directory on the host.\nIf the path is a symlink, it will follow the link to the real path.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#hostpath',
  ),
  'type?': V1HostPathTypeSchema.describe(
    'type for HostPath Volume\nDefaults to ""\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#hostpath\n+optional',
  ),
})

export type V1HostPathVolumeSource = typeof V1HostPathVolumeSourceSchema.infer

export const V1ImageVolumeSourceSchema = type({
  'pullPolicy?': V1PullPolicySchema.describe(
    "Policy for pulling OCI objects. Possible values are:\nAlways: the kubelet always attempts to pull the reference. Container creation will fail If the pull fails.\nNever: the kubelet never pulls the reference and only uses a local image or artifact. Container creation will fail if the reference isn't present.\nIfNotPresent: the kubelet pulls if the reference isn't already present on disk. Container creation will fail if the reference isn't present and the pull fails.\nDefaults to Always if :latest tag is specified, or IfNotPresent otherwise.\n+optional",
  ),
  'reference?': type('string').describe(
    'Required: Image or artifact reference to be used.\nBehaves in the same way as pod.spec.containers[*].image.\nPull secrets will be assembled in the same way as for the container image by looking up node credentials, SA image pull secrets, and pod spec image pull secrets.\nMore info: https://kubernetes.io/docs/concepts/containers/images\nThis field is optional to allow higher level config management to default or override\ncontainer images in workload controllers like Deployments and StatefulSets.\n+optional',
  ),
})

export type V1ImageVolumeSource = typeof V1ImageVolumeSourceSchema.infer

export const V1ISCSIVolumeSourceSchema = type({
  'chapAuthDiscovery?': type('boolean').describe(
    'chapAuthDiscovery defines whether support iSCSI Discovery CHAP authentication\n+optional',
  ),
  'chapAuthSession?': type('boolean').describe(
    'chapAuthSession defines whether support iSCSI Session CHAP authentication\n+optional',
  ),
  'fsType?': type('string').describe(
    'fsType is the filesystem type of the volume that you want to mount.\nTip: Ensure that the filesystem type is supported by the host operating system.\nExamples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#iscsi\nTODO: how do we prevent errors in the filesystem from compromising the machine\n+optional',
  ),
  'initiatorName?': type('string').describe(
    'initiatorName is the custom iSCSI Initiator Name.\nIf initiatorName is specified with iscsiInterface simultaneously, new iSCSI interface\n<target portal>:<volume name> will be created for the connection.\n+optional',
  ),
  'iqn?': type('string').describe('iqn is the target iSCSI Qualified Name.'),
  'iscsiInterface?': type('string').describe(
    'iscsiInterface is the interface Name that uses an iSCSI transport.\nDefaults to \'default\' (tcp).\n+optional\n+default="default"',
  ),
  'lun?': type('number.integer').describe('lun represents iSCSI Target Lun number.'),
  'portals?': type('string[]').describe(
    'portals is the iSCSI Target Portal List. The portal is either an IP or ip_addr:port if the port\nis other than default (typically TCP ports 860 and 3260).\n+optional\n+listType=atomic',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly here will force the ReadOnly setting in VolumeMounts.\nDefaults to false.\n+optional',
  ),
  'secretRef?': K8sIoApiCoreV1LocalObjectReferenceSchema.describe(
    'secretRef is the CHAP Secret for iSCSI target and initiator authentication\n+optional',
  ),
  'targetPortal?': type('string').describe(
    'targetPortal is iSCSI Target Portal. The Portal is either an IP or ip_addr:port if the port\nis other than default (typically TCP ports 860 and 3260).',
  ),
})

export type V1ISCSIVolumeSource = typeof V1ISCSIVolumeSourceSchema.infer

export const V1NFSVolumeSourceSchema = type({
  'path?': type('string').describe(
    'path that is exported by the NFS server.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#nfs',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly here will force the NFS export to be mounted with read-only permissions.\nDefaults to false.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#nfs\n+optional',
  ),
  'server?': type('string').describe(
    'server is the hostname or IP address of the NFS server.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#nfs',
  ),
})

export type V1NFSVolumeSource = typeof V1NFSVolumeSourceSchema.infer

export const V1PersistentVolumeClaimVolumeSourceSchema = type({
  'claimName?': type('string').describe(
    'claimName is the name of a PersistentVolumeClaim in the same namespace as the pod using this volume.\nMore info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#persistentvolumeclaims',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly Will force the ReadOnly setting in VolumeMounts.\nDefault false.\n+optional',
  ),
})

export type V1PersistentVolumeClaimVolumeSource =
  typeof V1PersistentVolumeClaimVolumeSourceSchema.infer

export const V1PhotonPersistentDiskVolumeSourceSchema = type({
  'fsType?': type('string').describe(
    'fsType is the filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.',
  ),
  'pdID?': type('string').describe(
    'pdID is the ID that identifies Photon Controller persistent disk',
  ),
})

export type V1PhotonPersistentDiskVolumeSource =
  typeof V1PhotonPersistentDiskVolumeSourceSchema.infer

export const V1PortworxVolumeSourceSchema = type({
  'fsType?': type('string').describe(
    'fSType represents the filesystem type to mount\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs". Implicitly inferred to be "ext4" if unspecified.',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\n+optional',
  ),
  'volumeID?': type('string').describe('volumeID uniquely identifies a Portworx volume'),
})

export type V1PortworxVolumeSource = typeof V1PortworxVolumeSourceSchema.infer

export const V1ClusterTrustBundleProjectionSchema = type({
  'labelSelector?': V1LabelSelectorSchema.describe(
    'Select all ClusterTrustBundles that match this label selector.  Only has\neffect if signerName is set.  Mutually-exclusive with name.  If unset,\ninterpreted as "match nothing".  If set but empty, interpreted as "match\neverything".\n+optional',
  ),
  'name?': type('string').describe(
    'Select a single ClusterTrustBundle by object name.  Mutually-exclusive\nwith signerName and labelSelector.\n+optional',
  ),
  'optional?': type('boolean').describe(
    "If true, don't block pod startup if the referenced ClusterTrustBundle(s)\naren't available.  If using name, then the named ClusterTrustBundle is\nallowed not to exist.  If using signerName, then the combination of\nsignerName and labelSelector is allowed to match zero\nClusterTrustBundles.\n+optional",
  ),
  'path?': type('string').describe('Relative path from the volume root to write the bundle.'),
  'signerName?': type('string').describe(
    'Select all ClusterTrustBundles that match this signer name.\nMutually-exclusive with name.  The contents of all selected\nClusterTrustBundles will be unified and deduplicated.\n+optional',
  ),
})

export type V1ClusterTrustBundleProjection = typeof V1ClusterTrustBundleProjectionSchema.infer

export const V1ConfigMapProjectionSchema = type({
  'items?': type(V1KeyToPathSchema)
    .array()
    .describe(
      "items if unspecified, each key-value pair in the Data field of the referenced\nConfigMap will be projected into the volume as a file whose name is the\nkey and content is the value. If specified, the listed keys will be\nprojected into the specified paths, and unlisted keys will not be\npresent. If a key is specified which is not present in the ConfigMap,\nthe volume setup will error unless it is marked optional. Paths must be\nrelative and may not contain the '..' path or start with '..'.\n+optional\n+listType=atomic",
    ),
  'name?': type('string').describe(
    'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
  ),
  'optional?': type('boolean').describe(
    'optional specify whether the ConfigMap or its keys must be defined\n+optional',
  ),
})

export type V1ConfigMapProjection = typeof V1ConfigMapProjectionSchema.infer

export const V1DownwardAPIProjectionSchema = type({
  'items?': type(V1DownwardAPIVolumeFileSchema)
    .array()
    .describe('Items is a list of DownwardAPIVolume file\n+optional\n+listType=atomic'),
})

export type V1DownwardAPIProjection = typeof V1DownwardAPIProjectionSchema.infer

export const V1PodCertificateProjectionSchema = type({
  'certificateChainPath?': type('string').describe(
    'Write the certificate chain at this path in the projected volume.\n\nMost applications should use credentialBundlePath.  When using keyPath\nand certificateChainPath, your application needs to check that the key\nand leaf certificate are consistent, because it is possible to read the\nfiles mid-rotation.\n\n+optional',
  ),
  'credentialBundlePath?': type('string').describe(
    "Write the credential bundle at this path in the projected volume.\n\nThe credential bundle is a single file that contains multiple PEM blocks.\nThe first PEM block is a PRIVATE KEY block, containing a PKCS#8 private\nkey.\n\nThe remaining blocks are CERTIFICATE blocks, containing the issued\ncertificate chain from the signer (leaf and any intermediates).\n\nUsing credentialBundlePath lets your Pod's application code make a single\natomic read that retrieves a consistent key and certificate chain.  If you\nproject them to separate files, your application code will need to\nadditionally check that the leaf certificate was issued to the key.\n\n+optional",
  ),
  'keyPath?': type('string').describe(
    'Write the key at this path in the projected volume.\n\nMost applications should use credentialBundlePath.  When using keyPath\nand certificateChainPath, your application needs to check that the key\nand leaf certificate are consistent, because it is possible to read the\nfiles mid-rotation.\n\n+optional',
  ),
  'keyType?': type('string').describe(
    'The type of keypair Kubelet will generate for the pod.\n\nValid values are "RSA3072", "RSA4096", "ECDSAP256", "ECDSAP384",\n"ECDSAP521", and "ED25519".\n\n+required',
  ),
  'maxExpirationSeconds?': type('number.integer').describe(
    'maxExpirationSeconds is the maximum lifetime permitted for the\ncertificate.\n\nKubelet copies this value verbatim into the PodCertificateRequests it\ngenerates for this projection.\n\nIf omitted, kube-apiserver will set it to 86400(24 hours). kube-apiserver\nwill reject values shorter than 3600 (1 hour).  The maximum allowable\nvalue is 7862400 (91 days).\n\nThe signer implementation is then free to issue a certificate with any\nlifetime *shorter* than MaxExpirationSeconds, but no shorter than 3600\nseconds (1 hour).  This constraint is enforced by kube-apiserver.\n`kubernetes.io` signers will never issue certificates with a lifetime\nlonger than 24 hours.\n\n+optional',
  ),
  'signerName?': type('string').describe(
    "Kubelet's generated CSRs will be addressed to this signer.\n\n+required",
  ),
  'userAnnotations?': type({ '[string]': 'string' }).describe(
    'userAnnotations allow pod authors to pass additional information to\nthe signer implementation.  Kubernetes does not restrict or validate this\nmetadata in any way.\n\nThese values are copied verbatim into the `spec.unverifiedUserAnnotations` field of\nthe PodCertificateRequest objects that Kubelet creates.\n\nEntries are subject to the same validation as object metadata annotations,\nwith the addition that all keys must be domain-prefixed. No restrictions\nare placed on values, except an overall size limitation on the entire field.\n\nSigners should document the keys and values they support. Signers should\ndeny requests that contain keys they do not recognize.',
  ),
})

export type V1PodCertificateProjection = typeof V1PodCertificateProjectionSchema.infer

export const V1SecretProjectionSchema = type({
  'items?': type(V1KeyToPathSchema)
    .array()
    .describe(
      "items if unspecified, each key-value pair in the Data field of the referenced\nSecret will be projected into the volume as a file whose name is the\nkey and content is the value. If specified, the listed keys will be\nprojected into the specified paths, and unlisted keys will not be\npresent. If a key is specified which is not present in the Secret,\nthe volume setup will error unless it is marked optional. Paths must be\nrelative and may not contain the '..' path or start with '..'.\n+optional\n+listType=atomic",
    ),
  'name?': type('string').describe(
    'Name of the referent.\nThis field is effectively required, but due to backwards compatibility is\nallowed to be empty. Instances of this type with an empty value here are\nalmost certainly wrong.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names\n+optional\n+default=""\n+kubebuilder:default=""\nTODO: Drop `kubebuilder:default` when controller-gen doesn\'t need it https://github.com/kubernetes-sigs/kubebuilder/issues/3896.',
  ),
  'optional?': type('boolean').describe(
    'optional field specify whether the Secret or its key must be defined\n+optional',
  ),
})

export type V1SecretProjection = typeof V1SecretProjectionSchema.infer

export const V1ServiceAccountTokenProjectionSchema = type({
  'audience?': type('string').describe(
    'audience is the intended audience of the token. A recipient of a token\nmust identify itself with an identifier specified in the audience of the\ntoken, and otherwise should reject the token. The audience defaults to the\nidentifier of the apiserver.\n+optional',
  ),
  'expirationSeconds?': type('number.integer').describe(
    'expirationSeconds is the requested duration of validity of the service\naccount token. As the token approaches expiration, the kubelet volume\nplugin will proactively rotate the service account token. The kubelet will\nstart trying to rotate the token if the token is older than 80 percent of\nits time to live or if the token is older than 24 hours.Defaults to 1 hour\nand must be at least 10 minutes.\n+optional',
  ),
  'path?': type('string').describe(
    'path is the path relative to the mount point of the file to project the\ntoken into.',
  ),
})

export type V1ServiceAccountTokenProjection = typeof V1ServiceAccountTokenProjectionSchema.infer

export const V1VolumeProjectionSchema = type({
  'clusterTrustBundle?': V1ClusterTrustBundleProjectionSchema.describe(
    'ClusterTrustBundle allows a pod to access the `.spec.trustBundle` field\nof ClusterTrustBundle objects in an auto-updating file.\n\nAlpha, gated by the ClusterTrustBundleProjection feature gate.\n\nClusterTrustBundle objects can either be selected by name, or by the\ncombination of signer name and a label selector.\n\nKubelet performs aggressive normalization of the PEM contents written\ninto the pod filesystem.  Esoteric PEM features such as inter-block\ncomments and block headers are stripped.  Certificates are deduplicated.\nThe ordering of certificates within the file is arbitrary, and Kubelet\nmay change the order over time.\n\n+featureGate=ClusterTrustBundleProjection\n+optional',
  ),
  'configMap?': V1ConfigMapProjectionSchema.describe(
    'configMap information about the configMap data to project\n+optional',
  ),
  'downwardAPI?': V1DownwardAPIProjectionSchema.describe(
    'downwardAPI information about the downwardAPI data to project\n+optional',
  ),
  'podCertificate?': V1PodCertificateProjectionSchema.describe(
    "Projects an auto-rotating credential bundle (private key and certificate\nchain) that the pod can use either as a TLS client or server.\n\nKubelet generates a private key and uses it to send a\nPodCertificateRequest to the named signer.  Once the signer approves the\nrequest and issues a certificate chain, Kubelet writes the key and\ncertificate chain to the pod filesystem.  The pod does not start until\ncertificates have been issued for each podCertificate projected volume\nsource in its spec.\n\nKubelet will begin trying to rotate the certificate at the time indicated\nby the signer using the PodCertificateRequest.Status.BeginRefreshAt\ntimestamp.\n\nKubelet can write a single file, indicated by the credentialBundlePath\nfield, or separate files, indicated by the keyPath and\ncertificateChainPath fields.\n\nThe credential bundle is a single file in PEM format.  The first PEM\nentry is the private key (in PKCS#8 format), and the remaining PEM\nentries are the certificate chain issued by the signer (typically,\nsigners will return their certificate chain in leaf-to-root order).\n\nPrefer using the credential bundle format, since your application code\ncan read it atomically.  If you use keyPath and certificateChainPath,\nyour application must make two separate file reads. If these coincide\nwith a certificate rotation, it is possible that the private key and leaf\ncertificate you read may not correspond to each other.  Your application\nwill need to check for this condition, and re-read until they are\nconsistent.\n\nThe named signer controls chooses the format of the certificate it\nissues; consult the signer implementation's documentation to learn how to\nuse the certificates it issues.\n\n+featureGate=PodCertificateProjection\n+optional",
  ),
  'secret?': V1SecretProjectionSchema.describe(
    'secret information about the secret data to project\n+optional',
  ),
  'serviceAccountToken?': V1ServiceAccountTokenProjectionSchema.describe(
    'serviceAccountToken is information about the serviceAccountToken data to project\n+optional',
  ),
})

export type V1VolumeProjection = typeof V1VolumeProjectionSchema.infer

export const V1ProjectedVolumeSourceSchema = type({
  'defaultMode?': type('number.integer').describe(
    'defaultMode are the mode bits used to set permissions on created files by default.\nMust be an octal value between 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values for mode bits.\nDirectories within the path are not affected by this setting.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set.\n+optional',
  ),
  'sources?': type(V1VolumeProjectionSchema)
    .array()
    .describe(
      'sources is the list of volume projections. Each entry in this list\nhandles one source.\n+optional\n+listType=atomic',
    ),
})

export type V1ProjectedVolumeSource = typeof V1ProjectedVolumeSourceSchema.infer

export const V1QuobyteVolumeSourceSchema = type({
  'group?': type('string').describe(
    'group to map volume access to\nDefault is no group\n+optional',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly here will force the Quobyte volume to be mounted with read-only permissions.\nDefaults to false.\n+optional',
  ),
  'registry?': type('string').describe(
    'registry represents a single or multiple Quobyte Registry services\nspecified as a string as host:port pair (multiple entries are separated with commas)\nwhich acts as the central registry for volumes',
  ),
  'tenant?': type('string').describe(
    'tenant owning the given Quobyte volume in the Backend\nUsed with dynamically provisioned Quobyte volumes, value is set by the plugin\n+optional',
  ),
  'user?': type('string').describe(
    'user to map volume access to\nDefaults to serivceaccount user\n+optional',
  ),
  'volume?': type('string').describe(
    'volume is a string that references an already created Quobyte volume by name.',
  ),
})

export type V1QuobyteVolumeSource = typeof V1QuobyteVolumeSourceSchema.infer

export const V1RBDVolumeSourceSchema = type({
  'fsType?': type('string').describe(
    'fsType is the filesystem type of the volume that you want to mount.\nTip: Ensure that the filesystem type is supported by the host operating system.\nExamples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#rbd\nTODO: how do we prevent errors in the filesystem from compromising the machine\n+optional',
  ),
  'image?': type('string').describe(
    'image is the rados image name.\nMore info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
  ),
  'keyring?': type('string').describe(
    'keyring is the path to key ring for RBDUser.\nDefault is /etc/ceph/keyring.\nMore info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it\n+optional\n+default="/etc/ceph/keyring"',
  ),
  'monitors?': type('string[]').describe(
    'monitors is a collection of Ceph monitors.\nMore info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it\n+listType=atomic',
  ),
  'pool?': type('string').describe(
    'pool is the rados pool name.\nDefault is rbd.\nMore info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it\n+optional\n+default="rbd"',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly here will force the ReadOnly setting in VolumeMounts.\nDefaults to false.\nMore info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it\n+optional',
  ),
  'secretRef?': K8sIoApiCoreV1LocalObjectReferenceSchema.describe(
    'secretRef is name of the authentication secret for RBDUser. If provided\noverrides keyring.\nDefault is nil.\nMore info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it\n+optional',
  ),
  'user?': type('string').describe(
    'user is the rados user name.\nDefault is admin.\nMore info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it\n+optional\n+default="admin"',
  ),
})

export type V1RBDVolumeSource = typeof V1RBDVolumeSourceSchema.infer

export const V1ScaleIOVolumeSourceSchema = type({
  'fsType?': type('string').describe(
    'fsType is the filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs".\nDefault is "xfs".\n+optional\n+default="xfs"',
  ),
  'gateway?': type('string').describe('gateway is the host address of the ScaleIO API Gateway.'),
  'protectionDomain?': type('string').describe(
    'protectionDomain is the name of the ScaleIO Protection Domain for the configured storage.\n+optional',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly Defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\n+optional',
  ),
  'secretRef?': K8sIoApiCoreV1LocalObjectReferenceSchema.describe(
    'secretRef references to the secret for ScaleIO user and other\nsensitive information. If this is not provided, Login operation will fail.',
  ),
  'sslEnabled?': type('boolean').describe(
    'sslEnabled Flag enable/disable SSL communication with Gateway, default false\n+optional',
  ),
  'storageMode?': type('string').describe(
    'storageMode indicates whether the storage for a volume should be ThickProvisioned or ThinProvisioned.\nDefault is ThinProvisioned.\n+optional\n+default="ThinProvisioned"',
  ),
  'storagePool?': type('string').describe(
    'storagePool is the ScaleIO Storage Pool associated with the protection domain.\n+optional',
  ),
  'system?': type('string').describe(
    'system is the name of the storage system as configured in ScaleIO.',
  ),
  'volumeName?': type('string').describe(
    'volumeName is the name of a volume already created in the ScaleIO system\nthat is associated with this volume source.',
  ),
})

export type V1ScaleIOVolumeSource = typeof V1ScaleIOVolumeSourceSchema.infer

export const V1SecretVolumeSourceSchema = type({
  'defaultMode?': type('number.integer').describe(
    'defaultMode is Optional: mode bits used to set permissions on created files by default.\nMust be an octal value between 0000 and 0777 or a decimal value between 0 and 511.\nYAML accepts both octal and decimal values, JSON requires decimal values\nfor mode bits. Defaults to 0644.\nDirectories within the path are not affected by this setting.\nThis might be in conflict with other options that affect the file\nmode, like fsGroup, and the result can be other mode bits set.\n+optional',
  ),
  'items?': type(V1KeyToPathSchema)
    .array()
    .describe(
      "items If unspecified, each key-value pair in the Data field of the referenced\nSecret will be projected into the volume as a file whose name is the\nkey and content is the value. If specified, the listed keys will be\nprojected into the specified paths, and unlisted keys will not be\npresent. If a key is specified which is not present in the Secret,\nthe volume setup will error unless it is marked optional. Paths must be\nrelative and may not contain the '..' path or start with '..'.\n+optional\n+listType=atomic",
    ),
  'optional?': type('boolean').describe(
    'optional field specify whether the Secret or its keys must be defined\n+optional',
  ),
  'secretName?': type('string').describe(
    "secretName is the name of the secret in the pod's namespace to use.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#secret\n+optional",
  ),
})

export type V1SecretVolumeSource = typeof V1SecretVolumeSourceSchema.infer

export const V1StorageOSVolumeSourceSchema = type({
  'fsType?': type('string').describe(
    'fsType is the filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\n+optional',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly defaults to false (read/write). ReadOnly here will force\nthe ReadOnly setting in VolumeMounts.\n+optional',
  ),
  'secretRef?': K8sIoApiCoreV1LocalObjectReferenceSchema.describe(
    'secretRef specifies the secret to use for obtaining the StorageOS API\ncredentials.  If not specified, default values will be attempted.\n+optional',
  ),
  'volumeName?': type('string').describe(
    'volumeName is the human-readable name of the StorageOS volume.  Volume\nnames are only unique within a namespace.',
  ),
  'volumeNamespace?': type('string').describe(
    'volumeNamespace specifies the scope of the volume within StorageOS.  If no\nnamespace is specified then the Pod\'s namespace will be used.  This allows the\nKubernetes name scoping to be mirrored within StorageOS for tighter integration.\nSet VolumeName to any name to override the default behaviour.\nSet to "default" if you are not using namespaces within StorageOS.\nNamespaces that do not pre-exist within StorageOS will be created.\n+optional',
  ),
})

export type V1StorageOSVolumeSource = typeof V1StorageOSVolumeSourceSchema.infer

export const V1VsphereVirtualDiskVolumeSourceSchema = type({
  'fsType?': type('string').describe(
    'fsType is filesystem type to mount.\nMust be a filesystem type supported by the host operating system.\nEx. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.\n+optional',
  ),
  'storagePolicyID?': type('string').describe(
    'storagePolicyID is the storage Policy Based Management (SPBM) profile ID associated with the StoragePolicyName.\n+optional',
  ),
  'storagePolicyName?': type('string').describe(
    'storagePolicyName is the storage Policy Based Management (SPBM) profile name.\n+optional',
  ),
  'volumePath?': type('string').describe(
    'volumePath is the path that identifies vSphere volume vmdk',
  ),
})

export type V1VsphereVirtualDiskVolumeSource = typeof V1VsphereVirtualDiskVolumeSourceSchema.infer

export const V1VolumeSchema = type({
  'awsElasticBlockStore?': V1AWSElasticBlockStoreVolumeSourceSchema.describe(
    "awsElasticBlockStore represents an AWS Disk resource that is attached to a\nkubelet's host machine and then exposed to the pod.\nDeprecated: AWSElasticBlockStore is deprecated. All operations for the in-tree\nawsElasticBlockStore type are redirected to the ebs.csi.aws.com CSI driver.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore\n+optional",
  ),
  'azureDisk?': V1AzureDiskVolumeSourceSchema.describe(
    'azureDisk represents an Azure Data Disk mount on the host and bind mount to the pod.\nDeprecated: AzureDisk is deprecated. All operations for the in-tree azureDisk type\nare redirected to the disk.csi.azure.com CSI driver.\n+optional',
  ),
  'azureFile?': V1AzureFileVolumeSourceSchema.describe(
    'azureFile represents an Azure File Service mount on the host and bind mount to the pod.\nDeprecated: AzureFile is deprecated. All operations for the in-tree azureFile type\nare redirected to the file.csi.azure.com CSI driver.\n+optional',
  ),
  'cephfs?': V1CephFSVolumeSourceSchema.describe(
    "cephFS represents a Ceph FS mount on the host that shares a pod's lifetime.\nDeprecated: CephFS is deprecated and the in-tree cephfs type is no longer supported.\n+optional",
  ),
  'cinder?': V1CinderVolumeSourceSchema.describe(
    'cinder represents a cinder volume attached and mounted on kubelets host machine.\nDeprecated: Cinder is deprecated. All operations for the in-tree cinder type\nare redirected to the cinder.csi.openstack.org CSI driver.\nMore info: https://examples.k8s.io/mysql-cinder-pd/README.md\n+optional',
  ),
  'configMap?': V1ConfigMapVolumeSourceSchema.describe(
    'configMap represents a configMap that should populate this volume\n+optional',
  ),
  'csi?': V1CSIVolumeSourceSchema.describe(
    'csi (Container Storage Interface) represents ephemeral storage that is handled by certain external CSI drivers.\n+optional',
  ),
  'downwardAPI?': V1DownwardAPIVolumeSourceSchema.describe(
    'downwardAPI represents downward API about the pod that should populate this volume\n+optional',
  ),
  'emptyDir?': V1EmptyDirVolumeSourceSchema.describe(
    "emptyDir represents a temporary directory that shares a pod's lifetime.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#emptydir\n+optional",
  ),
  'ephemeral?': V1EphemeralVolumeSourceSchema.describe(
    "ephemeral represents a volume that is handled by a cluster storage driver.\nThe volume's lifecycle is tied to the pod that defines it - it will be created before the pod starts,\nand deleted when the pod is removed.\n\nUse this if:\na) the volume is only needed while the pod runs,\nb) features of normal volumes like restoring from snapshot or capacity\n   tracking are needed,\nc) the storage driver is specified through a storage class, and\nd) the storage driver supports dynamic volume provisioning through\n   a PersistentVolumeClaim (see EphemeralVolumeSource for more\n   information on the connection between this volume type\n   and PersistentVolumeClaim).\n\nUse PersistentVolumeClaim or one of the vendor-specific\nAPIs for volumes that persist for longer than the lifecycle\nof an individual pod.\n\nUse CSI for light-weight local ephemeral volumes if the CSI driver is meant to\nbe used that way - see the documentation of the driver for\nmore information.\n\nA pod can use both types of ephemeral volumes and\npersistent volumes at the same time.\n\n+optional",
  ),
  'fc?': V1FCVolumeSourceSchema.describe(
    "fc represents a Fibre Channel resource that is attached to a kubelet's host machine and then exposed to the pod.\n+optional",
  ),
  'flexVolume?': V1FlexVolumeSourceSchema.describe(
    'flexVolume represents a generic volume resource that is\nprovisioned/attached using an exec based plugin.\nDeprecated: FlexVolume is deprecated. Consider using a CSIDriver instead.\n+optional',
  ),
  'flocker?': V1FlockerVolumeSourceSchema.describe(
    "flocker represents a Flocker volume attached to a kubelet's host machine. This depends on the Flocker control service being running.\nDeprecated: Flocker is deprecated and the in-tree flocker type is no longer supported.\n+optional",
  ),
  'gcePersistentDisk?': V1GCEPersistentDiskVolumeSourceSchema.describe(
    "gcePersistentDisk represents a GCE Disk resource that is attached to a\nkubelet's host machine and then exposed to the pod.\nDeprecated: GCEPersistentDisk is deprecated. All operations for the in-tree\ngcePersistentDisk type are redirected to the pd.csi.storage.gke.io CSI driver.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk\n+optional",
  ),
  'gitRepo?': V1GitRepoVolumeSourceSchema.describe(
    "gitRepo represents a git repository at a particular revision.\nDeprecated: GitRepo is deprecated. To provision a container with a git repo, mount an\nEmptyDir into an InitContainer that clones the repo using git, then mount the EmptyDir\ninto the Pod's container.\n+optional",
  ),
  'glusterfs?': V1GlusterfsVolumeSourceSchema.describe(
    "glusterfs represents a Glusterfs mount on the host that shares a pod's lifetime.\nDeprecated: Glusterfs is deprecated and the in-tree glusterfs type is no longer supported.\n+optional",
  ),
  'hostPath?': V1HostPathVolumeSourceSchema.describe(
    'hostPath represents a pre-existing file or directory on the host\nmachine that is directly exposed to the container. This is generally\nused for system agents or other privileged things that are allowed\nto see the host machine. Most containers will NOT need this.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#hostpath\n---\nTODO(jonesdl) We need to restrict who can use host directory mounts and who can/can not\nmount host directories as read/write.\n+optional',
  ),
  'image?': V1ImageVolumeSourceSchema.describe(
    "image represents an OCI object (a container image or artifact) pulled and mounted on the kubelet's host machine.\nThe volume is resolved at pod startup depending on which PullPolicy value is provided:\n\n- Always: the kubelet always attempts to pull the reference. Container creation will fail If the pull fails.\n- Never: the kubelet never pulls the reference and only uses a local image or artifact. Container creation will fail if the reference isn't present.\n- IfNotPresent: the kubelet pulls if the reference isn't already present on disk. Container creation will fail if the reference isn't present and the pull fails.\n\nThe volume gets re-resolved if the pod gets deleted and recreated, which means that new remote content will become available on pod recreation.\nA failure to resolve or pull the image during pod startup will block containers from starting and may add significant latency. Failures will be retried using normal volume backoff and will be reported on the pod reason and message.\nThe types of objects that may be mounted by this volume are defined by the container runtime implementation on a host machine and at minimum must include all valid types supported by the container image field.\nThe OCI object gets mounted in a single directory (spec.containers[*].volumeMounts.mountPath) by merging the manifest layers in the same way as for container images.\nThe volume will be mounted read-only (ro) and non-executable files (noexec).\nSub path mounts for containers are not supported (spec.containers[*].volumeMounts.subpath) before 1.33.\nThe field spec.securityContext.fsGroupChangePolicy has no effect on this volume type.\n+featureGate=ImageVolume\n+optional",
  ),
  'iscsi?': V1ISCSIVolumeSourceSchema.describe(
    "iscsi represents an ISCSI Disk resource that is attached to a\nkubelet's host machine and then exposed to the pod.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes/#iscsi\n+optional",
  ),
  'name?': type('string').describe(
    'name of the volume.\nMust be a DNS_LABEL and unique within the pod.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
  ),
  'nfs?': V1NFSVolumeSourceSchema.describe(
    "nfs represents an NFS mount on the host that shares a pod's lifetime\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#nfs\n+optional",
  ),
  'persistentVolumeClaim?': V1PersistentVolumeClaimVolumeSourceSchema.describe(
    'persistentVolumeClaimVolumeSource represents a reference to a\nPersistentVolumeClaim in the same namespace.\nMore info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#persistentvolumeclaims\n+optional',
  ),
  'photonPersistentDisk?': V1PhotonPersistentDiskVolumeSourceSchema.describe(
    'photonPersistentDisk represents a PhotonController persistent disk attached and mounted on kubelets host machine.\nDeprecated: PhotonPersistentDisk is deprecated and the in-tree photonPersistentDisk type is no longer supported.',
  ),
  'portworxVolume?': V1PortworxVolumeSourceSchema.describe(
    'portworxVolume represents a portworx volume attached and mounted on kubelets host machine.\nDeprecated: PortworxVolume is deprecated. All operations for the in-tree portworxVolume type\nare redirected to the pxd.portworx.com CSI driver when the CSIMigrationPortworx feature-gate\nis on.\n+optional',
  ),
  'projected?': V1ProjectedVolumeSourceSchema.describe(
    'projected items for all in one resources secrets, configmaps, and downward API',
  ),
  'quobyte?': V1QuobyteVolumeSourceSchema.describe(
    "quobyte represents a Quobyte mount on the host that shares a pod's lifetime.\nDeprecated: Quobyte is deprecated and the in-tree quobyte type is no longer supported.\n+optional",
  ),
  'rbd?': V1RBDVolumeSourceSchema.describe(
    "rbd represents a Rados Block Device mount on the host that shares a pod's lifetime.\nDeprecated: RBD is deprecated and the in-tree rbd type is no longer supported.\n+optional",
  ),
  'scaleIO?': V1ScaleIOVolumeSourceSchema.describe(
    'scaleIO represents a ScaleIO persistent volume attached and mounted on Kubernetes nodes.\nDeprecated: ScaleIO is deprecated and the in-tree scaleIO type is no longer supported.\n+optional',
  ),
  'secret?': V1SecretVolumeSourceSchema.describe(
    'secret represents a secret that should populate this volume.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes#secret\n+optional',
  ),
  'storageos?': V1StorageOSVolumeSourceSchema.describe(
    'storageOS represents a StorageOS volume attached and mounted on Kubernetes nodes.\nDeprecated: StorageOS is deprecated and the in-tree storageos type is no longer supported.\n+optional',
  ),
  'vsphereVolume?': V1VsphereVirtualDiskVolumeSourceSchema.describe(
    'vsphereVolume represents a vSphere volume attached and mounted on kubelets host machine.\nDeprecated: VsphereVolume is deprecated. All operations for the in-tree vsphereVolume type\nare redirected to the csi.vsphere.vmware.com CSI driver.\n+optional',
  ),
})

export type V1Volume = typeof V1VolumeSchema.infer

export const V1WorkloadReferenceSchema = type({
  'name?': type('string').describe(
    "Name defines the name of the Workload object this Pod belongs to.\nWorkload must be in the same namespace as the Pod.\nIf it doesn't match any existing Workload, the Pod will remain unschedulable\nuntil a Workload object is created and observed by the kube-scheduler.\nIt must be a DNS subdomain.\n\n+required",
  ),
  'podGroup?': type('string').describe(
    "PodGroup is the name of the PodGroup within the Workload that this Pod\nbelongs to. If it doesn't match any existing PodGroup within the Workload,\nthe Pod will remain unschedulable until the Workload object is recreated\nand observed by the kube-scheduler. It must be a DNS label.\n\n+required",
  ),
  'podGroupReplicaKey?': type('string').describe(
    'PodGroupReplicaKey specifies the replica key of the PodGroup to which this\nPod belongs. It is used to distinguish pods belonging to different replicas\nof the same pod group. The pod group policy is applied separately to each replica.\nWhen set, it must be a DNS label.\n\n+optional',
  ),
})

export type V1WorkloadReference = typeof V1WorkloadReferenceSchema.infer

export const V1PodSpecSchema = type({
  'activeDeadlineSeconds?': type('number.integer').describe(
    'Optional duration in seconds the pod may be active on the node relative to\nStartTime before the system will actively try to mark it failed and kill associated containers.\nValue must be a positive integer.\n+optional',
  ),
  'affinity?': V1AffinitySchema.describe(
    "If specified, the pod's scheduling constraints\n+optional",
  ),
  'automountServiceAccountToken?': type('boolean').describe(
    'AutomountServiceAccountToken indicates whether a service account token should be automatically mounted.\n+optional',
  ),
  'containers?': type(V1ContainerSchema)
    .array()
    .describe(
      'List of containers belonging to the pod.\nContainers cannot currently be added or removed.\nThere must be at least one container in a Pod.\nCannot be updated.\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name',
    ),
  'dnsConfig?': V1PodDNSConfigSchema.describe(
    'Specifies the DNS parameters of a pod.\nParameters specified here will be merged to the generated DNS\nconfiguration based on DNSPolicy.\n+optional',
  ),
  'dnsPolicy?': V1DNSPolicySchema.describe(
    "Set DNS policy for the pod.\nDefaults to \"ClusterFirst\".\nValid values are 'ClusterFirstWithHostNet', 'ClusterFirst', 'Default' or 'None'.\nDNS parameters given in DNSConfig will be merged with the policy selected with DNSPolicy.\nTo have DNS options set along with hostNetwork, you have to specify DNS policy\nexplicitly to 'ClusterFirstWithHostNet'.\n+optional",
  ),
  'enableServiceLinks?': type('boolean').describe(
    "EnableServiceLinks indicates whether information about services should be injected into pod's\nenvironment variables, matching the syntax of Docker links.\nOptional: Defaults to true.\n+optional",
  ),
  'ephemeralContainers?': type(V1EphemeralContainerSchema)
    .array()
    .describe(
      "List of ephemeral containers run in this pod. Ephemeral containers may be run in an existing\npod to perform user-initiated actions such as debugging. This list cannot be specified when\ncreating a pod, and it cannot be modified by updating the pod spec. In order to add an\nephemeral container to an existing pod, use the pod's ephemeralcontainers subresource.\n+optional\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name",
    ),
  'hostAliases?': type(V1HostAliasSchema)
    .array()
    .describe(
      "HostAliases is an optional list of hosts and IPs that will be injected into the pod's hosts\nfile if specified.\n+optional\n+patchMergeKey=ip\n+patchStrategy=merge\n+listType=map\n+listMapKey=ip",
    ),
  'hostIPC?': type('boolean').describe(
    "Use the host's ipc namespace.\nOptional: Default to false.\n+k8s:conversion-gen=false\n+optional",
  ),
  'hostNetwork?': type('boolean').describe(
    "Host networking requested for this pod. Use the host's network namespace.\nWhen using HostNetwork you should specify ports so the scheduler is aware.\nWhen `hostNetwork` is true, specified `hostPort` fields in port definitions must match `containerPort`,\nand unspecified `hostPort` fields in port definitions are defaulted to match `containerPort`.\nDefault to false.\n+k8s:conversion-gen=false\n+optional",
  ),
  'hostPID?': type('boolean').describe(
    "Use the host's pid namespace.\nOptional: Default to false.\n+k8s:conversion-gen=false\n+optional",
  ),
  'hostUsers?': type('boolean').describe(
    "Use the host's user namespace.\nOptional: Default to true.\nIf set to true or not present, the pod will be run in the host user namespace, useful\nfor when the pod needs a feature only available to the host user namespace, such as\nloading a kernel module with CAP_SYS_MODULE.\nWhen set to false, a new userns is created for the pod. Setting false is useful for\nmitigating container breakout vulnerabilities even allowing users to run their\ncontainers as root without actually having root privileges on the host.\nThis field is alpha-level and is only honored by servers that enable the UserNamespacesSupport feature.\n+k8s:conversion-gen=false\n+optional",
  ),
  'hostname?': type('string').describe(
    "Specifies the hostname of the Pod\nIf not specified, the pod's hostname will be set to a system-defined value.\n+optional",
  ),
  'hostnameOverride?': type('string').describe(
    "HostnameOverride specifies an explicit override for the pod's hostname as perceived by the pod.\nThis field only specifies the pod's hostname and does not affect its DNS records.\nWhen this field is set to a non-empty string:\n- It takes precedence over the values set in `hostname` and `subdomain`.\n- The Pod's hostname will be set to this value.\n- `setHostnameAsFQDN` must be nil or set to false.\n- `hostNetwork` must be set to false.\n\nThis field must be a valid DNS subdomain as defined in RFC 1123 and contain at most 64 characters.\nRequires the HostnameOverride feature gate to be enabled.\n\n+featureGate=HostnameOverride\n+optional",
  ),
  'imagePullSecrets?': type(K8sIoApiCoreV1LocalObjectReferenceSchema)
    .array()
    .describe(
      'ImagePullSecrets is an optional list of references to secrets in the same namespace to use for pulling any of the images used by this PodSpec.\nIf specified, these secrets will be passed to individual puller implementations for them to use.\nMore info: https://kubernetes.io/docs/concepts/containers/images#specifying-imagepullsecrets-on-a-pod\n+optional\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name',
    ),
  'initContainers?': type(V1ContainerSchema)
    .array()
    .describe(
      'List of initialization containers belonging to the pod.\nInit containers are executed in order prior to containers being started. If any\ninit container fails, the pod is considered to have failed and is handled according\nto its restartPolicy. The name for an init container or normal container must be\nunique among all containers.\nInit containers may not have Lifecycle actions, Readiness probes, Liveness probes, or Startup probes.\nThe resourceRequirements of an init container are taken into account during scheduling\nby finding the highest request/limit for each resource type, and then using the max of\nthat value or the sum of the normal containers. Limits are applied to init containers\nin a similar fashion.\nInit containers cannot currently be added or removed.\nCannot be updated.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/init-containers/\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name',
    ),
  'nodeName?': type('string').describe(
    'NodeName indicates in which node this pod is scheduled.\nIf empty, this pod is a candidate for scheduling by the scheduler defined in schedulerName.\nOnce this field is set, the kubelet for this node becomes responsible for the lifecycle of this pod.\nThis field should not be used to express a desire for the pod to be scheduled on a specific node.\nhttps://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#nodename\n+optional',
  ),
  'nodeSelector?': type({ '[string]': 'string' }).describe(
    "NodeSelector is a selector which must be true for the pod to fit on a node.\nSelector which must match a node's labels for the pod to be scheduled on that node.\nMore info: https://kubernetes.io/docs/concepts/configuration/assign-pod-node/\n+optional\n+mapType=atomic",
  ),
  'os?': V1PodOSSchema.describe(
    'Specifies the OS of the containers in the pod.\nSome pod and container fields are restricted if this is set.\n\nIf the OS field is set to linux, the following fields must be unset:\n-securityContext.windowsOptions\n\nIf the OS field is set to windows, following fields must be unset:\n- spec.hostPID\n- spec.hostIPC\n- spec.hostUsers\n- spec.resources\n- spec.securityContext.appArmorProfile\n- spec.securityContext.seLinuxOptions\n- spec.securityContext.seccompProfile\n- spec.securityContext.fsGroup\n- spec.securityContext.fsGroupChangePolicy\n- spec.securityContext.sysctls\n- spec.shareProcessNamespace\n- spec.securityContext.runAsUser\n- spec.securityContext.runAsGroup\n- spec.securityContext.supplementalGroups\n- spec.securityContext.supplementalGroupsPolicy\n- spec.containers[*].securityContext.appArmorProfile\n- spec.containers[*].securityContext.seLinuxOptions\n- spec.containers[*].securityContext.seccompProfile\n- spec.containers[*].securityContext.capabilities\n- spec.containers[*].securityContext.readOnlyRootFilesystem\n- spec.containers[*].securityContext.privileged\n- spec.containers[*].securityContext.allowPrivilegeEscalation\n- spec.containers[*].securityContext.procMount\n- spec.containers[*].securityContext.runAsUser\n- spec.containers[*].securityContext.runAsGroup\n+optional',
  ),
  'overhead?': V1ResourceListSchema.describe(
    'Overhead represents the resource overhead associated with running a pod for a given RuntimeClass.\nThis field will be autopopulated at admission time by the RuntimeClass admission controller. If\nthe RuntimeClass admission controller is enabled, overhead must not be set in Pod create requests.\nThe RuntimeClass admission controller will reject Pod create requests which have the overhead already\nset. If RuntimeClass is configured and selected in the PodSpec, Overhead will be set to the value\ndefined in the corresponding RuntimeClass, otherwise it will remain unset and treated as zero.\nMore info: https://git.k8s.io/enhancements/keps/sig-node/688-pod-overhead/README.md\n+optional',
  ),
  'preemptionPolicy?': V1PreemptionPolicySchema.describe(
    'PreemptionPolicy is the Policy for preempting pods with lower priority.\nOne of Never, PreemptLowerPriority.\nDefaults to PreemptLowerPriority if unset.\n+optional',
  ),
  'priority?': type('number.integer').describe(
    'The priority value. Various system components use this field to find the\npriority of the pod. When Priority Admission Controller is enabled, it\nprevents users from setting this field. The admission controller populates\nthis field from PriorityClassName.\nThe higher the value, the higher the priority.\n+optional',
  ),
  'priorityClassName?': type('string').describe(
    'If specified, indicates the pod\'s priority. "system-node-critical" and\n"system-cluster-critical" are two special keywords which indicate the\nhighest priorities with the former being the highest priority. Any other\nname must be defined by creating a PriorityClass object with that name.\nIf not specified, the pod priority will be default or zero if there is no\ndefault.\n+optional',
  ),
  'readinessGates?': type(V1PodReadinessGateSchema)
    .array()
    .describe(
      'If specified, all readiness gates will be evaluated for pod readiness.\nA pod is ready when all its containers are ready AND\nall conditions specified in the readiness gates have status equal to "True"\nMore info: https://git.k8s.io/enhancements/keps/sig-network/580-pod-readiness-gates\n+optional\n+listType=atomic',
    ),
  'resourceClaims?': type(V1PodResourceClaimSchema)
    .array()
    .describe(
      'ResourceClaims defines which ResourceClaims must be allocated\nand reserved before the Pod is allowed to start. The resources\nwill be made available to those containers which consume them\nby name.\n\nThis is a stable field but requires that the\nDynamicResourceAllocation feature gate is enabled.\n\nThis field is immutable.\n\n+patchMergeKey=name\n+patchStrategy=merge,retainKeys\n+listType=map\n+listMapKey=name\n+featureGate=DynamicResourceAllocation\n+optional',
    ),
  'resources?': V1ResourceRequirementsSchema.describe(
    'Resources is the total amount of CPU and Memory resources required by all\ncontainers in the pod. It supports specifying Requests and Limits for\n"cpu", "memory" and "hugepages-" resource names only. ResourceClaims are not supported.\n\nThis field enables fine-grained control over resource allocation for the\nentire pod, allowing resource sharing among containers in a pod.\nTODO: For beta graduation, expand this comment with a detailed explanation.\n\nThis is an alpha field and requires enabling the PodLevelResources feature\ngate.\n\n+featureGate=PodLevelResources\n+optional',
  ),
  'restartPolicy?': V1RestartPolicySchema.describe(
    'Restart policy for all containers within the pod.\nOne of Always, OnFailure, Never. In some contexts, only a subset of those values may be permitted.\nDefault to Always.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/#restart-policy\n+optional',
  ),
  'runtimeClassName?': type('string').describe(
    'RuntimeClassName refers to a RuntimeClass object in the node.k8s.io group, which should be used\nto run this pod.  If no RuntimeClass resource matches the named class, the pod will not be run.\nIf unset or empty, the "legacy" RuntimeClass will be used, which is an implicit class with an\nempty definition that uses the default runtime handler.\nMore info: https://git.k8s.io/enhancements/keps/sig-node/585-runtime-class\n+optional',
  ),
  'schedulerName?': type('string').describe(
    'If specified, the pod will be dispatched by specified scheduler.\nIf not specified, the pod will be dispatched by default scheduler.\n+optional',
  ),
  'schedulingGates?': type(V1PodSchedulingGateSchema)
    .array()
    .describe(
      'SchedulingGates is an opaque list of values that if specified will block scheduling the pod.\nIf schedulingGates is not empty, the pod will stay in the SchedulingGated state and the\nscheduler will not attempt to schedule the pod.\n\nSchedulingGates can only be set at pod creation time, and be removed only afterwards.\n\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name\n+optional',
    ),
  'securityContext?': V1PodSecurityContextSchema.describe(
    'SecurityContext holds pod-level security attributes and common container settings.\nOptional: Defaults to empty.  See type description for default values of each field.\n+optional',
  ),
  'serviceAccount?': type('string').describe(
    'DeprecatedServiceAccount is a deprecated alias for ServiceAccountName.\nDeprecated: Use serviceAccountName instead.\n+k8s:conversion-gen=false\n+optional',
  ),
  'serviceAccountName?': type('string').describe(
    'ServiceAccountName is the name of the ServiceAccount to use to run this pod.\nMore info: https://kubernetes.io/docs/tasks/configure-pod-container/configure-service-account/\n+optional',
  ),
  'setHostnameAsFQDN?': type('boolean').describe(
    "If true the pod's hostname will be configured as the pod's FQDN, rather than the leaf name (the default).\nIn Linux containers, this means setting the FQDN in the hostname field of the kernel (the nodename field of struct utsname).\nIn Windows containers, this means setting the registry value of hostname for the registry key HKEY_LOCAL_MACHINE\\\\SYSTEM\\\\CurrentControlSet\\\\Services\\\\Tcpip\\\\Parameters to FQDN.\nIf a pod does not have FQDN, this has no effect.\nDefault to false.\n+optional",
  ),
  'shareProcessNamespace?': type('boolean').describe(
    'Share a single process namespace between all of the containers in a pod.\nWhen this is set containers will be able to view and signal processes from other containers\nin the same pod, and the first process in each container will not be assigned PID 1.\nHostPID and ShareProcessNamespace cannot both be set.\nOptional: Default to false.\n+k8s:conversion-gen=false\n+optional',
  ),
  'subdomain?': type('string').describe(
    'If specified, the fully qualified Pod hostname will be "<hostname>.<subdomain>.<pod namespace>.svc.<cluster domain>".\nIf not specified, the pod will not have a domainname at all.\n+optional',
  ),
  'terminationGracePeriodSeconds?': type('number.integer').describe(
    'Optional duration in seconds the pod needs to terminate gracefully. May be decreased in delete request.\nValue must be non-negative integer. The value zero indicates stop immediately via\nthe kill signal (no opportunity to shut down).\nIf this value is nil, the default grace period will be used instead.\nThe grace period is the duration in seconds after the processes running in the pod are sent\na termination signal and the time when the processes are forcibly halted with a kill signal.\nSet this value longer than the expected cleanup time for your process.\nDefaults to 30 seconds.\n+optional',
  ),
  'tolerations?': type(V1TolerationSchema)
    .array()
    .describe("If specified, the pod's tolerations.\n+optional\n+listType=atomic"),
  'topologySpreadConstraints?': type(V1TopologySpreadConstraintSchema)
    .array()
    .describe(
      'TopologySpreadConstraints describes how a group of pods ought to spread across topology\ndomains. Scheduler will schedule pods in a way which abides by the constraints.\nAll topologySpreadConstraints are ANDed.\n+optional\n+patchMergeKey=topologyKey\n+patchStrategy=merge\n+listType=map\n+listMapKey=topologyKey\n+listMapKey=whenUnsatisfiable',
    ),
  'volumes?': type(V1VolumeSchema)
    .array()
    .describe(
      'List of volumes that can be mounted by containers belonging to the pod.\nMore info: https://kubernetes.io/docs/concepts/storage/volumes\n+optional\n+patchMergeKey=name\n+patchStrategy=merge,retainKeys\n+listType=map\n+listMapKey=name',
    ),
  'workloadRef?': V1WorkloadReferenceSchema.describe(
    'WorkloadRef provides a reference to the Workload object that this Pod belongs to.\nThis field is used by the scheduler to identify the PodGroup and apply the\ncorrect group scheduling policies. The Workload object referenced\nby this field may not exist at the time the Pod is created.\nThis field is immutable, but a Workload object with the same name\nmay be recreated with different policies. Doing this during pod scheduling\nmay result in the placement not conforming to the expected policies.\n\n+featureGate=GenericWorkload\n+optional',
  ),
})

export type V1PodSpec = typeof V1PodSpecSchema.infer

export const V1PodTemplateSpecSchema = type({
  'metadata?': V1ObjectMetaSchema.describe(
    "Standard object's metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional",
  ),
  'spec?': V1PodSpecSchema.describe(
    'Specification of the desired behavior of the pod.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
  ),
})

export type V1PodTemplateSpec = typeof V1PodTemplateSpecSchema.infer

export const V1DeploymentSpecSchema = type({
  'minReadySeconds?': type('number.integer').describe(
    'Minimum number of seconds for which a newly created pod should be ready\nwithout any of its container crashing, for it to be considered available.\nDefaults to 0 (pod will be considered available as soon as it is ready)\n+optional',
  ),
  'paused?': type('boolean').describe('Indicates that the deployment is paused.\n+optional'),
  'progressDeadlineSeconds?': type('number.integer').describe(
    'The maximum time in seconds for a deployment to make progress before it\nis considered to be failed. The deployment controller will continue to\nprocess failed deployments and a condition with a ProgressDeadlineExceeded\nreason will be surfaced in the deployment status. Note that progress will\nnot be estimated during the time a deployment is paused. Defaults to 600s.',
  ),
  'replicas?': type('number.integer').describe(
    'Number of desired pods. This is a pointer to distinguish between explicit\nzero and not specified. Defaults to 1.\n+optional',
  ),
  'revisionHistoryLimit?': type('number.integer').describe(
    'The number of old ReplicaSets to retain to allow rollback.\nThis is a pointer to distinguish between explicit zero and not specified.\nDefaults to 10.\n+optional',
  ),
  'selector?': V1LabelSelectorSchema.describe(
    "Label selector for pods. Existing ReplicaSets whose pods are\nselected by this will be the ones affected by this deployment.\nIt must match the pod template's labels.",
  ),
  'strategy?': V1DeploymentStrategySchema.describe(
    'The deployment strategy to use to replace existing pods with new ones.\n+optional\n+patchStrategy=retainKeys',
  ),
  'template?': V1PodTemplateSpecSchema.describe(
    'Template describes the pods that will be created.\nThe only allowed template.spec.restartPolicy value is "Always".',
  ),
})

export type V1DeploymentSpec = typeof V1DeploymentSpecSchema.infer

export const V1DeploymentConditionTypeSchema = type(
  "'Available' | 'Progressing' | 'ReplicaFailure'",
)

export type V1DeploymentConditionType = typeof V1DeploymentConditionTypeSchema.infer

export const V1DeploymentConditionSchema = type({
  'lastTransitionTime?': type('string').describe(
    'Last time the condition transitioned from one status to another.',
  ),
  'lastUpdateTime?': type('string').describe('The last time this condition was updated.'),
  'message?': type('string').describe(
    'A human readable message indicating details about the transition.',
  ),
  'reason?': type('string').describe("The reason for the condition's last transition."),
  'status?': K8sIoApiCoreV1ConditionStatusSchema.describe(
    'Status of the condition, one of True, False, Unknown.',
  ),
  'type?': V1DeploymentConditionTypeSchema.describe('Type of deployment condition.'),
})

export type V1DeploymentCondition = typeof V1DeploymentConditionSchema.infer

export const V1DeploymentStatusSchema = type({
  'availableReplicas?': type('number.integer').describe(
    'Total number of available non-terminating pods (ready for at least minReadySeconds) targeted by this deployment.\n+optional',
  ),
  'collisionCount?': type('number.integer').describe(
    'Count of hash collisions for the Deployment. The Deployment controller uses this\nfield as a collision avoidance mechanism when it needs to create the name for the\nnewest ReplicaSet.\n+optional',
  ),
  'conditions?': type(V1DeploymentConditionSchema)
    .array()
    .describe(
      "Represents the latest available observations of a deployment's current state.\n+patchMergeKey=type\n+patchStrategy=merge\n+listType=map\n+listMapKey=type",
    ),
  'observedGeneration?': type('number.integer').describe(
    'The generation observed by the deployment controller.\n+optional',
  ),
  'readyReplicas?': type('number.integer').describe(
    'Total number of non-terminating pods targeted by this Deployment with a Ready Condition.\n+optional',
  ),
  'replicas?': type('number.integer').describe(
    'Total number of non-terminating pods targeted by this deployment (their labels match the selector).\n+optional',
  ),
  'terminatingReplicas?': type('number.integer').describe(
    'Total number of terminating pods targeted by this deployment. Terminating pods have a non-null\n.metadata.deletionTimestamp and have not yet reached the Failed or Succeeded .status.phase.\n\nThis is a beta field and requires enabling DeploymentReplicaSetTerminatingReplicas feature (enabled by default).\n+optional',
  ),
  'unavailableReplicas?': type('number.integer').describe(
    'Total number of unavailable pods targeted by this deployment. This is the total number of\npods that are still required for the deployment to have 100% available capacity. They may\neither be pods that are running but not yet available or pods that still have not been created.\n+optional',
  ),
  'updatedReplicas?': type('number.integer').describe(
    'Total number of non-terminating pods targeted by this deployment that have the desired template spec.\n+optional',
  ),
})

export type V1DeploymentStatus = typeof V1DeploymentStatusSchema.infer

export const V1DeploymentSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
  ),
  'metadata?': V1ObjectMetaSchema.describe(
    "Standard object's metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional",
  ),
  'spec?': V1DeploymentSpecSchema.describe(
    'Specification of the desired behavior of the Deployment.\n+optional',
  ),
  'status?': V1DeploymentStatusSchema.describe(
    'Most recently observed status of the Deployment.\n+optional',
  ),
})

export type V1Deployment = typeof V1DeploymentSchema.infer

export const V1ListMetaSchema = type({
  'continue?': type('string').describe(
    'continue may be set if the user set a limit on the number of items returned, and indicates that\nthe server has more data available. The value is opaque and may be used to issue another request\nto the endpoint that served this list to retrieve the next set of available objects. Continuing a\nconsistent list may not be possible if the server configuration has changed or more than a few\nminutes have passed. The resourceVersion field returned when using this continue value will be\nidentical to the value in the first response, unless you have received this token from an error\nmessage.',
  ),
  'remainingItemCount?': type('number.integer').describe(
    'remainingItemCount is the number of subsequent items in the list which are not included in this\nlist response. If the list request contained label or field selectors, then the number of\nremaining items is unknown and the field will be left unset and omitted during serialization.\nIf the list is complete (either because it is not chunking or because this is the last chunk),\nthen there are no more remaining items and this field will be left unset and omitted during\nserialization.\nServers older than v1.15 do not set this field.\nThe intended use of the remainingItemCount is *estimating* the size of a collection. Clients\nshould not rely on the remainingItemCount to be set or to be exact.\n+optional',
  ),
  'resourceVersion?': type('string').describe(
    "String that identifies the server's internal version of this object that\ncan be used by clients to determine when objects have changed.\nValue must be treated as opaque by clients and passed unmodified back to the server.\nPopulated by the system.\nRead-only.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency\n+optional",
  ),
  'selfLink?': type('string').describe(
    'Deprecated: selfLink is a legacy read-only field that is no longer populated by the system.\n+optional',
  ),
})

export type V1ListMeta = typeof V1ListMetaSchema.infer

export const KubernetesKubernetesDeploymentListResponseSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
  ),
  'items?': type(V1DeploymentSchema).array().describe('Items is the list of Deployments.'),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
  ),
  'metadata?': V1ListMetaSchema.describe('Standard list metadata.\n+optional'),
})

export type KubernetesKubernetesDeploymentListResponse =
  typeof KubernetesKubernetesDeploymentListResponseSchema.infer

export const KubernetesKubernetesDeploymentResponseSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
  ),
  'metadata?': V1ObjectMetaSchema.describe(
    "Standard object's metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional",
  ),
  'spec?': V1DeploymentSpecSchema.describe(
    'Specification of the desired behavior of the Deployment.\n+optional',
  ),
  'status?': V1DeploymentStatusSchema.describe(
    'Most recently observed status of the Deployment.\n+optional',
  ),
})

export type KubernetesKubernetesDeploymentResponse =
  typeof KubernetesKubernetesDeploymentResponseSchema.infer

export const V1ConfigMapNodeConfigSourceSchema = type({
  'kubeletConfigKey?': type('string').describe(
    'KubeletConfigKey declares which key of the referenced ConfigMap corresponds to the KubeletConfiguration structure\nThis field is required in all cases.',
  ),
  'name?': type('string').describe(
    'Name is the metadata.name of the referenced ConfigMap.\nThis field is required in all cases.',
  ),
  'namespace?': type('string').describe(
    'Namespace is the metadata.namespace of the referenced ConfigMap.\nThis field is required in all cases.',
  ),
  'resourceVersion?': type('string').describe(
    'ResourceVersion is the metadata.ResourceVersion of the referenced ConfigMap.\nThis field is forbidden in Node.Spec, and required in Node.Status.\n+optional',
  ),
  'uid?': type('string').describe(
    'UID is the metadata.UID of the referenced ConfigMap.\nThis field is forbidden in Node.Spec, and required in Node.Status.\n+optional',
  ),
})

export type V1ConfigMapNodeConfigSource = typeof V1ConfigMapNodeConfigSourceSchema.infer

export const V1NodeConfigSourceSchema = type({
  'configMap?': V1ConfigMapNodeConfigSourceSchema.describe(
    "ConfigMap is a reference to a Node's ConfigMap",
  ),
})

export type V1NodeConfigSource = typeof V1NodeConfigSourceSchema.infer

export const V1TaintSchema = type({
  'effect?': V1TaintEffectSchema.describe(
    'Required. The effect of the taint on pods\nthat do not tolerate the taint.\nValid effects are NoSchedule, PreferNoSchedule and NoExecute.',
  ),
  'key?': type('string').describe('Required. The taint key to be applied to a node.'),
  'timeAdded?': type('string').describe(
    'TimeAdded represents the time at which the taint was added.\n+optional',
  ),
  'value?': type('string').describe('The taint value corresponding to the taint key.\n+optional'),
})

export type V1Taint = typeof V1TaintSchema.infer

export const V1NodeSpecSchema = type({
  'configSource?': V1NodeConfigSourceSchema.describe(
    "Deprecated: Previously used to specify the source of the node's configuration for the DynamicKubeletConfig feature. This feature is removed.\n+optional",
  ),
  'externalID?': type('string').describe(
    'Deprecated. Not all kubelets will set this field. Remove field after 1.13.\nsee: https://issues.k8s.io/61966\n+optional',
  ),
  'podCIDR?': type('string').describe(
    'PodCIDR represents the pod IP range assigned to the node.\n+optional',
  ),
  'podCIDRs?': type('string[]').describe(
    'podCIDRs represents the IP ranges assigned to the node for usage by Pods on that node. If this\nfield is specified, the 0th entry must match the podCIDR field. It may contain at most 1 value for\neach of IPv4 and IPv6.\n+optional\n+patchStrategy=merge\n+listType=set',
  ),
  'providerID?': type('string').describe(
    'ID of the node assigned by the cloud provider in the format: <ProviderName>://<ProviderSpecificNodeID>\n+optional',
  ),
  'taints?': type(V1TaintSchema)
    .array()
    .describe("If specified, the node's taints.\n+optional\n+listType=atomic"),
  'unschedulable?': type('boolean').describe(
    'Unschedulable controls node schedulability of new pods. By default, node is schedulable.\nMore info: https://kubernetes.io/docs/concepts/nodes/node/#manual-node-administration\n+optional',
  ),
})

export type V1NodeSpec = typeof V1NodeSpecSchema.infer

export const V1NodeAddressTypeSchema = type(
  "'Hostname' | 'InternalIP' | 'ExternalIP' | 'InternalDNS' | 'ExternalDNS'",
)

export type V1NodeAddressType = typeof V1NodeAddressTypeSchema.infer

export const V1NodeAddressSchema = type({
  'address?': type('string').describe('The node address.'),
  'type?': V1NodeAddressTypeSchema.describe(
    'Node address type, one of Hostname, ExternalIP or InternalIP.',
  ),
})

export type V1NodeAddress = typeof V1NodeAddressSchema.infer

export const V1NodeConditionTypeSchema = type(
  "'Ready' | 'MemoryPressure' | 'DiskPressure' | 'PIDPressure' | 'NetworkUnavailable'",
)

export type V1NodeConditionType = typeof V1NodeConditionTypeSchema.infer

export const V1NodeConditionSchema = type({
  'lastHeartbeatTime?': type('string').describe(
    'Last time we got an update on a given condition.\n+optional',
  ),
  'lastTransitionTime?': type('string').describe(
    'Last time the condition transit from one status to another.\n+optional',
  ),
  'message?': type('string').describe(
    'Human readable message indicating details about last transition.\n+optional',
  ),
  'reason?': type('string').describe(
    "(brief) reason for the condition's last transition.\n+optional",
  ),
  'status?': K8sIoApiCoreV1ConditionStatusSchema.describe(
    'Status of the condition, one of True, False, Unknown.',
  ),
  'type?': V1NodeConditionTypeSchema.describe('Type of node condition.'),
})

export type V1NodeCondition = typeof V1NodeConditionSchema.infer

export const V1NodeConfigStatusSchema = type({
  'active?': V1NodeConfigSourceSchema.describe(
    'Active reports the checkpointed config the node is actively using.\nActive will represent either the current version of the Assigned config,\nor the current LastKnownGood config, depending on whether attempting to use the\nAssigned config results in an error.\n+optional',
  ),
  'assigned?': V1NodeConfigSourceSchema.describe(
    'Assigned reports the checkpointed config the node will try to use.\nWhen Node.Spec.ConfigSource is updated, the node checkpoints the associated\nconfig payload to local disk, along with a record indicating intended\nconfig. The node refers to this record to choose its config checkpoint, and\nreports this record in Assigned. Assigned only updates in the status after\nthe record has been checkpointed to disk. When the Kubelet is restarted,\nit tries to make the Assigned config the Active config by loading and\nvalidating the checkpointed payload identified by Assigned.\n+optional',
  ),
  'error?': type('string').describe(
    'Error describes any problems reconciling the Spec.ConfigSource to the Active config.\nErrors may occur, for example, attempting to checkpoint Spec.ConfigSource to the local Assigned\nrecord, attempting to checkpoint the payload associated with Spec.ConfigSource, attempting\nto load or validate the Assigned config, etc.\nErrors may occur at different points while syncing config. Earlier errors (e.g. download or\ncheckpointing errors) will not result in a rollback to LastKnownGood, and may resolve across\nKubelet retries. Later errors (e.g. loading or validating a checkpointed config) will result in\na rollback to LastKnownGood. In the latter case, it is usually possible to resolve the error\nby fixing the config assigned in Spec.ConfigSource.\nYou can find additional information for debugging by searching the error message in the Kubelet log.\nError is a human-readable description of the error state; machines can check whether or not Error\nis empty, but should not rely on the stability of the Error text across Kubelet versions.\n+optional',
  ),
  'lastKnownGood?': V1NodeConfigSourceSchema.describe(
    "LastKnownGood reports the checkpointed config the node will fall back to\nwhen it encounters an error attempting to use the Assigned config.\nThe Assigned config becomes the LastKnownGood config when the node determines\nthat the Assigned config is stable and correct.\nThis is currently implemented as a 10-minute soak period starting when the local\nrecord of Assigned config is updated. If the Assigned config is Active at the end\nof this period, it becomes the LastKnownGood. Note that if Spec.ConfigSource is\nreset to nil (use local defaults), the LastKnownGood is also immediately reset to nil,\nbecause the local default config is always assumed good.\nYou should not make assumptions about the node's method of determining config stability\nand correctness, as this may change or become configurable in the future.\n+optional",
  ),
})

export type V1NodeConfigStatus = typeof V1NodeConfigStatusSchema.infer

export const V1DaemonEndpointSchema = type({
  'Port?': type('number.integer').describe('Port number of the given endpoint.'),
})

export type V1DaemonEndpoint = typeof V1DaemonEndpointSchema.infer

export const V1NodeDaemonEndpointsSchema = type({
  'kubeletEndpoint?': V1DaemonEndpointSchema.describe(
    'Endpoint on which Kubelet is listening.\n+optional',
  ),
})

export type V1NodeDaemonEndpoints = typeof V1NodeDaemonEndpointsSchema.infer

export const V1NodeFeaturesSchema = type({
  'supplementalGroupsPolicy?': type('boolean').describe(
    'SupplementalGroupsPolicy is set to true if the runtime supports SupplementalGroupsPolicy and ContainerUser.\n+optional',
  ),
})

export type V1NodeFeatures = typeof V1NodeFeaturesSchema.infer

export const V1ContainerImageSchema = type({
  'names?': type('string[]').describe(
    'Names by which this image is known.\ne.g. ["kubernetes.example/hyperkube:v1.0.7", "cloud-vendor.registry.example/cloud-vendor/hyperkube:v1.0.7"]\n+optional\n+listType=atomic',
  ),
  'sizeBytes?': type('number.integer').describe('The size of the image in bytes.\n+optional'),
})

export type V1ContainerImage = typeof V1ContainerImageSchema.infer

export const V1NodeSwapStatusSchema = type({
  'capacity?': type('number.integer').describe('Total amount of swap memory in bytes.\n+optional'),
})

export type V1NodeSwapStatus = typeof V1NodeSwapStatusSchema.infer

export const V1NodeSystemInfoSchema = type({
  'architecture?': type('string').describe('The Architecture reported by the node'),
  'bootID?': type('string').describe('Boot ID reported by the node.'),
  'containerRuntimeVersion?': type('string').describe(
    'ContainerRuntime Version reported by the node through runtime remote API (e.g. containerd://1.4.2).',
  ),
  'kernelVersion?': type('string').describe(
    "Kernel Version reported by the node from 'uname -r' (e.g. 3.16.0-0.bpo.4-amd64).",
  ),
  'kubeProxyVersion?': type('string').describe(
    'Deprecated: KubeProxy Version reported by the node.',
  ),
  'kubeletVersion?': type('string').describe('Kubelet Version reported by the node.'),
  'machineID?': type('string').describe(
    'MachineID reported by the node. For unique machine identification\nin the cluster this field is preferred. Learn more from man(5)\nmachine-id: http://man7.org/linux/man-pages/man5/machine-id.5.html',
  ),
  'operatingSystem?': type('string').describe('The Operating System reported by the node'),
  'osImage?': type('string').describe(
    'OS Image reported by the node from /etc/os-release (e.g. Debian GNU/Linux 7 (wheezy)).',
  ),
  'swap?': V1NodeSwapStatusSchema.describe('Swap Info reported by the node.'),
  'systemUUID?': type('string').describe(
    'SystemUUID reported by the node. For unique machine identification\nMachineID is preferred. This field is specific to Red Hat hosts\nhttps://access.redhat.com/documentation/en-us/red_hat_subscription_management/1/html/rhsm/uuid',
  ),
})

export type V1NodeSystemInfo = typeof V1NodeSystemInfoSchema.infer

export const V1NodePhaseSchema = type("'Pending' | 'Running' | 'Terminated'")

export type V1NodePhase = typeof V1NodePhaseSchema.infer

export const V1NodeRuntimeHandlerFeaturesSchema = type({
  'recursiveReadOnlyMounts?': type('boolean').describe(
    'RecursiveReadOnlyMounts is set to true if the runtime handler supports RecursiveReadOnlyMounts.\n+optional',
  ),
  'userNamespaces?': type('boolean').describe(
    'UserNamespaces is set to true if the runtime handler supports UserNamespaces, including for volumes.\n+featureGate=UserNamespacesSupport\n+optional',
  ),
})

export type V1NodeRuntimeHandlerFeatures = typeof V1NodeRuntimeHandlerFeaturesSchema.infer

export const V1NodeRuntimeHandlerSchema = type({
  'features?': V1NodeRuntimeHandlerFeaturesSchema.describe('Supported features.\n+optional'),
  'name?': type('string').describe(
    'Runtime handler name.\nEmpty for the default runtime handler.\n+optional',
  ),
})

export type V1NodeRuntimeHandler = typeof V1NodeRuntimeHandlerSchema.infer

export const V1AttachedVolumeSchema = type({
  'devicePath?': type('string').describe(
    'DevicePath represents the device path where the volume should be available',
  ),
  'name?': type('string').describe('Name of the attached volume'),
})

export type V1AttachedVolume = typeof V1AttachedVolumeSchema.infer

export const V1NodeStatusSchema = type({
  'addresses?': type(V1NodeAddressSchema)
    .array()
    .describe(
      "List of addresses reachable to the node.\nQueried from cloud provider, if available.\nMore info: https://kubernetes.io/docs/reference/node/node-status/#addresses\nNote: This field is declared as mergeable, but the merge key is not sufficiently\nunique, which can cause data corruption when it is merged. Callers should instead\nuse a full-replacement patch. See https://pr.k8s.io/79391 for an example.\nConsumers should assume that addresses can change during the\nlifetime of a Node. However, there are some exceptions where this may not\nbe possible, such as Pods that inherit a Node's address in its own status or\nconsumers of the downward API (status.hostIP).\n+optional\n+patchMergeKey=type\n+patchStrategy=merge\n+listType=map\n+listMapKey=type",
    ),
  'allocatable?': V1ResourceListSchema.describe(
    'Allocatable represents the resources of a node that are available for scheduling.\nDefaults to Capacity.\n+optional',
  ),
  'capacity?': V1ResourceListSchema.describe(
    'Capacity represents the total resources of a node.\nMore info: https://kubernetes.io/docs/reference/node/node-status/#capacity\n+optional',
  ),
  'conditions?': type(V1NodeConditionSchema)
    .array()
    .describe(
      'Conditions is an array of current observed node conditions.\nMore info: https://kubernetes.io/docs/reference/node/node-status/#condition\n+optional\n+patchMergeKey=type\n+patchStrategy=merge\n+listType=map\n+listMapKey=type',
    ),
  'config?': V1NodeConfigStatusSchema.describe(
    'Status of the config assigned to the node via the dynamic Kubelet config feature.\n+optional',
  ),
  'daemonEndpoints?': V1NodeDaemonEndpointsSchema.describe(
    'Endpoints of daemons running on the Node.\n+optional',
  ),
  'declaredFeatures?': type('string[]').describe(
    'DeclaredFeatures represents the features related to feature gates that are declared by the node.\n+featureGate=NodeDeclaredFeatures\n+optional\n+listType=atomic',
  ),
  'features?': V1NodeFeaturesSchema.describe(
    'Features describes the set of features implemented by the CRI implementation.\n+featureGate=SupplementalGroupsPolicy\n+optional',
  ),
  'images?': type(V1ContainerImageSchema)
    .array()
    .describe('List of container images on this node\n+optional\n+listType=atomic'),
  'nodeInfo?': V1NodeSystemInfoSchema.describe(
    'Set of ids/uuids to uniquely identify the node.\nMore info: https://kubernetes.io/docs/reference/node/node-status/#info\n+optional',
  ),
  'phase?': V1NodePhaseSchema.describe(
    'NodePhase is the recently observed lifecycle phase of the node.\nMore info: https://kubernetes.io/docs/concepts/nodes/node/#phase\nThe field is never populated, and now is deprecated.\n+optional',
  ),
  'runtimeHandlers?': type(V1NodeRuntimeHandlerSchema)
    .array()
    .describe(
      'The available runtime handlers.\n+featureGate=UserNamespacesSupport\n+optional\n+listType=atomic',
    ),
  'volumesAttached?': type(V1AttachedVolumeSchema)
    .array()
    .describe('List of volumes that are attached to the node.\n+optional\n+listType=atomic'),
  'volumesInUse?': type('string[]').describe(
    'List of attachable volumes in use (mounted) by the node.\n+optional\n+listType=atomic',
  ),
})

export type V1NodeStatus = typeof V1NodeStatusSchema.infer

export const KubernetesKubernetesNodeResponseSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
  ),
  'metadata?': V1ObjectMetaSchema.describe(
    "Standard object's metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional",
  ),
  'spec?': V1NodeSpecSchema.describe(
    'Spec defines the behavior of a node.\nhttps://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
  ),
  'status?': V1NodeStatusSchema.describe(
    'Most recently observed status of the node.\nPopulated by the system.\nRead-only.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
  ),
})

export type KubernetesKubernetesNodeResponse = typeof KubernetesKubernetesNodeResponseSchema.infer

export const V1PodConditionSchema = type({
  'lastProbeTime?': type('string').describe('Last time we probed the condition.\n+optional'),
  'lastTransitionTime?': type('string').describe(
    'Last time the condition transitioned from one status to another.\n+optional',
  ),
  'message?': type('string').describe(
    'Human-readable message indicating details about last transition.\n+optional',
  ),
  'observedGeneration?': type('number.integer').describe(
    'If set, this represents the .metadata.generation that the pod condition was set based upon.\nThe PodObservedGenerationTracking feature gate must be enabled to use this field.\n+featureGate=PodObservedGenerationTracking\n+optional',
  ),
  'reason?': type('string').describe(
    "Unique, one-word, CamelCase reason for the condition's last transition.\n+optional",
  ),
  'status?': K8sIoApiCoreV1ConditionStatusSchema.describe(
    'Status is the status of the condition.\nCan be True, False, Unknown.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-conditions',
  ),
  'type?': V1PodConditionTypeSchema.describe(
    'Type is the type of the condition.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-conditions',
  ),
})

export type V1PodCondition = typeof V1PodConditionSchema.infer

export const V1ResourceHealthStatusSchema = type("'Healthy' | 'Unhealthy' | 'Unknown'")

export type V1ResourceHealthStatus = typeof V1ResourceHealthStatusSchema.infer

export const V1ResourceHealthSchema = type({
  'health?': V1ResourceHealthStatusSchema.describe(
    "Health of the resource.\ncan be one of:\n - Healthy: operates as normal\n - Unhealthy: reported unhealthy. We consider this a temporary health issue\n              since we do not have a mechanism today to distinguish\n              temporary and permanent issues.\n - Unknown: The status cannot be determined.\n            For example, Device Plugin got unregistered and hasn't been re-registered since.\n\nIn future we may want to introduce the PermanentlyUnhealthy Status.",
  ),
  'resourceID?': type('string').describe(
    'ResourceID is the unique identifier of the resource. See the ResourceID type for more information.',
  ),
})

export type V1ResourceHealth = typeof V1ResourceHealthSchema.infer

export const V1ResourceStatusSchema = type({
  'name?': V1ResourceNameSchema.describe(
    'Name of the resource. Must be unique within the pod and in case of non-DRA resource, match one of the resources from the pod spec.\nFor DRA resources, the value must be "claim:<claim_name>/<request>".\nWhen this status is reported about a container, the "claim_name" and "request" must match one of the claims of this container.\n+required',
  ),
  'resources?': type(V1ResourceHealthSchema)
    .array()
    .describe(
      'List of unique resources health. Each element in the list contains an unique resource ID and its health.\nAt a minimum, for the lifetime of a Pod, resource ID must uniquely identify the resource allocated to the Pod on the Node.\nIf other Pod on the same Node reports the status with the same resource ID, it must be the same resource they share.\nSee ResourceID type definition for a specific format it has in various use cases.\n+listType=map\n+listMapKey=resourceID',
    ),
})

export type V1ResourceStatus = typeof V1ResourceStatusSchema.infer

export const V1ContainerStateRunningSchema = type({
  'startedAt?': type('string').describe(
    'Time at which the container was last (re-)started\n+optional',
  ),
})

export type V1ContainerStateRunning = typeof V1ContainerStateRunningSchema.infer

export const V1ContainerStateTerminatedSchema = type({
  'containerID?': type('string').describe(
    "Container's ID in the format '<type>://<container_id>'\n+optional",
  ),
  'exitCode?': type('number.integer').describe(
    'Exit status from the last termination of the container',
  ),
  'finishedAt?': type('string').describe('Time at which the container last terminated\n+optional'),
  'message?': type('string').describe(
    'Message regarding the last termination of the container\n+optional',
  ),
  'reason?': type('string').describe(
    '(brief) reason from the last termination of the container\n+optional',
  ),
  'signal?': type('number.integer').describe(
    'Signal from the last termination of the container\n+optional',
  ),
  'startedAt?': type('string').describe(
    'Time at which previous execution of the container started\n+optional',
  ),
})

export type V1ContainerStateTerminated = typeof V1ContainerStateTerminatedSchema.infer

export const V1ContainerStateWaitingSchema = type({
  'message?': type('string').describe(
    'Message regarding why the container is not yet running.\n+optional',
  ),
  'reason?': type('string').describe('(brief) reason the container is not yet running.\n+optional'),
})

export type V1ContainerStateWaiting = typeof V1ContainerStateWaitingSchema.infer

export const V1ContainerStateSchema = type({
  'running?': V1ContainerStateRunningSchema.describe(
    'Details about a running container\n+optional',
  ),
  'terminated?': V1ContainerStateTerminatedSchema.describe(
    'Details about a terminated container\n+optional',
  ),
  'waiting?': V1ContainerStateWaitingSchema.describe(
    'Details about a waiting container\n+optional',
  ),
})

export type V1ContainerState = typeof V1ContainerStateSchema.infer

export const V1LinuxContainerUserSchema = type({
  'gid?': type('number.integer').describe(
    'GID is the primary gid initially attached to the first process in the container',
  ),
  'supplementalGroups?': type('number.integer[]').describe(
    'SupplementalGroups are the supplemental groups initially attached to the first process in the container\n+optional\n+listType=atomic',
  ),
  'uid?': type('number.integer').describe(
    'UID is the primary uid initially attached to the first process in the container',
  ),
})

export type V1LinuxContainerUser = typeof V1LinuxContainerUserSchema.infer

export const V1ContainerUserSchema = type({
  'linux?': V1LinuxContainerUserSchema.describe(
    'Linux holds user identity information initially attached to the first process of the containers in Linux.\nNote that the actual running identity can be changed if the process has enough privilege to do so.\n+optional',
  ),
})

export type V1ContainerUser = typeof V1ContainerUserSchema.infer

export const V1VolumeMountStatusSchema = type({
  'mountPath?': type('string').describe('MountPath corresponds to the original VolumeMount.'),
  'name?': type('string').describe('Name corresponds to the name of the original VolumeMount.'),
  'readOnly?': type('boolean').describe(
    'ReadOnly corresponds to the original VolumeMount.\n+optional',
  ),
  'recursiveReadOnly?': V1RecursiveReadOnlyModeSchema.describe(
    'RecursiveReadOnly must be set to Disabled, Enabled, or unspecified (for non-readonly mounts).\nAn IfPossible value in the original VolumeMount must be translated to Disabled or Enabled,\ndepending on the mount result.\n+optional',
  ),
})

export type V1VolumeMountStatus = typeof V1VolumeMountStatusSchema.infer

export const V1ContainerStatusSchema = type({
  'allocatedResources?': V1ResourceListSchema.describe(
    'AllocatedResources represents the compute resources allocated for this container by the\nnode. Kubelet sets this value to Container.Resources.Requests upon successful pod admission\nand after successfully admitting desired pod resize.\n+featureGate=InPlacePodVerticalScalingAllocatedStatus\n+optional',
  ),
  'allocatedResourcesStatus?': type(V1ResourceStatusSchema)
    .array()
    .describe(
      'AllocatedResourcesStatus represents the status of various resources\nallocated for this Pod.\n+featureGate=ResourceHealthStatus\n+optional\n+patchMergeKey=name\n+patchStrategy=merge\n+listType=map\n+listMapKey=name',
    ),
  'containerID?': type('string').describe(
    'ContainerID is the ID of the container in the format \'<type>://<container_id>\'.\nWhere type is a container runtime identifier, returned from Version call of CRI API\n(for example "containerd").\n+optional',
  ),
  'image?': type('string').describe(
    'Image is the name of container image that the container is running.\nThe container image may not match the image used in the PodSpec,\nas it may have been resolved by the runtime.\nMore info: https://kubernetes.io/docs/concepts/containers/images.',
  ),
  'imageID?': type('string').describe(
    "ImageID is the image ID of the container's image. The image ID may not\nmatch the image ID of the image used in the PodSpec, as it may have been\nresolved by the runtime.",
  ),
  'lastState?': V1ContainerStateSchema.describe(
    'LastTerminationState holds the last termination state of the container to\nhelp debug container crashes and restarts. This field is not\npopulated if the container is still running and RestartCount is 0.\n+optional',
  ),
  'name?': type('string').describe(
    'Name is a DNS_LABEL representing the unique name of the container.\nEach container in a pod must have a unique name across all container types.\nCannot be updated.',
  ),
  'ready?': type('boolean').describe(
    'Ready specifies whether the container is currently passing its readiness check.\nThe value will change as readiness probes keep executing. If no readiness\nprobes are specified, this field defaults to true once the container is\nfully started (see Started field).\n\nThe value is typically used to determine whether a container is ready to\naccept traffic.',
  ),
  'resources?': V1ResourceRequirementsSchema.describe(
    'Resources represents the compute resource requests and limits that have been successfully\nenacted on the running container after it has been started or has been successfully resized.\n+featureGate=InPlacePodVerticalScaling\n+optional',
  ),
  'restartCount?': type('number.integer').describe(
    'RestartCount holds the number of times the container has been restarted.\nKubelet makes an effort to always increment the value, but there\nare cases when the state may be lost due to node restarts and then the value\nmay be reset to 0. The value is never negative.',
  ),
  'started?': type('boolean').describe(
    'Started indicates whether the container has finished its postStart lifecycle hook\nand passed its startup probe.\nInitialized as false, becomes true after startupProbe is considered\nsuccessful. Resets to false when the container is restarted, or if kubelet\nloses state temporarily. In both cases, startup probes will run again.\nIs always true when no startupProbe is defined and container is running and\nhas passed the postStart lifecycle hook. The null value must be treated the\nsame as false.\n+optional',
  ),
  'state?': V1ContainerStateSchema.describe(
    "State holds details about the container's current condition.\n+optional",
  ),
  'stopSignal?': V1SignalSchema.describe(
    'StopSignal reports the effective stop signal for this container\n+featureGate=ContainerStopSignals\n+optional',
  ),
  'user?': V1ContainerUserSchema.describe(
    'User represents user identity information initially attached to the first process of the container\n+featureGate=SupplementalGroupsPolicy\n+optional',
  ),
  'volumeMounts?': type(V1VolumeMountStatusSchema)
    .array()
    .describe(
      'Status of volume mounts.\n+optional\n+patchMergeKey=mountPath\n+patchStrategy=merge\n+listType=map\n+listMapKey=mountPath',
    ),
})

export type V1ContainerStatus = typeof V1ContainerStatusSchema.infer

export const V1ContainerExtendedResourceRequestSchema = type({
  'containerName?': type('string').describe('The name of the container requesting resources.'),
  'requestName?': type('string').describe(
    'The name of the request in the special ResourceClaim which corresponds to the extended resource.',
  ),
  'resourceName?': type('string').describe(
    'The name of the extended resource in that container which gets backed by DRA.',
  ),
})

export type V1ContainerExtendedResourceRequest =
  typeof V1ContainerExtendedResourceRequestSchema.infer

export const V1PodExtendedResourceClaimStatusSchema = type({
  'requestMappings?': type(V1ContainerExtendedResourceRequestSchema)
    .array()
    .describe(
      'RequestMappings identifies the mapping of <container, extended resource backed by DRA> to  device request\nin the generated ResourceClaim.\n+listType=atomic',
    ),
  'resourceClaimName?': type('string').describe(
    'ResourceClaimName is the name of the ResourceClaim that was\ngenerated for the Pod in the namespace of the Pod.',
  ),
})

export type V1PodExtendedResourceClaimStatus = typeof V1PodExtendedResourceClaimStatusSchema.infer

export const V1HostIPSchema = type({
  'ip?': type('string').describe('IP is the IP address assigned to the host\n+required'),
})

export type V1HostIP = typeof V1HostIPSchema.infer

export const V1PodPhaseSchema = type("'Pending' | 'Running' | 'Succeeded' | 'Failed' | 'Unknown'")

export type V1PodPhase = typeof V1PodPhaseSchema.infer

export const V1PodIPSchema = type({
  'ip?': type('string').describe('IP is the IP address assigned to the pod\n+required'),
})

export type V1PodIP = typeof V1PodIPSchema.infer

export const V1PodQOSClassSchema = type("'Guaranteed' | 'Burstable' | 'BestEffort'")

export type V1PodQOSClass = typeof V1PodQOSClassSchema.infer

export const V1PodResizeStatusSchema = type("'InProgress' | 'Deferred' | 'Infeasible'")

export type V1PodResizeStatus = typeof V1PodResizeStatusSchema.infer

export const V1PodResourceClaimStatusSchema = type({
  'name?': type('string').describe(
    'Name uniquely identifies this resource claim inside the pod.\nThis must match the name of an entry in pod.spec.resourceClaims,\nwhich implies that the string must be a DNS_LABEL.',
  ),
  'resourceClaimName?': type('string').describe(
    'ResourceClaimName is the name of the ResourceClaim that was\ngenerated for the Pod in the namespace of the Pod. If this is\nunset, then generating a ResourceClaim was not necessary. The\npod.spec.resourceClaims entry can be ignored in this case.\n\n+optional',
  ),
})

export type V1PodResourceClaimStatus = typeof V1PodResourceClaimStatusSchema.infer

export const V1PodStatusSchema = type({
  'allocatedResources?': V1ResourceListSchema.describe(
    'AllocatedResources is the total requests allocated for this pod by the node.\nIf pod-level requests are not set, this will be the total requests aggregated\nacross containers in the pod.\n+featureGate=InPlacePodLevelResourcesVerticalScaling\n+optional',
  ),
  'conditions?': type(V1PodConditionSchema)
    .array()
    .describe(
      'Current service state of pod.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-conditions\n+optional\n+patchMergeKey=type\n+patchStrategy=merge\n+listType=map\n+listMapKey=type',
    ),
  'containerStatuses?': type(V1ContainerStatusSchema)
    .array()
    .describe(
      'Statuses of containers in this pod.\nEach container in the pod should have at most one status in this list,\nand all statuses should be for containers in the pod.\nHowever this is not enforced.\nIf a status for a non-existent container is present in the list, or the list has duplicate names,\nthe behavior of various Kubernetes components is not defined and those statuses might be\nignored.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-and-container-status\n+optional\n+listType=atomic',
    ),
  'ephemeralContainerStatuses?': type(V1ContainerStatusSchema)
    .array()
    .describe(
      'Statuses for any ephemeral containers that have run in this pod.\nEach ephemeral container in the pod should have at most one status in this list,\nand all statuses should be for containers in the pod.\nHowever this is not enforced.\nIf a status for a non-existent container is present in the list, or the list has duplicate names,\nthe behavior of various Kubernetes components is not defined and those statuses might be\nignored.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-and-container-status\n+optional\n+listType=atomic',
    ),
  'extendedResourceClaimStatus?': V1PodExtendedResourceClaimStatusSchema.describe(
    'Status of extended resource claim backed by DRA.\n+featureGate=DRAExtendedResource\n+optional',
  ),
  'hostIP?': type('string').describe(
    'hostIP holds the IP address of the host to which the pod is assigned. Empty if the pod has not started yet.\nA pod can be assigned to a node that has a problem in kubelet which in turns mean that HostIP will\nnot be updated even if there is a node is assigned to pod\n+optional',
  ),
  'hostIPs?': type(V1HostIPSchema)
    .array()
    .describe(
      'hostIPs holds the IP addresses allocated to the host. If this field is specified, the first entry must\nmatch the hostIP field. This list is empty if the pod has not started yet.\nA pod can be assigned to a node that has a problem in kubelet which in turns means that HostIPs will\nnot be updated even if there is a node is assigned to this pod.\n+optional\n+patchStrategy=merge\n+patchMergeKey=ip\n+listType=atomic',
    ),
  'initContainerStatuses?': type(V1ContainerStatusSchema)
    .array()
    .describe(
      'Statuses of init containers in this pod. The most recent successful non-restartable\ninit container will have ready = true, the most recently started container will have\nstartTime set.\nEach init container in the pod should have at most one status in this list,\nand all statuses should be for containers in the pod.\nHowever this is not enforced.\nIf a status for a non-existent container is present in the list, or the list has duplicate names,\nthe behavior of various Kubernetes components is not defined and those statuses might be\nignored.\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/#pod-and-container-status\n+listType=atomic',
    ),
  'message?': type('string').describe(
    'A human readable message indicating details about why the pod is in this condition.\n+optional',
  ),
  'nominatedNodeName?': type('string').describe(
    'nominatedNodeName is set only when this pod preempts other pods on the node, but it cannot be\nscheduled right away as preemption victims receive their graceful termination periods.\nThis field does not guarantee that the pod will be scheduled on this node. Scheduler may decide\nto place the pod elsewhere if other nodes become available sooner. Scheduler may also decide to\ngive the resources on this node to a higher priority pod that is created after preemption.\nAs a result, this field may be different than PodSpec.nodeName when the pod is\nscheduled.\n+optional',
  ),
  'observedGeneration?': type('number.integer').describe(
    'If set, this represents the .metadata.generation that the pod status was set based upon.\nThe PodObservedGenerationTracking feature gate must be enabled to use this field.\n+featureGate=PodObservedGenerationTracking\n+optional',
  ),
  'phase?': V1PodPhaseSchema.describe(
    "The phase of a Pod is a simple, high-level summary of where the Pod is in its lifecycle.\nThe conditions array, the reason and message fields, and the individual container status\narrays contain more detail about the pod's status.\nThere are five possible phase values:\n\nPending: The pod has been accepted by the Kubernetes system, but one or more of the\ncontainer images has not been created. This includes time before being scheduled as\nwell as time spent downloading images over the network, which could take a while.\nRunning: The pod has been bound to a node, and all of the containers have been created.\nAt least one container is still running, or is in the process of starting or restarting.\nSucceeded: All containers in the pod have terminated in success, and will not be restarted.\nFailed: All containers in the pod have terminated, and at least one container has\nterminated in failure. The container either exited with non-zero status or was terminated\nby the system.\nUnknown: For some reason the state of the pod could not be obtained, typically due to an\nerror in communicating with the host of the pod.\n\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-phase\n+optional",
  ),
  'podIP?': type('string').describe(
    'podIP address allocated to the pod. Routable at least within the cluster.\nEmpty if not yet allocated.\n+optional',
  ),
  'podIPs?': type(V1PodIPSchema)
    .array()
    .describe(
      'podIPs holds the IP addresses allocated to the pod. If this field is specified, the 0th entry must\nmatch the podIP field. Pods may be allocated at most 1 value for each of IPv4 and IPv6. This list\nis empty if no IPs have been allocated yet.\n+optional\n+patchStrategy=merge\n+patchMergeKey=ip\n+listType=map\n+listMapKey=ip',
    ),
  'qosClass?': V1PodQOSClassSchema.describe(
    'The Quality of Service (QOS) classification assigned to the pod based on resource requirements\nSee PodQOSClass type for available QOS classes\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-qos/#quality-of-service-classes\n+optional',
  ),
  'reason?': type('string').describe(
    "A brief CamelCase message indicating details about why the pod is in this state.\ne.g. 'Evicted'\n+optional",
  ),
  'resize?': V1PodResizeStatusSchema.describe(
    'Status of resources resize desired for pod\'s containers.\nIt is empty if no resources resize is pending.\nAny changes to container resources will automatically set this to "Proposed"\nDeprecated: Resize status is moved to two pod conditions PodResizePending and PodResizeInProgress.\nPodResizePending will track states where the spec has been resized, but the Kubelet has not yet allocated the resources.\nPodResizeInProgress will track in-progress resizes, and should be present whenever allocated resources != acknowledged resources.\n+featureGate=InPlacePodVerticalScaling\n+optional',
  ),
  'resourceClaimStatuses?': type(V1PodResourceClaimStatusSchema)
    .array()
    .describe(
      'Status of resource claims.\n+patchMergeKey=name\n+patchStrategy=merge,retainKeys\n+listType=map\n+listMapKey=name\n+featureGate=DynamicResourceAllocation\n+optional',
    ),
  'resources?': V1ResourceRequirementsSchema.describe(
    'Resources represents the compute resource requests and limits that have been\napplied at the pod level if pod-level requests or limits are set in\nPodSpec.Resources\n+featureGate=InPlacePodLevelResourcesVerticalScaling\n+optional',
  ),
  'startTime?': type('string').describe(
    'RFC 3339 date and time at which the object was acknowledged by the Kubelet.\nThis is before the Kubelet pulled the container image(s) for the pod.\n+optional',
  ),
})

export type V1PodStatus = typeof V1PodStatusSchema.infer

export const V1PodSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
  ),
  'metadata?': V1ObjectMetaSchema.describe(
    "Standard object's metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional",
  ),
  'spec?': V1PodSpecSchema.describe(
    'Specification of the desired behavior of the pod.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
  ),
  'status?': V1PodStatusSchema.describe(
    'Most recently observed status of the pod.\nThis data may not be up to date.\nPopulated by the system.\nRead-only.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
  ),
})

export type V1Pod = typeof V1PodSchema.infer

export const KubernetesKubernetesPodListResponseSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
  ),
  'items?': type(V1PodSchema)
    .array()
    .describe(
      'List of pods.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md',
    ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
  ),
  'metadata?': V1ListMetaSchema.describe(
    'Standard list metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
  ),
})

export type KubernetesKubernetesPodListResponse =
  typeof KubernetesKubernetesPodListResponseSchema.infer

export const V1ReplicaSetSpecSchema = type({
  'minReadySeconds?': type('number.integer').describe(
    'Minimum number of seconds for which a newly created pod should be ready\nwithout any of its container crashing, for it to be considered available.\nDefaults to 0 (pod will be considered available as soon as it is ready)\n+optional',
  ),
  'replicas?': type('number.integer').describe(
    'Replicas is the number of desired pods.\nThis is a pointer to distinguish between explicit zero and unspecified.\nDefaults to 1.\nMore info: https://kubernetes.io/docs/concepts/workloads/controllers/replicaset\n+optional',
  ),
  'selector?': V1LabelSelectorSchema.describe(
    "Selector is a label query over pods that should match the replica count.\nLabel keys and values that must match in order to be controlled by this replica set.\nIt must match the pod template's labels.\nMore info: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/#label-selectors",
  ),
  'template?': V1PodTemplateSpecSchema.describe(
    'Template is the object that describes the pod that will be created if\ninsufficient replicas are detected.\nMore info: https://kubernetes.io/docs/concepts/workloads/controllers/replicaset/#pod-template\n+optional',
  ),
})

export type V1ReplicaSetSpec = typeof V1ReplicaSetSpecSchema.infer

export const V1ReplicaSetConditionTypeSchema = type("'ReplicaFailure'")

export type V1ReplicaSetConditionType = typeof V1ReplicaSetConditionTypeSchema.infer

export const V1ReplicaSetConditionSchema = type({
  'lastTransitionTime?': type('string').describe(
    'The last time the condition transitioned from one status to another.\n+optional',
  ),
  'message?': type('string').describe(
    'A human readable message indicating details about the transition.\n+optional',
  ),
  'reason?': type('string').describe("The reason for the condition's last transition.\n+optional"),
  'status?': K8sIoApiCoreV1ConditionStatusSchema.describe(
    'Status of the condition, one of True, False, Unknown.',
  ),
  'type?': V1ReplicaSetConditionTypeSchema.describe('Type of replica set condition.'),
})

export type V1ReplicaSetCondition = typeof V1ReplicaSetConditionSchema.infer

export const V1ReplicaSetStatusSchema = type({
  'availableReplicas?': type('number.integer').describe(
    'The number of available non-terminating pods (ready for at least minReadySeconds) for this replica set.\n+optional',
  ),
  'conditions?': type(V1ReplicaSetConditionSchema)
    .array()
    .describe(
      "Represents the latest available observations of a replica set's current state.\n+optional\n+patchMergeKey=type\n+patchStrategy=merge\n+listType=map\n+listMapKey=type",
    ),
  'fullyLabeledReplicas?': type('number.integer').describe(
    'The number of non-terminating pods that have labels matching the labels of the pod template of the replicaset.\n+optional',
  ),
  'observedGeneration?': type('number.integer').describe(
    'ObservedGeneration reflects the generation of the most recently observed ReplicaSet.\n+optional',
  ),
  'readyReplicas?': type('number.integer').describe(
    'The number of non-terminating pods targeted by this ReplicaSet with a Ready Condition.\n+optional',
  ),
  'replicas?': type('number.integer').describe(
    'Replicas is the most recently observed number of non-terminating pods.\nMore info: https://kubernetes.io/docs/concepts/workloads/controllers/replicaset',
  ),
  'terminatingReplicas?': type('number.integer').describe(
    'The number of terminating pods for this replica set. Terminating pods have a non-null .metadata.deletionTimestamp\nand have not yet reached the Failed or Succeeded .status.phase.\n\nThis is a beta field and requires enabling DeploymentReplicaSetTerminatingReplicas feature (enabled by default).\n+optional',
  ),
})

export type V1ReplicaSetStatus = typeof V1ReplicaSetStatusSchema.infer

export const V1ReplicaSetSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
  ),
  'metadata?': V1ObjectMetaSchema.describe(
    "If the Labels of a ReplicaSet are empty, they are defaulted to\nbe the same as the Pod(s) that the ReplicaSet manages.\nStandard object's metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional",
  ),
  'spec?': V1ReplicaSetSpecSchema.describe(
    'Spec defines the specification of the desired behavior of the ReplicaSet.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
  ),
  'status?': V1ReplicaSetStatusSchema.describe(
    'Status is the most recently observed status of the ReplicaSet.\nThis data may be out of date by some window of time.\nPopulated by the system.\nRead-only.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
  ),
})

export type V1ReplicaSet = typeof V1ReplicaSetSchema.infer

export const KubernetesKubernetesReplicaSetListResponseSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
  ),
  'items?': type(V1ReplicaSetSchema)
    .array()
    .describe(
      'List of ReplicaSets.\nMore info: https://kubernetes.io/docs/concepts/workloads/controllers/replicaset',
    ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
  ),
  'metadata?': V1ListMetaSchema.describe(
    'Standard list metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
  ),
})

export type KubernetesKubernetesReplicaSetListResponse =
  typeof KubernetesKubernetesReplicaSetListResponseSchema.infer

export const V1ScopeSelectorOperatorSchema = type("'In' | 'NotIn' | 'Exists' | 'DoesNotExist'")

export type V1ScopeSelectorOperator = typeof V1ScopeSelectorOperatorSchema.infer

export const V1ResourceQuotaScopeSchema = type(
  "'Terminating' | 'NotTerminating' | 'BestEffort' | 'NotBestEffort' | 'PriorityClass' | 'CrossNamespacePodAffinity' | 'VolumeAttributesClass'",
)

export type V1ResourceQuotaScope = typeof V1ResourceQuotaScopeSchema.infer

export const V1ScopedResourceSelectorRequirementSchema = type({
  'operator?': V1ScopeSelectorOperatorSchema.describe(
    "Represents a scope's relationship to a set of values.\nValid operators are In, NotIn, Exists, DoesNotExist.",
  ),
  'scopeName?': V1ResourceQuotaScopeSchema.describe(
    'The name of the scope that the selector applies to.',
  ),
  'values?': type('string[]').describe(
    'An array of string values. If the operator is In or NotIn,\nthe values array must be non-empty. If the operator is Exists or DoesNotExist,\nthe values array must be empty.\nThis array is replaced during a strategic merge patch.\n+optional\n+listType=atomic',
  ),
})

export type V1ScopedResourceSelectorRequirement =
  typeof V1ScopedResourceSelectorRequirementSchema.infer

export const V1ScopeSelectorSchema = type({
  'matchExpressions?': type(V1ScopedResourceSelectorRequirementSchema)
    .array()
    .describe(
      'A list of scope selector requirements by scope of the resources.\n+optional\n+listType=atomic',
    ),
})

export type V1ScopeSelector = typeof V1ScopeSelectorSchema.infer

export const V1ResourceQuotaSpecSchema = type({
  'hard?': V1ResourceListSchema.describe(
    'hard is the set of desired hard limits for each named resource.\nMore info: https://kubernetes.io/docs/concepts/policy/resource-quotas/\n+optional',
  ),
  'scopeSelector?': V1ScopeSelectorSchema.describe(
    'scopeSelector is also a collection of filters like scopes that must match each object tracked by a quota\nbut expressed using ScopeSelectorOperator in combination with possible values.\nFor a resource to match, both scopes AND scopeSelector (if specified in spec), must be matched.\n+optional',
  ),
  'scopes?': type(V1ResourceQuotaScopeSchema)
    .array()
    .describe(
      'A collection of filters that must match each object tracked by a quota.\nIf not specified, the quota matches all objects.\n+optional\n+listType=atomic',
    ),
})

export type V1ResourceQuotaSpec = typeof V1ResourceQuotaSpecSchema.infer

export const V1ResourceQuotaStatusSchema = type({
  'hard?': V1ResourceListSchema.describe(
    'Hard is the set of enforced hard limits for each named resource.\nMore info: https://kubernetes.io/docs/concepts/policy/resource-quotas/\n+optional',
  ),
  'used?': V1ResourceListSchema.describe(
    'Used is the current observed total usage of the resource in the namespace.\n+optional',
  ),
})

export type V1ResourceQuotaStatus = typeof V1ResourceQuotaStatusSchema.infer

export const V1ResourceQuotaSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
  ),
  'metadata?': V1ObjectMetaSchema.describe(
    "Standard object's metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional",
  ),
  'spec?': V1ResourceQuotaSpecSchema.describe(
    'Spec defines the desired quota.\nhttps://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
  ),
  'status?': V1ResourceQuotaStatusSchema.describe(
    'Status defines the actual enforced quota and its current usage.\nhttps://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status\n+optional',
  ),
})

export type V1ResourceQuota = typeof V1ResourceQuotaSchema.infer

export const KubernetesKubernetesResourceQuotaListResponseSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
  ),
  'items?': type(V1ResourceQuotaSchema)
    .array()
    .describe(
      'Items is a list of ResourceQuota objects.\nMore info: https://kubernetes.io/docs/concepts/policy/resource-quotas/',
    ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
  ),
  'metadata?': V1ListMetaSchema.describe(
    'Standard list metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
  ),
})

export type KubernetesKubernetesResourceQuotaListResponse =
  typeof KubernetesKubernetesResourceQuotaListResponseSchema.infer

export const KubernetesDescribeResourceResponseSchema = type({ 'describe?': 'string' })

export type KubernetesDescribeResourceResponse =
  typeof KubernetesDescribeResourceResponseSchema.infer

export const KubernetesDrainNodePayloadSchema = type({
  'DeleteEmptyDirData?': type('boolean').describe(
    'DeleteEmptyDirData allows eviction of pods using emptyDir volumes, whose data is lost once the pod is deleted.',
  ),
  'DisableEviction?': type('boolean').describe(
    'DisableEviction forces the use of direct pod deletion instead of the eviction API, ignoring any configured PodDisruptionBudgets.',
  ),
  'Force?': type('boolean').describe(
    'Force allows deletion of standalone pods not managed by a controller.',
  ),
  'GracePeriodSeconds?': type('number.integer').describe(
    "GracePeriodSeconds overrides each pod's termination grace period. -1 uses the pod's own grace period.",
  ),
  'IgnoreDaemonSets?': type('boolean').describe(
    'IgnoreDaemonSets skips DaemonSet-managed pods, which would otherwise block the drain.',
  ),
  'TimeoutSeconds?': type('number.integer').describe(
    'TimeoutSeconds is the overall time to wait for the drain to complete. Defaults to 60 when omitted.',
  ),
})

export type KubernetesDrainNodePayload = typeof KubernetesDrainNodePayloadSchema.infer

export const KubernetesKubernetesVersionResponseSchema = type({
  'buildDate?': 'string',
  'compiler?': 'string',
  'emulationMajor?': type('string').describe(
    'EmulationMajor is the major version of the emulation version',
  ),
  'emulationMinor?': type('string').describe(
    'EmulationMinor is the minor version of the emulation version',
  ),
  'gitCommit?': 'string',
  'gitTreeState?': 'string',
  'gitVersion?': 'string',
  'goVersion?': 'string',
  'major?': type('string').describe('Major is the major version of the binary version'),
  'minCompatibilityMajor?': type('string').describe(
    'MinCompatibilityMajor is the major version of the minimum compatibility version',
  ),
  'minCompatibilityMinor?': type('string').describe(
    'MinCompatibilityMinor is the minor version of the minimum compatibility version',
  ),
  'minor?': type('string').describe('Minor is the minor version of the binary version'),
  'platform?': 'string',
  'supportsPodRestart?': type('boolean').describe(
    'SupportsPodRestart is true when the cluster exposes the `pods/restart`\nsubresource via API discovery — i.e. the feature gate is enabled and\nthe cluster version is recent enough. This is the authoritative\nsignal for whether Portainer can call the pod-restart endpoint, and\nis preferred over a raw Kubernetes-version comparison.',
  ),
})

export type KubernetesKubernetesVersionResponse =
  typeof KubernetesKubernetesVersionResponseSchema.infer

export const KubernetesManifestDryRunPayloadSchema = type({
  'manifests?': type('string[]').describe(
    'The manifests to validate. Each entry may hold several YAML documents separated by "---".',
  ),
  'namespace?': type('string').describe(
    'The namespace applied to namespaced resources that do not declare one. A resource declaring a different namespace is rejected.',
  ),
})

export type KubernetesManifestDryRunPayload = typeof KubernetesManifestDryRunPayloadSchema.infer

export const KubernetesManifestDryRunResultSchema = type({
  'documentIndex?': type('number.integer').describe(
    'The zero-based position of the document among the non-empty documents of all manifests. It identifies a document rejected before its resource could be named, such as malformed YAML.',
  ),
  'kind?': 'string',
  'message?': type('string').describe(
    'The reason the resource was rejected. Empty when the resource passed.',
  ),
  'name?': 'string',
  'namespace?': 'string',
  'status?': type('string').describe('Either "pass" or "fail".'),
})

export type KubernetesManifestDryRunResult = typeof KubernetesManifestDryRunResultSchema.infer

export const KubernetesManifestDryRunResponseSchema = type({
  'results?': type(KubernetesManifestDryRunResultSchema).array(),
})

export type KubernetesManifestDryRunResponse = typeof KubernetesManifestDryRunResponseSchema.infer

export const KubernetesNamespacesToggleSystemPayloadSchema = type({
  'System?': type('boolean').describe('Toggle the system state of this namespace to true or false'),
})

export type KubernetesNamespacesToggleSystemPayload =
  typeof KubernetesNamespacesToggleSystemPayloadSchema.infer

export const PortainerLDAPGroupSearchSettingsSchema = type({
  'GroupAttribute?': type('string').describe('LDAP attribute which denotes the group membership'),
  'GroupBaseDN?': type('string').describe(
    'The distinguished name of the element from which the LDAP server will search for groups',
  ),
  'GroupFilter?': type('string').describe(
    'The LDAP search filter used to select group elements, optional',
  ),
})

export type PortainerLDAPGroupSearchSettings = typeof PortainerLDAPGroupSearchSettingsSchema.infer

export const PortainerLDAPSearchSettingsSchema = type({
  'BaseDN?': type('string').describe(
    'The distinguished name of the element from which the LDAP server will search for users',
  ),
  'Filter?': type('string').describe('Optional LDAP search filter used to select user elements'),
  'UserNameAttribute?': type('string').describe('LDAP attribute which denotes the username'),
})

export type PortainerLDAPSearchSettings = typeof PortainerLDAPSearchSettingsSchema.infer

export const PortainerTLSConfigurationSchema = type({
  TLS: type('boolean').describe('Use TLS'),
  'TLSCACert?': type('string').describe('Path to the TLS CA certificate file'),
  'TLSCert?': type('string').describe('Path to the TLS client certificate file'),
  'TLSKey?': type('string').describe('Path to the TLS client key file'),
  TLSSkipVerify: type('boolean').describe('Skip the verification of the server TLS certificate'),
})

export type PortainerTLSConfiguration = typeof PortainerTLSConfigurationSchema.infer

export const PortainerLDAPSettingsSchema = type({
  'AnonymousMode?': type('boolean').describe(
    'Enable this option if the server is configured for Anonymous access. When enabled, ReaderDN and Password will not be used',
  ),
  'AutoCreateUsers?': type('boolean').describe(
    'Automatically provision users and assign them to matching LDAP group names',
  ),
  'GroupSearchSettings?': type(PortainerLDAPGroupSearchSettingsSchema).array(),
  'Password?': type('string').describe('Password of the account that will be used to search users'),
  'ReaderDN?': type('string').describe('Account that will be used to search for users'),
  'SearchSettings?': type(PortainerLDAPSearchSettingsSchema).array(),
  'StartTLS?': type('boolean').describe('Whether LDAP connection should use StartTLS'),
  'TLSConfig?': PortainerTLSConfigurationSchema,
  'URL?': type('string').describe('URL or IP address of the LDAP server'),
})

export type PortainerLDAPSettings = typeof PortainerLDAPSettingsSchema.infer

export const LdapCheckPayloadSchema = type({ 'LDAPSettings?': PortainerLDAPSettingsSchema })

export type LdapCheckPayload = typeof LdapCheckPayloadSchema.infer

export const MotdMotdSchema = type({
  'ContentLayout?': type({ '[string]': 'string' }),
  'Hash?': 'number.integer[]',
  'Message?': 'string',
  'Style?': 'string',
  'Title?': 'string',
})

export type MotdMotd = typeof MotdMotdSchema.infer

export const Oauth2AuthStyleSchema = type('0 | 1 | 2')

export type Oauth2AuthStyle = typeof Oauth2AuthStyleSchema.infer

export const PlatformContainerPlatformSchema = type(
  "'Docker' | 'Docker Standalone' | 'Docker Swarm' | 'Kubernetes' | 'Podman'",
)

export type PlatformContainerPlatform = typeof PlatformContainerPlatformSchema.infer

export const PortainerAPIKeySchema = type({
  'dateCreated?': type('number.integer').describe(
    'Unix timestamp (UTC) when the API key was created',
  ),
  'description?': 'string',
  'digest?': type('string').describe('Digest represents SHA256 hash of the raw API key'),
  'id?': 'number.integer',
  'lastUsed?': type('number.integer').describe(
    'Unix timestamp (UTC) when the API key was last used',
  ),
  'prefix?': type('string').describe('API key identifier (7 char prefix)'),
  'userId?': 'number.integer',
})

export type PortainerAPIKey = typeof PortainerAPIKeySchema.infer

export const PortainerSourceStatusSchema = type('0 | 1 | 2')

export type PortainerSourceStatus = typeof PortainerSourceStatusSchema.infer

export const PortainerArtifactFileSchema = type({
  'hash?': 'string',
  'path?': 'string',
  'pathError?': 'string',
  'pathStatus?': PortainerSourceStatusSchema,
  'ref?': 'string',
  'refError?': 'string',
  'refStatus?': PortainerSourceStatusSchema,
  'sourceId?': 'number.integer',
})

export type PortainerArtifactFile = typeof PortainerArtifactFileSchema.infer

export const PortainerArtifactSchema = type({
  'edgeGroups?': 'number.integer[]',
  'edgeStackId?': 'number.integer',
  'envGroups?': 'number.integer[]',
  'envIds?': 'number.integer[]',
  'files?': type(PortainerArtifactFileSchema).array(),
  'stackId?': 'number.integer',
})

export type PortainerArtifact = typeof PortainerArtifactSchema.infer

export const PortainerAuthenticationMethodSchema = type('0 | 1 | 2 | 3')

export type PortainerAuthenticationMethod = typeof PortainerAuthenticationMethodSchema.infer

export const PortainerAuthorizationsSchema = type({ '[string]': 'boolean' })

export type PortainerAuthorizations = typeof PortainerAuthorizationsSchema.infer

export const PortainerAutoUpdateSettingsSchema = type({
  'ForcePullImage?': type('boolean').describe('Pull latest image'),
  'ForceUpdate?': type('boolean').describe('Force update ignores repo changes'),
  'Interval?': type('string').describe(
    'Auto update interval\nDeprecated: polling interval now lives on the associated Source (Source.Interval).\nKept for DB backwards-compatibility only; new code must not read or write this field.',
  ),
  'JobID?': type('string').describe('Autoupdate job id'),
  'Webhook?': type('string').describe('A UUID generated from client'),
})

export type PortainerAutoUpdateSettings = typeof PortainerAutoUpdateSettingsSchema.infer

export const PortainerAzureCredentialsSchema = type({
  ApplicationID: type('string').describe('Azure application ID'),
  AuthenticationKey: type('string').describe('Azure authentication key'),
  TenantID: type('string').describe('Azure tenant ID'),
})

export type PortainerAzureCredentials = typeof PortainerAzureCredentialsSchema.infer

export const PortainerResourceAccessLevelSchema = type('0 | 1')

export type PortainerResourceAccessLevel = typeof PortainerResourceAccessLevelSchema.infer

export const PortainerTeamResourceAccessSchema = type({
  'AccessLevel?': PortainerResourceAccessLevelSchema,
  'TeamId?': 'number.integer',
})

export type PortainerTeamResourceAccess = typeof PortainerTeamResourceAccessSchema.infer

export const PortainerResourceControlTypeSchema = type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9')

export type PortainerResourceControlType = typeof PortainerResourceControlTypeSchema.infer

export const PortainerUserResourceAccessSchema = type({
  'AccessLevel?': PortainerResourceAccessLevelSchema,
  'UserId?': 'number.integer',
})

export type PortainerUserResourceAccess = typeof PortainerUserResourceAccessSchema.infer

export const PortainerResourceControlSchema = type({
  'AccessLevel?': PortainerResourceAccessLevelSchema,
  'AdministratorsOnly?': type('boolean').describe('Permit access to resource only to admins'),
  'Id?': type('number.integer').describe('ResourceControl Identifier'),
  'OwnerId?': type('number.integer').describe('Deprecated fields\nDeprecated in DBVersion == 2'),
  'Public?': type('boolean').describe('Permit access to the associated resource to any user'),
  'ResourceId?': type('string').describe(
    'Docker resource identifier on which access control will be applied.\\\nIn the case of a resource control applied to a stack, use the stack name as identifier',
  ),
  'SubResourceIds?': type('string[]').describe(
    'List of Docker resources that will inherit this access control',
  ),
  'System?': 'boolean',
  'TeamAccesses?': type(PortainerTeamResourceAccessSchema).array(),
  'Type?': PortainerResourceControlTypeSchema.describe(
    'Type of Docker resource. Valid values are: 1- container, 2 -service\n3 - volume, 4 - secret, 5 - stack, 6 - config or 7 - custom template',
  ),
  'UserAccesses?': type(PortainerUserResourceAccessSchema).array(),
})

export type PortainerResourceControl = typeof PortainerResourceControlSchema.infer

export const PortainerCustomTemplateSchema = type({
  'CreatedByUserId?': type('number.integer').describe('User identifier who created this template'),
  'Description?': type('string').describe('Description of the template'),
  'EdgeTemplate?': type('boolean').describe(
    'EdgeTemplate indicates if this template purpose for Edge Stack',
  ),
  'EntryPoint?': type('string').describe('Path to the Stack file'),
  'GitConfig?': GittypesRepoConfigSchema,
  'Id?': type('number.integer').describe('CustomTemplate Identifier'),
  'IsComposeFormat?': type('boolean').describe(
    'IsComposeFormat indicates if the Kubernetes template is created from a Docker Compose file',
  ),
  'Logo?': type('string').describe("URL of the template's logo"),
  'Note?': type('string').describe(
    'A note that will be displayed in the UI. Supports HTML content',
  ),
  'Platform?': PortainerCustomTemplatePlatformSchema.describe(
    "Platform associated to the template.\nValid values are: 1 - 'linux', 2 - 'windows'",
  ),
  'ProjectPath?': type('string').describe('Path on disk to the repository hosting the Stack file'),
  'ResourceControl?': PortainerResourceControlSchema,
  'Title?': type('string').describe('Title of the template'),
  'Type?': PortainerStackTypeSchema.describe(
    'Type of created stack:\n* 1 - swarm\n* 2 - compose\n* 3 - kubernetes',
  ),
  'Variables?': type(PortainerCustomTemplateVariableDefinitionSchema).array(),
  'artifact?': PortainerArtifactSchema,
})

export type PortainerCustomTemplate = typeof PortainerCustomTemplateSchema.infer

export const PortainerDockerSnapshotRawSchema = type({})

export type PortainerDockerSnapshotRaw = typeof PortainerDockerSnapshotRawSchema.infer

export const PortainerDockerSnapshotSchema = type({
  ContainerCount: 'number.integer',
  'DiagnosticsData?': PortainerDiagnosticsDataSchema,
  'DockerSnapshotRaw?': PortainerDockerSnapshotRawSchema,
  DockerVersion: 'string',
  GpuUseAll: 'boolean',
  'GpuUseList?': 'string[]',
  HealthyContainerCount: 'number.integer',
  ImageCount: 'number.integer',
  IsPodman: 'boolean',
  NodeCount: 'number.integer',
  'PerformanceMetrics?': PortainerPerformanceMetricsSchema,
  RunningContainerCount: 'number.integer',
  ServiceCount: 'number.integer',
  StackCount: 'number.integer',
  StoppedContainerCount: 'number.integer',
  Swarm: 'boolean',
  Time: 'number.integer',
  TotalCPU: 'number.integer',
  TotalMemory: 'number.integer',
  UnhealthyContainerCount: 'number.integer',
  VolumeCount: 'number.integer',
})

export type PortainerDockerSnapshot = typeof PortainerDockerSnapshotSchema.infer

export const PortainerEcrDataSchema = type({ 'Region?': 'string' })

export type PortainerEcrData = typeof PortainerEcrDataSchema.infer

export const PortainerEdgeSchema = type({
  'AsyncMode?': type('boolean').describe('Deprecated 2.18'),
  'CommandInterval?': type('number.integer').describe(
    'The command list interval for edge agent - used in edge async mode (in seconds)',
  ),
  'PingInterval?': type('number.integer').describe(
    'The ping interval for edge agent - used in edge async mode (in seconds)',
  ),
  'SnapshotInterval?': type('number.integer').describe(
    'The snapshot interval for edge agent - used in edge async mode (in seconds)',
  ),
})

export type PortainerEdge = typeof PortainerEdgeSchema.infer

export const RoarRoarPortainerEndpointIDSchema = type({})

export type RoarRoarPortainerEndpointID = typeof RoarRoarPortainerEndpointIDSchema.infer

export const PortainerEdgeGroupSchema = type({
  'Dynamic?': 'boolean',
  'EndpointIds?': RoarRoarPortainerEndpointIDSchema,
  'Endpoints?': type('number.integer[]').describe('Deprecated: only used for API responses'),
  'Id?': type('number.integer').describe('EdgeGroup Identifier'),
  'Name?': 'string',
  'PartialMatch?': 'boolean',
  'TagIds?': 'number.integer[]',
})

export type PortainerEdgeGroup = typeof PortainerEdgeGroupSchema.infer

export const PortainerEdgeJobEndpointMetaSchema = type({
  'CollectLogs?': 'boolean',
  'LogsStatus?': PortainerEdgeJobLogsStatusSchema,
})

export type PortainerEdgeJobEndpointMeta = typeof PortainerEdgeJobEndpointMetaSchema.infer

export const PortainerEdgeJobSchema = type({
  'Created?': 'number.integer',
  'CronExpression?': 'string',
  'EdgeGroups?': 'number.integer[]',
  'Endpoints?': type({ '[string]': PortainerEdgeJobEndpointMetaSchema }),
  'GroupLogsCollection?': type({ '[string]': PortainerEdgeJobEndpointMetaSchema }).describe(
    'Field used for log collection of Endpoints belonging to EdgeGroups',
  ),
  'Id?': type('number.integer').describe('EdgeJob Identifier'),
  'Name?': 'string',
  'Recurring?': 'boolean',
  'ScriptPath?': 'string',
  'Version?': 'number.integer',
})

export type PortainerEdgeJob = typeof PortainerEdgeJobSchema.infer

export const PortainerStackDeploymentInfoSchema = type({
  'AdditionalFiles?': type('string[]').describe(
    'AdditionalFiles are the additional files used for deploying the stack',
  ),
  'ConfigFilePath?': type('string').describe(
    'ConfigFilePath is the path to the config file in the git repository used for deploying the stack',
  ),
  'ConfigHash?': type('string').describe(
    'ConfigHash is the commit hash of the git repository used for deploying the stack',
  ),
  'FileVersion?': type('number.integer').describe(
    'FileVersion is the version of the stack file, used to detect changes',
  ),
  'ReferenceName?': type('string').describe(
    'ReferenceName is the git reference (branch/tag) used for deploying the stack',
  ),
  'RepositoryURL?': type('string').describe(
    'RepositoryURL is the git repository URL used for deploying the stack',
  ),
  'SourceID?': type('number.integer').describe(
    'SourceID is the Source used for deploying the stack',
  ),
  'Version?': type('number.integer').describe(
    'Version is the version of the stack and also is the deployed version in edge agent',
  ),
})

export type PortainerStackDeploymentInfo = typeof PortainerStackDeploymentInfoSchema.infer

export const PortainerEdgeStackStatusDetailsSchema = type({
  'Acknowledged?': 'boolean',
  'Error?': 'boolean',
  'ImagesPulled?': 'boolean',
  'Ok?': 'boolean',
  'Pending?': 'boolean',
  'RemoteUpdateSuccess?': 'boolean',
  'Remove?': 'boolean',
})

export type PortainerEdgeStackStatusDetails = typeof PortainerEdgeStackStatusDetailsSchema.infer

export const PortainerEdgeStackDeploymentStatusSchema = type({
  'Error?': 'string',
  'RollbackTo?': type('number.integer').describe('EE only feature'),
  'Time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Type?': PortainerEdgeStackStatusTypeSchema,
  'Version?': 'number.integer',
})

export type PortainerEdgeStackDeploymentStatus =
  typeof PortainerEdgeStackDeploymentStatusSchema.infer

export const PortainerEdgeStackStatusSchema = type({
  'DeploymentInfo?': PortainerStackDeploymentInfoSchema.describe('EE only feature'),
  'Details?': PortainerEdgeStackStatusDetailsSchema.describe('Deprecated'),
  'EndpointID?': 'number.integer',
  'Error?': type('string').describe('Deprecated'),
  'ReadyRePullImage?': type('boolean').describe(
    'ReadyRePullImage is a flag to indicate whether the auto update is trigger to re-pull image',
  ),
  'Status?': type(PortainerEdgeStackDeploymentStatusSchema).array(),
  'Type?': PortainerEdgeStackStatusTypeSchema.describe('Deprecated'),
})

export type PortainerEdgeStackStatus = typeof PortainerEdgeStackStatusSchema.infer

export const PortainerEdgeStackSchema = type({
  'CreatedBy?': type('string').describe('The username which created this stack'),
  'CreatedByUserId?': type('string').describe('The username id which created this stack'),
  'CreationDate?': type('number.integer').describe(
    'StatusArray    map[EndpointID][]EdgeStackStatus `json:"StatusArray"`',
  ),
  'DeploymentType?': PortainerEdgeStackDeploymentTypeSchema,
  'EdgeGroups?': 'number.integer[]',
  'EntryPoint?': 'string',
  'Id?': type('number.integer').describe('EdgeStack Identifier'),
  'ManifestPath?': 'string',
  'Name?': 'string',
  'NumDeployments?': 'number.integer',
  'ProjectPath?': 'string',
  'Status?': type({ '[string]': PortainerEdgeStackStatusSchema }),
  'UseManifestNamespaces?': type('boolean').describe(
    "Uses the manifest's namespaces instead of the default one",
  ),
  'Version?': 'number.integer',
})

export type PortainerEdgeStack = typeof PortainerEdgeStackSchema.infer

export const PortainerEnvironmentAgentDataSchema = type({ 'Version?': 'string' })

export type PortainerEnvironmentAgentData = typeof PortainerEnvironmentAgentDataSchema.infer

export const PortainerEnvironmentEdgeSettingsSchema = type({
  AsyncMode: type('boolean').describe('Whether the device has been started in edge async mode'),
  CommandInterval: type('number.integer').describe(
    'The command list interval for edge agent - used in edge async mode [seconds]',
  ),
  PingInterval: type('number.integer').describe(
    'The ping interval for edge agent - used in edge async mode [seconds]',
  ),
  SnapshotInterval: type('number.integer').describe(
    'The snapshot interval for edge agent - used in edge async mode [seconds]',
  ),
})

export type PortainerEnvironmentEdgeSettings = typeof PortainerEnvironmentEdgeSettingsSchema.infer

export const PortainerEndpointSecuritySettingsSchema = type({
  allowBindMountsForRegularUsers: type('boolean').describe(
    'Whether non-administrator should be able to use bind mounts when creating containers',
  ),
  allowContainerCapabilitiesForRegularUsers: type('boolean').describe(
    'Whether non-administrator should be able to use container capabilities',
  ),
  allowDeviceMappingForRegularUsers: type('boolean').describe(
    'Whether non-administrator should be able to use device mapping',
  ),
  allowHostNamespaceForRegularUsers: type('boolean').describe(
    'Whether non-administrator should be able to use the host pid',
  ),
  allowPrivilegedModeForRegularUsers: type('boolean').describe(
    'Whether non-administrator should be able to use privileged mode when creating containers',
  ),
  allowSecurityOptForRegularUsers: type('boolean').describe(
    'Whether non-administrator should be able to use security-opt settings',
  ),
  allowStackManagementForRegularUsers: type('boolean').describe(
    'Whether non-administrator should be able to manage stacks',
  ),
  allowSysctlSettingForRegularUsers: type('boolean').describe(
    'Whether non-administrator should be able to use sysctl settings',
  ),
  allowVolumeBrowserForRegularUsers: type('boolean').describe(
    'Whether non-administrator should be able to browse volumes',
  ),
  enableHostManagementFeatures: type('boolean').describe(
    'Whether host management features are enabled',
  ),
})

export type PortainerEndpointSecuritySettings = typeof PortainerEndpointSecuritySettingsSchema.infer

export const PortainerEndpointStatusSchema = type('0 | 1 | 2')

export type PortainerEndpointStatus = typeof PortainerEndpointStatusSchema.infer

export const PortainerEndpointSchema = type({
  Agent: PortainerEnvironmentAgentDataSchema,
  'AzureCredentials?': PortainerAzureCredentialsSchema,
  ComposeSyntaxMaxVersion: type('string').describe('Maximum version of docker-compose'),
  ContainerEngine: type('string').describe(
    "ContainerEngine represents the container engine type. This can be 'docker' or 'podman' when interacting directly with these environments, otherwise '' for kubernetes environments.",
  ),
  Edge: PortainerEnvironmentEdgeSettingsSchema,
  EdgeCheckinInterval: type('number.integer').describe(
    'The check in interval for edge agent (in seconds)',
  ),
  'EdgeID?': type('string').describe(
    'The identifier of the edge agent associated with this environment(endpoint)',
  ),
  EdgeKey: type('string').describe('The key which is used to map the agent to Portainer'),
  'EnableGPUManagement?': 'boolean',
  'Gpus?': type(PortainerPairSchema).array(),
  GroupId: type('number.integer').describe('Environment(Endpoint) group identifier'),
  'Heartbeat?': type('boolean').describe(
    'Heartbeat indicates the heartbeat status of an edge environment',
  ),
  Id: type('number.integer').describe('Environment(Endpoint) Identifier'),
  Kubernetes: PortainerKubernetesDataSchema.describe('Associated Kubernetes data'),
  LastCheckInDate: type('number.integer').describe(
    'LastCheckInDate mark last check-in date on checkin',
  ),
  Name: type('string').describe('Environment(Endpoint) name'),
  PublicURL: type('string').describe(
    'URL or IP address where exposed containers will be reachable',
  ),
  SecuritySettings: PortainerEndpointSecuritySettingsSchema.describe(
    'Environment(Endpoint) specific security settings',
  ),
  'Snapshots?': type(PortainerDockerSnapshotSchema).array().describe('List of snapshots'),
  'Status?': PortainerEndpointStatusSchema.describe(
    'The status of the environment(endpoint) (1 - up, 2 - down, 3 - provisioning, 4 - error)',
  ),
  TLSConfig: PortainerTLSConfigurationSchema,
  'TagIds?': type('number.integer[]').describe(
    'List of tag identifiers to which this environment(endpoint) is associated',
  ),
  'TeamAccessPolicies?': PortainerTeamAccessPoliciesSchema.describe(
    'List of team identifiers authorized to connect to this environment(endpoint)',
  ),
  Type: PortainerEndpointTypeSchema.describe(
    'Environment(Endpoint) environment(endpoint) type. 1 for a Docker environment(endpoint), 2 for an agent on Docker environment(endpoint) or 3 for an Azure environment(endpoint).',
  ),
  URL: type('string').describe(
    'URL or IP address of the Docker host associated to this environment(endpoint)',
  ),
  'UserAccessPolicies?': PortainerUserAccessPoliciesSchema.describe(
    'List of user identifiers authorized to connect to this environment(endpoint)',
  ),
  'UserTrusted?': type('boolean').describe(
    'Whether the device has been trusted or not by the user',
  ),
})

export type PortainerEndpoint = typeof PortainerEndpointSchema.infer

export const PortainerEndpointGroupSchema = type({
  Description: type('string').describe('Description associated to the environment(endpoint) group'),
  Id: type('number.integer').describe('Environment(Endpoint) group Identifier'),
  Name: type('string').describe('Environment(Endpoint) group name'),
  'TagIds?': type('number.integer[]').describe(
    'List of tags associated to this environment(endpoint) group',
  ),
  'TeamAccessPolicies?': PortainerTeamAccessPoliciesSchema,
  'UserAccessPolicies?': PortainerUserAccessPoliciesSchema,
})

export type PortainerEndpointGroup = typeof PortainerEndpointGroupSchema.infer

export const PortainerGithubRegistryDataSchema = type({
  'OrganisationName?': 'string',
  'UseOrganisation?': 'boolean',
})

export type PortainerGithubRegistryData = typeof PortainerGithubRegistryDataSchema.infer

export const PortainerGitlabRegistryDataSchema = type({
  'InstanceURL?': 'string',
  'ProjectId?': 'number.integer',
  'ProjectPath?': 'string',
})

export type PortainerGitlabRegistryData = typeof PortainerGitlabRegistryDataSchema.infer

export const PortainerGlobalDeploymentOptionsSchema = type({
  'hideStacksFunctionality?': 'boolean',
})

export type PortainerGlobalDeploymentOptions = typeof PortainerGlobalDeploymentOptionsSchema.infer

export const PortainerHelmUserRepositorySchema = type({
  'Id?': type('number.integer').describe('Membership Identifier'),
  'URL?': type('string').describe('Helm repository URL'),
  'UserId?': type('number.integer').describe('User identifier'),
})

export type PortainerHelmUserRepository = typeof PortainerHelmUserRepositorySchema.infer

export const PortainerInternalAuthSettingsSchema = type({
  'RequiredPasswordLength?': 'number.integer',
})

export type PortainerInternalAuthSettings = typeof PortainerInternalAuthSettingsSchema.infer

export const PortainerK8sNamespaceInfoSchema = type({
  'Annotations?': type({ '[string]': 'string' }),
  'CreationDate?': 'string',
  'Id?': 'string',
  'IsDefault?': 'boolean',
  'IsSystem?': 'boolean',
  'Name?': 'string',
  'NamespaceOwner?': 'string',
  'ResourceQuota?': V1ResourceQuotaSchema,
  'Status?': V1NamespaceStatusSchema,
  'UnhealthyEventCount?': 'number.integer',
})

export type PortainerK8sNamespaceInfo = typeof PortainerK8sNamespaceInfoSchema.infer

export const PortainerK8sNodeLimitsSchema = type({
  'CPU?': 'number.integer',
  'Memory?': 'number.integer',
})

export type PortainerK8sNodeLimits = typeof PortainerK8sNodeLimitsSchema.infer

export const PortainerK8sNodesLimitsSchema = type({ '[string]': PortainerK8sNodeLimitsSchema })

export type PortainerK8sNodesLimits = typeof PortainerK8sNodesLimitsSchema.infer

export const PortainerMembershipRoleSchema = type('0 | 1 | 2')

export type PortainerMembershipRole = typeof PortainerMembershipRoleSchema.infer

export const PortainerOAuthSettingsSchema = type({
  'AccessTokenURI?': 'string',
  'AuthStyle?': Oauth2AuthStyleSchema,
  'AuthorizationURI?': 'string',
  'ClientID?': 'string',
  'ClientSecret?': 'string',
  'DefaultTeamID?': 'number.integer',
  'KubeSecretKey?': 'number.integer[]',
  'LogoutURI?': 'string',
  'OAuthAutoCreateUsers?': 'boolean',
  'RedirectURI?': 'string',
  'ResourceURI?': 'string',
  'SSO?': 'boolean',
  'Scopes?': 'string',
  'UserIdentifier?': 'string',
})

export type PortainerOAuthSettings = typeof PortainerOAuthSettingsSchema.infer

export const PortainerQuayRegistryDataSchema = type({
  'OrganisationName?': 'string',
  'UseOrganisation?': 'boolean',
})

export type PortainerQuayRegistryData = typeof PortainerQuayRegistryDataSchema.infer

export const PortainerRegistryTypeSchema = type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8')

export type PortainerRegistryType = typeof PortainerRegistryTypeSchema.infer

export const PortainerRegistryManagementConfigurationSchema = type({
  'AccessToken?': 'string',
  'AccessTokenExpiry?': 'number.integer',
  'Authentication?': 'boolean',
  'Ecr?': PortainerEcrDataSchema,
  'Password?': 'string',
  'TLSConfig?': PortainerTLSConfigurationSchema,
  'Type?': PortainerRegistryTypeSchema,
  'Username?': 'string',
})

export type PortainerRegistryManagementConfiguration =
  typeof PortainerRegistryManagementConfigurationSchema.infer

export const PortainerRegistryAccessPoliciesSchema = type({
  'Namespaces?': type('string[]').describe(
    'Kubernetes specific fields (with kubernetes, namespaces have access to a registry, if users/teams have access to the same namespace, they have access to the registry)',
  ),
  'TeamAccessPolicies?': PortainerTeamAccessPoliciesSchema,
  'UserAccessPolicies?': PortainerUserAccessPoliciesSchema.describe(
    'Docker specific fields (with docker, users/teams have access to a registry)',
  ),
})

export type PortainerRegistryAccessPolicies = typeof PortainerRegistryAccessPoliciesSchema.infer

export const PortainerRegistryAccessesSchema = type({
  '[string]': PortainerRegistryAccessPoliciesSchema,
})

export type PortainerRegistryAccesses = typeof PortainerRegistryAccessesSchema.infer

export const PortainerRegistrySchema = type({
  'AccessToken?': type('string').describe('Stores temporary access token'),
  'AccessTokenExpiry?': 'number.integer',
  'Authentication?': type('boolean').describe('Is authentication against this registry enabled'),
  'AuthorizedTeams?': type('number.integer[]').describe('Deprecated in DBVersion == 18'),
  'AuthorizedUsers?': type('number.integer[]').describe('Deprecated in DBVersion == 18'),
  'BaseURL?': type('string').describe('Base URL, introduced for ProGet registry'),
  'Ecr?': PortainerEcrDataSchema,
  'Github?': PortainerGithubRegistryDataSchema,
  'Gitlab?': PortainerGitlabRegistryDataSchema,
  'Id?': type('number.integer').describe('Registry Identifier'),
  'ManagementConfiguration?': PortainerRegistryManagementConfigurationSchema,
  'Name?': type('string').describe('Registry Name'),
  'Password?': type('string').describe(
    'Password or SecretAccessKey used to authenticate against this registry',
  ),
  'Quay?': PortainerQuayRegistryDataSchema,
  'RegistryAccesses?': PortainerRegistryAccessesSchema,
  'TeamAccessPolicies?': PortainerTeamAccessPoliciesSchema.describe(
    'Deprecated in DBVersion == 31',
  ),
  'Type?': PortainerRegistryTypeSchema.describe(
    'Registry Type (1 - Quay, 2 - Azure, 3 - Custom, 4 - Gitlab, 5 - ProGet, 6 - DockerHub, 7 - ECR)',
  ),
  'URL?': type('string').describe('URL or IP address of the Docker registry'),
  'UserAccessPolicies?': PortainerUserAccessPoliciesSchema.describe(
    'Deprecated fields\nDeprecated in DBVersion == 31',
  ),
  'Username?': type('string').describe(
    'Username or AccessKeyID used to authenticate against this registry',
  ),
})

export type PortainerRegistry = typeof PortainerRegistrySchema.infer

export const PortainerRoleSchema = type({
  'Authorizations?': PortainerAuthorizationsSchema.describe('Authorizations associated to a role'),
  'Description?': type('string').describe('Role description'),
  'Id?': type('number.integer').describe('Role Identifier'),
  'Name?': type('string').describe('Role name'),
  'Priority?': 'number.integer',
})

export type PortainerRole = typeof PortainerRoleSchema.infer

export const PortainerSSLSettingsSchema = type({
  'certPath?': 'string',
  'httpEnabled?': 'boolean',
  'keyPath?': 'string',
  'selfSigned?': 'boolean',
})

export type PortainerSSLSettings = typeof PortainerSSLSettingsSchema.infer

export const PortainerSettingsSchema = type({
  'AgentSecret?': type('string').describe('Container environment parameter AGENT_SECRET'),
  'AllowBindMountsForRegularUsers?': 'boolean',
  'AllowContainerCapabilitiesForRegularUsers?': 'boolean',
  'AllowDeviceMappingForRegularUsers?': 'boolean',
  'AllowHostNamespaceForRegularUsers?': 'boolean',
  'AllowPrivilegedModeForRegularUsers?': 'boolean',
  'AllowStackManagementForRegularUsers?': 'boolean',
  'AllowVolumeBrowserForRegularUsers?': 'boolean',
  'AuthenticationMethod?': PortainerAuthenticationMethodSchema.describe(
    'Active authentication method for the Portainer instance. Valid values are: 1 for internal, 2 for LDAP, or 3 for oauth',
  ),
  'BlackListedLabels?': type(PortainerPairSchema)
    .array()
    .describe(
      'A list of label name & value that will be used to hide containers when querying containers',
    ),
  'DisplayDonationHeader?': type('boolean').describe('Deprecated fields'),
  'DisplayExternalContributors?': 'boolean',
  'Edge?': PortainerEdgeSchema,
  'EdgeAgentCheckinInterval?': type('number.integer').describe(
    'The default check in interval for edge agent (in seconds)',
  ),
  'EdgePortainerUrl?': type('string').describe(
    'EdgePortainerURL is the URL that is exposed to edge agents',
  ),
  'EnableEdgeComputeFeatures?': type('boolean').describe(
    'Whether edge compute features are enabled',
  ),
  'EnableHostManagementFeatures?': type('boolean').describe('Deprecated fields v26'),
  'EnforceEdgeID?': type('boolean').describe(
    'EnforceEdgeID makes Portainer store the Edge ID instead of accepting anyone',
  ),
  'FeatureFlagSettings?': type({ '[string]': 'boolean' }),
  'ForceSecureCookies?': type('boolean').describe(
    'ForceSecureCookies forces the Secure attribute on auth cookies regardless of detected scheme.\nEnable when Portainer runs behind a TLS-terminating proxy.',
  ),
  'GlobalDeploymentOptions?': PortainerGlobalDeploymentOptionsSchema.describe(
    'Deployment options for encouraging git ops workflows',
  ),
  'HelmRepositoryURL?': type('string').describe(
    'Helm repository URL, defaults to "https://charts.bitnami.com/bitnami"',
  ),
  'InternalAuthSettings?': PortainerInternalAuthSettingsSchema,
  'IsDockerDesktopExtension?': 'boolean',
  'KubeconfigExpiry?': type('string').describe('The expiry of a Kubeconfig'),
  'KubectlShellImage?': type('string').describe(
    'KubectlImage, defaults to portainer/kubectl-shell',
  ),
  'LDAPSettings?': PortainerLDAPSettingsSchema,
  'LogoURL?': type('string').describe(
    'URL to a logo that will be displayed on the login page as well as on top of the sidebar. Will use default Portainer logo when value is empty string',
  ),
  'OAuthSettings?': PortainerOAuthSettingsSchema,
  'SnapshotInterval?': type('string').describe(
    'The interval in which environment(endpoint) snapshots are created',
  ),
  'TemplatesURL?': type('string').describe(
    'URL to the templates that will be displayed in the UI when navigating to App Templates',
  ),
  'TrustOnFirstConnect?': type('boolean').describe(
    'TrustOnFirstConnect makes Portainer accepting edge agent connection by default',
  ),
  'UserSessionTimeout?': type('string').describe('The duration of a user session'),
})

export type PortainerSettings = typeof PortainerSettingsSchema.infer

export const PortainerSourceTypeSchema = type('0 | 1 | 2 | 3')

export type PortainerSourceType = typeof PortainerSourceTypeSchema.infer

export const PortainerSourceSchema = type({
  'administratorsOnly?': 'boolean',
  'git?': GittypesGitSourceSchema,
  'helm?': PortainerHelmConfigSchema,
  'id?': 'number.integer',
  'interval?': 'string',
  'lastSync?': 'number.integer',
  'name?': 'string',
  'ownerID?': 'number.integer',
  'public?': 'boolean',
  'registry?': PortainerRegistrySchema,
  'status?': PortainerSourceStatusSchema,
  'statusError?': 'string',
  'teamAccesses?': 'number.integer[]',
  'type?': PortainerSourceTypeSchema,
  'userAccesses?': 'number.integer[]',
})

export type PortainerSource = typeof PortainerSourceSchema.infer

export const PortainerStackStatusSchema = type('0 | 1 | 2 | 3 | 4')

export type PortainerStackStatus = typeof PortainerStackStatusSchema.infer

export const PortainerStackDeploymentStatusSchema = type({
  'Message?': type('string').describe('populated on Error entries'),
  'Status?': PortainerStackStatusSchema,
  'Time?': 'number.integer',
})

export type PortainerStackDeploymentStatus = typeof PortainerStackDeploymentStatusSchema.infer

export const PortainerStackOptionSchema = type({
  'HelmAtomic?': type('boolean').describe(
    'Enable atomic rollback on failure (Helm --atomic flag for Kubernetes Helm stacks)',
  ),
  'Prune?': type('boolean').describe('Prune services that are no longer referenced'),
})

export type PortainerStackOption = typeof PortainerStackOptionSchema.infer

export const PortainerStackSchema = type({
  'AdditionalFiles?': type('string[]').describe(
    'Only applies when deploying stack with multiple files',
  ),
  'AutoUpdate?': PortainerAutoUpdateSettingsSchema.describe(
    'The GitOps update settings of a git stack',
  ),
  'CreatedBy?': type('string').describe('The username which created this stack'),
  'CreationDate?': type('number.integer').describe('The date in unix time when stack was created'),
  'CurrentDeploymentInfo?': PortainerStackDeploymentInfoSchema.describe(
    'CurrentDeploymentInfo records the git repository state at the time of the last actual deployment.',
  ),
  'DeploymentStartStatus?': PortainerStackStatusSchema.describe(
    'DeploymentStartStatus is the stack status captured when the current\ndeployment starts. It is used by deployment logic during the current\ndeployment attempt and is cleared/replaced when a new deployment begins.',
  ),
  'DeploymentStatus?': type(PortainerStackDeploymentStatusSchema)
    .array()
    .describe(
      'DeploymentStatus records the status progression of the current deployment.\nCleared when a new deployment starts.',
    ),
  'EndpointId?': type('number.integer').describe(
    'Environment(Endpoint) identifier. Reference the environment(endpoint) that will be used for deployment',
  ),
  'EntryPoint?': type('string').describe(
    'EntryPoint is the path to the config file relative to the project root.\nNOTE: For git stacks this mirrors GitConfig.ConfigFilePath and the two are kept in sync\nby stackUpdateGit. The deploy command builder (compose_unpacker_cmd_builder) uses this\nfield directly; Kubernetes deploy and git clone operations use GitConfig.ConfigFilePath.',
  ),
  'Env?': type(PortainerPairSchema)
    .array()
    .describe('A list of environment(endpoint) variables used during stack deployment'),
  'FromAppTemplate?': type('boolean').describe('Whether the stack is from a app template'),
  'GitConfig?': GittypesRepoConfigSchema.describe(
    'GitConfig is the git repository configuration for git-backed stacks.\nDeprecated: loaded from Source via WorkflowID; kept for DB backwards-compatibility only.\nNon-migration code must not read or write this field; use Source records instead.',
  ),
  'Id?': type('number.integer').describe('Stack Identifier'),
  'Name?': type('string').describe('Stack name'),
  'Namespace?': type('string').describe('Kubernetes namespace if stack is a kube application'),
  'Option?': PortainerStackOptionSchema.describe('The stack deployment option'),
  'ProjectPath?': type('string').describe('Path on disk to the repository hosting the Stack file'),
  'ResourceControl?': PortainerResourceControlSchema,
  'Status?': PortainerStackStatusSchema.describe(
    'Stack status (1 - active, 2 - inactive, 3 - deploying, 4 - error)',
  ),
  'SwarmId?': type('string').describe(
    'Cluster identifier of the Swarm cluster where the stack is deployed',
  ),
  'Type?': PortainerStackTypeSchema.describe(
    'Stack type. 1 for a Swarm stack, 2 for a Compose stack',
  ),
  'UpdateDate?': type('number.integer').describe(
    'The date in unix time when stack was last updated',
  ),
  'UpdatedBy?': type('string').describe('The username which last updated this stack'),
  'WorkflowID?': type('number.integer').describe(
    'WorkflowID is the ID of the Workflow that owns the Source for this stack.',
  ),
})

export type PortainerStack = typeof PortainerStackSchema.infer

export const PortainerTagSchema = type({
  'EndpointGroups?': type({ '[string]': 'boolean' }).describe(
    'A set of environment(endpoint) group ids that have this tag',
  ),
  'Endpoints?': type({ '[string]': 'boolean' }).describe(
    'A set of environment(endpoint) ids that have this tag',
  ),
  'ID?': type('number.integer').describe('Tag identifier'),
  'Name?': type('string').describe('Tag name'),
})

export type PortainerTag = typeof PortainerTagSchema.infer

export const PortainerTeamSchema = type({
  'DenyPortainerAccess?': type('boolean').describe(
    'Whether members of this team are denied access to Portainer itself (EE only)',
  ),
  'Id?': type('number.integer').describe('Team Identifier'),
  'Name?': type('string').describe('Team name'),
})

export type PortainerTeam = typeof PortainerTeamSchema.infer

export const PortainerTeamMembershipSchema = type({
  'Id?': type('number.integer').describe('Membership Identifier'),
  'Role?': PortainerMembershipRoleSchema.describe(
    'Team role (1 for team leader and 2 for team member)',
  ),
  'TeamID?': type('number.integer').describe('Team identifier'),
  'UserID?': type('number.integer').describe('User identifier'),
})

export type PortainerTeamMembership = typeof PortainerTeamMembershipSchema.infer

export const PortainerTemplateEnvSelectSchema = type({
  'default?': type('boolean').describe('Will set this choice as the default choice'),
  'text?': type('string').describe('Some text that will displayed as a choice'),
  'value?': type('string').describe('A value that will be associated to the choice'),
})

export type PortainerTemplateEnvSelect = typeof PortainerTemplateEnvSelectSchema.infer

export const PortainerTemplateEnvSchema = type({
  'default?': type('string').describe('Default value that will be set for the variable'),
  'description?': type('string').describe(
    'Content of the tooltip that will be generated in the UI',
  ),
  'label?': type('string').describe('Text for the label that will be generated in the UI'),
  'name?': type('string').describe('name of the environment(endpoint) variable'),
  'preset?': type('boolean').describe(
    'If set to true, will not generate any input for this variable in the UI',
  ),
  'select?': type(PortainerTemplateEnvSelectSchema)
    .array()
    .describe('A list of name/value that will be used to generate a dropdown in the UI'),
})

export type PortainerTemplateEnv = typeof PortainerTemplateEnvSchema.infer

export const PortainerTemplateRepositorySchema = type({
  'stackfile?': type('string').describe('Path to the stack file inside the git repository'),
  'url?': type('string').describe(
    'URL of a git repository used to deploy a stack template. Mandatory for a Swarm/Compose stack template',
  ),
})

export type PortainerTemplateRepository = typeof PortainerTemplateRepositorySchema.infer

export const PortainerTemplateTypeSchema = type('0 | 1 | 2 | 3')

export type PortainerTemplateType = typeof PortainerTemplateTypeSchema.infer

export const PortainerTemplateVolumeSchema = type({
  'bind?': type('string').describe('Path on the host'),
  'container?': type('string').describe('Path inside the container'),
  'readonly?': type('boolean').describe('Whether the volume used should be readonly'),
})

export type PortainerTemplateVolume = typeof PortainerTemplateVolumeSchema.infer

export const PortainerTemplateSchema = type({
  'administrator_only?': type('boolean').describe(
    'Whether the template should be available to administrators only',
  ),
  'categories?': type('string[]').describe('A list of categories associated to the template'),
  'command?': type('string').describe('The command that will be executed in a container template'),
  'description?': type('string').describe('Description of the template'),
  'env?': type(PortainerTemplateEnvSchema)
    .array()
    .describe('A list of environment(endpoint) variables used during the template deployment'),
  'hostname?': type('string').describe('Container hostname'),
  'id?': type('number.integer').describe('Mandatory container/stack fields\nTemplate Identifier'),
  'image?': type('string').describe(
    'Mandatory container fields\nImage associated to a container template. Mandatory for a container template',
  ),
  'interactive?': type('boolean').describe(
    'Whether the container should be started in\ninteractive mode (-i -t equivalent on the CLI)',
  ),
  'labels?': type(PortainerPairSchema).array().describe('Container labels'),
  'logo?': type('string').describe("URL of the template's logo"),
  'name?': type('string').describe(
    'Optional stack/container fields\nDefault name for the stack/container to be used on deployment',
  ),
  'network?': type('string').describe(
    'Name of a network that will be used on container deployment if it exists inside the environment(endpoint)',
  ),
  'note?': type('string').describe(
    'A note that will be displayed in the UI. Supports HTML content',
  ),
  'platform?': type('string').describe(
    "Platform associated to the template.\nValid values are: 'linux', 'windows' or leave empty for multi-platform",
  ),
  'ports?': type('string[]').describe('A list of ports exposed by the container'),
  'privileged?': type('boolean').describe(
    'Whether the container should be started in privileged mode',
  ),
  'registry?': type('string').describe(
    'Optional container fields\nThe URL of a registry associated to the image for a container template',
  ),
  'repository?': PortainerTemplateRepositorySchema.describe('Mandatory stack fields'),
  'restart_policy?': type('string').describe('Container restart policy'),
  'stackFile?': type('string').describe(
    'Mandatory Edge stack fields\nStack file used for this template',
  ),
  'title?': type('string').describe('Title of the template'),
  'type?': PortainerTemplateTypeSchema.describe(
    'Template type. Valid values are: 1 (container), 2 (Swarm stack), 3 (Compose stack), 4 (Compose edge stack)',
  ),
  'volumes?': type(PortainerTemplateVolumeSchema)
    .array()
    .describe('A list of volumes used during the container template deployment'),
})

export type PortainerTemplate = typeof PortainerTemplateSchema.infer

export const PortainerUserRoleSchema = type('0 | 1 | 2')

export type PortainerUserRole = typeof PortainerUserRoleSchema.infer

export const PortainerUserThemeSettingsSchema = type({
  'color?': type("'dark' | 'light' | 'highcontrast' | 'auto' | ''").describe(
    'Color represents the color theme of the UI',
  ),
})

export type PortainerUserThemeSettings = typeof PortainerUserThemeSettingsSchema.infer

export const PortainerUserSchema = type({
  Id: type('number.integer').describe('User Identifier'),
  Role: PortainerUserRoleSchema.describe(
    'User role (1 for administrator account and 2 for regular account)',
  ),
  'ThemeSettings?': PortainerUserThemeSettingsSchema,
  'TokenIssueAt?': 'number.integer',
  'UseCache?': 'boolean',
  Username: 'string',
})

export type PortainerUser = typeof PortainerUserSchema.infer

export const PortainerWebhookTypeSchema = type('0 | 1')

export type PortainerWebhookType = typeof PortainerWebhookTypeSchema.infer

export const PortainerWebhookSchema = type({
  'EndpointId?': 'number.integer',
  'Id?': type('number.integer').describe('Webhook Identifier'),
  'RegistryId?': 'number.integer',
  'ResourceId?': 'string',
  'Token?': 'string',
  'Type?': PortainerWebhookTypeSchema.describe('Type of webhook (1 - service)'),
})

export type PortainerWebhook = typeof PortainerWebhookSchema.infer

export const RegistriesRegistryConfigurePayloadSchema = type({
  Authentication: type('boolean').describe('Is authentication against this registry enabled'),
  'Password?': type('string').describe(
    'Password used to authenticate against this registry. required when Authentication is true',
  ),
  'Region?': type('string').describe('ECR region'),
  'TLS?': type('boolean').describe('Use TLS'),
  'TLSCACertFile?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe('The TLS CA certificate file'),
  'TLSCertFile?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe('The TLS client certificate file'),
  'TLSKeyFile?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe('The TLS client key file'),
  'TLSSkipVerify?': type('boolean').describe('Skip the verification of the server TLS certificate'),
  'Username?': type('string').describe(
    'Username used to authenticate against this registry. Required when Authentication is true',
  ),
})

export type RegistriesRegistryConfigurePayload =
  typeof RegistriesRegistryConfigurePayloadSchema.infer

export const RegistriesRegistryCreatePayloadSchema = type({
  Authentication: type('boolean').describe('Is authentication against this registry enabled'),
  'BaseURL?': type('string').describe('BaseURL required for ProGet registry'),
  'Ecr?': PortainerEcrDataSchema.describe('ECR specific details, required when type = 7'),
  'Gitlab?': PortainerGitlabRegistryDataSchema.describe(
    'Gitlab specific details, required when type = 4',
  ),
  Name: type('string').describe('Name that will be used to identify this registry'),
  'Password?': type('string').describe(
    'Password used to authenticate against this registry. required when Authentication is true',
  ),
  'Quay?': PortainerQuayRegistryDataSchema.describe(
    'Quay specific details, required when type = 1',
  ),
  'TLS?': type('boolean').describe('Use TLS'),
  Type: PortainerRegistryTypeSchema.describe(
    'Registry Type. Valid values are:\n\t1 (Quay.io),\n\t2 (Azure container registry),\n\t3 (custom registry),\n\t4 (Gitlab registry),\n\t5 (ProGet registry),\n\t6 (DockerHub)\n\t7 (ECR)',
  ),
  URL: type('string').describe('URL or IP address of the Docker registry'),
  'Username?': type('string').describe(
    'Username used to authenticate against this registry. Required when Authentication is true',
  ),
})

export type RegistriesRegistryCreatePayload = typeof RegistriesRegistryCreatePayloadSchema.infer

export const RegistriesRegistryPingPayloadSchema = type({
  'Password?': type('string').describe('Password used to authenticate against this registry'),
  'TLS?': type('boolean').describe('Use TLS'),
  Type: PortainerRegistryTypeSchema.describe(
    'Registry Type. Valid values are:\n\t1 (Quay.io),\n\t2 (Azure container registry),\n\t3 (custom registry),\n\t4 (Gitlab registry),\n\t5 (ProGet registry),\n\t6 (DockerHub)\n\t7 (ECR)\n\t8 (Github registry)',
  ),
  URL: type('string').describe('URL or IP address of the Docker registry'),
  'Username?': type('string').describe('Username used to authenticate against this registry'),
})

export type RegistriesRegistryPingPayload = typeof RegistriesRegistryPingPayloadSchema.infer

export const RegistriesRegistryPingResponseSchema = type({
  'message?': type('string').describe('Message provides details about the connection test result'),
  'success?': type('boolean').describe(
    'Success indicates if the registry connection was successful',
  ),
})

export type RegistriesRegistryPingResponse = typeof RegistriesRegistryPingResponseSchema.infer

export const RegistriesRegistryUpdatePayloadSchema = type({
  Authentication: type('boolean').describe('Is authentication against this registry enabled'),
  'BaseURL?': type('string').describe('BaseURL is used for quay registry'),
  'Ecr?': PortainerEcrDataSchema.describe('ECR data'),
  Name: type('string').describe('Name that will be used to identify this registry'),
  'Password?': type('string').describe(
    'Password used to authenticate against this registry. required when Authentication is true',
  ),
  'Quay?': PortainerQuayRegistryDataSchema.describe('Quay data'),
  'RegistryAccesses?': PortainerRegistryAccessesSchema.describe('Registry access control'),
  URL: type('string').describe('URL or IP address of the Docker registry'),
  'Username?': type('string').describe(
    'Username used to authenticate against this registry. Required when Authentication is true',
  ),
})

export type RegistriesRegistryUpdatePayload = typeof RegistriesRegistryUpdatePayloadSchema.infer

export const ReleaseFileSchema = type({
  'data?': type('number.integer[]').describe('Data is the template as byte data.'),
  'name?': type('string').describe('Name is the path-like name of the template.'),
})

export type ReleaseFile = typeof ReleaseFileSchema.infer

export const ReleaseDependencySchema = type({
  'alias?': type('string').describe('Alias usable alias to be used for the chart'),
  'condition?': type('string').describe(
    'A yaml path that resolves to a boolean, used for enabling/disabling charts (e.g. subchart1.enabled )',
  ),
  'enabled?': type('boolean').describe('Enabled bool determines if chart should be loaded'),
  'import-values?': type('unknown[]').describe(
    'ImportValues holds the mapping of source values to parent key to be imported. Each item can be a\nstring or pair of child/parent sublist items.',
  ),
  'name?': type('string').describe(
    "Name is the name of the dependency.\n\nThis must mach the name in the dependency's Chart.yaml.",
  ),
  'repository?': type('string').describe(
    'The URL to the repository.\n\nAppending `index.yaml` to this string should result in a URL that can be\nused to fetch the repository index.',
  ),
  'tags?': type('string[]').describe(
    'Tags can be used to group charts for enabling/disabling together',
  ),
  'version?': type('string').describe(
    'Version is the version (range) of this chart.\n\nA lock file will always produce a single version, while a dependency\nmay contain a semantic version range.',
  ),
})

export type ReleaseDependency = typeof ReleaseDependencySchema.infer

export const ReleaseLockSchema = type({
  'dependencies?': type(ReleaseDependencySchema)
    .array()
    .describe('Dependencies is the list of dependencies that this lock file has locked.'),
  'digest?': type('string').describe('Digest is a hash of the dependencies in Chart.yaml.'),
  'generated?': type('string').describe('Generated is the date the lock file was last generated.'),
})

export type ReleaseLock = typeof ReleaseLockSchema.infer

export const ReleaseMaintainerSchema = type({
  'email?': type('string').describe(
    'Email is an optional email address to contact the named maintainer',
  ),
  'name?': type('string').describe('Name is a user name or organization name'),
  'url?': type('string').describe('URL is an optional URL to an address for the named maintainer'),
})

export type ReleaseMaintainer = typeof ReleaseMaintainerSchema.infer

export const ReleaseMetadataSchema = type({
  'annotations?': type({ '[string]': 'string' }).describe(
    'Annotations are additional mappings uninterpreted by Helm,\nmade available for inspection by other applications.',
  ),
  'apiVersion?': type('string').describe('The API Version of this chart. Required.'),
  'appVersion?': type('string').describe(
    'The version of the application enclosed inside of this chart.',
  ),
  'condition?': type('string').describe('The condition to check to enable chart'),
  'dependencies?': type(ReleaseDependencySchema)
    .array()
    .describe('Dependencies are a list of dependencies for a chart.'),
  'deprecated?': type('boolean').describe('Whether or not this chart is deprecated'),
  'description?': type('string').describe('A one-sentence description of the chart'),
  'home?': type('string').describe(
    'The URL to a relevant project page, git repo, or contact person',
  ),
  'icon?': type('string').describe('The URL to an icon file.'),
  'keywords?': type('string[]').describe('A list of string keywords'),
  'kubeVersion?': type('string').describe(
    'KubeVersion is a SemVer constraint specifying the version of Kubernetes required.',
  ),
  'maintainers?': type(ReleaseMaintainerSchema)
    .array()
    .describe('A list of name and URL/email address combinations for the maintainer(s)'),
  'name?': type('string').describe('The name of the chart. Required.'),
  'sources?': type('string[]').describe('Source is the URL to the source code of this chart'),
  'tags?': type('string').describe('The tags to check to enable chart'),
  'type?': type('string').describe('Specifies the chart type: application or library'),
  'version?': type('string').describe(
    'A SemVer 2 conformant version string of the chart. Required.',
  ),
})

export type ReleaseMetadata = typeof ReleaseMetadataSchema.infer

export const ReleaseChartSchema = type({
  'files?': type(ReleaseFileSchema)
    .array()
    .describe('Files are miscellaneous files in a chart archive,\ne.g. README, LICENSE, etc.'),
  'lock?': ReleaseLockSchema.describe('Lock is the contents of Chart.lock.'),
  'metadata?': ReleaseMetadataSchema.describe('Metadata is the contents of the Chartfile.'),
  'schema?': type('number.integer[]').describe(
    'Schema is an optional JSON schema for imposing structure on Values',
  ),
  'templates?': type(ReleaseFileSchema).array().describe('Templates for this chart.'),
  'values?': type({ '[string]': 'unknown' }).describe('Values are default config for this chart.'),
})

export type ReleaseChart = typeof ReleaseChartSchema.infer

export const ReleaseChartReferenceSchema = type({
  'chartPath?': 'string',
  'registryID?': 'number.integer',
  'repoURL?': 'string',
})

export type ReleaseChartReference = typeof ReleaseChartReferenceSchema.infer

export const UnstructuredUnstructuredSchema = type({
  'Object?': type('unknown').describe(
    'Object is a JSON compatible map with string, float, int, bool, []interface{}, or\nmap[string]interface{}\nchildren.',
  ),
})

export type UnstructuredUnstructured = typeof UnstructuredUnstructuredSchema.infer

export const ReleaseInfoSchema = type({
  'deleted?': type('string').describe('Deleted tracks when this object was deleted.'),
  'description?': type('string').describe(
    'Description is human-friendly "log entry" about this release.',
  ),
  'first_deployed?': type('string').describe(
    'FirstDeployed is when the release was first deployed.',
  ),
  'last_deployed?': type('string').describe('LastDeployed is when the release was last deployed.'),
  'notes?': type('string').describe('Contains the rendered templates/NOTES.txt if available'),
  'resources?': type(UnstructuredUnstructuredSchema)
    .array()
    .describe('Resources is the list of resources that are part of the release'),
  'status?': type('string').describe('Status is the current state of the release'),
})

export type ReleaseInfo = typeof ReleaseInfoSchema.infer

export const ReleaseValuesSchema = type({
  'computedValues?': 'string',
  'userSuppliedValues?': 'string',
})

export type ReleaseValues = typeof ReleaseValuesSchema.infer

export const ReleaseReleaseSchema = type({
  'appVersion?': type('string').describe('AppVersion is the app version of the release.'),
  'chart?': ReleaseChartSchema.describe('Chart is the chart that was released.'),
  'chartReference?': ReleaseChartReferenceSchema.describe(
    'ChartReference are the labels that are used to identify the chart source.',
  ),
  'config?': type({ '[string]': 'unknown' }).describe(
    'Config is the set of extra Values added to the chart.\nThese values override the default values inside of the chart.',
  ),
  'hooks?': type(GithubComPortainerPortainerPkgLibhelmReleaseHookSchema)
    .array()
    .describe('Hooks are all of the hooks declared for this release.'),
  'info?': ReleaseInfoSchema.describe('Info provides information about a release'),
  'manifest?': type('string').describe(
    'Manifest is the string representation of the rendered template.',
  ),
  'name?': type('string').describe('Name is the name of the release'),
  'namespace?': type('string').describe('Namespace is the kubernetes namespace of the release.'),
  'stackID?': type('number.integer').describe(
    'StackID is the ID of the Portainer stack associated with this release (if using GitOps)',
  ),
  'values?': ReleaseValuesSchema.describe('Values are the values used to deploy the chart.'),
  'version?': type('number.integer').describe(
    'Version is an int which represents the revision of the release.',
  ),
})

export type ReleaseRelease = typeof ReleaseReleaseSchema.infer

export const ReleaseReleaseElementSchema = type({
  'appVersion?': 'string',
  'chart?': 'string',
  'name?': 'string',
  'namespace?': 'string',
  'revision?': 'string',
  'status?': 'string',
  'updated?': 'string',
})

export type ReleaseReleaseElement = typeof ReleaseReleaseElementSchema.infer

export const ResourcecontrolsResourceControlCreatePayloadSchema = type({
  'AdministratorsOnly?': type('boolean').describe('Permit access to resource only to admins'),
  'Public?': type('boolean').describe('Permit access to the associated resource to any user'),
  ResourceID: 'string',
  'SubResourceIDs?': type('string[]').describe(
    'List of Docker resources that will inherit this access control',
  ),
  'Teams?': type('number.integer[]').describe(
    'List of team identifiers with access to the associated resource',
  ),
  Type: PortainerResourceControlTypeSchema.describe(
    'Type of Resource. Valid values are: 1 - container, 2 - service\n3 - volume, 4 - network, 5 - secret, 6 - stack, 7 - config, 8 - custom template, 9 - azure-container-group',
  ),
  'Users?': type('number.integer[]').describe(
    'List of user identifiers with access to the associated resource',
  ),
})

export type ResourcecontrolsResourceControlCreatePayload =
  typeof ResourcecontrolsResourceControlCreatePayloadSchema.infer

export const ResourcecontrolsResourceControlUpdatePayloadSchema = type({
  'AdministratorsOnly?': type('boolean').describe('Permit access to resource only to admins'),
  'Public?': type('boolean').describe('Permit access to the associated resource to any user'),
  'Teams?': type('number.integer[]').describe(
    'List of team identifiers with access to the associated resource',
  ),
  'Users?': type('number.integer[]').describe(
    'List of user identifiers with access to the associated resource',
  ),
})

export type ResourcecontrolsResourceControlUpdatePayload =
  typeof ResourcecontrolsResourceControlUpdatePayloadSchema.infer

export const SettingsPublicSettingsResponseSchema = type({
  'AuthenticationMethod?': PortainerAuthenticationMethodSchema.describe(
    'Active authentication method for the Portainer instance. Valid values are: 1 for internal, 2 for LDAP, or 3 for oauth',
  ),
  'Edge?': type({
    'CheckinInterval?': type('number.integer').describe(
      'The check in interval for edge agent (in seconds) - used in non async mode [seconds]',
    ),
    'CommandInterval?': type('number.integer').describe(
      'The command list interval for edge agent - used in edge async mode [seconds]',
    ),
    'PingInterval?': type('number.integer').describe(
      'The ping interval for edge agent - used in edge async mode [seconds]',
    ),
    'SnapshotInterval?': type('number.integer').describe(
      'The snapshot interval for edge agent - used in edge async mode [seconds]',
    ),
  }),
  'EnableEdgeComputeFeatures?': type('boolean').describe(
    'Whether edge compute features are enabled',
  ),
  'Features?': type({ '[string]': 'boolean' }).describe('Supported feature flags'),
  'GlobalDeploymentOptions?': PortainerGlobalDeploymentOptionsSchema.describe(
    'Deployment options for encouraging deployment as code',
  ),
  'IsDockerDesktopExtension?': 'boolean',
  'KubeconfigExpiry?': type('string').describe('The expiry of a Kubeconfig'),
  'LogoURL?': type('string').describe(
    'URL to a logo that will be displayed on the login page as well as on top of the sidebar. Will use default Portainer logo when value is empty string',
  ),
  'OAuthLoginURI?': type('string').describe('The URL used for oauth login'),
  'OAuthLogoutURI?': type('string').describe('The URL used for oauth logout'),
  'RequiredPasswordLength?': type('number.integer').describe(
    'The minimum required length for a password of any user when using internal auth mode',
  ),
  'RequiresSetupToken?': type('boolean').describe(
    'Whether the setup wizard must send the X-Setup-Token header for admin init / restore',
  ),
  'TeamSync?': type('boolean').describe('Whether team sync is enabled'),
})

export type SettingsPublicSettingsResponse = typeof SettingsPublicSettingsResponseSchema.infer

export const SettingsSettingsUpdatePayloadSchema = type({
  'AuthenticationMethod?': type('number.integer').describe(
    'Active authentication method for the Portainer instance. Valid values are: 1 for internal, 2 for LDAP, or 3 for oauth',
  ),
  'BlackListedLabels?': type(PortainerPairSchema)
    .array()
    .describe(
      'A list of label name & value that will be used to hide containers when querying containers',
    ),
  'EdgeAgentCheckinInterval?': 'number.integer',
  'EdgePortainerURL?': type('string').describe(
    'EdgePortainerURL is the URL that is exposed to edge agents',
  ),
  'EnableEdgeComputeFeatures?': type('boolean').describe(
    'Whether edge compute features are enabled',
  ),
  'EnforceEdgeID?': type('boolean').describe(
    'EnforceEdgeID makes Portainer store the Edge ID instead of accepting anyone',
  ),
  'ForceSecureCookies?': type('boolean').describe(
    'ForceSecureCookies forces the Secure attribute on auth cookies regardless of the detected scheme',
  ),
  'GlobalDeploymentOptions?': PortainerGlobalDeploymentOptionsSchema.describe(
    'Deployment options for encouraging deployment as code',
  ),
  'HelmRepositoryURL?': type('string').describe('Helm repository URL'),
  'InternalAuthSettings?': PortainerInternalAuthSettingsSchema,
  'KubeconfigExpiry?': type('string').describe('The expiry of a Kubeconfig'),
  'KubectlShellImage?': type('string').describe('Kubectl Shell Image'),
  'LDAPSettings?': PortainerLDAPSettingsSchema,
  'LogoURL?': type('string').describe(
    'URL to a logo that will be displayed on the login page as well as on top of the sidebar. Will use default Portainer logo when value is empty string',
  ),
  'OAuthSettings?': PortainerOAuthSettingsSchema,
  'SnapshotInterval?': type('string').describe(
    'The interval in which environment(endpoint) snapshots are created',
  ),
  'TemplatesURL?': type('string').describe(
    'URL to the templates that will be displayed in the UI when navigating to App Templates',
  ),
  'TrustOnFirstConnect?': type('boolean').describe(
    'TrustOnFirstConnect makes Portainer accepting edge agent connection by default',
  ),
  'UserSessionTimeout?': type('string').describe('The duration of a user session'),
})

export type SettingsSettingsUpdatePayload = typeof SettingsSettingsUpdatePayloadSchema.infer

export const SourcesConnectionTestResultSchema = type({ 'error?': 'string', 'success?': 'boolean' })

export type SourcesConnectionTestResult = typeof SourcesConnectionTestResultSchema.infer

export const SourcesGitAuthenticationPayloadSchema = type({
  'password?': 'string',
  'username?': 'string',
})

export type SourcesGitAuthenticationPayload = typeof SourcesGitAuthenticationPayloadSchema.infer

export const SourcesGitAuthenticationUpdatePayloadSchema = type({
  'password?': 'string',
  'username?': 'string',
})

export type SourcesGitAuthenticationUpdatePayload =
  typeof SourcesGitAuthenticationUpdatePayloadSchema.infer

export const SourcesGitSourceCreatePayloadSchema = type({
  'administratorsOnly?': 'boolean',
  'authentication?': SourcesGitAuthenticationPayloadSchema,
  'interval?': 'string',
  'name?': 'string',
  'public?': 'boolean',
  'teamAccesses?': 'number.integer[]',
  'tlsSkipVerify?': 'boolean',
  url: 'string',
  'userAccesses?': 'number.integer[]',
})

export type SourcesGitSourceCreatePayload = typeof SourcesGitSourceCreatePayloadSchema.infer

export const SourcesGitSourceUpdatePayloadSchema = type({
  'authentication?': SourcesGitAuthenticationUpdatePayloadSchema,
  'interval?': 'string',
  'name?': 'string',
  'tlsSkipVerify?': 'boolean',
  'url?': 'string',
})

export type SourcesGitSourceUpdatePayload = typeof SourcesGitSourceUpdatePayloadSchema.infer

export const WorkflowsStatusSchema = type("'healthy' | 'syncing' | 'error' | 'paused' | 'unknown'")

export type WorkflowsStatus = typeof WorkflowsStatusSchema.infer

export const SourcesSourceTypeSchema = type("'git' | 'helm' | 'oci'")

export type SourcesSourceType = typeof SourcesSourceTypeSchema.infer

export const SourcesSourceSchema = type({
  'environments?': 'number.integer',
  'error?': 'string',
  id: 'number.integer',
  'interval?': 'string',
  'lastSync?': 'number.integer',
  name: 'string',
  status: WorkflowsStatusSchema,
  type: SourcesSourceTypeSchema,
  url: 'string',
  'usedBy?': 'number.integer',
})

export type SourcesSource = typeof SourcesSourceSchema.infer

export const SourcesSourceAccessSchema = type({
  'public?': 'boolean',
  'teams?': 'number.integer[]',
  'users?': 'number.integer[]',
})

export type SourcesSourceAccess = typeof SourcesSourceAccessSchema.infer

export const SourcesSourceAccessUpdatePayloadSchema = type({
  'public?': 'boolean',
  'teams?': 'number.integer[]',
  'users?': 'number.integer[]',
})

export type SourcesSourceAccessUpdatePayload = typeof SourcesSourceAccessUpdatePayloadSchema.infer

export const SourcesGitAuthInfoSchema = type({ 'username?': 'string' })

export type SourcesGitAuthInfo = typeof SourcesGitAuthInfoSchema.infer

export const SourcesConnectionInfoSchema = type({
  'authentication?': SourcesGitAuthInfoSchema,
  'tlsSkipVerify?': 'boolean',
})

export type SourcesConnectionInfo = typeof SourcesConnectionInfoSchema.infer

export const SourcesSourceDetailSchema = type({
  'access?': SourcesSourceAccessSchema,
  connection: SourcesConnectionInfoSchema,
  'error?': 'string',
  id: 'number.integer',
  'interval?': 'string',
  'lastSync?': 'number.integer',
  name: 'string',
  status: WorkflowsStatusSchema,
  type: SourcesSourceTypeSchema,
  url: 'string',
})

export type SourcesSourceDetail = typeof SourcesSourceDetailSchema.infer

export const SourcesStatusSchema = type("'unknown' | 'healthy' | 'error'")

export type SourcesStatus = typeof SourcesStatusSchema.infer

export const WorkflowsDeploymentPlatformSchema = type(
  "'dockerStandalone' | 'dockerSwarm' | 'kubernetes'",
)

export type WorkflowsDeploymentPlatform = typeof WorkflowsDeploymentPlatformSchema.infer

export const WorkflowsWorkflowPhaseStatusSchema = type({
  'error?': 'string',
  'status?': WorkflowsStatusSchema,
})

export type WorkflowsWorkflowPhaseStatus = typeof WorkflowsWorkflowPhaseStatusSchema.infer

export const WorkflowsWorkflowStatusObjectSchema = type({
  'artifact?': WorkflowsWorkflowPhaseStatusSchema,
  'source?': WorkflowsWorkflowPhaseStatusSchema,
  'target?': WorkflowsWorkflowPhaseStatusSchema,
})

export type WorkflowsWorkflowStatusObject = typeof WorkflowsWorkflowStatusObjectSchema.infer

export const WorkflowsTargetSchema = type({
  'edgeGroupIds?': 'number.integer[]',
  'endpointId?': 'number.integer',
  'groupStatus?': type({ '[string]': WorkflowsStatusSchema }),
  'namespace?': 'string',
  'resolvedEndpointIds?': 'number.integer[]',
})

export type WorkflowsTarget = typeof WorkflowsTargetSchema.infer

export const WorkflowsTypeSchema = type("'stack' | 'edgeStack'")

export type WorkflowsType = typeof WorkflowsTypeSchema.infer

export const SourcesWorkflowSchema = type({
  'creationDate?': 'number.integer',
  'gitConfig?': GittypesRepoConfigSchema,
  id: 'number.integer',
  'lastSyncDate?': 'number.integer',
  name: 'string',
  platform: WorkflowsDeploymentPlatformSchema,
  'sourceId?': 'number.integer',
  status: WorkflowsWorkflowStatusObjectSchema,
  target: WorkflowsTargetSchema,
  type: WorkflowsTypeSchema,
})

export type SourcesWorkflow = typeof SourcesWorkflowSchema.infer

export const SslSslUpdatePayloadSchema = type({
  'Cert?': type('string').describe('SSL Certificates'),
  'HTTPEnabled?': 'boolean',
  'Key?': 'string',
})

export type SslSslUpdatePayload = typeof SslSslUpdatePayloadSchema.infer

export const StacksComposeStackFromFileContentPayloadSchema = type({
  'Env?': type(PortainerPairSchema)
    .array()
    .describe('A list of environment variables used during stack deployment'),
  'FromAppTemplate?': type('boolean').describe('Whether the stack is from a app template'),
  Name: type('string').describe('Name of the stack'),
  StackFileContent: type('string').describe('Content of the Stack file'),
})

export type StacksComposeStackFromFileContentPayload =
  typeof StacksComposeStackFromFileContentPayloadSchema.infer

export const StacksComposeStackFromGitRepositoryPayloadSchema = type({
  'AdditionalFiles?': type('string[]').describe(
    'Applicable when deploying with multiple stack files',
  ),
  'AutoUpdate?': PortainerAutoUpdateSettingsSchema.describe('Optional GitOps update configuration'),
  'ComposeFile?': type('string').describe('Path to the Stack file inside the Git repository'),
  'Env?': type(PortainerPairSchema)
    .array()
    .describe('A list of environment variables used during stack deployment'),
  'FromAppTemplate?': type('boolean').describe('Whether the stack is from a app template'),
  Name: type('string').describe('Name of the stack'),
  'RepositoryAuthentication?': type('boolean').describe(
    'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
  ),
  'RepositoryPassword?': type('string').describe(
    'Deprecated: use SourceID instead. Password used in basic authentication.',
  ),
  'RepositoryReferenceName?': type('string').describe(
    'Reference name of a Git repository hosting the Stack file',
  ),
  'RepositoryURL?': type('string').describe(
    'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
  ),
  'RepositoryUsername?': type('string').describe(
    'Deprecated: use SourceID instead. Username used in basic authentication.',
  ),
  'SourceID?': type('number.integer').describe(
    'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
  ),
  'TLSSkipVerify?': type('boolean').describe(
    'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
  ),
})

export type StacksComposeStackFromGitRepositoryPayload =
  typeof StacksComposeStackFromGitRepositoryPayloadSchema.infer

export const StacksCreateKubernetesStackResponseSchema = type({ 'Output?': 'string' })

export type StacksCreateKubernetesStackResponse =
  typeof StacksCreateKubernetesStackResponseSchema.infer

export const StacksKubernetesGitDeploymentPayloadSchema = type({
  'AdditionalFiles?': 'string[]',
  'AutoUpdate?': PortainerAutoUpdateSettingsSchema,
  'ComposeFormat?': 'boolean',
  'ManifestFile?': 'string',
  'Namespace?': 'string',
  'RepositoryAuthentication?': type('boolean').describe(
    'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
  ),
  'RepositoryPassword?': type('string').describe(
    'Deprecated: use SourceID instead. Password used in basic authentication.',
  ),
  'RepositoryReferenceName?': type('string').describe(
    'Deprecated: use SourceID instead. Reference name of a Git repository hosting the Stack file.',
  ),
  'RepositoryURL?': type('string').describe(
    'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
  ),
  'RepositoryUsername?': type('string').describe(
    'Deprecated: use SourceID instead. Username used in basic authentication.',
  ),
  'SourceID?': type('number.integer').describe(
    'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
  ),
  'StackName?': 'string',
  'TLSSkipVerify?': type('boolean').describe(
    'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
  ),
})

export type StacksKubernetesGitDeploymentPayload =
  typeof StacksKubernetesGitDeploymentPayloadSchema.infer

export const StacksKubernetesManifestURLDeploymentPayloadSchema = type({
  'ComposeFormat?': 'boolean',
  'ManifestURL?': 'string',
  'Namespace?': 'string',
  'StackName?': 'string',
})

export type StacksKubernetesManifestURLDeploymentPayload =
  typeof StacksKubernetesManifestURLDeploymentPayloadSchema.infer

export const StacksKubernetesStringDeploymentPayloadSchema = type({
  'ComposeFormat?': 'boolean',
  'FromAppTemplate?': type('boolean').describe('Whether the stack is from a app template'),
  'Namespace?': 'string',
  'StackFileContent?': 'string',
  'StackName?': 'string',
})

export type StacksKubernetesStringDeploymentPayload =
  typeof StacksKubernetesStringDeploymentPayloadSchema.infer

export const StacksStackFileResponseSchema = type({
  'StackFileContent?': type('string').describe('Content of the Stack file'),
})

export type StacksStackFileResponse = typeof StacksStackFileResponseSchema.infer

export const StacksStackGitRedeployPayloadSchema = type({
  'Env?': type(PortainerPairSchema).array(),
  'Prune?': 'boolean',
  'PullImage?': type('boolean').describe(
    'Deprecated(2.36): use RepullImageAndRedeploy instead for cleaner responsibility\nForce a pulling to current image with the original tag though the image is already the latest',
  ),
  'RepositoryAuthentication?': type('boolean').describe(
    'When true and RepositoryPassword is non-empty, stored credentials are replaced.',
  ),
  'RepositoryPassword?': type('string').describe(
    'Non-empty value (with RepositoryAuthentication=true) replaces stored credentials; leave blank to keep them.',
  ),
  'RepositoryReferenceName?': 'string',
  'RepositoryUsername?': 'string',
  'RepullImageAndRedeploy?': type('boolean').describe(
    'RepullImageAndRedeploy indicates whether to force repulling images and redeploying the stack',
  ),
  'StackName?': 'string',
})

export type StacksStackGitRedeployPayload = typeof StacksStackGitRedeployPayloadSchema.infer

export const StacksStackGitUpdatePayloadSchema = type({
  'AdditionalFiles?': 'string[]',
  'AutoUpdate?': PortainerAutoUpdateSettingsSchema,
  'ConfigFilePath?': 'string',
  'Env?': type(PortainerPairSchema).array(),
  'Prune?': 'boolean',
  'RepositoryAuthentication?': type('boolean').describe(
    'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
  ),
  'RepositoryPassword?': type('string').describe(
    'Deprecated: use SourceID instead. Password used in basic authentication.',
  ),
  'RepositoryReferenceName?': 'string',
  'RepositoryURL?': type('string').describe(
    'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
  ),
  'RepositoryUsername?': type('string').describe(
    'Deprecated: use SourceID instead. Username used in basic authentication.',
  ),
  'SourceID?': type('number.integer').describe(
    'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
  ),
  'TLSSkipVerify?': type('boolean').describe(
    'Deprecated: use SourceID instead. Skip TLS verification when cloning the Git repository.',
  ),
})

export type StacksStackGitUpdatePayload = typeof StacksStackGitUpdatePayloadSchema.infer

export const StacksStackMigratePayloadSchema = type({
  EndpointID: type('number.integer').describe(
    'Environment(Endpoint) identifier of the target environment(endpoint) where the stack will be relocated',
  ),
  'Name?': type('string').describe('If provided will rename the migrated stack'),
  'SwarmID?': type('string').describe(
    'Swarm cluster identifier, must match the identifier of the cluster where the stack will be relocated',
  ),
})

export type StacksStackMigratePayload = typeof StacksStackMigratePayloadSchema.infer

export const StacksStackResponseSchema = type({
  'AdditionalFiles?': type('string[]').describe(
    'Only applies when deploying stack with multiple files',
  ),
  'AutoUpdate?': PortainerAutoUpdateSettingsSchema.describe(
    'The GitOps update settings of a git stack',
  ),
  'CreatedBy?': type('string').describe('The username which created this stack'),
  'CreationDate?': type('number.integer').describe('The date in unix time when stack was created'),
  'CurrentDeploymentInfo?': PortainerStackDeploymentInfoSchema.describe(
    'CurrentDeploymentInfo records the git repository state at the time of the last actual deployment.',
  ),
  'DeploymentStartStatus?': PortainerStackStatusSchema.describe(
    'DeploymentStartStatus is the stack status captured when the current\ndeployment starts. It is used by deployment logic during the current\ndeployment attempt and is cleared/replaced when a new deployment begins.',
  ),
  'DeploymentStatus?': type(PortainerStackDeploymentStatusSchema)
    .array()
    .describe(
      'DeploymentStatus records the status progression of the current deployment.\nCleared when a new deployment starts.',
    ),
  'EndpointId?': type('number.integer').describe(
    'Environment(Endpoint) identifier. Reference the environment(endpoint) that will be used for deployment',
  ),
  'EntryPoint?': type('string').describe(
    'EntryPoint is the path to the config file relative to the project root.\nNOTE: For git stacks this mirrors GitConfig.ConfigFilePath and the two are kept in sync\nby stackUpdateGit. The deploy command builder (compose_unpacker_cmd_builder) uses this\nfield directly; Kubernetes deploy and git clone operations use GitConfig.ConfigFilePath.',
  ),
  'Env?': type(PortainerPairSchema)
    .array()
    .describe('A list of environment(endpoint) variables used during stack deployment'),
  'FromAppTemplate?': type('boolean').describe('Whether the stack is from a app template'),
  'GitConfig?': GittypesRepoConfigSchema.describe(
    'GitConfig is the git repository configuration for git-backed stacks.\nDeprecated: loaded from Source via WorkflowID; kept for DB backwards-compatibility only.\nNon-migration code must not read or write this field; use Source records instead.',
  ),
  'GitSourceId?': 'number.integer',
  'Id?': type('number.integer').describe('Stack Identifier'),
  'Name?': type('string').describe('Stack name'),
  'Namespace?': type('string').describe('Kubernetes namespace if stack is a kube application'),
  'Option?': PortainerStackOptionSchema.describe('The stack deployment option'),
  'ProjectPath?': type('string').describe('Path on disk to the repository hosting the Stack file'),
  'ResourceControl?': PortainerResourceControlSchema,
  'Status?': PortainerStackStatusSchema.describe(
    'Stack status (1 - active, 2 - inactive, 3 - deploying, 4 - error)',
  ),
  'SwarmId?': type('string').describe(
    'Cluster identifier of the Swarm cluster where the stack is deployed',
  ),
  'Type?': PortainerStackTypeSchema.describe(
    'Stack type. 1 for a Swarm stack, 2 for a Compose stack',
  ),
  'UpdateDate?': type('number.integer').describe(
    'The date in unix time when stack was last updated',
  ),
  'UpdatedBy?': type('string').describe('The username which last updated this stack'),
  'WorkflowID?': type('number.integer').describe(
    'WorkflowID is the ID of the Workflow that owns the Source for this stack.',
  ),
})

export type StacksStackResponse = typeof StacksStackResponseSchema.infer

export const StacksSwarmStackFromFileContentPayloadSchema = type({
  'Env?': type(PortainerPairSchema)
    .array()
    .describe('A list of environment variables used during stack deployment'),
  'FromAppTemplate?': type('boolean').describe('Whether the stack is from a app template'),
  Name: type('string').describe('Name of the stack'),
  StackFileContent: type('string').describe('Content of the Stack file'),
  SwarmID: type('string').describe('Swarm cluster identifier'),
})

export type StacksSwarmStackFromFileContentPayload =
  typeof StacksSwarmStackFromFileContentPayloadSchema.infer

export const StacksSwarmStackFromGitRepositoryPayloadSchema = type({
  'AdditionalFiles?': type('string[]').describe(
    'Applicable when deploying with multiple stack files',
  ),
  'AutoUpdate?': PortainerAutoUpdateSettingsSchema.describe('Optional GitOps update configuration'),
  'ComposeFile?': type('string').describe('Path to the Stack file inside the Git repository'),
  'Env?': type(PortainerPairSchema)
    .array()
    .describe('A list of environment variables used during stack deployment'),
  'FromAppTemplate?': type('boolean').describe('Whether the stack is from a app template'),
  Name: type('string').describe('Name of the stack'),
  'RepositoryAuthentication?': type('boolean').describe(
    'Deprecated: use SourceID instead. Use basic authentication to clone the Git repository.',
  ),
  'RepositoryPassword?': type('string').describe(
    'Deprecated: use SourceID instead. Password used in basic authentication.',
  ),
  'RepositoryReferenceName?': type('string').describe(
    'Reference name of a Git repository hosting the Stack file',
  ),
  'RepositoryURL?': type('string').describe(
    'Deprecated: use SourceID instead. URL of a Git repository hosting the Stack file.',
  ),
  'RepositoryUsername?': type('string').describe(
    'Deprecated: use SourceID instead. Username used in basic authentication.',
  ),
  'SourceID?': type('number.integer').describe(
    'SourceID references an existing Source for git credentials/URL.\nWhen set, the inline URL and authentication fields are ignored.',
  ),
  SwarmID: type('string').describe('Swarm cluster identifier'),
  'TLSSkipVerify?': type('boolean').describe(
    'Deprecated: use SourceID instead. TLSSkipVerify skips SSL verification when cloning the Git repository.',
  ),
})

export type StacksSwarmStackFromGitRepositoryPayload =
  typeof StacksSwarmStackFromGitRepositoryPayloadSchema.infer

export const StacksUpdateSwarmStackPayloadSchema = type({
  'Env?': type(PortainerPairSchema)
    .array()
    .describe('A list of environment(endpoint) variables used during stack deployment'),
  'Prune?': type('boolean').describe('Prune services that are no longer referenced'),
  'PullImage?': type('boolean').describe(
    'Deprecated(2.36): use RepullImageAndRedeploy instead for cleaner responsibility\nForce a pulling to current image with the original tag though the image is already the latest',
  ),
  'RepullImageAndRedeploy?': type('boolean').describe(
    'RepullImageAndRedeploy indicates whether to force repulling images and redeploying the stack',
  ),
  'StackFileContent?': type('string').describe('New content of the Stack file'),
})

export type StacksUpdateSwarmStackPayload = typeof StacksUpdateSwarmStackPayloadSchema.infer

export const SwarmServiceUpdateResponseSchema = type({
  'Warnings?': type('string[]').describe('Optional warning messages'),
})

export type SwarmServiceUpdateResponse = typeof SwarmServiceUpdateResponseSchema.infer

export const SystemNodesCountResponseSchema = type({ 'nodes?': 'number.integer' })

export type SystemNodesCountResponse = typeof SystemNodesCountResponseSchema.infer

export const SystemStatusSchema = type({
  'InstanceID?': type('string').describe('Server Instance ID'),
  'Version?': type('string').describe('Portainer API version'),
})

export type SystemStatus = typeof SystemStatusSchema.infer

export const SystemSystemInfoResponseSchema = type({
  'agents?': 'number.integer',
  'edgeAgents?': 'number.integer',
  'platform?': PlatformContainerPlatformSchema,
})

export type SystemSystemInfoResponse = typeof SystemSystemInfoResponseSchema.infer

export const SystemVersionResponseSchema = type({
  'Build?': BuildBuildInfoSchema,
  'DatabaseVersion?': 'string',
  'Dependencies?': BuildDependenciesInfoSchema,
  'LatestVersion?': type('string').describe('The latest version available'),
  'Runtime?': BuildRuntimeInfoSchema,
  'ServerEdition?': 'string',
  'ServerVersion?': 'string',
  'UpdateAvailable?': type('boolean').describe('Whether portainer has an update available'),
  'VersionSupport?': 'string',
})

export type SystemVersionResponse = typeof SystemVersionResponseSchema.infer

export const TagsTagCreatePayloadSchema = type({ Name: 'string' })

export type TagsTagCreatePayload = typeof TagsTagCreatePayloadSchema.infer

export const TeammembershipsTeamMembershipCreatePayloadSchema = type({
  Role: type('1 | 2').describe(
    'Role for the user inside the team (1 for leader and 2 for regular member)',
  ),
  TeamID: type('number.integer').describe('Team identifier'),
  UserID: type('number.integer').describe('User identifier'),
})

export type TeammembershipsTeamMembershipCreatePayload =
  typeof TeammembershipsTeamMembershipCreatePayloadSchema.infer

export const TeammembershipsTeamMembershipUpdatePayloadSchema = type({
  Role: type('1 | 2').describe(
    'Role for the user inside the team (1 for leader and 2 for regular member)',
  ),
  TeamID: type('number.integer').describe('Team identifier'),
  UserID: type('number.integer').describe('User identifier'),
})

export type TeammembershipsTeamMembershipUpdatePayload =
  typeof TeammembershipsTeamMembershipUpdatePayloadSchema.infer

export const TeamsTeamCreatePayloadSchema = type({
  Name: type('string').describe('Name'),
  'TeamLeaders?': type('number.integer[]').describe('TeamLeaders'),
})

export type TeamsTeamCreatePayload = typeof TeamsTeamCreatePayloadSchema.infer

export const TeamsTeamUpdatePayloadSchema = type({ 'Name?': type('string').describe('Name') })

export type TeamsTeamUpdatePayload = typeof TeamsTeamUpdatePayloadSchema.infer

export const TemplatesFileResponseSchema = type({
  'FileContent?': type('string').describe('The requested file content'),
})

export type TemplatesFileResponse = typeof TemplatesFileResponseSchema.infer

export const TemplatesListResponseSchema = type({
  'templates?': type(PortainerTemplateSchema).array(),
  'version?': 'string',
})

export type TemplatesListResponse = typeof TemplatesListResponseSchema.infer

export const UsersAccessLocationSchema = type("'environment' | 'environmentGroup'")

export type UsersAccessLocation = typeof UsersAccessLocationSchema.infer

export const UsersEffectiveAccessEntrySchema = type({
  'accessLocation?': UsersAccessLocationSchema,
  'endpointId?': 'number.integer',
  'endpointName?': 'string',
  'groupId?': 'number.integer',
  'groupName?': 'string',
  'roleId?': 'number.integer',
  'roleName?': 'string',
  'rolePriority?': 'number.integer',
  'teamId?': 'number.integer',
  'teamName?': 'string',
})

export type UsersEffectiveAccessEntry = typeof UsersEffectiveAccessEntrySchema.infer

export const UsersAccessTokenResponseSchema = type({
  'apiKey?': PortainerAPIKeySchema,
  'rawAPIKey?': 'string',
})

export type UsersAccessTokenResponse = typeof UsersAccessTokenResponseSchema.infer

export const UsersAddHelmRepoUrlPayloadSchema = type({ 'url?': 'string' })

export type UsersAddHelmRepoUrlPayload = typeof UsersAddHelmRepoUrlPayloadSchema.infer

export const UsersAdminInitPayloadSchema = type({
  Password: type('string').describe('Password for the admin user'),
  Username: type('string').describe('Username for the admin user'),
})

export type UsersAdminInitPayload = typeof UsersAdminInitPayloadSchema.infer

export const UsersHelmUserRepositoryResponseSchema = type({
  'GlobalRepository?': 'string',
  'UserRepositories?': type(PortainerHelmUserRepositorySchema).array(),
})

export type UsersHelmUserRepositoryResponse = typeof UsersHelmUserRepositoryResponseSchema.infer

export const UsersThemePayloadSchema = type({
  'color?': type("'dark' | 'light' | 'highcontrast' | 'auto'").describe(
    'Color represents the color theme of the UI',
  ),
})

export type UsersThemePayload = typeof UsersThemePayloadSchema.infer

export const UsersUserAccessTokenCreatePayloadSchema = type({
  description: 'string',
  password: 'string',
})

export type UsersUserAccessTokenCreatePayload = typeof UsersUserAccessTokenCreatePayloadSchema.infer

export const UsersUserCreatePayloadSchema = type({
  Password: 'string',
  Role: type('1 | 2').describe('User role (1 for administrator account and 2 for regular account)'),
  Username: 'string',
})

export type UsersUserCreatePayload = typeof UsersUserCreatePayloadSchema.infer

export const UsersUserUpdatePasswordPayloadSchema = type({
  NewPassword: type('string').describe('New Password'),
  Password: type('string').describe('Current Password'),
})

export type UsersUserUpdatePasswordPayload = typeof UsersUserUpdatePasswordPayloadSchema.infer

export const UsersUserUpdatePayloadSchema = type({
  NewPassword: 'string',
  Password: 'string',
  Role: type('1 | 2').describe('User role (1 for administrator account and 2 for regular account)'),
  'Theme?': UsersThemePayloadSchema,
  UseCache: 'boolean',
  Username: 'string',
})

export type UsersUserUpdatePayload = typeof UsersUserUpdatePayloadSchema.infer

export const V1beta1ContainerMetricsSchema = type({
  'name?': type('string').describe(
    'Container name corresponding to the one from pod.spec.containers.',
  ),
  'usage?': V1ResourceListSchema.describe('The memory usage is the memory working set.'),
})

export type V1beta1ContainerMetrics = typeof V1beta1ContainerMetricsSchema.infer

export const V1beta1NodeMetricsSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
  ),
  'metadata?': V1ObjectMetaSchema.describe(
    "Standard object's metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional",
  ),
  'timestamp?': type('string').describe(
    'The following fields define time interval from which metrics were\ncollected from the interval [Timestamp-Window, Timestamp].',
  ),
  'usage?': V1ResourceListSchema.describe('The memory usage is the memory working set.'),
  'window?': 'string',
})

export type V1beta1NodeMetrics = typeof V1beta1NodeMetricsSchema.infer

export const V1beta1NodeMetricsListSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
  ),
  'items?': type(V1beta1NodeMetricsSchema).array().describe('List of node metrics.'),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
  ),
  'metadata?': V1ListMetaSchema.describe(
    'Standard list metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
})

export type V1beta1NodeMetricsList = typeof V1beta1NodeMetricsListSchema.infer

export const V1beta1PodMetricsSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
  ),
  'containers?': type(V1beta1ContainerMetricsSchema)
    .array()
    .describe(
      'Metrics for all containers are collected within the same time window.\n+listType=atomic',
    ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
  ),
  'metadata?': V1ObjectMetaSchema.describe(
    "Standard object's metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata\n+optional",
  ),
  'timestamp?': type('string').describe(
    'The following fields define time interval from which metrics were\ncollected from the interval [Timestamp-Window, Timestamp].',
  ),
  'window?': 'string',
})

export type V1beta1PodMetrics = typeof V1beta1PodMetricsSchema.infer

export const V1beta1PodMetricsListSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object.\nServers should convert recognized schemas to the latest internal value, and\nmay reject unrecognized values.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources\n+optional',
  ),
  'items?': type(V1beta1PodMetricsSchema).array().describe('List of pod metrics.'),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents.\nServers may infer this from the endpoint the client submits requests to.\nCannot be updated.\nIn CamelCase.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds\n+optional',
  ),
  'metadata?': V1ListMetaSchema.describe(
    'Standard list metadata.\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
})

export type V1beta1PodMetricsList = typeof V1beta1PodMetricsListSchema.infer

export const WebhooksWebhookCreatePayloadSchema = type({
  'EndpointID?': 'number.integer',
  'RegistryID?': 'number.integer',
  'ResourceID?': 'string',
  'WebhookType?': PortainerWebhookTypeSchema.describe('Type of webhook (1 - service)'),
})

export type WebhooksWebhookCreatePayload = typeof WebhooksWebhookCreatePayloadSchema.infer

export const WebhooksWebhookUpdatePayloadSchema = type({ 'RegistryID?': 'number.integer' })

export type WebhooksWebhookUpdatePayload = typeof WebhooksWebhookUpdatePayloadSchema.infer

export const WorkflowsArtifactFileDetailSchema = type({
  'hash?': 'string',
  'path?': 'string',
  'pathError?': 'string',
  'pathStatus?': SourcesStatusSchema,
  'ref?': 'string',
  'refError?': 'string',
  'refStatus?': SourcesStatusSchema,
  'sourceId?': 'number.integer',
})

export type WorkflowsArtifactFileDetail = typeof WorkflowsArtifactFileDetailSchema.infer

export const WorkflowsArtifactDetailSchema = type({
  'autoUpdate?': PortainerAutoUpdateSettingsSchema,
  'creationDate?': 'number.integer',
  'files?': type(WorkflowsArtifactFileDetailSchema).array(),
  id: 'number.integer',
  'lastSyncDate?': 'number.integer',
  name: 'string',
  'platform?': WorkflowsDeploymentPlatformSchema,
  'status?': WorkflowsWorkflowStatusObjectSchema,
  'target?': WorkflowsTargetSchema,
  type: WorkflowsTypeSchema,
})

export type WorkflowsArtifactDetail = typeof WorkflowsArtifactDetailSchema.infer

export const WorkflowsStatusSummarySchema = type({
  'error?': 'number.integer',
  'healthy?': 'number.integer',
  'paused?': 'number.integer',
  'syncing?': 'number.integer',
  'unknown?': 'number.integer',
})

export type WorkflowsStatusSummary = typeof WorkflowsStatusSummarySchema.infer

export const WorkflowsWorkflowSchema = type({
  'artifacts?': type(WorkflowsArtifactDetailSchema).array(),
  'creationDate?': 'number.integer',
  id: 'number.integer',
  'lastSyncDate?': 'number.integer',
  name: 'string',
  status: WorkflowsWorkflowStatusObjectSchema,
})

export type WorkflowsWorkflow = typeof WorkflowsWorkflowSchema.infer

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-API-KEY', type: 'apiKey' }
export const JwtSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const KubernetesK8sDeploymentWriteRequestRequestBody = {
  content: { 'application/json': { schema: KubernetesK8sDeploymentWriteRequestSchema } },
  description: 'Deployment definition',
  required: true,
}
export const KubernetesK8sIngressControllerArrayRequestBody = {
  content: { 'application/json': { schema: type(KubernetesK8sIngressControllerSchema).array() } },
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
  json: { '~standard': AuthAuthenticatePayloadSchema['~standard'] },
  response: { '~standard': AuthAuthenticateResponseSchema['~standard'] },
})

export const postAuthLogoutHandler = defineHandler({})

export const postAuthOauthValidateHandler = defineHandler({
  json: { '~standard': AuthOauthPayloadSchema['~standard'] },
  response: { '~standard': AuthAuthenticateResponseSchema['~standard'] },
})

export const postBackupHandler = defineHandler({
  json: { '~standard': BackupBackupPayloadSchema['~standard'] },
})

export const getCustomTemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      type: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('1 | 2 | 3'),
        ).array(),
      ),
      'edge?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(PortainerCustomTemplateSchema).array()['~standard'] },
})

export const getCustomTemplatesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PortainerCustomTemplateSchema['~standard'] },
})

export const putCustomTemplatesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': CustomtemplatesCustomTemplateUpdatePayloadSchema['~standard'] },
  response: { '~standard': PortainerCustomTemplateSchema['~standard'] },
})

export const deleteCustomTemplatesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getCustomTemplatesIdFileHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CustomtemplatesFileResponseSchema['~standard'] },
})

export const putCustomTemplatesIdGitFetchHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CustomtemplatesFileResponseSchema['~standard'] },
})

export const postCustomTemplatesCreateFileHandler = defineHandler({
  form: {
    '~standard': type({
      Title: type('string').describe('Title of the template'),
      Description: type('string').describe('Description of the template'),
      Note: type('string').describe(
        'A note that will be displayed in the UI. Supports HTML content',
      ),
      Platform: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1 | 2')
        .describe("Platform associated to the template (1 - 'linux', 2 - 'windows')"),
      Type: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1 | 2 | 3')
        .describe('Type of created stack (1 - swarm, 2 - compose, 3 - kubernetes)'),
      File: type('File').describe('File'),
      'Logo?': type('string').describe("URL of the template's logo"),
      'Variables?': type('string').describe('A json array of variables definitions'),
    })['~standard'],
  },
  response: { '~standard': PortainerCustomTemplateSchema['~standard'] },
})

export const postCustomTemplatesCreateRepositoryHandler = defineHandler({
  json: { '~standard': CustomtemplatesCustomTemplateFromGitRepositoryPayloadSchema['~standard'] },
  response: { '~standard': PortainerCustomTemplateSchema['~standard'] },
})

export const postCustomTemplatesCreateStringHandler = defineHandler({
  json: { '~standard': CustomtemplatesCustomTemplateFromFileContentPayloadSchema['~standard'] },
  response: { '~standard': PortainerCustomTemplateSchema['~standard'] },
})

export const getDockerEnvironmentIdContainersContainerIdGpusHandler = defineHandler({
  param: {
    '~standard': type({
      environmentId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      containerId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ContainersContainerGpusResponseSchema['~standard'] },
})

export const getDockerEnvironmentIdDashboardHandler = defineHandler({
  param: {
    '~standard': type({
      environmentId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': DockerDashboardResponseSchema['~standard'] },
})

export const getDockerEnvironmentIdImagesHandler = defineHandler({
  param: {
    '~standard': type({
      environmentId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'withUsage?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(ImagesImageResponseSchema).array()['~standard'] },
})

export const getEdgeGroupsHandler = defineHandler({
  response: { '~standard': type(EdgegroupsDecoratedEdgeGroupSchema).array()['~standard'] },
})

export const postEdgeGroupsHandler = defineHandler({
  json: { '~standard': EdgegroupsEdgeGroupCreatePayloadSchema['~standard'] },
  response: { '~standard': PortainerEdgeGroupSchema['~standard'] },
})

export const getEdgeGroupsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PortainerEdgeGroupSchema['~standard'] },
})

export const putEdgeGroupsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': EdgegroupsEdgeGroupUpdatePayloadSchema['~standard'] },
  response: { '~standard': PortainerEdgeGroupSchema['~standard'] },
})

export const deleteEdgeGroupsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getEdgeJobsHandler = defineHandler({
  response: { '~standard': type(PortainerEdgeJobSchema).array()['~standard'] },
})

export const getEdgeJobsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PortainerEdgeJobSchema['~standard'] },
})

export const putEdgeJobsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': EdgejobsEdgeJobUpdatePayloadSchema['~standard'] },
  response: { '~standard': PortainerEdgeJobSchema['~standard'] },
})

export const deleteEdgeJobsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getEdgeJobsIdFileHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': EdgejobsEdgeJobFileResponseSchema['~standard'] },
})

export const getEdgeJobsIdTasksHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(EdgejobsTaskContainerSchema).array()['~standard'] },
})

export const getEdgeJobsIdTasksTaskIDLogsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      taskID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': EdgejobsFileResponseSchema['~standard'] },
})

export const postEdgeJobsIdTasksTaskIDLogsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      taskID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const deleteEdgeJobsIdTasksTaskIDLogsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      taskID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const postEdgeJobsCreateFileHandler = defineHandler({
  form: {
    '~standard': type({
      file: type('File').describe('Content of the Stack file'),
      Name: type('string').describe('Name of the stack'),
      CronExpression: type('string').describe('A cron expression to schedule this job'),
      EdgeGroups: type('string').describe('JSON stringified array of Edge Groups ids'),
      Endpoints: type('string').describe('JSON stringified array of Environment ids'),
      'Recurring?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('If recurring'),
    })['~standard'],
  },
  response: { '~standard': PortainerEdgeGroupSchema['~standard'] },
})

export const postEdgeJobsCreateStringHandler = defineHandler({
  json: { '~standard': EdgejobsEdgeJobCreateFromFileContentPayloadSchema['~standard'] },
  response: { '~standard': PortainerEdgeGroupSchema['~standard'] },
})

export const getEdgeStacksHandler = defineHandler({
  query: {
    '~standard': type({
      'summarizeStatuses?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(PortainerEdgeStackSchema).array()['~standard'] },
})

export const getEdgeStacksIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PortainerEdgeStackSchema['~standard'] },
})

export const putEdgeStacksIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': EdgestacksUpdateEdgeStackPayloadSchema['~standard'] },
  response: { '~standard': PortainerEdgeStackSchema['~standard'] },
})

export const deleteEdgeStacksIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getEdgeStacksIdFileHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': EdgestacksStackFileResponseSchema['~standard'] },
})

export const putEdgeStacksIdStatusHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': EdgestacksUpdateStatusPayloadSchema['~standard'] },
  response: { '~standard': PortainerEdgeStackSchema['~standard'] },
})

export const postEdgeStacksCreateFileHandler = defineHandler({
  query: { '~standard': type({ 'dryrun?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      Name: type('string').describe(
        'Name of the stack. it must only consist of lowercase alphanumeric characters, hyphens, or underscores as well as start with a letter or number',
      ),
      file: type('File').describe('Content of the Stack file'),
      EdgeGroups: type('string').describe('JSON stringified array of Edge Groups ids'),
      DeploymentType: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe("deploy type 0 - 'compose', 1 - 'kubernetes'"),
      'Registries?': type('string').describe(
        'JSON stringified array of Registry ids to use for this stack',
      ),
      'UseManifestNamespaces?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          "Uses the manifest's namespaces instead of the default one, relevant only for kube environments",
        ),
      'PrePullImage?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Pre Pull image'),
      'RetryDeploy?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Retry deploy'),
    })['~standard'],
  },
  response: { '~standard': PortainerEdgeStackSchema['~standard'] },
})

export const postEdgeStacksCreateRepositoryHandler = defineHandler({
  query: { '~standard': type({ 'dryrun?': 'string' })['~standard'] },
  json: { '~standard': EdgestacksEdgeStackFromGitRepositoryPayloadSchema['~standard'] },
  response: { '~standard': PortainerEdgeStackSchema['~standard'] },
})

export const postEdgeStacksCreateStringHandler = defineHandler({
  query: { '~standard': type({ 'dryrun?': 'string' })['~standard'] },
  json: { '~standard': EdgestacksEdgeStackFromStringPayloadSchema['~standard'] },
  response: { '~standard': PortainerEdgeStackSchema['~standard'] },
})

export const getEndpointGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'size?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(EndpointgroupsEndpointGroupResponseSchema).array()['~standard'] },
})

export const postEndpointGroupsHandler = defineHandler({
  json: { '~standard': EndpointgroupsEndpointGroupCreatePayloadSchema['~standard'] },
  response: { '~standard': PortainerEndpointGroupSchema['~standard'] },
})

export const getEndpointGroupsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'size?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': EndpointgroupsEndpointGroupResponseSchema['~standard'] },
})

export const putEndpointGroupsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': EndpointgroupsEndpointGroupUpdatePayloadSchema['~standard'] },
  response: { '~standard': PortainerEndpointGroupSchema['~standard'] },
})

export const deleteEndpointGroupsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const putEndpointGroupsIdEndpointsEndpointIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      endpointId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const deleteEndpointGroupsIdEndpointsEndpointIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      endpointId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getEndpointsHandler = defineHandler({
  query: {
    '~standard': type({
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?':
        "'Name' | 'Group' | 'Status' | 'LastCheckIn' | 'EdgeID' | 'PlatformType' | 'Health' | 'Id'",
      'order?': 'string',
      'search?': 'string',
      'groupIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7'),
        ).array(),
      ),
      'platformTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('0 | 1 | 2 | 3 | 4'),
        ).array(),
      ),
      'outdated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'excludeGroupIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'tagIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'tagsPartialMatch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'endpointIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'excludeIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'agentVersions?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'edgeAsync?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'edgeDeviceUntrusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'edgeCheckInPassedSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'excludeSnapshots?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'name?': 'string',
      'edgeStackId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'edgeStackStatus?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .pipe(type.enumerated(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13)),
      'edgeGroupIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'excludeEdgeGroupIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type(PortainerEndpointSchema).array()['~standard'] },
})

export const postEndpointsHandler = defineHandler({
  form: {
    '~standard': type({
      Name: type('string').describe(
        'Name that will be used to identify this environment(endpoint) (example: my-environment)',
      ),
      EndpointCreationType: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 3 | 4 | 5')
        .describe(
          'Environment(Endpoint) type. Value must be one of: 1 (Local Docker environment), 2 (Agent environment), 3 (Azure environment), 4 (Edge agent environment) or 5 (Local Kubernetes Environment)',
        ),
      'ContainerEngine?': type('string').describe(
        "Container engine used by the environment(endpoint). Value must be one of: 'docker' or 'podman'",
      ),
      'URL?': type('string').describe(
        'URL or IP address of a Docker host (example: docker.mydomain.tld:2375). Defaults to local if not specified (Linux: /var/run/docker.sock, Windows: //./pipe/docker_engine). Cannot be empty if EndpointCreationType is set to 4 (Edge agent environment)',
      ),
      'PublicURL?': type('string').describe(
        'URL or IP address where exposed containers will be reachable. Defaults to URL if not specified (example: docker.mydomain.tld:2375)',
      ),
      'GroupID?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'Environment(Endpoint) group identifier. If not specified will default to 1 (unassigned).',
        ),
      'TLS?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Require TLS to connect against this environment(endpoint). Must be true if EndpointCreationType is set to 2 (Agent environment)',
        ),
      'TLSSkipVerify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Skip server verification when using TLS. Must be true if EndpointCreationType is set to 2 (Agent environment)',
        ),
      'TLSSkipClientVerify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Skip client verification when using TLS. Must be true if EndpointCreationType is set to 2 (Agent environment)',
        ),
      'TLSCACertFile?': type('File').describe('TLS CA certificate file'),
      'TLSCertFile?': type('File').describe('TLS client certificate file'),
      'TLSKeyFile?': type('File').describe('TLS client key file'),
      'AzureApplicationID?': type('string').describe(
        'Azure application ID. Required if environment(endpoint) type is set to 3',
      ),
      'AzureTenantID?': type('string').describe(
        'Azure tenant ID. Required if environment(endpoint) type is set to 3',
      ),
      'AzureAuthenticationKey?': type('string').describe(
        'Azure authentication key. Required if environment(endpoint) type is set to 3',
      ),
      'TagIds?': type('string').describe(
        'JSON-parsable array of tag identifiers to which this environment(endpoint) is associated',
      ),
      'EdgeCheckinInterval?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('The check in interval for edge agent (in seconds)'),
      'EdgeTunnelServerAddress?': type('string').describe(
        'URL or IP address that will be used to establish a reverse tunnel',
      ),
      'Gpus?': type('string').describe(
        'List of GPUs - json stringified array of {name, value} structs',
      ),
    })['~standard'],
  },
  response: { '~standard': PortainerEndpointSchema['~standard'] },
})

export const deleteEndpointsHandler = defineHandler({
  json: { '~standard': EndpointsEndpointDeleteBatchPayloadSchema['~standard'] },
  response: { '~standard': EndpointsEndpointDeleteBatchPartialResponseSchema['~standard'] },
})

export const getEndpointsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'excludeSnapshot?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': PortainerEndpointSchema['~standard'] },
})

export const putEndpointsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': EndpointsEndpointUpdatePayloadSchema['~standard'] },
  response: { '~standard': PortainerEndpointSchema['~standard'] },
})

export const deleteEndpointsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const putEndpointsIdAssociationHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const postEndpointsIdDockerV2BrowsePutHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'volumeID?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      Path: type('string').describe('The destination path to upload the file to'),
      file: type('File').describe('The file to upload'),
    })['~standard'],
  },
})

export const getEndpointsIdDockerhubRegistryIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      registryId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': EndpointsDockerhubStatusResponseSchema['~standard'] },
})

export const postEndpointsIdEdgeJobsJobIDLogsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      jobID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getEndpointsIdEdgeStacksStackIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      stackId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': EdgeStackPayloadSchema['~standard'] },
})

export const getEndpointsIdEdgeStatusHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const putEndpointsIdForceupdateserviceHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': EndpointsForceUpdateServicePayloadSchema['~standard'] },
  response: { '~standard': SwarmServiceUpdateResponseSchema['~standard'] },
})

export const getEndpointsIdKubernetesHelmHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'namespace?': 'string', 'filter?': 'string', 'selector?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type(ReleaseReleaseElementSchema).array()['~standard'] },
})

export const postEndpointsIdKubernetesHelmHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': HelmInstallChartPayloadSchema['~standard'] },
  response: { '~standard': ReleaseReleaseSchema['~standard'] },
})

export const getEndpointsIdKubernetesHelmReleaseHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      release: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'namespace?': 'string',
      'showResources?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'revision?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ReleaseReleaseSchema['~standard'] },
})

export const deleteEndpointsIdKubernetesHelmReleaseHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      release: 'string',
    })['~standard'],
  },
  query: { '~standard': type({ 'namespace?': 'string' })['~standard'] },
})

export const getEndpointsIdKubernetesHelmReleaseHistoryHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      release: 'string',
    })['~standard'],
  },
  query: { '~standard': type({ 'namespace?': 'string' })['~standard'] },
  response: { '~standard': type(ReleaseReleaseSchema).array()['~standard'] },
})

export const postEndpointsIdKubernetesHelmReleaseRollbackHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      release: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'namespace?': 'string',
      'revision?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'waitForJobs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'recreate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'timeout?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ReleaseReleaseSchema['~standard'] },
})

export const getEndpointsIdRegistriesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'namespace?': 'string' })['~standard'] },
  response: { '~standard': type(PortainerRegistrySchema).array()['~standard'] },
})

export const putEndpointsIdRegistriesRegistryIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      registryId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': EndpointsRegistryAccessPayloadSchema['~standard'] },
})

export const putEndpointsIdSettingsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': EndpointsEndpointSettingsUpdatePayloadSchema['~standard'] },
  response: { '~standard': PortainerEndpointSchema['~standard'] },
})

export const postEndpointsIdSnapshotHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const postEndpointsDeleteHandler = defineHandler({
  json: { '~standard': EndpointsEndpointDeleteBatchPayloadSchema['~standard'] },
  response: { '~standard': EndpointsEndpointDeleteBatchPartialResponseSchema['~standard'] },
})

export const postEndpointsGlobalKeyHandler = defineHandler({})

export const putEndpointsRelationsHandler = defineHandler({
  json: { '~standard': EndpointsEndpointUpdateRelationsPayloadSchema['~standard'] },
})

export const postEndpointsSnapshotHandler = defineHandler({})

export const getEndpointsSummaryHandler = defineHandler({
  response: { '~standard': EndpointsEnvironmentSummaryCountsResponseSchema['~standard'] },
})

export const postGitopsRepoFilePreviewHandler = defineHandler({
  json: { '~standard': GitopsRepositoryFilePreviewPayloadSchema['~standard'] },
  response: { '~standard': GitopsFileResponseSchema['~standard'] },
})

export const getGitopsSourcesHandler = defineHandler({
  query: {
    '~standard': type({
      'search?': 'string',
      'sort?': 'string',
      'order?': 'string',
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'status?': 'string',
      'type?': "'git' | 'helm' | 'oci'",
    })['~standard'],
  },
  response: { '~standard': type(SourcesSourceSchema).array()['~standard'] },
})

export const getGitopsSourcesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SourcesSourceDetailSchema['~standard'] },
})

export const putGitopsSourcesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': SourcesGitSourceUpdatePayloadSchema['~standard'] },
  response: { '~standard': PortainerSourceSchema['~standard'] },
})

export const deleteGitopsSourcesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const putGitopsSourcesIdAccessHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': SourcesSourceAccessUpdatePayloadSchema['~standard'] },
  response: { '~standard': PortainerSourceSchema['~standard'] },
})

export const postGitopsSourcesIdTestHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': SourcesGitSourceUpdatePayloadSchema['~standard'] },
  response: { '~standard': SourcesConnectionTestResultSchema['~standard'] },
})

export const getGitopsSourcesIdWorkflowsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(SourcesWorkflowSchema).array()['~standard'] },
})

export const postGitopsSourcesGitHandler = defineHandler({
  json: { '~standard': SourcesGitSourceCreatePayloadSchema['~standard'] },
  response: { '~standard': PortainerSourceSchema['~standard'] },
})

export const getGitopsSourcesSummaryHandler = defineHandler({
  response: { '~standard': WorkflowsStatusSummarySchema['~standard'] },
})

export const postGitopsSourcesTestHandler = defineHandler({
  json: { '~standard': SourcesGitSourceCreatePayloadSchema['~standard'] },
  response: { '~standard': SourcesConnectionTestResultSchema['~standard'] },
})

export const getGitopsWorkflowsHandler = defineHandler({
  query: {
    '~standard': type({
      'search?': 'string',
      'sort?': "'name' | 'status' | 'creationDate' | 'lastSyncDate'",
      'order?': "'asc' | 'desc'",
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'endpointIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'status?': "'healthy' | 'syncing' | 'error' | 'paused' | 'unknown'",
      'type?': "'stack'",
      'platform?': "'dockerStandalone' | 'dockerSwarm' | 'kubernetes'",
    })['~standard'],
  },
  response: { '~standard': type(WorkflowsWorkflowSchema).array()['~standard'] },
})

export const getGitopsWorkflowsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': WorkflowsWorkflowSchema['~standard'] },
})

export const getGitopsWorkflowsSummaryHandler = defineHandler({
  response: { '~standard': WorkflowsStatusSummarySchema['~standard'] },
})

export const getKubernetesIdApplicationsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ namespace: 'string', nodeName: 'string' })['~standard'] },
  response: { '~standard': type(KubernetesK8sApplicationSchema).array()['~standard'] },
})

export const getKubernetesIdApplicationsCountHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('number.integer')['~standard'] },
})

export const postKubernetesIdClusterRoleBindingsDeleteHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': type('string[]')['~standard'] },
})

export const postKubernetesIdClusterRolesDeleteHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': type('string[]')['~standard'] },
})

export const getKubernetesIdClusterrolebindingsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(KubernetesK8sClusterRoleBindingSchema).array()['~standard'] },
})

export const getKubernetesIdClusterrolesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(KubernetesK8sClusterRoleSchema).array()['~standard'] },
})

export const getKubernetesIdConfigmapsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      isUsed: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(KubernetesK8sConfigMapSchema).array()['~standard'] },
})

export const getKubernetesIdConfigmapsCountHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('number.integer')['~standard'] },
})

export const getKubernetesIdCronJobsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(KubernetesK8sCronJobSchema).array()['~standard'] },
})

export const postKubernetesIdCronJobsDeleteHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': KubernetesK8sCronJobDeleteRequestsSchema['~standard'] },
})

export const getKubernetesIdDashboardHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(KubernetesK8sDashboardSchema).array()['~standard'] },
})

export const getKubernetesIdDeploymentsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'labelSelector?': 'string', 'fieldSelector?': 'string' })['~standard'],
  },
  response: { '~standard': KubernetesKubernetesDeploymentListResponseSchema['~standard'] },
})

export const getKubernetesIdDescribeHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({ name: 'string', kind: 'string', 'namespace?': 'string' })['~standard'],
  },
  response: { '~standard': KubernetesDescribeResourceResponseSchema['~standard'] },
})

export const getKubernetesIdEventsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'resourceId?': 'string' })['~standard'] },
  response: { '~standard': type(KubernetesK8sEventSchema).array()['~standard'] },
})

export const getKubernetesIdIngressclassesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(KubernetesK8sIngressClassSchema).array()['~standard'] },
})

export const getKubernetesIdIngresscontrollersHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'allowedOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(KubernetesK8sIngressControllerSchema).array()['~standard'] },
})

export const putKubernetesIdIngresscontrollersHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': type(KubernetesK8sIngressControllerSchema).array()['~standard'] },
})

export const getKubernetesIdIngressesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'withServices?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(KubernetesK8sIngressInfoSchema).array()['~standard'] },
})

export const getKubernetesIdIngressesCountHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('number.integer')['~standard'] },
})

export const postKubernetesIdIngressesDeleteHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': KubernetesK8sIngressDeleteRequestsSchema['~standard'] },
})

export const getKubernetesIdJobsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'includeCronJobChildren?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': type(KubernetesK8sJobSchema).array()['~standard'] },
})

export const postKubernetesIdJobsDeleteHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': KubernetesK8sJobDeleteRequestsSchema['~standard'] },
})

export const postKubernetesIdManifestsDryRunHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': KubernetesManifestDryRunPayloadSchema['~standard'] },
  response: { '~standard': KubernetesManifestDryRunResponseSchema['~standard'] },
})

export const getKubernetesIdMaxResourceLimitsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PortainerK8sNodesLimitsSchema['~standard'] },
})

export const getKubernetesIdMetricsApplicationsResourcesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ node: 'string' })['~standard'] },
  response: { '~standard': KubernetesK8sApplicationResourceSchema['~standard'] },
})

export const getKubernetesIdMetricsNodesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': V1beta1NodeMetricsListSchema['~standard'] },
})

export const getKubernetesIdMetricsNodesNameHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      name: 'string',
    })['~standard'],
  },
  response: { '~standard': V1beta1NodeMetricsSchema['~standard'] },
})

export const getKubernetesIdMetricsPodsNamespaceNameHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
      name: 'string',
    })['~standard'],
  },
  response: { '~standard': V1beta1PodMetricsSchema['~standard'] },
})

export const getKubernetesIdMetricsPodsNamespaceNamespaceHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
    })['~standard'],
  },
  response: { '~standard': V1beta1PodMetricsListSchema['~standard'] },
})

export const getKubernetesIdNamespacesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'withResourceQuota?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'withUnhealthyEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(PortainerK8sNamespaceInfoSchema).array()['~standard'] },
})

export const putKubernetesIdNamespacesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
    })['~standard'],
  },
  json: { '~standard': KubernetesK8sNamespaceDetailsSchema['~standard'] },
  response: { '~standard': PortainerK8sNamespaceInfoSchema['~standard'] },
})

export const postKubernetesIdNamespacesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': KubernetesK8sNamespaceDetailsSchema['~standard'] },
  response: { '~standard': KubernetesKubernetesCreateNamespaceResponseSchema['~standard'] },
})

export const deleteKubernetesIdNamespacesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': type('string[]')['~standard'] },
})

export const getKubernetesIdNamespacesNamespaceHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'withResourceQuota?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': PortainerK8sNamespaceInfoSchema['~standard'] },
})

export const putKubernetesIdNamespacesNamespaceHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
    })['~standard'],
  },
  json: { '~standard': KubernetesK8sNamespaceDetailsSchema['~standard'] },
  response: { '~standard': PortainerK8sNamespaceInfoSchema['~standard'] },
})

export const postKubernetesIdNamespacesNamespaceConfigmapsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
    })['~standard'],
  },
  json: { '~standard': KubernetesK8sConfigMapWriteRequestSchema['~standard'] },
  response: { '~standard': KubernetesK8sConfigMapSchema['~standard'] },
})

export const getKubernetesIdNamespacesNamespaceConfigmapsConfigmapHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
      configmap: 'string',
    })['~standard'],
  },
  response: { '~standard': KubernetesK8sConfigMapSchema['~standard'] },
})

export const putKubernetesIdNamespacesNamespaceConfigmapsConfigmapHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
      configmap: 'string',
    })['~standard'],
  },
  json: { '~standard': KubernetesK8sConfigMapWriteRequestSchema['~standard'] },
  response: { '~standard': KubernetesK8sConfigMapSchema['~standard'] },
})

export const deleteKubernetesIdNamespacesNamespaceConfigmapsConfigmapHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
      configmap: 'string',
    })['~standard'],
  },
})

export const getKubernetesIdNamespacesNamespaceDeploymentsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({ 'labelSelector?': 'string', 'fieldSelector?': 'string' })['~standard'],
  },
  response: { '~standard': KubernetesKubernetesDeploymentListResponseSchema['~standard'] },
})

export const postKubernetesIdNamespacesNamespaceDeploymentsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
    })['~standard'],
  },
  json: { '~standard': KubernetesK8sDeploymentWriteRequestSchema['~standard'] },
  response: { '~standard': KubernetesKubernetesDeploymentResponseSchema['~standard'] },
})

export const getKubernetesIdNamespacesNamespaceDeploymentsNameHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
      name: 'string',
    })['~standard'],
  },
  response: { '~standard': KubernetesKubernetesDeploymentResponseSchema['~standard'] },
})

export const putKubernetesIdNamespacesNamespaceDeploymentsNameHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
      name: 'string',
    })['~standard'],
  },
  json: { '~standard': KubernetesK8sDeploymentWriteRequestSchema['~standard'] },
  response: { '~standard': KubernetesKubernetesDeploymentResponseSchema['~standard'] },
})

export const deleteKubernetesIdNamespacesNamespaceDeploymentsNameHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
      name: 'string',
    })['~standard'],
  },
})

export const patchKubernetesIdNamespacesNamespaceDeploymentsNameHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
      name: 'string',
    })['~standard'],
  },
  json: { '~standard': KubernetesK8sDeploymentPatchRequestSchema['~standard'] },
  response: { '~standard': KubernetesKubernetesDeploymentResponseSchema['~standard'] },
})

export const postKubernetesIdNamespacesNamespaceDeploymentsNameRollbackHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
      name: 'string',
    })['~standard'],
  },
  json: { '~standard': KubernetesK8sDeploymentRollbackRequestSchema['~standard'] },
  response: { '~standard': KubernetesKubernetesDeploymentResponseSchema['~standard'] },
})

export const putKubernetesIdNamespacesNamespaceDeploymentsNameScaleHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
      name: 'string',
    })['~standard'],
  },
  json: { '~standard': KubernetesK8sDeploymentScaleRequestSchema['~standard'] },
  response: { '~standard': KubernetesKubernetesDeploymentResponseSchema['~standard'] },
})

export const getKubernetesIdNamespacesNamespaceEventsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
    })['~standard'],
  },
  query: { '~standard': type({ 'resourceId?': 'string' })['~standard'] },
  response: { '~standard': type(KubernetesK8sEventSchema).array()['~standard'] },
})

export const getKubernetesIdNamespacesNamespaceIngresscontrollersHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
    })['~standard'],
  },
  response: { '~standard': type(KubernetesK8sIngressControllerSchema).array()['~standard'] },
})

export const putKubernetesIdNamespacesNamespaceIngresscontrollersHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
    })['~standard'],
  },
  json: { '~standard': type(KubernetesK8sIngressControllerSchema).array()['~standard'] },
})

export const getKubernetesIdNamespacesNamespaceIngressesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
    })['~standard'],
  },
  response: { '~standard': type(KubernetesK8sIngressInfoSchema).array()['~standard'] },
})

export const putKubernetesIdNamespacesNamespaceIngressesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
    })['~standard'],
  },
  json: { '~standard': KubernetesK8sIngressInfoSchema['~standard'] },
})

export const postKubernetesIdNamespacesNamespaceIngressesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
    })['~standard'],
  },
  json: { '~standard': KubernetesK8sIngressInfoSchema['~standard'] },
})

export const getKubernetesIdNamespacesNamespaceIngressesIngressHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
      ingress: 'string',
    })['~standard'],
  },
  response: { '~standard': KubernetesK8sIngressInfoSchema['~standard'] },
})

export const getKubernetesIdNamespacesNamespacePersistentVolumeClaimsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
    })['~standard'],
  },
  response: { '~standard': type(KubernetesK8sPersistentVolumeClaimSchema).array()['~standard'] },
})

export const postKubernetesIdNamespacesNamespacePersistentVolumeClaimsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
    })['~standard'],
  },
  json: { '~standard': KubernetesK8sPersistentVolumeClaimCreateRequestSchema['~standard'] },
  response: { '~standard': KubernetesK8sPersistentVolumeClaimSchema['~standard'] },
})

export const getKubernetesIdNamespacesNamespacePersistentVolumeClaimsNameHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
      name: 'string',
    })['~standard'],
  },
  response: { '~standard': KubernetesK8sPersistentVolumeClaimSchema['~standard'] },
})

export const getKubernetesIdNamespacesNamespacePodsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({ 'labelSelector?': 'string', 'fieldSelector?': 'string' })['~standard'],
  },
  response: { '~standard': KubernetesKubernetesPodListResponseSchema['~standard'] },
})

export const deleteKubernetesIdNamespacesNamespacePodsNameHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
      name: 'string',
    })['~standard'],
  },
})

export const getKubernetesIdNamespacesNamespacePodsNameLogHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
      name: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'container?': 'string',
      'tailLines?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sinceSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'timestamps?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'previous?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'follow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postKubernetesIdNamespacesNamespacePodsNameRestartHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
      name: 'string',
    })['~standard'],
  },
})

export const getKubernetesIdNamespacesNamespaceReplicasetsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'deployment?': 'string',
      'labelSelector?': 'string',
      'fieldSelector?': 'string',
    })['~standard'],
  },
  response: { '~standard': KubernetesKubernetesReplicaSetListResponseSchema['~standard'] },
})

export const getKubernetesIdNamespacesNamespaceResourceQuotasHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
    })['~standard'],
  },
  response: { '~standard': KubernetesKubernetesResourceQuotaListResponseSchema['~standard'] },
})

export const postKubernetesIdNamespacesNamespaceSecretsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
    })['~standard'],
  },
  json: { '~standard': KubernetesK8sSecretWriteRequestSchema['~standard'] },
  response: { '~standard': KubernetesK8sSecretSchema['~standard'] },
})

export const getKubernetesIdNamespacesNamespaceSecretsSecretHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
      secret: 'string',
    })['~standard'],
  },
  response: { '~standard': KubernetesK8sSecretSchema['~standard'] },
})

export const putKubernetesIdNamespacesNamespaceSecretsSecretHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
      secret: 'string',
    })['~standard'],
  },
  json: { '~standard': KubernetesK8sSecretWriteRequestSchema['~standard'] },
  response: { '~standard': KubernetesK8sSecretSchema['~standard'] },
})

export const deleteKubernetesIdNamespacesNamespaceSecretsSecretHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
      secret: 'string',
    })['~standard'],
  },
})

export const getKubernetesIdNamespacesNamespaceServiceAccountsNameHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
      name: 'string',
    })['~standard'],
  },
  response: { '~standard': KubernetesK8sServiceAccountSchema['~standard'] },
})

export const putKubernetesIdNamespacesNamespaceServiceAccountsNameImagePullSecretsHandler =
  defineHandler({
    param: {
      '~standard': type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        namespace: 'string',
        name: 'string',
      })['~standard'],
    },
    json: {
      '~standard': KubernetesK8sServiceAccountImagePullSecretsUpdatePayloadSchema['~standard'],
    },
  })

export const getKubernetesIdNamespacesNamespaceServicesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
    })['~standard'],
  },
  response: { '~standard': type(KubernetesK8sServiceInfoSchema).array()['~standard'] },
})

export const putKubernetesIdNamespacesNamespaceServicesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
    })['~standard'],
  },
  json: { '~standard': KubernetesK8sServiceInfoSchema['~standard'] },
})

export const postKubernetesIdNamespacesNamespaceServicesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
    })['~standard'],
  },
  json: { '~standard': KubernetesK8sServiceInfoSchema['~standard'] },
})

export const putKubernetesIdNamespacesNamespaceSystemHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
    })['~standard'],
  },
  json: { '~standard': KubernetesNamespacesToggleSystemPayloadSchema['~standard'] },
})

export const getKubernetesIdNamespacesNamespaceVolumesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'withApplications?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ '[string]': KubernetesK8sVolumeInfoSchema })['~standard'] },
})

export const getKubernetesIdNamespacesCountHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('number.integer')['~standard'] },
})

export const getKubernetesIdNodesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(KubernetesKubernetesNodeResponseSchema).array()['~standard'] },
})

export const postKubernetesIdNodesNameDrainHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      name: 'string',
    })['~standard'],
  },
  json: { '~standard': KubernetesDrainNodePayloadSchema['~standard'] },
})

export const getKubernetesIdNodesLimitsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PortainerK8sNodesLimitsSchema['~standard'] },
})

export const getKubernetesIdPersistentVolumeClaimsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(KubernetesK8sPersistentVolumeClaimSchema).array()['~standard'] },
})

export const postKubernetesIdPersistentVolumeClaimsDeleteHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': type(KubernetesK8sVolumeDeleteRequestSchema).array()['~standard'] },
})

export const putKubernetesIdPersistentVolumeClaimsResizeHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': KubernetesK8sPVCResizeRequestSchema['~standard'] },
})

export const getKubernetesIdPersistentVolumesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(KubernetesK8sPersistentVolumeSchema).array()['~standard'] },
})

export const getKubernetesIdPersistentVolumesNameHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      name: 'string',
    })['~standard'],
  },
  response: { '~standard': KubernetesK8sPersistentVolumeSchema['~standard'] },
})

export const postKubernetesIdPersistentVolumesDeleteHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': type('string[]')['~standard'] },
})

export const putKubernetesIdPersistentVolumesReclaimPolicyHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': KubernetesK8sPVReclaimPolicyRequestSchema['~standard'] },
})

export const getKubernetesIdPodsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'labelSelector?': 'string', 'fieldSelector?': 'string' })['~standard'],
  },
  response: { '~standard': KubernetesKubernetesPodListResponseSchema['~standard'] },
})

export const getKubernetesIdRbacEnabledHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('boolean')['~standard'] },
})

export const postKubernetesIdRoleBindingsDeleteHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': KubernetesK8sRoleBindingDeleteRequestsSchema['~standard'] },
})

export const getKubernetesIdRolebindingsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(KubernetesK8sRoleBindingSchema).array()['~standard'] },
})

export const getKubernetesIdRolesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(KubernetesK8sRoleSchema).array()['~standard'] },
})

export const postKubernetesIdRolesDeleteHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': KubernetesK8sRoleDeleteRequestsSchema['~standard'] },
})

export const getKubernetesIdSecretsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      isUsed: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(KubernetesK8sSecretSchema).array()['~standard'] },
})

export const getKubernetesIdSecretsCountHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('number.integer')['~standard'] },
})

export const postKubernetesIdServiceAccountsDeleteHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': KubernetesK8sServiceAccountDeleteRequestsSchema['~standard'] },
})

export const getKubernetesIdServiceaccountsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(KubernetesK8sServiceAccountSchema).array()['~standard'] },
})

export const getKubernetesIdServicesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'withApplications?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(KubernetesK8sServiceInfoSchema).array()['~standard'] },
})

export const getKubernetesIdServicesCountHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('number.integer')['~standard'] },
})

export const postKubernetesIdServicesDeleteHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': KubernetesK8sServiceDeleteRequestsSchema['~standard'] },
})

export const getKubernetesIdStorageClassesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(KubernetesK8sStorageClassSchema).array()['~standard'] },
})

export const getKubernetesIdStorageClassesNameHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      name: 'string',
    })['~standard'],
  },
  response: { '~standard': KubernetesK8sStorageClassSchema['~standard'] },
})

export const putKubernetesIdStorageClassesNameDefaultHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      name: 'string',
    })['~standard'],
  },
})

export const postKubernetesIdStorageClassesDeleteHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': type('string[]')['~standard'] },
})

export const getKubernetesIdVersionHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': KubernetesKubernetesVersionResponseSchema['~standard'] },
})

export const getKubernetesIdVolumesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'withApplications?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ '[string]': KubernetesK8sVolumeInfoSchema })['~standard'] },
})

export const getKubernetesIdVolumesNamespaceVolumeHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
      volume: 'string',
    })['~standard'],
  },
  response: { '~standard': KubernetesK8sVolumeInfoSchema['~standard'] },
})

export const getKubernetesIdVolumesCountHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('number.integer')['~standard'] },
})

export const getKubernetesConfigHandler = defineHandler({
  query: {
    '~standard': type({
      'ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'excludeIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postLdapCheckHandler = defineHandler({
  json: { '~standard': LdapCheckPayloadSchema['~standard'] },
})

export const getMotdHandler = defineHandler({
  response: { '~standard': MotdMotdSchema['~standard'] },
})

export const getRegistriesHandler = defineHandler({
  response: { '~standard': type(PortainerRegistrySchema).array()['~standard'] },
})

export const postRegistriesHandler = defineHandler({
  json: { '~standard': RegistriesRegistryCreatePayloadSchema['~standard'] },
  response: { '~standard': PortainerRegistrySchema['~standard'] },
})

export const getRegistriesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PortainerRegistrySchema['~standard'] },
})

export const putRegistriesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': RegistriesRegistryUpdatePayloadSchema['~standard'] },
  response: { '~standard': PortainerRegistrySchema['~standard'] },
})

export const deleteRegistriesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const postRegistriesIdConfigureHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': RegistriesRegistryConfigurePayloadSchema['~standard'] },
})

export const postRegistriesPingHandler = defineHandler({
  json: { '~standard': RegistriesRegistryPingPayloadSchema['~standard'] },
  response: { '~standard': RegistriesRegistryPingResponseSchema['~standard'] },
})

export const postResourceControlsHandler = defineHandler({
  json: { '~standard': ResourcecontrolsResourceControlCreatePayloadSchema['~standard'] },
  response: { '~standard': PortainerResourceControlSchema['~standard'] },
})

export const putResourceControlsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': ResourcecontrolsResourceControlUpdatePayloadSchema['~standard'] },
  response: { '~standard': PortainerResourceControlSchema['~standard'] },
})

export const deleteResourceControlsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const postRestoreHandler = defineHandler({
  header: { '~standard': type({ 'x-setup-token?': 'string' })['~standard'] },
  json: { '~standard': BackupRestorePayloadSchema['~standard'] },
})

export const getRolesHandler = defineHandler({
  response: { '~standard': type(PortainerRoleSchema).array()['~standard'] },
})

export const getSettingsHandler = defineHandler({
  response: { '~standard': PortainerSettingsSchema['~standard'] },
})

export const putSettingsHandler = defineHandler({
  json: { '~standard': SettingsSettingsUpdatePayloadSchema['~standard'] },
  response: { '~standard': PortainerSettingsSchema['~standard'] },
})

export const getSettingsPublicHandler = defineHandler({
  response: { '~standard': SettingsPublicSettingsResponseSchema['~standard'] },
})

export const getSslHandler = defineHandler({
  response: { '~standard': PortainerSSLSettingsSchema['~standard'] },
})

export const putSslHandler = defineHandler({
  json: { '~standard': SslSslUpdatePayloadSchema['~standard'] },
})

export const getStacksHandler = defineHandler({
  query: { '~standard': type({ 'filters?': 'string' })['~standard'] },
})

export const getStacksIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': StacksStackResponseSchema['~standard'] },
})

export const putStacksIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'endpointId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': StacksUpdateSwarmStackPayloadSchema['~standard'] },
  response: { '~standard': PortainerStackSchema['~standard'] },
})

export const deleteStacksIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'external?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      endpointId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const putStacksIdAssociateHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      endpointId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      swarmId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      orphanedRunning: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': PortainerStackSchema['~standard'] },
})

export const getStacksIdFileHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': StacksStackFileResponseSchema['~standard'] },
})

export const postStacksIdGitHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'endpointId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': StacksStackGitUpdatePayloadSchema['~standard'] },
  response: { '~standard': StacksStackResponseSchema['~standard'] },
})

export const putStacksIdGitRedeployHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'endpointId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': StacksStackGitRedeployPayloadSchema['~standard'] },
  response: { '~standard': PortainerStackSchema['~standard'] },
})

export const postStacksIdMigrateHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': StacksStackMigratePayloadSchema['~standard'] },
  response: { '~standard': PortainerStackSchema['~standard'] },
})

export const postStacksIdStartHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      endpointId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const postStacksIdStopHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      endpointId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const postStacksCreateKubernetesRepositoryHandler = defineHandler({
  query: {
    '~standard': type({
      endpointId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': StacksKubernetesGitDeploymentPayloadSchema['~standard'] },
  response: { '~standard': StacksCreateKubernetesStackResponseSchema['~standard'] },
})

export const postStacksCreateKubernetesStringHandler = defineHandler({
  query: {
    '~standard': type({
      endpointId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': StacksKubernetesStringDeploymentPayloadSchema['~standard'] },
  response: { '~standard': StacksCreateKubernetesStackResponseSchema['~standard'] },
})

export const postStacksCreateKubernetesUrlHandler = defineHandler({
  query: {
    '~standard': type({
      endpointId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': StacksKubernetesManifestURLDeploymentPayloadSchema['~standard'] },
  response: { '~standard': StacksCreateKubernetesStackResponseSchema['~standard'] },
})

export const postStacksCreateStandaloneFileHandler = defineHandler({
  query: {
    '~standard': type({
      endpointId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  form: {
    '~standard': type({
      Name: type('string').describe('Name of the stack'),
      'Env?': type('string').describe(
        "Environment variables passed during deployment, represented as a JSON array [{'name': 'name', 'value': 'value'}].",
      ),
      'file?': type('File').describe('Stack file'),
    })['~standard'],
  },
  response: { '~standard': PortainerStackSchema['~standard'] },
})

export const postStacksCreateStandaloneRepositoryHandler = defineHandler({
  query: {
    '~standard': type({
      endpointId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': StacksComposeStackFromGitRepositoryPayloadSchema['~standard'] },
  response: { '~standard': PortainerStackSchema['~standard'] },
})

export const postStacksCreateStandaloneStringHandler = defineHandler({
  query: {
    '~standard': type({
      endpointId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': StacksComposeStackFromFileContentPayloadSchema['~standard'] },
  response: { '~standard': PortainerStackSchema['~standard'] },
})

export const postStacksCreateSwarmFileHandler = defineHandler({
  query: {
    '~standard': type({
      endpointId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'Name?': type('string').describe('Name of the stack'),
      'SwarmID?': type('string').describe('Swarm cluster identifier.'),
      'Env?': type('string').describe(
        "Environment variables passed during deployment, represented as a JSON array [{'name': 'name', 'value': 'value'}]. Optional",
      ),
      'file?': type('File').describe('Stack file'),
    })['~standard'],
  },
  response: { '~standard': PortainerStackSchema['~standard'] },
})

export const postStacksCreateSwarmRepositoryHandler = defineHandler({
  query: {
    '~standard': type({
      endpointId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': StacksSwarmStackFromGitRepositoryPayloadSchema['~standard'] },
  response: { '~standard': PortainerStackSchema['~standard'] },
})

export const postStacksCreateSwarmStringHandler = defineHandler({
  query: {
    '~standard': type({
      endpointId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': StacksSwarmStackFromFileContentPayloadSchema['~standard'] },
  response: { '~standard': PortainerStackSchema['~standard'] },
})

export const deleteStacksNameNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'external?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      endpointId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const postStacksWebhooksWebhookIDHandler = defineHandler({
  param: { '~standard': type({ webhookID: 'string' })['~standard'] },
})

export const getStatusHandler = defineHandler({
  response: { '~standard': SystemStatusSchema['~standard'] },
})

export const getSystemInfoHandler = defineHandler({
  response: { '~standard': SystemSystemInfoResponseSchema['~standard'] },
})

export const getSystemNodesHandler = defineHandler({
  response: { '~standard': SystemNodesCountResponseSchema['~standard'] },
})

export const getSystemStatusHandler = defineHandler({
  response: { '~standard': SystemStatusSchema['~standard'] },
})

export const postSystemUpgradeHandler = defineHandler({
  response: { '~standard': SystemStatusSchema['~standard'] },
})

export const getSystemVersionHandler = defineHandler({
  response: { '~standard': SystemVersionResponseSchema['~standard'] },
})

export const getTagsHandler = defineHandler({
  response: { '~standard': type(PortainerTagSchema).array()['~standard'] },
})

export const postTagsHandler = defineHandler({
  json: { '~standard': TagsTagCreatePayloadSchema['~standard'] },
  response: { '~standard': PortainerTagSchema['~standard'] },
})

export const deleteTagsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getTeamMembershipsHandler = defineHandler({
  response: { '~standard': type(PortainerTeamMembershipSchema).array()['~standard'] },
})

export const postTeamMembershipsHandler = defineHandler({
  json: { '~standard': TeammembershipsTeamMembershipCreatePayloadSchema['~standard'] },
  response: { '~standard': PortainerTeamMembershipSchema['~standard'] },
})

export const putTeamMembershipsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': TeammembershipsTeamMembershipUpdatePayloadSchema['~standard'] },
  response: { '~standard': PortainerTeamMembershipSchema['~standard'] },
})

export const deleteTeamMembershipsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getTeamsHandler = defineHandler({
  query: {
    '~standard': type({
      'onlyLedTeams?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'environmentId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(PortainerTeamSchema).array()['~standard'] },
})

export const postTeamsHandler = defineHandler({
  json: { '~standard': TeamsTeamCreatePayloadSchema['~standard'] },
  response: { '~standard': PortainerTeamSchema['~standard'] },
})

export const getTeamsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PortainerTeamSchema['~standard'] },
})

export const putTeamsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': TeamsTeamUpdatePayloadSchema['~standard'] },
  response: { '~standard': PortainerTeamSchema['~standard'] },
})

export const deleteTeamsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getTeamsIdMembershipsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(PortainerTeamMembershipSchema).array()['~standard'] },
})

export const getTemplatesHandler = defineHandler({
  response: { '~standard': TemplatesListResponseSchema['~standard'] },
})

export const postTemplatesIdFileHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': TemplatesFileResponseSchema['~standard'] },
})

export const getTemplatesHelmHandler = defineHandler({
  query: {
    '~standard': type({ repo: 'string', 'chart?': 'string', 'useCache?': 'string' })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getTemplatesHelmCommandHandler = defineHandler({
  param: { '~standard': type({ command: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'repo?': 'string', chart: 'string', 'version?': 'string' })['~standard'],
  },
})

export const postUploadTlsCertificateHandler = defineHandler({
  param: { '~standard': type({ certificate: "'ca' | 'cert' | 'key'" })['~standard'] },
  form: {
    '~standard': type({
      folder: type('string').describe(
        'Folder where the TLS file will be stored. Will be created if not existing',
      ),
      file: type('File').describe('The file to upload'),
    })['~standard'],
  },
})

export const getUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'environmentId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(PortainerUserSchema).array()['~standard'] },
})

export const postUsersHandler = defineHandler({
  json: { '~standard': UsersUserCreatePayloadSchema['~standard'] },
  response: { '~standard': PortainerUserSchema['~standard'] },
})

export const getUsersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PortainerUserSchema['~standard'] },
})

export const putUsersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': UsersUserUpdatePayloadSchema['~standard'] },
  response: { '~standard': PortainerUserSchema['~standard'] },
})

export const deleteUsersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getUsersIdEffectiveAccessHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(UsersEffectiveAccessEntrySchema).array()['~standard'] },
})

export const getUsersIdHelmRepositoriesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': UsersHelmUserRepositoryResponseSchema['~standard'] },
})

export const postUsersIdHelmRepositoriesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': UsersAddHelmRepoUrlPayloadSchema['~standard'] },
  response: { '~standard': PortainerHelmUserRepositorySchema['~standard'] },
})

export const deleteUsersIdHelmRepositoriesRepositoryIDHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      repositoryID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getUsersIdMembershipsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PortainerTeamMembershipSchema['~standard'] },
})

export const putUsersIdPasswdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': UsersUserUpdatePasswordPayloadSchema['~standard'] },
})

export const getUsersIdTokensHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(PortainerAPIKeySchema).array()['~standard'] },
})

export const postUsersIdTokensHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': UsersUserAccessTokenCreatePayloadSchema['~standard'] },
  response: { '~standard': UsersAccessTokenResponseSchema['~standard'] },
})

export const deleteUsersIdTokensKeyIDHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      keyID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getUsersAdminCheckHandler = defineHandler({})

export const postUsersAdminInitHandler = defineHandler({
  header: { '~standard': type({ 'x-setup-token?': 'string' })['~standard'] },
  json: { '~standard': UsersAdminInitPayloadSchema['~standard'] },
  response: { '~standard': PortainerUserSchema['~standard'] },
})

export const getUsersMeHandler = defineHandler({
  response: { '~standard': PortainerUserSchema['~standard'] },
})

export const getWebhooksHandler = defineHandler({
  query: { '~standard': type({ 'filters?': 'string' })['~standard'] },
  response: { '~standard': type(PortainerWebhookSchema).array()['~standard'] },
})

export const postWebhooksHandler = defineHandler({
  json: { '~standard': WebhooksWebhookCreatePayloadSchema['~standard'] },
  response: { '~standard': PortainerWebhookSchema['~standard'] },
})

export const putWebhooksIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WebhooksWebhookUpdatePayloadSchema['~standard'] },
  response: { '~standard': PortainerWebhookSchema['~standard'] },
})

export const postWebhooksIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const deleteWebhooksIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getWebsocketAttachHandler = defineHandler({
  query: {
    '~standard': type({
      endpointId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'nodeName?': 'string',
    })['~standard'],
  },
})

export const getWebsocketExecHandler = defineHandler({
  query: {
    '~standard': type({
      endpointId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'nodeName?': 'string',
    })['~standard'],
  },
})

export const getWebsocketKubernetesShellHandler = defineHandler({
  query: {
    '~standard': type({
      endpointId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getWebsocketPodHandler = defineHandler({
  query: {
    '~standard': type({
      endpointId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      namespace: 'string',
      podName: 'string',
      containerName: 'string',
      command: 'string',
    })['~standard'],
  },
})
