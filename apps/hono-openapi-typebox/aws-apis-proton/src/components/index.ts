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

export const EnvironmentAccountConnectionArnSchema = Type.String({
  ref: 'EnvironmentAccountConnectionArn',
})

export type EnvironmentAccountConnectionArn = Static<typeof EnvironmentAccountConnectionArnSchema>

export const RoleArnSchema = Type.String({
  ref: 'RoleArn',
  pattern:
    '^arn:(aws|aws-cn|aws-us-gov):iam::\\d{12}:role/([\\w+=,.@-]{1,512}[/:])*([\\w+=,.@-]{1,64})$',
  minLength: 1,
  maxLength: 2048,
})

export type RoleArn = Static<typeof RoleArnSchema>

export const AwsAccountIdSchema = Type.String({ ref: 'AwsAccountId', pattern: '^\\d{12}$' })

export type AwsAccountId = Static<typeof AwsAccountIdSchema>

export const ResourceNameSchema = Type.String({
  ref: 'ResourceName',
  pattern: '^[0-9A-Za-z]+[0-9A-Za-z_\\-]*$',
  minLength: 1,
  maxLength: 100,
})

export type ResourceName = Static<typeof ResourceNameSchema>

export const EnvironmentAccountConnectionIdSchema = Type.String({
  ref: 'EnvironmentAccountConnectionId',
  pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
})

export type EnvironmentAccountConnectionId = Static<typeof EnvironmentAccountConnectionIdSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const ArnSchema = Type.String({
  ref: 'Arn',
  pattern:
    '^arn:(aws|aws-cn|aws-us-gov):[a-zA-Z0-9-]+:[a-zA-Z0-9-]*:\\d{12}:([\\w+=,.@-]+[/:])*[\\w+=,.@-]+$',
  minLength: 1,
  maxLength: 200,
})

export type Arn = Static<typeof ArnSchema>

export const EnvironmentAccountConnectionStatusSchema = Type.Union(
  [Type.Literal('PENDING'), Type.Literal('CONNECTED'), Type.Literal('REJECTED')],
  { ref: 'EnvironmentAccountConnectionStatus' },
)

export type EnvironmentAccountConnectionStatus = Static<
  typeof EnvironmentAccountConnectionStatusSchema
>

export const EnvironmentAccountConnectionSchema = Type.Object(
  {
    arn: Type.Intersect([
      EnvironmentAccountConnectionArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the environment account connection.',
      }),
    ]),
    codebuildRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of an IAM service role in the environment account. Proton uses this role to provision infrastructure resources using CodeBuild-based provisioning in the associated environment account.',
        }),
      ]),
    ),
    componentRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the IAM service role that Proton uses when provisioning directly defined components in the associated environment account. It determines the scope of infrastructure that a component can provision in the account.</p> <p>The environment account connection must have a <code>componentRoleArn</code> to allow directly defined components to be associated with any environments running in the account.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
        }),
      ]),
    ),
    environmentAccountId: Type.Intersect([
      AwsAccountIdSchema,
      Type.Any({
        description:
          "The environment account that's connected to the environment account connection.",
      }),
    ]),
    environmentName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          "The name of the environment that's associated with the environment account connection.",
      }),
    ]),
    id: Type.Intersect([
      EnvironmentAccountConnectionIdSchema,
      Type.Any({ description: 'The ID of the environment account connection.' }),
    ]),
    lastModifiedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The time when the environment account connection was last modified.',
      }),
    ]),
    managementAccountId: Type.Intersect([
      AwsAccountIdSchema,
      Type.Any({
        description:
          "The ID of the management account that's connected to the environment account connection.",
      }),
    ]),
    requestedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The time when the environment account connection request was made.',
      }),
    ]),
    roleArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          "The IAM service role that's associated with the environment account connection.",
      }),
    ]),
    status: Type.Intersect([
      EnvironmentAccountConnectionStatusSchema,
      Type.Any({ description: 'The status of the environment account connection.' }),
    ]),
  },
  {
    ref: 'EnvironmentAccountConnection',
    description: 'Detailed data of an Proton environment account connection resource.',
  },
)

export type EnvironmentAccountConnection = Static<typeof EnvironmentAccountConnectionSchema>

export const AcceptEnvironmentAccountConnectionOutputSchema = Type.Object(
  {
    environmentAccountConnection: Type.Intersect([
      EnvironmentAccountConnectionSchema,
      Type.Any({
        description: "The environment account connection data that's returned by Proton.",
      }),
    ]),
  },
  { ref: 'AcceptEnvironmentAccountConnectionOutput' },
)

export type AcceptEnvironmentAccountConnectionOutput = Static<
  typeof AcceptEnvironmentAccountConnectionOutputSchema
>

export const AcceptEnvironmentAccountConnectionInputSchema = Type.Object(
  {
    id: Type.Intersect([
      EnvironmentAccountConnectionIdSchema,
      Type.Any({ description: 'The ID of the environment account connection.' }),
    ]),
  },
  { ref: 'AcceptEnvironmentAccountConnectionInput' },
)

export type AcceptEnvironmentAccountConnectionInput = Static<
  typeof AcceptEnvironmentAccountConnectionInputSchema
>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const ComponentArnSchema = Type.String({ ref: 'ComponentArn' })

export type ComponentArn = Static<typeof ComponentArnSchema>

export const DeploymentStatusSchema = Type.Union(
  [
    Type.Literal('IN_PROGRESS'),
    Type.Literal('FAILED'),
    Type.Literal('SUCCEEDED'),
    Type.Literal('DELETE_IN_PROGRESS'),
    Type.Literal('DELETE_FAILED'),
    Type.Literal('DELETE_COMPLETE'),
    Type.Literal('CANCELLING'),
    Type.Literal('CANCELLED'),
  ],
  { ref: 'DeploymentStatus' },
)

export type DeploymentStatus = Static<typeof DeploymentStatusSchema>

export const StatusMessageSchema = Type.String({ ref: 'StatusMessage' })

export type StatusMessage = Static<typeof StatusMessageSchema>

export const DescriptionSchema = Type.String({ ref: 'Description', minLength: 0, maxLength: 500 })

export type Description = Static<typeof DescriptionSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const SpecContentsSchema = Type.String({
  ref: 'SpecContents',
  minLength: 1,
  maxLength: 51200,
})

export type SpecContents = Static<typeof SpecContentsSchema>

export const ComponentSchema = Type.Object(
  {
    arn: Type.Intersect([
      ComponentArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the component.' }),
    ]),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the component was created.' }),
    ]),
    deploymentStatus: Type.Intersect([
      DeploymentStatusSchema,
      Type.Any({ description: 'The component deployment status.' }),
    ]),
    deploymentStatusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({ description: 'The message associated with the component deployment status.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the component.' }),
      ]),
    ),
    environmentName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description: 'The name of the Proton environment that this component is associated with.',
      }),
    ]),
    lastClientRequestToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The last token the client requested.' }),
      ]),
    ),
    lastDeploymentAttemptedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The time when a deployment of the component was last attempted.',
        }),
      ]),
    ),
    lastDeploymentSucceededAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time when the component was last deployed successfully.' }),
      ]),
    ),
    lastModifiedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the component was last modified.' }),
    ]),
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the component.' }),
    ]),
    serviceInstanceName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            'The name of the service instance that this component is attached to. Provided when a component is attached to a service instance.',
        }),
      ]),
    ),
    serviceName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            'The name of the service that <code>serviceInstanceName</code> is associated with. Provided when a component is attached to a service instance.',
        }),
      ]),
    ),
    serviceSpec: Type.Optional(
      Type.Intersect([
        SpecContentsSchema,
        Type.Any({
          description:
            'The service spec that the component uses to access service inputs. Provided when a component is attached to a service instance.',
        }),
      ]),
    ),
  },
  {
    ref: 'Component',
    description:
      '<p>Detailed data of an Proton component resource.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
  },
)

export type Component = Static<typeof ComponentSchema>

export const CancelComponentDeploymentOutputSchema = Type.Object(
  {
    component: Type.Intersect([
      ComponentSchema,
      Type.Any({
        description:
          'The detailed data of the component with the deployment that is being canceled.',
      }),
    ]),
  },
  { ref: 'CancelComponentDeploymentOutput' },
)

export type CancelComponentDeploymentOutput = Static<typeof CancelComponentDeploymentOutputSchema>

export const CancelComponentDeploymentInputSchema = Type.Object(
  {
    componentName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the component with the deployment to cancel.' }),
    ]),
  },
  { ref: 'CancelComponentDeploymentInput' },
)

export type CancelComponentDeploymentInput = Static<typeof CancelComponentDeploymentInputSchema>

export const EnvironmentArnSchema = Type.String({ ref: 'EnvironmentArn' })

export type EnvironmentArn = Static<typeof EnvironmentArnSchema>

export const ProvisioningSchema = Type.Literal('CUSTOMER_MANAGED', { ref: 'Provisioning' })

export type Provisioning = Static<typeof ProvisioningSchema>

export const RepositoryArnSchema = Type.String({ ref: 'RepositoryArn' })

export type RepositoryArn = Static<typeof RepositoryArnSchema>

export const GitBranchNameSchema = Type.String({
  ref: 'GitBranchName',
  minLength: 1,
  maxLength: 200,
})

export type GitBranchName = Static<typeof GitBranchNameSchema>

export const RepositoryNameSchema = Type.String({
  ref: 'RepositoryName',
  pattern: '[A-Za-z0-9_.-].*/[A-Za-z0-9_.-].*',
  minLength: 1,
  maxLength: 100,
})

export type RepositoryName = Static<typeof RepositoryNameSchema>

export const RepositoryProviderSchema = Type.Union(
  [Type.Literal('GITHUB'), Type.Literal('GITHUB_ENTERPRISE'), Type.Literal('BITBUCKET')],
  { ref: 'RepositoryProvider' },
)

export type RepositoryProvider = Static<typeof RepositoryProviderSchema>

export const RepositoryBranchSchema = Type.Object(
  {
    arn: Type.Intersect([
      RepositoryArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the linked repository.' }),
    ]),
    branch: Type.Intersect([
      GitBranchNameSchema,
      Type.Any({ description: 'The repository branch.' }),
    ]),
    name: Type.Intersect([RepositoryNameSchema, Type.Any({ description: 'The repository name.' })]),
    provider: Type.Intersect([
      RepositoryProviderSchema,
      Type.Any({ description: 'The repository provider.' }),
    ]),
  },
  { ref: 'RepositoryBranch', description: 'Detail data for a linked repository branch.' },
)

export type RepositoryBranch = Static<typeof RepositoryBranchSchema>

export const TemplateVersionPartSchema = Type.String({
  ref: 'TemplateVersionPart',
  pattern: '^(0|([1-9]{1}\\d*))$',
  minLength: 1,
  maxLength: 20,
})

export type TemplateVersionPart = Static<typeof TemplateVersionPartSchema>

export const EnvironmentSchema = Type.Object(
  {
    arn: Type.Intersect([
      EnvironmentArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the environment.' }),
    ]),
    codebuildRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the IAM service role that allows Proton to provision infrastructure using CodeBuild-based provisioning on your behalf.',
        }),
      ]),
    ),
    componentRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the IAM service role that Proton uses when provisioning directly defined components in this environment. It determines the scope of infrastructure that a component can provision.</p> <p>The environment must have a <code>componentRoleArn</code> to allow directly defined components to be associated with the environment.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
        }),
      ]),
    ),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the environment was created.' }),
    ]),
    deploymentStatus: Type.Intersect([
      DeploymentStatusSchema,
      Type.Any({ description: 'The environment deployment status.' }),
    ]),
    deploymentStatusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({ description: 'An environment deployment status message.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the environment.' }),
      ]),
    ),
    environmentAccountConnectionId: Type.Optional(
      Type.Intersect([
        EnvironmentAccountConnectionIdSchema,
        Type.Any({
          description:
            "The ID of the environment account connection that's used to provision infrastructure resources in an environment account.",
        }),
      ]),
    ),
    environmentAccountId: Type.Optional(
      Type.Intersect([
        AwsAccountIdSchema,
        Type.Any({
          description:
            'The ID of the environment account that the environment infrastructure resources are provisioned in.',
        }),
      ]),
    ),
    lastDeploymentAttemptedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The time when a deployment of the environment was last attempted.',
      }),
    ]),
    lastDeploymentSucceededAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the environment was last deployed successfully.' }),
    ]),
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the environment.' }),
    ]),
    protonServiceRoleArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Proton service role that allows Proton to make calls to other services on your behalf.',
        }),
      ]),
    ),
    provisioning: Type.Optional(
      Type.Intersect([
        ProvisioningSchema,
        Type.Any({
          description:
            'When included, indicates that the environment template is for customer provisioned and managed infrastructure.',
        }),
      ]),
    ),
    provisioningRepository: Type.Optional(
      Type.Intersect([
        RepositoryBranchSchema,
        Type.Any({
          description:
            'The linked repository that you use to host your rendered infrastructure templates for self-managed provisioning. A linked repository is a repository that has been registered with Proton. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/APIReference/API_CreateRepository.html">CreateRepository</a>.',
        }),
      ]),
    ),
    spec: Type.Optional(
      Type.Intersect([SpecContentsSchema, Type.Any({ description: 'The environment spec.' })]),
    ),
    templateMajorVersion: Type.Intersect([
      TemplateVersionPartSchema,
      Type.Any({ description: 'The major version of the environment template.' }),
    ]),
    templateMinorVersion: Type.Intersect([
      TemplateVersionPartSchema,
      Type.Any({ description: 'The minor version of the environment template.' }),
    ]),
    templateName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the environment template.' }),
    ]),
  },
  {
    ref: 'Environment',
    description:
      'Detailed data of an Proton environment resource. An Proton environment is a set of resources shared across Proton services.',
  },
)

export type Environment = Static<typeof EnvironmentSchema>

export const CancelEnvironmentDeploymentOutputSchema = Type.Object(
  {
    environment: Type.Intersect([
      EnvironmentSchema,
      Type.Any({ description: "The environment summary data that's returned by Proton." }),
    ]),
  },
  { ref: 'CancelEnvironmentDeploymentOutput' },
)

export type CancelEnvironmentDeploymentOutput = Static<
  typeof CancelEnvironmentDeploymentOutputSchema
>

export const CancelEnvironmentDeploymentInputSchema = Type.Object(
  {
    environmentName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the environment with the deployment to cancel.' }),
    ]),
  },
  { ref: 'CancelEnvironmentDeploymentInput' },
)

export type CancelEnvironmentDeploymentInput = Static<typeof CancelEnvironmentDeploymentInputSchema>

export const ServiceInstanceArnSchema = Type.String({ ref: 'ServiceInstanceArn' })

export type ServiceInstanceArn = Static<typeof ServiceInstanceArnSchema>

export const ServiceInstanceSchema = Type.Object(
  {
    arn: Type.Intersect([
      ServiceInstanceArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the service instance.' }),
    ]),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the service instance was created.' }),
    ]),
    deploymentStatus: Type.Intersect([
      DeploymentStatusSchema,
      Type.Any({ description: 'The service instance deployment status.' }),
    ]),
    deploymentStatusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({
          description: 'The message associated with the service instance deployment status.',
        }),
      ]),
    ),
    environmentName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description: 'The name of the environment that the service instance was deployed into.',
      }),
    ]),
    lastClientRequestToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The last client request token received.' }),
      ]),
    ),
    lastDeploymentAttemptedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The time when a deployment of the service instance was last attempted.',
      }),
    ]),
    lastDeploymentSucceededAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The time when the service instance was last deployed successfully.',
      }),
    ]),
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service instance.' }),
    ]),
    serviceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service that the service instance belongs to.' }),
    ]),
    spec: Type.Optional(
      Type.Intersect([
        SpecContentsSchema,
        Type.Any({ description: 'The service spec that was used to create the service instance.' }),
      ]),
    ),
    templateMajorVersion: Type.Intersect([
      TemplateVersionPartSchema,
      Type.Any({
        description:
          'The major version of the service template that was used to create the service instance.',
      }),
    ]),
    templateMinorVersion: Type.Intersect([
      TemplateVersionPartSchema,
      Type.Any({
        description:
          'The minor version of the service template that was used to create the service instance.',
      }),
    ]),
    templateName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          'The name of the service template that was used to create the service instance.',
      }),
    ]),
  },
  { ref: 'ServiceInstance', description: 'Detailed data of an Proton service instance resource.' },
)

export type ServiceInstance = Static<typeof ServiceInstanceSchema>

export const CancelServiceInstanceDeploymentOutputSchema = Type.Object(
  {
    serviceInstance: Type.Intersect([
      ServiceInstanceSchema,
      Type.Any({ description: "The service instance summary data that's returned by Proton." }),
    ]),
  },
  { ref: 'CancelServiceInstanceDeploymentOutput' },
)

export type CancelServiceInstanceDeploymentOutput = Static<
  typeof CancelServiceInstanceDeploymentOutputSchema
>

export const CancelServiceInstanceDeploymentInputSchema = Type.Object(
  {
    serviceInstanceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service instance with the deployment to cancel.' }),
    ]),
    serviceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description: 'The name of the service with the service instance deployment to cancel.',
      }),
    ]),
  },
  { ref: 'CancelServiceInstanceDeploymentInput' },
)

export type CancelServiceInstanceDeploymentInput = Static<
  typeof CancelServiceInstanceDeploymentInputSchema
>

export const ServicePipelineSchema = Type.Object(
  {
    arn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the service pipeline.' }),
    ]),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the service pipeline was created.' }),
    ]),
    deploymentStatus: Type.Intersect([
      DeploymentStatusSchema,
      Type.Any({ description: 'The deployment status of the service pipeline.' }),
    ]),
    deploymentStatusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({ description: 'A service pipeline deployment status message.' }),
      ]),
    ),
    lastDeploymentAttemptedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The time when a deployment of the service pipeline was last attempted.',
      }),
    ]),
    lastDeploymentSucceededAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The time when the service pipeline was last deployed successfully.',
      }),
    ]),
    spec: Type.Optional(
      Type.Intersect([
        SpecContentsSchema,
        Type.Any({ description: 'The service spec that was used to create the service pipeline.' }),
      ]),
    ),
    templateMajorVersion: Type.Intersect([
      TemplateVersionPartSchema,
      Type.Any({
        description:
          'The major version of the service template that was used to create the service pipeline.',
      }),
    ]),
    templateMinorVersion: Type.Intersect([
      TemplateVersionPartSchema,
      Type.Any({
        description:
          'The minor version of the service template that was used to create the service pipeline.',
      }),
    ]),
    templateName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          'The name of the service template that was used to create the service pipeline.',
      }),
    ]),
  },
  {
    ref: 'ServicePipeline',
    description: 'Detailed data of an Proton service instance pipeline resource.',
  },
)

export type ServicePipeline = Static<typeof ServicePipelineSchema>

export const CancelServicePipelineDeploymentOutputSchema = Type.Object(
  {
    pipeline: Type.Intersect([
      ServicePipelineSchema,
      Type.Any({ description: "The service pipeline detail data that's returned by Proton." }),
    ]),
  },
  { ref: 'CancelServicePipelineDeploymentOutput' },
)

export type CancelServicePipelineDeploymentOutput = Static<
  typeof CancelServicePipelineDeploymentOutputSchema
>

export const CancelServicePipelineDeploymentInputSchema = Type.Object(
  {
    serviceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description: 'The name of the service with the service pipeline deployment to cancel.',
      }),
    ]),
  },
  { ref: 'CancelServicePipelineDeploymentInput' },
)

export type CancelServicePipelineDeploymentInput = Static<
  typeof CancelServicePipelineDeploymentInputSchema
>

export const CreateComponentOutputSchema = Type.Object(
  {
    component: Type.Intersect([
      ComponentSchema,
      Type.Any({ description: 'The detailed data of the created component.' }),
    ]),
  },
  { ref: 'CreateComponentOutput' },
)

export type CreateComponentOutput = Static<typeof CreateComponentOutputSchema>

export const ClientTokenSchema = Type.String({
  ref: 'ClientToken',
  pattern: '^[!-~]*$',
  minLength: 0,
  maxLength: 64,
})

export type ClientToken = Static<typeof ClientTokenSchema>

export const TemplateManifestContentsSchema = Type.String({
  ref: 'TemplateManifestContents',
  minLength: 1,
  maxLength: 1024,
})

export type TemplateManifestContents = Static<typeof TemplateManifestContentsSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    key: Type.Intersect([TagKeySchema, Type.Any({ description: 'The key of the resource tag.' })]),
    value: Type.Intersect([
      TagValueSchema,
      Type.Any({ description: 'The value of the resource tag.' }),
    ]),
  },
  { ref: 'Tag', description: 'A description of a resource tag.' },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', minItems: 0, maxItems: 50 })

export type TagList = Static<typeof TagListSchema>

export const TemplateFileContentsSchema = Type.String({
  ref: 'TemplateFileContents',
  minLength: 1,
  maxLength: 51200,
})

export type TemplateFileContents = Static<typeof TemplateFileContentsSchema>

export const CreateComponentInputSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({ description: 'The client token for the created component.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'An optional customer-provided description of the component.' }),
      ]),
    ),
    environmentName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            "The name of the Proton environment that you want to associate this component with. You must specify this when you don't specify <code>serviceInstanceName</code> and <code>serviceName</code>.",
        }),
      ]),
    ),
    manifest: Type.Intersect([
      TemplateManifestContentsSchema,
      Type.Any({
        description:
          'A path to a manifest file that lists the Infrastructure as Code (IaC) file, template language, and rendering engine for infrastructure that a custom component provisions.',
      }),
    ]),
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The customer-provided name of the component.' }),
    ]),
    serviceInstanceName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            "The name of the service instance that you want to attach this component to. If you don't specify this, the component isn't attached to any service instance. Specify both <code>serviceInstanceName</code> and <code>serviceName</code> or neither of them.",
        }),
      ]),
    ),
    serviceName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            "The name of the service that <code>serviceInstanceName</code> is associated with. If you don't specify this, the component isn't attached to any service instance. Specify both <code>serviceInstanceName</code> and <code>serviceName</code> or neither of them.",
        }),
      ]),
    ),
    serviceSpec: Type.Optional(
      Type.Intersect([
        SpecContentsSchema,
        Type.Any({
          description:
            'The service spec that you want the component to use to access service inputs. Set this only when you attach the component to a service instance.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>An optional list of metadata items that you can associate with the Proton component. A tag is a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
        }),
      ]),
    ),
    templateFile: Type.Intersect([
      TemplateFileContentsSchema,
      Type.Any({
        description:
          '<p>A path to the Infrastructure as Code (IaC) file describing infrastructure that a custom component provisions.</p> <note> <p>Components support a single IaC file, even if you use Terraform as your template language.</p> </note>',
      }),
    ]),
  },
  { ref: 'CreateComponentInput' },
)

export type CreateComponentInput = Static<typeof CreateComponentInputSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const CreateEnvironmentOutputSchema = Type.Object(
  {
    environment: Type.Intersect([
      EnvironmentSchema,
      Type.Any({ description: "The environment detail data that's returned by Proton." }),
    ]),
  },
  { ref: 'CreateEnvironmentOutput' },
)

export type CreateEnvironmentOutput = Static<typeof CreateEnvironmentOutputSchema>

export const RepositoryBranchInputSchema = Type.Object(
  {
    branch: Type.Intersect([
      GitBranchNameSchema,
      Type.Any({ description: 'The repository branch.' }),
    ]),
    name: Type.Intersect([RepositoryNameSchema, Type.Any({ description: 'The repository name.' })]),
    provider: Type.Intersect([
      RepositoryProviderSchema,
      Type.Any({ description: 'The repository provider.' }),
    ]),
  },
  {
    ref: 'RepositoryBranchInput',
    description: 'Detail input data for a linked repository branch.',
  },
)

export type RepositoryBranchInput = Static<typeof RepositoryBranchInputSchema>

export const CreateEnvironmentInputSchema = Type.Object(
  {
    codebuildRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the IAM service role that allows Proton to provision infrastructure using CodeBuild-based provisioning on your behalf.</p> <p>To use CodeBuild-based provisioning for the environment or for any service instance running in the environment, specify either the <code>environmentAccountConnectionId</code> or <code>codebuildRoleArn</code> parameter.</p>',
        }),
      ]),
    ),
    componentRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the IAM service role that Proton uses when provisioning directly defined components in this environment. It determines the scope of infrastructure that a component can provision.</p> <p>You must specify <code>componentRoleArn</code> to allow directly defined components to be associated with this environment.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description: "A description of the environment that's being created and deployed.",
        }),
      ]),
    ),
    environmentAccountConnectionId: Type.Optional(
      Type.Intersect([
        EnvironmentAccountConnectionIdSchema,
        Type.Any({
          description:
            '<p>The ID of the environment account connection that you provide if you\'re provisioning your environment infrastructure resources to an environment account. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-env-account-connections.html">Environment account connections</a> in the <i>Proton User guide</i>.</p> <p>To use Amazon Web Services-managed provisioning for the environment, specify either the <code>environmentAccountConnectionId</code> or <code>protonServiceRoleArn</code> parameter and omit the <code>provisioningRepository</code> parameter.</p>',
        }),
      ]),
    ),
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the environment.' }),
    ]),
    protonServiceRoleArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the Proton service role that allows Proton to make calls to other services on your behalf.</p> <p>To use Amazon Web Services-managed provisioning for the environment, specify either the <code>environmentAccountConnectionId</code> or <code>protonServiceRoleArn</code> parameter and omit the <code>provisioningRepository</code> parameter.</p>',
        }),
      ]),
    ),
    provisioningRepository: Type.Optional(
      Type.Intersect([
        RepositoryBranchInputSchema,
        Type.Any({
          description:
            '<p>The linked repository that you use to host your rendered infrastructure templates for self-managed provisioning. A linked repository is a repository that has been registered with Proton. For more information, see <a>CreateRepository</a>.</p> <p>To use self-managed provisioning for the environment, specify this parameter and omit the <code>environmentAccountConnectionId</code> and <code>protonServiceRoleArn</code> parameters.</p>',
        }),
      ]),
    ),
    spec: Type.Intersect([
      SpecContentsSchema,
      Type.Any({
        description:
          'A YAML formatted string that provides inputs as defined in the environment template bundle schema file. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-environments.html">Environments</a> in the <i>Proton User Guide</i>.',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>An optional list of metadata items that you can associate with the Proton environment. A tag is a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
        }),
      ]),
    ),
    templateMajorVersion: Type.Intersect([
      TemplateVersionPartSchema,
      Type.Any({ description: 'The major version of the environment template.' }),
    ]),
    templateMinorVersion: Type.Optional(
      Type.Intersect([
        TemplateVersionPartSchema,
        Type.Any({ description: 'The minor version of the environment template.' }),
      ]),
    ),
    templateName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          'The name of the environment template. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-templates.html">Environment Templates</a> in the <i>Proton User Guide</i>.',
      }),
    ]),
  },
  { ref: 'CreateEnvironmentInput' },
)

export type CreateEnvironmentInput = Static<typeof CreateEnvironmentInputSchema>

export const CreateEnvironmentAccountConnectionOutputSchema = Type.Object(
  {
    environmentAccountConnection: Type.Intersect([
      EnvironmentAccountConnectionSchema,
      Type.Any({
        description: "The environment account connection detail data that's returned by Proton.",
      }),
    ]),
  },
  { ref: 'CreateEnvironmentAccountConnectionOutput' },
)

export type CreateEnvironmentAccountConnectionOutput = Static<
  typeof CreateEnvironmentAccountConnectionOutputSchema
>

export const CreateEnvironmentAccountConnectionInputSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            'When included, if two identical requests are made with the same client token, Proton returns the environment account connection that the first request created.',
        }),
      ]),
    ),
    codebuildRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of an IAM service role in the environment account. Proton uses this role to provision infrastructure resources using CodeBuild-based provisioning in the associated environment account.',
        }),
      ]),
    ),
    componentRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the IAM service role that Proton uses when provisioning directly defined components in the associated environment account. It determines the scope of infrastructure that a component can provision in the account.</p> <p>You must specify <code>componentRoleArn</code> to allow directly defined components to be associated with any environments running in this account.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
        }),
      ]),
    ),
    environmentName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          "The name of the Proton environment that's created in the associated management account.",
      }),
    ]),
    managementAccountId: Type.Intersect([
      AwsAccountIdSchema,
      Type.Any({
        description:
          'The ID of the management account that accepts or rejects the environment account connection. You create and manage the Proton environment in this account. If the management account accepts the environment account connection, Proton can use the associated IAM role to provision environment infrastructure resources in the associated environment account.',
      }),
    ]),
    roleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            "The Amazon Resource Name (ARN) of the IAM service role that's created in the environment account. Proton uses this role to provision infrastructure resources in the associated environment account.",
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>An optional list of metadata items that you can associate with the Proton environment account connection. A tag is a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateEnvironmentAccountConnectionInput' },
)

export type CreateEnvironmentAccountConnectionInput = Static<
  typeof CreateEnvironmentAccountConnectionInputSchema
>

export const EnvironmentTemplateArnSchema = Type.String({ ref: 'EnvironmentTemplateArn' })

export type EnvironmentTemplateArn = Static<typeof EnvironmentTemplateArnSchema>

export const DisplayNameSchema = Type.String({ ref: 'DisplayName', minLength: 1, maxLength: 100 })

export type DisplayName = Static<typeof DisplayNameSchema>

export const FullTemplateVersionNumberSchema = Type.String({
  ref: 'FullTemplateVersionNumber',
  pattern: '^(0|([1-9]{1}\\d*)).(0|([1-9]{1}\\d*))$',
  minLength: 1,
  maxLength: 10,
})

export type FullTemplateVersionNumber = Static<typeof FullTemplateVersionNumberSchema>

export const EnvironmentTemplateSchema = Type.Object(
  {
    arn: Type.Intersect([
      EnvironmentTemplateArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the environment template.' }),
    ]),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the environment template was created.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the environment template.' }),
      ]),
    ),
    displayName: Type.Optional(
      Type.Intersect([
        DisplayNameSchema,
        Type.Any({
          description:
            'The name of the environment template as displayed in the developer interface.',
        }),
      ]),
    ),
    encryptionKey: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The customer provided encryption key for the environment template.',
        }),
      ]),
    ),
    lastModifiedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the environment template was last modified.' }),
    ]),
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the environment template.' }),
    ]),
    provisioning: Type.Optional(
      Type.Intersect([
        ProvisioningSchema,
        Type.Any({
          description:
            'When included, indicates that the environment template is for customer provisioned and managed infrastructure.',
        }),
      ]),
    ),
    recommendedVersion: Type.Optional(
      Type.Intersect([
        FullTemplateVersionNumberSchema,
        Type.Any({ description: 'The ID of the recommended version of the environment template.' }),
      ]),
    ),
  },
  { ref: 'EnvironmentTemplate', description: 'The environment template data.' },
)

export type EnvironmentTemplate = Static<typeof EnvironmentTemplateSchema>

export const CreateEnvironmentTemplateOutputSchema = Type.Object(
  {
    environmentTemplate: Type.Intersect([
      EnvironmentTemplateSchema,
      Type.Any({ description: "The environment template detail data that's returned by Proton." }),
    ]),
  },
  { ref: 'CreateEnvironmentTemplateOutput' },
)

export type CreateEnvironmentTemplateOutput = Static<typeof CreateEnvironmentTemplateOutputSchema>

export const CreateEnvironmentTemplateInputSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the environment template.' }),
      ]),
    ),
    displayName: Type.Optional(
      Type.Intersect([
        DisplayNameSchema,
        Type.Any({
          description: 'The environment template name as displayed in the developer interface.',
        }),
      ]),
    ),
    encryptionKey: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'A customer provided encryption key that Proton uses to encrypt data.',
        }),
      ]),
    ),
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the environment template.' }),
    ]),
    provisioning: Type.Optional(
      Type.Intersect([
        ProvisioningSchema,
        Type.Any({
          description:
            'When included, indicates that the environment template is for customer provisioned and managed infrastructure.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>An optional list of metadata items that you can associate with the Proton environment template. A tag is a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateEnvironmentTemplateInput' },
)

export type CreateEnvironmentTemplateInput = Static<typeof CreateEnvironmentTemplateInputSchema>

export const EnvironmentTemplateVersionArnSchema = Type.String({
  ref: 'EnvironmentTemplateVersionArn',
})

export type EnvironmentTemplateVersionArn = Static<typeof EnvironmentTemplateVersionArnSchema>

export const TemplateSchemaSchema = Type.String({
  ref: 'TemplateSchema',
  minLength: 1,
  maxLength: 51200,
})

export type TemplateSchema = Static<typeof TemplateSchemaSchema>

export const TemplateVersionStatusSchema = Type.Union(
  [
    Type.Literal('REGISTRATION_IN_PROGRESS'),
    Type.Literal('REGISTRATION_FAILED'),
    Type.Literal('DRAFT'),
    Type.Literal('PUBLISHED'),
  ],
  { ref: 'TemplateVersionStatus' },
)

export type TemplateVersionStatus = Static<typeof TemplateVersionStatusSchema>

export const EnvironmentTemplateVersionSchema = Type.Object(
  {
    arn: Type.Intersect([
      EnvironmentTemplateVersionArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the version of an environment template.',
      }),
    ]),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The time when the version of an environment template was created.',
      }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the minor version of an environment template.' }),
      ]),
    ),
    lastModifiedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The time when the version of an environment template was last modified.',
      }),
    ]),
    majorVersion: Type.Intersect([
      TemplateVersionPartSchema,
      Type.Any({
        description:
          "The latest major version that's associated with the version of an environment template.",
      }),
    ]),
    minorVersion: Type.Intersect([
      TemplateVersionPartSchema,
      Type.Any({ description: 'The minor version of an environment template.' }),
    ]),
    recommendedMinorVersion: Type.Optional(
      Type.Intersect([
        TemplateVersionPartSchema,
        Type.Any({ description: 'The recommended minor version of the environment template.' }),
      ]),
    ),
    schema: Type.Optional(
      Type.Intersect([
        TemplateSchemaSchema,
        Type.Any({ description: 'The schema of the version of an environment template.' }),
      ]),
    ),
    status: Type.Intersect([
      TemplateVersionStatusSchema,
      Type.Any({ description: 'The status of the version of an environment template.' }),
    ]),
    statusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({ description: 'The status message of the version of an environment template.' }),
      ]),
    ),
    templateName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the version of an environment template.' }),
    ]),
  },
  { ref: 'EnvironmentTemplateVersion', description: 'The environment template version data.' },
)

export type EnvironmentTemplateVersion = Static<typeof EnvironmentTemplateVersionSchema>

export const CreateEnvironmentTemplateVersionOutputSchema = Type.Object(
  {
    environmentTemplateVersion: Type.Intersect([
      EnvironmentTemplateVersionSchema,
      Type.Any({ description: "The environment template detail data that's returned by Proton." }),
    ]),
  },
  { ref: 'CreateEnvironmentTemplateVersionOutput' },
)

export type CreateEnvironmentTemplateVersionOutput = Static<
  typeof CreateEnvironmentTemplateVersionOutputSchema
>

export const S3BucketSchema = Type.String({
  ref: 'S3Bucket',
  pattern: '^[a-z0-9]+[a-z0-9-\\.]+[a-z0-9]+$',
  minLength: 3,
  maxLength: 63,
})

export type S3Bucket = Static<typeof S3BucketSchema>

export const S3KeySchema = Type.String({ ref: 'S3Key', minLength: 1, maxLength: 1024 })

export type S3Key = Static<typeof S3KeySchema>

export const S3ObjectSourceSchema = Type.Object(
  {
    bucket: Type.Intersect([
      S3BucketSchema,
      Type.Any({ description: 'The name of the S3 bucket that contains a template bundle.' }),
    ]),
    key: Type.Intersect([
      S3KeySchema,
      Type.Any({ description: 'The path to the S3 bucket that contains a template bundle.' }),
    ]),
  },
  { ref: 'S3ObjectSource', description: 'Template bundle S3 bucket data.' },
)

export type S3ObjectSource = Static<typeof S3ObjectSourceSchema>

export const TemplateVersionSourceInputSchema = Type.Object(
  {
    s3: Type.Optional(
      Type.Intersect([
        S3ObjectSourceSchema,
        Type.Any({
          description:
            'An S3 source object that includes the template bundle S3 path and name for a template minor version.',
        }),
      ]),
    ),
  },
  { ref: 'TemplateVersionSourceInput', description: 'Template version source data.' },
)

export type TemplateVersionSourceInput = Static<typeof TemplateVersionSourceInputSchema>

export const CreateEnvironmentTemplateVersionInputSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            'When included, if two identical requests are made with the same client token, Proton returns the environment template version that the first request created.',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the new version of an environment template.' }),
      ]),
    ),
    majorVersion: Type.Optional(
      Type.Intersect([
        TemplateVersionPartSchema,
        Type.Any({
          description:
            '<p>To create a new minor version of the environment template, include <code>major Version</code>.</p> <p>To create a new major and minor version of the environment template, exclude <code>major Version</code>.</p>',
        }),
      ]),
    ),
    source: Type.Intersect([
      TemplateVersionSourceInputSchema,
      Type.Any({
        description:
          'An object that includes the template bundle S3 bucket path and name for the new version of an template.',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>An optional list of metadata items that you can associate with the Proton environment template version. A tag is a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
        }),
      ]),
    ),
    templateName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the environment template.' }),
    ]),
  },
  { ref: 'CreateEnvironmentTemplateVersionInput' },
)

export type CreateEnvironmentTemplateVersionInput = Static<
  typeof CreateEnvironmentTemplateVersionInputSchema
>

export const RepositorySchema = Type.Object(
  {
    arn: Type.Intersect([
      RepositoryArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the linked repository.' }),
    ]),
    connectionArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of your AWS CodeStar connection that connects Proton to your repository provider account.',
      }),
    ]),
    encryptionKey: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'Your customer Amazon Web Services KMS encryption key.' }),
      ]),
    ),
    name: Type.Intersect([RepositoryNameSchema, Type.Any({ description: 'The repository name.' })]),
    provider: Type.Intersect([
      RepositoryProviderSchema,
      Type.Any({ description: 'The repository provider.' }),
    ]),
  },
  {
    ref: 'Repository',
    description:
      'Detailed data of a linked repository—a repository that has been registered with Proton.',
  },
)

export type Repository = Static<typeof RepositorySchema>

export const CreateRepositoryOutputSchema = Type.Object(
  {
    repository: Type.Intersect([
      RepositorySchema,
      Type.Any({ description: "The repository link's detail data that's returned by Proton." }),
    ]),
  },
  { ref: 'CreateRepositoryOutput' },
)

export type CreateRepositoryOutput = Static<typeof CreateRepositoryOutputSchema>

export const CreateRepositoryInputSchema = Type.Object(
  {
    connectionArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of your AWS CodeStar connection that connects Proton to your repository provider account. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/setting-up-for-service.html">Setting up for Proton</a> in the <i>Proton User Guide</i>.',
      }),
    ]),
    encryptionKey: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The ARN of your customer Amazon Web Services Key Management Service (Amazon Web Services KMS) key.',
        }),
      ]),
    ),
    name: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The repository name (for example, <code>myrepos/myrepo</code>).' }),
    ]),
    provider: Type.Intersect([
      RepositoryProviderSchema,
      Type.Any({ description: 'The repository provider.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>An optional list of metadata items that you can associate with the Proton repository. A tag is a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateRepositoryInput' },
)

export type CreateRepositoryInput = Static<typeof CreateRepositoryInputSchema>

export const ServiceArnSchema = Type.String({ ref: 'ServiceArn' })

export type ServiceArn = Static<typeof ServiceArnSchema>

export const RepositoryIdSchema = Type.String({ ref: 'RepositoryId', minLength: 1, maxLength: 200 })

export type RepositoryId = Static<typeof RepositoryIdSchema>

export const ServiceStatusSchema = Type.Union(
  [
    Type.Literal('CREATE_IN_PROGRESS'),
    Type.Literal('CREATE_FAILED_CLEANUP_IN_PROGRESS'),
    Type.Literal('CREATE_FAILED_CLEANUP_COMPLETE'),
    Type.Literal('CREATE_FAILED_CLEANUP_FAILED'),
    Type.Literal('CREATE_FAILED'),
    Type.Literal('ACTIVE'),
    Type.Literal('DELETE_IN_PROGRESS'),
    Type.Literal('DELETE_FAILED'),
    Type.Literal('UPDATE_IN_PROGRESS'),
    Type.Literal('UPDATE_FAILED_CLEANUP_IN_PROGRESS'),
    Type.Literal('UPDATE_FAILED_CLEANUP_COMPLETE'),
    Type.Literal('UPDATE_FAILED_CLEANUP_FAILED'),
    Type.Literal('UPDATE_FAILED'),
    Type.Literal('UPDATE_COMPLETE_CLEANUP_FAILED'),
  ],
  { ref: 'ServiceStatus' },
)

export type ServiceStatus = Static<typeof ServiceStatusSchema>

export const ServiceSchema = Type.Object(
  {
    arn: Type.Intersect([
      ServiceArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the service.' }),
    ]),
    branchName: Type.Optional(
      Type.Intersect([
        GitBranchNameSchema,
        Type.Any({
          description:
            "The name of the code repository branch that holds the code that's deployed in Proton.",
        }),
      ]),
    ),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the service was created.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the service.' }),
      ]),
    ),
    lastModifiedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the service was last modified.' }),
    ]),
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service.' }),
    ]),
    pipeline: Type.Optional(
      Type.Intersect([
        ServicePipelineSchema,
        Type.Any({ description: 'The service pipeline detail data.' }),
      ]),
    ),
    repositoryConnectionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the repository connection. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/setting-up-for-service.html#setting-up-vcontrol">Setting up an AWS CodeStar connection</a> in the <i>Proton User Guide</i>.',
        }),
      ]),
    ),
    repositoryId: Type.Optional(
      Type.Intersect([
        RepositoryIdSchema,
        Type.Any({ description: 'The ID of the source code repository.' }),
      ]),
    ),
    spec: Type.Intersect([
      SpecContentsSchema,
      Type.Any({ description: 'The formatted specification that defines the service.' }),
    ]),
    status: Type.Intersect([
      ServiceStatusSchema,
      Type.Any({ description: 'The status of the service.' }),
    ]),
    statusMessage: Type.Optional(
      Type.Intersect([StatusMessageSchema, Type.Any({ description: 'A service status message.' })]),
    ),
    templateName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service template.' }),
    ]),
  },
  { ref: 'Service', description: 'Detailed data of an Proton service resource.' },
)

export type Service = Static<typeof ServiceSchema>

export const CreateServiceOutputSchema = Type.Object(
  {
    service: Type.Intersect([
      ServiceSchema,
      Type.Any({ description: "The service detail data that's returned by Proton." }),
    ]),
  },
  { ref: 'CreateServiceOutput' },
)

export type CreateServiceOutput = Static<typeof CreateServiceOutputSchema>

export const CreateServiceInputSchema = Type.Object(
  {
    branchName: Type.Optional(
      Type.Intersect([
        GitBranchNameSchema,
        Type.Any({
          description:
            "The name of the code repository branch that holds the code that's deployed in Proton. <i>Don't</i> include this parameter if your service template <i>doesn't</i> include a service pipeline.",
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the Proton service.' }),
      ]),
    ),
    name: Type.Intersect([ResourceNameSchema, Type.Any({ description: 'The service name.' })]),
    repositoryConnectionArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the repository connection. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/setting-up-for-service.html#setting-up-vcontrol">Setting up an AWS CodeStar connection</a> in the <i>Proton User Guide</i>. <i>Don\'t</i> include this parameter if your service template <i>doesn\'t</i> include a service pipeline.',
        }),
      ]),
    ),
    repositoryId: Type.Optional(
      Type.Intersect([
        RepositoryIdSchema,
        Type.Any({
          description:
            "The ID of the code repository. <i>Don't</i> include this parameter if your service template <i>doesn't</i> include a service pipeline.",
        }),
      ]),
    ),
    spec: Type.Intersect([
      SpecContentsSchema,
      Type.Any({
        description:
          'A link to a spec file that provides inputs as defined in the service template bundle schema file. The spec file is in YAML format. <i>Don’t</i> include pipeline inputs in the spec if your service template <i>doesn’t</i> include a service pipeline. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-create-svc.html">Create a service</a> in the <i>Proton User Guide</i>.',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>An optional list of metadata items that you can associate with the Proton service. A tag is a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
        }),
      ]),
    ),
    templateMajorVersion: Type.Intersect([
      TemplateVersionPartSchema,
      Type.Any({
        description:
          'The major version of the service template that was used to create the service.',
      }),
    ]),
    templateMinorVersion: Type.Optional(
      Type.Intersect([
        TemplateVersionPartSchema,
        Type.Any({
          description:
            'The minor version of the service template that was used to create the service.',
        }),
      ]),
    ),
    templateName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description: "The name of the service template that's used to create the service.",
      }),
    ]),
  },
  { ref: 'CreateServiceInput' },
)

export type CreateServiceInput = Static<typeof CreateServiceInputSchema>

export const CreateServiceInstanceOutputSchema = Type.Object(
  {
    serviceInstance: Type.Intersect([
      ServiceInstanceSchema,
      Type.Any({ description: 'The detailed data of the service instance being created.' }),
    ]),
  },
  { ref: 'CreateServiceInstanceOutput' },
)

export type CreateServiceInstanceOutput = Static<typeof CreateServiceInstanceOutputSchema>

export const CreateServiceInstanceInputSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({ description: 'The client token of the service instance to create.' }),
      ]),
    ),
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service instance to create.' }),
    ]),
    serviceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service the service instance is added to.' }),
    ]),
    spec: Type.Intersect([
      SpecContentsSchema,
      Type.Any({ description: 'The spec for the service instance you want to create.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>An optional list of metadata items that you can associate with the Proton service instance. A tag is a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
        }),
      ]),
    ),
    templateMajorVersion: Type.Optional(
      Type.Intersect([
        TemplateVersionPartSchema,
        Type.Any({
          description:
            'To create a new major and minor version of the service template, <i>exclude</i> <code>major Version</code>.',
        }),
      ]),
    ),
    templateMinorVersion: Type.Optional(
      Type.Intersect([
        TemplateVersionPartSchema,
        Type.Any({
          description:
            'To create a new minor version of the service template, include a <code>major Version</code>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateServiceInstanceInput' },
)

export type CreateServiceInstanceInput = Static<typeof CreateServiceInstanceInputSchema>

export const OpsFilePathSchema = Type.String({ ref: 'OpsFilePath', minLength: 1, maxLength: 4096 })

export type OpsFilePath = Static<typeof OpsFilePathSchema>

export const ServiceSyncConfigSchema = Type.Object(
  {
    branch: Type.Intersect([
      GitBranchNameSchema,
      Type.Any({
        description:
          'The name of the code repository branch that holds the service code Proton will sync with.',
      }),
    ]),
    filePath: Type.Intersect([
      OpsFilePathSchema,
      Type.Any({ description: 'The file path to the service sync configuration file.' }),
    ]),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({
        description:
          'The name of the code repository that holds the service code Proton will sync with.',
      }),
    ]),
    repositoryProvider: Type.Intersect([
      RepositoryProviderSchema,
      Type.Any({
        description:
          'The name of the repository provider that holds the repository Proton will sync with.',
      }),
    ]),
    serviceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service that the service instance is added to.' }),
    ]),
  },
  { ref: 'ServiceSyncConfig', description: 'Detailed data of the service sync configuration.' },
)

export type ServiceSyncConfig = Static<typeof ServiceSyncConfigSchema>

export const CreateServiceSyncConfigOutputSchema = Type.Object(
  {
    serviceSyncConfig: Type.Optional(
      Type.Intersect([
        ServiceSyncConfigSchema,
        Type.Any({ description: 'The detailed data of the Proton Ops file.' }),
      ]),
    ),
  },
  { ref: 'CreateServiceSyncConfigOutput' },
)

export type CreateServiceSyncConfigOutput = Static<typeof CreateServiceSyncConfigOutputSchema>

export const CreateServiceSyncConfigInputSchema = Type.Object(
  {
    branch: Type.Intersect([
      GitBranchNameSchema,
      Type.Any({ description: 'The repository branch for your Proton Ops file.' }),
    ]),
    filePath: Type.Intersect([
      OpsFilePathSchema,
      Type.Any({ description: 'The path to the Proton Ops file.' }),
    ]),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The repository name.' }),
    ]),
    repositoryProvider: Type.Intersect([
      RepositoryProviderSchema,
      Type.Any({ description: 'The provider type for your repository.' }),
    ]),
    serviceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service the Proton Ops file is for.' }),
    ]),
  },
  { ref: 'CreateServiceSyncConfigInput' },
)

export type CreateServiceSyncConfigInput = Static<typeof CreateServiceSyncConfigInputSchema>

export const ServiceTemplateArnSchema = Type.String({ ref: 'ServiceTemplateArn' })

export type ServiceTemplateArn = Static<typeof ServiceTemplateArnSchema>

export const ServiceTemplateSchema = Type.Object(
  {
    arn: Type.Intersect([
      ServiceTemplateArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the service template.' }),
    ]),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the service template was created.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the service template.' }),
      ]),
    ),
    displayName: Type.Optional(
      Type.Intersect([
        DisplayNameSchema,
        Type.Any({
          description: 'The service template name as displayed in the developer interface.',
        }),
      ]),
    ),
    encryptionKey: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            "The customer provided service template encryption key that's used to encrypt data.",
        }),
      ]),
    ),
    lastModifiedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the service template was last modified.' }),
    ]),
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service template.' }),
    ]),
    pipelineProvisioning: Type.Optional(
      Type.Intersect([
        ProvisioningSchema,
        Type.Any({
          description:
            "If <code>pipelineProvisioning</code> is <code>true</code>, a service pipeline is included in the service template. Otherwise, a service pipeline <i>isn't</i> included in the service template.",
        }),
      ]),
    ),
    recommendedVersion: Type.Optional(
      Type.Intersect([
        FullTemplateVersionNumberSchema,
        Type.Any({ description: 'The recommended version of the service template.' }),
      ]),
    ),
  },
  { ref: 'ServiceTemplate', description: 'Detailed data of an Proton service template resource.' },
)

export type ServiceTemplate = Static<typeof ServiceTemplateSchema>

export const CreateServiceTemplateOutputSchema = Type.Object(
  {
    serviceTemplate: Type.Intersect([
      ServiceTemplateSchema,
      Type.Any({ description: "The service template detail data that's returned by Proton." }),
    ]),
  },
  { ref: 'CreateServiceTemplateOutput' },
)

export type CreateServiceTemplateOutput = Static<typeof CreateServiceTemplateOutputSchema>

export const CreateServiceTemplateInputSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the service template.' }),
      ]),
    ),
    displayName: Type.Optional(
      Type.Intersect([
        DisplayNameSchema,
        Type.Any({
          description: 'The name of the service template as displayed in the developer interface.',
        }),
      ]),
    ),
    encryptionKey: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: "A customer provided encryption key that's used to encrypt data.",
        }),
      ]),
    ),
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service template.' }),
    ]),
    pipelineProvisioning: Type.Optional(
      Type.Intersect([
        ProvisioningSchema,
        Type.Any({
          description:
            "By default, Proton provides a service pipeline for your service. When this parameter is included, it indicates that an Proton service pipeline <i>isn't</i> provided for your service. After it's included, it <i>can't</i> be changed. For more information, see <a href=\"https://docs.aws.amazon.com/proton/latest/userguide/ag-template-authoring.html#ag-template-bundles\">Template bundles</a> in the <i>Proton User Guide</i>.",
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>An optional list of metadata items that you can associate with the Proton service template. A tag is a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateServiceTemplateInput' },
)

export type CreateServiceTemplateInput = Static<typeof CreateServiceTemplateInputSchema>

export const ServiceTemplateVersionArnSchema = Type.String({ ref: 'ServiceTemplateVersionArn' })

export type ServiceTemplateVersionArn = Static<typeof ServiceTemplateVersionArnSchema>

export const CompatibleEnvironmentTemplateSchema = Type.Object(
  {
    majorVersion: Type.Intersect([
      TemplateVersionPartSchema,
      Type.Any({ description: 'The major version of the compatible environment template.' }),
    ]),
    templateName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The compatible environment template name.' }),
    ]),
  },
  { ref: 'CompatibleEnvironmentTemplate', description: 'Compatible environment template data.' },
)

export type CompatibleEnvironmentTemplate = Static<typeof CompatibleEnvironmentTemplateSchema>

export const CompatibleEnvironmentTemplateListSchema = Type.Array(
  CompatibleEnvironmentTemplateSchema,
  { ref: 'CompatibleEnvironmentTemplateList' },
)

export type CompatibleEnvironmentTemplateList = Static<
  typeof CompatibleEnvironmentTemplateListSchema
>

export const ServiceTemplateSupportedComponentSourceTypeSchema = Type.Literal('DIRECTLY_DEFINED', {
  ref: 'ServiceTemplateSupportedComponentSourceType',
})

export type ServiceTemplateSupportedComponentSourceType = Static<
  typeof ServiceTemplateSupportedComponentSourceTypeSchema
>

export const ServiceTemplateSupportedComponentSourceInputListSchema = Type.Array(
  ServiceTemplateSupportedComponentSourceTypeSchema,
  { ref: 'ServiceTemplateSupportedComponentSourceInputList' },
)

export type ServiceTemplateSupportedComponentSourceInputList = Static<
  typeof ServiceTemplateSupportedComponentSourceInputListSchema
>

export const ServiceTemplateVersionSchema = Type.Object(
  {
    arn: Type.Intersect([
      ServiceTemplateVersionArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the version of a service template.',
      }),
    ]),
    compatibleEnvironmentTemplates: Type.Intersect([
      CompatibleEnvironmentTemplateListSchema,
      Type.Any({
        description:
          'An array of compatible environment template names for the major version of a service template.',
      }),
    ]),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the version of a service template was created.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the version of a service template.' }),
      ]),
    ),
    lastModifiedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The time when the version of a service template was last modified.',
      }),
    ]),
    majorVersion: Type.Intersect([
      TemplateVersionPartSchema,
      Type.Any({
        description:
          "The latest major version that's associated with the version of a service template.",
      }),
    ]),
    minorVersion: Type.Intersect([
      TemplateVersionPartSchema,
      Type.Any({ description: 'The minor version of a service template.' }),
    ]),
    recommendedMinorVersion: Type.Optional(
      Type.Intersect([
        TemplateVersionPartSchema,
        Type.Any({ description: 'The recommended minor version of the service template.' }),
      ]),
    ),
    schema: Type.Optional(
      Type.Intersect([
        TemplateSchemaSchema,
        Type.Any({ description: 'The schema of the version of a service template.' }),
      ]),
    ),
    status: Type.Intersect([
      TemplateVersionStatusSchema,
      Type.Any({ description: 'The service template version status.' }),
    ]),
    statusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({ description: 'A service template version status message.' }),
      ]),
    ),
    supportedComponentSources: Type.Optional(
      Type.Intersect([
        ServiceTemplateSupportedComponentSourceInputListSchema,
        Type.Any({
          description:
            '<p>An array of supported component sources. Components with supported sources can be attached to service instances based on this service template version.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
        }),
      ]),
    ),
    templateName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the version of a service template.' }),
    ]),
  },
  {
    ref: 'ServiceTemplateVersion',
    description: 'Detailed data of an Proton service template version resource.',
  },
)

export type ServiceTemplateVersion = Static<typeof ServiceTemplateVersionSchema>

export const CreateServiceTemplateVersionOutputSchema = Type.Object(
  {
    serviceTemplateVersion: Type.Intersect([
      ServiceTemplateVersionSchema,
      Type.Any({
        description:
          "The service template version summary of detail data that's returned by Proton.",
      }),
    ]),
  },
  { ref: 'CreateServiceTemplateVersionOutput' },
)

export type CreateServiceTemplateVersionOutput = Static<
  typeof CreateServiceTemplateVersionOutputSchema
>

export const CompatibleEnvironmentTemplateInputSchema = Type.Object(
  {
    majorVersion: Type.Intersect([
      TemplateVersionPartSchema,
      Type.Any({ description: 'The major version of the compatible environment template.' }),
    ]),
    templateName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The compatible environment template name.' }),
    ]),
  },
  {
    ref: 'CompatibleEnvironmentTemplateInput',
    description: 'Compatible environment template data.',
  },
)

export type CompatibleEnvironmentTemplateInput = Static<
  typeof CompatibleEnvironmentTemplateInputSchema
>

export const CompatibleEnvironmentTemplateInputListSchema = Type.Array(
  CompatibleEnvironmentTemplateInputSchema,
  { ref: 'CompatibleEnvironmentTemplateInputList', minItems: 1, maxItems: 10 },
)

export type CompatibleEnvironmentTemplateInputList = Static<
  typeof CompatibleEnvironmentTemplateInputListSchema
>

export const CreateServiceTemplateVersionInputSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            'When included, if two identical requests are made with the same client token, Proton returns the service template version that the first request created.',
        }),
      ]),
    ),
    compatibleEnvironmentTemplates: Type.Intersect([
      CompatibleEnvironmentTemplateInputListSchema,
      Type.Any({
        description:
          'An array of environment template objects that are compatible with the new service template version. A service instance based on this service template version can run in environments based on compatible templates.',
      }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the new version of a service template.' }),
      ]),
    ),
    majorVersion: Type.Optional(
      Type.Intersect([
        TemplateVersionPartSchema,
        Type.Any({
          description:
            '<p>To create a new minor version of the service template, include a <code>major Version</code>.</p> <p>To create a new major and minor version of the service template, <i>exclude</i> <code>major Version</code>.</p>',
        }),
      ]),
    ),
    source: Type.Intersect([
      TemplateVersionSourceInputSchema,
      Type.Any({
        description:
          'An object that includes the template bundle S3 bucket path and name for the new version of a service template.',
      }),
    ]),
    supportedComponentSources: Type.Optional(
      Type.Intersect([
        ServiceTemplateSupportedComponentSourceInputListSchema,
        Type.Any({
          description:
            '<p>An array of supported component sources. Components with supported sources can be attached to service instances based on this service template version.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>An optional list of metadata items that you can associate with the Proton service template version. A tag is a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
        }),
      ]),
    ),
    templateName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service template.' }),
    ]),
  },
  { ref: 'CreateServiceTemplateVersionInput' },
)

export type CreateServiceTemplateVersionInput = Static<
  typeof CreateServiceTemplateVersionInputSchema
>

export const SubdirectorySchema = Type.String({
  ref: 'Subdirectory',
  minLength: 1,
  maxLength: 4096,
})

export type Subdirectory = Static<typeof SubdirectorySchema>

export const TemplateTypeSchema = Type.Union(
  [Type.Literal('ENVIRONMENT'), Type.Literal('SERVICE')],
  { ref: 'TemplateType' },
)

export type TemplateType = Static<typeof TemplateTypeSchema>

export const TemplateSyncConfigSchema = Type.Object(
  {
    branch: Type.Intersect([
      GitBranchNameSchema,
      Type.Any({ description: 'The repository branch.' }),
    ]),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The repository name (for example, <code>myrepos/myrepo</code>).' }),
    ]),
    repositoryProvider: Type.Intersect([
      RepositoryProviderSchema,
      Type.Any({ description: 'The repository provider.' }),
    ]),
    subdirectory: Type.Optional(
      Type.Intersect([
        SubdirectorySchema,
        Type.Any({ description: 'A subdirectory path to your template bundle version.' }),
      ]),
    ),
    templateName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The template name.' }),
    ]),
    templateType: Type.Intersect([
      TemplateTypeSchema,
      Type.Any({ description: 'The template type.' }),
    ]),
  },
  { ref: 'TemplateSyncConfig', description: 'The detail data for a template sync configuration.' },
)

export type TemplateSyncConfig = Static<typeof TemplateSyncConfigSchema>

export const CreateTemplateSyncConfigOutputSchema = Type.Object(
  {
    templateSyncConfig: Type.Optional(
      Type.Intersect([
        TemplateSyncConfigSchema,
        Type.Any({
          description: "The template sync configuration detail data that's returned by Proton.",
        }),
      ]),
    ),
  },
  { ref: 'CreateTemplateSyncConfigOutput' },
)

export type CreateTemplateSyncConfigOutput = Static<typeof CreateTemplateSyncConfigOutputSchema>

export const CreateTemplateSyncConfigInputSchema = Type.Object(
  {
    branch: Type.Intersect([
      GitBranchNameSchema,
      Type.Any({ description: 'The repository branch for your template.' }),
    ]),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The repository name (for example, <code>myrepos/myrepo</code>).' }),
    ]),
    repositoryProvider: Type.Intersect([
      RepositoryProviderSchema,
      Type.Any({ description: 'The provider type for your repository.' }),
    ]),
    subdirectory: Type.Optional(
      Type.Intersect([
        SubdirectorySchema,
        Type.Any({
          description:
            'A repository subdirectory path to your template bundle directory. When included, Proton limits the template bundle search to this repository directory.',
        }),
      ]),
    ),
    templateName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of your registered template.' }),
    ]),
    templateType: Type.Intersect([
      TemplateTypeSchema,
      Type.Any({ description: 'The type of the registered template.' }),
    ]),
  },
  { ref: 'CreateTemplateSyncConfigInput' },
)

export type CreateTemplateSyncConfigInput = Static<typeof CreateTemplateSyncConfigInputSchema>

export const DeleteComponentOutputSchema = Type.Object(
  {
    component: Type.Optional(
      Type.Intersect([
        ComponentSchema,
        Type.Any({ description: 'The detailed data of the component being deleted.' }),
      ]),
    ),
  },
  { ref: 'DeleteComponentOutput' },
)

export type DeleteComponentOutput = Static<typeof DeleteComponentOutputSchema>

export const DeleteComponentInputSchema = Type.Object(
  {
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the component to delete.' }),
    ]),
  },
  { ref: 'DeleteComponentInput' },
)

export type DeleteComponentInput = Static<typeof DeleteComponentInputSchema>

export const DeleteEnvironmentOutputSchema = Type.Object(
  {
    environment: Type.Optional(
      Type.Intersect([
        EnvironmentSchema,
        Type.Any({ description: 'The detailed data of the environment being deleted.' }),
      ]),
    ),
  },
  { ref: 'DeleteEnvironmentOutput' },
)

export type DeleteEnvironmentOutput = Static<typeof DeleteEnvironmentOutputSchema>

export const DeleteEnvironmentInputSchema = Type.Object(
  {
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the environment to delete.' }),
    ]),
  },
  { ref: 'DeleteEnvironmentInput' },
)

export type DeleteEnvironmentInput = Static<typeof DeleteEnvironmentInputSchema>

export const DeleteEnvironmentAccountConnectionOutputSchema = Type.Object(
  {
    environmentAccountConnection: Type.Optional(
      Type.Intersect([
        EnvironmentAccountConnectionSchema,
        Type.Any({
          description: 'The detailed data of the environment account connection being deleted.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteEnvironmentAccountConnectionOutput' },
)

export type DeleteEnvironmentAccountConnectionOutput = Static<
  typeof DeleteEnvironmentAccountConnectionOutputSchema
>

export const DeleteEnvironmentAccountConnectionInputSchema = Type.Object(
  {
    id: Type.Intersect([
      EnvironmentAccountConnectionIdSchema,
      Type.Any({ description: 'The ID of the environment account connection to delete.' }),
    ]),
  },
  { ref: 'DeleteEnvironmentAccountConnectionInput' },
)

export type DeleteEnvironmentAccountConnectionInput = Static<
  typeof DeleteEnvironmentAccountConnectionInputSchema
>

export const DeleteEnvironmentTemplateOutputSchema = Type.Object(
  {
    environmentTemplate: Type.Optional(
      Type.Intersect([
        EnvironmentTemplateSchema,
        Type.Any({ description: 'The detailed data of the environment template being deleted.' }),
      ]),
    ),
  },
  { ref: 'DeleteEnvironmentTemplateOutput' },
)

export type DeleteEnvironmentTemplateOutput = Static<typeof DeleteEnvironmentTemplateOutputSchema>

export const DeleteEnvironmentTemplateInputSchema = Type.Object(
  {
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the environment template to delete.' }),
    ]),
  },
  { ref: 'DeleteEnvironmentTemplateInput' },
)

export type DeleteEnvironmentTemplateInput = Static<typeof DeleteEnvironmentTemplateInputSchema>

export const DeleteEnvironmentTemplateVersionOutputSchema = Type.Object(
  {
    environmentTemplateVersion: Type.Optional(
      Type.Intersect([
        EnvironmentTemplateVersionSchema,
        Type.Any({
          description: 'The detailed data of the environment template version being deleted.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteEnvironmentTemplateVersionOutput' },
)

export type DeleteEnvironmentTemplateVersionOutput = Static<
  typeof DeleteEnvironmentTemplateVersionOutputSchema
>

export const DeleteEnvironmentTemplateVersionInputSchema = Type.Object(
  {
    majorVersion: Type.Intersect([
      TemplateVersionPartSchema,
      Type.Any({ description: 'The environment template major version to delete.' }),
    ]),
    minorVersion: Type.Intersect([
      TemplateVersionPartSchema,
      Type.Any({ description: 'The environment template minor version to delete.' }),
    ]),
    templateName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the environment template.' }),
    ]),
  },
  { ref: 'DeleteEnvironmentTemplateVersionInput' },
)

export type DeleteEnvironmentTemplateVersionInput = Static<
  typeof DeleteEnvironmentTemplateVersionInputSchema
>

export const DeleteRepositoryOutputSchema = Type.Object(
  {
    repository: Type.Optional(
      Type.Intersect([
        RepositorySchema,
        Type.Any({
          description: "The deleted repository link's detail data that's returned by Proton.",
        }),
      ]),
    ),
  },
  { ref: 'DeleteRepositoryOutput' },
)

export type DeleteRepositoryOutput = Static<typeof DeleteRepositoryOutputSchema>

export const DeleteRepositoryInputSchema = Type.Object(
  {
    name: Type.Intersect([RepositoryNameSchema, Type.Any({ description: 'The repository name.' })]),
    provider: Type.Intersect([
      RepositoryProviderSchema,
      Type.Any({ description: 'The repository provider.' }),
    ]),
  },
  { ref: 'DeleteRepositoryInput' },
)

export type DeleteRepositoryInput = Static<typeof DeleteRepositoryInputSchema>

export const DeleteServiceOutputSchema = Type.Object(
  {
    service: Type.Optional(
      Type.Intersect([
        ServiceSchema,
        Type.Any({ description: 'The detailed data of the service being deleted.' }),
      ]),
    ),
  },
  { ref: 'DeleteServiceOutput' },
)

export type DeleteServiceOutput = Static<typeof DeleteServiceOutputSchema>

export const DeleteServiceInputSchema = Type.Object(
  {
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service to delete.' }),
    ]),
  },
  { ref: 'DeleteServiceInput' },
)

export type DeleteServiceInput = Static<typeof DeleteServiceInputSchema>

export const DeleteServiceSyncConfigOutputSchema = Type.Object(
  {
    serviceSyncConfig: Type.Optional(
      Type.Intersect([
        ServiceSyncConfigSchema,
        Type.Any({ description: 'The detailed data for the service sync config.' }),
      ]),
    ),
  },
  { ref: 'DeleteServiceSyncConfigOutput' },
)

export type DeleteServiceSyncConfigOutput = Static<typeof DeleteServiceSyncConfigOutputSchema>

export const DeleteServiceSyncConfigInputSchema = Type.Object(
  {
    serviceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          'The name of the service that you want to delete the service sync configuration for.',
      }),
    ]),
  },
  { ref: 'DeleteServiceSyncConfigInput' },
)

export type DeleteServiceSyncConfigInput = Static<typeof DeleteServiceSyncConfigInputSchema>

export const DeleteServiceTemplateOutputSchema = Type.Object(
  {
    serviceTemplate: Type.Optional(
      Type.Intersect([
        ServiceTemplateSchema,
        Type.Any({ description: 'The detailed data of the service template being deleted.' }),
      ]),
    ),
  },
  { ref: 'DeleteServiceTemplateOutput' },
)

export type DeleteServiceTemplateOutput = Static<typeof DeleteServiceTemplateOutputSchema>

export const DeleteServiceTemplateInputSchema = Type.Object(
  {
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service template to delete.' }),
    ]),
  },
  { ref: 'DeleteServiceTemplateInput' },
)

export type DeleteServiceTemplateInput = Static<typeof DeleteServiceTemplateInputSchema>

export const DeleteServiceTemplateVersionOutputSchema = Type.Object(
  {
    serviceTemplateVersion: Type.Optional(
      Type.Intersect([
        ServiceTemplateVersionSchema,
        Type.Any({
          description: 'The detailed data of the service template version being deleted.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteServiceTemplateVersionOutput' },
)

export type DeleteServiceTemplateVersionOutput = Static<
  typeof DeleteServiceTemplateVersionOutputSchema
>

export const DeleteServiceTemplateVersionInputSchema = Type.Object(
  {
    majorVersion: Type.Intersect([
      TemplateVersionPartSchema,
      Type.Any({ description: 'The service template major version to delete.' }),
    ]),
    minorVersion: Type.Intersect([
      TemplateVersionPartSchema,
      Type.Any({ description: 'The service template minor version to delete.' }),
    ]),
    templateName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service template.' }),
    ]),
  },
  { ref: 'DeleteServiceTemplateVersionInput' },
)

export type DeleteServiceTemplateVersionInput = Static<
  typeof DeleteServiceTemplateVersionInputSchema
>

export const DeleteTemplateSyncConfigOutputSchema = Type.Object(
  {
    templateSyncConfig: Type.Optional(
      Type.Intersect([
        TemplateSyncConfigSchema,
        Type.Any({
          description: "The template sync configuration detail data that's returned by Proton.",
        }),
      ]),
    ),
  },
  { ref: 'DeleteTemplateSyncConfigOutput' },
)

export type DeleteTemplateSyncConfigOutput = Static<typeof DeleteTemplateSyncConfigOutputSchema>

export const DeleteTemplateSyncConfigInputSchema = Type.Object(
  {
    templateName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The template name.' }),
    ]),
    templateType: Type.Intersect([
      TemplateTypeSchema,
      Type.Any({ description: 'The template type.' }),
    ]),
  },
  { ref: 'DeleteTemplateSyncConfigInput' },
)

export type DeleteTemplateSyncConfigInput = Static<typeof DeleteTemplateSyncConfigInputSchema>

export const RoleArnOrEmptyStringSchema = Type.String({
  ref: 'RoleArnOrEmptyString',
  pattern:
    '(^$)|(^arn:(aws|aws-cn|aws-us-gov):iam::\\d{12}:role/([\\w+=,.@-]{1,512}[/:])*([\\w+=,.@-]{1,64})$)',
  minLength: 0,
  maxLength: 2048,
})

export type RoleArnOrEmptyString = Static<typeof RoleArnOrEmptyStringSchema>

export const AccountSettingsSchema = Type.Object(
  {
    pipelineCodebuildRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnOrEmptyStringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the service role that Proton uses for provisioning pipelines. Proton assumes this role for CodeBuild-based provisioning.',
        }),
      ]),
    ),
    pipelineProvisioningRepository: Type.Optional(
      Type.Intersect([
        RepositoryBranchSchema,
        Type.Any({
          description:
            'The linked repository for pipeline provisioning. Required if you have environments configured for self-managed provisioning with services that include pipelines. A linked repository is a repository that has been registered with Proton. For more information, see <a>CreateRepository</a>.',
        }),
      ]),
    ),
    pipelineServiceRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnOrEmptyStringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the service role you want to use for provisioning pipelines. Assumed by Proton for Amazon Web Services-managed provisioning, and by customer-owned automation for self-managed provisioning.',
        }),
      ]),
    ),
  },
  {
    ref: 'AccountSettings',
    description:
      'Proton settings that are used for multiple services in the Amazon Web Services account.',
  },
)

export type AccountSettings = Static<typeof AccountSettingsSchema>

export const GetAccountSettingsOutputSchema = Type.Object(
  {
    accountSettings: Type.Optional(
      Type.Intersect([
        AccountSettingsSchema,
        Type.Any({
          description: "The Proton pipeline service role detail data that's returned by Proton.",
        }),
      ]),
    ),
  },
  { ref: 'GetAccountSettingsOutput' },
)

export type GetAccountSettingsOutput = Static<typeof GetAccountSettingsOutputSchema>

export const GetAccountSettingsInputSchema = Type.Object({}, { ref: 'GetAccountSettingsInput' })

export type GetAccountSettingsInput = Static<typeof GetAccountSettingsInputSchema>

export const GetComponentOutputSchema = Type.Object(
  {
    component: Type.Optional(
      Type.Intersect([
        ComponentSchema,
        Type.Any({ description: 'The detailed data of the requested component.' }),
      ]),
    ),
  },
  { ref: 'GetComponentOutput' },
)

export type GetComponentOutput = Static<typeof GetComponentOutputSchema>

export const GetComponentInputSchema = Type.Object(
  {
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description: 'The name of the component that you want to get the detailed data for.',
      }),
    ]),
  },
  { ref: 'GetComponentInput' },
)

export type GetComponentInput = Static<typeof GetComponentInputSchema>

export const GetEnvironmentOutputSchema = Type.Object(
  {
    environment: Type.Intersect([
      EnvironmentSchema,
      Type.Any({ description: 'The detailed data of the requested environment.' }),
    ]),
  },
  { ref: 'GetEnvironmentOutput' },
)

export type GetEnvironmentOutput = Static<typeof GetEnvironmentOutputSchema>

export const GetEnvironmentInputSchema = Type.Object(
  {
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description: 'The name of the environment that you want to get the detailed data for.',
      }),
    ]),
  },
  { ref: 'GetEnvironmentInput' },
)

export type GetEnvironmentInput = Static<typeof GetEnvironmentInputSchema>

export const GetEnvironmentAccountConnectionOutputSchema = Type.Object(
  {
    environmentAccountConnection: Type.Intersect([
      EnvironmentAccountConnectionSchema,
      Type.Any({
        description: 'The detailed data of the requested environment account connection.',
      }),
    ]),
  },
  { ref: 'GetEnvironmentAccountConnectionOutput' },
)

export type GetEnvironmentAccountConnectionOutput = Static<
  typeof GetEnvironmentAccountConnectionOutputSchema
>

export const GetEnvironmentAccountConnectionInputSchema = Type.Object(
  {
    id: Type.Intersect([
      EnvironmentAccountConnectionIdSchema,
      Type.Any({
        description:
          'The ID of the environment account connection that you want to get the detailed data for.',
      }),
    ]),
  },
  { ref: 'GetEnvironmentAccountConnectionInput' },
)

export type GetEnvironmentAccountConnectionInput = Static<
  typeof GetEnvironmentAccountConnectionInputSchema
>

export const GetEnvironmentTemplateOutputSchema = Type.Object(
  {
    environmentTemplate: Type.Intersect([
      EnvironmentTemplateSchema,
      Type.Any({ description: 'The detailed data of the requested environment template.' }),
    ]),
  },
  { ref: 'GetEnvironmentTemplateOutput' },
)

export type GetEnvironmentTemplateOutput = Static<typeof GetEnvironmentTemplateOutputSchema>

export const GetEnvironmentTemplateInputSchema = Type.Object(
  {
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          'The name of the environment template that you want to get the detailed data for.',
      }),
    ]),
  },
  { ref: 'GetEnvironmentTemplateInput' },
)

export type GetEnvironmentTemplateInput = Static<typeof GetEnvironmentTemplateInputSchema>

export const GetEnvironmentTemplateVersionOutputSchema = Type.Object(
  {
    environmentTemplateVersion: Type.Intersect([
      EnvironmentTemplateVersionSchema,
      Type.Any({ description: 'The detailed data of the requested environment template version.' }),
    ]),
  },
  { ref: 'GetEnvironmentTemplateVersionOutput' },
)

export type GetEnvironmentTemplateVersionOutput = Static<
  typeof GetEnvironmentTemplateVersionOutputSchema
>

export const GetEnvironmentTemplateVersionInputSchema = Type.Object(
  {
    majorVersion: Type.Intersect([
      TemplateVersionPartSchema,
      Type.Any({
        description:
          'To get environment template major version detail data, include <code>major Version</code>.',
      }),
    ]),
    minorVersion: Type.Intersect([
      TemplateVersionPartSchema,
      Type.Any({
        description:
          'To get environment template minor version detail data, include <code>minorVersion</code>.',
      }),
    ]),
    templateName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          'The name of the environment template a version of which you want to get detailed data for.',
      }),
    ]),
  },
  { ref: 'GetEnvironmentTemplateVersionInput' },
)

export type GetEnvironmentTemplateVersionInput = Static<
  typeof GetEnvironmentTemplateVersionInputSchema
>

export const GetRepositoryOutputSchema = Type.Object(
  {
    repository: Type.Intersect([
      RepositorySchema,
      Type.Any({ description: "The repository link's detail data that's returned by Proton." }),
    ]),
  },
  { ref: 'GetRepositoryOutput' },
)

export type GetRepositoryOutput = Static<typeof GetRepositoryOutputSchema>

export const GetRepositoryInputSchema = Type.Object(
  {
    name: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The repository name, for example <code>myrepos/myrepo</code>.' }),
    ]),
    provider: Type.Intersect([
      RepositoryProviderSchema,
      Type.Any({ description: 'The repository provider.' }),
    ]),
  },
  { ref: 'GetRepositoryInput' },
)

export type GetRepositoryInput = Static<typeof GetRepositoryInputSchema>

export const RepositorySyncEventSchema = Type.Object(
  {
    event: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Event detail for a repository sync attempt.' }),
    ]),
    externalId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The external ID of the sync event.' }),
      ]),
    ),
    time: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time that the sync event occurred.' }),
    ]),
    type: Type.Intersect([StringSchema, Type.Any({ description: 'The type of event.' })]),
  },
  {
    ref: 'RepositorySyncEvent',
    description: 'Repository sync event detail data for a sync attempt.',
  },
)

export type RepositorySyncEvent = Static<typeof RepositorySyncEventSchema>

export const RepositorySyncEventsSchema = Type.Array(RepositorySyncEventSchema, {
  ref: 'RepositorySyncEvents',
})

export type RepositorySyncEvents = Static<typeof RepositorySyncEventsSchema>

export const RepositorySyncStatusSchema = Type.Union(
  [
    Type.Literal('INITIATED'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('SUCCEEDED'),
    Type.Literal('FAILED'),
    Type.Literal('QUEUED'),
  ],
  { ref: 'RepositorySyncStatus' },
)

export type RepositorySyncStatus = Static<typeof RepositorySyncStatusSchema>

export const RepositorySyncAttemptSchema = Type.Object(
  {
    events: Type.Intersect([
      RepositorySyncEventsSchema,
      Type.Any({ description: 'Detail data for sync attempt events.' }),
    ]),
    startedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the sync attempt started.' }),
    ]),
    status: Type.Intersect([
      RepositorySyncStatusSchema,
      Type.Any({ description: 'The sync attempt status.' }),
    ]),
  },
  {
    ref: 'RepositorySyncAttempt',
    description: 'Detail data for a repository sync attempt activated by a push to a repository.',
  },
)

export type RepositorySyncAttempt = Static<typeof RepositorySyncAttemptSchema>

export const GetRepositorySyncStatusOutputSchema = Type.Object(
  {
    latestSync: Type.Optional(
      Type.Intersect([
        RepositorySyncAttemptSchema,
        Type.Any({
          description: "The repository sync status detail data that's returned by Proton.",
        }),
      ]),
    ),
  },
  { ref: 'GetRepositorySyncStatusOutput' },
)

export type GetRepositorySyncStatusOutput = Static<typeof GetRepositorySyncStatusOutputSchema>

export const SyncTypeSchema = Type.Union(
  [Type.Literal('TEMPLATE_SYNC'), Type.Literal('SERVICE_SYNC')],
  { ref: 'SyncType' },
)

export type SyncType = Static<typeof SyncTypeSchema>

export const GetRepositorySyncStatusInputSchema = Type.Object(
  {
    branch: Type.Intersect([
      GitBranchNameSchema,
      Type.Any({ description: 'The repository branch.' }),
    ]),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The repository name.' }),
    ]),
    repositoryProvider: Type.Intersect([
      RepositoryProviderSchema,
      Type.Any({ description: 'The repository provider.' }),
    ]),
    syncType: Type.Intersect([
      SyncTypeSchema,
      Type.Any({ description: 'The repository sync type.' }),
    ]),
  },
  { ref: 'GetRepositorySyncStatusInput' },
)

export type GetRepositorySyncStatusInput = Static<typeof GetRepositorySyncStatusInputSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const ResourceCountsSummarySchema = Type.Object(
  {
    behindMajor: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of resources of this type in the Amazon Web Services account that need a major template version update.',
        }),
      ]),
    ),
    behindMinor: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of resources of this type in the Amazon Web Services account that need a minor template version update.',
        }),
      ]),
    ),
    failed: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of resources of this type in the Amazon Web Services account that failed to deploy.',
        }),
      ]),
    ),
    total: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The total number of resources of this type in the Amazon Web Services account.',
      }),
    ]),
    upToDate: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of resources of this type in the Amazon Web Services account that are up-to-date with their template.',
        }),
      ]),
    ),
  },
  { ref: 'ResourceCountsSummary', description: 'Summary counts of each Proton resource types.' },
)

export type ResourceCountsSummary = Static<typeof ResourceCountsSummarySchema>

export const CountsSummarySchema = Type.Object(
  {
    components: Type.Optional(
      Type.Intersect([
        ResourceCountsSummarySchema,
        Type.Any({
          description:
            "<p>The total number of components in the Amazon Web Services account.</p> <p>The semantics of the <code>components</code> field are different from the semantics of results for other infrastructure-provisioning resources. That's because at this time components don't have associated templates, therefore they don't have the concept of staleness. The <code>components</code> object will only contain <code>total</code> and <code>failed</code> members.</p>",
        }),
      ]),
    ),
    environmentTemplates: Type.Optional(
      Type.Intersect([
        ResourceCountsSummarySchema,
        Type.Any({
          description:
            'The total number of environment templates in the Amazon Web Services account. The <code>environmentTemplates</code> object will only contain <code>total</code> members.',
        }),
      ]),
    ),
    environments: Type.Optional(
      Type.Intersect([
        ResourceCountsSummarySchema,
        Type.Any({
          description:
            'The staleness counts for Proton environments in the Amazon Web Services account. The <code>environments</code> object will only contain <code>total</code> members.',
        }),
      ]),
    ),
    pipelines: Type.Optional(
      Type.Intersect([
        ResourceCountsSummarySchema,
        Type.Any({
          description:
            'The staleness counts for Proton pipelines in the Amazon Web Services account.',
        }),
      ]),
    ),
    serviceInstances: Type.Optional(
      Type.Intersect([
        ResourceCountsSummarySchema,
        Type.Any({
          description:
            'The staleness counts for Proton service instances in the Amazon Web Services account.',
        }),
      ]),
    ),
    serviceTemplates: Type.Optional(
      Type.Intersect([
        ResourceCountsSummarySchema,
        Type.Any({
          description:
            'The total number of service templates in the Amazon Web Services account. The <code>serviceTemplates</code> object will only contain <code>total</code> members.',
        }),
      ]),
    ),
    services: Type.Optional(
      Type.Intersect([
        ResourceCountsSummarySchema,
        Type.Any({
          description:
            'The staleness counts for Proton services in the Amazon Web Services account.',
        }),
      ]),
    ),
  },
  { ref: 'CountsSummary', description: 'Summary counts of each Proton resource type.' },
)

export type CountsSummary = Static<typeof CountsSummarySchema>

export const GetResourcesSummaryOutputSchema = Type.Object(
  {
    counts: Type.Intersect([
      CountsSummarySchema,
      Type.Any({ description: 'Summary counts of each Proton resource type.' }),
    ]),
  },
  { ref: 'GetResourcesSummaryOutput' },
)

export type GetResourcesSummaryOutput = Static<typeof GetResourcesSummaryOutputSchema>

export const GetResourcesSummaryInputSchema = Type.Object({}, { ref: 'GetResourcesSummaryInput' })

export type GetResourcesSummaryInput = Static<typeof GetResourcesSummaryInputSchema>

export const GetServiceOutputSchema = Type.Object(
  {
    service: Type.Optional(
      Type.Intersect([
        ServiceSchema,
        Type.Any({ description: 'The detailed data of the requested service.' }),
      ]),
    ),
  },
  { ref: 'GetServiceOutput' },
)

export type GetServiceOutput = Static<typeof GetServiceOutputSchema>

export const GetServiceInputSchema = Type.Object(
  {
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description: 'The name of the service that you want to get the detailed data for.',
      }),
    ]),
  },
  { ref: 'GetServiceInput' },
)

export type GetServiceInput = Static<typeof GetServiceInputSchema>

export const GetServiceInstanceOutputSchema = Type.Object(
  {
    serviceInstance: Type.Intersect([
      ServiceInstanceSchema,
      Type.Any({ description: 'The detailed data of the requested service instance.' }),
    ]),
  },
  { ref: 'GetServiceInstanceOutput' },
)

export type GetServiceInstanceOutput = Static<typeof GetServiceInstanceOutputSchema>

export const GetServiceInstanceInputSchema = Type.Object(
  {
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description: 'The name of a service instance that you want to get the detailed data for.',
      }),
    ]),
    serviceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description: 'The name of the service that you want the service instance input for.',
      }),
    ]),
  },
  { ref: 'GetServiceInstanceInput' },
)

export type GetServiceInstanceInput = Static<typeof GetServiceInstanceInputSchema>

export const SHASchema = Type.String({ ref: 'SHA', minLength: 1, maxLength: 255 })

export type SHA = Static<typeof SHASchema>

export const RevisionSchema = Type.Object(
  {
    branch: Type.Intersect([
      GitBranchNameSchema,
      Type.Any({ description: 'The repository branch.' }),
    ]),
    directory: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The repository directory changed by a commit and push that activated the sync attempt.',
      }),
    ]),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The repository name.' }),
    ]),
    repositoryProvider: Type.Intersect([
      RepositoryProviderSchema,
      Type.Any({ description: 'The repository provider.' }),
    ]),
    sha: Type.Intersect([
      SHASchema,
      Type.Any({ description: 'The secure hash algorithm (SHA) hash for the revision.' }),
    ]),
  },
  {
    ref: 'Revision',
    description: 'Revision detail data for a commit and push that activates a sync attempt',
  },
)

export type Revision = Static<typeof RevisionSchema>

export const ResourceSyncEventSchema = Type.Object(
  {
    event: Type.Intersect([StringSchema, Type.Any({ description: 'A resource sync event.' })]),
    externalId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The external ID for the event.' })]),
    ),
    time: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the event occurred.' }),
    ]),
    type: Type.Intersect([StringSchema, Type.Any({ description: 'The type of event.' })]),
  },
  { ref: 'ResourceSyncEvent', description: 'Detail data for a resource sync event.' },
)

export type ResourceSyncEvent = Static<typeof ResourceSyncEventSchema>

export const ResourceSyncEventsSchema = Type.Array(ResourceSyncEventSchema, {
  ref: 'ResourceSyncEvents',
})

export type ResourceSyncEvents = Static<typeof ResourceSyncEventsSchema>

export const ResourceSyncStatusSchema = Type.Union(
  [
    Type.Literal('INITIATED'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('SUCCEEDED'),
    Type.Literal('FAILED'),
  ],
  { ref: 'ResourceSyncStatus' },
)

export type ResourceSyncStatus = Static<typeof ResourceSyncStatusSchema>

export const ResourceSyncAttemptSchema = Type.Object(
  {
    events: Type.Intersect([
      ResourceSyncEventsSchema,
      Type.Any({ description: 'An array of events with detail data.' }),
    ]),
    initialRevision: Type.Intersect([
      RevisionSchema,
      Type.Any({ description: 'Detail data for the initial repository commit, path and push.' }),
    ]),
    startedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the sync attempt started.' }),
    ]),
    status: Type.Intersect([
      ResourceSyncStatusSchema,
      Type.Any({ description: 'The status of the sync attempt.' }),
    ]),
    target: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The resource that is synced to.' }),
    ]),
    targetRevision: Type.Intersect([
      RevisionSchema,
      Type.Any({ description: 'Detail data for the target revision.' }),
    ]),
  },
  {
    ref: 'ResourceSyncAttempt',
    description: 'Detail data for a resource sync attempt activated by a push to a repository.',
  },
)

export type ResourceSyncAttempt = Static<typeof ResourceSyncAttemptSchema>

export const GetServiceInstanceSyncStatusOutputSchema = Type.Object(
  {
    desiredState: Type.Optional(
      Type.Intersect([
        RevisionSchema,
        Type.Any({
          description: "The service instance sync desired state that's returned by Proton",
        }),
      ]),
    ),
    latestSuccessfulSync: Type.Optional(
      Type.Intersect([
        ResourceSyncAttemptSchema,
        Type.Any({
          description: 'The detailed data of the latest successful sync with the service instance.',
        }),
      ]),
    ),
    latestSync: Type.Optional(
      Type.Intersect([
        ResourceSyncAttemptSchema,
        Type.Any({
          description: 'The detailed data of the latest sync with the service instance.',
        }),
      ]),
    ),
  },
  { ref: 'GetServiceInstanceSyncStatusOutput' },
)

export type GetServiceInstanceSyncStatusOutput = Static<
  typeof GetServiceInstanceSyncStatusOutputSchema
>

export const GetServiceInstanceSyncStatusInputSchema = Type.Object(
  {
    serviceInstanceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description: 'The name of the service instance that you want the sync status input for.',
      }),
    ]),
    serviceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service that the service instance belongs to.' }),
    ]),
  },
  { ref: 'GetServiceInstanceSyncStatusInput' },
)

export type GetServiceInstanceSyncStatusInput = Static<
  typeof GetServiceInstanceSyncStatusInputSchema
>

export const SyncBlockerContextSchema = Type.Object(
  {
    key: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The key for the sync blocker context.' }),
    ]),
    value: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The value of the sync blocker context.' }),
    ]),
  },
  { ref: 'SyncBlockerContext', description: 'Detailed data of the context of the sync blocker.' },
)

export type SyncBlockerContext = Static<typeof SyncBlockerContextSchema>

export const SyncBlockerContextsSchema = Type.Array(SyncBlockerContextSchema, {
  ref: 'SyncBlockerContexts',
})

export type SyncBlockerContexts = Static<typeof SyncBlockerContextsSchema>

export const BlockerStatusSchema = Type.Union([Type.Literal('ACTIVE'), Type.Literal('RESOLVED')], {
  ref: 'BlockerStatus',
})

export type BlockerStatus = Static<typeof BlockerStatusSchema>

export const BlockerTypeSchema = Type.Literal('AUTOMATED', { ref: 'BlockerType' })

export type BlockerType = Static<typeof BlockerTypeSchema>

export const SyncBlockerSchema = Type.Object(
  {
    contexts: Type.Optional(
      Type.Intersect([
        SyncBlockerContextsSchema,
        Type.Any({ description: 'The contexts for the sync blocker.' }),
      ]),
    ),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the sync blocker was created.' }),
    ]),
    createdReason: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The reason why the sync blocker was created.' }),
    ]),
    id: Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the sync blocker.' })]),
    resolvedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time the sync blocker was resolved.' }),
      ]),
    ),
    resolvedReason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The reason the sync blocker was resolved.' }),
      ]),
    ),
    status: Type.Intersect([
      BlockerStatusSchema,
      Type.Any({ description: 'The status of the sync blocker.' }),
    ]),
    type: Type.Intersect([
      BlockerTypeSchema,
      Type.Any({ description: 'The type of the sync blocker.' }),
    ]),
  },
  { ref: 'SyncBlocker', description: 'Detailed data of the sync blocker.' },
)

export type SyncBlocker = Static<typeof SyncBlockerSchema>

export const LatestSyncBlockersSchema = Type.Array(SyncBlockerSchema, { ref: 'LatestSyncBlockers' })

export type LatestSyncBlockers = Static<typeof LatestSyncBlockersSchema>

export const ServiceSyncBlockerSummarySchema = Type.Object(
  {
    latestBlockers: Type.Optional(
      Type.Intersect([
        LatestSyncBlockersSchema,
        Type.Any({ description: 'The latest active blockers for the synced service.' }),
      ]),
    ),
    serviceInstanceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the service instance that you want sync your service configuration with.',
        }),
      ]),
    ),
    serviceName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name of the service that you want to get the sync blocker summary for. If given a service instance name and a service name, it will return the blockers only applying to the instance that is blocked.</p> <p>If given only a service name, it will return the blockers that apply to all of the instances. In order to get the blockers for a single instance, you will need to make two distinct calls, one to get the sync blocker summary for the service and the other to get the sync blocker for the service instance.</p>',
      }),
    ]),
  },
  {
    ref: 'ServiceSyncBlockerSummary',
    description:
      '<p>If a service instance is manually updated, Proton wants to prevent accidentally overriding a manual change.</p> <p>A blocker is created because of the manual update or deletion of a service instance. The summary describes the blocker as being active or resolved.</p>',
  },
)

export type ServiceSyncBlockerSummary = Static<typeof ServiceSyncBlockerSummarySchema>

export const GetServiceSyncBlockerSummaryOutputSchema = Type.Object(
  {
    serviceSyncBlockerSummary: Type.Optional(
      Type.Intersect([
        ServiceSyncBlockerSummarySchema,
        Type.Any({
          description: 'The detailed data of the requested service sync blocker summary.',
        }),
      ]),
    ),
  },
  { ref: 'GetServiceSyncBlockerSummaryOutput' },
)

export type GetServiceSyncBlockerSummaryOutput = Static<
  typeof GetServiceSyncBlockerSummaryOutputSchema
>

export const GetServiceSyncBlockerSummaryInputSchema = Type.Object(
  {
    serviceInstanceName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            'The name of the service instance that you want to get the service sync blocker summary for. If given bothe the instance name and the service name, only the instance is blocked.',
        }),
      ]),
    ),
    serviceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          'The name of the service that you want to get the service sync blocker summary for. If given only the service name, all instances are blocked.',
      }),
    ]),
  },
  { ref: 'GetServiceSyncBlockerSummaryInput' },
)

export type GetServiceSyncBlockerSummaryInput = Static<
  typeof GetServiceSyncBlockerSummaryInputSchema
>

export const GetServiceSyncConfigOutputSchema = Type.Object(
  {
    serviceSyncConfig: Type.Optional(
      Type.Intersect([
        ServiceSyncConfigSchema,
        Type.Any({ description: 'The detailed data of the requested service sync configuration.' }),
      ]),
    ),
  },
  { ref: 'GetServiceSyncConfigOutput' },
)

export type GetServiceSyncConfigOutput = Static<typeof GetServiceSyncConfigOutputSchema>

export const GetServiceSyncConfigInputSchema = Type.Object(
  {
    serviceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          'The name of the service that you want to get the service sync configuration for.',
      }),
    ]),
  },
  { ref: 'GetServiceSyncConfigInput' },
)

export type GetServiceSyncConfigInput = Static<typeof GetServiceSyncConfigInputSchema>

export const GetServiceTemplateOutputSchema = Type.Object(
  {
    serviceTemplate: Type.Intersect([
      ServiceTemplateSchema,
      Type.Any({ description: 'The detailed data of the requested service template.' }),
    ]),
  },
  { ref: 'GetServiceTemplateOutput' },
)

export type GetServiceTemplateOutput = Static<typeof GetServiceTemplateOutputSchema>

export const GetServiceTemplateInputSchema = Type.Object(
  {
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description: 'The name of the service template that you want to get detailed data for.',
      }),
    ]),
  },
  { ref: 'GetServiceTemplateInput' },
)

export type GetServiceTemplateInput = Static<typeof GetServiceTemplateInputSchema>

export const GetServiceTemplateVersionOutputSchema = Type.Object(
  {
    serviceTemplateVersion: Type.Intersect([
      ServiceTemplateVersionSchema,
      Type.Any({ description: 'The detailed data of the requested service template version.' }),
    ]),
  },
  { ref: 'GetServiceTemplateVersionOutput' },
)

export type GetServiceTemplateVersionOutput = Static<typeof GetServiceTemplateVersionOutputSchema>

export const GetServiceTemplateVersionInputSchema = Type.Object(
  {
    majorVersion: Type.Intersect([
      TemplateVersionPartSchema,
      Type.Any({
        description:
          'To get service template major version detail data, include <code>major Version</code>.',
      }),
    ]),
    minorVersion: Type.Intersect([
      TemplateVersionPartSchema,
      Type.Any({
        description:
          'To get service template minor version detail data, include <code>minorVersion</code>.',
      }),
    ]),
    templateName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          'The name of the service template a version of which you want to get detailed data for.',
      }),
    ]),
  },
  { ref: 'GetServiceTemplateVersionInput' },
)

export type GetServiceTemplateVersionInput = Static<typeof GetServiceTemplateVersionInputSchema>

export const GetTemplateSyncConfigOutputSchema = Type.Object(
  {
    templateSyncConfig: Type.Optional(
      Type.Intersect([
        TemplateSyncConfigSchema,
        Type.Any({
          description: "The template sync configuration detail data that's returned by Proton.",
        }),
      ]),
    ),
  },
  { ref: 'GetTemplateSyncConfigOutput' },
)

export type GetTemplateSyncConfigOutput = Static<typeof GetTemplateSyncConfigOutputSchema>

export const GetTemplateSyncConfigInputSchema = Type.Object(
  {
    templateName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The template name.' }),
    ]),
    templateType: Type.Intersect([
      TemplateTypeSchema,
      Type.Any({ description: 'The template type.' }),
    ]),
  },
  { ref: 'GetTemplateSyncConfigInput' },
)

export type GetTemplateSyncConfigInput = Static<typeof GetTemplateSyncConfigInputSchema>

export const GetTemplateSyncStatusOutputSchema = Type.Object(
  {
    desiredState: Type.Optional(
      Type.Intersect([
        RevisionSchema,
        Type.Any({ description: "The template sync desired state that's returned by Proton." }),
      ]),
    ),
    latestSuccessfulSync: Type.Optional(
      Type.Intersect([
        ResourceSyncAttemptSchema,
        Type.Any({
          description: "The details of the last successful sync that's returned by Proton.",
        }),
      ]),
    ),
    latestSync: Type.Optional(
      Type.Intersect([
        ResourceSyncAttemptSchema,
        Type.Any({ description: "The details of the last sync that's returned by Proton." }),
      ]),
    ),
  },
  { ref: 'GetTemplateSyncStatusOutput' },
)

export type GetTemplateSyncStatusOutput = Static<typeof GetTemplateSyncStatusOutputSchema>

export const GetTemplateSyncStatusInputSchema = Type.Object(
  {
    templateName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The template name.' }),
    ]),
    templateType: Type.Intersect([
      TemplateTypeSchema,
      Type.Any({ description: 'The template type.' }),
    ]),
    templateVersion: Type.Intersect([
      TemplateVersionPartSchema,
      Type.Any({ description: 'The template major version.' }),
    ]),
  },
  { ref: 'GetTemplateSyncStatusInput' },
)

export type GetTemplateSyncStatusInput = Static<typeof GetTemplateSyncStatusInputSchema>

export const EmptyNextTokenSchema = Type.String({
  ref: 'EmptyNextToken',
  minLength: 0,
  maxLength: 0,
})

export type EmptyNextToken = Static<typeof EmptyNextTokenSchema>

export const OutputKeySchema = Type.String({ ref: 'OutputKey', minLength: 1, maxLength: 1024 })

export type OutputKey = Static<typeof OutputKeySchema>

export const OutputValueStringSchema = Type.String({
  ref: 'OutputValueString',
  minLength: 1,
  maxLength: 1024,
})

export type OutputValueString = Static<typeof OutputValueStringSchema>

export const OutputSchema = Type.Object(
  {
    key: Type.Optional(
      Type.Intersect([OutputKeySchema, Type.Any({ description: 'The output key.' })]),
    ),
    valueString: Type.Optional(
      Type.Intersect([OutputValueStringSchema, Type.Any({ description: 'The output value.' })]),
    ),
  },
  { ref: 'Output', description: 'An infrastructure as code defined resource output.' },
)

export type Output = Static<typeof OutputSchema>

export const OutputsListSchema = Type.Array(OutputSchema, { ref: 'OutputsList' })

export type OutputsList = Static<typeof OutputsListSchema>

export const ListComponentOutputsOutputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        EmptyNextTokenSchema,
        Type.Any({
          description:
            'A token that indicates the location of the next output in the array of outputs, after the list of outputs that was previously requested.',
        }),
      ]),
    ),
    outputs: Type.Intersect([
      OutputsListSchema,
      Type.Any({ description: 'An array of component Infrastructure as Code (IaC) outputs.' }),
    ]),
  },
  { ref: 'ListComponentOutputsOutput' },
)

export type ListComponentOutputsOutput = Static<typeof ListComponentOutputsOutputSchema>

export const ListComponentOutputsInputSchema = Type.Object(
  {
    componentName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the component whose outputs you want.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        EmptyNextTokenSchema,
        Type.Any({
          description:
            'A token that indicates the location of the next output in the array of outputs, after the list of outputs that was previously requested.',
        }),
      ]),
    ),
  },
  { ref: 'ListComponentOutputsInput' },
)

export type ListComponentOutputsInput = Static<typeof ListComponentOutputsInputSchema>

export const ProvisionedResourceIdentifierSchema = Type.String({
  ref: 'ProvisionedResourceIdentifier',
  minLength: 1,
  maxLength: 200,
})

export type ProvisionedResourceIdentifier = Static<typeof ProvisionedResourceIdentifierSchema>

export const ProvisionedResourceNameSchema = Type.String({
  ref: 'ProvisionedResourceName',
  minLength: 1,
  maxLength: 200,
})

export type ProvisionedResourceName = Static<typeof ProvisionedResourceNameSchema>

export const ProvisionedResourceEngineSchema = Type.Union(
  [Type.Literal('CLOUDFORMATION'), Type.Literal('TERRAFORM')],
  { ref: 'ProvisionedResourceEngine', description: 'List of provisioning engines' },
)

export type ProvisionedResourceEngine = Static<typeof ProvisionedResourceEngineSchema>

export const ProvisionedResourceSchema = Type.Object(
  {
    identifier: Type.Optional(
      Type.Intersect([
        ProvisionedResourceIdentifierSchema,
        Type.Any({ description: 'The provisioned resource identifier.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        ProvisionedResourceNameSchema,
        Type.Any({ description: 'The provisioned resource name.' }),
      ]),
    ),
    provisioningEngine: Type.Optional(
      Type.Intersect([
        ProvisionedResourceEngineSchema,
        Type.Any({
          description:
            '<p>The resource provisioning engine. At this time, <code>CLOUDFORMATION</code> can be used for Amazon Web Services-managed provisioning, and <code>TERRAFORM</code> can be used for self-managed provisioning.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-works-prov-methods.html#ag-works-prov-methods-self">Self-managed provisioning</a> in the <i>Proton User Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ProvisionedResource', description: 'Detail data for a provisioned resource.' },
)

export type ProvisionedResource = Static<typeof ProvisionedResourceSchema>

export const ProvisionedResourceListSchema = Type.Array(ProvisionedResourceSchema, {
  ref: 'ProvisionedResourceList',
})

export type ProvisionedResourceList = Static<typeof ProvisionedResourceListSchema>

export const ListComponentProvisionedResourcesOutputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        EmptyNextTokenSchema,
        Type.Any({
          description:
            'A token that indicates the location of the next provisioned resource in the array of provisioned resources, after the current requested list of provisioned resources.',
        }),
      ]),
    ),
    provisionedResources: Type.Intersect([
      ProvisionedResourceListSchema,
      Type.Any({ description: 'An array of provisioned resources for a component.' }),
    ]),
  },
  { ref: 'ListComponentProvisionedResourcesOutput' },
)

export type ListComponentProvisionedResourcesOutput = Static<
  typeof ListComponentProvisionedResourcesOutputSchema
>

export const ListComponentProvisionedResourcesInputSchema = Type.Object(
  {
    componentName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the component whose provisioned resources you want.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        EmptyNextTokenSchema,
        Type.Any({
          description:
            'A token that indicates the location of the next provisioned resource in the array of provisioned resources, after the list of provisioned resources that was previously requested.',
        }),
      ]),
    ),
  },
  { ref: 'ListComponentProvisionedResourcesInput' },
)

export type ListComponentProvisionedResourcesInput = Static<
  typeof ListComponentProvisionedResourcesInputSchema
>

export const ComponentSummarySchema = Type.Object(
  {
    arn: Type.Intersect([
      ComponentArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the component.' }),
    ]),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the component was created.' }),
    ]),
    deploymentStatus: Type.Intersect([
      DeploymentStatusSchema,
      Type.Any({ description: 'The component deployment status.' }),
    ]),
    deploymentStatusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({ description: 'The message associated with the component deployment status.' }),
      ]),
    ),
    environmentName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description: 'The name of the Proton environment that this component is associated with.',
      }),
    ]),
    lastDeploymentAttemptedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The time when a deployment of the component was last attempted.',
        }),
      ]),
    ),
    lastDeploymentSucceededAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time when the component was last deployed successfully.' }),
      ]),
    ),
    lastModifiedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the component was last modified.' }),
    ]),
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the component.' }),
    ]),
    serviceInstanceName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            'The name of the service instance that this component is attached to. Provided when a component is attached to a service instance.',
        }),
      ]),
    ),
    serviceName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            'The name of the service that <code>serviceInstanceName</code> is associated with. Provided when a component is attached to a service instance.',
        }),
      ]),
    ),
  },
  {
    ref: 'ComponentSummary',
    description:
      '<p>Summary data of an Proton component resource.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
  },
)

export type ComponentSummary = Static<typeof ComponentSummarySchema>

export const ComponentSummaryListSchema = Type.Array(ComponentSummarySchema, {
  ref: 'ComponentSummaryList',
})

export type ComponentSummaryList = Static<typeof ComponentSummaryListSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken', pattern: '^[A-Za-z0-9+=/]+$' })

export type NextToken = Static<typeof NextTokenSchema>

export const ListComponentsOutputSchema = Type.Object(
  {
    components: Type.Intersect([
      ComponentSummaryListSchema,
      Type.Any({ description: 'An array of components with summary data.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates the location of the next component in the array of components, after the current requested list of components.',
        }),
      ]),
    ),
  },
  { ref: 'ListComponentsOutput' },
)

export type ListComponentsOutput = Static<typeof ListComponentsOutputSchema>

export const MaxPageResultsSchema = Type.Integer({
  ref: 'MaxPageResults',
  minimum: 1,
  maximum: 100,
})

export type MaxPageResults = Static<typeof MaxPageResultsSchema>

export const ListComponentsInputSchema = Type.Object(
  {
    environmentName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            'The name of an environment for result list filtering. Proton returns components associated with the environment or attached to service instances running in it.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxPageResultsSchema,
        Type.Any({ description: 'The maximum number of components to list.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates the location of the next component in the array of components, after the list of components that was previously requested.',
        }),
      ]),
    ),
    serviceInstanceName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            'The name of a service instance for result list filtering. Proton returns the component attached to the service instance, if any.',
        }),
      ]),
    ),
    serviceName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            'The name of a service for result list filtering. Proton returns components attached to service instances of the service.',
        }),
      ]),
    ),
  },
  { ref: 'ListComponentsInput' },
)

export type ListComponentsInput = Static<typeof ListComponentsInputSchema>

export const EnvironmentAccountConnectionSummarySchema = Type.Object(
  {
    arn: Type.Intersect([
      EnvironmentAccountConnectionArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the environment account connection.',
      }),
    ]),
    componentRoleArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the IAM service role that Proton uses when provisioning directly defined components in the associated environment account. It determines the scope of infrastructure that a component can provision in the account.</p> <p>The environment account connection must have a <code>componentRoleArn</code> to allow directly defined components to be associated with any environments running in the account.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
        }),
      ]),
    ),
    environmentAccountId: Type.Intersect([
      AwsAccountIdSchema,
      Type.Any({
        description:
          "The ID of the environment account that's connected to the environment account connection.",
      }),
    ]),
    environmentName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          "The name of the environment that's associated with the environment account connection.",
      }),
    ]),
    id: Type.Intersect([
      EnvironmentAccountConnectionIdSchema,
      Type.Any({ description: 'The ID of the environment account connection.' }),
    ]),
    lastModifiedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The time when the environment account connection was last modified.',
      }),
    ]),
    managementAccountId: Type.Intersect([
      AwsAccountIdSchema,
      Type.Any({
        description:
          "The ID of the management account that's connected to the environment account connection.",
      }),
    ]),
    requestedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The time when the environment account connection request was made.',
      }),
    ]),
    roleArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          "The IAM service role that's associated with the environment account connection.",
      }),
    ]),
    status: Type.Intersect([
      EnvironmentAccountConnectionStatusSchema,
      Type.Any({ description: 'The status of the environment account connection.' }),
    ]),
  },
  {
    ref: 'EnvironmentAccountConnectionSummary',
    description: 'Summary data of an Proton environment account connection resource.',
  },
)

export type EnvironmentAccountConnectionSummary = Static<
  typeof EnvironmentAccountConnectionSummarySchema
>

export const EnvironmentAccountConnectionSummaryListSchema = Type.Array(
  EnvironmentAccountConnectionSummarySchema,
  { ref: 'EnvironmentAccountConnectionSummaryList' },
)

export type EnvironmentAccountConnectionSummaryList = Static<
  typeof EnvironmentAccountConnectionSummaryListSchema
>

export const ListEnvironmentAccountConnectionsOutputSchema = Type.Object(
  {
    environmentAccountConnections: Type.Intersect([
      EnvironmentAccountConnectionSummaryListSchema,
      Type.Any({
        description:
          "An array of environment account connections with details that's returned by Proton. ",
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates the location of the next environment account connection in the array of environment account connections, after the current requested list of environment account connections.',
        }),
      ]),
    ),
  },
  { ref: 'ListEnvironmentAccountConnectionsOutput' },
)

export type ListEnvironmentAccountConnectionsOutput = Static<
  typeof ListEnvironmentAccountConnectionsOutputSchema
>

export const EnvironmentAccountConnectionRequesterAccountTypeSchema = Type.Union(
  [Type.Literal('MANAGEMENT_ACCOUNT'), Type.Literal('ENVIRONMENT_ACCOUNT')],
  { ref: 'EnvironmentAccountConnectionRequesterAccountType' },
)

export type EnvironmentAccountConnectionRequesterAccountType = Static<
  typeof EnvironmentAccountConnectionRequesterAccountTypeSchema
>

export const EnvironmentAccountConnectionStatusListSchema = Type.Array(
  EnvironmentAccountConnectionStatusSchema,
  { ref: 'EnvironmentAccountConnectionStatusList' },
)

export type EnvironmentAccountConnectionStatusList = Static<
  typeof EnvironmentAccountConnectionStatusListSchema
>

export const ListEnvironmentAccountConnectionsInputSchema = Type.Object(
  {
    environmentName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            "The environment name that's associated with each listed environment account connection.",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxPageResultsSchema,
        Type.Any({ description: 'The maximum number of environment account connections to list.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates the location of the next environment account connection in the array of environment account connections, after the list of environment account connections that was previously requested.',
        }),
      ]),
    ),
    requestedBy: Type.Intersect([
      EnvironmentAccountConnectionRequesterAccountTypeSchema,
      Type.Any({
        description:
          'The type of account making the <code>ListEnvironmentAccountConnections</code> request.',
      }),
    ]),
    statuses: Type.Optional(
      Type.Intersect([
        EnvironmentAccountConnectionStatusListSchema,
        Type.Any({
          description: 'The status details for each listed environment account connection.',
        }),
      ]),
    ),
  },
  { ref: 'ListEnvironmentAccountConnectionsInput' },
)

export type ListEnvironmentAccountConnectionsInput = Static<
  typeof ListEnvironmentAccountConnectionsInputSchema
>

export const ListEnvironmentOutputsOutputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        EmptyNextTokenSchema,
        Type.Any({
          description:
            'A token that indicates the location of the next environment output in the array of environment outputs, after the current requested list of environment outputs.',
        }),
      ]),
    ),
    outputs: Type.Intersect([
      OutputsListSchema,
      Type.Any({ description: 'An array of environment outputs with detail data.' }),
    ]),
  },
  { ref: 'ListEnvironmentOutputsOutput' },
)

export type ListEnvironmentOutputsOutput = Static<typeof ListEnvironmentOutputsOutputSchema>

export const ListEnvironmentOutputsInputSchema = Type.Object(
  {
    environmentName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The environment name.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        EmptyNextTokenSchema,
        Type.Any({
          description:
            'A token that indicates the location of the next environment output in the array of environment outputs, after the list of environment outputs that was previously requested.',
        }),
      ]),
    ),
  },
  { ref: 'ListEnvironmentOutputsInput' },
)

export type ListEnvironmentOutputsInput = Static<typeof ListEnvironmentOutputsInputSchema>

export const ListEnvironmentProvisionedResourcesOutputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        EmptyNextTokenSchema,
        Type.Any({
          description:
            'A token that indicates the location of the next environment provisioned resource in the array of provisioned resources, after the current requested list of environment provisioned resources.',
        }),
      ]),
    ),
    provisionedResources: Type.Intersect([
      ProvisionedResourceListSchema,
      Type.Any({ description: 'An array of environment provisioned resources.' }),
    ]),
  },
  { ref: 'ListEnvironmentProvisionedResourcesOutput' },
)

export type ListEnvironmentProvisionedResourcesOutput = Static<
  typeof ListEnvironmentProvisionedResourcesOutputSchema
>

export const ListEnvironmentProvisionedResourcesInputSchema = Type.Object(
  {
    environmentName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The environment name.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        EmptyNextTokenSchema,
        Type.Any({
          description:
            'A token that indicates the location of the next environment provisioned resource in the array of environment provisioned resources, after the list of environment provisioned resources that was previously requested.',
        }),
      ]),
    ),
  },
  { ref: 'ListEnvironmentProvisionedResourcesInput' },
)

export type ListEnvironmentProvisionedResourcesInput = Static<
  typeof ListEnvironmentProvisionedResourcesInputSchema
>

export const EnvironmentTemplateVersionSummarySchema = Type.Object(
  {
    arn: Type.Intersect([
      EnvironmentTemplateVersionArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the version of an environment template.',
      }),
    ]),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The time when the version of an environment template was created.',
      }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the version of an environment template.' }),
      ]),
    ),
    lastModifiedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The time when the version of an environment template was last modified.',
      }),
    ]),
    majorVersion: Type.Intersect([
      TemplateVersionPartSchema,
      Type.Any({
        description:
          "The latest major version that's associated with the version of an environment template.",
      }),
    ]),
    minorVersion: Type.Intersect([
      TemplateVersionPartSchema,
      Type.Any({ description: 'The version of an environment template.' }),
    ]),
    recommendedMinorVersion: Type.Optional(
      Type.Intersect([
        TemplateVersionPartSchema,
        Type.Any({ description: 'The recommended minor version of the environment template.' }),
      ]),
    ),
    status: Type.Intersect([
      TemplateVersionStatusSchema,
      Type.Any({ description: 'The status of the version of an environment template.' }),
    ]),
    statusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({ description: 'The status message of the version of an environment template.' }),
      ]),
    ),
    templateName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the environment template.' }),
    ]),
  },
  {
    ref: 'EnvironmentTemplateVersionSummary',
    description: 'A summary of the version of an environment template detail data.',
  },
)

export type EnvironmentTemplateVersionSummary = Static<
  typeof EnvironmentTemplateVersionSummarySchema
>

export const EnvironmentTemplateVersionSummaryListSchema = Type.Array(
  EnvironmentTemplateVersionSummarySchema,
  { ref: 'EnvironmentTemplateVersionSummaryList' },
)

export type EnvironmentTemplateVersionSummaryList = Static<
  typeof EnvironmentTemplateVersionSummaryListSchema
>

export const ListEnvironmentTemplateVersionsOutputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates the location of the next major or minor version in the array of major or minor versions of an environment template, after the list of major or minor versions that was previously requested.',
        }),
      ]),
    ),
    templateVersions: Type.Intersect([
      EnvironmentTemplateVersionSummaryListSchema,
      Type.Any({
        description: 'An array of major or minor versions of an environment template detail data.',
      }),
    ]),
  },
  { ref: 'ListEnvironmentTemplateVersionsOutput' },
)

export type ListEnvironmentTemplateVersionsOutput = Static<
  typeof ListEnvironmentTemplateVersionsOutputSchema
>

export const ListEnvironmentTemplateVersionsInputSchema = Type.Object(
  {
    majorVersion: Type.Optional(
      Type.Intersect([
        TemplateVersionPartSchema,
        Type.Any({
          description:
            '<p>To view a list of minor of versions under a major version of an environment template, include <code>major Version</code>.</p> <p>To view a list of major versions of an environment template, <i>exclude</i> <code>major Version</code>.</p>',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxPageResultsSchema,
        Type.Any({
          description:
            'The maximum number of major or minor versions of an environment template to list.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates the location of the next major or minor version in the array of major or minor versions of an environment template, after the list of major or minor versions that was previously requested.',
        }),
      ]),
    ),
    templateName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the environment template.' }),
    ]),
  },
  { ref: 'ListEnvironmentTemplateVersionsInput' },
)

export type ListEnvironmentTemplateVersionsInput = Static<
  typeof ListEnvironmentTemplateVersionsInputSchema
>

export const EnvironmentTemplateSummarySchema = Type.Object(
  {
    arn: Type.Intersect([
      EnvironmentTemplateArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the environment template.' }),
    ]),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the environment template was created.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the environment template.' }),
      ]),
    ),
    displayName: Type.Optional(
      Type.Intersect([
        DisplayNameSchema,
        Type.Any({
          description:
            'The name of the environment template as displayed in the developer interface.',
        }),
      ]),
    ),
    lastModifiedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the environment template was last modified.' }),
    ]),
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the environment template.' }),
    ]),
    provisioning: Type.Optional(
      Type.Intersect([
        ProvisioningSchema,
        Type.Any({
          description:
            'When included, indicates that the environment template is for customer provisioned and managed infrastructure.',
        }),
      ]),
    ),
    recommendedVersion: Type.Optional(
      Type.Intersect([
        FullTemplateVersionNumberSchema,
        Type.Any({ description: 'The recommended version of the environment template.' }),
      ]),
    ),
  },
  { ref: 'EnvironmentTemplateSummary', description: 'The environment template data.' },
)

export type EnvironmentTemplateSummary = Static<typeof EnvironmentTemplateSummarySchema>

export const EnvironmentTemplateSummaryListSchema = Type.Array(EnvironmentTemplateSummarySchema, {
  ref: 'EnvironmentTemplateSummaryList',
})

export type EnvironmentTemplateSummaryList = Static<typeof EnvironmentTemplateSummaryListSchema>

export const ListEnvironmentTemplatesOutputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates the location of the next environment template in the array of environment templates, after the current requested list of environment templates.',
        }),
      ]),
    ),
    templates: Type.Intersect([
      EnvironmentTemplateSummaryListSchema,
      Type.Any({ description: 'An array of environment templates with detail data.' }),
    ]),
  },
  { ref: 'ListEnvironmentTemplatesOutput' },
)

export type ListEnvironmentTemplatesOutput = Static<typeof ListEnvironmentTemplatesOutputSchema>

export const ListEnvironmentTemplatesInputSchema = Type.Object(
  {
    maxResults: Type.Optional(
      Type.Intersect([
        MaxPageResultsSchema,
        Type.Any({ description: 'The maximum number of environment templates to list.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates the location of the next environment template in the array of environment templates, after the list of environment templates that was previously requested.',
        }),
      ]),
    ),
  },
  { ref: 'ListEnvironmentTemplatesInput' },
)

export type ListEnvironmentTemplatesInput = Static<typeof ListEnvironmentTemplatesInputSchema>

export const EnvironmentSummarySchema = Type.Object(
  {
    arn: Type.Intersect([
      EnvironmentArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the environment.' }),
    ]),
    componentRoleArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the IAM service role that Proton uses when provisioning directly defined components in this environment. It determines the scope of infrastructure that a component can provision.</p> <p>The environment must have a <code>componentRoleArn</code> to allow directly defined components to be associated with the environment.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
        }),
      ]),
    ),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the environment was created.' }),
    ]),
    deploymentStatus: Type.Intersect([
      DeploymentStatusSchema,
      Type.Any({ description: 'The environment deployment status.' }),
    ]),
    deploymentStatusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({ description: 'An environment deployment status message.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the environment.' }),
      ]),
    ),
    environmentAccountConnectionId: Type.Optional(
      Type.Intersect([
        EnvironmentAccountConnectionIdSchema,
        Type.Any({
          description:
            'The ID of the environment account connection that the environment is associated with.',
        }),
      ]),
    ),
    environmentAccountId: Type.Optional(
      Type.Intersect([
        AwsAccountIdSchema,
        Type.Any({
          description:
            'The ID of the environment account that the environment infrastructure resources are provisioned in.',
        }),
      ]),
    ),
    lastDeploymentAttemptedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The time when a deployment of the environment was last attempted.',
      }),
    ]),
    lastDeploymentSucceededAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the environment was last deployed successfully.' }),
    ]),
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the environment.' }),
    ]),
    protonServiceRoleArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Proton service role that allows Proton to make calls to other services on your behalf.',
        }),
      ]),
    ),
    provisioning: Type.Optional(
      Type.Intersect([
        ProvisioningSchema,
        Type.Any({
          description:
            'When included, indicates that the environment template is for customer provisioned and managed infrastructure.',
        }),
      ]),
    ),
    templateMajorVersion: Type.Intersect([
      TemplateVersionPartSchema,
      Type.Any({ description: 'The major version of the environment template.' }),
    ]),
    templateMinorVersion: Type.Intersect([
      TemplateVersionPartSchema,
      Type.Any({ description: 'The minor version of the environment template.' }),
    ]),
    templateName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the environment template.' }),
    ]),
  },
  {
    ref: 'EnvironmentSummary',
    description:
      'Summary data of an Proton environment resource. An Proton environment is a set of resources shared across Proton services.',
  },
)

export type EnvironmentSummary = Static<typeof EnvironmentSummarySchema>

export const EnvironmentSummaryListSchema = Type.Array(EnvironmentSummarySchema, {
  ref: 'EnvironmentSummaryList',
})

export type EnvironmentSummaryList = Static<typeof EnvironmentSummaryListSchema>

export const ListEnvironmentsOutputSchema = Type.Object(
  {
    environments: Type.Intersect([
      EnvironmentSummaryListSchema,
      Type.Any({ description: 'An array of environment detail data summaries.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates the location of the next environment in the array of environments, after the current requested list of environments.',
        }),
      ]),
    ),
  },
  { ref: 'ListEnvironmentsOutput' },
)

export type ListEnvironmentsOutput = Static<typeof ListEnvironmentsOutputSchema>

export const EnvironmentTemplateFilterSchema = Type.Object(
  {
    majorVersion: Type.Intersect([
      TemplateVersionPartSchema,
      Type.Any({
        description: 'Include <code>majorVersion</code> to filter search for a major version.',
      }),
    ]),
    templateName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description: 'Include <code>templateName</code> to filter search for a template name.',
      }),
    ]),
  },
  { ref: 'EnvironmentTemplateFilter', description: 'A search filter for environment templates.' },
)

export type EnvironmentTemplateFilter = Static<typeof EnvironmentTemplateFilterSchema>

export const EnvironmentTemplateFilterListSchema = Type.Array(EnvironmentTemplateFilterSchema, {
  ref: 'EnvironmentTemplateFilterList',
})

export type EnvironmentTemplateFilterList = Static<typeof EnvironmentTemplateFilterListSchema>

export const ListEnvironmentsInputSchema = Type.Object(
  {
    environmentTemplates: Type.Optional(
      Type.Intersect([
        EnvironmentTemplateFilterListSchema,
        Type.Any({ description: 'An array of the versions of the environment template.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxPageResultsSchema,
        Type.Any({ description: 'The maximum number of environments to list.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates the location of the next environment in the array of environments, after the list of environments that was previously requested.',
        }),
      ]),
    ),
  },
  { ref: 'ListEnvironmentsInput' },
)

export type ListEnvironmentsInput = Static<typeof ListEnvironmentsInputSchema>

export const RepositorySummarySchema = Type.Object(
  {
    arn: Type.Intersect([
      RepositoryArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the linked repository.' }),
    ]),
    connectionArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the of your connection that connects Proton to your repository.',
      }),
    ]),
    name: Type.Intersect([RepositoryNameSchema, Type.Any({ description: 'The repository name.' })]),
    provider: Type.Intersect([
      RepositoryProviderSchema,
      Type.Any({ description: 'The repository provider.' }),
    ]),
  },
  {
    ref: 'RepositorySummary',
    description:
      'Summary data of a linked repository—a repository that has been registered with Proton.',
  },
)

export type RepositorySummary = Static<typeof RepositorySummarySchema>

export const RepositorySummaryListSchema = Type.Array(RepositorySummarySchema, {
  ref: 'RepositorySummaryList',
})

export type RepositorySummaryList = Static<typeof RepositorySummaryListSchema>

export const ListRepositoriesOutputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates the location of the next repository in the array of repositories, after the current requested list of repositories. ',
        }),
      ]),
    ),
    repositories: Type.Intersect([
      RepositorySummaryListSchema,
      Type.Any({ description: 'An array of repository links.' }),
    ]),
  },
  { ref: 'ListRepositoriesOutput' },
)

export type ListRepositoriesOutput = Static<typeof ListRepositoriesOutputSchema>

export const ListRepositoriesInputSchema = Type.Object(
  {
    maxResults: Type.Optional(
      Type.Intersect([
        MaxPageResultsSchema,
        Type.Any({ description: 'The maximum number of repositories to list.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates the location of the next repository in the array of repositories, after the list of repositories previously requested.',
        }),
      ]),
    ),
  },
  { ref: 'ListRepositoriesInput' },
)

export type ListRepositoriesInput = Static<typeof ListRepositoriesInputSchema>

export const RepositorySyncDefinitionSchema = Type.Object(
  {
    branch: Type.Intersect([
      GitBranchNameSchema,
      Type.Any({ description: 'The repository branch.' }),
    ]),
    directory: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The directory in the repository.' }),
    ]),
    parent: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The resource that is synced from.' }),
    ]),
    target: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The resource that is synced to.' }),
    ]),
  },
  { ref: 'RepositorySyncDefinition', description: 'A repository sync definition.' },
)

export type RepositorySyncDefinition = Static<typeof RepositorySyncDefinitionSchema>

export const RepositorySyncDefinitionListSchema = Type.Array(RepositorySyncDefinitionSchema, {
  ref: 'RepositorySyncDefinitionList',
})

export type RepositorySyncDefinitionList = Static<typeof RepositorySyncDefinitionListSchema>

export const ListRepositorySyncDefinitionsOutputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        EmptyNextTokenSchema,
        Type.Any({
          description:
            'A token that indicates the location of the next repository sync definition in the array of repository sync definitions, after the current requested list of repository sync definitions.',
        }),
      ]),
    ),
    syncDefinitions: Type.Intersect([
      RepositorySyncDefinitionListSchema,
      Type.Any({ description: 'An array of repository sync definitions.' }),
    ]),
  },
  { ref: 'ListRepositorySyncDefinitionsOutput' },
)

export type ListRepositorySyncDefinitionsOutput = Static<
  typeof ListRepositorySyncDefinitionsOutputSchema
>

export const ListRepositorySyncDefinitionsInputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        EmptyNextTokenSchema,
        Type.Any({
          description:
            'A token that indicates the location of the next repository sync definition in the array of repository sync definitions, after the list of repository sync definitions previously requested.',
        }),
      ]),
    ),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The repository name.' }),
    ]),
    repositoryProvider: Type.Intersect([
      RepositoryProviderSchema,
      Type.Any({ description: 'The repository provider.' }),
    ]),
    syncType: Type.Intersect([
      SyncTypeSchema,
      Type.Any({
        description: 'The sync type. The only supported value is <code>TEMPLATE_SYNC</code>.',
      }),
    ]),
  },
  { ref: 'ListRepositorySyncDefinitionsInput' },
)

export type ListRepositorySyncDefinitionsInput = Static<
  typeof ListRepositorySyncDefinitionsInputSchema
>

export const ListServiceInstanceOutputsOutputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        EmptyNextTokenSchema,
        Type.Any({
          description:
            'A token that indicates the location of the next output in the array of outputs, after the current requested list of outputs.',
        }),
      ]),
    ),
    outputs: Type.Intersect([
      OutputsListSchema,
      Type.Any({
        description: 'An array of service instance Infrastructure as Code (IaC) outputs.',
      }),
    ]),
  },
  { ref: 'ListServiceInstanceOutputsOutput' },
)

export type ListServiceInstanceOutputsOutput = Static<typeof ListServiceInstanceOutputsOutputSchema>

export const ListServiceInstanceOutputsInputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        EmptyNextTokenSchema,
        Type.Any({
          description:
            'A token that indicates the location of the next output in the array of outputs, after the list of outputs that was previously requested.',
        }),
      ]),
    ),
    serviceInstanceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service instance whose outputs you want.' }),
    ]),
    serviceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          'The name of the service that <code>serviceInstanceName</code> is associated to.',
      }),
    ]),
  },
  { ref: 'ListServiceInstanceOutputsInput' },
)

export type ListServiceInstanceOutputsInput = Static<typeof ListServiceInstanceOutputsInputSchema>

export const ListServiceInstanceProvisionedResourcesOutputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        EmptyNextTokenSchema,
        Type.Any({
          description:
            'A token that indicates the location of the next provisioned resource in the array of provisioned resources, after the current requested list of provisioned resources.',
        }),
      ]),
    ),
    provisionedResources: Type.Intersect([
      ProvisionedResourceListSchema,
      Type.Any({ description: 'An array of provisioned resources for a service instance.' }),
    ]),
  },
  { ref: 'ListServiceInstanceProvisionedResourcesOutput' },
)

export type ListServiceInstanceProvisionedResourcesOutput = Static<
  typeof ListServiceInstanceProvisionedResourcesOutputSchema
>

export const ListServiceInstanceProvisionedResourcesInputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        EmptyNextTokenSchema,
        Type.Any({
          description:
            'A token that indicates the location of the next provisioned resource in the array of provisioned resources, after the list of provisioned resources that was previously requested.',
        }),
      ]),
    ),
    serviceInstanceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description: 'The name of the service instance whose provisioned resources you want.',
      }),
    ]),
    serviceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          'The name of the service that <code>serviceInstanceName</code> is associated to.',
      }),
    ]),
  },
  { ref: 'ListServiceInstanceProvisionedResourcesInput' },
)

export type ListServiceInstanceProvisionedResourcesInput = Static<
  typeof ListServiceInstanceProvisionedResourcesInputSchema
>

export const ServiceInstanceSummarySchema = Type.Object(
  {
    arn: Type.Intersect([
      ServiceInstanceArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the service instance.' }),
    ]),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the service instance was created.' }),
    ]),
    deploymentStatus: Type.Intersect([
      DeploymentStatusSchema,
      Type.Any({ description: 'The service instance deployment status.' }),
    ]),
    deploymentStatusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({ description: 'A service instance deployment status message.' }),
      ]),
    ),
    environmentName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description: 'The name of the environment that the service instance was deployed into.',
      }),
    ]),
    lastDeploymentAttemptedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when a deployment of the service was last attempted.' }),
    ]),
    lastDeploymentSucceededAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the service was last deployed successfully.' }),
    ]),
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service instance.' }),
    ]),
    serviceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service that the service instance belongs to.' }),
    ]),
    templateMajorVersion: Type.Intersect([
      TemplateVersionPartSchema,
      Type.Any({ description: 'The service instance template major version.' }),
    ]),
    templateMinorVersion: Type.Intersect([
      TemplateVersionPartSchema,
      Type.Any({ description: 'The service instance template minor version.' }),
    ]),
    templateName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service template.' }),
    ]),
  },
  {
    ref: 'ServiceInstanceSummary',
    description: 'Summary data of an Proton service instance resource.',
  },
)

export type ServiceInstanceSummary = Static<typeof ServiceInstanceSummarySchema>

export const ServiceInstanceSummaryListSchema = Type.Array(ServiceInstanceSummarySchema, {
  ref: 'ServiceInstanceSummaryList',
})

export type ServiceInstanceSummaryList = Static<typeof ServiceInstanceSummaryListSchema>

export const ListServiceInstancesOutputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates the location of the next service instance in the array of service instances, after the current requested list of service instances.',
        }),
      ]),
    ),
    serviceInstances: Type.Intersect([
      ServiceInstanceSummaryListSchema,
      Type.Any({ description: 'An array of service instances with summary data.' }),
    ]),
  },
  { ref: 'ListServiceInstancesOutput' },
)

export type ListServiceInstancesOutput = Static<typeof ListServiceInstancesOutputSchema>

export const ListServiceInstancesFilterBySchema = Type.Union(
  [
    Type.Literal('name'),
    Type.Literal('deploymentStatus'),
    Type.Literal('templateName'),
    Type.Literal('serviceName'),
    Type.Literal('deployedTemplateVersionStatus'),
    Type.Literal('environmentName'),
    Type.Literal('lastDeploymentAttemptedAtBefore'),
    Type.Literal('lastDeploymentAttemptedAtAfter'),
    Type.Literal('createdAtBefore'),
    Type.Literal('createdAtAfter'),
  ],
  { ref: 'ListServiceInstancesFilterBy' },
)

export type ListServiceInstancesFilterBy = Static<typeof ListServiceInstancesFilterBySchema>

export const ListServiceInstancesFilterValueSchema = Type.String({
  ref: 'ListServiceInstancesFilterValue',
})

export type ListServiceInstancesFilterValue = Static<typeof ListServiceInstancesFilterValueSchema>

export const ListServiceInstancesFilterSchema = Type.Object(
  {
    key: Type.Optional(
      Type.Intersect([
        ListServiceInstancesFilterBySchema,
        Type.Any({ description: 'The name of a filtering criterion.' }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        ListServiceInstancesFilterValueSchema,
        Type.Any({
          description:
            '<p>A value to filter by.</p> <p>With the date/time keys (<code>*At{Before,After}</code>), the value is a valid <a href="https://datatracker.ietf.org/doc/html/rfc3339.html">RFC 3339</a> string with no UTC offset and with an optional fractional precision (for example, <code>1985-04-12T23:20:50.52Z</code>).</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ListServiceInstancesFilter',
    description:
      'A filtering criterion to scope down the result list of the <a>ListServiceInstances</a> action.',
  },
)

export type ListServiceInstancesFilter = Static<typeof ListServiceInstancesFilterSchema>

export const ListServiceInstancesFilterListSchema = Type.Array(ListServiceInstancesFilterSchema, {
  ref: 'ListServiceInstancesFilterList',
})

export type ListServiceInstancesFilterList = Static<typeof ListServiceInstancesFilterListSchema>

export const ListServiceInstancesSortBySchema = Type.Union(
  [
    Type.Literal('name'),
    Type.Literal('deploymentStatus'),
    Type.Literal('templateName'),
    Type.Literal('serviceName'),
    Type.Literal('environmentName'),
    Type.Literal('lastDeploymentAttemptedAt'),
    Type.Literal('createdAt'),
  ],
  { ref: 'ListServiceInstancesSortBy' },
)

export type ListServiceInstancesSortBy = Static<typeof ListServiceInstancesSortBySchema>

export const SortOrderSchema = Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')], {
  ref: 'SortOrder',
})

export type SortOrder = Static<typeof SortOrderSchema>

export const ListServiceInstancesInputSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Intersect([
        ListServiceInstancesFilterListSchema,
        Type.Any({
          description:
            'An array of filtering criteria that scope down the result list. By default, all service instances in the Amazon Web Services account are returned.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxPageResultsSchema,
        Type.Any({ description: 'The maximum number of service instances to list.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates the location of the next service in the array of service instances, after the list of service instances that was previously requested.',
        }),
      ]),
    ),
    serviceName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of the service that the service instance belongs to.' }),
      ]),
    ),
    sortBy: Type.Optional(
      Type.Intersect([
        ListServiceInstancesSortBySchema,
        Type.Any({
          description:
            '<p>The field that the result list is sorted by.</p> <p>When you choose to sort by <code>serviceName</code>, service instances within each service are sorted by service instance name.</p> <p>Default: <code>serviceName</code> </p>',
        }),
      ]),
    ),
    sortOrder: Type.Optional(
      Type.Intersect([
        SortOrderSchema,
        Type.Any({
          description: '<p>Result list sort order.</p> <p>Default: <code>ASCENDING</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'ListServiceInstancesInput' },
)

export type ListServiceInstancesInput = Static<typeof ListServiceInstancesInputSchema>

export const ListServicePipelineOutputsOutputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        EmptyNextTokenSchema,
        Type.Any({
          description:
            'A token that indicates the location of the next output in the array of outputs, after the current requested list of outputs.',
        }),
      ]),
    ),
    outputs: Type.Intersect([
      OutputsListSchema,
      Type.Any({
        description: 'An array of service pipeline Infrastructure as Code (IaC) outputs.',
      }),
    ]),
  },
  { ref: 'ListServicePipelineOutputsOutput' },
)

export type ListServicePipelineOutputsOutput = Static<typeof ListServicePipelineOutputsOutputSchema>

export const ListServicePipelineOutputsInputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        EmptyNextTokenSchema,
        Type.Any({
          description:
            'A token that indicates the location of the next output in the array of outputs, after the list of outputs that was previously requested.',
        }),
      ]),
    ),
    serviceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: "The name of the service whose pipeline's outputs you want." }),
    ]),
  },
  { ref: 'ListServicePipelineOutputsInput' },
)

export type ListServicePipelineOutputsInput = Static<typeof ListServicePipelineOutputsInputSchema>

export const ListServicePipelineProvisionedResourcesOutputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        EmptyNextTokenSchema,
        Type.Any({
          description:
            'A token that indicates the location of the next provisioned resource in the array of provisioned resources, after the current requested list of provisioned resources.',
        }),
      ]),
    ),
    provisionedResources: Type.Intersect([
      ProvisionedResourceListSchema,
      Type.Any({ description: 'An array of provisioned resources for a service and pipeline.' }),
    ]),
  },
  { ref: 'ListServicePipelineProvisionedResourcesOutput' },
)

export type ListServicePipelineProvisionedResourcesOutput = Static<
  typeof ListServicePipelineProvisionedResourcesOutputSchema
>

export const ListServicePipelineProvisionedResourcesInputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        EmptyNextTokenSchema,
        Type.Any({
          description:
            'A token that indicates the location of the next provisioned resource in the array of provisioned resources, after the list of provisioned resources that was previously requested.',
        }),
      ]),
    ),
    serviceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description: "The name of the service whose pipeline's provisioned resources you want.",
      }),
    ]),
  },
  { ref: 'ListServicePipelineProvisionedResourcesInput' },
)

export type ListServicePipelineProvisionedResourcesInput = Static<
  typeof ListServicePipelineProvisionedResourcesInputSchema
>

export const ServiceTemplateVersionSummarySchema = Type.Object(
  {
    arn: Type.Intersect([
      ServiceTemplateVersionArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the version of a service template.',
      }),
    ]),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the version of a service template was created.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the version of a service template.' }),
      ]),
    ),
    lastModifiedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The time when the version of a service template was last modified.',
      }),
    ]),
    majorVersion: Type.Intersect([
      TemplateVersionPartSchema,
      Type.Any({
        description:
          "The latest major version that's associated with the version of a service template.",
      }),
    ]),
    minorVersion: Type.Intersect([
      TemplateVersionPartSchema,
      Type.Any({ description: 'The minor version of a service template.' }),
    ]),
    recommendedMinorVersion: Type.Optional(
      Type.Intersect([
        TemplateVersionPartSchema,
        Type.Any({ description: 'The recommended minor version of the service template.' }),
      ]),
    ),
    status: Type.Intersect([
      TemplateVersionStatusSchema,
      Type.Any({ description: 'The service template minor version status.' }),
    ]),
    statusMessage: Type.Optional(
      Type.Intersect([
        StatusMessageSchema,
        Type.Any({ description: 'A service template minor version status message.' }),
      ]),
    ),
    templateName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service template.' }),
    ]),
  },
  {
    ref: 'ServiceTemplateVersionSummary',
    description: 'Summary data of an Proton service template version resource.',
  },
)

export type ServiceTemplateVersionSummary = Static<typeof ServiceTemplateVersionSummarySchema>

export const ServiceTemplateVersionSummaryListSchema = Type.Array(
  ServiceTemplateVersionSummarySchema,
  { ref: 'ServiceTemplateVersionSummaryList' },
)

export type ServiceTemplateVersionSummaryList = Static<
  typeof ServiceTemplateVersionSummaryListSchema
>

export const ListServiceTemplateVersionsOutputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates the location of the next major or minor version in the array of major or minor versions of a service template, after the current requested list of service major or minor versions.',
        }),
      ]),
    ),
    templateVersions: Type.Intersect([
      ServiceTemplateVersionSummaryListSchema,
      Type.Any({
        description: 'An array of major or minor versions of a service template with detail data.',
      }),
    ]),
  },
  { ref: 'ListServiceTemplateVersionsOutput' },
)

export type ListServiceTemplateVersionsOutput = Static<
  typeof ListServiceTemplateVersionsOutputSchema
>

export const ListServiceTemplateVersionsInputSchema = Type.Object(
  {
    majorVersion: Type.Optional(
      Type.Intersect([
        TemplateVersionPartSchema,
        Type.Any({
          description:
            '<p>To view a list of minor of versions under a major version of a service template, include <code>major Version</code>.</p> <p>To view a list of major versions of a service template, <i>exclude</i> <code>major Version</code>.</p>',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxPageResultsSchema,
        Type.Any({
          description:
            'The maximum number of major or minor versions of a service template to list.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates the location of the next major or minor version in the array of major or minor versions of a service template, after the list of major or minor versions that was previously requested.',
        }),
      ]),
    ),
    templateName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service template.' }),
    ]),
  },
  { ref: 'ListServiceTemplateVersionsInput' },
)

export type ListServiceTemplateVersionsInput = Static<typeof ListServiceTemplateVersionsInputSchema>

export const ServiceTemplateSummarySchema = Type.Object(
  {
    arn: Type.Intersect([
      ServiceTemplateArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the service template.' }),
    ]),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the service template was created.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the service template.' }),
      ]),
    ),
    displayName: Type.Optional(
      Type.Intersect([
        DisplayNameSchema,
        Type.Any({
          description: 'The service template name as displayed in the developer interface.',
        }),
      ]),
    ),
    lastModifiedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the service template was last modified.' }),
    ]),
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service template.' }),
    ]),
    pipelineProvisioning: Type.Optional(
      Type.Intersect([
        ProvisioningSchema,
        Type.Any({
          description:
            "If <code>pipelineProvisioning</code> is <code>true</code>, a service pipeline is included in the service template, otherwise a service pipeline <i>isn't</i> included in the service template.",
        }),
      ]),
    ),
    recommendedVersion: Type.Optional(
      Type.Intersect([
        FullTemplateVersionNumberSchema,
        Type.Any({ description: 'The recommended version of the service template.' }),
      ]),
    ),
  },
  {
    ref: 'ServiceTemplateSummary',
    description: 'Summary data of an Proton service template resource.',
  },
)

export type ServiceTemplateSummary = Static<typeof ServiceTemplateSummarySchema>

export const ServiceTemplateSummaryListSchema = Type.Array(ServiceTemplateSummarySchema, {
  ref: 'ServiceTemplateSummaryList',
})

export type ServiceTemplateSummaryList = Static<typeof ServiceTemplateSummaryListSchema>

export const ListServiceTemplatesOutputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates the location of the next service template in the array of service templates, after the current requested list of service templates.',
        }),
      ]),
    ),
    templates: Type.Intersect([
      ServiceTemplateSummaryListSchema,
      Type.Any({ description: 'An array of service templates with detail data.' }),
    ]),
  },
  { ref: 'ListServiceTemplatesOutput' },
)

export type ListServiceTemplatesOutput = Static<typeof ListServiceTemplatesOutputSchema>

export const ListServiceTemplatesInputSchema = Type.Object(
  {
    maxResults: Type.Optional(
      Type.Intersect([
        MaxPageResultsSchema,
        Type.Any({ description: 'The maximum number of service templates to list.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates the location of the next service template in the array of service templates, after the list of service templates previously requested.',
        }),
      ]),
    ),
  },
  { ref: 'ListServiceTemplatesInput' },
)

export type ListServiceTemplatesInput = Static<typeof ListServiceTemplatesInputSchema>

export const ServiceSummarySchema = Type.Object(
  {
    arn: Type.Intersect([
      ServiceArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the service.' }),
    ]),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the service was created.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the service.' }),
      ]),
    ),
    lastModifiedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the service was last modified.' }),
    ]),
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service.' }),
    ]),
    status: Type.Intersect([
      ServiceStatusSchema,
      Type.Any({ description: 'The status of the service.' }),
    ]),
    statusMessage: Type.Optional(
      Type.Intersect([StatusMessageSchema, Type.Any({ description: 'A service status message.' })]),
    ),
    templateName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service template.' }),
    ]),
  },
  { ref: 'ServiceSummary', description: 'Summary data of an Proton service resource.' },
)

export type ServiceSummary = Static<typeof ServiceSummarySchema>

export const ServiceSummaryListSchema = Type.Array(ServiceSummarySchema, {
  ref: 'ServiceSummaryList',
})

export type ServiceSummaryList = Static<typeof ServiceSummaryListSchema>

export const ListServicesOutputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates the location of the next service in the array of services, after the current requested list of services.',
        }),
      ]),
    ),
    services: Type.Intersect([
      ServiceSummaryListSchema,
      Type.Any({ description: 'An array of services with summaries of detail data.' }),
    ]),
  },
  { ref: 'ListServicesOutput' },
)

export type ListServicesOutput = Static<typeof ListServicesOutputSchema>

export const ListServicesInputSchema = Type.Object(
  {
    maxResults: Type.Optional(
      Type.Intersect([
        MaxPageResultsSchema,
        Type.Any({ description: 'The maximum number of services to list.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that indicates the location of the next service in the array of services, after the list of services that was previously requested.',
        }),
      ]),
    ),
  },
  { ref: 'ListServicesInput' },
)

export type ListServicesInput = Static<typeof ListServicesInputSchema>

export const ListTagsForResourceOutputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A token that indicates the location of the next resource tag in the array of resource tags, after the current requested list of resource tags.',
        }),
      ]),
    ),
    tags: Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'A list of resource tags with detail data.' }),
    ]),
  },
  { ref: 'ListTagsForResourceOutput' },
)

export type ListTagsForResourceOutput = Static<typeof ListTagsForResourceOutputSchema>

export const ListTagsForResourceInputSchema = Type.Object(
  {
    maxResults: Type.Optional(
      Type.Intersect([
        MaxPageResultsSchema,
        Type.Any({ description: 'The maximum number of tags to list.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A token that indicates the location of the next resource tag in the array of resource tags, after the list of resource tags that was previously requested.',
        }),
      ]),
    ),
    resourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the resource for the listed tags.',
      }),
    ]),
  },
  { ref: 'ListTagsForResourceInput' },
)

export type ListTagsForResourceInput = Static<typeof ListTagsForResourceInputSchema>

export const NotifyResourceDeploymentStatusChangeOutputSchema = Type.Object(
  {},
  { ref: 'NotifyResourceDeploymentStatusChangeOutput' },
)

export type NotifyResourceDeploymentStatusChangeOutput = Static<
  typeof NotifyResourceDeploymentStatusChangeOutputSchema
>

export const DeploymentIdSchema = Type.String({
  ref: 'DeploymentId',
  pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
})

export type DeploymentId = Static<typeof DeploymentIdSchema>

export const NotifyResourceDeploymentStatusChangeInputOutputsListSchema = Type.Array(OutputSchema, {
  ref: 'NotifyResourceDeploymentStatusChangeInputOutputsList',
  minItems: 0,
  maxItems: 50,
})

export type NotifyResourceDeploymentStatusChangeInputOutputsList = Static<
  typeof NotifyResourceDeploymentStatusChangeInputOutputsListSchema
>

export const ResourceDeploymentStatusSchema = Type.Union(
  [Type.Literal('IN_PROGRESS'), Type.Literal('FAILED'), Type.Literal('SUCCEEDED')],
  {
    ref: 'ResourceDeploymentStatus',
    description: 'The state that a PR-based deployment can be updated to.',
  },
)

export type ResourceDeploymentStatus = Static<typeof ResourceDeploymentStatusSchema>

export const NotifyResourceDeploymentStatusChangeInputStatusMessageStringSchema = Type.String({
  ref: 'NotifyResourceDeploymentStatusChangeInputStatusMessageString',
  minLength: 0,
  maxLength: 5000,
})

export type NotifyResourceDeploymentStatusChangeInputStatusMessageString = Static<
  typeof NotifyResourceDeploymentStatusChangeInputStatusMessageStringSchema
>

export const NotifyResourceDeploymentStatusChangeInputSchema = Type.Object(
  {
    deploymentId: Type.Optional(
      Type.Intersect([
        DeploymentIdSchema,
        Type.Any({ description: 'The deployment ID for your provisioned resource.' }),
      ]),
    ),
    outputs: Type.Optional(
      Type.Intersect([
        NotifyResourceDeploymentStatusChangeInputOutputsListSchema,
        Type.Any({
          description:
            "The provisioned resource state change detail data that's returned by Proton.",
        }),
      ]),
    ),
    resourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The provisioned resource Amazon Resource Name (ARN).' }),
    ]),
    status: Type.Optional(
      Type.Intersect([
        ResourceDeploymentStatusSchema,
        Type.Any({ description: 'The status of your provisioned resource.' }),
      ]),
    ),
    statusMessage: Type.Optional(
      Type.Intersect([
        NotifyResourceDeploymentStatusChangeInputStatusMessageStringSchema,
        Type.Any({ description: 'The deployment status message for your provisioned resource.' }),
      ]),
    ),
  },
  { ref: 'NotifyResourceDeploymentStatusChangeInput' },
)

export type NotifyResourceDeploymentStatusChangeInput = Static<
  typeof NotifyResourceDeploymentStatusChangeInputSchema
>

export const RejectEnvironmentAccountConnectionOutputSchema = Type.Object(
  {
    environmentAccountConnection: Type.Intersect([
      EnvironmentAccountConnectionSchema,
      Type.Any({
        description: "The environment connection account detail data that's returned by Proton.",
      }),
    ]),
  },
  { ref: 'RejectEnvironmentAccountConnectionOutput' },
)

export type RejectEnvironmentAccountConnectionOutput = Static<
  typeof RejectEnvironmentAccountConnectionOutputSchema
>

export const RejectEnvironmentAccountConnectionInputSchema = Type.Object(
  {
    id: Type.Intersect([
      EnvironmentAccountConnectionIdSchema,
      Type.Any({ description: 'The ID of the environment account connection to reject.' }),
    ]),
  },
  { ref: 'RejectEnvironmentAccountConnectionInput' },
)

export type RejectEnvironmentAccountConnectionInput = Static<
  typeof RejectEnvironmentAccountConnectionInputSchema
>

export const TagResourceOutputSchema = Type.Object({}, { ref: 'TagResourceOutput' })

export type TagResourceOutput = Static<typeof TagResourceOutputSchema>

export const TagResourceInputSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Proton resource to apply customer tags to.',
      }),
    ]),
    tags: Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'A list of customer tags to apply to the Proton resource.' }),
    ]),
  },
  { ref: 'TagResourceInput' },
)

export type TagResourceInput = Static<typeof TagResourceInputSchema>

export const UntagResourceOutputSchema = Type.Object({}, { ref: 'UntagResourceOutput' })

export type UntagResourceOutput = Static<typeof UntagResourceOutputSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 0,
  maxItems: 50,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceInputSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the resource to remove customer tags from.',
      }),
    ]),
    tagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({
        description:
          'A list of customer tag keys that indicate the customer tags to be removed from the resource.',
      }),
    ]),
  },
  { ref: 'UntagResourceInput' },
)

export type UntagResourceInput = Static<typeof UntagResourceInputSchema>

export const UpdateAccountSettingsOutputSchema = Type.Object(
  {
    accountSettings: Type.Intersect([
      AccountSettingsSchema,
      Type.Any({
        description:
          'The Proton pipeline service role and repository data shared across the Amazon Web Services account.',
      }),
    ]),
  },
  { ref: 'UpdateAccountSettingsOutput' },
)

export type UpdateAccountSettingsOutput = Static<typeof UpdateAccountSettingsOutputSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const UpdateAccountSettingsInputSchema = Type.Object(
  {
    deletePipelineProvisioningRepository: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Set to <code>true</code> to remove a configured pipeline repository from the account settings. Don't set this field if you are updating the configured pipeline repository.",
        }),
      ]),
    ),
    pipelineCodebuildRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnOrEmptyStringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the service role you want to use for provisioning pipelines. Proton assumes this role for CodeBuild-based provisioning.',
        }),
      ]),
    ),
    pipelineProvisioningRepository: Type.Optional(
      Type.Intersect([
        RepositoryBranchInputSchema,
        Type.Any({
          description:
            "<p>A linked repository for pipeline provisioning. Specify it if you have environments configured for self-managed provisioning with services that include pipelines. A linked repository is a repository that has been registered with Proton. For more information, see <a>CreateRepository</a>.</p> <p>To remove a previously configured repository, set <code>deletePipelineProvisioningRepository</code> to <code>true</code>, and don't set <code>pipelineProvisioningRepository</code>.</p>",
        }),
      ]),
    ),
    pipelineServiceRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnOrEmptyStringSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the service role you want to use for provisioning pipelines. Assumed by Proton for Amazon Web Services-managed provisioning, and by customer-owned automation for self-managed provisioning.</p> <p>To remove a previously configured ARN, specify an empty string.</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateAccountSettingsInput' },
)

export type UpdateAccountSettingsInput = Static<typeof UpdateAccountSettingsInputSchema>

export const UpdateComponentOutputSchema = Type.Object(
  {
    component: Type.Intersect([
      ComponentSchema,
      Type.Any({ description: 'The detailed data of the updated component.' }),
    ]),
  },
  { ref: 'UpdateComponentOutput' },
)

export type UpdateComponentOutput = Static<typeof UpdateComponentOutputSchema>

export const ComponentDeploymentUpdateTypeSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('CURRENT_VERSION')],
  { ref: 'ComponentDeploymentUpdateType' },
)

export type ComponentDeploymentUpdateType = Static<typeof ComponentDeploymentUpdateTypeSchema>

export const ResourceNameOrEmptySchema = Type.String({
  ref: 'ResourceNameOrEmpty',
  pattern: '(^$)|^[0-9A-Za-z]+[0-9A-Za-z_\\-]*$',
  minLength: 0,
  maxLength: 100,
})

export type ResourceNameOrEmpty = Static<typeof ResourceNameOrEmptySchema>

export const UpdateComponentInputSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({ description: 'The client token for the updated component.' }),
      ]),
    ),
    deploymentType: Type.Intersect([
      ComponentDeploymentUpdateTypeSchema,
      Type.Any({
        description:
          "<p>The deployment type. It defines the mode for updating a component, as follows:</p> <dl> <dt/> <dd> <p> <code>NONE</code> </p> <p>In this mode, a deployment <i>doesn't</i> occur. Only the requested metadata parameters are updated. You can only specify <code>description</code> in this mode.</p> </dd> <dt/> <dd> <p> <code>CURRENT_VERSION</code> </p> <p>In this mode, the component is deployed and updated with the new <code>serviceSpec</code>, <code>templateSource</code>, and/or <code>type</code> that you provide. Only requested parameters are updated.</p> </dd> </dl>",
      }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'An optional customer-provided description of the component.' }),
      ]),
    ),
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the component to update.' }),
    ]),
    serviceInstanceName: Type.Optional(
      Type.Intersect([
        ResourceNameOrEmptySchema,
        Type.Any({
          description:
            "The name of the service instance that you want to attach this component to. Don't specify to keep the component's current service instance attachment. Specify an empty string to detach the component from the service instance it's attached to. Specify non-empty values for both <code>serviceInstanceName</code> and <code>serviceName</code> or for neither of them.",
        }),
      ]),
    ),
    serviceName: Type.Optional(
      Type.Intersect([
        ResourceNameOrEmptySchema,
        Type.Any({
          description:
            "The name of the service that <code>serviceInstanceName</code> is associated with. Don't specify to keep the component's current service instance attachment. Specify an empty string to detach the component from the service instance it's attached to. Specify non-empty values for both <code>serviceInstanceName</code> and <code>serviceName</code> or for neither of them.",
        }),
      ]),
    ),
    serviceSpec: Type.Optional(
      Type.Intersect([
        SpecContentsSchema,
        Type.Any({
          description:
            'The service spec that you want the component to use to access service inputs. Set this only when the component is attached to a service instance.',
        }),
      ]),
    ),
    templateFile: Type.Optional(
      Type.Intersect([
        TemplateFileContentsSchema,
        Type.Any({
          description:
            '<p>A path to the Infrastructure as Code (IaC) file describing infrastructure that a custom component provisions.</p> <note> <p>Components support a single IaC file, even if you use Terraform as your template language.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateComponentInput' },
)

export type UpdateComponentInput = Static<typeof UpdateComponentInputSchema>

export const UpdateEnvironmentOutputSchema = Type.Object(
  {
    environment: Type.Intersect([
      EnvironmentSchema,
      Type.Any({ description: "The environment detail data that's returned by Proton." }),
    ]),
  },
  { ref: 'UpdateEnvironmentOutput' },
)

export type UpdateEnvironmentOutput = Static<typeof UpdateEnvironmentOutputSchema>

export const DeploymentUpdateTypeSchema = Type.Union(
  [
    Type.Literal('NONE'),
    Type.Literal('CURRENT_VERSION'),
    Type.Literal('MINOR_VERSION'),
    Type.Literal('MAJOR_VERSION'),
  ],
  { ref: 'DeploymentUpdateType' },
)

export type DeploymentUpdateType = Static<typeof DeploymentUpdateTypeSchema>

export const UpdateEnvironmentInputSchema = Type.Object(
  {
    codebuildRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the IAM service role that allows Proton to provision infrastructure using CodeBuild-based provisioning on your behalf.',
        }),
      ]),
    ),
    componentRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the IAM service role that Proton uses when provisioning directly defined components in this environment. It determines the scope of infrastructure that a component can provision.</p> <p>The environment must have a <code>componentRoleArn</code> to allow directly defined components to be associated with the environment.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
        }),
      ]),
    ),
    deploymentType: Type.Intersect([
      DeploymentUpdateTypeSchema,
      Type.Any({
        description:
          "<p>There are four modes for updating an environment. The <code>deploymentType</code> field defines the mode.</p> <dl> <dt/> <dd> <p> <code>NONE</code> </p> <p>In this mode, a deployment <i>doesn't</i> occur. Only the requested metadata parameters are updated.</p> </dd> <dt/> <dd> <p> <code>CURRENT_VERSION</code> </p> <p>In this mode, the environment is deployed and updated with the new spec that you provide. Only requested parameters are updated. <i>Don’t</i> include major or minor version parameters when you use this <code>deployment-type</code>.</p> </dd> <dt/> <dd> <p> <code>MINOR_VERSION</code> </p> <p>In this mode, the environment is deployed and updated with the published, recommended (latest) minor version of the current major version in use, by default. You can also specify a different minor version of the current major version in use.</p> </dd> <dt/> <dd> <p> <code>MAJOR_VERSION</code> </p> <p>In this mode, the environment is deployed and updated with the published, recommended (latest) major and minor version of the current template, by default. You can also specify a different major version that is higher than the major version in use and a minor version (optional).</p> </dd> </dl>",
      }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the environment update.' }),
      ]),
    ),
    environmentAccountConnectionId: Type.Optional(
      Type.Intersect([
        EnvironmentAccountConnectionIdSchema,
        Type.Any({
          description:
            '<p>The ID of the environment account connection.</p> <p>You can only update to a new environment account connection if it was created in the same environment account that the current environment account connection was created in and is associated with the current environment.</p>',
        }),
      ]),
    ),
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the environment to update.' }),
    ]),
    protonServiceRoleArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Proton service role that allows Proton to make API calls to other services your behalf.',
        }),
      ]),
    ),
    provisioningRepository: Type.Optional(
      Type.Intersect([
        RepositoryBranchInputSchema,
        Type.Any({
          description:
            'The linked repository that you use to host your rendered infrastructure templates for self-managed provisioning. A linked repository is a repository that has been registered with Proton. For more information, see <a>CreateRepository</a>.',
        }),
      ]),
    ),
    spec: Type.Optional(
      Type.Intersect([
        SpecContentsSchema,
        Type.Any({ description: 'The formatted specification that defines the update.' }),
      ]),
    ),
    templateMajorVersion: Type.Optional(
      Type.Intersect([
        TemplateVersionPartSchema,
        Type.Any({ description: 'The major version of the environment to update.' }),
      ]),
    ),
    templateMinorVersion: Type.Optional(
      Type.Intersect([
        TemplateVersionPartSchema,
        Type.Any({ description: 'The minor version of the environment to update.' }),
      ]),
    ),
  },
  { ref: 'UpdateEnvironmentInput' },
)

export type UpdateEnvironmentInput = Static<typeof UpdateEnvironmentInputSchema>

export const UpdateEnvironmentAccountConnectionOutputSchema = Type.Object(
  {
    environmentAccountConnection: Type.Intersect([
      EnvironmentAccountConnectionSchema,
      Type.Any({
        description: "The environment account connection detail data that's returned by Proton.",
      }),
    ]),
  },
  { ref: 'UpdateEnvironmentAccountConnectionOutput' },
)

export type UpdateEnvironmentAccountConnectionOutput = Static<
  typeof UpdateEnvironmentAccountConnectionOutputSchema
>

export const UpdateEnvironmentAccountConnectionInputSchema = Type.Object(
  {
    codebuildRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of an IAM service role in the environment account. Proton uses this role to provision infrastructure resources using CodeBuild-based provisioning in the associated environment account.',
        }),
      ]),
    ),
    componentRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the IAM service role that Proton uses when provisioning directly defined components in the associated environment account. It determines the scope of infrastructure that a component can provision in the account.</p> <p>The environment account connection must have a <code>componentRoleArn</code> to allow directly defined components to be associated with any environments running in the account.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
        }),
      ]),
    ),
    id: Type.Intersect([
      EnvironmentAccountConnectionIdSchema,
      Type.Any({ description: 'The ID of the environment account connection to update.' }),
    ]),
    roleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            "The Amazon Resource Name (ARN) of the IAM service role that's associated with the environment account connection to update.",
        }),
      ]),
    ),
  },
  { ref: 'UpdateEnvironmentAccountConnectionInput' },
)

export type UpdateEnvironmentAccountConnectionInput = Static<
  typeof UpdateEnvironmentAccountConnectionInputSchema
>

export const UpdateEnvironmentTemplateOutputSchema = Type.Object(
  {
    environmentTemplate: Type.Intersect([
      EnvironmentTemplateSchema,
      Type.Any({ description: "The environment template detail data that's returned by Proton." }),
    ]),
  },
  { ref: 'UpdateEnvironmentTemplateOutput' },
)

export type UpdateEnvironmentTemplateOutput = Static<typeof UpdateEnvironmentTemplateOutputSchema>

export const UpdateEnvironmentTemplateInputSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the environment template update.' }),
      ]),
    ),
    displayName: Type.Optional(
      Type.Intersect([
        DisplayNameSchema,
        Type.Any({
          description:
            'The name of the environment template to update as displayed in the developer interface.',
        }),
      ]),
    ),
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the environment template to update.' }),
    ]),
  },
  { ref: 'UpdateEnvironmentTemplateInput' },
)

export type UpdateEnvironmentTemplateInput = Static<typeof UpdateEnvironmentTemplateInputSchema>

export const UpdateEnvironmentTemplateVersionOutputSchema = Type.Object(
  {
    environmentTemplateVersion: Type.Intersect([
      EnvironmentTemplateVersionSchema,
      Type.Any({
        description: "The environment template version detail data that's returned by Proton.",
      }),
    ]),
  },
  { ref: 'UpdateEnvironmentTemplateVersionOutput' },
)

export type UpdateEnvironmentTemplateVersionOutput = Static<
  typeof UpdateEnvironmentTemplateVersionOutputSchema
>

export const UpdateEnvironmentTemplateVersionInputSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of environment template version to update.' }),
      ]),
    ),
    majorVersion: Type.Intersect([
      TemplateVersionPartSchema,
      Type.Any({
        description:
          'To update a major version of an environment template, include <code>major Version</code>.',
      }),
    ]),
    minorVersion: Type.Intersect([
      TemplateVersionPartSchema,
      Type.Any({
        description:
          'To update a minor version of an environment template, include <code>minorVersion</code>.',
      }),
    ]),
    status: Type.Optional(
      Type.Intersect([
        TemplateVersionStatusSchema,
        Type.Any({
          description: 'The status of the environment template minor version to update.',
        }),
      ]),
    ),
    templateName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the environment template.' }),
    ]),
  },
  { ref: 'UpdateEnvironmentTemplateVersionInput' },
)

export type UpdateEnvironmentTemplateVersionInput = Static<
  typeof UpdateEnvironmentTemplateVersionInputSchema
>

export const UpdateServiceOutputSchema = Type.Object(
  {
    service: Type.Intersect([
      ServiceSchema,
      Type.Any({ description: "The service detail data that's returned by Proton." }),
    ]),
  },
  { ref: 'UpdateServiceOutput' },
)

export type UpdateServiceOutput = Static<typeof UpdateServiceOutputSchema>

export const UpdateServiceInputSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The edited service description.' }),
      ]),
    ),
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service to edit.' }),
    ]),
    spec: Type.Optional(
      Type.Intersect([
        SpecContentsSchema,
        Type.Any({
          description:
            'Lists the service instances to add and the existing service instances to remain. Omit the existing service instances to delete from the list. <i>Don\'t</i> include edits to the existing service instances or pipeline. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-svc-update.html">Edit a service</a> in the <i>Proton User Guide</i>.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateServiceInput' },
)

export type UpdateServiceInput = Static<typeof UpdateServiceInputSchema>

export const UpdateServiceInstanceOutputSchema = Type.Object(
  {
    serviceInstance: Type.Intersect([
      ServiceInstanceSchema,
      Type.Any({ description: "The service instance summary data that's returned by Proton." }),
    ]),
  },
  { ref: 'UpdateServiceInstanceOutput' },
)

export type UpdateServiceInstanceOutput = Static<typeof UpdateServiceInstanceOutputSchema>

export const UpdateServiceInstanceInputSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({ description: 'The client token of the service instance to update.' }),
      ]),
    ),
    deploymentType: Type.Intersect([
      DeploymentUpdateTypeSchema,
      Type.Any({
        description:
          "<p>The deployment type. It defines the mode for updating a service instance, as follows:</p> <dl> <dt/> <dd> <p> <code>NONE</code> </p> <p>In this mode, a deployment <i>doesn't</i> occur. Only the requested metadata parameters are updated.</p> </dd> <dt/> <dd> <p> <code>CURRENT_VERSION</code> </p> <p>In this mode, the service instance is deployed and updated with the new spec that you provide. Only requested parameters are updated. <i>Don’t</i> include major or minor version parameters when you use this deployment type.</p> </dd> <dt/> <dd> <p> <code>MINOR_VERSION</code> </p> <p>In this mode, the service instance is deployed and updated with the published, recommended (latest) minor version of the current major version in use, by default. You can also specify a different minor version of the current major version in use.</p> </dd> <dt/> <dd> <p> <code>MAJOR_VERSION</code> </p> <p>In this mode, the service instance is deployed and updated with the published, recommended (latest) major and minor version of the current template, by default. You can specify a different major version that's higher than the major version in use and a minor version.</p> </dd> </dl>",
      }),
    ]),
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service instance to update.' }),
    ]),
    serviceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service that the service instance belongs to.' }),
    ]),
    spec: Type.Optional(
      Type.Intersect([
        SpecContentsSchema,
        Type.Any({
          description: 'The formatted specification that defines the service instance update.',
        }),
      ]),
    ),
    templateMajorVersion: Type.Optional(
      Type.Intersect([
        TemplateVersionPartSchema,
        Type.Any({ description: 'The major version of the service template to update.' }),
      ]),
    ),
    templateMinorVersion: Type.Optional(
      Type.Intersect([
        TemplateVersionPartSchema,
        Type.Any({ description: 'The minor version of the service template to update.' }),
      ]),
    ),
  },
  { ref: 'UpdateServiceInstanceInput' },
)

export type UpdateServiceInstanceInput = Static<typeof UpdateServiceInstanceInputSchema>

export const UpdateServicePipelineOutputSchema = Type.Object(
  {
    pipeline: Type.Intersect([
      ServicePipelineSchema,
      Type.Any({ description: 'The pipeline details that are returned by Proton.' }),
    ]),
  },
  { ref: 'UpdateServicePipelineOutput' },
)

export type UpdateServicePipelineOutput = Static<typeof UpdateServicePipelineOutputSchema>

export const UpdateServicePipelineInputSchema = Type.Object(
  {
    deploymentType: Type.Intersect([
      DeploymentUpdateTypeSchema,
      Type.Any({
        description:
          "<p>The deployment type.</p> <p>There are four modes for updating a service pipeline. The <code>deploymentType</code> field defines the mode.</p> <dl> <dt/> <dd> <p> <code>NONE</code> </p> <p>In this mode, a deployment <i>doesn't</i> occur. Only the requested metadata parameters are updated.</p> </dd> <dt/> <dd> <p> <code>CURRENT_VERSION</code> </p> <p>In this mode, the service pipeline is deployed and updated with the new spec that you provide. Only requested parameters are updated. <i>Don’t</i> include major or minor version parameters when you use this <code>deployment-type</code>.</p> </dd> <dt/> <dd> <p> <code>MINOR_VERSION</code> </p> <p>In this mode, the service pipeline is deployed and updated with the published, recommended (latest) minor version of the current major version in use, by default. You can specify a different minor version of the current major version in use.</p> </dd> <dt/> <dd> <p> <code>MAJOR_VERSION</code> </p> <p>In this mode, the service pipeline is deployed and updated with the published, recommended (latest) major and minor version of the current template, by default. You can specify a different major version that's higher than the major version in use and a minor version.</p> </dd> </dl>",
      }),
    ]),
    serviceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service to that the pipeline is associated with.' }),
    ]),
    spec: Type.Intersect([
      SpecContentsSchema,
      Type.Any({ description: 'The spec for the service pipeline to update.' }),
    ]),
    templateMajorVersion: Type.Optional(
      Type.Intersect([
        TemplateVersionPartSchema,
        Type.Any({
          description:
            'The major version of the service template that was used to create the service that the pipeline is associated with.',
        }),
      ]),
    ),
    templateMinorVersion: Type.Optional(
      Type.Intersect([
        TemplateVersionPartSchema,
        Type.Any({
          description:
            'The minor version of the service template that was used to create the service that the pipeline is associated with.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateServicePipelineInput' },
)

export type UpdateServicePipelineInput = Static<typeof UpdateServicePipelineInputSchema>

export const UpdateServiceSyncBlockerOutputSchema = Type.Object(
  {
    serviceInstanceName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            'The name of the service instance that you want to update the service sync blocker for.',
        }),
      ]),
    ),
    serviceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          'The name of the service that you want to update the service sync blocker for.',
      }),
    ]),
    serviceSyncBlocker: Type.Intersect([
      SyncBlockerSchema,
      Type.Any({ description: 'The detailed data on the service sync blocker that was updated.' }),
    ]),
  },
  { ref: 'UpdateServiceSyncBlockerOutput' },
)

export type UpdateServiceSyncBlockerOutput = Static<typeof UpdateServiceSyncBlockerOutputSchema>

export const UpdateServiceSyncBlockerInputSchema = Type.Object(
  {
    id: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the service sync blocker.' }),
    ]),
    resolvedReason: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The reason the service sync blocker was resolved.' }),
    ]),
  },
  { ref: 'UpdateServiceSyncBlockerInput' },
)

export type UpdateServiceSyncBlockerInput = Static<typeof UpdateServiceSyncBlockerInputSchema>

export const UpdateServiceSyncConfigOutputSchema = Type.Object(
  {
    serviceSyncConfig: Type.Optional(
      Type.Intersect([
        ServiceSyncConfigSchema,
        Type.Any({ description: 'The detailed data of the Proton Ops file.' }),
      ]),
    ),
  },
  { ref: 'UpdateServiceSyncConfigOutput' },
)

export type UpdateServiceSyncConfigOutput = Static<typeof UpdateServiceSyncConfigOutputSchema>

export const UpdateServiceSyncConfigInputSchema = Type.Object(
  {
    branch: Type.Intersect([
      GitBranchNameSchema,
      Type.Any({
        description: 'The name of the code repository branch where the Proton Ops file is found.',
      }),
    ]),
    filePath: Type.Intersect([
      OpsFilePathSchema,
      Type.Any({ description: 'The path to the Proton Ops file.' }),
    ]),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The name of the repository where the Proton Ops file is found.' }),
    ]),
    repositoryProvider: Type.Intersect([
      RepositoryProviderSchema,
      Type.Any({
        description: 'The name of the repository provider where the Proton Ops file is found.',
      }),
    ]),
    serviceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service the Proton Ops file is for.' }),
    ]),
  },
  { ref: 'UpdateServiceSyncConfigInput' },
)

export type UpdateServiceSyncConfigInput = Static<typeof UpdateServiceSyncConfigInputSchema>

export const UpdateServiceTemplateOutputSchema = Type.Object(
  {
    serviceTemplate: Type.Intersect([
      ServiceTemplateSchema,
      Type.Any({ description: "The service template detail data that's returned by Proton." }),
    ]),
  },
  { ref: 'UpdateServiceTemplateOutput' },
)

export type UpdateServiceTemplateOutput = Static<typeof UpdateServiceTemplateOutputSchema>

export const UpdateServiceTemplateInputSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the service template update.' }),
      ]),
    ),
    displayName: Type.Optional(
      Type.Intersect([
        DisplayNameSchema,
        Type.Any({
          description:
            "The name of the service template to update that's displayed in the developer interface.",
        }),
      ]),
    ),
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service template to update.' }),
    ]),
  },
  { ref: 'UpdateServiceTemplateInput' },
)

export type UpdateServiceTemplateInput = Static<typeof UpdateServiceTemplateInputSchema>

export const UpdateServiceTemplateVersionOutputSchema = Type.Object(
  {
    serviceTemplateVersion: Type.Intersect([
      ServiceTemplateVersionSchema,
      Type.Any({
        description: "The service template version detail data that's returned by Proton.",
      }),
    ]),
  },
  { ref: 'UpdateServiceTemplateVersionOutput' },
)

export type UpdateServiceTemplateVersionOutput = Static<
  typeof UpdateServiceTemplateVersionOutputSchema
>

export const UpdateServiceTemplateVersionInputSchema = Type.Object(
  {
    compatibleEnvironmentTemplates: Type.Optional(
      Type.Intersect([
        CompatibleEnvironmentTemplateInputListSchema,
        Type.Any({
          description:
            'An array of environment template objects that are compatible with this service template version. A service instance based on this service template version can run in environments based on compatible templates.',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of a service template version to update.' }),
      ]),
    ),
    majorVersion: Type.Intersect([
      TemplateVersionPartSchema,
      Type.Any({
        description:
          'To update a major version of a service template, include <code>major Version</code>.',
      }),
    ]),
    minorVersion: Type.Intersect([
      TemplateVersionPartSchema,
      Type.Any({
        description:
          'To update a minor version of a service template, include <code>minorVersion</code>.',
      }),
    ]),
    status: Type.Optional(
      Type.Intersect([
        TemplateVersionStatusSchema,
        Type.Any({ description: 'The status of the service template minor version to update.' }),
      ]),
    ),
    supportedComponentSources: Type.Optional(
      Type.Intersect([
        ServiceTemplateSupportedComponentSourceInputListSchema,
        Type.Any({
          description:
            '<p>An array of supported component sources. Components with supported sources can be attached to service instances based on this service template version.</p> <note> <p>A change to <code>supportedComponentSources</code> doesn\'t impact existing component attachments to instances based on this template version. A change only affects later associations.</p> </note> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
        }),
      ]),
    ),
    templateName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the service template.' }),
    ]),
  },
  { ref: 'UpdateServiceTemplateVersionInput' },
)

export type UpdateServiceTemplateVersionInput = Static<
  typeof UpdateServiceTemplateVersionInputSchema
>

export const UpdateTemplateSyncConfigOutputSchema = Type.Object(
  {
    templateSyncConfig: Type.Optional(
      Type.Intersect([
        TemplateSyncConfigSchema,
        Type.Any({
          description: "The template sync configuration detail data that's returned by Proton.",
        }),
      ]),
    ),
  },
  { ref: 'UpdateTemplateSyncConfigOutput' },
)

export type UpdateTemplateSyncConfigOutput = Static<typeof UpdateTemplateSyncConfigOutputSchema>

export const UpdateTemplateSyncConfigInputSchema = Type.Object(
  {
    branch: Type.Intersect([
      GitBranchNameSchema,
      Type.Any({ description: 'The repository branch for your template.' }),
    ]),
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The repository name (for example, <code>myrepos/myrepo</code>).' }),
    ]),
    repositoryProvider: Type.Intersect([
      RepositoryProviderSchema,
      Type.Any({ description: 'The repository provider.' }),
    ]),
    subdirectory: Type.Optional(
      Type.Intersect([
        SubdirectorySchema,
        Type.Any({
          description:
            'A subdirectory path to your template bundle version. When included, limits the template bundle search to this repository directory.',
        }),
      ]),
    ),
    templateName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The synced template name.' }),
    ]),
    templateType: Type.Intersect([
      TemplateTypeSchema,
      Type.Any({ description: 'The synced template type.' }),
    ]),
  },
  { ref: 'UpdateTemplateSyncConfigInput' },
)

export type UpdateTemplateSyncConfigInput = Static<typeof UpdateTemplateSyncConfigInputSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
