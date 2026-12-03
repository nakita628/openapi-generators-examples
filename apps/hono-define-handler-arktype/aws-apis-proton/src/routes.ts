import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const EnvironmentAccountConnectionArnSchema = type('string')

export type EnvironmentAccountConnectionArn = typeof EnvironmentAccountConnectionArnSchema.infer

export const RoleArnSchema = type('string')
  .and(
    /^arn:(aws|aws-cn|aws-us-gov):iam::\d{12}:role\/([\w+=,.@-]{1,512}[\/:])*([\w+=,.@-]{1,64})$/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type RoleArn = typeof RoleArnSchema.infer

export const AwsAccountIdSchema = type('string').and(/^\d{12}$/)

export type AwsAccountId = typeof AwsAccountIdSchema.infer

export const ResourceNameSchema = type('string')
  .and(/^[0-9A-Za-z]+[0-9A-Za-z_\-]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type ResourceName = typeof ResourceNameSchema.infer

export const EnvironmentAccountConnectionIdSchema = type('string').and(
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/,
)

export type EnvironmentAccountConnectionId = typeof EnvironmentAccountConnectionIdSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const ArnSchema = type('string')
  .and(
    /^arn:(aws|aws-cn|aws-us-gov):[a-zA-Z0-9-]+:[a-zA-Z0-9-]*:\d{12}:([\w+=,.@-]+[\/:])*[\w+=,.@-]+$/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type Arn = typeof ArnSchema.infer

export const EnvironmentAccountConnectionStatusSchema = type("'PENDING' | 'CONNECTED' | 'REJECTED'")

export type EnvironmentAccountConnectionStatus =
  typeof EnvironmentAccountConnectionStatusSchema.infer

export const EnvironmentAccountConnectionSchema = type({
  arn: type(EnvironmentAccountConnectionArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the environment account connection.',
    ),
  ),
  'codebuildRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an IAM service role in the environment account. Proton uses this role to provision infrastructure resources using CodeBuild-based provisioning in the associated environment account.',
    ),
  ),
  'componentRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the IAM service role that Proton uses when provisioning directly defined components in the associated environment account. It determines the scope of infrastructure that a component can provision in the account.</p> <p>The environment account connection must have a <code>componentRoleArn</code> to allow directly defined components to be associated with any environments running in the account.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
    ),
  ),
  environmentAccountId: type(AwsAccountIdSchema).and(
    type('unknown').describe(
      "The environment account that's connected to the environment account connection.",
    ),
  ),
  environmentName: type(ResourceNameSchema).and(
    type('unknown').describe(
      "The name of the environment that's associated with the environment account connection.",
    ),
  ),
  id: type(EnvironmentAccountConnectionIdSchema).and(
    type('unknown').describe('The ID of the environment account connection.'),
  ),
  lastModifiedAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the environment account connection was last modified.'),
  ),
  managementAccountId: type(AwsAccountIdSchema).and(
    type('unknown').describe(
      "The ID of the management account that's connected to the environment account connection.",
    ),
  ),
  requestedAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the environment account connection request was made.'),
  ),
  roleArn: type(ArnSchema).and(
    type('unknown').describe(
      "The IAM service role that's associated with the environment account connection.",
    ),
  ),
  status: type(EnvironmentAccountConnectionStatusSchema).and(
    type('unknown').describe('The status of the environment account connection.'),
  ),
}).describe('Detailed data of an Proton environment account connection resource.')

export type EnvironmentAccountConnection = typeof EnvironmentAccountConnectionSchema.infer

export const AcceptEnvironmentAccountConnectionOutputSchema = type({
  environmentAccountConnection: type(EnvironmentAccountConnectionSchema).and(
    type('unknown').describe("The environment account connection data that's returned by Proton."),
  ),
})

export type AcceptEnvironmentAccountConnectionOutput =
  typeof AcceptEnvironmentAccountConnectionOutputSchema.infer

export const AcceptEnvironmentAccountConnectionInputSchema = type({
  id: type(EnvironmentAccountConnectionIdSchema).and(
    type('unknown').describe('The ID of the environment account connection.'),
  ),
})

export type AcceptEnvironmentAccountConnectionInput =
  typeof AcceptEnvironmentAccountConnectionInputSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const ComponentArnSchema = type('string')

export type ComponentArn = typeof ComponentArnSchema.infer

export const DeploymentStatusSchema = type(
  "'IN_PROGRESS' | 'FAILED' | 'SUCCEEDED' | 'DELETE_IN_PROGRESS' | 'DELETE_FAILED' | 'DELETE_COMPLETE' | 'CANCELLING' | 'CANCELLED'",
)

export type DeploymentStatus = typeof DeploymentStatusSchema.infer

export const StatusMessageSchema = type('string')

export type StatusMessage = typeof StatusMessageSchema.infer

export const DescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))

export type Description = typeof DescriptionSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const SpecContentsSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 51200 || ctx.mustBe('at most 51200 characters'))

export type SpecContents = typeof SpecContentsSchema.infer

export const ComponentSchema = type({
  arn: type(ComponentArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the component.'),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the component was created.'),
  ),
  deploymentStatus: type(DeploymentStatusSchema).and(
    type('unknown').describe('The component deployment status.'),
  ),
  'deploymentStatusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe('The message associated with the component deployment status.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the component.'),
  ),
  environmentName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the Proton environment that this component is associated with.',
    ),
  ),
  'lastClientRequestToken?': type(StringSchema).and(
    type('unknown').describe('The last token the client requested.'),
  ),
  'lastDeploymentAttemptedAt?': type(TimestampSchema).and(
    type('unknown').describe('The time when a deployment of the component was last attempted.'),
  ),
  'lastDeploymentSucceededAt?': type(TimestampSchema).and(
    type('unknown').describe('The time when the component was last deployed successfully.'),
  ),
  lastModifiedAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the component was last modified.'),
  ),
  name: type(ResourceNameSchema).and(type('unknown').describe('The name of the component.')),
  'serviceInstanceName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the service instance that this component is attached to. Provided when a component is attached to a service instance.',
    ),
  ),
  'serviceName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the service that <code>serviceInstanceName</code> is associated with. Provided when a component is attached to a service instance.',
    ),
  ),
  'serviceSpec?': type(SpecContentsSchema).and(
    type('unknown').describe(
      'The service spec that the component uses to access service inputs. Provided when a component is attached to a service instance.',
    ),
  ),
}).describe(
  '<p>Detailed data of an Proton component resource.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
)

export type Component = typeof ComponentSchema.infer

export const CancelComponentDeploymentOutputSchema = type({
  component: type(ComponentSchema).and(
    type('unknown').describe(
      'The detailed data of the component with the deployment that is being canceled.',
    ),
  ),
})

export type CancelComponentDeploymentOutput = typeof CancelComponentDeploymentOutputSchema.infer

export const CancelComponentDeploymentInputSchema = type({
  componentName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the component with the deployment to cancel.'),
  ),
})

export type CancelComponentDeploymentInput = typeof CancelComponentDeploymentInputSchema.infer

export const EnvironmentArnSchema = type('string')

export type EnvironmentArn = typeof EnvironmentArnSchema.infer

export const ProvisioningSchema = type("'CUSTOMER_MANAGED'")

export type Provisioning = typeof ProvisioningSchema.infer

export const RepositoryArnSchema = type('string')

export type RepositoryArn = typeof RepositoryArnSchema.infer

export const GitBranchNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type GitBranchName = typeof GitBranchNameSchema.infer

export const RepositoryNameSchema = type('string')
  .and(/[A-Za-z0-9_.-].*\/[A-Za-z0-9_.-].*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type RepositoryName = typeof RepositoryNameSchema.infer

export const RepositoryProviderSchema = type("'GITHUB' | 'GITHUB_ENTERPRISE' | 'BITBUCKET'")

export type RepositoryProvider = typeof RepositoryProviderSchema.infer

export const RepositoryBranchSchema = type({
  arn: type(RepositoryArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the linked repository.'),
  ),
  branch: type(GitBranchNameSchema).and(type('unknown').describe('The repository branch.')),
  name: type(RepositoryNameSchema).and(type('unknown').describe('The repository name.')),
  provider: type(RepositoryProviderSchema).and(
    type('unknown').describe('The repository provider.'),
  ),
}).describe('Detail data for a linked repository branch.')

export type RepositoryBranch = typeof RepositoryBranchSchema.infer

export const TemplateVersionPartSchema = type('string')
  .and(/^(0|([1-9]{1}\d*))$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))

export type TemplateVersionPart = typeof TemplateVersionPartSchema.infer

export const EnvironmentSchema = type({
  arn: type(EnvironmentArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the environment.'),
  ),
  'codebuildRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM service role that allows Proton to provision infrastructure using CodeBuild-based provisioning on your behalf.',
    ),
  ),
  'componentRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the IAM service role that Proton uses when provisioning directly defined components in this environment. It determines the scope of infrastructure that a component can provision.</p> <p>The environment must have a <code>componentRoleArn</code> to allow directly defined components to be associated with the environment.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
    ),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the environment was created.'),
  ),
  deploymentStatus: type(DeploymentStatusSchema).and(
    type('unknown').describe('The environment deployment status.'),
  ),
  'deploymentStatusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe('An environment deployment status message.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the environment.'),
  ),
  'environmentAccountConnectionId?': type(EnvironmentAccountConnectionIdSchema).and(
    type('unknown').describe(
      "The ID of the environment account connection that's used to provision infrastructure resources in an environment account.",
    ),
  ),
  'environmentAccountId?': type(AwsAccountIdSchema).and(
    type('unknown').describe(
      'The ID of the environment account that the environment infrastructure resources are provisioned in.',
    ),
  ),
  lastDeploymentAttemptedAt: type(TimestampSchema).and(
    type('unknown').describe('The time when a deployment of the environment was last attempted.'),
  ),
  lastDeploymentSucceededAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the environment was last deployed successfully.'),
  ),
  name: type(ResourceNameSchema).and(type('unknown').describe('The name of the environment.')),
  'protonServiceRoleArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Proton service role that allows Proton to make calls to other services on your behalf.',
    ),
  ),
  'provisioning?': type(ProvisioningSchema).and(
    type('unknown').describe(
      'When included, indicates that the environment template is for customer provisioned and managed infrastructure.',
    ),
  ),
  'provisioningRepository?': type(RepositoryBranchSchema).and(
    type('unknown').describe(
      'The linked repository that you use to host your rendered infrastructure templates for self-managed provisioning. A linked repository is a repository that has been registered with Proton. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/APIReference/API_CreateRepository.html">CreateRepository</a>.',
    ),
  ),
  'spec?': type(SpecContentsSchema).and(type('unknown').describe('The environment spec.')),
  templateMajorVersion: type(TemplateVersionPartSchema).and(
    type('unknown').describe('The major version of the environment template.'),
  ),
  templateMinorVersion: type(TemplateVersionPartSchema).and(
    type('unknown').describe('The minor version of the environment template.'),
  ),
  templateName: type(ResourceNameSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the environment template.'),
  ),
}).describe(
  'Detailed data of an Proton environment resource. An Proton environment is a set of resources shared across Proton services.',
)

export type Environment = typeof EnvironmentSchema.infer

export const CancelEnvironmentDeploymentOutputSchema = type({
  environment: type(EnvironmentSchema).and(
    type('unknown').describe("The environment summary data that's returned by Proton."),
  ),
})

export type CancelEnvironmentDeploymentOutput = typeof CancelEnvironmentDeploymentOutputSchema.infer

export const CancelEnvironmentDeploymentInputSchema = type({
  environmentName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the environment with the deployment to cancel.'),
  ),
})

export type CancelEnvironmentDeploymentInput = typeof CancelEnvironmentDeploymentInputSchema.infer

export const ServiceInstanceArnSchema = type('string')

export type ServiceInstanceArn = typeof ServiceInstanceArnSchema.infer

export const ServiceInstanceSchema = type({
  arn: type(ServiceInstanceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the service instance.'),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the service instance was created.'),
  ),
  deploymentStatus: type(DeploymentStatusSchema).and(
    type('unknown').describe('The service instance deployment status.'),
  ),
  'deploymentStatusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe('The message associated with the service instance deployment status.'),
  ),
  environmentName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the environment that the service instance was deployed into.',
    ),
  ),
  'lastClientRequestToken?': type(StringSchema).and(
    type('unknown').describe('The last client request token received.'),
  ),
  lastDeploymentAttemptedAt: type(TimestampSchema).and(
    type('unknown').describe(
      'The time when a deployment of the service instance was last attempted.',
    ),
  ),
  lastDeploymentSucceededAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the service instance was last deployed successfully.'),
  ),
  name: type(ResourceNameSchema).and(type('unknown').describe('The name of the service instance.')),
  serviceName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the service that the service instance belongs to.'),
  ),
  'spec?': type(SpecContentsSchema).and(
    type('unknown').describe('The service spec that was used to create the service instance.'),
  ),
  templateMajorVersion: type(TemplateVersionPartSchema).and(
    type('unknown').describe(
      'The major version of the service template that was used to create the service instance.',
    ),
  ),
  templateMinorVersion: type(TemplateVersionPartSchema).and(
    type('unknown').describe(
      'The minor version of the service template that was used to create the service instance.',
    ),
  ),
  templateName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the service template that was used to create the service instance.',
    ),
  ),
}).describe('Detailed data of an Proton service instance resource.')

export type ServiceInstance = typeof ServiceInstanceSchema.infer

export const CancelServiceInstanceDeploymentOutputSchema = type({
  serviceInstance: type(ServiceInstanceSchema).and(
    type('unknown').describe("The service instance summary data that's returned by Proton."),
  ),
})

export type CancelServiceInstanceDeploymentOutput =
  typeof CancelServiceInstanceDeploymentOutputSchema.infer

export const CancelServiceInstanceDeploymentInputSchema = type({
  serviceInstanceName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the service instance with the deployment to cancel.'),
  ),
  serviceName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the service with the service instance deployment to cancel.',
    ),
  ),
})

export type CancelServiceInstanceDeploymentInput =
  typeof CancelServiceInstanceDeploymentInputSchema.infer

export const ServicePipelineSchema = type({
  arn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the service pipeline.'),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the service pipeline was created.'),
  ),
  deploymentStatus: type(DeploymentStatusSchema).and(
    type('unknown').describe('The deployment status of the service pipeline.'),
  ),
  'deploymentStatusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe('A service pipeline deployment status message.'),
  ),
  lastDeploymentAttemptedAt: type(TimestampSchema).and(
    type('unknown').describe(
      'The time when a deployment of the service pipeline was last attempted.',
    ),
  ),
  lastDeploymentSucceededAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the service pipeline was last deployed successfully.'),
  ),
  'spec?': type(SpecContentsSchema).and(
    type('unknown').describe('The service spec that was used to create the service pipeline.'),
  ),
  templateMajorVersion: type(TemplateVersionPartSchema).and(
    type('unknown').describe(
      'The major version of the service template that was used to create the service pipeline.',
    ),
  ),
  templateMinorVersion: type(TemplateVersionPartSchema).and(
    type('unknown').describe(
      'The minor version of the service template that was used to create the service pipeline.',
    ),
  ),
  templateName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the service template that was used to create the service pipeline.',
    ),
  ),
}).describe('Detailed data of an Proton service instance pipeline resource.')

export type ServicePipeline = typeof ServicePipelineSchema.infer

export const CancelServicePipelineDeploymentOutputSchema = type({
  pipeline: type(ServicePipelineSchema).and(
    type('unknown').describe("The service pipeline detail data that's returned by Proton."),
  ),
})

export type CancelServicePipelineDeploymentOutput =
  typeof CancelServicePipelineDeploymentOutputSchema.infer

export const CancelServicePipelineDeploymentInputSchema = type({
  serviceName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the service with the service pipeline deployment to cancel.',
    ),
  ),
})

export type CancelServicePipelineDeploymentInput =
  typeof CancelServicePipelineDeploymentInputSchema.infer

export const CreateComponentOutputSchema = type({
  component: type(ComponentSchema).and(
    type('unknown').describe('The detailed data of the created component.'),
  ),
})

export type CreateComponentOutput = typeof CreateComponentOutputSchema.infer

export const ClientTokenSchema = type('string')
  .and(/^[!-~]*$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ClientToken = typeof ClientTokenSchema.infer

export const TemplateManifestContentsSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type TemplateManifestContents = typeof TemplateManifestContentsSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  key: type(TagKeySchema).and(type('unknown').describe('The key of the resource tag.')),
  value: type(TagValueSchema).and(type('unknown').describe('The value of the resource tag.')),
}).describe('A description of a resource tag.')

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('0 <= unknown[] <= 50'))

export type TagList = typeof TagListSchema.infer

export const TemplateFileContentsSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 51200 || ctx.mustBe('at most 51200 characters'))

export type TemplateFileContents = typeof TemplateFileContentsSchema.infer

export const CreateComponentInputSchema = type({
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('The client token for the created component.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('An optional customer-provided description of the component.'),
  ),
  'environmentName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "The name of the Proton environment that you want to associate this component with. You must specify this when you don't specify <code>serviceInstanceName</code> and <code>serviceName</code>.",
    ),
  ),
  manifest: type(TemplateManifestContentsSchema).and(
    type('unknown').describe(
      'A path to a manifest file that lists the Infrastructure as Code (IaC) file, template language, and rendering engine for infrastructure that a custom component provisions.',
    ),
  ),
  name: type(ResourceNameSchema).and(
    type('unknown').describe('The customer-provided name of the component.'),
  ),
  'serviceInstanceName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "The name of the service instance that you want to attach this component to. If you don't specify this, the component isn't attached to any service instance. Specify both <code>serviceInstanceName</code> and <code>serviceName</code> or neither of them.",
    ),
  ),
  'serviceName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "The name of the service that <code>serviceInstanceName</code> is associated with. If you don't specify this, the component isn't attached to any service instance. Specify both <code>serviceInstanceName</code> and <code>serviceName</code> or neither of them.",
    ),
  ),
  'serviceSpec?': type(SpecContentsSchema).and(
    type('unknown').describe(
      'The service spec that you want the component to use to access service inputs. Set this only when you attach the component to a service instance.',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p>An optional list of metadata items that you can associate with the Proton component. A tag is a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
    ),
  ),
  templateFile: type(TemplateFileContentsSchema).and(
    type('unknown').describe(
      '<p>A path to the Infrastructure as Code (IaC) file describing infrastructure that a custom component provisions.</p> <note> <p>Components support a single IaC file, even if you use Terraform as your template language.</p> </note>',
    ),
  ),
})

export type CreateComponentInput = typeof CreateComponentInputSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const CreateEnvironmentOutputSchema = type({
  environment: type(EnvironmentSchema).and(
    type('unknown').describe("The environment detail data that's returned by Proton."),
  ),
})

export type CreateEnvironmentOutput = typeof CreateEnvironmentOutputSchema.infer

export const RepositoryBranchInputSchema = type({
  branch: type(GitBranchNameSchema).and(type('unknown').describe('The repository branch.')),
  name: type(RepositoryNameSchema).and(type('unknown').describe('The repository name.')),
  provider: type(RepositoryProviderSchema).and(
    type('unknown').describe('The repository provider.'),
  ),
}).describe('Detail input data for a linked repository branch.')

export type RepositoryBranchInput = typeof RepositoryBranchInputSchema.infer

export const CreateEnvironmentInputSchema = type({
  'codebuildRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the IAM service role that allows Proton to provision infrastructure using CodeBuild-based provisioning on your behalf.</p> <p>To use CodeBuild-based provisioning for the environment or for any service instance running in the environment, specify either the <code>environmentAccountConnectionId</code> or <code>codebuildRoleArn</code> parameter.</p>',
    ),
  ),
  'componentRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the IAM service role that Proton uses when provisioning directly defined components in this environment. It determines the scope of infrastructure that a component can provision.</p> <p>You must specify <code>componentRoleArn</code> to allow directly defined components to be associated with this environment.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe("A description of the environment that's being created and deployed."),
  ),
  'environmentAccountConnectionId?': type(EnvironmentAccountConnectionIdSchema).and(
    type('unknown').describe(
      '<p>The ID of the environment account connection that you provide if you\'re provisioning your environment infrastructure resources to an environment account. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-env-account-connections.html">Environment account connections</a> in the <i>Proton User guide</i>.</p> <p>To use Amazon Web Services-managed provisioning for the environment, specify either the <code>environmentAccountConnectionId</code> or <code>protonServiceRoleArn</code> parameter and omit the <code>provisioningRepository</code> parameter.</p>',
    ),
  ),
  name: type(ResourceNameSchema).and(type('unknown').describe('The name of the environment.')),
  'protonServiceRoleArn?': type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the Proton service role that allows Proton to make calls to other services on your behalf.</p> <p>To use Amazon Web Services-managed provisioning for the environment, specify either the <code>environmentAccountConnectionId</code> or <code>protonServiceRoleArn</code> parameter and omit the <code>provisioningRepository</code> parameter.</p>',
    ),
  ),
  'provisioningRepository?': type(RepositoryBranchInputSchema).and(
    type('unknown').describe(
      '<p>The linked repository that you use to host your rendered infrastructure templates for self-managed provisioning. A linked repository is a repository that has been registered with Proton. For more information, see <a>CreateRepository</a>.</p> <p>To use self-managed provisioning for the environment, specify this parameter and omit the <code>environmentAccountConnectionId</code> and <code>protonServiceRoleArn</code> parameters.</p>',
    ),
  ),
  spec: type(SpecContentsSchema).and(
    type('unknown').describe(
      'A YAML formatted string that provides inputs as defined in the environment template bundle schema file. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-environments.html">Environments</a> in the <i>Proton User Guide</i>.',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p>An optional list of metadata items that you can associate with the Proton environment. A tag is a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
    ),
  ),
  templateMajorVersion: type(TemplateVersionPartSchema).and(
    type('unknown').describe('The major version of the environment template.'),
  ),
  'templateMinorVersion?': type(TemplateVersionPartSchema).and(
    type('unknown').describe('The minor version of the environment template.'),
  ),
  templateName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the environment template. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-templates.html">Environment Templates</a> in the <i>Proton User Guide</i>.',
    ),
  ),
})

export type CreateEnvironmentInput = typeof CreateEnvironmentInputSchema.infer

export const CreateEnvironmentAccountConnectionOutputSchema = type({
  environmentAccountConnection: type(EnvironmentAccountConnectionSchema).and(
    type('unknown').describe(
      "The environment account connection detail data that's returned by Proton.",
    ),
  ),
})

export type CreateEnvironmentAccountConnectionOutput =
  typeof CreateEnvironmentAccountConnectionOutputSchema.infer

export const CreateEnvironmentAccountConnectionInputSchema = type({
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      'When included, if two identical requests are made with the same client token, Proton returns the environment account connection that the first request created.',
    ),
  ),
  'codebuildRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an IAM service role in the environment account. Proton uses this role to provision infrastructure resources using CodeBuild-based provisioning in the associated environment account.',
    ),
  ),
  'componentRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the IAM service role that Proton uses when provisioning directly defined components in the associated environment account. It determines the scope of infrastructure that a component can provision in the account.</p> <p>You must specify <code>componentRoleArn</code> to allow directly defined components to be associated with any environments running in this account.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
    ),
  ),
  environmentName: type(ResourceNameSchema).and(
    type('unknown').describe(
      "The name of the Proton environment that's created in the associated management account.",
    ),
  ),
  managementAccountId: type(AwsAccountIdSchema).and(
    type('unknown').describe(
      'The ID of the management account that accepts or rejects the environment account connection. You create and manage the Proton environment in this account. If the management account accepts the environment account connection, Proton can use the associated IAM role to provision environment infrastructure resources in the associated environment account.',
    ),
  ),
  'roleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of the IAM service role that's created in the environment account. Proton uses this role to provision infrastructure resources in the associated environment account.",
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p>An optional list of metadata items that you can associate with the Proton environment account connection. A tag is a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
    ),
  ),
})

export type CreateEnvironmentAccountConnectionInput =
  typeof CreateEnvironmentAccountConnectionInputSchema.infer

export const EnvironmentTemplateArnSchema = type('string')

export type EnvironmentTemplateArn = typeof EnvironmentTemplateArnSchema.infer

export const DisplayNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type DisplayName = typeof DisplayNameSchema.infer

export const FullTemplateVersionNumberSchema = type('string')
  .and(/^(0|([1-9]{1}\d*)).(0|([1-9]{1}\d*))$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type FullTemplateVersionNumber = typeof FullTemplateVersionNumberSchema.infer

export const EnvironmentTemplateSchema = type({
  arn: type(EnvironmentTemplateArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the environment template.'),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the environment template was created.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the environment template.'),
  ),
  'displayName?': type(DisplayNameSchema).and(
    type('unknown').describe(
      'The name of the environment template as displayed in the developer interface.',
    ),
  ),
  'encryptionKey?': type(ArnSchema).and(
    type('unknown').describe('The customer provided encryption key for the environment template.'),
  ),
  lastModifiedAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the environment template was last modified.'),
  ),
  name: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the environment template.'),
  ),
  'provisioning?': type(ProvisioningSchema).and(
    type('unknown').describe(
      'When included, indicates that the environment template is for customer provisioned and managed infrastructure.',
    ),
  ),
  'recommendedVersion?': type(FullTemplateVersionNumberSchema).and(
    type('unknown').describe('The ID of the recommended version of the environment template.'),
  ),
}).describe('The environment template data.')

export type EnvironmentTemplate = typeof EnvironmentTemplateSchema.infer

export const CreateEnvironmentTemplateOutputSchema = type({
  environmentTemplate: type(EnvironmentTemplateSchema).and(
    type('unknown').describe("The environment template detail data that's returned by Proton."),
  ),
})

export type CreateEnvironmentTemplateOutput = typeof CreateEnvironmentTemplateOutputSchema.infer

export const CreateEnvironmentTemplateInputSchema = type({
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the environment template.'),
  ),
  'displayName?': type(DisplayNameSchema).and(
    type('unknown').describe(
      'The environment template name as displayed in the developer interface.',
    ),
  ),
  'encryptionKey?': type(ArnSchema).and(
    type('unknown').describe(
      'A customer provided encryption key that Proton uses to encrypt data.',
    ),
  ),
  name: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the environment template.'),
  ),
  'provisioning?': type(ProvisioningSchema).and(
    type('unknown').describe(
      'When included, indicates that the environment template is for customer provisioned and managed infrastructure.',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p>An optional list of metadata items that you can associate with the Proton environment template. A tag is a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
    ),
  ),
})

export type CreateEnvironmentTemplateInput = typeof CreateEnvironmentTemplateInputSchema.infer

export const EnvironmentTemplateVersionArnSchema = type('string')

export type EnvironmentTemplateVersionArn = typeof EnvironmentTemplateVersionArnSchema.infer

export const TemplateSchemaSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 51200 || ctx.mustBe('at most 51200 characters'))

export type TemplateSchema = typeof TemplateSchemaSchema.infer

export const TemplateVersionStatusSchema = type(
  "'REGISTRATION_IN_PROGRESS' | 'REGISTRATION_FAILED' | 'DRAFT' | 'PUBLISHED'",
)

export type TemplateVersionStatus = typeof TemplateVersionStatusSchema.infer

export const EnvironmentTemplateVersionSchema = type({
  arn: type(EnvironmentTemplateVersionArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the version of an environment template.',
    ),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the version of an environment template was created.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the minor version of an environment template.'),
  ),
  lastModifiedAt: type(TimestampSchema).and(
    type('unknown').describe(
      'The time when the version of an environment template was last modified.',
    ),
  ),
  majorVersion: type(TemplateVersionPartSchema).and(
    type('unknown').describe(
      "The latest major version that's associated with the version of an environment template.",
    ),
  ),
  minorVersion: type(TemplateVersionPartSchema).and(
    type('unknown').describe('The minor version of an environment template.'),
  ),
  'recommendedMinorVersion?': type(TemplateVersionPartSchema).and(
    type('unknown').describe('The recommended minor version of the environment template.'),
  ),
  'schema?': type(TemplateSchemaSchema).and(
    type('unknown').describe('The schema of the version of an environment template.'),
  ),
  status: type(TemplateVersionStatusSchema).and(
    type('unknown').describe('The status of the version of an environment template.'),
  ),
  'statusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe('The status message of the version of an environment template.'),
  ),
  templateName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the version of an environment template.'),
  ),
}).describe('The environment template version data.')

export type EnvironmentTemplateVersion = typeof EnvironmentTemplateVersionSchema.infer

export const CreateEnvironmentTemplateVersionOutputSchema = type({
  environmentTemplateVersion: type(EnvironmentTemplateVersionSchema).and(
    type('unknown').describe("The environment template detail data that's returned by Proton."),
  ),
})

export type CreateEnvironmentTemplateVersionOutput =
  typeof CreateEnvironmentTemplateVersionOutputSchema.infer

export const S3BucketSchema = type('string')
  .and(/^[a-z0-9]+[a-z0-9-\.]+[a-z0-9]+$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type S3Bucket = typeof S3BucketSchema.infer

export const S3KeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type S3Key = typeof S3KeySchema.infer

export const S3ObjectSourceSchema = type({
  bucket: type(S3BucketSchema).and(
    type('unknown').describe('The name of the S3 bucket that contains a template bundle.'),
  ),
  key: type(S3KeySchema).and(
    type('unknown').describe('The path to the S3 bucket that contains a template bundle.'),
  ),
}).describe('Template bundle S3 bucket data.')

export type S3ObjectSource = typeof S3ObjectSourceSchema.infer

export const TemplateVersionSourceInputSchema = type({
  's3?': type(S3ObjectSourceSchema).and(
    type('unknown').describe(
      'An S3 source object that includes the template bundle S3 path and name for a template minor version.',
    ),
  ),
}).describe('Template version source data.')

export type TemplateVersionSourceInput = typeof TemplateVersionSourceInputSchema.infer

export const CreateEnvironmentTemplateVersionInputSchema = type({
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      'When included, if two identical requests are made with the same client token, Proton returns the environment template version that the first request created.',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the new version of an environment template.'),
  ),
  'majorVersion?': type(TemplateVersionPartSchema).and(
    type('unknown').describe(
      '<p>To create a new minor version of the environment template, include <code>major Version</code>.</p> <p>To create a new major and minor version of the environment template, exclude <code>major Version</code>.</p>',
    ),
  ),
  source: type(TemplateVersionSourceInputSchema).and(
    type('unknown').describe(
      'An object that includes the template bundle S3 bucket path and name for the new version of an template.',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p>An optional list of metadata items that you can associate with the Proton environment template version. A tag is a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
    ),
  ),
  templateName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the environment template.'),
  ),
})

export type CreateEnvironmentTemplateVersionInput =
  typeof CreateEnvironmentTemplateVersionInputSchema.infer

export const RepositorySchema = type({
  arn: type(RepositoryArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the linked repository.'),
  ),
  connectionArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of your AWS CodeStar connection that connects Proton to your repository provider account.',
    ),
  ),
  'encryptionKey?': type(ArnSchema).and(
    type('unknown').describe('Your customer Amazon Web Services KMS encryption key.'),
  ),
  name: type(RepositoryNameSchema).and(type('unknown').describe('The repository name.')),
  provider: type(RepositoryProviderSchema).and(
    type('unknown').describe('The repository provider.'),
  ),
}).describe(
  'Detailed data of a linked repository—a repository that has been registered with Proton.',
)

export type Repository = typeof RepositorySchema.infer

export const CreateRepositoryOutputSchema = type({
  repository: type(RepositorySchema).and(
    type('unknown').describe("The repository link's detail data that's returned by Proton."),
  ),
})

export type CreateRepositoryOutput = typeof CreateRepositoryOutputSchema.infer

export const CreateRepositoryInputSchema = type({
  connectionArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of your AWS CodeStar connection that connects Proton to your repository provider account. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/setting-up-for-service.html">Setting up for Proton</a> in the <i>Proton User Guide</i>.',
    ),
  ),
  'encryptionKey?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of your customer Amazon Web Services Key Management Service (Amazon Web Services KMS) key.',
    ),
  ),
  name: type(RepositoryNameSchema).and(
    type('unknown').describe('The repository name (for example, <code>myrepos/myrepo</code>).'),
  ),
  provider: type(RepositoryProviderSchema).and(
    type('unknown').describe('The repository provider.'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p>An optional list of metadata items that you can associate with the Proton repository. A tag is a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
    ),
  ),
})

export type CreateRepositoryInput = typeof CreateRepositoryInputSchema.infer

export const ServiceArnSchema = type('string')

export type ServiceArn = typeof ServiceArnSchema.infer

export const RepositoryIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type RepositoryId = typeof RepositoryIdSchema.infer

export const ServiceStatusSchema = type(
  "'CREATE_IN_PROGRESS' | 'CREATE_FAILED_CLEANUP_IN_PROGRESS' | 'CREATE_FAILED_CLEANUP_COMPLETE' | 'CREATE_FAILED_CLEANUP_FAILED' | 'CREATE_FAILED' | 'ACTIVE' | 'DELETE_IN_PROGRESS' | 'DELETE_FAILED' | 'UPDATE_IN_PROGRESS' | 'UPDATE_FAILED_CLEANUP_IN_PROGRESS' | 'UPDATE_FAILED_CLEANUP_COMPLETE' | 'UPDATE_FAILED_CLEANUP_FAILED' | 'UPDATE_FAILED' | 'UPDATE_COMPLETE_CLEANUP_FAILED'",
)

export type ServiceStatus = typeof ServiceStatusSchema.infer

export const ServiceSchema = type({
  arn: type(ServiceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the service.'),
  ),
  'branchName?': type(GitBranchNameSchema).and(
    type('unknown').describe(
      "The name of the code repository branch that holds the code that's deployed in Proton.",
    ),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the service was created.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the service.'),
  ),
  lastModifiedAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the service was last modified.'),
  ),
  name: type(ResourceNameSchema).and(type('unknown').describe('The name of the service.')),
  'pipeline?': type(ServicePipelineSchema).and(
    type('unknown').describe('The service pipeline detail data.'),
  ),
  'repositoryConnectionArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the repository connection. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/setting-up-for-service.html#setting-up-vcontrol">Setting up an AWS CodeStar connection</a> in the <i>Proton User Guide</i>.',
    ),
  ),
  'repositoryId?': type(RepositoryIdSchema).and(
    type('unknown').describe('The ID of the source code repository.'),
  ),
  spec: type(SpecContentsSchema).and(
    type('unknown').describe('The formatted specification that defines the service.'),
  ),
  status: type(ServiceStatusSchema).and(type('unknown').describe('The status of the service.')),
  'statusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe('A service status message.'),
  ),
  templateName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the service template.'),
  ),
}).describe('Detailed data of an Proton service resource.')

export type Service = typeof ServiceSchema.infer

export const CreateServiceOutputSchema = type({
  service: type(ServiceSchema).and(
    type('unknown').describe("The service detail data that's returned by Proton."),
  ),
})

export type CreateServiceOutput = typeof CreateServiceOutputSchema.infer

export const CreateServiceInputSchema = type({
  'branchName?': type(GitBranchNameSchema).and(
    type('unknown').describe(
      "The name of the code repository branch that holds the code that's deployed in Proton. <i>Don't</i> include this parameter if your service template <i>doesn't</i> include a service pipeline.",
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the Proton service.'),
  ),
  name: type(ResourceNameSchema).and(type('unknown').describe('The service name.')),
  'repositoryConnectionArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the repository connection. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/setting-up-for-service.html#setting-up-vcontrol">Setting up an AWS CodeStar connection</a> in the <i>Proton User Guide</i>. <i>Don\'t</i> include this parameter if your service template <i>doesn\'t</i> include a service pipeline.',
    ),
  ),
  'repositoryId?': type(RepositoryIdSchema).and(
    type('unknown').describe(
      "The ID of the code repository. <i>Don't</i> include this parameter if your service template <i>doesn't</i> include a service pipeline.",
    ),
  ),
  spec: type(SpecContentsSchema).and(
    type('unknown').describe(
      'A link to a spec file that provides inputs as defined in the service template bundle schema file. The spec file is in YAML format. <i>Don’t</i> include pipeline inputs in the spec if your service template <i>doesn’t</i> include a service pipeline. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-create-svc.html">Create a service</a> in the <i>Proton User Guide</i>.',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p>An optional list of metadata items that you can associate with the Proton service. A tag is a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
    ),
  ),
  templateMajorVersion: type(TemplateVersionPartSchema).and(
    type('unknown').describe(
      'The major version of the service template that was used to create the service.',
    ),
  ),
  'templateMinorVersion?': type(TemplateVersionPartSchema).and(
    type('unknown').describe(
      'The minor version of the service template that was used to create the service.',
    ),
  ),
  templateName: type(ResourceNameSchema).and(
    type('unknown').describe("The name of the service template that's used to create the service."),
  ),
})

export type CreateServiceInput = typeof CreateServiceInputSchema.infer

export const CreateServiceInstanceOutputSchema = type({
  serviceInstance: type(ServiceInstanceSchema).and(
    type('unknown').describe('The detailed data of the service instance being created.'),
  ),
})

export type CreateServiceInstanceOutput = typeof CreateServiceInstanceOutputSchema.infer

export const CreateServiceInstanceInputSchema = type({
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('The client token of the service instance to create.'),
  ),
  name: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the service instance to create.'),
  ),
  serviceName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the service the service instance is added to.'),
  ),
  spec: type(SpecContentsSchema).and(
    type('unknown').describe('The spec for the service instance you want to create.'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p>An optional list of metadata items that you can associate with the Proton service instance. A tag is a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
    ),
  ),
  'templateMajorVersion?': type(TemplateVersionPartSchema).and(
    type('unknown').describe(
      'To create a new major and minor version of the service template, <i>exclude</i> <code>major Version</code>.',
    ),
  ),
  'templateMinorVersion?': type(TemplateVersionPartSchema).and(
    type('unknown').describe(
      'To create a new minor version of the service template, include a <code>major Version</code>.',
    ),
  ),
})

export type CreateServiceInstanceInput = typeof CreateServiceInstanceInputSchema.infer

export const OpsFilePathSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type OpsFilePath = typeof OpsFilePathSchema.infer

export const ServiceSyncConfigSchema = type({
  branch: type(GitBranchNameSchema).and(
    type('unknown').describe(
      'The name of the code repository branch that holds the service code Proton will sync with.',
    ),
  ),
  filePath: type(OpsFilePathSchema).and(
    type('unknown').describe('The file path to the service sync configuration file.'),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe(
      'The name of the code repository that holds the service code Proton will sync with.',
    ),
  ),
  repositoryProvider: type(RepositoryProviderSchema).and(
    type('unknown').describe(
      'The name of the repository provider that holds the repository Proton will sync with.',
    ),
  ),
  serviceName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the service that the service instance is added to.'),
  ),
}).describe('Detailed data of the service sync configuration.')

export type ServiceSyncConfig = typeof ServiceSyncConfigSchema.infer

export const CreateServiceSyncConfigOutputSchema = type({
  'serviceSyncConfig?': type(ServiceSyncConfigSchema).and(
    type('unknown').describe('The detailed data of the Proton Ops file.'),
  ),
})

export type CreateServiceSyncConfigOutput = typeof CreateServiceSyncConfigOutputSchema.infer

export const CreateServiceSyncConfigInputSchema = type({
  branch: type(GitBranchNameSchema).and(
    type('unknown').describe('The repository branch for your Proton Ops file.'),
  ),
  filePath: type(OpsFilePathSchema).and(
    type('unknown').describe('The path to the Proton Ops file.'),
  ),
  repositoryName: type(RepositoryNameSchema).and(type('unknown').describe('The repository name.')),
  repositoryProvider: type(RepositoryProviderSchema).and(
    type('unknown').describe('The provider type for your repository.'),
  ),
  serviceName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the service the Proton Ops file is for.'),
  ),
})

export type CreateServiceSyncConfigInput = typeof CreateServiceSyncConfigInputSchema.infer

export const ServiceTemplateArnSchema = type('string')

export type ServiceTemplateArn = typeof ServiceTemplateArnSchema.infer

export const ServiceTemplateSchema = type({
  arn: type(ServiceTemplateArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the service template.'),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the service template was created.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the service template.'),
  ),
  'displayName?': type(DisplayNameSchema).and(
    type('unknown').describe('The service template name as displayed in the developer interface.'),
  ),
  'encryptionKey?': type(ArnSchema).and(
    type('unknown').describe(
      "The customer provided service template encryption key that's used to encrypt data.",
    ),
  ),
  lastModifiedAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the service template was last modified.'),
  ),
  name: type(ResourceNameSchema).and(type('unknown').describe('The name of the service template.')),
  'pipelineProvisioning?': type(ProvisioningSchema).and(
    type('unknown').describe(
      "If <code>pipelineProvisioning</code> is <code>true</code>, a service pipeline is included in the service template. Otherwise, a service pipeline <i>isn't</i> included in the service template.",
    ),
  ),
  'recommendedVersion?': type(FullTemplateVersionNumberSchema).and(
    type('unknown').describe('The recommended version of the service template.'),
  ),
}).describe('Detailed data of an Proton service template resource.')

export type ServiceTemplate = typeof ServiceTemplateSchema.infer

export const CreateServiceTemplateOutputSchema = type({
  serviceTemplate: type(ServiceTemplateSchema).and(
    type('unknown').describe("The service template detail data that's returned by Proton."),
  ),
})

export type CreateServiceTemplateOutput = typeof CreateServiceTemplateOutputSchema.infer

export const CreateServiceTemplateInputSchema = type({
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the service template.'),
  ),
  'displayName?': type(DisplayNameSchema).and(
    type('unknown').describe(
      'The name of the service template as displayed in the developer interface.',
    ),
  ),
  'encryptionKey?': type(ArnSchema).and(
    type('unknown').describe("A customer provided encryption key that's used to encrypt data."),
  ),
  name: type(ResourceNameSchema).and(type('unknown').describe('The name of the service template.')),
  'pipelineProvisioning?': type(ProvisioningSchema).and(
    type('unknown').describe(
      "By default, Proton provides a service pipeline for your service. When this parameter is included, it indicates that an Proton service pipeline <i>isn't</i> provided for your service. After it's included, it <i>can't</i> be changed. For more information, see <a href=\"https://docs.aws.amazon.com/proton/latest/userguide/ag-template-authoring.html#ag-template-bundles\">Template bundles</a> in the <i>Proton User Guide</i>.",
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p>An optional list of metadata items that you can associate with the Proton service template. A tag is a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
    ),
  ),
})

export type CreateServiceTemplateInput = typeof CreateServiceTemplateInputSchema.infer

export const ServiceTemplateVersionArnSchema = type('string')

export type ServiceTemplateVersionArn = typeof ServiceTemplateVersionArnSchema.infer

export const CompatibleEnvironmentTemplateSchema = type({
  majorVersion: type(TemplateVersionPartSchema).and(
    type('unknown').describe('The major version of the compatible environment template.'),
  ),
  templateName: type(ResourceNameSchema).and(
    type('unknown').describe('The compatible environment template name.'),
  ),
}).describe('Compatible environment template data.')

export type CompatibleEnvironmentTemplate = typeof CompatibleEnvironmentTemplateSchema.infer

export const CompatibleEnvironmentTemplateListSchema = type(
  CompatibleEnvironmentTemplateSchema,
).array()

export type CompatibleEnvironmentTemplateList = typeof CompatibleEnvironmentTemplateListSchema.infer

export const ServiceTemplateSupportedComponentSourceTypeSchema = type("'DIRECTLY_DEFINED'")

export type ServiceTemplateSupportedComponentSourceType =
  typeof ServiceTemplateSupportedComponentSourceTypeSchema.infer

export const ServiceTemplateSupportedComponentSourceInputListSchema = type(
  ServiceTemplateSupportedComponentSourceTypeSchema,
).array()

export type ServiceTemplateSupportedComponentSourceInputList =
  typeof ServiceTemplateSupportedComponentSourceInputListSchema.infer

export const ServiceTemplateVersionSchema = type({
  arn: type(ServiceTemplateVersionArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the version of a service template.',
    ),
  ),
  compatibleEnvironmentTemplates: type(CompatibleEnvironmentTemplateListSchema).and(
    type('unknown').describe(
      'An array of compatible environment template names for the major version of a service template.',
    ),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the version of a service template was created.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the version of a service template.'),
  ),
  lastModifiedAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the version of a service template was last modified.'),
  ),
  majorVersion: type(TemplateVersionPartSchema).and(
    type('unknown').describe(
      "The latest major version that's associated with the version of a service template.",
    ),
  ),
  minorVersion: type(TemplateVersionPartSchema).and(
    type('unknown').describe('The minor version of a service template.'),
  ),
  'recommendedMinorVersion?': type(TemplateVersionPartSchema).and(
    type('unknown').describe('The recommended minor version of the service template.'),
  ),
  'schema?': type(TemplateSchemaSchema).and(
    type('unknown').describe('The schema of the version of a service template.'),
  ),
  status: type(TemplateVersionStatusSchema).and(
    type('unknown').describe('The service template version status.'),
  ),
  'statusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe('A service template version status message.'),
  ),
  'supportedComponentSources?': type(ServiceTemplateSupportedComponentSourceInputListSchema).and(
    type('unknown').describe(
      '<p>An array of supported component sources. Components with supported sources can be attached to service instances based on this service template version.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
    ),
  ),
  templateName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the version of a service template.'),
  ),
}).describe('Detailed data of an Proton service template version resource.')

export type ServiceTemplateVersion = typeof ServiceTemplateVersionSchema.infer

export const CreateServiceTemplateVersionOutputSchema = type({
  serviceTemplateVersion: type(ServiceTemplateVersionSchema).and(
    type('unknown').describe(
      "The service template version summary of detail data that's returned by Proton.",
    ),
  ),
})

export type CreateServiceTemplateVersionOutput =
  typeof CreateServiceTemplateVersionOutputSchema.infer

export const CompatibleEnvironmentTemplateInputSchema = type({
  majorVersion: type(TemplateVersionPartSchema).and(
    type('unknown').describe('The major version of the compatible environment template.'),
  ),
  templateName: type(ResourceNameSchema).and(
    type('unknown').describe('The compatible environment template name.'),
  ),
}).describe('Compatible environment template data.')

export type CompatibleEnvironmentTemplateInput =
  typeof CompatibleEnvironmentTemplateInputSchema.infer

export const CompatibleEnvironmentTemplateInputListSchema = type(
  type(CompatibleEnvironmentTemplateInputSchema).array(),
).and(type('1 <= unknown[] <= 10'))

export type CompatibleEnvironmentTemplateInputList =
  typeof CompatibleEnvironmentTemplateInputListSchema.infer

export const CreateServiceTemplateVersionInputSchema = type({
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      'When included, if two identical requests are made with the same client token, Proton returns the service template version that the first request created.',
    ),
  ),
  compatibleEnvironmentTemplates: type(CompatibleEnvironmentTemplateInputListSchema).and(
    type('unknown').describe(
      'An array of environment template objects that are compatible with the new service template version. A service instance based on this service template version can run in environments based on compatible templates.',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the new version of a service template.'),
  ),
  'majorVersion?': type(TemplateVersionPartSchema).and(
    type('unknown').describe(
      '<p>To create a new minor version of the service template, include a <code>major Version</code>.</p> <p>To create a new major and minor version of the service template, <i>exclude</i> <code>major Version</code>.</p>',
    ),
  ),
  source: type(TemplateVersionSourceInputSchema).and(
    type('unknown').describe(
      'An object that includes the template bundle S3 bucket path and name for the new version of a service template.',
    ),
  ),
  'supportedComponentSources?': type(ServiceTemplateSupportedComponentSourceInputListSchema).and(
    type('unknown').describe(
      '<p>An array of supported component sources. Components with supported sources can be attached to service instances based on this service template version.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p>An optional list of metadata items that you can associate with the Proton service template version. A tag is a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
    ),
  ),
  templateName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the service template.'),
  ),
})

export type CreateServiceTemplateVersionInput = typeof CreateServiceTemplateVersionInputSchema.infer

export const SubdirectorySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type Subdirectory = typeof SubdirectorySchema.infer

export const TemplateTypeSchema = type("'ENVIRONMENT' | 'SERVICE'")

export type TemplateType = typeof TemplateTypeSchema.infer

export const TemplateSyncConfigSchema = type({
  branch: type(GitBranchNameSchema).and(type('unknown').describe('The repository branch.')),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The repository name (for example, <code>myrepos/myrepo</code>).'),
  ),
  repositoryProvider: type(RepositoryProviderSchema).and(
    type('unknown').describe('The repository provider.'),
  ),
  'subdirectory?': type(SubdirectorySchema).and(
    type('unknown').describe('A subdirectory path to your template bundle version.'),
  ),
  templateName: type(ResourceNameSchema).and(type('unknown').describe('The template name.')),
  templateType: type(TemplateTypeSchema).and(type('unknown').describe('The template type.')),
}).describe('The detail data for a template sync configuration.')

export type TemplateSyncConfig = typeof TemplateSyncConfigSchema.infer

export const CreateTemplateSyncConfigOutputSchema = type({
  'templateSyncConfig?': type(TemplateSyncConfigSchema).and(
    type('unknown').describe(
      "The template sync configuration detail data that's returned by Proton.",
    ),
  ),
})

export type CreateTemplateSyncConfigOutput = typeof CreateTemplateSyncConfigOutputSchema.infer

export const CreateTemplateSyncConfigInputSchema = type({
  branch: type(GitBranchNameSchema).and(
    type('unknown').describe('The repository branch for your template.'),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The repository name (for example, <code>myrepos/myrepo</code>).'),
  ),
  repositoryProvider: type(RepositoryProviderSchema).and(
    type('unknown').describe('The provider type for your repository.'),
  ),
  'subdirectory?': type(SubdirectorySchema).and(
    type('unknown').describe(
      'A repository subdirectory path to your template bundle directory. When included, Proton limits the template bundle search to this repository directory.',
    ),
  ),
  templateName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of your registered template.'),
  ),
  templateType: type(TemplateTypeSchema).and(
    type('unknown').describe('The type of the registered template.'),
  ),
})

export type CreateTemplateSyncConfigInput = typeof CreateTemplateSyncConfigInputSchema.infer

export const DeleteComponentOutputSchema = type({
  'component?': type(ComponentSchema).and(
    type('unknown').describe('The detailed data of the component being deleted.'),
  ),
})

export type DeleteComponentOutput = typeof DeleteComponentOutputSchema.infer

export const DeleteComponentInputSchema = type({
  name: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the component to delete.'),
  ),
})

export type DeleteComponentInput = typeof DeleteComponentInputSchema.infer

export const DeleteEnvironmentOutputSchema = type({
  'environment?': type(EnvironmentSchema).and(
    type('unknown').describe('The detailed data of the environment being deleted.'),
  ),
})

export type DeleteEnvironmentOutput = typeof DeleteEnvironmentOutputSchema.infer

export const DeleteEnvironmentInputSchema = type({
  name: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the environment to delete.'),
  ),
})

export type DeleteEnvironmentInput = typeof DeleteEnvironmentInputSchema.infer

export const DeleteEnvironmentAccountConnectionOutputSchema = type({
  'environmentAccountConnection?': type(EnvironmentAccountConnectionSchema).and(
    type('unknown').describe(
      'The detailed data of the environment account connection being deleted.',
    ),
  ),
})

export type DeleteEnvironmentAccountConnectionOutput =
  typeof DeleteEnvironmentAccountConnectionOutputSchema.infer

export const DeleteEnvironmentAccountConnectionInputSchema = type({
  id: type(EnvironmentAccountConnectionIdSchema).and(
    type('unknown').describe('The ID of the environment account connection to delete.'),
  ),
})

export type DeleteEnvironmentAccountConnectionInput =
  typeof DeleteEnvironmentAccountConnectionInputSchema.infer

export const DeleteEnvironmentTemplateOutputSchema = type({
  'environmentTemplate?': type(EnvironmentTemplateSchema).and(
    type('unknown').describe('The detailed data of the environment template being deleted.'),
  ),
})

export type DeleteEnvironmentTemplateOutput = typeof DeleteEnvironmentTemplateOutputSchema.infer

export const DeleteEnvironmentTemplateInputSchema = type({
  name: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the environment template to delete.'),
  ),
})

export type DeleteEnvironmentTemplateInput = typeof DeleteEnvironmentTemplateInputSchema.infer

export const DeleteEnvironmentTemplateVersionOutputSchema = type({
  'environmentTemplateVersion?': type(EnvironmentTemplateVersionSchema).and(
    type('unknown').describe(
      'The detailed data of the environment template version being deleted.',
    ),
  ),
})

export type DeleteEnvironmentTemplateVersionOutput =
  typeof DeleteEnvironmentTemplateVersionOutputSchema.infer

export const DeleteEnvironmentTemplateVersionInputSchema = type({
  majorVersion: type(TemplateVersionPartSchema).and(
    type('unknown').describe('The environment template major version to delete.'),
  ),
  minorVersion: type(TemplateVersionPartSchema).and(
    type('unknown').describe('The environment template minor version to delete.'),
  ),
  templateName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the environment template.'),
  ),
})

export type DeleteEnvironmentTemplateVersionInput =
  typeof DeleteEnvironmentTemplateVersionInputSchema.infer

export const DeleteRepositoryOutputSchema = type({
  'repository?': type(RepositorySchema).and(
    type('unknown').describe(
      "The deleted repository link's detail data that's returned by Proton.",
    ),
  ),
})

export type DeleteRepositoryOutput = typeof DeleteRepositoryOutputSchema.infer

export const DeleteRepositoryInputSchema = type({
  name: type(RepositoryNameSchema).and(type('unknown').describe('The repository name.')),
  provider: type(RepositoryProviderSchema).and(
    type('unknown').describe('The repository provider.'),
  ),
})

export type DeleteRepositoryInput = typeof DeleteRepositoryInputSchema.infer

export const DeleteServiceOutputSchema = type({
  'service?': type(ServiceSchema).and(
    type('unknown').describe('The detailed data of the service being deleted.'),
  ),
})

export type DeleteServiceOutput = typeof DeleteServiceOutputSchema.infer

export const DeleteServiceInputSchema = type({
  name: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the service to delete.'),
  ),
})

export type DeleteServiceInput = typeof DeleteServiceInputSchema.infer

export const DeleteServiceSyncConfigOutputSchema = type({
  'serviceSyncConfig?': type(ServiceSyncConfigSchema).and(
    type('unknown').describe('The detailed data for the service sync config.'),
  ),
})

export type DeleteServiceSyncConfigOutput = typeof DeleteServiceSyncConfigOutputSchema.infer

export const DeleteServiceSyncConfigInputSchema = type({
  serviceName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the service that you want to delete the service sync configuration for.',
    ),
  ),
})

export type DeleteServiceSyncConfigInput = typeof DeleteServiceSyncConfigInputSchema.infer

export const DeleteServiceTemplateOutputSchema = type({
  'serviceTemplate?': type(ServiceTemplateSchema).and(
    type('unknown').describe('The detailed data of the service template being deleted.'),
  ),
})

export type DeleteServiceTemplateOutput = typeof DeleteServiceTemplateOutputSchema.infer

export const DeleteServiceTemplateInputSchema = type({
  name: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the service template to delete.'),
  ),
})

export type DeleteServiceTemplateInput = typeof DeleteServiceTemplateInputSchema.infer

export const DeleteServiceTemplateVersionOutputSchema = type({
  'serviceTemplateVersion?': type(ServiceTemplateVersionSchema).and(
    type('unknown').describe('The detailed data of the service template version being deleted.'),
  ),
})

export type DeleteServiceTemplateVersionOutput =
  typeof DeleteServiceTemplateVersionOutputSchema.infer

export const DeleteServiceTemplateVersionInputSchema = type({
  majorVersion: type(TemplateVersionPartSchema).and(
    type('unknown').describe('The service template major version to delete.'),
  ),
  minorVersion: type(TemplateVersionPartSchema).and(
    type('unknown').describe('The service template minor version to delete.'),
  ),
  templateName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the service template.'),
  ),
})

export type DeleteServiceTemplateVersionInput = typeof DeleteServiceTemplateVersionInputSchema.infer

export const DeleteTemplateSyncConfigOutputSchema = type({
  'templateSyncConfig?': type(TemplateSyncConfigSchema).and(
    type('unknown').describe(
      "The template sync configuration detail data that's returned by Proton.",
    ),
  ),
})

export type DeleteTemplateSyncConfigOutput = typeof DeleteTemplateSyncConfigOutputSchema.infer

export const DeleteTemplateSyncConfigInputSchema = type({
  templateName: type(ResourceNameSchema).and(type('unknown').describe('The template name.')),
  templateType: type(TemplateTypeSchema).and(type('unknown').describe('The template type.')),
})

export type DeleteTemplateSyncConfigInput = typeof DeleteTemplateSyncConfigInputSchema.infer

export const RoleArnOrEmptyStringSchema = type('string')
  .and(
    /(^$)|(^arn:(aws|aws-cn|aws-us-gov):iam::\d{12}:role\/([\w+=,.@-]{1,512}[\/:])*([\w+=,.@-]{1,64})$)/,
  )
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type RoleArnOrEmptyString = typeof RoleArnOrEmptyStringSchema.infer

export const AccountSettingsSchema = type({
  'pipelineCodebuildRoleArn?': type(RoleArnOrEmptyStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the service role that Proton uses for provisioning pipelines. Proton assumes this role for CodeBuild-based provisioning.',
    ),
  ),
  'pipelineProvisioningRepository?': type(RepositoryBranchSchema).and(
    type('unknown').describe(
      'The linked repository for pipeline provisioning. Required if you have environments configured for self-managed provisioning with services that include pipelines. A linked repository is a repository that has been registered with Proton. For more information, see <a>CreateRepository</a>.',
    ),
  ),
  'pipelineServiceRoleArn?': type(RoleArnOrEmptyStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the service role you want to use for provisioning pipelines. Assumed by Proton for Amazon Web Services-managed provisioning, and by customer-owned automation for self-managed provisioning.',
    ),
  ),
}).describe(
  'Proton settings that are used for multiple services in the Amazon Web Services account.',
)

export type AccountSettings = typeof AccountSettingsSchema.infer

export const GetAccountSettingsOutputSchema = type({
  'accountSettings?': type(AccountSettingsSchema).and(
    type('unknown').describe(
      "The Proton pipeline service role detail data that's returned by Proton.",
    ),
  ),
})

export type GetAccountSettingsOutput = typeof GetAccountSettingsOutputSchema.infer

export const GetAccountSettingsInputSchema = type({})

export type GetAccountSettingsInput = typeof GetAccountSettingsInputSchema.infer

export const GetComponentOutputSchema = type({
  'component?': type(ComponentSchema).and(
    type('unknown').describe('The detailed data of the requested component.'),
  ),
})

export type GetComponentOutput = typeof GetComponentOutputSchema.infer

export const GetComponentInputSchema = type({
  name: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the component that you want to get the detailed data for.',
    ),
  ),
})

export type GetComponentInput = typeof GetComponentInputSchema.infer

export const GetEnvironmentOutputSchema = type({
  environment: type(EnvironmentSchema).and(
    type('unknown').describe('The detailed data of the requested environment.'),
  ),
})

export type GetEnvironmentOutput = typeof GetEnvironmentOutputSchema.infer

export const GetEnvironmentInputSchema = type({
  name: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the environment that you want to get the detailed data for.',
    ),
  ),
})

export type GetEnvironmentInput = typeof GetEnvironmentInputSchema.infer

export const GetEnvironmentAccountConnectionOutputSchema = type({
  environmentAccountConnection: type(EnvironmentAccountConnectionSchema).and(
    type('unknown').describe('The detailed data of the requested environment account connection.'),
  ),
})

export type GetEnvironmentAccountConnectionOutput =
  typeof GetEnvironmentAccountConnectionOutputSchema.infer

export const GetEnvironmentAccountConnectionInputSchema = type({
  id: type(EnvironmentAccountConnectionIdSchema).and(
    type('unknown').describe(
      'The ID of the environment account connection that you want to get the detailed data for.',
    ),
  ),
})

export type GetEnvironmentAccountConnectionInput =
  typeof GetEnvironmentAccountConnectionInputSchema.infer

export const GetEnvironmentTemplateOutputSchema = type({
  environmentTemplate: type(EnvironmentTemplateSchema).and(
    type('unknown').describe('The detailed data of the requested environment template.'),
  ),
})

export type GetEnvironmentTemplateOutput = typeof GetEnvironmentTemplateOutputSchema.infer

export const GetEnvironmentTemplateInputSchema = type({
  name: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the environment template that you want to get the detailed data for.',
    ),
  ),
})

export type GetEnvironmentTemplateInput = typeof GetEnvironmentTemplateInputSchema.infer

export const GetEnvironmentTemplateVersionOutputSchema = type({
  environmentTemplateVersion: type(EnvironmentTemplateVersionSchema).and(
    type('unknown').describe('The detailed data of the requested environment template version.'),
  ),
})

export type GetEnvironmentTemplateVersionOutput =
  typeof GetEnvironmentTemplateVersionOutputSchema.infer

export const GetEnvironmentTemplateVersionInputSchema = type({
  majorVersion: type(TemplateVersionPartSchema).and(
    type('unknown').describe(
      'To get environment template major version detail data, include <code>major Version</code>.',
    ),
  ),
  minorVersion: type(TemplateVersionPartSchema).and(
    type('unknown').describe(
      'To get environment template minor version detail data, include <code>minorVersion</code>.',
    ),
  ),
  templateName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the environment template a version of which you want to get detailed data for.',
    ),
  ),
})

export type GetEnvironmentTemplateVersionInput =
  typeof GetEnvironmentTemplateVersionInputSchema.infer

export const GetRepositoryOutputSchema = type({
  repository: type(RepositorySchema).and(
    type('unknown').describe("The repository link's detail data that's returned by Proton."),
  ),
})

export type GetRepositoryOutput = typeof GetRepositoryOutputSchema.infer

export const GetRepositoryInputSchema = type({
  name: type(RepositoryNameSchema).and(
    type('unknown').describe('The repository name, for example <code>myrepos/myrepo</code>.'),
  ),
  provider: type(RepositoryProviderSchema).and(
    type('unknown').describe('The repository provider.'),
  ),
})

export type GetRepositoryInput = typeof GetRepositoryInputSchema.infer

export const RepositorySyncEventSchema = type({
  event: type(StringSchema).and(
    type('unknown').describe('Event detail for a repository sync attempt.'),
  ),
  'externalId?': type(StringSchema).and(
    type('unknown').describe('The external ID of the sync event.'),
  ),
  time: type(TimestampSchema).and(
    type('unknown').describe('The time that the sync event occurred.'),
  ),
  type: type(StringSchema).and(type('unknown').describe('The type of event.')),
}).describe('Repository sync event detail data for a sync attempt.')

export type RepositorySyncEvent = typeof RepositorySyncEventSchema.infer

export const RepositorySyncEventsSchema = type(RepositorySyncEventSchema).array()

export type RepositorySyncEvents = typeof RepositorySyncEventsSchema.infer

export const RepositorySyncStatusSchema = type(
  "'INITIATED' | 'IN_PROGRESS' | 'SUCCEEDED' | 'FAILED' | 'QUEUED'",
)

export type RepositorySyncStatus = typeof RepositorySyncStatusSchema.infer

export const RepositorySyncAttemptSchema = type({
  events: type(RepositorySyncEventsSchema).and(
    type('unknown').describe('Detail data for sync attempt events.'),
  ),
  startedAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the sync attempt started.'),
  ),
  status: type(RepositorySyncStatusSchema).and(
    type('unknown').describe('The sync attempt status.'),
  ),
}).describe('Detail data for a repository sync attempt activated by a push to a repository.')

export type RepositorySyncAttempt = typeof RepositorySyncAttemptSchema.infer

export const GetRepositorySyncStatusOutputSchema = type({
  'latestSync?': type(RepositorySyncAttemptSchema).and(
    type('unknown').describe("The repository sync status detail data that's returned by Proton."),
  ),
})

export type GetRepositorySyncStatusOutput = typeof GetRepositorySyncStatusOutputSchema.infer

export const SyncTypeSchema = type("'TEMPLATE_SYNC' | 'SERVICE_SYNC'")

export type SyncType = typeof SyncTypeSchema.infer

export const GetRepositorySyncStatusInputSchema = type({
  branch: type(GitBranchNameSchema).and(type('unknown').describe('The repository branch.')),
  repositoryName: type(RepositoryNameSchema).and(type('unknown').describe('The repository name.')),
  repositoryProvider: type(RepositoryProviderSchema).and(
    type('unknown').describe('The repository provider.'),
  ),
  syncType: type(SyncTypeSchema).and(type('unknown').describe('The repository sync type.')),
})

export type GetRepositorySyncStatusInput = typeof GetRepositorySyncStatusInputSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const ResourceCountsSummarySchema = type({
  'behindMajor?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of resources of this type in the Amazon Web Services account that need a major template version update.',
    ),
  ),
  'behindMinor?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of resources of this type in the Amazon Web Services account that need a minor template version update.',
    ),
  ),
  'failed?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of resources of this type in the Amazon Web Services account that failed to deploy.',
    ),
  ),
  total: type(IntegerSchema).and(
    type('unknown').describe(
      'The total number of resources of this type in the Amazon Web Services account.',
    ),
  ),
  'upToDate?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of resources of this type in the Amazon Web Services account that are up-to-date with their template.',
    ),
  ),
}).describe('Summary counts of each Proton resource types.')

export type ResourceCountsSummary = typeof ResourceCountsSummarySchema.infer

export const CountsSummarySchema = type({
  'components?': type(ResourceCountsSummarySchema).and(
    type('unknown').describe(
      "<p>The total number of components in the Amazon Web Services account.</p> <p>The semantics of the <code>components</code> field are different from the semantics of results for other infrastructure-provisioning resources. That's because at this time components don't have associated templates, therefore they don't have the concept of staleness. The <code>components</code> object will only contain <code>total</code> and <code>failed</code> members.</p>",
    ),
  ),
  'environmentTemplates?': type(ResourceCountsSummarySchema).and(
    type('unknown').describe(
      'The total number of environment templates in the Amazon Web Services account. The <code>environmentTemplates</code> object will only contain <code>total</code> members.',
    ),
  ),
  'environments?': type(ResourceCountsSummarySchema).and(
    type('unknown').describe(
      'The staleness counts for Proton environments in the Amazon Web Services account. The <code>environments</code> object will only contain <code>total</code> members.',
    ),
  ),
  'pipelines?': type(ResourceCountsSummarySchema).and(
    type('unknown').describe(
      'The staleness counts for Proton pipelines in the Amazon Web Services account.',
    ),
  ),
  'serviceInstances?': type(ResourceCountsSummarySchema).and(
    type('unknown').describe(
      'The staleness counts for Proton service instances in the Amazon Web Services account.',
    ),
  ),
  'serviceTemplates?': type(ResourceCountsSummarySchema).and(
    type('unknown').describe(
      'The total number of service templates in the Amazon Web Services account. The <code>serviceTemplates</code> object will only contain <code>total</code> members.',
    ),
  ),
  'services?': type(ResourceCountsSummarySchema).and(
    type('unknown').describe(
      'The staleness counts for Proton services in the Amazon Web Services account.',
    ),
  ),
}).describe('Summary counts of each Proton resource type.')

export type CountsSummary = typeof CountsSummarySchema.infer

export const GetResourcesSummaryOutputSchema = type({
  counts: type(CountsSummarySchema).and(
    type('unknown').describe('Summary counts of each Proton resource type.'),
  ),
})

export type GetResourcesSummaryOutput = typeof GetResourcesSummaryOutputSchema.infer

export const GetResourcesSummaryInputSchema = type({})

export type GetResourcesSummaryInput = typeof GetResourcesSummaryInputSchema.infer

export const GetServiceOutputSchema = type({
  'service?': type(ServiceSchema).and(
    type('unknown').describe('The detailed data of the requested service.'),
  ),
})

export type GetServiceOutput = typeof GetServiceOutputSchema.infer

export const GetServiceInputSchema = type({
  name: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the service that you want to get the detailed data for.'),
  ),
})

export type GetServiceInput = typeof GetServiceInputSchema.infer

export const GetServiceInstanceOutputSchema = type({
  serviceInstance: type(ServiceInstanceSchema).and(
    type('unknown').describe('The detailed data of the requested service instance.'),
  ),
})

export type GetServiceInstanceOutput = typeof GetServiceInstanceOutputSchema.infer

export const GetServiceInstanceInputSchema = type({
  name: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of a service instance that you want to get the detailed data for.',
    ),
  ),
  serviceName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the service that you want the service instance input for.',
    ),
  ),
})

export type GetServiceInstanceInput = typeof GetServiceInstanceInputSchema.infer

export const SHASchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type SHA = typeof SHASchema.infer

export const RevisionSchema = type({
  branch: type(GitBranchNameSchema).and(type('unknown').describe('The repository branch.')),
  directory: type(StringSchema).and(
    type('unknown').describe(
      'The repository directory changed by a commit and push that activated the sync attempt.',
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(type('unknown').describe('The repository name.')),
  repositoryProvider: type(RepositoryProviderSchema).and(
    type('unknown').describe('The repository provider.'),
  ),
  sha: type(SHASchema).and(
    type('unknown').describe('The secure hash algorithm (SHA) hash for the revision.'),
  ),
}).describe('Revision detail data for a commit and push that activates a sync attempt')

export type Revision = typeof RevisionSchema.infer

export const ResourceSyncEventSchema = type({
  event: type(StringSchema).and(type('unknown').describe('A resource sync event.')),
  'externalId?': type(StringSchema).and(type('unknown').describe('The external ID for the event.')),
  time: type(TimestampSchema).and(type('unknown').describe('The time when the event occurred.')),
  type: type(StringSchema).and(type('unknown').describe('The type of event.')),
}).describe('Detail data for a resource sync event.')

export type ResourceSyncEvent = typeof ResourceSyncEventSchema.infer

export const ResourceSyncEventsSchema = type(ResourceSyncEventSchema).array()

export type ResourceSyncEvents = typeof ResourceSyncEventsSchema.infer

export const ResourceSyncStatusSchema = type("'INITIATED' | 'IN_PROGRESS' | 'SUCCEEDED' | 'FAILED'")

export type ResourceSyncStatus = typeof ResourceSyncStatusSchema.infer

export const ResourceSyncAttemptSchema = type({
  events: type(ResourceSyncEventsSchema).and(
    type('unknown').describe('An array of events with detail data.'),
  ),
  initialRevision: type(RevisionSchema).and(
    type('unknown').describe('Detail data for the initial repository commit, path and push.'),
  ),
  startedAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the sync attempt started.'),
  ),
  status: type(ResourceSyncStatusSchema).and(
    type('unknown').describe('The status of the sync attempt.'),
  ),
  target: type(StringSchema).and(type('unknown').describe('The resource that is synced to.')),
  targetRevision: type(RevisionSchema).and(
    type('unknown').describe('Detail data for the target revision.'),
  ),
}).describe('Detail data for a resource sync attempt activated by a push to a repository.')

export type ResourceSyncAttempt = typeof ResourceSyncAttemptSchema.infer

export const GetServiceInstanceSyncStatusOutputSchema = type({
  'desiredState?': type(RevisionSchema).and(
    type('unknown').describe("The service instance sync desired state that's returned by Proton"),
  ),
  'latestSuccessfulSync?': type(ResourceSyncAttemptSchema).and(
    type('unknown').describe(
      'The detailed data of the latest successful sync with the service instance.',
    ),
  ),
  'latestSync?': type(ResourceSyncAttemptSchema).and(
    type('unknown').describe('The detailed data of the latest sync with the service instance.'),
  ),
})

export type GetServiceInstanceSyncStatusOutput =
  typeof GetServiceInstanceSyncStatusOutputSchema.infer

export const GetServiceInstanceSyncStatusInputSchema = type({
  serviceInstanceName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the service instance that you want the sync status input for.',
    ),
  ),
  serviceName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the service that the service instance belongs to.'),
  ),
})

export type GetServiceInstanceSyncStatusInput = typeof GetServiceInstanceSyncStatusInputSchema.infer

export const SyncBlockerContextSchema = type({
  key: type(StringSchema).and(type('unknown').describe('The key for the sync blocker context.')),
  value: type(StringSchema).and(type('unknown').describe('The value of the sync blocker context.')),
}).describe('Detailed data of the context of the sync blocker.')

export type SyncBlockerContext = typeof SyncBlockerContextSchema.infer

export const SyncBlockerContextsSchema = type(SyncBlockerContextSchema).array()

export type SyncBlockerContexts = typeof SyncBlockerContextsSchema.infer

export const BlockerStatusSchema = type("'ACTIVE' | 'RESOLVED'")

export type BlockerStatus = typeof BlockerStatusSchema.infer

export const BlockerTypeSchema = type("'AUTOMATED'")

export type BlockerType = typeof BlockerTypeSchema.infer

export const SyncBlockerSchema = type({
  'contexts?': type(SyncBlockerContextsSchema).and(
    type('unknown').describe('The contexts for the sync blocker.'),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the sync blocker was created.'),
  ),
  createdReason: type(StringSchema).and(
    type('unknown').describe('The reason why the sync blocker was created.'),
  ),
  id: type(StringSchema).and(type('unknown').describe('The ID of the sync blocker.')),
  'resolvedAt?': type(TimestampSchema).and(
    type('unknown').describe('The time the sync blocker was resolved.'),
  ),
  'resolvedReason?': type(StringSchema).and(
    type('unknown').describe('The reason the sync blocker was resolved.'),
  ),
  status: type(BlockerStatusSchema).and(
    type('unknown').describe('The status of the sync blocker.'),
  ),
  type: type(BlockerTypeSchema).and(type('unknown').describe('The type of the sync blocker.')),
}).describe('Detailed data of the sync blocker.')

export type SyncBlocker = typeof SyncBlockerSchema.infer

export const LatestSyncBlockersSchema = type(SyncBlockerSchema).array()

export type LatestSyncBlockers = typeof LatestSyncBlockersSchema.infer

export const ServiceSyncBlockerSummarySchema = type({
  'latestBlockers?': type(LatestSyncBlockersSchema).and(
    type('unknown').describe('The latest active blockers for the synced service.'),
  ),
  'serviceInstanceName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the service instance that you want sync your service configuration with.',
    ),
  ),
  serviceName: type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the service that you want to get the sync blocker summary for. If given a service instance name and a service name, it will return the blockers only applying to the instance that is blocked.</p> <p>If given only a service name, it will return the blockers that apply to all of the instances. In order to get the blockers for a single instance, you will need to make two distinct calls, one to get the sync blocker summary for the service and the other to get the sync blocker for the service instance.</p>',
    ),
  ),
}).describe(
  '<p>If a service instance is manually updated, Proton wants to prevent accidentally overriding a manual change.</p> <p>A blocker is created because of the manual update or deletion of a service instance. The summary describes the blocker as being active or resolved.</p>',
)

export type ServiceSyncBlockerSummary = typeof ServiceSyncBlockerSummarySchema.infer

export const GetServiceSyncBlockerSummaryOutputSchema = type({
  'serviceSyncBlockerSummary?': type(ServiceSyncBlockerSummarySchema).and(
    type('unknown').describe('The detailed data of the requested service sync blocker summary.'),
  ),
})

export type GetServiceSyncBlockerSummaryOutput =
  typeof GetServiceSyncBlockerSummaryOutputSchema.infer

export const GetServiceSyncBlockerSummaryInputSchema = type({
  'serviceInstanceName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the service instance that you want to get the service sync blocker summary for. If given bothe the instance name and the service name, only the instance is blocked.',
    ),
  ),
  serviceName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the service that you want to get the service sync blocker summary for. If given only the service name, all instances are blocked.',
    ),
  ),
})

export type GetServiceSyncBlockerSummaryInput = typeof GetServiceSyncBlockerSummaryInputSchema.infer

export const GetServiceSyncConfigOutputSchema = type({
  'serviceSyncConfig?': type(ServiceSyncConfigSchema).and(
    type('unknown').describe('The detailed data of the requested service sync configuration.'),
  ),
})

export type GetServiceSyncConfigOutput = typeof GetServiceSyncConfigOutputSchema.infer

export const GetServiceSyncConfigInputSchema = type({
  serviceName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the service that you want to get the service sync configuration for.',
    ),
  ),
})

export type GetServiceSyncConfigInput = typeof GetServiceSyncConfigInputSchema.infer

export const GetServiceTemplateOutputSchema = type({
  serviceTemplate: type(ServiceTemplateSchema).and(
    type('unknown').describe('The detailed data of the requested service template.'),
  ),
})

export type GetServiceTemplateOutput = typeof GetServiceTemplateOutputSchema.infer

export const GetServiceTemplateInputSchema = type({
  name: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the service template that you want to get detailed data for.',
    ),
  ),
})

export type GetServiceTemplateInput = typeof GetServiceTemplateInputSchema.infer

export const GetServiceTemplateVersionOutputSchema = type({
  serviceTemplateVersion: type(ServiceTemplateVersionSchema).and(
    type('unknown').describe('The detailed data of the requested service template version.'),
  ),
})

export type GetServiceTemplateVersionOutput = typeof GetServiceTemplateVersionOutputSchema.infer

export const GetServiceTemplateVersionInputSchema = type({
  majorVersion: type(TemplateVersionPartSchema).and(
    type('unknown').describe(
      'To get service template major version detail data, include <code>major Version</code>.',
    ),
  ),
  minorVersion: type(TemplateVersionPartSchema).and(
    type('unknown').describe(
      'To get service template minor version detail data, include <code>minorVersion</code>.',
    ),
  ),
  templateName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the service template a version of which you want to get detailed data for.',
    ),
  ),
})

export type GetServiceTemplateVersionInput = typeof GetServiceTemplateVersionInputSchema.infer

export const GetTemplateSyncConfigOutputSchema = type({
  'templateSyncConfig?': type(TemplateSyncConfigSchema).and(
    type('unknown').describe(
      "The template sync configuration detail data that's returned by Proton.",
    ),
  ),
})

export type GetTemplateSyncConfigOutput = typeof GetTemplateSyncConfigOutputSchema.infer

export const GetTemplateSyncConfigInputSchema = type({
  templateName: type(ResourceNameSchema).and(type('unknown').describe('The template name.')),
  templateType: type(TemplateTypeSchema).and(type('unknown').describe('The template type.')),
})

export type GetTemplateSyncConfigInput = typeof GetTemplateSyncConfigInputSchema.infer

export const GetTemplateSyncStatusOutputSchema = type({
  'desiredState?': type(RevisionSchema).and(
    type('unknown').describe("The template sync desired state that's returned by Proton."),
  ),
  'latestSuccessfulSync?': type(ResourceSyncAttemptSchema).and(
    type('unknown').describe("The details of the last successful sync that's returned by Proton."),
  ),
  'latestSync?': type(ResourceSyncAttemptSchema).and(
    type('unknown').describe("The details of the last sync that's returned by Proton."),
  ),
})

export type GetTemplateSyncStatusOutput = typeof GetTemplateSyncStatusOutputSchema.infer

export const GetTemplateSyncStatusInputSchema = type({
  templateName: type(ResourceNameSchema).and(type('unknown').describe('The template name.')),
  templateType: type(TemplateTypeSchema).and(type('unknown').describe('The template type.')),
  templateVersion: type(TemplateVersionPartSchema).and(
    type('unknown').describe('The template major version.'),
  ),
})

export type GetTemplateSyncStatusInput = typeof GetTemplateSyncStatusInputSchema.infer

export const EmptyNextTokenSchema = type('string').narrow(
  (data, ctx) => [...data].length === 0 || ctx.mustBe('exactly 0 characters'),
)

export type EmptyNextToken = typeof EmptyNextTokenSchema.infer

export const OutputKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type OutputKey = typeof OutputKeySchema.infer

export const OutputValueStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type OutputValueString = typeof OutputValueStringSchema.infer

export const OutputSchema = type({
  'key?': type(OutputKeySchema).and(type('unknown').describe('The output key.')),
  'valueString?': type(OutputValueStringSchema).and(type('unknown').describe('The output value.')),
}).describe('An infrastructure as code defined resource output.')

export type Output = typeof OutputSchema.infer

export const OutputsListSchema = type(OutputSchema).array()

export type OutputsList = typeof OutputsListSchema.infer

export const ListComponentOutputsOutputSchema = type({
  'nextToken?': type(EmptyNextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates the location of the next output in the array of outputs, after the list of outputs that was previously requested.',
    ),
  ),
  outputs: type(OutputsListSchema).and(
    type('unknown').describe('An array of component Infrastructure as Code (IaC) outputs.'),
  ),
})

export type ListComponentOutputsOutput = typeof ListComponentOutputsOutputSchema.infer

export const ListComponentOutputsInputSchema = type({
  componentName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the component whose outputs you want.'),
  ),
  'nextToken?': type(EmptyNextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates the location of the next output in the array of outputs, after the list of outputs that was previously requested.',
    ),
  ),
})

export type ListComponentOutputsInput = typeof ListComponentOutputsInputSchema.infer

export const ProvisionedResourceIdentifierSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type ProvisionedResourceIdentifier = typeof ProvisionedResourceIdentifierSchema.infer

export const ProvisionedResourceNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type ProvisionedResourceName = typeof ProvisionedResourceNameSchema.infer

export const ProvisionedResourceEngineSchema = type("'CLOUDFORMATION' | 'TERRAFORM'").describe(
  'List of provisioning engines',
)

export type ProvisionedResourceEngine = typeof ProvisionedResourceEngineSchema.infer

export const ProvisionedResourceSchema = type({
  'identifier?': type(ProvisionedResourceIdentifierSchema).and(
    type('unknown').describe('The provisioned resource identifier.'),
  ),
  'name?': type(ProvisionedResourceNameSchema).and(
    type('unknown').describe('The provisioned resource name.'),
  ),
  'provisioningEngine?': type(ProvisionedResourceEngineSchema).and(
    type('unknown').describe(
      '<p>The resource provisioning engine. At this time, <code>CLOUDFORMATION</code> can be used for Amazon Web Services-managed provisioning, and <code>TERRAFORM</code> can be used for self-managed provisioning.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-works-prov-methods.html#ag-works-prov-methods-self">Self-managed provisioning</a> in the <i>Proton User Guide</i>.</p>',
    ),
  ),
}).describe('Detail data for a provisioned resource.')

export type ProvisionedResource = typeof ProvisionedResourceSchema.infer

export const ProvisionedResourceListSchema = type(ProvisionedResourceSchema).array()

export type ProvisionedResourceList = typeof ProvisionedResourceListSchema.infer

export const ListComponentProvisionedResourcesOutputSchema = type({
  'nextToken?': type(EmptyNextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates the location of the next provisioned resource in the array of provisioned resources, after the current requested list of provisioned resources.',
    ),
  ),
  provisionedResources: type(ProvisionedResourceListSchema).and(
    type('unknown').describe('An array of provisioned resources for a component.'),
  ),
})

export type ListComponentProvisionedResourcesOutput =
  typeof ListComponentProvisionedResourcesOutputSchema.infer

export const ListComponentProvisionedResourcesInputSchema = type({
  componentName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the component whose provisioned resources you want.'),
  ),
  'nextToken?': type(EmptyNextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates the location of the next provisioned resource in the array of provisioned resources, after the list of provisioned resources that was previously requested.',
    ),
  ),
})

export type ListComponentProvisionedResourcesInput =
  typeof ListComponentProvisionedResourcesInputSchema.infer

export const ComponentSummarySchema = type({
  arn: type(ComponentArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the component.'),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the component was created.'),
  ),
  deploymentStatus: type(DeploymentStatusSchema).and(
    type('unknown').describe('The component deployment status.'),
  ),
  'deploymentStatusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe('The message associated with the component deployment status.'),
  ),
  environmentName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the Proton environment that this component is associated with.',
    ),
  ),
  'lastDeploymentAttemptedAt?': type(TimestampSchema).and(
    type('unknown').describe('The time when a deployment of the component was last attempted.'),
  ),
  'lastDeploymentSucceededAt?': type(TimestampSchema).and(
    type('unknown').describe('The time when the component was last deployed successfully.'),
  ),
  lastModifiedAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the component was last modified.'),
  ),
  name: type(ResourceNameSchema).and(type('unknown').describe('The name of the component.')),
  'serviceInstanceName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the service instance that this component is attached to. Provided when a component is attached to a service instance.',
    ),
  ),
  'serviceName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the service that <code>serviceInstanceName</code> is associated with. Provided when a component is attached to a service instance.',
    ),
  ),
}).describe(
  '<p>Summary data of an Proton component resource.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
)

export type ComponentSummary = typeof ComponentSummarySchema.infer

export const ComponentSummaryListSchema = type(ComponentSummarySchema).array()

export type ComponentSummaryList = typeof ComponentSummaryListSchema.infer

export const NextTokenSchema = type('string').and(/^[A-Za-z0-9+=\/]+$/)

export type NextToken = typeof NextTokenSchema.infer

export const ListComponentsOutputSchema = type({
  components: type(ComponentSummaryListSchema).and(
    type('unknown').describe('An array of components with summary data.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates the location of the next component in the array of components, after the current requested list of components.',
    ),
  ),
})

export type ListComponentsOutput = typeof ListComponentsOutputSchema.infer

export const MaxPageResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxPageResults = typeof MaxPageResultsSchema.infer

export const ListComponentsInputSchema = type({
  'environmentName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of an environment for result list filtering. Proton returns components associated with the environment or attached to service instances running in it.',
    ),
  ),
  'maxResults?': type(MaxPageResultsSchema).and(
    type('unknown').describe('The maximum number of components to list.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates the location of the next component in the array of components, after the list of components that was previously requested.',
    ),
  ),
  'serviceInstanceName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of a service instance for result list filtering. Proton returns the component attached to the service instance, if any.',
    ),
  ),
  'serviceName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of a service for result list filtering. Proton returns components attached to service instances of the service.',
    ),
  ),
})

export type ListComponentsInput = typeof ListComponentsInputSchema.infer

export const EnvironmentAccountConnectionSummarySchema = type({
  arn: type(EnvironmentAccountConnectionArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the environment account connection.',
    ),
  ),
  'componentRoleArn?': type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the IAM service role that Proton uses when provisioning directly defined components in the associated environment account. It determines the scope of infrastructure that a component can provision in the account.</p> <p>The environment account connection must have a <code>componentRoleArn</code> to allow directly defined components to be associated with any environments running in the account.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
    ),
  ),
  environmentAccountId: type(AwsAccountIdSchema).and(
    type('unknown').describe(
      "The ID of the environment account that's connected to the environment account connection.",
    ),
  ),
  environmentName: type(ResourceNameSchema).and(
    type('unknown').describe(
      "The name of the environment that's associated with the environment account connection.",
    ),
  ),
  id: type(EnvironmentAccountConnectionIdSchema).and(
    type('unknown').describe('The ID of the environment account connection.'),
  ),
  lastModifiedAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the environment account connection was last modified.'),
  ),
  managementAccountId: type(AwsAccountIdSchema).and(
    type('unknown').describe(
      "The ID of the management account that's connected to the environment account connection.",
    ),
  ),
  requestedAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the environment account connection request was made.'),
  ),
  roleArn: type(ArnSchema).and(
    type('unknown').describe(
      "The IAM service role that's associated with the environment account connection.",
    ),
  ),
  status: type(EnvironmentAccountConnectionStatusSchema).and(
    type('unknown').describe('The status of the environment account connection.'),
  ),
}).describe('Summary data of an Proton environment account connection resource.')

export type EnvironmentAccountConnectionSummary =
  typeof EnvironmentAccountConnectionSummarySchema.infer

export const EnvironmentAccountConnectionSummaryListSchema = type(
  EnvironmentAccountConnectionSummarySchema,
).array()

export type EnvironmentAccountConnectionSummaryList =
  typeof EnvironmentAccountConnectionSummaryListSchema.infer

export const ListEnvironmentAccountConnectionsOutputSchema = type({
  environmentAccountConnections: type(EnvironmentAccountConnectionSummaryListSchema).and(
    type('unknown').describe(
      "An array of environment account connections with details that's returned by Proton. ",
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates the location of the next environment account connection in the array of environment account connections, after the current requested list of environment account connections.',
    ),
  ),
})

export type ListEnvironmentAccountConnectionsOutput =
  typeof ListEnvironmentAccountConnectionsOutputSchema.infer

export const EnvironmentAccountConnectionRequesterAccountTypeSchema = type(
  "'MANAGEMENT_ACCOUNT' | 'ENVIRONMENT_ACCOUNT'",
)

export type EnvironmentAccountConnectionRequesterAccountType =
  typeof EnvironmentAccountConnectionRequesterAccountTypeSchema.infer

export const EnvironmentAccountConnectionStatusListSchema = type(
  EnvironmentAccountConnectionStatusSchema,
).array()

export type EnvironmentAccountConnectionStatusList =
  typeof EnvironmentAccountConnectionStatusListSchema.infer

export const ListEnvironmentAccountConnectionsInputSchema = type({
  'environmentName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "The environment name that's associated with each listed environment account connection.",
    ),
  ),
  'maxResults?': type(MaxPageResultsSchema).and(
    type('unknown').describe('The maximum number of environment account connections to list.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates the location of the next environment account connection in the array of environment account connections, after the list of environment account connections that was previously requested.',
    ),
  ),
  requestedBy: type(EnvironmentAccountConnectionRequesterAccountTypeSchema).and(
    type('unknown').describe(
      'The type of account making the <code>ListEnvironmentAccountConnections</code> request.',
    ),
  ),
  'statuses?': type(EnvironmentAccountConnectionStatusListSchema).and(
    type('unknown').describe('The status details for each listed environment account connection.'),
  ),
})

export type ListEnvironmentAccountConnectionsInput =
  typeof ListEnvironmentAccountConnectionsInputSchema.infer

export const ListEnvironmentOutputsOutputSchema = type({
  'nextToken?': type(EmptyNextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates the location of the next environment output in the array of environment outputs, after the current requested list of environment outputs.',
    ),
  ),
  outputs: type(OutputsListSchema).and(
    type('unknown').describe('An array of environment outputs with detail data.'),
  ),
})

export type ListEnvironmentOutputsOutput = typeof ListEnvironmentOutputsOutputSchema.infer

export const ListEnvironmentOutputsInputSchema = type({
  environmentName: type(ResourceNameSchema).and(type('unknown').describe('The environment name.')),
  'nextToken?': type(EmptyNextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates the location of the next environment output in the array of environment outputs, after the list of environment outputs that was previously requested.',
    ),
  ),
})

export type ListEnvironmentOutputsInput = typeof ListEnvironmentOutputsInputSchema.infer

export const ListEnvironmentProvisionedResourcesOutputSchema = type({
  'nextToken?': type(EmptyNextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates the location of the next environment provisioned resource in the array of provisioned resources, after the current requested list of environment provisioned resources.',
    ),
  ),
  provisionedResources: type(ProvisionedResourceListSchema).and(
    type('unknown').describe('An array of environment provisioned resources.'),
  ),
})

export type ListEnvironmentProvisionedResourcesOutput =
  typeof ListEnvironmentProvisionedResourcesOutputSchema.infer

export const ListEnvironmentProvisionedResourcesInputSchema = type({
  environmentName: type(ResourceNameSchema).and(type('unknown').describe('The environment name.')),
  'nextToken?': type(EmptyNextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates the location of the next environment provisioned resource in the array of environment provisioned resources, after the list of environment provisioned resources that was previously requested.',
    ),
  ),
})

export type ListEnvironmentProvisionedResourcesInput =
  typeof ListEnvironmentProvisionedResourcesInputSchema.infer

export const EnvironmentTemplateVersionSummarySchema = type({
  arn: type(EnvironmentTemplateVersionArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the version of an environment template.',
    ),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the version of an environment template was created.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the version of an environment template.'),
  ),
  lastModifiedAt: type(TimestampSchema).and(
    type('unknown').describe(
      'The time when the version of an environment template was last modified.',
    ),
  ),
  majorVersion: type(TemplateVersionPartSchema).and(
    type('unknown').describe(
      "The latest major version that's associated with the version of an environment template.",
    ),
  ),
  minorVersion: type(TemplateVersionPartSchema).and(
    type('unknown').describe('The version of an environment template.'),
  ),
  'recommendedMinorVersion?': type(TemplateVersionPartSchema).and(
    type('unknown').describe('The recommended minor version of the environment template.'),
  ),
  status: type(TemplateVersionStatusSchema).and(
    type('unknown').describe('The status of the version of an environment template.'),
  ),
  'statusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe('The status message of the version of an environment template.'),
  ),
  templateName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the environment template.'),
  ),
}).describe('A summary of the version of an environment template detail data.')

export type EnvironmentTemplateVersionSummary = typeof EnvironmentTemplateVersionSummarySchema.infer

export const EnvironmentTemplateVersionSummaryListSchema = type(
  EnvironmentTemplateVersionSummarySchema,
).array()

export type EnvironmentTemplateVersionSummaryList =
  typeof EnvironmentTemplateVersionSummaryListSchema.infer

export const ListEnvironmentTemplateVersionsOutputSchema = type({
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates the location of the next major or minor version in the array of major or minor versions of an environment template, after the list of major or minor versions that was previously requested.',
    ),
  ),
  templateVersions: type(EnvironmentTemplateVersionSummaryListSchema).and(
    type('unknown').describe(
      'An array of major or minor versions of an environment template detail data.',
    ),
  ),
})

export type ListEnvironmentTemplateVersionsOutput =
  typeof ListEnvironmentTemplateVersionsOutputSchema.infer

export const ListEnvironmentTemplateVersionsInputSchema = type({
  'majorVersion?': type(TemplateVersionPartSchema).and(
    type('unknown').describe(
      '<p>To view a list of minor of versions under a major version of an environment template, include <code>major Version</code>.</p> <p>To view a list of major versions of an environment template, <i>exclude</i> <code>major Version</code>.</p>',
    ),
  ),
  'maxResults?': type(MaxPageResultsSchema).and(
    type('unknown').describe(
      'The maximum number of major or minor versions of an environment template to list.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates the location of the next major or minor version in the array of major or minor versions of an environment template, after the list of major or minor versions that was previously requested.',
    ),
  ),
  templateName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the environment template.'),
  ),
})

export type ListEnvironmentTemplateVersionsInput =
  typeof ListEnvironmentTemplateVersionsInputSchema.infer

export const EnvironmentTemplateSummarySchema = type({
  arn: type(EnvironmentTemplateArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the environment template.'),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the environment template was created.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the environment template.'),
  ),
  'displayName?': type(DisplayNameSchema).and(
    type('unknown').describe(
      'The name of the environment template as displayed in the developer interface.',
    ),
  ),
  lastModifiedAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the environment template was last modified.'),
  ),
  name: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the environment template.'),
  ),
  'provisioning?': type(ProvisioningSchema).and(
    type('unknown').describe(
      'When included, indicates that the environment template is for customer provisioned and managed infrastructure.',
    ),
  ),
  'recommendedVersion?': type(FullTemplateVersionNumberSchema).and(
    type('unknown').describe('The recommended version of the environment template.'),
  ),
}).describe('The environment template data.')

export type EnvironmentTemplateSummary = typeof EnvironmentTemplateSummarySchema.infer

export const EnvironmentTemplateSummaryListSchema = type(EnvironmentTemplateSummarySchema).array()

export type EnvironmentTemplateSummaryList = typeof EnvironmentTemplateSummaryListSchema.infer

export const ListEnvironmentTemplatesOutputSchema = type({
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates the location of the next environment template in the array of environment templates, after the current requested list of environment templates.',
    ),
  ),
  templates: type(EnvironmentTemplateSummaryListSchema).and(
    type('unknown').describe('An array of environment templates with detail data.'),
  ),
})

export type ListEnvironmentTemplatesOutput = typeof ListEnvironmentTemplatesOutputSchema.infer

export const ListEnvironmentTemplatesInputSchema = type({
  'maxResults?': type(MaxPageResultsSchema).and(
    type('unknown').describe('The maximum number of environment templates to list.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates the location of the next environment template in the array of environment templates, after the list of environment templates that was previously requested.',
    ),
  ),
})

export type ListEnvironmentTemplatesInput = typeof ListEnvironmentTemplatesInputSchema.infer

export const EnvironmentSummarySchema = type({
  arn: type(EnvironmentArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the environment.'),
  ),
  'componentRoleArn?': type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the IAM service role that Proton uses when provisioning directly defined components in this environment. It determines the scope of infrastructure that a component can provision.</p> <p>The environment must have a <code>componentRoleArn</code> to allow directly defined components to be associated with the environment.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
    ),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the environment was created.'),
  ),
  deploymentStatus: type(DeploymentStatusSchema).and(
    type('unknown').describe('The environment deployment status.'),
  ),
  'deploymentStatusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe('An environment deployment status message.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the environment.'),
  ),
  'environmentAccountConnectionId?': type(EnvironmentAccountConnectionIdSchema).and(
    type('unknown').describe(
      'The ID of the environment account connection that the environment is associated with.',
    ),
  ),
  'environmentAccountId?': type(AwsAccountIdSchema).and(
    type('unknown').describe(
      'The ID of the environment account that the environment infrastructure resources are provisioned in.',
    ),
  ),
  lastDeploymentAttemptedAt: type(TimestampSchema).and(
    type('unknown').describe('The time when a deployment of the environment was last attempted.'),
  ),
  lastDeploymentSucceededAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the environment was last deployed successfully.'),
  ),
  name: type(ResourceNameSchema).and(type('unknown').describe('The name of the environment.')),
  'protonServiceRoleArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Proton service role that allows Proton to make calls to other services on your behalf.',
    ),
  ),
  'provisioning?': type(ProvisioningSchema).and(
    type('unknown').describe(
      'When included, indicates that the environment template is for customer provisioned and managed infrastructure.',
    ),
  ),
  templateMajorVersion: type(TemplateVersionPartSchema).and(
    type('unknown').describe('The major version of the environment template.'),
  ),
  templateMinorVersion: type(TemplateVersionPartSchema).and(
    type('unknown').describe('The minor version of the environment template.'),
  ),
  templateName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the environment template.'),
  ),
}).describe(
  'Summary data of an Proton environment resource. An Proton environment is a set of resources shared across Proton services.',
)

export type EnvironmentSummary = typeof EnvironmentSummarySchema.infer

export const EnvironmentSummaryListSchema = type(EnvironmentSummarySchema).array()

export type EnvironmentSummaryList = typeof EnvironmentSummaryListSchema.infer

export const ListEnvironmentsOutputSchema = type({
  environments: type(EnvironmentSummaryListSchema).and(
    type('unknown').describe('An array of environment detail data summaries.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates the location of the next environment in the array of environments, after the current requested list of environments.',
    ),
  ),
})

export type ListEnvironmentsOutput = typeof ListEnvironmentsOutputSchema.infer

export const EnvironmentTemplateFilterSchema = type({
  majorVersion: type(TemplateVersionPartSchema).and(
    type('unknown').describe(
      'Include <code>majorVersion</code> to filter search for a major version.',
    ),
  ),
  templateName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'Include <code>templateName</code> to filter search for a template name.',
    ),
  ),
}).describe('A search filter for environment templates.')

export type EnvironmentTemplateFilter = typeof EnvironmentTemplateFilterSchema.infer

export const EnvironmentTemplateFilterListSchema = type(EnvironmentTemplateFilterSchema).array()

export type EnvironmentTemplateFilterList = typeof EnvironmentTemplateFilterListSchema.infer

export const ListEnvironmentsInputSchema = type({
  'environmentTemplates?': type(EnvironmentTemplateFilterListSchema).and(
    type('unknown').describe('An array of the versions of the environment template.'),
  ),
  'maxResults?': type(MaxPageResultsSchema).and(
    type('unknown').describe('The maximum number of environments to list.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates the location of the next environment in the array of environments, after the list of environments that was previously requested.',
    ),
  ),
})

export type ListEnvironmentsInput = typeof ListEnvironmentsInputSchema.infer

export const RepositorySummarySchema = type({
  arn: type(RepositoryArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the linked repository.'),
  ),
  connectionArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the of your connection that connects Proton to your repository.',
    ),
  ),
  name: type(RepositoryNameSchema).and(type('unknown').describe('The repository name.')),
  provider: type(RepositoryProviderSchema).and(
    type('unknown').describe('The repository provider.'),
  ),
}).describe(
  'Summary data of a linked repository—a repository that has been registered with Proton.',
)

export type RepositorySummary = typeof RepositorySummarySchema.infer

export const RepositorySummaryListSchema = type(RepositorySummarySchema).array()

export type RepositorySummaryList = typeof RepositorySummaryListSchema.infer

export const ListRepositoriesOutputSchema = type({
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates the location of the next repository in the array of repositories, after the current requested list of repositories. ',
    ),
  ),
  repositories: type(RepositorySummaryListSchema).and(
    type('unknown').describe('An array of repository links.'),
  ),
})

export type ListRepositoriesOutput = typeof ListRepositoriesOutputSchema.infer

export const ListRepositoriesInputSchema = type({
  'maxResults?': type(MaxPageResultsSchema).and(
    type('unknown').describe('The maximum number of repositories to list.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates the location of the next repository in the array of repositories, after the list of repositories previously requested.',
    ),
  ),
})

export type ListRepositoriesInput = typeof ListRepositoriesInputSchema.infer

export const RepositorySyncDefinitionSchema = type({
  branch: type(GitBranchNameSchema).and(type('unknown').describe('The repository branch.')),
  directory: type(StringSchema).and(type('unknown').describe('The directory in the repository.')),
  parent: type(StringSchema).and(type('unknown').describe('The resource that is synced from.')),
  target: type(StringSchema).and(type('unknown').describe('The resource that is synced to.')),
}).describe('A repository sync definition.')

export type RepositorySyncDefinition = typeof RepositorySyncDefinitionSchema.infer

export const RepositorySyncDefinitionListSchema = type(RepositorySyncDefinitionSchema).array()

export type RepositorySyncDefinitionList = typeof RepositorySyncDefinitionListSchema.infer

export const ListRepositorySyncDefinitionsOutputSchema = type({
  'nextToken?': type(EmptyNextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates the location of the next repository sync definition in the array of repository sync definitions, after the current requested list of repository sync definitions.',
    ),
  ),
  syncDefinitions: type(RepositorySyncDefinitionListSchema).and(
    type('unknown').describe('An array of repository sync definitions.'),
  ),
})

export type ListRepositorySyncDefinitionsOutput =
  typeof ListRepositorySyncDefinitionsOutputSchema.infer

export const ListRepositorySyncDefinitionsInputSchema = type({
  'nextToken?': type(EmptyNextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates the location of the next repository sync definition in the array of repository sync definitions, after the list of repository sync definitions previously requested.',
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(type('unknown').describe('The repository name.')),
  repositoryProvider: type(RepositoryProviderSchema).and(
    type('unknown').describe('The repository provider.'),
  ),
  syncType: type(SyncTypeSchema).and(
    type('unknown').describe(
      'The sync type. The only supported value is <code>TEMPLATE_SYNC</code>.',
    ),
  ),
})

export type ListRepositorySyncDefinitionsInput =
  typeof ListRepositorySyncDefinitionsInputSchema.infer

export const ListServiceInstanceOutputsOutputSchema = type({
  'nextToken?': type(EmptyNextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates the location of the next output in the array of outputs, after the current requested list of outputs.',
    ),
  ),
  outputs: type(OutputsListSchema).and(
    type('unknown').describe('An array of service instance Infrastructure as Code (IaC) outputs.'),
  ),
})

export type ListServiceInstanceOutputsOutput = typeof ListServiceInstanceOutputsOutputSchema.infer

export const ListServiceInstanceOutputsInputSchema = type({
  'nextToken?': type(EmptyNextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates the location of the next output in the array of outputs, after the list of outputs that was previously requested.',
    ),
  ),
  serviceInstanceName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the service instance whose outputs you want.'),
  ),
  serviceName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the service that <code>serviceInstanceName</code> is associated to.',
    ),
  ),
})

export type ListServiceInstanceOutputsInput = typeof ListServiceInstanceOutputsInputSchema.infer

export const ListServiceInstanceProvisionedResourcesOutputSchema = type({
  'nextToken?': type(EmptyNextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates the location of the next provisioned resource in the array of provisioned resources, after the current requested list of provisioned resources.',
    ),
  ),
  provisionedResources: type(ProvisionedResourceListSchema).and(
    type('unknown').describe('An array of provisioned resources for a service instance.'),
  ),
})

export type ListServiceInstanceProvisionedResourcesOutput =
  typeof ListServiceInstanceProvisionedResourcesOutputSchema.infer

export const ListServiceInstanceProvisionedResourcesInputSchema = type({
  'nextToken?': type(EmptyNextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates the location of the next provisioned resource in the array of provisioned resources, after the list of provisioned resources that was previously requested.',
    ),
  ),
  serviceInstanceName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the service instance whose provisioned resources you want.',
    ),
  ),
  serviceName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the service that <code>serviceInstanceName</code> is associated to.',
    ),
  ),
})

export type ListServiceInstanceProvisionedResourcesInput =
  typeof ListServiceInstanceProvisionedResourcesInputSchema.infer

export const ServiceInstanceSummarySchema = type({
  arn: type(ServiceInstanceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the service instance.'),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the service instance was created.'),
  ),
  deploymentStatus: type(DeploymentStatusSchema).and(
    type('unknown').describe('The service instance deployment status.'),
  ),
  'deploymentStatusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe('A service instance deployment status message.'),
  ),
  environmentName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the environment that the service instance was deployed into.',
    ),
  ),
  lastDeploymentAttemptedAt: type(TimestampSchema).and(
    type('unknown').describe('The time when a deployment of the service was last attempted.'),
  ),
  lastDeploymentSucceededAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the service was last deployed successfully.'),
  ),
  name: type(ResourceNameSchema).and(type('unknown').describe('The name of the service instance.')),
  serviceName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the service that the service instance belongs to.'),
  ),
  templateMajorVersion: type(TemplateVersionPartSchema).and(
    type('unknown').describe('The service instance template major version.'),
  ),
  templateMinorVersion: type(TemplateVersionPartSchema).and(
    type('unknown').describe('The service instance template minor version.'),
  ),
  templateName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the service template.'),
  ),
}).describe('Summary data of an Proton service instance resource.')

export type ServiceInstanceSummary = typeof ServiceInstanceSummarySchema.infer

export const ServiceInstanceSummaryListSchema = type(ServiceInstanceSummarySchema).array()

export type ServiceInstanceSummaryList = typeof ServiceInstanceSummaryListSchema.infer

export const ListServiceInstancesOutputSchema = type({
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates the location of the next service instance in the array of service instances, after the current requested list of service instances.',
    ),
  ),
  serviceInstances: type(ServiceInstanceSummaryListSchema).and(
    type('unknown').describe('An array of service instances with summary data.'),
  ),
})

export type ListServiceInstancesOutput = typeof ListServiceInstancesOutputSchema.infer

export const ListServiceInstancesFilterBySchema = type(
  "'name' | 'deploymentStatus' | 'templateName' | 'serviceName' | 'deployedTemplateVersionStatus' | 'environmentName' | 'lastDeploymentAttemptedAtBefore' | 'lastDeploymentAttemptedAtAfter' | 'createdAtBefore' | 'createdAtAfter'",
)

export type ListServiceInstancesFilterBy = typeof ListServiceInstancesFilterBySchema.infer

export const ListServiceInstancesFilterValueSchema = type('string')

export type ListServiceInstancesFilterValue = typeof ListServiceInstancesFilterValueSchema.infer

export const ListServiceInstancesFilterSchema = type({
  'key?': type(ListServiceInstancesFilterBySchema).and(
    type('unknown').describe('The name of a filtering criterion.'),
  ),
  'value?': type(ListServiceInstancesFilterValueSchema).and(
    type('unknown').describe(
      '<p>A value to filter by.</p> <p>With the date/time keys (<code>*At{Before,After}</code>), the value is a valid <a href="https://datatracker.ietf.org/doc/html/rfc3339.html">RFC 3339</a> string with no UTC offset and with an optional fractional precision (for example, <code>1985-04-12T23:20:50.52Z</code>).</p>',
    ),
  ),
}).describe(
  'A filtering criterion to scope down the result list of the <a>ListServiceInstances</a> action.',
)

export type ListServiceInstancesFilter = typeof ListServiceInstancesFilterSchema.infer

export const ListServiceInstancesFilterListSchema = type(ListServiceInstancesFilterSchema).array()

export type ListServiceInstancesFilterList = typeof ListServiceInstancesFilterListSchema.infer

export const ListServiceInstancesSortBySchema = type(
  "'name' | 'deploymentStatus' | 'templateName' | 'serviceName' | 'environmentName' | 'lastDeploymentAttemptedAt' | 'createdAt'",
)

export type ListServiceInstancesSortBy = typeof ListServiceInstancesSortBySchema.infer

export const SortOrderSchema = type("'ASCENDING' | 'DESCENDING'")

export type SortOrder = typeof SortOrderSchema.infer

export const ListServiceInstancesInputSchema = type({
  'filters?': type(ListServiceInstancesFilterListSchema).and(
    type('unknown').describe(
      'An array of filtering criteria that scope down the result list. By default, all service instances in the Amazon Web Services account are returned.',
    ),
  ),
  'maxResults?': type(MaxPageResultsSchema).and(
    type('unknown').describe('The maximum number of service instances to list.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates the location of the next service in the array of service instances, after the list of service instances that was previously requested.',
    ),
  ),
  'serviceName?': type(ResourceNameSchema).and(
    type('unknown').describe('The name of the service that the service instance belongs to.'),
  ),
  'sortBy?': type(ListServiceInstancesSortBySchema).and(
    type('unknown').describe(
      '<p>The field that the result list is sorted by.</p> <p>When you choose to sort by <code>serviceName</code>, service instances within each service are sorted by service instance name.</p> <p>Default: <code>serviceName</code> </p>',
    ),
  ),
  'sortOrder?': type(SortOrderSchema).and(
    type('unknown').describe(
      '<p>Result list sort order.</p> <p>Default: <code>ASCENDING</code> </p>',
    ),
  ),
})

export type ListServiceInstancesInput = typeof ListServiceInstancesInputSchema.infer

export const ListServicePipelineOutputsOutputSchema = type({
  'nextToken?': type(EmptyNextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates the location of the next output in the array of outputs, after the current requested list of outputs.',
    ),
  ),
  outputs: type(OutputsListSchema).and(
    type('unknown').describe('An array of service pipeline Infrastructure as Code (IaC) outputs.'),
  ),
})

export type ListServicePipelineOutputsOutput = typeof ListServicePipelineOutputsOutputSchema.infer

export const ListServicePipelineOutputsInputSchema = type({
  'nextToken?': type(EmptyNextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates the location of the next output in the array of outputs, after the list of outputs that was previously requested.',
    ),
  ),
  serviceName: type(ResourceNameSchema).and(
    type('unknown').describe("The name of the service whose pipeline's outputs you want."),
  ),
})

export type ListServicePipelineOutputsInput = typeof ListServicePipelineOutputsInputSchema.infer

export const ListServicePipelineProvisionedResourcesOutputSchema = type({
  'nextToken?': type(EmptyNextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates the location of the next provisioned resource in the array of provisioned resources, after the current requested list of provisioned resources.',
    ),
  ),
  provisionedResources: type(ProvisionedResourceListSchema).and(
    type('unknown').describe('An array of provisioned resources for a service and pipeline.'),
  ),
})

export type ListServicePipelineProvisionedResourcesOutput =
  typeof ListServicePipelineProvisionedResourcesOutputSchema.infer

export const ListServicePipelineProvisionedResourcesInputSchema = type({
  'nextToken?': type(EmptyNextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates the location of the next provisioned resource in the array of provisioned resources, after the list of provisioned resources that was previously requested.',
    ),
  ),
  serviceName: type(ResourceNameSchema).and(
    type('unknown').describe(
      "The name of the service whose pipeline's provisioned resources you want.",
    ),
  ),
})

export type ListServicePipelineProvisionedResourcesInput =
  typeof ListServicePipelineProvisionedResourcesInputSchema.infer

export const ServiceTemplateVersionSummarySchema = type({
  arn: type(ServiceTemplateVersionArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the version of a service template.',
    ),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the version of a service template was created.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the version of a service template.'),
  ),
  lastModifiedAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the version of a service template was last modified.'),
  ),
  majorVersion: type(TemplateVersionPartSchema).and(
    type('unknown').describe(
      "The latest major version that's associated with the version of a service template.",
    ),
  ),
  minorVersion: type(TemplateVersionPartSchema).and(
    type('unknown').describe('The minor version of a service template.'),
  ),
  'recommendedMinorVersion?': type(TemplateVersionPartSchema).and(
    type('unknown').describe('The recommended minor version of the service template.'),
  ),
  status: type(TemplateVersionStatusSchema).and(
    type('unknown').describe('The service template minor version status.'),
  ),
  'statusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe('A service template minor version status message.'),
  ),
  templateName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the service template.'),
  ),
}).describe('Summary data of an Proton service template version resource.')

export type ServiceTemplateVersionSummary = typeof ServiceTemplateVersionSummarySchema.infer

export const ServiceTemplateVersionSummaryListSchema = type(
  ServiceTemplateVersionSummarySchema,
).array()

export type ServiceTemplateVersionSummaryList = typeof ServiceTemplateVersionSummaryListSchema.infer

export const ListServiceTemplateVersionsOutputSchema = type({
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates the location of the next major or minor version in the array of major or minor versions of a service template, after the current requested list of service major or minor versions.',
    ),
  ),
  templateVersions: type(ServiceTemplateVersionSummaryListSchema).and(
    type('unknown').describe(
      'An array of major or minor versions of a service template with detail data.',
    ),
  ),
})

export type ListServiceTemplateVersionsOutput = typeof ListServiceTemplateVersionsOutputSchema.infer

export const ListServiceTemplateVersionsInputSchema = type({
  'majorVersion?': type(TemplateVersionPartSchema).and(
    type('unknown').describe(
      '<p>To view a list of minor of versions under a major version of a service template, include <code>major Version</code>.</p> <p>To view a list of major versions of a service template, <i>exclude</i> <code>major Version</code>.</p>',
    ),
  ),
  'maxResults?': type(MaxPageResultsSchema).and(
    type('unknown').describe(
      'The maximum number of major or minor versions of a service template to list.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates the location of the next major or minor version in the array of major or minor versions of a service template, after the list of major or minor versions that was previously requested.',
    ),
  ),
  templateName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the service template.'),
  ),
})

export type ListServiceTemplateVersionsInput = typeof ListServiceTemplateVersionsInputSchema.infer

export const ServiceTemplateSummarySchema = type({
  arn: type(ServiceTemplateArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the service template.'),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the service template was created.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the service template.'),
  ),
  'displayName?': type(DisplayNameSchema).and(
    type('unknown').describe('The service template name as displayed in the developer interface.'),
  ),
  lastModifiedAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the service template was last modified.'),
  ),
  name: type(ResourceNameSchema).and(type('unknown').describe('The name of the service template.')),
  'pipelineProvisioning?': type(ProvisioningSchema).and(
    type('unknown').describe(
      "If <code>pipelineProvisioning</code> is <code>true</code>, a service pipeline is included in the service template, otherwise a service pipeline <i>isn't</i> included in the service template.",
    ),
  ),
  'recommendedVersion?': type(FullTemplateVersionNumberSchema).and(
    type('unknown').describe('The recommended version of the service template.'),
  ),
}).describe('Summary data of an Proton service template resource.')

export type ServiceTemplateSummary = typeof ServiceTemplateSummarySchema.infer

export const ServiceTemplateSummaryListSchema = type(ServiceTemplateSummarySchema).array()

export type ServiceTemplateSummaryList = typeof ServiceTemplateSummaryListSchema.infer

export const ListServiceTemplatesOutputSchema = type({
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates the location of the next service template in the array of service templates, after the current requested list of service templates.',
    ),
  ),
  templates: type(ServiceTemplateSummaryListSchema).and(
    type('unknown').describe('An array of service templates with detail data.'),
  ),
})

export type ListServiceTemplatesOutput = typeof ListServiceTemplatesOutputSchema.infer

export const ListServiceTemplatesInputSchema = type({
  'maxResults?': type(MaxPageResultsSchema).and(
    type('unknown').describe('The maximum number of service templates to list.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates the location of the next service template in the array of service templates, after the list of service templates previously requested.',
    ),
  ),
})

export type ListServiceTemplatesInput = typeof ListServiceTemplatesInputSchema.infer

export const ServiceSummarySchema = type({
  arn: type(ServiceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the service.'),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the service was created.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the service.'),
  ),
  lastModifiedAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the service was last modified.'),
  ),
  name: type(ResourceNameSchema).and(type('unknown').describe('The name of the service.')),
  status: type(ServiceStatusSchema).and(type('unknown').describe('The status of the service.')),
  'statusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe('A service status message.'),
  ),
  templateName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the service template.'),
  ),
}).describe('Summary data of an Proton service resource.')

export type ServiceSummary = typeof ServiceSummarySchema.infer

export const ServiceSummaryListSchema = type(ServiceSummarySchema).array()

export type ServiceSummaryList = typeof ServiceSummaryListSchema.infer

export const ListServicesOutputSchema = type({
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates the location of the next service in the array of services, after the current requested list of services.',
    ),
  ),
  services: type(ServiceSummaryListSchema).and(
    type('unknown').describe('An array of services with summaries of detail data.'),
  ),
})

export type ListServicesOutput = typeof ListServicesOutputSchema.infer

export const ListServicesInputSchema = type({
  'maxResults?': type(MaxPageResultsSchema).and(
    type('unknown').describe('The maximum number of services to list.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that indicates the location of the next service in the array of services, after the list of services that was previously requested.',
    ),
  ),
})

export type ListServicesInput = typeof ListServicesInputSchema.infer

export const ListTagsForResourceOutputSchema = type({
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'A token that indicates the location of the next resource tag in the array of resource tags, after the current requested list of resource tags.',
    ),
  ),
  tags: type(TagListSchema).and(
    type('unknown').describe('A list of resource tags with detail data.'),
  ),
})

export type ListTagsForResourceOutput = typeof ListTagsForResourceOutputSchema.infer

export const ListTagsForResourceInputSchema = type({
  'maxResults?': type(MaxPageResultsSchema).and(
    type('unknown').describe('The maximum number of tags to list.'),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'A token that indicates the location of the next resource tag in the array of resource tags, after the list of resource tags that was previously requested.',
    ),
  ),
  resourceArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource for the listed tags.'),
  ),
})

export type ListTagsForResourceInput = typeof ListTagsForResourceInputSchema.infer

export const NotifyResourceDeploymentStatusChangeOutputSchema = type({})

export type NotifyResourceDeploymentStatusChangeOutput =
  typeof NotifyResourceDeploymentStatusChangeOutputSchema.infer

export const DeploymentIdSchema = type('string').and(
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/,
)

export type DeploymentId = typeof DeploymentIdSchema.infer

export const NotifyResourceDeploymentStatusChangeInputOutputsListSchema = type(
  type(OutputSchema).array(),
).and(type('0 <= unknown[] <= 50'))

export type NotifyResourceDeploymentStatusChangeInputOutputsList =
  typeof NotifyResourceDeploymentStatusChangeInputOutputsListSchema.infer

export const ResourceDeploymentStatusSchema = type(
  "'IN_PROGRESS' | 'FAILED' | 'SUCCEEDED'",
).describe('The state that a PR-based deployment can be updated to.')

export type ResourceDeploymentStatus = typeof ResourceDeploymentStatusSchema.infer

export const NotifyResourceDeploymentStatusChangeInputStatusMessageStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))

export type NotifyResourceDeploymentStatusChangeInputStatusMessageString =
  typeof NotifyResourceDeploymentStatusChangeInputStatusMessageStringSchema.infer

export const NotifyResourceDeploymentStatusChangeInputSchema = type({
  'deploymentId?': type(DeploymentIdSchema).and(
    type('unknown').describe('The deployment ID for your provisioned resource.'),
  ),
  'outputs?': type(NotifyResourceDeploymentStatusChangeInputOutputsListSchema).and(
    type('unknown').describe(
      "The provisioned resource state change detail data that's returned by Proton.",
    ),
  ),
  resourceArn: type(ArnSchema).and(
    type('unknown').describe('The provisioned resource Amazon Resource Name (ARN).'),
  ),
  'status?': type(ResourceDeploymentStatusSchema).and(
    type('unknown').describe('The status of your provisioned resource.'),
  ),
  'statusMessage?': type(NotifyResourceDeploymentStatusChangeInputStatusMessageStringSchema).and(
    type('unknown').describe('The deployment status message for your provisioned resource.'),
  ),
})

export type NotifyResourceDeploymentStatusChangeInput =
  typeof NotifyResourceDeploymentStatusChangeInputSchema.infer

export const RejectEnvironmentAccountConnectionOutputSchema = type({
  environmentAccountConnection: type(EnvironmentAccountConnectionSchema).and(
    type('unknown').describe(
      "The environment connection account detail data that's returned by Proton.",
    ),
  ),
})

export type RejectEnvironmentAccountConnectionOutput =
  typeof RejectEnvironmentAccountConnectionOutputSchema.infer

export const RejectEnvironmentAccountConnectionInputSchema = type({
  id: type(EnvironmentAccountConnectionIdSchema).and(
    type('unknown').describe('The ID of the environment account connection to reject.'),
  ),
})

export type RejectEnvironmentAccountConnectionInput =
  typeof RejectEnvironmentAccountConnectionInputSchema.infer

export const TagResourceOutputSchema = type({})

export type TagResourceOutput = typeof TagResourceOutputSchema.infer

export const TagResourceInputSchema = type({
  resourceArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Proton resource to apply customer tags to.',
    ),
  ),
  tags: type(TagListSchema).and(
    type('unknown').describe('A list of customer tags to apply to the Proton resource.'),
  ),
})

export type TagResourceInput = typeof TagResourceInputSchema.infer

export const UntagResourceOutputSchema = type({})

export type UntagResourceOutput = typeof UntagResourceOutputSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 50'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceInputSchema = type({
  resourceArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource to remove customer tags from.',
    ),
  ),
  tagKeys: type(TagKeyListSchema).and(
    type('unknown').describe(
      'A list of customer tag keys that indicate the customer tags to be removed from the resource.',
    ),
  ),
})

export type UntagResourceInput = typeof UntagResourceInputSchema.infer

export const UpdateAccountSettingsOutputSchema = type({
  accountSettings: type(AccountSettingsSchema).and(
    type('unknown').describe(
      'The Proton pipeline service role and repository data shared across the Amazon Web Services account.',
    ),
  ),
})

export type UpdateAccountSettingsOutput = typeof UpdateAccountSettingsOutputSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const UpdateAccountSettingsInputSchema = type({
  'deletePipelineProvisioningRepository?': type(BooleanSchema).and(
    type('unknown').describe(
      "Set to <code>true</code> to remove a configured pipeline repository from the account settings. Don't set this field if you are updating the configured pipeline repository.",
    ),
  ),
  'pipelineCodebuildRoleArn?': type(RoleArnOrEmptyStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the service role you want to use for provisioning pipelines. Proton assumes this role for CodeBuild-based provisioning.',
    ),
  ),
  'pipelineProvisioningRepository?': type(RepositoryBranchInputSchema).and(
    type('unknown').describe(
      "<p>A linked repository for pipeline provisioning. Specify it if you have environments configured for self-managed provisioning with services that include pipelines. A linked repository is a repository that has been registered with Proton. For more information, see <a>CreateRepository</a>.</p> <p>To remove a previously configured repository, set <code>deletePipelineProvisioningRepository</code> to <code>true</code>, and don't set <code>pipelineProvisioningRepository</code>.</p>",
    ),
  ),
  'pipelineServiceRoleArn?': type(RoleArnOrEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the service role you want to use for provisioning pipelines. Assumed by Proton for Amazon Web Services-managed provisioning, and by customer-owned automation for self-managed provisioning.</p> <p>To remove a previously configured ARN, specify an empty string.</p>',
    ),
  ),
})

export type UpdateAccountSettingsInput = typeof UpdateAccountSettingsInputSchema.infer

export const UpdateComponentOutputSchema = type({
  component: type(ComponentSchema).and(
    type('unknown').describe('The detailed data of the updated component.'),
  ),
})

export type UpdateComponentOutput = typeof UpdateComponentOutputSchema.infer

export const ComponentDeploymentUpdateTypeSchema = type("'NONE' | 'CURRENT_VERSION'")

export type ComponentDeploymentUpdateType = typeof ComponentDeploymentUpdateTypeSchema.infer

export const ResourceNameOrEmptySchema = type('string')
  .and(/(^$)|^[0-9A-Za-z]+[0-9A-Za-z_\-]*$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type ResourceNameOrEmpty = typeof ResourceNameOrEmptySchema.infer

export const UpdateComponentInputSchema = type({
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('The client token for the updated component.'),
  ),
  deploymentType: type(ComponentDeploymentUpdateTypeSchema).and(
    type('unknown').describe(
      "<p>The deployment type. It defines the mode for updating a component, as follows:</p> <dl> <dt/> <dd> <p> <code>NONE</code> </p> <p>In this mode, a deployment <i>doesn't</i> occur. Only the requested metadata parameters are updated. You can only specify <code>description</code> in this mode.</p> </dd> <dt/> <dd> <p> <code>CURRENT_VERSION</code> </p> <p>In this mode, the component is deployed and updated with the new <code>serviceSpec</code>, <code>templateSource</code>, and/or <code>type</code> that you provide. Only requested parameters are updated.</p> </dd> </dl>",
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('An optional customer-provided description of the component.'),
  ),
  name: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the component to update.'),
  ),
  'serviceInstanceName?': type(ResourceNameOrEmptySchema).and(
    type('unknown').describe(
      "The name of the service instance that you want to attach this component to. Don't specify to keep the component's current service instance attachment. Specify an empty string to detach the component from the service instance it's attached to. Specify non-empty values for both <code>serviceInstanceName</code> and <code>serviceName</code> or for neither of them.",
    ),
  ),
  'serviceName?': type(ResourceNameOrEmptySchema).and(
    type('unknown').describe(
      "The name of the service that <code>serviceInstanceName</code> is associated with. Don't specify to keep the component's current service instance attachment. Specify an empty string to detach the component from the service instance it's attached to. Specify non-empty values for both <code>serviceInstanceName</code> and <code>serviceName</code> or for neither of them.",
    ),
  ),
  'serviceSpec?': type(SpecContentsSchema).and(
    type('unknown').describe(
      'The service spec that you want the component to use to access service inputs. Set this only when the component is attached to a service instance.',
    ),
  ),
  'templateFile?': type(TemplateFileContentsSchema).and(
    type('unknown').describe(
      '<p>A path to the Infrastructure as Code (IaC) file describing infrastructure that a custom component provisions.</p> <note> <p>Components support a single IaC file, even if you use Terraform as your template language.</p> </note>',
    ),
  ),
})

export type UpdateComponentInput = typeof UpdateComponentInputSchema.infer

export const UpdateEnvironmentOutputSchema = type({
  environment: type(EnvironmentSchema).and(
    type('unknown').describe("The environment detail data that's returned by Proton."),
  ),
})

export type UpdateEnvironmentOutput = typeof UpdateEnvironmentOutputSchema.infer

export const DeploymentUpdateTypeSchema = type(
  "'NONE' | 'CURRENT_VERSION' | 'MINOR_VERSION' | 'MAJOR_VERSION'",
)

export type DeploymentUpdateType = typeof DeploymentUpdateTypeSchema.infer

export const UpdateEnvironmentInputSchema = type({
  'codebuildRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM service role that allows Proton to provision infrastructure using CodeBuild-based provisioning on your behalf.',
    ),
  ),
  'componentRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the IAM service role that Proton uses when provisioning directly defined components in this environment. It determines the scope of infrastructure that a component can provision.</p> <p>The environment must have a <code>componentRoleArn</code> to allow directly defined components to be associated with the environment.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
    ),
  ),
  deploymentType: type(DeploymentUpdateTypeSchema).and(
    type('unknown').describe(
      "<p>There are four modes for updating an environment. The <code>deploymentType</code> field defines the mode.</p> <dl> <dt/> <dd> <p> <code>NONE</code> </p> <p>In this mode, a deployment <i>doesn't</i> occur. Only the requested metadata parameters are updated.</p> </dd> <dt/> <dd> <p> <code>CURRENT_VERSION</code> </p> <p>In this mode, the environment is deployed and updated with the new spec that you provide. Only requested parameters are updated. <i>Don’t</i> include major or minor version parameters when you use this <code>deployment-type</code>.</p> </dd> <dt/> <dd> <p> <code>MINOR_VERSION</code> </p> <p>In this mode, the environment is deployed and updated with the published, recommended (latest) minor version of the current major version in use, by default. You can also specify a different minor version of the current major version in use.</p> </dd> <dt/> <dd> <p> <code>MAJOR_VERSION</code> </p> <p>In this mode, the environment is deployed and updated with the published, recommended (latest) major and minor version of the current template, by default. You can also specify a different major version that is higher than the major version in use and a minor version (optional).</p> </dd> </dl>",
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the environment update.'),
  ),
  'environmentAccountConnectionId?': type(EnvironmentAccountConnectionIdSchema).and(
    type('unknown').describe(
      '<p>The ID of the environment account connection.</p> <p>You can only update to a new environment account connection if it was created in the same environment account that the current environment account connection was created in and is associated with the current environment.</p>',
    ),
  ),
  name: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the environment to update.'),
  ),
  'protonServiceRoleArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Proton service role that allows Proton to make API calls to other services your behalf.',
    ),
  ),
  'provisioningRepository?': type(RepositoryBranchInputSchema).and(
    type('unknown').describe(
      'The linked repository that you use to host your rendered infrastructure templates for self-managed provisioning. A linked repository is a repository that has been registered with Proton. For more information, see <a>CreateRepository</a>.',
    ),
  ),
  'spec?': type(SpecContentsSchema).and(
    type('unknown').describe('The formatted specification that defines the update.'),
  ),
  'templateMajorVersion?': type(TemplateVersionPartSchema).and(
    type('unknown').describe('The major version of the environment to update.'),
  ),
  'templateMinorVersion?': type(TemplateVersionPartSchema).and(
    type('unknown').describe('The minor version of the environment to update.'),
  ),
})

export type UpdateEnvironmentInput = typeof UpdateEnvironmentInputSchema.infer

export const UpdateEnvironmentAccountConnectionOutputSchema = type({
  environmentAccountConnection: type(EnvironmentAccountConnectionSchema).and(
    type('unknown').describe(
      "The environment account connection detail data that's returned by Proton.",
    ),
  ),
})

export type UpdateEnvironmentAccountConnectionOutput =
  typeof UpdateEnvironmentAccountConnectionOutputSchema.infer

export const UpdateEnvironmentAccountConnectionInputSchema = type({
  'codebuildRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an IAM service role in the environment account. Proton uses this role to provision infrastructure resources using CodeBuild-based provisioning in the associated environment account.',
    ),
  ),
  'componentRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the IAM service role that Proton uses when provisioning directly defined components in the associated environment account. It determines the scope of infrastructure that a component can provision in the account.</p> <p>The environment account connection must have a <code>componentRoleArn</code> to allow directly defined components to be associated with any environments running in the account.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
    ),
  ),
  id: type(EnvironmentAccountConnectionIdSchema).and(
    type('unknown').describe('The ID of the environment account connection to update.'),
  ),
  'roleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of the IAM service role that's associated with the environment account connection to update.",
    ),
  ),
})

export type UpdateEnvironmentAccountConnectionInput =
  typeof UpdateEnvironmentAccountConnectionInputSchema.infer

export const UpdateEnvironmentTemplateOutputSchema = type({
  environmentTemplate: type(EnvironmentTemplateSchema).and(
    type('unknown').describe("The environment template detail data that's returned by Proton."),
  ),
})

export type UpdateEnvironmentTemplateOutput = typeof UpdateEnvironmentTemplateOutputSchema.infer

export const UpdateEnvironmentTemplateInputSchema = type({
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the environment template update.'),
  ),
  'displayName?': type(DisplayNameSchema).and(
    type('unknown').describe(
      'The name of the environment template to update as displayed in the developer interface.',
    ),
  ),
  name: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the environment template to update.'),
  ),
})

export type UpdateEnvironmentTemplateInput = typeof UpdateEnvironmentTemplateInputSchema.infer

export const UpdateEnvironmentTemplateVersionOutputSchema = type({
  environmentTemplateVersion: type(EnvironmentTemplateVersionSchema).and(
    type('unknown').describe(
      "The environment template version detail data that's returned by Proton.",
    ),
  ),
})

export type UpdateEnvironmentTemplateVersionOutput =
  typeof UpdateEnvironmentTemplateVersionOutputSchema.infer

export const UpdateEnvironmentTemplateVersionInputSchema = type({
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of environment template version to update.'),
  ),
  majorVersion: type(TemplateVersionPartSchema).and(
    type('unknown').describe(
      'To update a major version of an environment template, include <code>major Version</code>.',
    ),
  ),
  minorVersion: type(TemplateVersionPartSchema).and(
    type('unknown').describe(
      'To update a minor version of an environment template, include <code>minorVersion</code>.',
    ),
  ),
  'status?': type(TemplateVersionStatusSchema).and(
    type('unknown').describe('The status of the environment template minor version to update.'),
  ),
  templateName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the environment template.'),
  ),
})

export type UpdateEnvironmentTemplateVersionInput =
  typeof UpdateEnvironmentTemplateVersionInputSchema.infer

export const UpdateServiceOutputSchema = type({
  service: type(ServiceSchema).and(
    type('unknown').describe("The service detail data that's returned by Proton."),
  ),
})

export type UpdateServiceOutput = typeof UpdateServiceOutputSchema.infer

export const UpdateServiceInputSchema = type({
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The edited service description.'),
  ),
  name: type(ResourceNameSchema).and(type('unknown').describe('The name of the service to edit.')),
  'spec?': type(SpecContentsSchema).and(
    type('unknown').describe(
      'Lists the service instances to add and the existing service instances to remain. Omit the existing service instances to delete from the list. <i>Don\'t</i> include edits to the existing service instances or pipeline. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-svc-update.html">Edit a service</a> in the <i>Proton User Guide</i>.',
    ),
  ),
})

export type UpdateServiceInput = typeof UpdateServiceInputSchema.infer

export const UpdateServiceInstanceOutputSchema = type({
  serviceInstance: type(ServiceInstanceSchema).and(
    type('unknown').describe("The service instance summary data that's returned by Proton."),
  ),
})

export type UpdateServiceInstanceOutput = typeof UpdateServiceInstanceOutputSchema.infer

export const UpdateServiceInstanceInputSchema = type({
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('The client token of the service instance to update.'),
  ),
  deploymentType: type(DeploymentUpdateTypeSchema).and(
    type('unknown').describe(
      "<p>The deployment type. It defines the mode for updating a service instance, as follows:</p> <dl> <dt/> <dd> <p> <code>NONE</code> </p> <p>In this mode, a deployment <i>doesn't</i> occur. Only the requested metadata parameters are updated.</p> </dd> <dt/> <dd> <p> <code>CURRENT_VERSION</code> </p> <p>In this mode, the service instance is deployed and updated with the new spec that you provide. Only requested parameters are updated. <i>Don’t</i> include major or minor version parameters when you use this deployment type.</p> </dd> <dt/> <dd> <p> <code>MINOR_VERSION</code> </p> <p>In this mode, the service instance is deployed and updated with the published, recommended (latest) minor version of the current major version in use, by default. You can also specify a different minor version of the current major version in use.</p> </dd> <dt/> <dd> <p> <code>MAJOR_VERSION</code> </p> <p>In this mode, the service instance is deployed and updated with the published, recommended (latest) major and minor version of the current template, by default. You can specify a different major version that's higher than the major version in use and a minor version.</p> </dd> </dl>",
    ),
  ),
  name: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the service instance to update.'),
  ),
  serviceName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the service that the service instance belongs to.'),
  ),
  'spec?': type(SpecContentsSchema).and(
    type('unknown').describe(
      'The formatted specification that defines the service instance update.',
    ),
  ),
  'templateMajorVersion?': type(TemplateVersionPartSchema).and(
    type('unknown').describe('The major version of the service template to update.'),
  ),
  'templateMinorVersion?': type(TemplateVersionPartSchema).and(
    type('unknown').describe('The minor version of the service template to update.'),
  ),
})

export type UpdateServiceInstanceInput = typeof UpdateServiceInstanceInputSchema.infer

export const UpdateServicePipelineOutputSchema = type({
  pipeline: type(ServicePipelineSchema).and(
    type('unknown').describe('The pipeline details that are returned by Proton.'),
  ),
})

export type UpdateServicePipelineOutput = typeof UpdateServicePipelineOutputSchema.infer

export const UpdateServicePipelineInputSchema = type({
  deploymentType: type(DeploymentUpdateTypeSchema).and(
    type('unknown').describe(
      "<p>The deployment type.</p> <p>There are four modes for updating a service pipeline. The <code>deploymentType</code> field defines the mode.</p> <dl> <dt/> <dd> <p> <code>NONE</code> </p> <p>In this mode, a deployment <i>doesn't</i> occur. Only the requested metadata parameters are updated.</p> </dd> <dt/> <dd> <p> <code>CURRENT_VERSION</code> </p> <p>In this mode, the service pipeline is deployed and updated with the new spec that you provide. Only requested parameters are updated. <i>Don’t</i> include major or minor version parameters when you use this <code>deployment-type</code>.</p> </dd> <dt/> <dd> <p> <code>MINOR_VERSION</code> </p> <p>In this mode, the service pipeline is deployed and updated with the published, recommended (latest) minor version of the current major version in use, by default. You can specify a different minor version of the current major version in use.</p> </dd> <dt/> <dd> <p> <code>MAJOR_VERSION</code> </p> <p>In this mode, the service pipeline is deployed and updated with the published, recommended (latest) major and minor version of the current template, by default. You can specify a different major version that's higher than the major version in use and a minor version.</p> </dd> </dl>",
    ),
  ),
  serviceName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the service to that the pipeline is associated with.'),
  ),
  spec: type(SpecContentsSchema).and(
    type('unknown').describe('The spec for the service pipeline to update.'),
  ),
  'templateMajorVersion?': type(TemplateVersionPartSchema).and(
    type('unknown').describe(
      'The major version of the service template that was used to create the service that the pipeline is associated with.',
    ),
  ),
  'templateMinorVersion?': type(TemplateVersionPartSchema).and(
    type('unknown').describe(
      'The minor version of the service template that was used to create the service that the pipeline is associated with.',
    ),
  ),
})

export type UpdateServicePipelineInput = typeof UpdateServicePipelineInputSchema.infer

export const UpdateServiceSyncBlockerOutputSchema = type({
  'serviceInstanceName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the service instance that you want to update the service sync blocker for.',
    ),
  ),
  serviceName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the service that you want to update the service sync blocker for.',
    ),
  ),
  serviceSyncBlocker: type(SyncBlockerSchema).and(
    type('unknown').describe('The detailed data on the service sync blocker that was updated.'),
  ),
})

export type UpdateServiceSyncBlockerOutput = typeof UpdateServiceSyncBlockerOutputSchema.infer

export const UpdateServiceSyncBlockerInputSchema = type({
  id: type(StringSchema).and(type('unknown').describe('The ID of the service sync blocker.')),
  resolvedReason: type(StringSchema).and(
    type('unknown').describe('The reason the service sync blocker was resolved.'),
  ),
})

export type UpdateServiceSyncBlockerInput = typeof UpdateServiceSyncBlockerInputSchema.infer

export const UpdateServiceSyncConfigOutputSchema = type({
  'serviceSyncConfig?': type(ServiceSyncConfigSchema).and(
    type('unknown').describe('The detailed data of the Proton Ops file.'),
  ),
})

export type UpdateServiceSyncConfigOutput = typeof UpdateServiceSyncConfigOutputSchema.infer

export const UpdateServiceSyncConfigInputSchema = type({
  branch: type(GitBranchNameSchema).and(
    type('unknown').describe(
      'The name of the code repository branch where the Proton Ops file is found.',
    ),
  ),
  filePath: type(OpsFilePathSchema).and(
    type('unknown').describe('The path to the Proton Ops file.'),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository where the Proton Ops file is found.'),
  ),
  repositoryProvider: type(RepositoryProviderSchema).and(
    type('unknown').describe(
      'The name of the repository provider where the Proton Ops file is found.',
    ),
  ),
  serviceName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the service the Proton Ops file is for.'),
  ),
})

export type UpdateServiceSyncConfigInput = typeof UpdateServiceSyncConfigInputSchema.infer

export const UpdateServiceTemplateOutputSchema = type({
  serviceTemplate: type(ServiceTemplateSchema).and(
    type('unknown').describe("The service template detail data that's returned by Proton."),
  ),
})

export type UpdateServiceTemplateOutput = typeof UpdateServiceTemplateOutputSchema.infer

export const UpdateServiceTemplateInputSchema = type({
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the service template update.'),
  ),
  'displayName?': type(DisplayNameSchema).and(
    type('unknown').describe(
      "The name of the service template to update that's displayed in the developer interface.",
    ),
  ),
  name: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the service template to update.'),
  ),
})

export type UpdateServiceTemplateInput = typeof UpdateServiceTemplateInputSchema.infer

export const UpdateServiceTemplateVersionOutputSchema = type({
  serviceTemplateVersion: type(ServiceTemplateVersionSchema).and(
    type('unknown').describe("The service template version detail data that's returned by Proton."),
  ),
})

export type UpdateServiceTemplateVersionOutput =
  typeof UpdateServiceTemplateVersionOutputSchema.infer

export const UpdateServiceTemplateVersionInputSchema = type({
  'compatibleEnvironmentTemplates?': type(CompatibleEnvironmentTemplateInputListSchema).and(
    type('unknown').describe(
      'An array of environment template objects that are compatible with this service template version. A service instance based on this service template version can run in environments based on compatible templates.',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of a service template version to update.'),
  ),
  majorVersion: type(TemplateVersionPartSchema).and(
    type('unknown').describe(
      'To update a major version of a service template, include <code>major Version</code>.',
    ),
  ),
  minorVersion: type(TemplateVersionPartSchema).and(
    type('unknown').describe(
      'To update a minor version of a service template, include <code>minorVersion</code>.',
    ),
  ),
  'status?': type(TemplateVersionStatusSchema).and(
    type('unknown').describe('The status of the service template minor version to update.'),
  ),
  'supportedComponentSources?': type(ServiceTemplateSupportedComponentSourceInputListSchema).and(
    type('unknown').describe(
      '<p>An array of supported component sources. Components with supported sources can be attached to service instances based on this service template version.</p> <note> <p>A change to <code>supportedComponentSources</code> doesn\'t impact existing component attachments to instances based on this template version. A change only affects later associations.</p> </note> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
    ),
  ),
  templateName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the service template.'),
  ),
})

export type UpdateServiceTemplateVersionInput = typeof UpdateServiceTemplateVersionInputSchema.infer

export const UpdateTemplateSyncConfigOutputSchema = type({
  'templateSyncConfig?': type(TemplateSyncConfigSchema).and(
    type('unknown').describe(
      "The template sync configuration detail data that's returned by Proton.",
    ),
  ),
})

export type UpdateTemplateSyncConfigOutput = typeof UpdateTemplateSyncConfigOutputSchema.infer

export const UpdateTemplateSyncConfigInputSchema = type({
  branch: type(GitBranchNameSchema).and(
    type('unknown').describe('The repository branch for your template.'),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The repository name (for example, <code>myrepos/myrepo</code>).'),
  ),
  repositoryProvider: type(RepositoryProviderSchema).and(
    type('unknown').describe('The repository provider.'),
  ),
  'subdirectory?': type(SubdirectorySchema).and(
    type('unknown').describe(
      'A subdirectory path to your template bundle version. When included, limits the template bundle search to this repository directory.',
    ),
  ),
  templateName: type(ResourceNameSchema).and(type('unknown').describe('The synced template name.')),
  templateType: type(TemplateTypeSchema).and(type('unknown').describe('The synced template type.')),
})

export type UpdateTemplateSyncConfigInput = typeof UpdateTemplateSyncConfigInputSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAwsProton20200720AcceptEnvironmentAccountConnectionHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AwsProton20200720.AcceptEnvironmentAccountConnection'",
      })['~standard'],
    },
    json: { '~standard': AcceptEnvironmentAccountConnectionInputSchema['~standard'] },
    response: { '~standard': AcceptEnvironmentAccountConnectionOutputSchema['~standard'] },
  })

export const postXAmzTargetAwsProton20200720CancelComponentDeploymentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.CancelComponentDeployment'",
    })['~standard'],
  },
  json: { '~standard': CancelComponentDeploymentInputSchema['~standard'] },
  response: { '~standard': CancelComponentDeploymentOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720CancelEnvironmentDeploymentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.CancelEnvironmentDeployment'",
    })['~standard'],
  },
  json: { '~standard': CancelEnvironmentDeploymentInputSchema['~standard'] },
  response: { '~standard': CancelEnvironmentDeploymentOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720CancelServiceInstanceDeploymentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.CancelServiceInstanceDeployment'",
    })['~standard'],
  },
  json: { '~standard': CancelServiceInstanceDeploymentInputSchema['~standard'] },
  response: { '~standard': CancelServiceInstanceDeploymentOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720CancelServicePipelineDeploymentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.CancelServicePipelineDeployment'",
    })['~standard'],
  },
  json: { '~standard': CancelServicePipelineDeploymentInputSchema['~standard'] },
  response: { '~standard': CancelServicePipelineDeploymentOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720CreateComponentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.CreateComponent'",
    })['~standard'],
  },
  json: { '~standard': CreateComponentInputSchema['~standard'] },
  response: { '~standard': CreateComponentOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720CreateEnvironmentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.CreateEnvironment'",
    })['~standard'],
  },
  json: { '~standard': CreateEnvironmentInputSchema['~standard'] },
  response: { '~standard': CreateEnvironmentOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720CreateEnvironmentAccountConnectionHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AwsProton20200720.CreateEnvironmentAccountConnection'",
      })['~standard'],
    },
    json: { '~standard': CreateEnvironmentAccountConnectionInputSchema['~standard'] },
    response: { '~standard': CreateEnvironmentAccountConnectionOutputSchema['~standard'] },
  })

export const postXAmzTargetAwsProton20200720CreateEnvironmentTemplateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.CreateEnvironmentTemplate'",
    })['~standard'],
  },
  json: { '~standard': CreateEnvironmentTemplateInputSchema['~standard'] },
  response: { '~standard': CreateEnvironmentTemplateOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720CreateEnvironmentTemplateVersionHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AwsProton20200720.CreateEnvironmentTemplateVersion'",
      })['~standard'],
    },
    json: { '~standard': CreateEnvironmentTemplateVersionInputSchema['~standard'] },
    response: { '~standard': CreateEnvironmentTemplateVersionOutputSchema['~standard'] },
  },
)

export const postXAmzTargetAwsProton20200720CreateRepositoryHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.CreateRepository'",
    })['~standard'],
  },
  json: { '~standard': CreateRepositoryInputSchema['~standard'] },
  response: { '~standard': CreateRepositoryOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720CreateServiceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.CreateService'",
    })['~standard'],
  },
  json: { '~standard': CreateServiceInputSchema['~standard'] },
  response: { '~standard': CreateServiceOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720CreateServiceInstanceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.CreateServiceInstance'",
    })['~standard'],
  },
  json: { '~standard': CreateServiceInstanceInputSchema['~standard'] },
  response: { '~standard': CreateServiceInstanceOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720CreateServiceSyncConfigHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.CreateServiceSyncConfig'",
    })['~standard'],
  },
  json: { '~standard': CreateServiceSyncConfigInputSchema['~standard'] },
  response: { '~standard': CreateServiceSyncConfigOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720CreateServiceTemplateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.CreateServiceTemplate'",
    })['~standard'],
  },
  json: { '~standard': CreateServiceTemplateInputSchema['~standard'] },
  response: { '~standard': CreateServiceTemplateOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720CreateServiceTemplateVersionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.CreateServiceTemplateVersion'",
    })['~standard'],
  },
  json: { '~standard': CreateServiceTemplateVersionInputSchema['~standard'] },
  response: { '~standard': CreateServiceTemplateVersionOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720CreateTemplateSyncConfigHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.CreateTemplateSyncConfig'",
    })['~standard'],
  },
  json: { '~standard': CreateTemplateSyncConfigInputSchema['~standard'] },
  response: { '~standard': CreateTemplateSyncConfigOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720DeleteComponentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.DeleteComponent'",
    })['~standard'],
  },
  json: { '~standard': DeleteComponentInputSchema['~standard'] },
  response: { '~standard': DeleteComponentOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720DeleteEnvironmentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.DeleteEnvironment'",
    })['~standard'],
  },
  json: { '~standard': DeleteEnvironmentInputSchema['~standard'] },
  response: { '~standard': DeleteEnvironmentOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720DeleteEnvironmentAccountConnectionHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AwsProton20200720.DeleteEnvironmentAccountConnection'",
      })['~standard'],
    },
    json: { '~standard': DeleteEnvironmentAccountConnectionInputSchema['~standard'] },
    response: { '~standard': DeleteEnvironmentAccountConnectionOutputSchema['~standard'] },
  })

export const postXAmzTargetAwsProton20200720DeleteEnvironmentTemplateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.DeleteEnvironmentTemplate'",
    })['~standard'],
  },
  json: { '~standard': DeleteEnvironmentTemplateInputSchema['~standard'] },
  response: { '~standard': DeleteEnvironmentTemplateOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720DeleteEnvironmentTemplateVersionHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AwsProton20200720.DeleteEnvironmentTemplateVersion'",
      })['~standard'],
    },
    json: { '~standard': DeleteEnvironmentTemplateVersionInputSchema['~standard'] },
    response: { '~standard': DeleteEnvironmentTemplateVersionOutputSchema['~standard'] },
  },
)

export const postXAmzTargetAwsProton20200720DeleteRepositoryHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.DeleteRepository'",
    })['~standard'],
  },
  json: { '~standard': DeleteRepositoryInputSchema['~standard'] },
  response: { '~standard': DeleteRepositoryOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720DeleteServiceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.DeleteService'",
    })['~standard'],
  },
  json: { '~standard': DeleteServiceInputSchema['~standard'] },
  response: { '~standard': DeleteServiceOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720DeleteServiceSyncConfigHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.DeleteServiceSyncConfig'",
    })['~standard'],
  },
  json: { '~standard': DeleteServiceSyncConfigInputSchema['~standard'] },
  response: { '~standard': DeleteServiceSyncConfigOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720DeleteServiceTemplateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.DeleteServiceTemplate'",
    })['~standard'],
  },
  json: { '~standard': DeleteServiceTemplateInputSchema['~standard'] },
  response: { '~standard': DeleteServiceTemplateOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720DeleteServiceTemplateVersionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.DeleteServiceTemplateVersion'",
    })['~standard'],
  },
  json: { '~standard': DeleteServiceTemplateVersionInputSchema['~standard'] },
  response: { '~standard': DeleteServiceTemplateVersionOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720DeleteTemplateSyncConfigHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.DeleteTemplateSyncConfig'",
    })['~standard'],
  },
  json: { '~standard': DeleteTemplateSyncConfigInputSchema['~standard'] },
  response: { '~standard': DeleteTemplateSyncConfigOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720GetAccountSettingsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.GetAccountSettings'",
    })['~standard'],
  },
  json: { '~standard': GetAccountSettingsInputSchema['~standard'] },
  response: { '~standard': GetAccountSettingsOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720GetComponentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.GetComponent'",
    })['~standard'],
  },
  json: { '~standard': GetComponentInputSchema['~standard'] },
  response: { '~standard': GetComponentOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720GetEnvironmentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.GetEnvironment'",
    })['~standard'],
  },
  json: { '~standard': GetEnvironmentInputSchema['~standard'] },
  response: { '~standard': GetEnvironmentOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720GetEnvironmentAccountConnectionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.GetEnvironmentAccountConnection'",
    })['~standard'],
  },
  json: { '~standard': GetEnvironmentAccountConnectionInputSchema['~standard'] },
  response: { '~standard': GetEnvironmentAccountConnectionOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720GetEnvironmentTemplateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.GetEnvironmentTemplate'",
    })['~standard'],
  },
  json: { '~standard': GetEnvironmentTemplateInputSchema['~standard'] },
  response: { '~standard': GetEnvironmentTemplateOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720GetEnvironmentTemplateVersionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.GetEnvironmentTemplateVersion'",
    })['~standard'],
  },
  json: { '~standard': GetEnvironmentTemplateVersionInputSchema['~standard'] },
  response: { '~standard': GetEnvironmentTemplateVersionOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720GetRepositoryHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.GetRepository'",
    })['~standard'],
  },
  json: { '~standard': GetRepositoryInputSchema['~standard'] },
  response: { '~standard': GetRepositoryOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720GetRepositorySyncStatusHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.GetRepositorySyncStatus'",
    })['~standard'],
  },
  json: { '~standard': GetRepositorySyncStatusInputSchema['~standard'] },
  response: { '~standard': GetRepositorySyncStatusOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720GetResourcesSummaryHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.GetResourcesSummary'",
    })['~standard'],
  },
  json: { '~standard': GetResourcesSummaryInputSchema['~standard'] },
  response: { '~standard': GetResourcesSummaryOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720GetServiceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.GetService'",
    })['~standard'],
  },
  json: { '~standard': GetServiceInputSchema['~standard'] },
  response: { '~standard': GetServiceOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720GetServiceInstanceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.GetServiceInstance'",
    })['~standard'],
  },
  json: { '~standard': GetServiceInstanceInputSchema['~standard'] },
  response: { '~standard': GetServiceInstanceOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720GetServiceInstanceSyncStatusHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.GetServiceInstanceSyncStatus'",
    })['~standard'],
  },
  json: { '~standard': GetServiceInstanceSyncStatusInputSchema['~standard'] },
  response: { '~standard': GetServiceInstanceSyncStatusOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720GetServiceSyncBlockerSummaryHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.GetServiceSyncBlockerSummary'",
    })['~standard'],
  },
  json: { '~standard': GetServiceSyncBlockerSummaryInputSchema['~standard'] },
  response: { '~standard': GetServiceSyncBlockerSummaryOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720GetServiceSyncConfigHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.GetServiceSyncConfig'",
    })['~standard'],
  },
  json: { '~standard': GetServiceSyncConfigInputSchema['~standard'] },
  response: { '~standard': GetServiceSyncConfigOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720GetServiceTemplateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.GetServiceTemplate'",
    })['~standard'],
  },
  json: { '~standard': GetServiceTemplateInputSchema['~standard'] },
  response: { '~standard': GetServiceTemplateOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720GetServiceTemplateVersionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.GetServiceTemplateVersion'",
    })['~standard'],
  },
  json: { '~standard': GetServiceTemplateVersionInputSchema['~standard'] },
  response: { '~standard': GetServiceTemplateVersionOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720GetTemplateSyncConfigHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.GetTemplateSyncConfig'",
    })['~standard'],
  },
  json: { '~standard': GetTemplateSyncConfigInputSchema['~standard'] },
  response: { '~standard': GetTemplateSyncConfigOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720GetTemplateSyncStatusHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.GetTemplateSyncStatus'",
    })['~standard'],
  },
  json: { '~standard': GetTemplateSyncStatusInputSchema['~standard'] },
  response: { '~standard': GetTemplateSyncStatusOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720ListComponentOutputsHandler = defineHandler({
  query: { '~standard': type({ 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.ListComponentOutputs'",
    })['~standard'],
  },
  json: { '~standard': ListComponentOutputsInputSchema['~standard'] },
  response: { '~standard': ListComponentOutputsOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720ListComponentProvisionedResourcesHandler =
  defineHandler({
    query: { '~standard': type({ 'nextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AwsProton20200720.ListComponentProvisionedResources'",
      })['~standard'],
    },
    json: { '~standard': ListComponentProvisionedResourcesInputSchema['~standard'] },
    response: { '~standard': ListComponentProvisionedResourcesOutputSchema['~standard'] },
  })

export const postXAmzTargetAwsProton20200720ListComponentsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.ListComponents'",
    })['~standard'],
  },
  json: { '~standard': ListComponentsInputSchema['~standard'] },
  response: { '~standard': ListComponentsOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720ListEnvironmentAccountConnectionsHandler =
  defineHandler({
    query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AwsProton20200720.ListEnvironmentAccountConnections'",
      })['~standard'],
    },
    json: { '~standard': ListEnvironmentAccountConnectionsInputSchema['~standard'] },
    response: { '~standard': ListEnvironmentAccountConnectionsOutputSchema['~standard'] },
  })

export const postXAmzTargetAwsProton20200720ListEnvironmentOutputsHandler = defineHandler({
  query: { '~standard': type({ 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.ListEnvironmentOutputs'",
    })['~standard'],
  },
  json: { '~standard': ListEnvironmentOutputsInputSchema['~standard'] },
  response: { '~standard': ListEnvironmentOutputsOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720ListEnvironmentProvisionedResourcesHandler =
  defineHandler({
    query: { '~standard': type({ 'nextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AwsProton20200720.ListEnvironmentProvisionedResources'",
      })['~standard'],
    },
    json: { '~standard': ListEnvironmentProvisionedResourcesInputSchema['~standard'] },
    response: { '~standard': ListEnvironmentProvisionedResourcesOutputSchema['~standard'] },
  })

export const postXAmzTargetAwsProton20200720ListEnvironmentTemplateVersionsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.ListEnvironmentTemplateVersions'",
    })['~standard'],
  },
  json: { '~standard': ListEnvironmentTemplateVersionsInputSchema['~standard'] },
  response: { '~standard': ListEnvironmentTemplateVersionsOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720ListEnvironmentTemplatesHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.ListEnvironmentTemplates'",
    })['~standard'],
  },
  json: { '~standard': ListEnvironmentTemplatesInputSchema['~standard'] },
  response: { '~standard': ListEnvironmentTemplatesOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720ListEnvironmentsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.ListEnvironments'",
    })['~standard'],
  },
  json: { '~standard': ListEnvironmentsInputSchema['~standard'] },
  response: { '~standard': ListEnvironmentsOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720ListRepositoriesHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.ListRepositories'",
    })['~standard'],
  },
  json: { '~standard': ListRepositoriesInputSchema['~standard'] },
  response: { '~standard': ListRepositoriesOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720ListRepositorySyncDefinitionsHandler = defineHandler({
  query: { '~standard': type({ 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.ListRepositorySyncDefinitions'",
    })['~standard'],
  },
  json: { '~standard': ListRepositorySyncDefinitionsInputSchema['~standard'] },
  response: { '~standard': ListRepositorySyncDefinitionsOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720ListServiceInstanceOutputsHandler = defineHandler({
  query: { '~standard': type({ 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.ListServiceInstanceOutputs'",
    })['~standard'],
  },
  json: { '~standard': ListServiceInstanceOutputsInputSchema['~standard'] },
  response: { '~standard': ListServiceInstanceOutputsOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720ListServiceInstanceProvisionedResourcesHandler =
  defineHandler({
    query: { '~standard': type({ 'nextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AwsProton20200720.ListServiceInstanceProvisionedResources'",
      })['~standard'],
    },
    json: { '~standard': ListServiceInstanceProvisionedResourcesInputSchema['~standard'] },
    response: { '~standard': ListServiceInstanceProvisionedResourcesOutputSchema['~standard'] },
  })

export const postXAmzTargetAwsProton20200720ListServiceInstancesHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.ListServiceInstances'",
    })['~standard'],
  },
  json: { '~standard': ListServiceInstancesInputSchema['~standard'] },
  response: { '~standard': ListServiceInstancesOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720ListServicePipelineOutputsHandler = defineHandler({
  query: { '~standard': type({ 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.ListServicePipelineOutputs'",
    })['~standard'],
  },
  json: { '~standard': ListServicePipelineOutputsInputSchema['~standard'] },
  response: { '~standard': ListServicePipelineOutputsOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720ListServicePipelineProvisionedResourcesHandler =
  defineHandler({
    query: { '~standard': type({ 'nextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AwsProton20200720.ListServicePipelineProvisionedResources'",
      })['~standard'],
    },
    json: { '~standard': ListServicePipelineProvisionedResourcesInputSchema['~standard'] },
    response: { '~standard': ListServicePipelineProvisionedResourcesOutputSchema['~standard'] },
  })

export const postXAmzTargetAwsProton20200720ListServiceTemplateVersionsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.ListServiceTemplateVersions'",
    })['~standard'],
  },
  json: { '~standard': ListServiceTemplateVersionsInputSchema['~standard'] },
  response: { '~standard': ListServiceTemplateVersionsOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720ListServiceTemplatesHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.ListServiceTemplates'",
    })['~standard'],
  },
  json: { '~standard': ListServiceTemplatesInputSchema['~standard'] },
  response: { '~standard': ListServiceTemplatesOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720ListServicesHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.ListServices'",
    })['~standard'],
  },
  json: { '~standard': ListServicesInputSchema['~standard'] },
  response: { '~standard': ListServicesOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720ListTagsForResourceHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceInputSchema['~standard'] },
  response: { '~standard': ListTagsForResourceOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720NotifyResourceDeploymentStatusChangeHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AwsProton20200720.NotifyResourceDeploymentStatusChange'",
      })['~standard'],
    },
    json: { '~standard': NotifyResourceDeploymentStatusChangeInputSchema['~standard'] },
    response: { '~standard': NotifyResourceDeploymentStatusChangeOutputSchema['~standard'] },
  })

export const postXAmzTargetAwsProton20200720RejectEnvironmentAccountConnectionHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AwsProton20200720.RejectEnvironmentAccountConnection'",
      })['~standard'],
    },
    json: { '~standard': RejectEnvironmentAccountConnectionInputSchema['~standard'] },
    response: { '~standard': RejectEnvironmentAccountConnectionOutputSchema['~standard'] },
  })

export const postXAmzTargetAwsProton20200720TagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceInputSchema['~standard'] },
  response: { '~standard': TagResourceOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720UntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceInputSchema['~standard'] },
  response: { '~standard': UntagResourceOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720UpdateAccountSettingsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.UpdateAccountSettings'",
    })['~standard'],
  },
  json: { '~standard': UpdateAccountSettingsInputSchema['~standard'] },
  response: { '~standard': UpdateAccountSettingsOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720UpdateComponentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.UpdateComponent'",
    })['~standard'],
  },
  json: { '~standard': UpdateComponentInputSchema['~standard'] },
  response: { '~standard': UpdateComponentOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720UpdateEnvironmentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.UpdateEnvironment'",
    })['~standard'],
  },
  json: { '~standard': UpdateEnvironmentInputSchema['~standard'] },
  response: { '~standard': UpdateEnvironmentOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720UpdateEnvironmentAccountConnectionHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AwsProton20200720.UpdateEnvironmentAccountConnection'",
      })['~standard'],
    },
    json: { '~standard': UpdateEnvironmentAccountConnectionInputSchema['~standard'] },
    response: { '~standard': UpdateEnvironmentAccountConnectionOutputSchema['~standard'] },
  })

export const postXAmzTargetAwsProton20200720UpdateEnvironmentTemplateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.UpdateEnvironmentTemplate'",
    })['~standard'],
  },
  json: { '~standard': UpdateEnvironmentTemplateInputSchema['~standard'] },
  response: { '~standard': UpdateEnvironmentTemplateOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720UpdateEnvironmentTemplateVersionHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AwsProton20200720.UpdateEnvironmentTemplateVersion'",
      })['~standard'],
    },
    json: { '~standard': UpdateEnvironmentTemplateVersionInputSchema['~standard'] },
    response: { '~standard': UpdateEnvironmentTemplateVersionOutputSchema['~standard'] },
  },
)

export const postXAmzTargetAwsProton20200720UpdateServiceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.UpdateService'",
    })['~standard'],
  },
  json: { '~standard': UpdateServiceInputSchema['~standard'] },
  response: { '~standard': UpdateServiceOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720UpdateServiceInstanceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.UpdateServiceInstance'",
    })['~standard'],
  },
  json: { '~standard': UpdateServiceInstanceInputSchema['~standard'] },
  response: { '~standard': UpdateServiceInstanceOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720UpdateServicePipelineHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.UpdateServicePipeline'",
    })['~standard'],
  },
  json: { '~standard': UpdateServicePipelineInputSchema['~standard'] },
  response: { '~standard': UpdateServicePipelineOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720UpdateServiceSyncBlockerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.UpdateServiceSyncBlocker'",
    })['~standard'],
  },
  json: { '~standard': UpdateServiceSyncBlockerInputSchema['~standard'] },
  response: { '~standard': UpdateServiceSyncBlockerOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720UpdateServiceSyncConfigHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.UpdateServiceSyncConfig'",
    })['~standard'],
  },
  json: { '~standard': UpdateServiceSyncConfigInputSchema['~standard'] },
  response: { '~standard': UpdateServiceSyncConfigOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720UpdateServiceTemplateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.UpdateServiceTemplate'",
    })['~standard'],
  },
  json: { '~standard': UpdateServiceTemplateInputSchema['~standard'] },
  response: { '~standard': UpdateServiceTemplateOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720UpdateServiceTemplateVersionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.UpdateServiceTemplateVersion'",
    })['~standard'],
  },
  json: { '~standard': UpdateServiceTemplateVersionInputSchema['~standard'] },
  response: { '~standard': UpdateServiceTemplateVersionOutputSchema['~standard'] },
})

export const postXAmzTargetAwsProton20200720UpdateTemplateSyncConfigHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AwsProton20200720.UpdateTemplateSyncConfig'",
    })['~standard'],
  },
  json: { '~standard': UpdateTemplateSyncConfigInputSchema['~standard'] },
  response: { '~standard': UpdateTemplateSyncConfigOutputSchema['~standard'] },
})
