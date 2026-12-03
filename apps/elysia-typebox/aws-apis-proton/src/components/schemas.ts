import { t } from 'elysia'

export const EnvironmentAccountConnectionArnSchema = t.String()

export const RoleArnSchema = t.String({
  pattern:
    '^arn:(aws|aws-cn|aws-us-gov):iam::\\d{12}:role/([\\w+=,.@-]{1,512}[/:])*([\\w+=,.@-]{1,64})$',
  minLength: 1,
  maxLength: 2048,
})

export const AwsAccountIdSchema = t.String({ pattern: '^\\d{12}$' })

export const ResourceNameSchema = t.String({
  pattern: '^[0-9A-Za-z]+[0-9A-Za-z_\\-]*$',
  minLength: 1,
  maxLength: 100,
})

export const EnvironmentAccountConnectionIdSchema = t.String({
  pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
})

export const TimestampSchema = t.Date()

export const ArnSchema = t.String({
  pattern:
    '^arn:(aws|aws-cn|aws-us-gov):[a-zA-Z0-9-]+:[a-zA-Z0-9-]*:\\d{12}:([\\w+=,.@-]+[/:])*[\\w+=,.@-]+$',
  minLength: 1,
  maxLength: 200,
})

export const EnvironmentAccountConnectionStatusSchema = t.UnionEnum(
  ['PENDING', 'CONNECTED', 'REJECTED'],
  { default: undefined },
)

export const EnvironmentAccountConnectionSchema = t.Object(
  {
    arn: t.Intersect([EnvironmentAccountConnectionArnSchema, t.Unknown()]),
    codebuildRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    componentRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    environmentAccountId: t.Intersect([AwsAccountIdSchema, t.Unknown()]),
    environmentName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    id: t.Intersect([EnvironmentAccountConnectionIdSchema, t.Unknown()]),
    lastModifiedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    managementAccountId: t.Intersect([AwsAccountIdSchema, t.Unknown()]),
    requestedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    roleArn: t.Intersect([ArnSchema, t.Unknown()]),
    status: t.Intersect([EnvironmentAccountConnectionStatusSchema, t.Unknown()]),
  },
  { description: 'Detailed data of an Proton environment account connection resource.' },
)

export const AcceptEnvironmentAccountConnectionOutputSchema = t.Object({
  environmentAccountConnection: t.Intersect([EnvironmentAccountConnectionSchema, t.Unknown()]),
})

export const AcceptEnvironmentAccountConnectionInputSchema = t.Object(
  { id: t.Intersect([EnvironmentAccountConnectionIdSchema, t.Unknown()]) },
  { title: 'AcceptEnvironmentAccountConnectionInput' },
)

export const ValidationExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const ComponentArnSchema = t.String()

export const DeploymentStatusSchema = t.UnionEnum(
  [
    'IN_PROGRESS',
    'FAILED',
    'SUCCEEDED',
    'DELETE_IN_PROGRESS',
    'DELETE_FAILED',
    'DELETE_COMPLETE',
    'CANCELLING',
    'CANCELLED',
  ],
  { default: undefined },
)

export const StatusMessageSchema = t.String()

export const DescriptionSchema = t.String({ minLength: 0, maxLength: 500 })

export const StringSchema = t.String()

export const SpecContentsSchema = t.String({ minLength: 1, maxLength: 51200 })

export const ComponentSchema = t.Object(
  {
    arn: t.Intersect([ComponentArnSchema, t.Unknown()]),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    deploymentStatus: t.Intersect([DeploymentStatusSchema, t.Unknown()]),
    deploymentStatusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    environmentName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    lastClientRequestToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    lastDeploymentAttemptedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastDeploymentSucceededAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastModifiedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    serviceInstanceName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    serviceName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    serviceSpec: t.Optional(t.Intersect([SpecContentsSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Detailed data of an Proton component resource.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
  },
)

export const CancelComponentDeploymentOutputSchema = t.Object({
  component: t.Intersect([ComponentSchema, t.Unknown()]),
})

export const CancelComponentDeploymentInputSchema = t.Object(
  { componentName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'CancelComponentDeploymentInput' },
)

export const EnvironmentArnSchema = t.String()

export const ProvisioningSchema = t.Literal('CUSTOMER_MANAGED')

export const RepositoryArnSchema = t.String()

export const GitBranchNameSchema = t.String({ minLength: 1, maxLength: 200 })

export const RepositoryNameSchema = t.String({
  pattern: '[A-Za-z0-9_.-].*/[A-Za-z0-9_.-].*',
  minLength: 1,
  maxLength: 100,
})

export const RepositoryProviderSchema = t.UnionEnum(['GITHUB', 'GITHUB_ENTERPRISE', 'BITBUCKET'], {
  default: undefined,
})

export const RepositoryBranchSchema = t.Object(
  {
    arn: t.Intersect([RepositoryArnSchema, t.Unknown()]),
    branch: t.Intersect([GitBranchNameSchema, t.Unknown()]),
    name: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    provider: t.Intersect([RepositoryProviderSchema, t.Unknown()]),
  },
  { description: 'Detail data for a linked repository branch.' },
)

export const TemplateVersionPartSchema = t.String({
  pattern: '^(0|([1-9]{1}\\d*))$',
  minLength: 1,
  maxLength: 20,
})

export const EnvironmentSchema = t.Object(
  {
    arn: t.Intersect([EnvironmentArnSchema, t.Unknown()]),
    codebuildRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    componentRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    deploymentStatus: t.Intersect([DeploymentStatusSchema, t.Unknown()]),
    deploymentStatusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    environmentAccountConnectionId: t.Optional(
      t.Intersect([EnvironmentAccountConnectionIdSchema, t.Unknown()]),
    ),
    environmentAccountId: t.Optional(t.Intersect([AwsAccountIdSchema, t.Unknown()])),
    lastDeploymentAttemptedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    lastDeploymentSucceededAt: t.Intersect([TimestampSchema, t.Unknown()]),
    name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    protonServiceRoleArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    provisioning: t.Optional(t.Intersect([ProvisioningSchema, t.Unknown()])),
    provisioningRepository: t.Optional(t.Intersect([RepositoryBranchSchema, t.Unknown()])),
    spec: t.Optional(t.Intersect([SpecContentsSchema, t.Unknown()])),
    templateMajorVersion: t.Intersect([TemplateVersionPartSchema, t.Unknown()]),
    templateMinorVersion: t.Intersect([TemplateVersionPartSchema, t.Unknown()]),
    templateName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  {
    description:
      'Detailed data of an Proton environment resource. An Proton environment is a set of resources shared across Proton services.',
  },
)

export const CancelEnvironmentDeploymentOutputSchema = t.Object({
  environment: t.Intersect([EnvironmentSchema, t.Unknown()]),
})

export const CancelEnvironmentDeploymentInputSchema = t.Object(
  { environmentName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'CancelEnvironmentDeploymentInput' },
)

export const ServiceInstanceArnSchema = t.String()

export const ServiceInstanceSchema = t.Object(
  {
    arn: t.Intersect([ServiceInstanceArnSchema, t.Unknown()]),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    deploymentStatus: t.Intersect([DeploymentStatusSchema, t.Unknown()]),
    deploymentStatusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
    environmentName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    lastClientRequestToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    lastDeploymentAttemptedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    lastDeploymentSucceededAt: t.Intersect([TimestampSchema, t.Unknown()]),
    name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    serviceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    spec: t.Optional(t.Intersect([SpecContentsSchema, t.Unknown()])),
    templateMajorVersion: t.Intersect([TemplateVersionPartSchema, t.Unknown()]),
    templateMinorVersion: t.Intersect([TemplateVersionPartSchema, t.Unknown()]),
    templateName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { description: 'Detailed data of an Proton service instance resource.' },
)

export const CancelServiceInstanceDeploymentOutputSchema = t.Object({
  serviceInstance: t.Intersect([ServiceInstanceSchema, t.Unknown()]),
})

export const CancelServiceInstanceDeploymentInputSchema = t.Object(
  {
    serviceInstanceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    serviceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { title: 'CancelServiceInstanceDeploymentInput' },
)

export const ServicePipelineSchema = t.Object(
  {
    arn: t.Intersect([ArnSchema, t.Unknown()]),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    deploymentStatus: t.Intersect([DeploymentStatusSchema, t.Unknown()]),
    deploymentStatusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
    lastDeploymentAttemptedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    lastDeploymentSucceededAt: t.Intersect([TimestampSchema, t.Unknown()]),
    spec: t.Optional(t.Intersect([SpecContentsSchema, t.Unknown()])),
    templateMajorVersion: t.Intersect([TemplateVersionPartSchema, t.Unknown()]),
    templateMinorVersion: t.Intersect([TemplateVersionPartSchema, t.Unknown()]),
    templateName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { description: 'Detailed data of an Proton service instance pipeline resource.' },
)

export const CancelServicePipelineDeploymentOutputSchema = t.Object({
  pipeline: t.Intersect([ServicePipelineSchema, t.Unknown()]),
})

export const CancelServicePipelineDeploymentInputSchema = t.Object(
  { serviceName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'CancelServicePipelineDeploymentInput' },
)

export const CreateComponentOutputSchema = t.Object({
  component: t.Intersect([ComponentSchema, t.Unknown()]),
})

export const ClientTokenSchema = t.String({ pattern: '^[!-~]*$', minLength: 0, maxLength: 64 })

export const TemplateManifestContentsSchema = t.String({ minLength: 1, maxLength: 1024 })

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagSchema = t.Object(
  {
    key: t.Intersect([TagKeySchema, t.Unknown()]),
    value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  { description: 'A description of a resource tag.' },
)

export const TagListSchema = t.Array(TagSchema, { minItems: 0, maxItems: 50 })

export const TemplateFileContentsSchema = t.String({ minLength: 1, maxLength: 51200 })

export const CreateComponentInputSchema = t.Object(
  {
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    environmentName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    manifest: t.Intersect([TemplateManifestContentsSchema, t.Unknown()]),
    name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    serviceInstanceName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    serviceName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    serviceSpec: t.Optional(t.Intersect([SpecContentsSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    templateFile: t.Intersect([TemplateFileContentsSchema, t.Unknown()]),
  },
  { title: 'CreateComponentInput' },
)

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const CreateEnvironmentOutputSchema = t.Object({
  environment: t.Intersect([EnvironmentSchema, t.Unknown()]),
})

export const RepositoryBranchInputSchema = t.Object(
  {
    branch: t.Intersect([GitBranchNameSchema, t.Unknown()]),
    name: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    provider: t.Intersect([RepositoryProviderSchema, t.Unknown()]),
  },
  { description: 'Detail input data for a linked repository branch.' },
)

export const CreateEnvironmentInputSchema = t.Object(
  {
    codebuildRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    componentRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    environmentAccountConnectionId: t.Optional(
      t.Intersect([EnvironmentAccountConnectionIdSchema, t.Unknown()]),
    ),
    name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    protonServiceRoleArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    provisioningRepository: t.Optional(t.Intersect([RepositoryBranchInputSchema, t.Unknown()])),
    spec: t.Intersect([SpecContentsSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    templateMajorVersion: t.Intersect([TemplateVersionPartSchema, t.Unknown()]),
    templateMinorVersion: t.Optional(t.Intersect([TemplateVersionPartSchema, t.Unknown()])),
    templateName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { title: 'CreateEnvironmentInput' },
)

export const CreateEnvironmentAccountConnectionOutputSchema = t.Object({
  environmentAccountConnection: t.Intersect([EnvironmentAccountConnectionSchema, t.Unknown()]),
})

export const CreateEnvironmentAccountConnectionInputSchema = t.Object(
  {
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    codebuildRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    componentRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    environmentName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    managementAccountId: t.Intersect([AwsAccountIdSchema, t.Unknown()]),
    roleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateEnvironmentAccountConnectionInput' },
)

export const EnvironmentTemplateArnSchema = t.String()

export const DisplayNameSchema = t.String({ minLength: 1, maxLength: 100 })

export const FullTemplateVersionNumberSchema = t.String({
  pattern: '^(0|([1-9]{1}\\d*)).(0|([1-9]{1}\\d*))$',
  minLength: 1,
  maxLength: 10,
})

export const EnvironmentTemplateSchema = t.Object(
  {
    arn: t.Intersect([EnvironmentTemplateArnSchema, t.Unknown()]),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    displayName: t.Optional(t.Intersect([DisplayNameSchema, t.Unknown()])),
    encryptionKey: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    lastModifiedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    provisioning: t.Optional(t.Intersect([ProvisioningSchema, t.Unknown()])),
    recommendedVersion: t.Optional(t.Intersect([FullTemplateVersionNumberSchema, t.Unknown()])),
  },
  { description: 'The environment template data.' },
)

export const CreateEnvironmentTemplateOutputSchema = t.Object({
  environmentTemplate: t.Intersect([EnvironmentTemplateSchema, t.Unknown()]),
})

export const CreateEnvironmentTemplateInputSchema = t.Object(
  {
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    displayName: t.Optional(t.Intersect([DisplayNameSchema, t.Unknown()])),
    encryptionKey: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    provisioning: t.Optional(t.Intersect([ProvisioningSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateEnvironmentTemplateInput' },
)

export const EnvironmentTemplateVersionArnSchema = t.String()

export const TemplateSchemaSchema = t.String({ minLength: 1, maxLength: 51200 })

export const TemplateVersionStatusSchema = t.UnionEnum(
  ['REGISTRATION_IN_PROGRESS', 'REGISTRATION_FAILED', 'DRAFT', 'PUBLISHED'],
  { default: undefined },
)

export const EnvironmentTemplateVersionSchema = t.Object(
  {
    arn: t.Intersect([EnvironmentTemplateVersionArnSchema, t.Unknown()]),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    lastModifiedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    majorVersion: t.Intersect([TemplateVersionPartSchema, t.Unknown()]),
    minorVersion: t.Intersect([TemplateVersionPartSchema, t.Unknown()]),
    recommendedMinorVersion: t.Optional(t.Intersect([TemplateVersionPartSchema, t.Unknown()])),
    schema: t.Optional(t.Intersect([TemplateSchemaSchema, t.Unknown()])),
    status: t.Intersect([TemplateVersionStatusSchema, t.Unknown()]),
    statusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
    templateName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { description: 'The environment template version data.' },
)

export const CreateEnvironmentTemplateVersionOutputSchema = t.Object({
  environmentTemplateVersion: t.Intersect([EnvironmentTemplateVersionSchema, t.Unknown()]),
})

export const S3BucketSchema = t.String({
  pattern: '^[a-z0-9]+[a-z0-9-\\.]+[a-z0-9]+$',
  minLength: 3,
  maxLength: 63,
})

export const S3KeySchema = t.String({ minLength: 1, maxLength: 1024 })

export const S3ObjectSourceSchema = t.Object(
  {
    bucket: t.Intersect([S3BucketSchema, t.Unknown()]),
    key: t.Intersect([S3KeySchema, t.Unknown()]),
  },
  { description: 'Template bundle S3 bucket data.' },
)

export const TemplateVersionSourceInputSchema = t.Object(
  { s3: t.Optional(t.Intersect([S3ObjectSourceSchema, t.Unknown()])) },
  { description: 'Template version source data.' },
)

export const CreateEnvironmentTemplateVersionInputSchema = t.Object(
  {
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    majorVersion: t.Optional(t.Intersect([TemplateVersionPartSchema, t.Unknown()])),
    source: t.Intersect([TemplateVersionSourceInputSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    templateName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { title: 'CreateEnvironmentTemplateVersionInput' },
)

export const RepositorySchema = t.Object(
  {
    arn: t.Intersect([RepositoryArnSchema, t.Unknown()]),
    connectionArn: t.Intersect([ArnSchema, t.Unknown()]),
    encryptionKey: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    name: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    provider: t.Intersect([RepositoryProviderSchema, t.Unknown()]),
  },
  {
    description:
      'Detailed data of a linked repository—a repository that has been registered with Proton.',
  },
)

export const CreateRepositoryOutputSchema = t.Object({
  repository: t.Intersect([RepositorySchema, t.Unknown()]),
})

export const CreateRepositoryInputSchema = t.Object(
  {
    connectionArn: t.Intersect([ArnSchema, t.Unknown()]),
    encryptionKey: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    name: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    provider: t.Intersect([RepositoryProviderSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateRepositoryInput' },
)

export const ServiceArnSchema = t.String()

export const RepositoryIdSchema = t.String({ minLength: 1, maxLength: 200 })

export const ServiceStatusSchema = t.UnionEnum(
  [
    'CREATE_IN_PROGRESS',
    'CREATE_FAILED_CLEANUP_IN_PROGRESS',
    'CREATE_FAILED_CLEANUP_COMPLETE',
    'CREATE_FAILED_CLEANUP_FAILED',
    'CREATE_FAILED',
    'ACTIVE',
    'DELETE_IN_PROGRESS',
    'DELETE_FAILED',
    'UPDATE_IN_PROGRESS',
    'UPDATE_FAILED_CLEANUP_IN_PROGRESS',
    'UPDATE_FAILED_CLEANUP_COMPLETE',
    'UPDATE_FAILED_CLEANUP_FAILED',
    'UPDATE_FAILED',
    'UPDATE_COMPLETE_CLEANUP_FAILED',
  ],
  { default: undefined },
)

export const ServiceSchema = t.Object(
  {
    arn: t.Intersect([ServiceArnSchema, t.Unknown()]),
    branchName: t.Optional(t.Intersect([GitBranchNameSchema, t.Unknown()])),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    lastModifiedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    pipeline: t.Optional(t.Intersect([ServicePipelineSchema, t.Unknown()])),
    repositoryConnectionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    repositoryId: t.Optional(t.Intersect([RepositoryIdSchema, t.Unknown()])),
    spec: t.Intersect([SpecContentsSchema, t.Unknown()]),
    status: t.Intersect([ServiceStatusSchema, t.Unknown()]),
    statusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
    templateName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { description: 'Detailed data of an Proton service resource.' },
)

export const CreateServiceOutputSchema = t.Object({
  service: t.Intersect([ServiceSchema, t.Unknown()]),
})

export const CreateServiceInputSchema = t.Object(
  {
    branchName: t.Optional(t.Intersect([GitBranchNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    repositoryConnectionArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    repositoryId: t.Optional(t.Intersect([RepositoryIdSchema, t.Unknown()])),
    spec: t.Intersect([SpecContentsSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    templateMajorVersion: t.Intersect([TemplateVersionPartSchema, t.Unknown()]),
    templateMinorVersion: t.Optional(t.Intersect([TemplateVersionPartSchema, t.Unknown()])),
    templateName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { title: 'CreateServiceInput' },
)

export const CreateServiceInstanceOutputSchema = t.Object({
  serviceInstance: t.Intersect([ServiceInstanceSchema, t.Unknown()]),
})

export const CreateServiceInstanceInputSchema = t.Object(
  {
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    serviceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    spec: t.Intersect([SpecContentsSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    templateMajorVersion: t.Optional(t.Intersect([TemplateVersionPartSchema, t.Unknown()])),
    templateMinorVersion: t.Optional(t.Intersect([TemplateVersionPartSchema, t.Unknown()])),
  },
  { title: 'CreateServiceInstanceInput' },
)

export const OpsFilePathSchema = t.String({ minLength: 1, maxLength: 4096 })

export const ServiceSyncConfigSchema = t.Object(
  {
    branch: t.Intersect([GitBranchNameSchema, t.Unknown()]),
    filePath: t.Intersect([OpsFilePathSchema, t.Unknown()]),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    repositoryProvider: t.Intersect([RepositoryProviderSchema, t.Unknown()]),
    serviceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { description: 'Detailed data of the service sync configuration.' },
)

export const CreateServiceSyncConfigOutputSchema = t.Object({
  serviceSyncConfig: t.Optional(t.Intersect([ServiceSyncConfigSchema, t.Unknown()])),
})

export const CreateServiceSyncConfigInputSchema = t.Object(
  {
    branch: t.Intersect([GitBranchNameSchema, t.Unknown()]),
    filePath: t.Intersect([OpsFilePathSchema, t.Unknown()]),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    repositoryProvider: t.Intersect([RepositoryProviderSchema, t.Unknown()]),
    serviceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { title: 'CreateServiceSyncConfigInput' },
)

export const ServiceTemplateArnSchema = t.String()

export const ServiceTemplateSchema = t.Object(
  {
    arn: t.Intersect([ServiceTemplateArnSchema, t.Unknown()]),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    displayName: t.Optional(t.Intersect([DisplayNameSchema, t.Unknown()])),
    encryptionKey: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    lastModifiedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    pipelineProvisioning: t.Optional(t.Intersect([ProvisioningSchema, t.Unknown()])),
    recommendedVersion: t.Optional(t.Intersect([FullTemplateVersionNumberSchema, t.Unknown()])),
  },
  { description: 'Detailed data of an Proton service template resource.' },
)

export const CreateServiceTemplateOutputSchema = t.Object({
  serviceTemplate: t.Intersect([ServiceTemplateSchema, t.Unknown()]),
})

export const CreateServiceTemplateInputSchema = t.Object(
  {
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    displayName: t.Optional(t.Intersect([DisplayNameSchema, t.Unknown()])),
    encryptionKey: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    pipelineProvisioning: t.Optional(t.Intersect([ProvisioningSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateServiceTemplateInput' },
)

export const ServiceTemplateVersionArnSchema = t.String()

export const CompatibleEnvironmentTemplateSchema = t.Object(
  {
    majorVersion: t.Intersect([TemplateVersionPartSchema, t.Unknown()]),
    templateName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { description: 'Compatible environment template data.' },
)

export const CompatibleEnvironmentTemplateListSchema = t.Array(CompatibleEnvironmentTemplateSchema)

export const ServiceTemplateSupportedComponentSourceTypeSchema = t.Literal('DIRECTLY_DEFINED')

export const ServiceTemplateSupportedComponentSourceInputListSchema = t.Array(
  ServiceTemplateSupportedComponentSourceTypeSchema,
)

export const ServiceTemplateVersionSchema = t.Object(
  {
    arn: t.Intersect([ServiceTemplateVersionArnSchema, t.Unknown()]),
    compatibleEnvironmentTemplates: t.Intersect([
      CompatibleEnvironmentTemplateListSchema,
      t.Unknown(),
    ]),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    lastModifiedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    majorVersion: t.Intersect([TemplateVersionPartSchema, t.Unknown()]),
    minorVersion: t.Intersect([TemplateVersionPartSchema, t.Unknown()]),
    recommendedMinorVersion: t.Optional(t.Intersect([TemplateVersionPartSchema, t.Unknown()])),
    schema: t.Optional(t.Intersect([TemplateSchemaSchema, t.Unknown()])),
    status: t.Intersect([TemplateVersionStatusSchema, t.Unknown()]),
    statusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
    supportedComponentSources: t.Optional(
      t.Intersect([ServiceTemplateSupportedComponentSourceInputListSchema, t.Unknown()]),
    ),
    templateName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { description: 'Detailed data of an Proton service template version resource.' },
)

export const CreateServiceTemplateVersionOutputSchema = t.Object({
  serviceTemplateVersion: t.Intersect([ServiceTemplateVersionSchema, t.Unknown()]),
})

export const CompatibleEnvironmentTemplateInputSchema = t.Object(
  {
    majorVersion: t.Intersect([TemplateVersionPartSchema, t.Unknown()]),
    templateName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { description: 'Compatible environment template data.' },
)

export const CompatibleEnvironmentTemplateInputListSchema = t.Array(
  CompatibleEnvironmentTemplateInputSchema,
  { minItems: 1, maxItems: 10 },
)

export const CreateServiceTemplateVersionInputSchema = t.Object(
  {
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    compatibleEnvironmentTemplates: t.Intersect([
      CompatibleEnvironmentTemplateInputListSchema,
      t.Unknown(),
    ]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    majorVersion: t.Optional(t.Intersect([TemplateVersionPartSchema, t.Unknown()])),
    source: t.Intersect([TemplateVersionSourceInputSchema, t.Unknown()]),
    supportedComponentSources: t.Optional(
      t.Intersect([ServiceTemplateSupportedComponentSourceInputListSchema, t.Unknown()]),
    ),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    templateName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { title: 'CreateServiceTemplateVersionInput' },
)

export const SubdirectorySchema = t.String({ minLength: 1, maxLength: 4096 })

export const TemplateTypeSchema = t.UnionEnum(['ENVIRONMENT', 'SERVICE'], { default: undefined })

export const TemplateSyncConfigSchema = t.Object(
  {
    branch: t.Intersect([GitBranchNameSchema, t.Unknown()]),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    repositoryProvider: t.Intersect([RepositoryProviderSchema, t.Unknown()]),
    subdirectory: t.Optional(t.Intersect([SubdirectorySchema, t.Unknown()])),
    templateName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    templateType: t.Intersect([TemplateTypeSchema, t.Unknown()]),
  },
  { description: 'The detail data for a template sync configuration.' },
)

export const CreateTemplateSyncConfigOutputSchema = t.Object({
  templateSyncConfig: t.Optional(t.Intersect([TemplateSyncConfigSchema, t.Unknown()])),
})

export const CreateTemplateSyncConfigInputSchema = t.Object(
  {
    branch: t.Intersect([GitBranchNameSchema, t.Unknown()]),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    repositoryProvider: t.Intersect([RepositoryProviderSchema, t.Unknown()]),
    subdirectory: t.Optional(t.Intersect([SubdirectorySchema, t.Unknown()])),
    templateName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    templateType: t.Intersect([TemplateTypeSchema, t.Unknown()]),
  },
  { title: 'CreateTemplateSyncConfigInput' },
)

export const DeleteComponentOutputSchema = t.Object({
  component: t.Optional(t.Intersect([ComponentSchema, t.Unknown()])),
})

export const DeleteComponentInputSchema = t.Object(
  { name: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'DeleteComponentInput' },
)

export const DeleteEnvironmentOutputSchema = t.Object({
  environment: t.Optional(t.Intersect([EnvironmentSchema, t.Unknown()])),
})

export const DeleteEnvironmentInputSchema = t.Object(
  { name: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'DeleteEnvironmentInput' },
)

export const DeleteEnvironmentAccountConnectionOutputSchema = t.Object({
  environmentAccountConnection: t.Optional(
    t.Intersect([EnvironmentAccountConnectionSchema, t.Unknown()]),
  ),
})

export const DeleteEnvironmentAccountConnectionInputSchema = t.Object(
  { id: t.Intersect([EnvironmentAccountConnectionIdSchema, t.Unknown()]) },
  { title: 'DeleteEnvironmentAccountConnectionInput' },
)

export const DeleteEnvironmentTemplateOutputSchema = t.Object({
  environmentTemplate: t.Optional(t.Intersect([EnvironmentTemplateSchema, t.Unknown()])),
})

export const DeleteEnvironmentTemplateInputSchema = t.Object(
  { name: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'DeleteEnvironmentTemplateInput' },
)

export const DeleteEnvironmentTemplateVersionOutputSchema = t.Object({
  environmentTemplateVersion: t.Optional(
    t.Intersect([EnvironmentTemplateVersionSchema, t.Unknown()]),
  ),
})

export const DeleteEnvironmentTemplateVersionInputSchema = t.Object(
  {
    majorVersion: t.Intersect([TemplateVersionPartSchema, t.Unknown()]),
    minorVersion: t.Intersect([TemplateVersionPartSchema, t.Unknown()]),
    templateName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { title: 'DeleteEnvironmentTemplateVersionInput' },
)

export const DeleteRepositoryOutputSchema = t.Object({
  repository: t.Optional(t.Intersect([RepositorySchema, t.Unknown()])),
})

export const DeleteRepositoryInputSchema = t.Object(
  {
    name: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    provider: t.Intersect([RepositoryProviderSchema, t.Unknown()]),
  },
  { title: 'DeleteRepositoryInput' },
)

export const DeleteServiceOutputSchema = t.Object({
  service: t.Optional(t.Intersect([ServiceSchema, t.Unknown()])),
})

export const DeleteServiceInputSchema = t.Object(
  { name: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'DeleteServiceInput' },
)

export const DeleteServiceSyncConfigOutputSchema = t.Object({
  serviceSyncConfig: t.Optional(t.Intersect([ServiceSyncConfigSchema, t.Unknown()])),
})

export const DeleteServiceSyncConfigInputSchema = t.Object(
  { serviceName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'DeleteServiceSyncConfigInput' },
)

export const DeleteServiceTemplateOutputSchema = t.Object({
  serviceTemplate: t.Optional(t.Intersect([ServiceTemplateSchema, t.Unknown()])),
})

export const DeleteServiceTemplateInputSchema = t.Object(
  { name: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'DeleteServiceTemplateInput' },
)

export const DeleteServiceTemplateVersionOutputSchema = t.Object({
  serviceTemplateVersion: t.Optional(t.Intersect([ServiceTemplateVersionSchema, t.Unknown()])),
})

export const DeleteServiceTemplateVersionInputSchema = t.Object(
  {
    majorVersion: t.Intersect([TemplateVersionPartSchema, t.Unknown()]),
    minorVersion: t.Intersect([TemplateVersionPartSchema, t.Unknown()]),
    templateName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { title: 'DeleteServiceTemplateVersionInput' },
)

export const DeleteTemplateSyncConfigOutputSchema = t.Object({
  templateSyncConfig: t.Optional(t.Intersect([TemplateSyncConfigSchema, t.Unknown()])),
})

export const DeleteTemplateSyncConfigInputSchema = t.Object(
  {
    templateName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    templateType: t.Intersect([TemplateTypeSchema, t.Unknown()]),
  },
  { title: 'DeleteTemplateSyncConfigInput' },
)

export const RoleArnOrEmptyStringSchema = t.String({
  pattern:
    '(^$)|(^arn:(aws|aws-cn|aws-us-gov):iam::\\d{12}:role/([\\w+=,.@-]{1,512}[/:])*([\\w+=,.@-]{1,64})$)',
  minLength: 0,
  maxLength: 2048,
})

export const AccountSettingsSchema = t.Object(
  {
    pipelineCodebuildRoleArn: t.Optional(t.Intersect([RoleArnOrEmptyStringSchema, t.Unknown()])),
    pipelineProvisioningRepository: t.Optional(t.Intersect([RepositoryBranchSchema, t.Unknown()])),
    pipelineServiceRoleArn: t.Optional(t.Intersect([RoleArnOrEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Proton settings that are used for multiple services in the Amazon Web Services account.',
  },
)

export const GetAccountSettingsOutputSchema = t.Object({
  accountSettings: t.Optional(t.Intersect([AccountSettingsSchema, t.Unknown()])),
})

export const GetAccountSettingsInputSchema = t.Object({}, { title: 'GetAccountSettingsInput' })

export const GetComponentOutputSchema = t.Object({
  component: t.Optional(t.Intersect([ComponentSchema, t.Unknown()])),
})

export const GetComponentInputSchema = t.Object(
  { name: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'GetComponentInput' },
)

export const GetEnvironmentOutputSchema = t.Object({
  environment: t.Intersect([EnvironmentSchema, t.Unknown()]),
})

export const GetEnvironmentInputSchema = t.Object(
  { name: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'GetEnvironmentInput' },
)

export const GetEnvironmentAccountConnectionOutputSchema = t.Object({
  environmentAccountConnection: t.Intersect([EnvironmentAccountConnectionSchema, t.Unknown()]),
})

export const GetEnvironmentAccountConnectionInputSchema = t.Object(
  { id: t.Intersect([EnvironmentAccountConnectionIdSchema, t.Unknown()]) },
  { title: 'GetEnvironmentAccountConnectionInput' },
)

export const GetEnvironmentTemplateOutputSchema = t.Object({
  environmentTemplate: t.Intersect([EnvironmentTemplateSchema, t.Unknown()]),
})

export const GetEnvironmentTemplateInputSchema = t.Object(
  { name: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'GetEnvironmentTemplateInput' },
)

export const GetEnvironmentTemplateVersionOutputSchema = t.Object({
  environmentTemplateVersion: t.Intersect([EnvironmentTemplateVersionSchema, t.Unknown()]),
})

export const GetEnvironmentTemplateVersionInputSchema = t.Object(
  {
    majorVersion: t.Intersect([TemplateVersionPartSchema, t.Unknown()]),
    minorVersion: t.Intersect([TemplateVersionPartSchema, t.Unknown()]),
    templateName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { title: 'GetEnvironmentTemplateVersionInput' },
)

export const GetRepositoryOutputSchema = t.Object({
  repository: t.Intersect([RepositorySchema, t.Unknown()]),
})

export const GetRepositoryInputSchema = t.Object(
  {
    name: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    provider: t.Intersect([RepositoryProviderSchema, t.Unknown()]),
  },
  { title: 'GetRepositoryInput' },
)

export const RepositorySyncEventSchema = t.Object(
  {
    event: t.Intersect([StringSchema, t.Unknown()]),
    externalId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    time: t.Intersect([TimestampSchema, t.Unknown()]),
    type: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'Repository sync event detail data for a sync attempt.' },
)

export const RepositorySyncEventsSchema = t.Array(RepositorySyncEventSchema)

export const RepositorySyncStatusSchema = t.UnionEnum(
  ['INITIATED', 'IN_PROGRESS', 'SUCCEEDED', 'FAILED', 'QUEUED'],
  { default: undefined },
)

export const RepositorySyncAttemptSchema = t.Object(
  {
    events: t.Intersect([RepositorySyncEventsSchema, t.Unknown()]),
    startedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    status: t.Intersect([RepositorySyncStatusSchema, t.Unknown()]),
  },
  { description: 'Detail data for a repository sync attempt activated by a push to a repository.' },
)

export const GetRepositorySyncStatusOutputSchema = t.Object({
  latestSync: t.Optional(t.Intersect([RepositorySyncAttemptSchema, t.Unknown()])),
})

export const SyncTypeSchema = t.UnionEnum(['TEMPLATE_SYNC', 'SERVICE_SYNC'], { default: undefined })

export const GetRepositorySyncStatusInputSchema = t.Object(
  {
    branch: t.Intersect([GitBranchNameSchema, t.Unknown()]),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    repositoryProvider: t.Intersect([RepositoryProviderSchema, t.Unknown()]),
    syncType: t.Intersect([SyncTypeSchema, t.Unknown()]),
  },
  { title: 'GetRepositorySyncStatusInput' },
)

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const ResourceCountsSummarySchema = t.Object(
  {
    behindMajor: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    behindMinor: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    failed: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    total: t.Intersect([IntegerSchema, t.Unknown()]),
    upToDate: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Summary counts of each Proton resource types.' },
)

export const CountsSummarySchema = t.Object(
  {
    components: t.Optional(t.Intersect([ResourceCountsSummarySchema, t.Unknown()])),
    environmentTemplates: t.Optional(t.Intersect([ResourceCountsSummarySchema, t.Unknown()])),
    environments: t.Optional(t.Intersect([ResourceCountsSummarySchema, t.Unknown()])),
    pipelines: t.Optional(t.Intersect([ResourceCountsSummarySchema, t.Unknown()])),
    serviceInstances: t.Optional(t.Intersect([ResourceCountsSummarySchema, t.Unknown()])),
    serviceTemplates: t.Optional(t.Intersect([ResourceCountsSummarySchema, t.Unknown()])),
    services: t.Optional(t.Intersect([ResourceCountsSummarySchema, t.Unknown()])),
  },
  { description: 'Summary counts of each Proton resource type.' },
)

export const GetResourcesSummaryOutputSchema = t.Object({
  counts: t.Intersect([CountsSummarySchema, t.Unknown()]),
})

export const GetResourcesSummaryInputSchema = t.Object({}, { title: 'GetResourcesSummaryInput' })

export const GetServiceOutputSchema = t.Object({
  service: t.Optional(t.Intersect([ServiceSchema, t.Unknown()])),
})

export const GetServiceInputSchema = t.Object(
  { name: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'GetServiceInput' },
)

export const GetServiceInstanceOutputSchema = t.Object({
  serviceInstance: t.Intersect([ServiceInstanceSchema, t.Unknown()]),
})

export const GetServiceInstanceInputSchema = t.Object(
  {
    name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    serviceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { title: 'GetServiceInstanceInput' },
)

export const SHASchema = t.String({ minLength: 1, maxLength: 255 })

export const RevisionSchema = t.Object(
  {
    branch: t.Intersect([GitBranchNameSchema, t.Unknown()]),
    directory: t.Intersect([StringSchema, t.Unknown()]),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    repositoryProvider: t.Intersect([RepositoryProviderSchema, t.Unknown()]),
    sha: t.Intersect([SHASchema, t.Unknown()]),
  },
  { description: 'Revision detail data for a commit and push that activates a sync attempt' },
)

export const ResourceSyncEventSchema = t.Object(
  {
    event: t.Intersect([StringSchema, t.Unknown()]),
    externalId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    time: t.Intersect([TimestampSchema, t.Unknown()]),
    type: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'Detail data for a resource sync event.' },
)

export const ResourceSyncEventsSchema = t.Array(ResourceSyncEventSchema)

export const ResourceSyncStatusSchema = t.UnionEnum(
  ['INITIATED', 'IN_PROGRESS', 'SUCCEEDED', 'FAILED'],
  { default: undefined },
)

export const ResourceSyncAttemptSchema = t.Object(
  {
    events: t.Intersect([ResourceSyncEventsSchema, t.Unknown()]),
    initialRevision: t.Intersect([RevisionSchema, t.Unknown()]),
    startedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    status: t.Intersect([ResourceSyncStatusSchema, t.Unknown()]),
    target: t.Intersect([StringSchema, t.Unknown()]),
    targetRevision: t.Intersect([RevisionSchema, t.Unknown()]),
  },
  { description: 'Detail data for a resource sync attempt activated by a push to a repository.' },
)

export const GetServiceInstanceSyncStatusOutputSchema = t.Object({
  desiredState: t.Optional(t.Intersect([RevisionSchema, t.Unknown()])),
  latestSuccessfulSync: t.Optional(t.Intersect([ResourceSyncAttemptSchema, t.Unknown()])),
  latestSync: t.Optional(t.Intersect([ResourceSyncAttemptSchema, t.Unknown()])),
})

export const GetServiceInstanceSyncStatusInputSchema = t.Object(
  {
    serviceInstanceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    serviceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { title: 'GetServiceInstanceSyncStatusInput' },
)

export const SyncBlockerContextSchema = t.Object(
  {
    key: t.Intersect([StringSchema, t.Unknown()]),
    value: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'Detailed data of the context of the sync blocker.' },
)

export const SyncBlockerContextsSchema = t.Array(SyncBlockerContextSchema)

export const BlockerStatusSchema = t.UnionEnum(['ACTIVE', 'RESOLVED'], { default: undefined })

export const BlockerTypeSchema = t.Literal('AUTOMATED')

export const SyncBlockerSchema = t.Object(
  {
    contexts: t.Optional(t.Intersect([SyncBlockerContextsSchema, t.Unknown()])),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    createdReason: t.Intersect([StringSchema, t.Unknown()]),
    id: t.Intersect([StringSchema, t.Unknown()]),
    resolvedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    resolvedReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    status: t.Intersect([BlockerStatusSchema, t.Unknown()]),
    type: t.Intersect([BlockerTypeSchema, t.Unknown()]),
  },
  { description: 'Detailed data of the sync blocker.' },
)

export const LatestSyncBlockersSchema = t.Array(SyncBlockerSchema)

export const ServiceSyncBlockerSummarySchema = t.Object(
  {
    latestBlockers: t.Optional(t.Intersect([LatestSyncBlockersSchema, t.Unknown()])),
    serviceInstanceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    serviceName: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      '<p>If a service instance is manually updated, Proton wants to prevent accidentally overriding a manual change.</p> <p>A blocker is created because of the manual update or deletion of a service instance. The summary describes the blocker as being active or resolved.</p>',
  },
)

export const GetServiceSyncBlockerSummaryOutputSchema = t.Object({
  serviceSyncBlockerSummary: t.Optional(
    t.Intersect([ServiceSyncBlockerSummarySchema, t.Unknown()]),
  ),
})

export const GetServiceSyncBlockerSummaryInputSchema = t.Object(
  {
    serviceInstanceName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    serviceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { title: 'GetServiceSyncBlockerSummaryInput' },
)

export const GetServiceSyncConfigOutputSchema = t.Object({
  serviceSyncConfig: t.Optional(t.Intersect([ServiceSyncConfigSchema, t.Unknown()])),
})

export const GetServiceSyncConfigInputSchema = t.Object(
  { serviceName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'GetServiceSyncConfigInput' },
)

export const GetServiceTemplateOutputSchema = t.Object({
  serviceTemplate: t.Intersect([ServiceTemplateSchema, t.Unknown()]),
})

export const GetServiceTemplateInputSchema = t.Object(
  { name: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'GetServiceTemplateInput' },
)

export const GetServiceTemplateVersionOutputSchema = t.Object({
  serviceTemplateVersion: t.Intersect([ServiceTemplateVersionSchema, t.Unknown()]),
})

export const GetServiceTemplateVersionInputSchema = t.Object(
  {
    majorVersion: t.Intersect([TemplateVersionPartSchema, t.Unknown()]),
    minorVersion: t.Intersect([TemplateVersionPartSchema, t.Unknown()]),
    templateName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { title: 'GetServiceTemplateVersionInput' },
)

export const GetTemplateSyncConfigOutputSchema = t.Object({
  templateSyncConfig: t.Optional(t.Intersect([TemplateSyncConfigSchema, t.Unknown()])),
})

export const GetTemplateSyncConfigInputSchema = t.Object(
  {
    templateName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    templateType: t.Intersect([TemplateTypeSchema, t.Unknown()]),
  },
  { title: 'GetTemplateSyncConfigInput' },
)

export const GetTemplateSyncStatusOutputSchema = t.Object({
  desiredState: t.Optional(t.Intersect([RevisionSchema, t.Unknown()])),
  latestSuccessfulSync: t.Optional(t.Intersect([ResourceSyncAttemptSchema, t.Unknown()])),
  latestSync: t.Optional(t.Intersect([ResourceSyncAttemptSchema, t.Unknown()])),
})

export const GetTemplateSyncStatusInputSchema = t.Object(
  {
    templateName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    templateType: t.Intersect([TemplateTypeSchema, t.Unknown()]),
    templateVersion: t.Intersect([TemplateVersionPartSchema, t.Unknown()]),
  },
  { title: 'GetTemplateSyncStatusInput' },
)

export const EmptyNextTokenSchema = t.String({ minLength: 0, maxLength: 0 })

export const OutputKeySchema = t.String({ minLength: 1, maxLength: 1024 })

export const OutputValueStringSchema = t.String({ minLength: 1, maxLength: 1024 })

export const OutputSchema = t.Object(
  {
    key: t.Optional(t.Intersect([OutputKeySchema, t.Unknown()])),
    valueString: t.Optional(t.Intersect([OutputValueStringSchema, t.Unknown()])),
  },
  { description: 'An infrastructure as code defined resource output.' },
)

export const OutputsListSchema = t.Array(OutputSchema)

export const ListComponentOutputsOutputSchema = t.Object({
  nextToken: t.Optional(t.Intersect([EmptyNextTokenSchema, t.Unknown()])),
  outputs: t.Intersect([OutputsListSchema, t.Unknown()]),
})

export const ListComponentOutputsInputSchema = t.Object(
  {
    componentName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([EmptyNextTokenSchema, t.Unknown()])),
  },
  { title: 'ListComponentOutputsInput' },
)

export const ProvisionedResourceIdentifierSchema = t.String({ minLength: 1, maxLength: 200 })

export const ProvisionedResourceNameSchema = t.String({ minLength: 1, maxLength: 200 })

export const ProvisionedResourceEngineSchema = t.UnionEnum(['CLOUDFORMATION', 'TERRAFORM'], {
  description: 'List of provisioning engines',
  default: undefined,
})

export const ProvisionedResourceSchema = t.Object(
  {
    identifier: t.Optional(t.Intersect([ProvisionedResourceIdentifierSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([ProvisionedResourceNameSchema, t.Unknown()])),
    provisioningEngine: t.Optional(t.Intersect([ProvisionedResourceEngineSchema, t.Unknown()])),
  },
  { description: 'Detail data for a provisioned resource.' },
)

export const ProvisionedResourceListSchema = t.Array(ProvisionedResourceSchema)

export const ListComponentProvisionedResourcesOutputSchema = t.Object({
  nextToken: t.Optional(t.Intersect([EmptyNextTokenSchema, t.Unknown()])),
  provisionedResources: t.Intersect([ProvisionedResourceListSchema, t.Unknown()]),
})

export const ListComponentProvisionedResourcesInputSchema = t.Object(
  {
    componentName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([EmptyNextTokenSchema, t.Unknown()])),
  },
  { title: 'ListComponentProvisionedResourcesInput' },
)

export const ComponentSummarySchema = t.Object(
  {
    arn: t.Intersect([ComponentArnSchema, t.Unknown()]),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    deploymentStatus: t.Intersect([DeploymentStatusSchema, t.Unknown()]),
    deploymentStatusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
    environmentName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    lastDeploymentAttemptedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastDeploymentSucceededAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastModifiedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    serviceInstanceName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    serviceName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Summary data of an Proton component resource.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
  },
)

export const ComponentSummaryListSchema = t.Array(ComponentSummarySchema)

export const NextTokenSchema = t.String({ pattern: '^[A-Za-z0-9+=/]+$' })

export const ListComponentsOutputSchema = t.Object({
  components: t.Intersect([ComponentSummaryListSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const MaxPageResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListComponentsInputSchema = t.Object(
  {
    environmentName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxPageResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    serviceInstanceName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    serviceName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
  },
  { title: 'ListComponentsInput' },
)

export const EnvironmentAccountConnectionSummarySchema = t.Object(
  {
    arn: t.Intersect([EnvironmentAccountConnectionArnSchema, t.Unknown()]),
    componentRoleArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    environmentAccountId: t.Intersect([AwsAccountIdSchema, t.Unknown()]),
    environmentName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    id: t.Intersect([EnvironmentAccountConnectionIdSchema, t.Unknown()]),
    lastModifiedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    managementAccountId: t.Intersect([AwsAccountIdSchema, t.Unknown()]),
    requestedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    roleArn: t.Intersect([ArnSchema, t.Unknown()]),
    status: t.Intersect([EnvironmentAccountConnectionStatusSchema, t.Unknown()]),
  },
  { description: 'Summary data of an Proton environment account connection resource.' },
)

export const EnvironmentAccountConnectionSummaryListSchema = t.Array(
  EnvironmentAccountConnectionSummarySchema,
)

export const ListEnvironmentAccountConnectionsOutputSchema = t.Object({
  environmentAccountConnections: t.Intersect([
    EnvironmentAccountConnectionSummaryListSchema,
    t.Unknown(),
  ]),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const EnvironmentAccountConnectionRequesterAccountTypeSchema = t.UnionEnum(
  ['MANAGEMENT_ACCOUNT', 'ENVIRONMENT_ACCOUNT'],
  { default: undefined },
)

export const EnvironmentAccountConnectionStatusListSchema = t.Array(
  EnvironmentAccountConnectionStatusSchema,
)

export const ListEnvironmentAccountConnectionsInputSchema = t.Object(
  {
    environmentName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxPageResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    requestedBy: t.Intersect([EnvironmentAccountConnectionRequesterAccountTypeSchema, t.Unknown()]),
    statuses: t.Optional(t.Intersect([EnvironmentAccountConnectionStatusListSchema, t.Unknown()])),
  },
  { title: 'ListEnvironmentAccountConnectionsInput' },
)

export const ListEnvironmentOutputsOutputSchema = t.Object({
  nextToken: t.Optional(t.Intersect([EmptyNextTokenSchema, t.Unknown()])),
  outputs: t.Intersect([OutputsListSchema, t.Unknown()]),
})

export const ListEnvironmentOutputsInputSchema = t.Object(
  {
    environmentName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([EmptyNextTokenSchema, t.Unknown()])),
  },
  { title: 'ListEnvironmentOutputsInput' },
)

export const ListEnvironmentProvisionedResourcesOutputSchema = t.Object({
  nextToken: t.Optional(t.Intersect([EmptyNextTokenSchema, t.Unknown()])),
  provisionedResources: t.Intersect([ProvisionedResourceListSchema, t.Unknown()]),
})

export const ListEnvironmentProvisionedResourcesInputSchema = t.Object(
  {
    environmentName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([EmptyNextTokenSchema, t.Unknown()])),
  },
  { title: 'ListEnvironmentProvisionedResourcesInput' },
)

export const EnvironmentTemplateVersionSummarySchema = t.Object(
  {
    arn: t.Intersect([EnvironmentTemplateVersionArnSchema, t.Unknown()]),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    lastModifiedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    majorVersion: t.Intersect([TemplateVersionPartSchema, t.Unknown()]),
    minorVersion: t.Intersect([TemplateVersionPartSchema, t.Unknown()]),
    recommendedMinorVersion: t.Optional(t.Intersect([TemplateVersionPartSchema, t.Unknown()])),
    status: t.Intersect([TemplateVersionStatusSchema, t.Unknown()]),
    statusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
    templateName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { description: 'A summary of the version of an environment template detail data.' },
)

export const EnvironmentTemplateVersionSummaryListSchema = t.Array(
  EnvironmentTemplateVersionSummarySchema,
)

export const ListEnvironmentTemplateVersionsOutputSchema = t.Object({
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  templateVersions: t.Intersect([EnvironmentTemplateVersionSummaryListSchema, t.Unknown()]),
})

export const ListEnvironmentTemplateVersionsInputSchema = t.Object(
  {
    majorVersion: t.Optional(t.Intersect([TemplateVersionPartSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxPageResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    templateName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { title: 'ListEnvironmentTemplateVersionsInput' },
)

export const EnvironmentTemplateSummarySchema = t.Object(
  {
    arn: t.Intersect([EnvironmentTemplateArnSchema, t.Unknown()]),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    displayName: t.Optional(t.Intersect([DisplayNameSchema, t.Unknown()])),
    lastModifiedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    provisioning: t.Optional(t.Intersect([ProvisioningSchema, t.Unknown()])),
    recommendedVersion: t.Optional(t.Intersect([FullTemplateVersionNumberSchema, t.Unknown()])),
  },
  { description: 'The environment template data.' },
)

export const EnvironmentTemplateSummaryListSchema = t.Array(EnvironmentTemplateSummarySchema)

export const ListEnvironmentTemplatesOutputSchema = t.Object({
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  templates: t.Intersect([EnvironmentTemplateSummaryListSchema, t.Unknown()]),
})

export const ListEnvironmentTemplatesInputSchema = t.Object(
  {
    maxResults: t.Optional(t.Intersect([MaxPageResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListEnvironmentTemplatesInput' },
)

export const EnvironmentSummarySchema = t.Object(
  {
    arn: t.Intersect([EnvironmentArnSchema, t.Unknown()]),
    componentRoleArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    deploymentStatus: t.Intersect([DeploymentStatusSchema, t.Unknown()]),
    deploymentStatusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    environmentAccountConnectionId: t.Optional(
      t.Intersect([EnvironmentAccountConnectionIdSchema, t.Unknown()]),
    ),
    environmentAccountId: t.Optional(t.Intersect([AwsAccountIdSchema, t.Unknown()])),
    lastDeploymentAttemptedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    lastDeploymentSucceededAt: t.Intersect([TimestampSchema, t.Unknown()]),
    name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    protonServiceRoleArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    provisioning: t.Optional(t.Intersect([ProvisioningSchema, t.Unknown()])),
    templateMajorVersion: t.Intersect([TemplateVersionPartSchema, t.Unknown()]),
    templateMinorVersion: t.Intersect([TemplateVersionPartSchema, t.Unknown()]),
    templateName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  {
    description:
      'Summary data of an Proton environment resource. An Proton environment is a set of resources shared across Proton services.',
  },
)

export const EnvironmentSummaryListSchema = t.Array(EnvironmentSummarySchema)

export const ListEnvironmentsOutputSchema = t.Object({
  environments: t.Intersect([EnvironmentSummaryListSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const EnvironmentTemplateFilterSchema = t.Object(
  {
    majorVersion: t.Intersect([TemplateVersionPartSchema, t.Unknown()]),
    templateName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { description: 'A search filter for environment templates.' },
)

export const EnvironmentTemplateFilterListSchema = t.Array(EnvironmentTemplateFilterSchema)

export const ListEnvironmentsInputSchema = t.Object(
  {
    environmentTemplates: t.Optional(
      t.Intersect([EnvironmentTemplateFilterListSchema, t.Unknown()]),
    ),
    maxResults: t.Optional(t.Intersect([MaxPageResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListEnvironmentsInput' },
)

export const RepositorySummarySchema = t.Object(
  {
    arn: t.Intersect([RepositoryArnSchema, t.Unknown()]),
    connectionArn: t.Intersect([ArnSchema, t.Unknown()]),
    name: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    provider: t.Intersect([RepositoryProviderSchema, t.Unknown()]),
  },
  {
    description:
      'Summary data of a linked repository—a repository that has been registered with Proton.',
  },
)

export const RepositorySummaryListSchema = t.Array(RepositorySummarySchema)

export const ListRepositoriesOutputSchema = t.Object({
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  repositories: t.Intersect([RepositorySummaryListSchema, t.Unknown()]),
})

export const ListRepositoriesInputSchema = t.Object(
  {
    maxResults: t.Optional(t.Intersect([MaxPageResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListRepositoriesInput' },
)

export const RepositorySyncDefinitionSchema = t.Object(
  {
    branch: t.Intersect([GitBranchNameSchema, t.Unknown()]),
    directory: t.Intersect([StringSchema, t.Unknown()]),
    parent: t.Intersect([StringSchema, t.Unknown()]),
    target: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'A repository sync definition.' },
)

export const RepositorySyncDefinitionListSchema = t.Array(RepositorySyncDefinitionSchema)

export const ListRepositorySyncDefinitionsOutputSchema = t.Object({
  nextToken: t.Optional(t.Intersect([EmptyNextTokenSchema, t.Unknown()])),
  syncDefinitions: t.Intersect([RepositorySyncDefinitionListSchema, t.Unknown()]),
})

export const ListRepositorySyncDefinitionsInputSchema = t.Object(
  {
    nextToken: t.Optional(t.Intersect([EmptyNextTokenSchema, t.Unknown()])),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    repositoryProvider: t.Intersect([RepositoryProviderSchema, t.Unknown()]),
    syncType: t.Intersect([SyncTypeSchema, t.Unknown()]),
  },
  { title: 'ListRepositorySyncDefinitionsInput' },
)

export const ListServiceInstanceOutputsOutputSchema = t.Object({
  nextToken: t.Optional(t.Intersect([EmptyNextTokenSchema, t.Unknown()])),
  outputs: t.Intersect([OutputsListSchema, t.Unknown()]),
})

export const ListServiceInstanceOutputsInputSchema = t.Object(
  {
    nextToken: t.Optional(t.Intersect([EmptyNextTokenSchema, t.Unknown()])),
    serviceInstanceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    serviceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { title: 'ListServiceInstanceOutputsInput' },
)

export const ListServiceInstanceProvisionedResourcesOutputSchema = t.Object({
  nextToken: t.Optional(t.Intersect([EmptyNextTokenSchema, t.Unknown()])),
  provisionedResources: t.Intersect([ProvisionedResourceListSchema, t.Unknown()]),
})

export const ListServiceInstanceProvisionedResourcesInputSchema = t.Object(
  {
    nextToken: t.Optional(t.Intersect([EmptyNextTokenSchema, t.Unknown()])),
    serviceInstanceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    serviceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { title: 'ListServiceInstanceProvisionedResourcesInput' },
)

export const ServiceInstanceSummarySchema = t.Object(
  {
    arn: t.Intersect([ServiceInstanceArnSchema, t.Unknown()]),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    deploymentStatus: t.Intersect([DeploymentStatusSchema, t.Unknown()]),
    deploymentStatusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
    environmentName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    lastDeploymentAttemptedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    lastDeploymentSucceededAt: t.Intersect([TimestampSchema, t.Unknown()]),
    name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    serviceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    templateMajorVersion: t.Intersect([TemplateVersionPartSchema, t.Unknown()]),
    templateMinorVersion: t.Intersect([TemplateVersionPartSchema, t.Unknown()]),
    templateName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { description: 'Summary data of an Proton service instance resource.' },
)

export const ServiceInstanceSummaryListSchema = t.Array(ServiceInstanceSummarySchema)

export const ListServiceInstancesOutputSchema = t.Object({
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  serviceInstances: t.Intersect([ServiceInstanceSummaryListSchema, t.Unknown()]),
})

export const ListServiceInstancesFilterBySchema = t.UnionEnum(
  [
    'name',
    'deploymentStatus',
    'templateName',
    'serviceName',
    'deployedTemplateVersionStatus',
    'environmentName',
    'lastDeploymentAttemptedAtBefore',
    'lastDeploymentAttemptedAtAfter',
    'createdAtBefore',
    'createdAtAfter',
  ],
  { default: undefined },
)

export const ListServiceInstancesFilterValueSchema = t.String()

export const ListServiceInstancesFilterSchema = t.Object(
  {
    key: t.Optional(t.Intersect([ListServiceInstancesFilterBySchema, t.Unknown()])),
    value: t.Optional(t.Intersect([ListServiceInstancesFilterValueSchema, t.Unknown()])),
  },
  {
    description:
      'A filtering criterion to scope down the result list of the <a>ListServiceInstances</a> action.',
  },
)

export const ListServiceInstancesFilterListSchema = t.Array(ListServiceInstancesFilterSchema)

export const ListServiceInstancesSortBySchema = t.UnionEnum(
  [
    'name',
    'deploymentStatus',
    'templateName',
    'serviceName',
    'environmentName',
    'lastDeploymentAttemptedAt',
    'createdAt',
  ],
  { default: undefined },
)

export const SortOrderSchema = t.UnionEnum(['ASCENDING', 'DESCENDING'], { default: undefined })

export const ListServiceInstancesInputSchema = t.Object(
  {
    filters: t.Optional(t.Intersect([ListServiceInstancesFilterListSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxPageResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    serviceName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    sortBy: t.Optional(t.Intersect([ListServiceInstancesSortBySchema, t.Unknown()])),
    sortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
  },
  { title: 'ListServiceInstancesInput' },
)

export const ListServicePipelineOutputsOutputSchema = t.Object({
  nextToken: t.Optional(t.Intersect([EmptyNextTokenSchema, t.Unknown()])),
  outputs: t.Intersect([OutputsListSchema, t.Unknown()]),
})

export const ListServicePipelineOutputsInputSchema = t.Object(
  {
    nextToken: t.Optional(t.Intersect([EmptyNextTokenSchema, t.Unknown()])),
    serviceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { title: 'ListServicePipelineOutputsInput' },
)

export const ListServicePipelineProvisionedResourcesOutputSchema = t.Object({
  nextToken: t.Optional(t.Intersect([EmptyNextTokenSchema, t.Unknown()])),
  provisionedResources: t.Intersect([ProvisionedResourceListSchema, t.Unknown()]),
})

export const ListServicePipelineProvisionedResourcesInputSchema = t.Object(
  {
    nextToken: t.Optional(t.Intersect([EmptyNextTokenSchema, t.Unknown()])),
    serviceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { title: 'ListServicePipelineProvisionedResourcesInput' },
)

export const ServiceTemplateVersionSummarySchema = t.Object(
  {
    arn: t.Intersect([ServiceTemplateVersionArnSchema, t.Unknown()]),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    lastModifiedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    majorVersion: t.Intersect([TemplateVersionPartSchema, t.Unknown()]),
    minorVersion: t.Intersect([TemplateVersionPartSchema, t.Unknown()]),
    recommendedMinorVersion: t.Optional(t.Intersect([TemplateVersionPartSchema, t.Unknown()])),
    status: t.Intersect([TemplateVersionStatusSchema, t.Unknown()]),
    statusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
    templateName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { description: 'Summary data of an Proton service template version resource.' },
)

export const ServiceTemplateVersionSummaryListSchema = t.Array(ServiceTemplateVersionSummarySchema)

export const ListServiceTemplateVersionsOutputSchema = t.Object({
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  templateVersions: t.Intersect([ServiceTemplateVersionSummaryListSchema, t.Unknown()]),
})

export const ListServiceTemplateVersionsInputSchema = t.Object(
  {
    majorVersion: t.Optional(t.Intersect([TemplateVersionPartSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxPageResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    templateName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { title: 'ListServiceTemplateVersionsInput' },
)

export const ServiceTemplateSummarySchema = t.Object(
  {
    arn: t.Intersect([ServiceTemplateArnSchema, t.Unknown()]),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    displayName: t.Optional(t.Intersect([DisplayNameSchema, t.Unknown()])),
    lastModifiedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    pipelineProvisioning: t.Optional(t.Intersect([ProvisioningSchema, t.Unknown()])),
    recommendedVersion: t.Optional(t.Intersect([FullTemplateVersionNumberSchema, t.Unknown()])),
  },
  { description: 'Summary data of an Proton service template resource.' },
)

export const ServiceTemplateSummaryListSchema = t.Array(ServiceTemplateSummarySchema)

export const ListServiceTemplatesOutputSchema = t.Object({
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  templates: t.Intersect([ServiceTemplateSummaryListSchema, t.Unknown()]),
})

export const ListServiceTemplatesInputSchema = t.Object(
  {
    maxResults: t.Optional(t.Intersect([MaxPageResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListServiceTemplatesInput' },
)

export const ServiceSummarySchema = t.Object(
  {
    arn: t.Intersect([ServiceArnSchema, t.Unknown()]),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    lastModifiedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    status: t.Intersect([ServiceStatusSchema, t.Unknown()]),
    statusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
    templateName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { description: 'Summary data of an Proton service resource.' },
)

export const ServiceSummaryListSchema = t.Array(ServiceSummarySchema)

export const ListServicesOutputSchema = t.Object({
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  services: t.Intersect([ServiceSummaryListSchema, t.Unknown()]),
})

export const ListServicesInputSchema = t.Object(
  {
    maxResults: t.Optional(t.Intersect([MaxPageResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListServicesInput' },
)

export const ListTagsForResourceOutputSchema = t.Object({
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  tags: t.Intersect([TagListSchema, t.Unknown()]),
})

export const ListTagsForResourceInputSchema = t.Object(
  {
    maxResults: t.Optional(t.Intersect([MaxPageResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    resourceArn: t.Intersect([ArnSchema, t.Unknown()]),
  },
  { title: 'ListTagsForResourceInput' },
)

export const NotifyResourceDeploymentStatusChangeOutputSchema = t.Object({})

export const DeploymentIdSchema = t.String({
  pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
})

export const NotifyResourceDeploymentStatusChangeInputOutputsListSchema = t.Array(OutputSchema, {
  minItems: 0,
  maxItems: 50,
})

export const ResourceDeploymentStatusSchema = t.UnionEnum(['IN_PROGRESS', 'FAILED', 'SUCCEEDED'], {
  description: 'The state that a PR-based deployment can be updated to.',
  default: undefined,
})

export const NotifyResourceDeploymentStatusChangeInputStatusMessageStringSchema = t.String({
  minLength: 0,
  maxLength: 5000,
})

export const NotifyResourceDeploymentStatusChangeInputSchema = t.Object(
  {
    deploymentId: t.Optional(t.Intersect([DeploymentIdSchema, t.Unknown()])),
    outputs: t.Optional(
      t.Intersect([NotifyResourceDeploymentStatusChangeInputOutputsListSchema, t.Unknown()]),
    ),
    resourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    status: t.Optional(t.Intersect([ResourceDeploymentStatusSchema, t.Unknown()])),
    statusMessage: t.Optional(
      t.Intersect([
        NotifyResourceDeploymentStatusChangeInputStatusMessageStringSchema,
        t.Unknown(),
      ]),
    ),
  },
  { title: 'NotifyResourceDeploymentStatusChangeInput' },
)

export const RejectEnvironmentAccountConnectionOutputSchema = t.Object({
  environmentAccountConnection: t.Intersect([EnvironmentAccountConnectionSchema, t.Unknown()]),
})

export const RejectEnvironmentAccountConnectionInputSchema = t.Object(
  { id: t.Intersect([EnvironmentAccountConnectionIdSchema, t.Unknown()]) },
  { title: 'RejectEnvironmentAccountConnectionInput' },
)

export const TagResourceOutputSchema = t.Object({})

export const TagResourceInputSchema = t.Object(
  {
    resourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceInput' },
)

export const UntagResourceOutputSchema = t.Object({})

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 0, maxItems: 50 })

export const UntagResourceInputSchema = t.Object(
  {
    resourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    tagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceInput' },
)

export const UpdateAccountSettingsOutputSchema = t.Object({
  accountSettings: t.Intersect([AccountSettingsSchema, t.Unknown()]),
})

export const BooleanSchema = t.Boolean()

export const UpdateAccountSettingsInputSchema = t.Object(
  {
    deletePipelineProvisioningRepository: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    pipelineCodebuildRoleArn: t.Optional(t.Intersect([RoleArnOrEmptyStringSchema, t.Unknown()])),
    pipelineProvisioningRepository: t.Optional(
      t.Intersect([RepositoryBranchInputSchema, t.Unknown()]),
    ),
    pipelineServiceRoleArn: t.Optional(t.Intersect([RoleArnOrEmptyStringSchema, t.Unknown()])),
  },
  { title: 'UpdateAccountSettingsInput' },
)

export const UpdateComponentOutputSchema = t.Object({
  component: t.Intersect([ComponentSchema, t.Unknown()]),
})

export const ComponentDeploymentUpdateTypeSchema = t.UnionEnum(['NONE', 'CURRENT_VERSION'], {
  default: undefined,
})

export const ResourceNameOrEmptySchema = t.String({
  pattern: '(^$)|^[0-9A-Za-z]+[0-9A-Za-z_\\-]*$',
  minLength: 0,
  maxLength: 100,
})

export const UpdateComponentInputSchema = t.Object(
  {
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    deploymentType: t.Intersect([ComponentDeploymentUpdateTypeSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    serviceInstanceName: t.Optional(t.Intersect([ResourceNameOrEmptySchema, t.Unknown()])),
    serviceName: t.Optional(t.Intersect([ResourceNameOrEmptySchema, t.Unknown()])),
    serviceSpec: t.Optional(t.Intersect([SpecContentsSchema, t.Unknown()])),
    templateFile: t.Optional(t.Intersect([TemplateFileContentsSchema, t.Unknown()])),
  },
  { title: 'UpdateComponentInput' },
)

export const UpdateEnvironmentOutputSchema = t.Object({
  environment: t.Intersect([EnvironmentSchema, t.Unknown()]),
})

export const DeploymentUpdateTypeSchema = t.UnionEnum(
  ['NONE', 'CURRENT_VERSION', 'MINOR_VERSION', 'MAJOR_VERSION'],
  { default: undefined },
)

export const UpdateEnvironmentInputSchema = t.Object(
  {
    codebuildRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    componentRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    deploymentType: t.Intersect([DeploymentUpdateTypeSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    environmentAccountConnectionId: t.Optional(
      t.Intersect([EnvironmentAccountConnectionIdSchema, t.Unknown()]),
    ),
    name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    protonServiceRoleArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    provisioningRepository: t.Optional(t.Intersect([RepositoryBranchInputSchema, t.Unknown()])),
    spec: t.Optional(t.Intersect([SpecContentsSchema, t.Unknown()])),
    templateMajorVersion: t.Optional(t.Intersect([TemplateVersionPartSchema, t.Unknown()])),
    templateMinorVersion: t.Optional(t.Intersect([TemplateVersionPartSchema, t.Unknown()])),
  },
  { title: 'UpdateEnvironmentInput' },
)

export const UpdateEnvironmentAccountConnectionOutputSchema = t.Object({
  environmentAccountConnection: t.Intersect([EnvironmentAccountConnectionSchema, t.Unknown()]),
})

export const UpdateEnvironmentAccountConnectionInputSchema = t.Object(
  {
    codebuildRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    componentRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    id: t.Intersect([EnvironmentAccountConnectionIdSchema, t.Unknown()]),
    roleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  },
  { title: 'UpdateEnvironmentAccountConnectionInput' },
)

export const UpdateEnvironmentTemplateOutputSchema = t.Object({
  environmentTemplate: t.Intersect([EnvironmentTemplateSchema, t.Unknown()]),
})

export const UpdateEnvironmentTemplateInputSchema = t.Object(
  {
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    displayName: t.Optional(t.Intersect([DisplayNameSchema, t.Unknown()])),
    name: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { title: 'UpdateEnvironmentTemplateInput' },
)

export const UpdateEnvironmentTemplateVersionOutputSchema = t.Object({
  environmentTemplateVersion: t.Intersect([EnvironmentTemplateVersionSchema, t.Unknown()]),
})

export const UpdateEnvironmentTemplateVersionInputSchema = t.Object(
  {
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    majorVersion: t.Intersect([TemplateVersionPartSchema, t.Unknown()]),
    minorVersion: t.Intersect([TemplateVersionPartSchema, t.Unknown()]),
    status: t.Optional(t.Intersect([TemplateVersionStatusSchema, t.Unknown()])),
    templateName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { title: 'UpdateEnvironmentTemplateVersionInput' },
)

export const UpdateServiceOutputSchema = t.Object({
  service: t.Intersect([ServiceSchema, t.Unknown()]),
})

export const UpdateServiceInputSchema = t.Object(
  {
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    spec: t.Optional(t.Intersect([SpecContentsSchema, t.Unknown()])),
  },
  { title: 'UpdateServiceInput' },
)

export const UpdateServiceInstanceOutputSchema = t.Object({
  serviceInstance: t.Intersect([ServiceInstanceSchema, t.Unknown()]),
})

export const UpdateServiceInstanceInputSchema = t.Object(
  {
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    deploymentType: t.Intersect([DeploymentUpdateTypeSchema, t.Unknown()]),
    name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    serviceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    spec: t.Optional(t.Intersect([SpecContentsSchema, t.Unknown()])),
    templateMajorVersion: t.Optional(t.Intersect([TemplateVersionPartSchema, t.Unknown()])),
    templateMinorVersion: t.Optional(t.Intersect([TemplateVersionPartSchema, t.Unknown()])),
  },
  { title: 'UpdateServiceInstanceInput' },
)

export const UpdateServicePipelineOutputSchema = t.Object({
  pipeline: t.Intersect([ServicePipelineSchema, t.Unknown()]),
})

export const UpdateServicePipelineInputSchema = t.Object(
  {
    deploymentType: t.Intersect([DeploymentUpdateTypeSchema, t.Unknown()]),
    serviceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    spec: t.Intersect([SpecContentsSchema, t.Unknown()]),
    templateMajorVersion: t.Optional(t.Intersect([TemplateVersionPartSchema, t.Unknown()])),
    templateMinorVersion: t.Optional(t.Intersect([TemplateVersionPartSchema, t.Unknown()])),
  },
  { title: 'UpdateServicePipelineInput' },
)

export const UpdateServiceSyncBlockerOutputSchema = t.Object({
  serviceInstanceName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
  serviceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  serviceSyncBlocker: t.Intersect([SyncBlockerSchema, t.Unknown()]),
})

export const UpdateServiceSyncBlockerInputSchema = t.Object(
  {
    id: t.Intersect([StringSchema, t.Unknown()]),
    resolvedReason: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'UpdateServiceSyncBlockerInput' },
)

export const UpdateServiceSyncConfigOutputSchema = t.Object({
  serviceSyncConfig: t.Optional(t.Intersect([ServiceSyncConfigSchema, t.Unknown()])),
})

export const UpdateServiceSyncConfigInputSchema = t.Object(
  {
    branch: t.Intersect([GitBranchNameSchema, t.Unknown()]),
    filePath: t.Intersect([OpsFilePathSchema, t.Unknown()]),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    repositoryProvider: t.Intersect([RepositoryProviderSchema, t.Unknown()]),
    serviceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { title: 'UpdateServiceSyncConfigInput' },
)

export const UpdateServiceTemplateOutputSchema = t.Object({
  serviceTemplate: t.Intersect([ServiceTemplateSchema, t.Unknown()]),
})

export const UpdateServiceTemplateInputSchema = t.Object(
  {
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    displayName: t.Optional(t.Intersect([DisplayNameSchema, t.Unknown()])),
    name: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { title: 'UpdateServiceTemplateInput' },
)

export const UpdateServiceTemplateVersionOutputSchema = t.Object({
  serviceTemplateVersion: t.Intersect([ServiceTemplateVersionSchema, t.Unknown()]),
})

export const UpdateServiceTemplateVersionInputSchema = t.Object(
  {
    compatibleEnvironmentTemplates: t.Optional(
      t.Intersect([CompatibleEnvironmentTemplateInputListSchema, t.Unknown()]),
    ),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    majorVersion: t.Intersect([TemplateVersionPartSchema, t.Unknown()]),
    minorVersion: t.Intersect([TemplateVersionPartSchema, t.Unknown()]),
    status: t.Optional(t.Intersect([TemplateVersionStatusSchema, t.Unknown()])),
    supportedComponentSources: t.Optional(
      t.Intersect([ServiceTemplateSupportedComponentSourceInputListSchema, t.Unknown()]),
    ),
    templateName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { title: 'UpdateServiceTemplateVersionInput' },
)

export const UpdateTemplateSyncConfigOutputSchema = t.Object({
  templateSyncConfig: t.Optional(t.Intersect([TemplateSyncConfigSchema, t.Unknown()])),
})

export const UpdateTemplateSyncConfigInputSchema = t.Object(
  {
    branch: t.Intersect([GitBranchNameSchema, t.Unknown()]),
    repositoryName: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    repositoryProvider: t.Intersect([RepositoryProviderSchema, t.Unknown()]),
    subdirectory: t.Optional(t.Intersect([SubdirectorySchema, t.Unknown()])),
    templateName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    templateType: t.Intersect([TemplateTypeSchema, t.Unknown()]),
  },
  { title: 'UpdateTemplateSyncConfigInput' },
)
