import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const EnvironmentAccountConnectionArnSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'EnvironmentAccountConnectionArn' }),
)

export type EnvironmentAccountConnectionArn = v.InferOutput<
  typeof EnvironmentAccountConnectionArnSchema
>

export const RoleArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^arn:(aws|aws-cn|aws-us-gov):iam::\d{12}:role\/([\w+=,.@-]{1,512}[\/:])*([\w+=,.@-]{1,64})$/,
    ),
    v.minCodePoints(1),
    v.maxCodePoints(2048),
  ),
  v.metadata({ ref: 'RoleArn' }),
)

export type RoleArn = v.InferOutput<typeof RoleArnSchema>

export const AwsAccountIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d{12}$/)),
  v.metadata({ ref: 'AwsAccountId' }),
)

export type AwsAccountId = v.InferOutput<typeof AwsAccountIdSchema>

export const ResourceNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[0-9A-Za-z]+[0-9A-Za-z_\-]*$/),
    v.minCodePoints(1),
    v.maxCodePoints(100),
  ),
  v.metadata({ ref: 'ResourceName' }),
)

export type ResourceName = v.InferOutput<typeof ResourceNameSchema>

export const EnvironmentAccountConnectionIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)),
  v.metadata({ ref: 'EnvironmentAccountConnectionId' }),
)

export type EnvironmentAccountConnectionId = v.InferOutput<
  typeof EnvironmentAccountConnectionIdSchema
>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const ArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^arn:(aws|aws-cn|aws-us-gov):[a-zA-Z0-9-]+:[a-zA-Z0-9-]*:\d{12}:([\w+=,.@-]+[\/:])*[\w+=,.@-]+$/,
    ),
    v.minCodePoints(1),
    v.maxCodePoints(200),
  ),
  v.metadata({ ref: 'Arn' }),
)

export type Arn = v.InferOutput<typeof ArnSchema>

export const EnvironmentAccountConnectionStatusSchema = v.pipe(
  v.picklist(['PENDING', 'CONNECTED', 'REJECTED']),
  v.metadata({ ref: 'EnvironmentAccountConnectionStatus' }),
)

export type EnvironmentAccountConnectionStatus = v.InferOutput<
  typeof EnvironmentAccountConnectionStatusSchema
>

export const EnvironmentAccountConnectionSchema = v.pipe(
  v.pipe(
    v.object({
      arn: v.intersect([
        EnvironmentAccountConnectionArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the environment account connection.'),
        ),
      ]),
      codebuildRoleArn: v.optional(
        v.intersect([
          RoleArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of an IAM service role in the environment account. Proton uses this role to provision infrastructure resources using CodeBuild-based provisioning in the associated environment account.',
            ),
          ),
        ]),
      ),
      componentRoleArn: v.optional(
        v.intersect([
          RoleArnSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Amazon Resource Name (ARN) of the IAM service role that Proton uses when provisioning directly defined components in the associated environment account. It determines the scope of infrastructure that a component can provision in the account.</p> <p>The environment account connection must have a <code>componentRoleArn</code> to allow directly defined components to be associated with any environments running in the account.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      environmentAccountId: v.intersect([
        AwsAccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The environment account that's connected to the environment account connection.",
          ),
        ),
      ]),
      environmentName: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The name of the environment that's associated with the environment account connection.",
          ),
        ),
      ]),
      id: v.intersect([
        EnvironmentAccountConnectionIdSchema,
        v.pipe(v.any(), v.description('The ID of the environment account connection.')),
      ]),
      lastModifiedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time when the environment account connection was last modified.'),
        ),
      ]),
      managementAccountId: v.intersect([
        AwsAccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The ID of the management account that's connected to the environment account connection.",
          ),
        ),
      ]),
      requestedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time when the environment account connection request was made.'),
        ),
      ]),
      roleArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            "The IAM service role that's associated with the environment account connection.",
          ),
        ),
      ]),
      status: v.intersect([
        EnvironmentAccountConnectionStatusSchema,
        v.pipe(v.any(), v.description('The status of the environment account connection.')),
      ]),
    }),
    v.description('Detailed data of an Proton environment account connection resource.'),
  ),
  v.metadata({ ref: 'EnvironmentAccountConnection' }),
)

export type EnvironmentAccountConnection = v.InferOutput<typeof EnvironmentAccountConnectionSchema>

export const AcceptEnvironmentAccountConnectionOutputSchema = v.pipe(
  v.object({
    environmentAccountConnection: v.intersect([
      EnvironmentAccountConnectionSchema,
      v.pipe(
        v.any(),
        v.description("The environment account connection data that's returned by Proton."),
      ),
    ]),
  }),
  v.metadata({ ref: 'AcceptEnvironmentAccountConnectionOutput' }),
)

export type AcceptEnvironmentAccountConnectionOutput = v.InferOutput<
  typeof AcceptEnvironmentAccountConnectionOutputSchema
>

export const AcceptEnvironmentAccountConnectionInputSchema = v.pipe(
  v.object({
    id: v.intersect([
      EnvironmentAccountConnectionIdSchema,
      v.pipe(v.any(), v.description('The ID of the environment account connection.')),
    ]),
  }),
  v.metadata({ ref: 'AcceptEnvironmentAccountConnectionInput' }),
)

export type AcceptEnvironmentAccountConnectionInput = v.InferOutput<
  typeof AcceptEnvironmentAccountConnectionInputSchema
>

export const ValidationExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ValidationException' }))

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const AccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccessDeniedException' }),
)

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ThrottlingExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ThrottlingException' }))

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const ConflictExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ConflictException' }))

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const InternalServerExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServerException' }),
)

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const ComponentArnSchema = v.pipe(v.string(), v.metadata({ ref: 'ComponentArn' }))

export type ComponentArn = v.InferOutput<typeof ComponentArnSchema>

export const DeploymentStatusSchema = v.pipe(
  v.picklist([
    'IN_PROGRESS',
    'FAILED',
    'SUCCEEDED',
    'DELETE_IN_PROGRESS',
    'DELETE_FAILED',
    'DELETE_COMPLETE',
    'CANCELLING',
    'CANCELLED',
  ]),
  v.metadata({ ref: 'DeploymentStatus' }),
)

export type DeploymentStatus = v.InferOutput<typeof DeploymentStatusSchema>

export const StatusMessageSchema = v.pipe(v.string(), v.metadata({ ref: 'StatusMessage' }))

export type StatusMessage = v.InferOutput<typeof StatusMessageSchema>

export const DescriptionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(500)),
  v.metadata({ ref: 'Description' }),
)

export type Description = v.InferOutput<typeof DescriptionSchema>

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: 'String' }))

export type String = v.InferOutput<typeof StringSchema>

export const SpecContentsSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(51200)),
  v.metadata({ ref: 'SpecContents' }),
)

export type SpecContents = v.InferOutput<typeof SpecContentsSchema>

export const ComponentSchema = v.pipe(
  v.pipe(
    v.object({
      arn: v.intersect([
        ComponentArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the component.')),
      ]),
      createdAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time when the component was created.')),
      ]),
      deploymentStatus: v.intersect([
        DeploymentStatusSchema,
        v.pipe(v.any(), v.description('The component deployment status.')),
      ]),
      deploymentStatusMessage: v.optional(
        v.intersect([
          StatusMessageSchema,
          v.pipe(
            v.any(),
            v.description('The message associated with the component deployment status.'),
          ),
        ]),
      ),
      description: v.optional(
        v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description('A description of the component.')),
        ]),
      ),
      environmentName: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the Proton environment that this component is associated with.',
          ),
        ),
      ]),
      lastClientRequestToken: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The last token the client requested.')),
        ]),
      ),
      lastDeploymentAttemptedAt: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The time when a deployment of the component was last attempted.'),
          ),
        ]),
      ),
      lastDeploymentSucceededAt: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The time when the component was last deployed successfully.'),
          ),
        ]),
      ),
      lastModifiedAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time when the component was last modified.')),
      ]),
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the component.')),
      ]),
      serviceInstanceName: v.optional(
        v.intersect([
          ResourceNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the service instance that this component is attached to. Provided when a component is attached to a service instance.',
            ),
          ),
        ]),
      ),
      serviceName: v.optional(
        v.intersect([
          ResourceNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the service that <code>serviceInstanceName</code> is associated with. Provided when a component is attached to a service instance.',
            ),
          ),
        ]),
      ),
      serviceSpec: v.optional(
        v.intersect([
          SpecContentsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The service spec that the component uses to access service inputs. Provided when a component is attached to a service instance.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>Detailed data of an Proton component resource.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'Component' }),
)

export type Component = v.InferOutput<typeof ComponentSchema>

export const CancelComponentDeploymentOutputSchema = v.pipe(
  v.object({
    component: v.intersect([
      ComponentSchema,
      v.pipe(
        v.any(),
        v.description(
          'The detailed data of the component with the deployment that is being canceled.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CancelComponentDeploymentOutput' }),
)

export type CancelComponentDeploymentOutput = v.InferOutput<
  typeof CancelComponentDeploymentOutputSchema
>

export const CancelComponentDeploymentInputSchema = v.pipe(
  v.object({
    componentName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the component with the deployment to cancel.')),
    ]),
  }),
  v.metadata({ ref: 'CancelComponentDeploymentInput' }),
)

export type CancelComponentDeploymentInput = v.InferOutput<
  typeof CancelComponentDeploymentInputSchema
>

export const EnvironmentArnSchema = v.pipe(v.string(), v.metadata({ ref: 'EnvironmentArn' }))

export type EnvironmentArn = v.InferOutput<typeof EnvironmentArnSchema>

export const ProvisioningSchema = v.pipe(
  v.literal('CUSTOMER_MANAGED'),
  v.metadata({ ref: 'Provisioning' }),
)

export type Provisioning = v.InferOutput<typeof ProvisioningSchema>

export const RepositoryArnSchema = v.pipe(v.string(), v.metadata({ ref: 'RepositoryArn' }))

export type RepositoryArn = v.InferOutput<typeof RepositoryArnSchema>

export const GitBranchNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
  v.metadata({ ref: 'GitBranchName' }),
)

export type GitBranchName = v.InferOutput<typeof GitBranchNameSchema>

export const RepositoryNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[A-Za-z0-9_.-].*\/[A-Za-z0-9_.-].*/),
    v.minCodePoints(1),
    v.maxCodePoints(100),
  ),
  v.metadata({ ref: 'RepositoryName' }),
)

export type RepositoryName = v.InferOutput<typeof RepositoryNameSchema>

export const RepositoryProviderSchema = v.pipe(
  v.picklist(['GITHUB', 'GITHUB_ENTERPRISE', 'BITBUCKET']),
  v.metadata({ ref: 'RepositoryProvider' }),
)

export type RepositoryProvider = v.InferOutput<typeof RepositoryProviderSchema>

export const RepositoryBranchSchema = v.pipe(
  v.pipe(
    v.object({
      arn: v.intersect([
        RepositoryArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the linked repository.')),
      ]),
      branch: v.intersect([
        GitBranchNameSchema,
        v.pipe(v.any(), v.description('The repository branch.')),
      ]),
      name: v.intersect([
        RepositoryNameSchema,
        v.pipe(v.any(), v.description('The repository name.')),
      ]),
      provider: v.intersect([
        RepositoryProviderSchema,
        v.pipe(v.any(), v.description('The repository provider.')),
      ]),
    }),
    v.description('Detail data for a linked repository branch.'),
  ),
  v.metadata({ ref: 'RepositoryBranch' }),
)

export type RepositoryBranch = v.InferOutput<typeof RepositoryBranchSchema>

export const TemplateVersionPartSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(0|([1-9]{1}\d*))$/), v.minCodePoints(1), v.maxCodePoints(20)),
  v.metadata({ ref: 'TemplateVersionPart' }),
)

export type TemplateVersionPart = v.InferOutput<typeof TemplateVersionPartSchema>

export const EnvironmentSchema = v.pipe(
  v.pipe(
    v.object({
      arn: v.intersect([
        EnvironmentArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the environment.')),
      ]),
      codebuildRoleArn: v.optional(
        v.intersect([
          RoleArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the IAM service role that allows Proton to provision infrastructure using CodeBuild-based provisioning on your behalf.',
            ),
          ),
        ]),
      ),
      componentRoleArn: v.optional(
        v.intersect([
          RoleArnSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Amazon Resource Name (ARN) of the IAM service role that Proton uses when provisioning directly defined components in this environment. It determines the scope of infrastructure that a component can provision.</p> <p>The environment must have a <code>componentRoleArn</code> to allow directly defined components to be associated with the environment.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      createdAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time when the environment was created.')),
      ]),
      deploymentStatus: v.intersect([
        DeploymentStatusSchema,
        v.pipe(v.any(), v.description('The environment deployment status.')),
      ]),
      deploymentStatusMessage: v.optional(
        v.intersect([
          StatusMessageSchema,
          v.pipe(v.any(), v.description('An environment deployment status message.')),
        ]),
      ),
      description: v.optional(
        v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description('The description of the environment.')),
        ]),
      ),
      environmentAccountConnectionId: v.optional(
        v.intersect([
          EnvironmentAccountConnectionIdSchema,
          v.pipe(
            v.any(),
            v.description(
              "The ID of the environment account connection that's used to provision infrastructure resources in an environment account.",
            ),
          ),
        ]),
      ),
      environmentAccountId: v.optional(
        v.intersect([
          AwsAccountIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the environment account that the environment infrastructure resources are provisioned in.',
            ),
          ),
        ]),
      ),
      lastDeploymentAttemptedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time when a deployment of the environment was last attempted.'),
        ),
      ]),
      lastDeploymentSucceededAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time when the environment was last deployed successfully.'),
        ),
      ]),
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the environment.')),
      ]),
      protonServiceRoleArn: v.optional(
        v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the Proton service role that allows Proton to make calls to other services on your behalf.',
            ),
          ),
        ]),
      ),
      provisioning: v.optional(
        v.intersect([
          ProvisioningSchema,
          v.pipe(
            v.any(),
            v.description(
              'When included, indicates that the environment template is for customer provisioned and managed infrastructure.',
            ),
          ),
        ]),
      ),
      provisioningRepository: v.optional(
        v.intersect([
          RepositoryBranchSchema,
          v.pipe(
            v.any(),
            v.description(
              'The linked repository that you use to host your rendered infrastructure templates for self-managed provisioning. A linked repository is a repository that has been registered with Proton. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/APIReference/API_CreateRepository.html">CreateRepository</a>.',
            ),
          ),
        ]),
      ),
      spec: v.optional(
        v.intersect([SpecContentsSchema, v.pipe(v.any(), v.description('The environment spec.'))]),
      ),
      templateMajorVersion: v.intersect([
        TemplateVersionPartSchema,
        v.pipe(v.any(), v.description('The major version of the environment template.')),
      ]),
      templateMinorVersion: v.intersect([
        TemplateVersionPartSchema,
        v.pipe(v.any(), v.description('The minor version of the environment template.')),
      ]),
      templateName: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the environment template.'),
        ),
      ]),
    }),
    v.description(
      'Detailed data of an Proton environment resource. An Proton environment is a set of resources shared across Proton services.',
    ),
  ),
  v.metadata({ ref: 'Environment' }),
)

export type Environment = v.InferOutput<typeof EnvironmentSchema>

export const CancelEnvironmentDeploymentOutputSchema = v.pipe(
  v.object({
    environment: v.intersect([
      EnvironmentSchema,
      v.pipe(v.any(), v.description("The environment summary data that's returned by Proton.")),
    ]),
  }),
  v.metadata({ ref: 'CancelEnvironmentDeploymentOutput' }),
)

export type CancelEnvironmentDeploymentOutput = v.InferOutput<
  typeof CancelEnvironmentDeploymentOutputSchema
>

export const CancelEnvironmentDeploymentInputSchema = v.pipe(
  v.object({
    environmentName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the environment with the deployment to cancel.')),
    ]),
  }),
  v.metadata({ ref: 'CancelEnvironmentDeploymentInput' }),
)

export type CancelEnvironmentDeploymentInput = v.InferOutput<
  typeof CancelEnvironmentDeploymentInputSchema
>

export const ServiceInstanceArnSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ServiceInstanceArn' }),
)

export type ServiceInstanceArn = v.InferOutput<typeof ServiceInstanceArnSchema>

export const ServiceInstanceSchema = v.pipe(
  v.pipe(
    v.object({
      arn: v.intersect([
        ServiceInstanceArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the service instance.')),
      ]),
      createdAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time when the service instance was created.')),
      ]),
      deploymentStatus: v.intersect([
        DeploymentStatusSchema,
        v.pipe(v.any(), v.description('The service instance deployment status.')),
      ]),
      deploymentStatusMessage: v.optional(
        v.intersect([
          StatusMessageSchema,
          v.pipe(
            v.any(),
            v.description('The message associated with the service instance deployment status.'),
          ),
        ]),
      ),
      environmentName: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the environment that the service instance was deployed into.'),
        ),
      ]),
      lastClientRequestToken: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The last client request token received.')),
        ]),
      ),
      lastDeploymentAttemptedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time when a deployment of the service instance was last attempted.'),
        ),
      ]),
      lastDeploymentSucceededAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time when the service instance was last deployed successfully.'),
        ),
      ]),
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the service instance.')),
      ]),
      serviceName: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the service that the service instance belongs to.'),
        ),
      ]),
      spec: v.optional(
        v.intersect([
          SpecContentsSchema,
          v.pipe(
            v.any(),
            v.description('The service spec that was used to create the service instance.'),
          ),
        ]),
      ),
      templateMajorVersion: v.intersect([
        TemplateVersionPartSchema,
        v.pipe(
          v.any(),
          v.description(
            'The major version of the service template that was used to create the service instance.',
          ),
        ),
      ]),
      templateMinorVersion: v.intersect([
        TemplateVersionPartSchema,
        v.pipe(
          v.any(),
          v.description(
            'The minor version of the service template that was used to create the service instance.',
          ),
        ),
      ]),
      templateName: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the service template that was used to create the service instance.',
          ),
        ),
      ]),
    }),
    v.description('Detailed data of an Proton service instance resource.'),
  ),
  v.metadata({ ref: 'ServiceInstance' }),
)

export type ServiceInstance = v.InferOutput<typeof ServiceInstanceSchema>

export const CancelServiceInstanceDeploymentOutputSchema = v.pipe(
  v.object({
    serviceInstance: v.intersect([
      ServiceInstanceSchema,
      v.pipe(
        v.any(),
        v.description("The service instance summary data that's returned by Proton."),
      ),
    ]),
  }),
  v.metadata({ ref: 'CancelServiceInstanceDeploymentOutput' }),
)

export type CancelServiceInstanceDeploymentOutput = v.InferOutput<
  typeof CancelServiceInstanceDeploymentOutputSchema
>

export const CancelServiceInstanceDeploymentInputSchema = v.pipe(
  v.object({
    serviceInstanceName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the service instance with the deployment to cancel.'),
      ),
    ]),
    serviceName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the service with the service instance deployment to cancel.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'CancelServiceInstanceDeploymentInput' }),
)

export type CancelServiceInstanceDeploymentInput = v.InferOutput<
  typeof CancelServiceInstanceDeploymentInputSchema
>

export const ServicePipelineSchema = v.pipe(
  v.pipe(
    v.object({
      arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the service pipeline.')),
      ]),
      createdAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time when the service pipeline was created.')),
      ]),
      deploymentStatus: v.intersect([
        DeploymentStatusSchema,
        v.pipe(v.any(), v.description('The deployment status of the service pipeline.')),
      ]),
      deploymentStatusMessage: v.optional(
        v.intersect([
          StatusMessageSchema,
          v.pipe(v.any(), v.description('A service pipeline deployment status message.')),
        ]),
      ),
      lastDeploymentAttemptedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time when a deployment of the service pipeline was last attempted.'),
        ),
      ]),
      lastDeploymentSucceededAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time when the service pipeline was last deployed successfully.'),
        ),
      ]),
      spec: v.optional(
        v.intersect([
          SpecContentsSchema,
          v.pipe(
            v.any(),
            v.description('The service spec that was used to create the service pipeline.'),
          ),
        ]),
      ),
      templateMajorVersion: v.intersect([
        TemplateVersionPartSchema,
        v.pipe(
          v.any(),
          v.description(
            'The major version of the service template that was used to create the service pipeline.',
          ),
        ),
      ]),
      templateMinorVersion: v.intersect([
        TemplateVersionPartSchema,
        v.pipe(
          v.any(),
          v.description(
            'The minor version of the service template that was used to create the service pipeline.',
          ),
        ),
      ]),
      templateName: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the service template that was used to create the service pipeline.',
          ),
        ),
      ]),
    }),
    v.description('Detailed data of an Proton service instance pipeline resource.'),
  ),
  v.metadata({ ref: 'ServicePipeline' }),
)

export type ServicePipeline = v.InferOutput<typeof ServicePipelineSchema>

export const CancelServicePipelineDeploymentOutputSchema = v.pipe(
  v.object({
    pipeline: v.intersect([
      ServicePipelineSchema,
      v.pipe(v.any(), v.description("The service pipeline detail data that's returned by Proton.")),
    ]),
  }),
  v.metadata({ ref: 'CancelServicePipelineDeploymentOutput' }),
)

export type CancelServicePipelineDeploymentOutput = v.InferOutput<
  typeof CancelServicePipelineDeploymentOutputSchema
>

export const CancelServicePipelineDeploymentInputSchema = v.pipe(
  v.object({
    serviceName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the service with the service pipeline deployment to cancel.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'CancelServicePipelineDeploymentInput' }),
)

export type CancelServicePipelineDeploymentInput = v.InferOutput<
  typeof CancelServicePipelineDeploymentInputSchema
>

export const CreateComponentOutputSchema = v.pipe(
  v.object({
    component: v.intersect([
      ComponentSchema,
      v.pipe(v.any(), v.description('The detailed data of the created component.')),
    ]),
  }),
  v.metadata({ ref: 'CreateComponentOutput' }),
)

export type CreateComponentOutput = v.InferOutput<typeof CreateComponentOutputSchema>

export const ClientTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[!-~]*$/), v.minCodePoints(0), v.maxCodePoints(64)),
  v.metadata({ ref: 'ClientToken' }),
)

export type ClientToken = v.InferOutput<typeof ClientTokenSchema>

export const TemplateManifestContentsSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'TemplateManifestContents' }),
)

export type TemplateManifestContents = v.InferOutput<typeof TemplateManifestContentsSchema>

export const TagKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.object({
      key: v.intersect([
        TagKeySchema,
        v.pipe(v.any(), v.description('The key of the resource tag.')),
      ]),
      value: v.intersect([
        TagValueSchema,
        v.pipe(v.any(), v.description('The value of the resource tag.')),
      ]),
    }),
    v.description('A description of a resource tag.'),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(
  v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(50)),
  v.metadata({ ref: 'TagList' }),
)

export type TagList = v.InferOutput<typeof TagListSchema>

export const TemplateFileContentsSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(51200)),
  v.metadata({ ref: 'TemplateFileContents' }),
)

export type TemplateFileContents = v.InferOutput<typeof TemplateFileContentsSchema>

export const CreateComponentInputSchema = v.pipe(
  v.object({
    clientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(v.any(), v.description('The client token for the created component.')),
      ]),
    ),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(
          v.any(),
          v.description('An optional customer-provided description of the component.'),
        ),
      ]),
    ),
    environmentName: v.optional(
      v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The name of the Proton environment that you want to associate this component with. You must specify this when you don't specify <code>serviceInstanceName</code> and <code>serviceName</code>.",
          ),
        ),
      ]),
    ),
    manifest: v.intersect([
      TemplateManifestContentsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A path to a manifest file that lists the Infrastructure as Code (IaC) file, template language, and rendering engine for infrastructure that a custom component provisions.',
        ),
      ),
    ]),
    name: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The customer-provided name of the component.')),
    ]),
    serviceInstanceName: v.optional(
      v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The name of the service instance that you want to attach this component to. If you don't specify this, the component isn't attached to any service instance. Specify both <code>serviceInstanceName</code> and <code>serviceName</code> or neither of them.",
          ),
        ),
      ]),
    ),
    serviceName: v.optional(
      v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The name of the service that <code>serviceInstanceName</code> is associated with. If you don't specify this, the component isn't attached to any service instance. Specify both <code>serviceInstanceName</code> and <code>serviceName</code> or neither of them.",
          ),
        ),
      ]),
    ),
    serviceSpec: v.optional(
      v.intersect([
        SpecContentsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The service spec that you want the component to use to access service inputs. Set this only when you attach the component to a service instance.',
          ),
        ),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An optional list of metadata items that you can associate with the Proton component. A tag is a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    templateFile: v.intersect([
      TemplateFileContentsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A path to the Infrastructure as Code (IaC) file describing infrastructure that a custom component provisions.</p> <note> <p>Components support a single IaC file, even if you use Terraform as your template language.</p> </note>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateComponentInput' }),
)

export type CreateComponentInput = v.InferOutput<typeof CreateComponentInputSchema>

export const ServiceQuotaExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceQuotaExceededException' }),
)

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const CreateEnvironmentOutputSchema = v.pipe(
  v.object({
    environment: v.intersect([
      EnvironmentSchema,
      v.pipe(v.any(), v.description("The environment detail data that's returned by Proton.")),
    ]),
  }),
  v.metadata({ ref: 'CreateEnvironmentOutput' }),
)

export type CreateEnvironmentOutput = v.InferOutput<typeof CreateEnvironmentOutputSchema>

export const RepositoryBranchInputSchema = v.pipe(
  v.pipe(
    v.object({
      branch: v.intersect([
        GitBranchNameSchema,
        v.pipe(v.any(), v.description('The repository branch.')),
      ]),
      name: v.intersect([
        RepositoryNameSchema,
        v.pipe(v.any(), v.description('The repository name.')),
      ]),
      provider: v.intersect([
        RepositoryProviderSchema,
        v.pipe(v.any(), v.description('The repository provider.')),
      ]),
    }),
    v.description('Detail input data for a linked repository branch.'),
  ),
  v.metadata({ ref: 'RepositoryBranchInput' }),
)

export type RepositoryBranchInput = v.InferOutput<typeof RepositoryBranchInputSchema>

export const CreateEnvironmentInputSchema = v.pipe(
  v.object({
    codebuildRoleArn: v.optional(
      v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the IAM service role that allows Proton to provision infrastructure using CodeBuild-based provisioning on your behalf.</p> <p>To use CodeBuild-based provisioning for the environment or for any service instance running in the environment, specify either the <code>environmentAccountConnectionId</code> or <code>codebuildRoleArn</code> parameter.</p>',
          ),
        ),
      ]),
    ),
    componentRoleArn: v.optional(
      v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the IAM service role that Proton uses when provisioning directly defined components in this environment. It determines the scope of infrastructure that a component can provision.</p> <p>You must specify <code>componentRoleArn</code> to allow directly defined components to be associated with this environment.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(
          v.any(),
          v.description("A description of the environment that's being created and deployed."),
        ),
      ]),
    ),
    environmentAccountConnectionId: v.optional(
      v.intersect([
        EnvironmentAccountConnectionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ID of the environment account connection that you provide if you\'re provisioning your environment infrastructure resources to an environment account. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-env-account-connections.html">Environment account connections</a> in the <i>Proton User guide</i>.</p> <p>To use Amazon Web Services-managed provisioning for the environment, specify either the <code>environmentAccountConnectionId</code> or <code>protonServiceRoleArn</code> parameter and omit the <code>provisioningRepository</code> parameter.</p>',
          ),
        ),
      ]),
    ),
    name: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the environment.')),
    ]),
    protonServiceRoleArn: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the Proton service role that allows Proton to make calls to other services on your behalf.</p> <p>To use Amazon Web Services-managed provisioning for the environment, specify either the <code>environmentAccountConnectionId</code> or <code>protonServiceRoleArn</code> parameter and omit the <code>provisioningRepository</code> parameter.</p>',
          ),
        ),
      ]),
    ),
    provisioningRepository: v.optional(
      v.intersect([
        RepositoryBranchInputSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The linked repository that you use to host your rendered infrastructure templates for self-managed provisioning. A linked repository is a repository that has been registered with Proton. For more information, see <a>CreateRepository</a>.</p> <p>To use self-managed provisioning for the environment, specify this parameter and omit the <code>environmentAccountConnectionId</code> and <code>protonServiceRoleArn</code> parameters.</p>',
          ),
        ),
      ]),
    ),
    spec: v.intersect([
      SpecContentsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A YAML formatted string that provides inputs as defined in the environment template bundle schema file. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-environments.html">Environments</a> in the <i>Proton User Guide</i>.',
        ),
      ),
    ]),
    tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An optional list of metadata items that you can associate with the Proton environment. A tag is a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    templateMajorVersion: v.intersect([
      TemplateVersionPartSchema,
      v.pipe(v.any(), v.description('The major version of the environment template.')),
    ]),
    templateMinorVersion: v.optional(
      v.intersect([
        TemplateVersionPartSchema,
        v.pipe(v.any(), v.description('The minor version of the environment template.')),
      ]),
    ),
    templateName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the environment template. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-templates.html">Environment Templates</a> in the <i>Proton User Guide</i>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateEnvironmentInput' }),
)

export type CreateEnvironmentInput = v.InferOutput<typeof CreateEnvironmentInputSchema>

export const CreateEnvironmentAccountConnectionOutputSchema = v.pipe(
  v.object({
    environmentAccountConnection: v.intersect([
      EnvironmentAccountConnectionSchema,
      v.pipe(
        v.any(),
        v.description("The environment account connection detail data that's returned by Proton."),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateEnvironmentAccountConnectionOutput' }),
)

export type CreateEnvironmentAccountConnectionOutput = v.InferOutput<
  typeof CreateEnvironmentAccountConnectionOutputSchema
>

export const CreateEnvironmentAccountConnectionInputSchema = v.pipe(
  v.object({
    clientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'When included, if two identical requests are made with the same client token, Proton returns the environment account connection that the first request created.',
          ),
        ),
      ]),
    ),
    codebuildRoleArn: v.optional(
      v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of an IAM service role in the environment account. Proton uses this role to provision infrastructure resources using CodeBuild-based provisioning in the associated environment account.',
          ),
        ),
      ]),
    ),
    componentRoleArn: v.optional(
      v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the IAM service role that Proton uses when provisioning directly defined components in the associated environment account. It determines the scope of infrastructure that a component can provision in the account.</p> <p>You must specify <code>componentRoleArn</code> to allow directly defined components to be associated with any environments running in this account.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    environmentName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "The name of the Proton environment that's created in the associated management account.",
        ),
      ),
    ]),
    managementAccountId: v.intersect([
      AwsAccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the management account that accepts or rejects the environment account connection. You create and manage the Proton environment in this account. If the management account accepts the environment account connection, Proton can use the associated IAM role to provision environment infrastructure resources in the associated environment account.',
        ),
      ),
    ]),
    roleArn: v.optional(
      v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Amazon Resource Name (ARN) of the IAM service role that's created in the environment account. Proton uses this role to provision infrastructure resources in the associated environment account.",
          ),
        ),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An optional list of metadata items that you can associate with the Proton environment account connection. A tag is a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateEnvironmentAccountConnectionInput' }),
)

export type CreateEnvironmentAccountConnectionInput = v.InferOutput<
  typeof CreateEnvironmentAccountConnectionInputSchema
>

export const EnvironmentTemplateArnSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'EnvironmentTemplateArn' }),
)

export type EnvironmentTemplateArn = v.InferOutput<typeof EnvironmentTemplateArnSchema>

export const DisplayNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'DisplayName' }),
)

export type DisplayName = v.InferOutput<typeof DisplayNameSchema>

export const FullTemplateVersionNumberSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^(0|([1-9]{1}\d*)).(0|([1-9]{1}\d*))$/),
    v.minCodePoints(1),
    v.maxCodePoints(10),
  ),
  v.metadata({ ref: 'FullTemplateVersionNumber' }),
)

export type FullTemplateVersionNumber = v.InferOutput<typeof FullTemplateVersionNumberSchema>

export const EnvironmentTemplateSchema = v.pipe(
  v.pipe(
    v.object({
      arn: v.intersect([
        EnvironmentTemplateArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the environment template.'),
        ),
      ]),
      createdAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time when the environment template was created.')),
      ]),
      description: v.optional(
        v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description('A description of the environment template.')),
        ]),
      ),
      displayName: v.optional(
        v.intersect([
          DisplayNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the environment template as displayed in the developer interface.',
            ),
          ),
        ]),
      ),
      encryptionKey: v.optional(
        v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description('The customer provided encryption key for the environment template.'),
          ),
        ]),
      ),
      lastModifiedAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time when the environment template was last modified.')),
      ]),
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the environment template.')),
      ]),
      provisioning: v.optional(
        v.intersect([
          ProvisioningSchema,
          v.pipe(
            v.any(),
            v.description(
              'When included, indicates that the environment template is for customer provisioned and managed infrastructure.',
            ),
          ),
        ]),
      ),
      recommendedVersion: v.optional(
        v.intersect([
          FullTemplateVersionNumberSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the recommended version of the environment template.'),
          ),
        ]),
      ),
    }),
    v.description('The environment template data.'),
  ),
  v.metadata({ ref: 'EnvironmentTemplate' }),
)

export type EnvironmentTemplate = v.InferOutput<typeof EnvironmentTemplateSchema>

export const CreateEnvironmentTemplateOutputSchema = v.pipe(
  v.object({
    environmentTemplate: v.intersect([
      EnvironmentTemplateSchema,
      v.pipe(
        v.any(),
        v.description("The environment template detail data that's returned by Proton."),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateEnvironmentTemplateOutput' }),
)

export type CreateEnvironmentTemplateOutput = v.InferOutput<
  typeof CreateEnvironmentTemplateOutputSchema
>

export const CreateEnvironmentTemplateInputSchema = v.pipe(
  v.object({
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description of the environment template.')),
      ]),
    ),
    displayName: v.optional(
      v.intersect([
        DisplayNameSchema,
        v.pipe(
          v.any(),
          v.description('The environment template name as displayed in the developer interface.'),
        ),
      ]),
    ),
    encryptionKey: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('A customer provided encryption key that Proton uses to encrypt data.'),
        ),
      ]),
    ),
    name: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the environment template.')),
    ]),
    provisioning: v.optional(
      v.intersect([
        ProvisioningSchema,
        v.pipe(
          v.any(),
          v.description(
            'When included, indicates that the environment template is for customer provisioned and managed infrastructure.',
          ),
        ),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An optional list of metadata items that you can associate with the Proton environment template. A tag is a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateEnvironmentTemplateInput' }),
)

export type CreateEnvironmentTemplateInput = v.InferOutput<
  typeof CreateEnvironmentTemplateInputSchema
>

export const EnvironmentTemplateVersionArnSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'EnvironmentTemplateVersionArn' }),
)

export type EnvironmentTemplateVersionArn = v.InferOutput<
  typeof EnvironmentTemplateVersionArnSchema
>

export const TemplateSchemaSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(51200)),
  v.metadata({ ref: 'TemplateSchema' }),
)

export type TemplateSchema = v.InferOutput<typeof TemplateSchemaSchema>

export const TemplateVersionStatusSchema = v.pipe(
  v.picklist(['REGISTRATION_IN_PROGRESS', 'REGISTRATION_FAILED', 'DRAFT', 'PUBLISHED']),
  v.metadata({ ref: 'TemplateVersionStatus' }),
)

export type TemplateVersionStatus = v.InferOutput<typeof TemplateVersionStatusSchema>

export const EnvironmentTemplateVersionSchema = v.pipe(
  v.pipe(
    v.object({
      arn: v.intersect([
        EnvironmentTemplateVersionArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the version of an environment template.',
          ),
        ),
      ]),
      createdAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time when the version of an environment template was created.'),
        ),
      ]),
      description: v.optional(
        v.intersect([
          DescriptionSchema,
          v.pipe(
            v.any(),
            v.description('A description of the minor version of an environment template.'),
          ),
        ]),
      ),
      lastModifiedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time when the version of an environment template was last modified.'),
        ),
      ]),
      majorVersion: v.intersect([
        TemplateVersionPartSchema,
        v.pipe(
          v.any(),
          v.description(
            "The latest major version that's associated with the version of an environment template.",
          ),
        ),
      ]),
      minorVersion: v.intersect([
        TemplateVersionPartSchema,
        v.pipe(v.any(), v.description('The minor version of an environment template.')),
      ]),
      recommendedMinorVersion: v.optional(
        v.intersect([
          TemplateVersionPartSchema,
          v.pipe(
            v.any(),
            v.description('The recommended minor version of the environment template.'),
          ),
        ]),
      ),
      schema: v.optional(
        v.intersect([
          TemplateSchemaSchema,
          v.pipe(v.any(), v.description('The schema of the version of an environment template.')),
        ]),
      ),
      status: v.intersect([
        TemplateVersionStatusSchema,
        v.pipe(v.any(), v.description('The status of the version of an environment template.')),
      ]),
      statusMessage: v.optional(
        v.intersect([
          StatusMessageSchema,
          v.pipe(
            v.any(),
            v.description('The status message of the version of an environment template.'),
          ),
        ]),
      ),
      templateName: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the version of an environment template.')),
      ]),
    }),
    v.description('The environment template version data.'),
  ),
  v.metadata({ ref: 'EnvironmentTemplateVersion' }),
)

export type EnvironmentTemplateVersion = v.InferOutput<typeof EnvironmentTemplateVersionSchema>

export const CreateEnvironmentTemplateVersionOutputSchema = v.pipe(
  v.object({
    environmentTemplateVersion: v.intersect([
      EnvironmentTemplateVersionSchema,
      v.pipe(
        v.any(),
        v.description("The environment template detail data that's returned by Proton."),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateEnvironmentTemplateVersionOutput' }),
)

export type CreateEnvironmentTemplateVersionOutput = v.InferOutput<
  typeof CreateEnvironmentTemplateVersionOutputSchema
>

export const S3BucketSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[a-z0-9]+[a-z0-9-\.]+[a-z0-9]+$/),
    v.minCodePoints(3),
    v.maxCodePoints(63),
  ),
  v.metadata({ ref: 'S3Bucket' }),
)

export type S3Bucket = v.InferOutput<typeof S3BucketSchema>

export const S3KeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'S3Key' }),
)

export type S3Key = v.InferOutput<typeof S3KeySchema>

export const S3ObjectSourceSchema = v.pipe(
  v.pipe(
    v.object({
      bucket: v.intersect([
        S3BucketSchema,
        v.pipe(
          v.any(),
          v.description('The name of the S3 bucket that contains a template bundle.'),
        ),
      ]),
      key: v.intersect([
        S3KeySchema,
        v.pipe(
          v.any(),
          v.description('The path to the S3 bucket that contains a template bundle.'),
        ),
      ]),
    }),
    v.description('Template bundle S3 bucket data.'),
  ),
  v.metadata({ ref: 'S3ObjectSource' }),
)

export type S3ObjectSource = v.InferOutput<typeof S3ObjectSourceSchema>

export const TemplateVersionSourceInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        s3: v.intersect([
          S3ObjectSourceSchema,
          v.pipe(
            v.any(),
            v.description(
              'An S3 source object that includes the template bundle S3 path and name for a template minor version.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Template version source data.'),
  ),
  v.metadata({ ref: 'TemplateVersionSourceInput' }),
)

export type TemplateVersionSourceInput = v.InferOutput<typeof TemplateVersionSourceInputSchema>

export const CreateEnvironmentTemplateVersionInputSchema = v.pipe(
  v.object({
    clientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'When included, if two identical requests are made with the same client token, Proton returns the environment template version that the first request created.',
          ),
        ),
      ]),
    ),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(
          v.any(),
          v.description('A description of the new version of an environment template.'),
        ),
      ]),
    ),
    majorVersion: v.optional(
      v.intersect([
        TemplateVersionPartSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>To create a new minor version of the environment template, include <code>major Version</code>.</p> <p>To create a new major and minor version of the environment template, exclude <code>major Version</code>.</p>',
          ),
        ),
      ]),
    ),
    source: v.intersect([
      TemplateVersionSourceInputSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that includes the template bundle S3 bucket path and name for the new version of an template.',
        ),
      ),
    ]),
    tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An optional list of metadata items that you can associate with the Proton environment template version. A tag is a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    templateName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the environment template.')),
    ]),
  }),
  v.metadata({ ref: 'CreateEnvironmentTemplateVersionInput' }),
)

export type CreateEnvironmentTemplateVersionInput = v.InferOutput<
  typeof CreateEnvironmentTemplateVersionInputSchema
>

export const RepositorySchema = v.pipe(
  v.pipe(
    v.object({
      arn: v.intersect([
        RepositoryArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the linked repository.')),
      ]),
      connectionArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of your AWS CodeStar connection that connects Proton to your repository provider account.',
          ),
        ),
      ]),
      encryptionKey: v.optional(
        v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('Your customer Amazon Web Services KMS encryption key.')),
        ]),
      ),
      name: v.intersect([
        RepositoryNameSchema,
        v.pipe(v.any(), v.description('The repository name.')),
      ]),
      provider: v.intersect([
        RepositoryProviderSchema,
        v.pipe(v.any(), v.description('The repository provider.')),
      ]),
    }),
    v.description(
      'Detailed data of a linked repository—a repository that has been registered with Proton.',
    ),
  ),
  v.metadata({ ref: 'Repository' }),
)

export type Repository = v.InferOutput<typeof RepositorySchema>

export const CreateRepositoryOutputSchema = v.pipe(
  v.object({
    repository: v.intersect([
      RepositorySchema,
      v.pipe(
        v.any(),
        v.description("The repository link's detail data that's returned by Proton."),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateRepositoryOutput' }),
)

export type CreateRepositoryOutput = v.InferOutput<typeof CreateRepositoryOutputSchema>

export const CreateRepositoryInputSchema = v.pipe(
  v.object({
    connectionArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of your AWS CodeStar connection that connects Proton to your repository provider account. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/setting-up-for-service.html">Setting up for Proton</a> in the <i>Proton User Guide</i>.',
        ),
      ),
    ]),
    encryptionKey: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of your customer Amazon Web Services Key Management Service (Amazon Web Services KMS) key.',
          ),
        ),
      ]),
    ),
    name: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description('The repository name (for example, <code>myrepos/myrepo</code>).'),
      ),
    ]),
    provider: v.intersect([
      RepositoryProviderSchema,
      v.pipe(v.any(), v.description('The repository provider.')),
    ]),
    tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An optional list of metadata items that you can associate with the Proton repository. A tag is a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateRepositoryInput' }),
)

export type CreateRepositoryInput = v.InferOutput<typeof CreateRepositoryInputSchema>

export const ServiceArnSchema = v.pipe(v.string(), v.metadata({ ref: 'ServiceArn' }))

export type ServiceArn = v.InferOutput<typeof ServiceArnSchema>

export const RepositoryIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
  v.metadata({ ref: 'RepositoryId' }),
)

export type RepositoryId = v.InferOutput<typeof RepositoryIdSchema>

export const ServiceStatusSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ServiceStatus' }),
)

export type ServiceStatus = v.InferOutput<typeof ServiceStatusSchema>

export const ServiceSchema = v.pipe(
  v.pipe(
    v.object({
      arn: v.intersect([
        ServiceArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the service.')),
      ]),
      branchName: v.optional(
        v.intersect([
          GitBranchNameSchema,
          v.pipe(
            v.any(),
            v.description(
              "The name of the code repository branch that holds the code that's deployed in Proton.",
            ),
          ),
        ]),
      ),
      createdAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time when the service was created.')),
      ]),
      description: v.optional(
        v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description('A description of the service.')),
        ]),
      ),
      lastModifiedAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time when the service was last modified.')),
      ]),
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the service.')),
      ]),
      pipeline: v.optional(
        v.intersect([
          ServicePipelineSchema,
          v.pipe(v.any(), v.description('The service pipeline detail data.')),
        ]),
      ),
      repositoryConnectionArn: v.optional(
        v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the repository connection. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/setting-up-for-service.html#setting-up-vcontrol">Setting up an AWS CodeStar connection</a> in the <i>Proton User Guide</i>.',
            ),
          ),
        ]),
      ),
      repositoryId: v.optional(
        v.intersect([
          RepositoryIdSchema,
          v.pipe(v.any(), v.description('The ID of the source code repository.')),
        ]),
      ),
      spec: v.intersect([
        SpecContentsSchema,
        v.pipe(v.any(), v.description('The formatted specification that defines the service.')),
      ]),
      status: v.intersect([
        ServiceStatusSchema,
        v.pipe(v.any(), v.description('The status of the service.')),
      ]),
      statusMessage: v.optional(
        v.intersect([
          StatusMessageSchema,
          v.pipe(v.any(), v.description('A service status message.')),
        ]),
      ),
      templateName: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the service template.')),
      ]),
    }),
    v.description('Detailed data of an Proton service resource.'),
  ),
  v.metadata({ ref: 'Service' }),
)

export type Service = v.InferOutput<typeof ServiceSchema>

export const CreateServiceOutputSchema = v.pipe(
  v.object({
    service: v.intersect([
      ServiceSchema,
      v.pipe(v.any(), v.description("The service detail data that's returned by Proton.")),
    ]),
  }),
  v.metadata({ ref: 'CreateServiceOutput' }),
)

export type CreateServiceOutput = v.InferOutput<typeof CreateServiceOutputSchema>

export const CreateServiceInputSchema = v.pipe(
  v.object({
    branchName: v.optional(
      v.intersect([
        GitBranchNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The name of the code repository branch that holds the code that's deployed in Proton. <i>Don't</i> include this parameter if your service template <i>doesn't</i> include a service pipeline.",
          ),
        ),
      ]),
    ),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description of the Proton service.')),
      ]),
    ),
    name: v.intersect([ResourceNameSchema, v.pipe(v.any(), v.description('The service name.'))]),
    repositoryConnectionArn: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the repository connection. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/setting-up-for-service.html#setting-up-vcontrol">Setting up an AWS CodeStar connection</a> in the <i>Proton User Guide</i>. <i>Don\'t</i> include this parameter if your service template <i>doesn\'t</i> include a service pipeline.',
          ),
        ),
      ]),
    ),
    repositoryId: v.optional(
      v.intersect([
        RepositoryIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The ID of the code repository. <i>Don't</i> include this parameter if your service template <i>doesn't</i> include a service pipeline.",
          ),
        ),
      ]),
    ),
    spec: v.intersect([
      SpecContentsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A link to a spec file that provides inputs as defined in the service template bundle schema file. The spec file is in YAML format. <i>Don’t</i> include pipeline inputs in the spec if your service template <i>doesn’t</i> include a service pipeline. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-create-svc.html">Create a service</a> in the <i>Proton User Guide</i>.',
        ),
      ),
    ]),
    tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An optional list of metadata items that you can associate with the Proton service. A tag is a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    templateMajorVersion: v.intersect([
      TemplateVersionPartSchema,
      v.pipe(
        v.any(),
        v.description(
          'The major version of the service template that was used to create the service.',
        ),
      ),
    ]),
    templateMinorVersion: v.optional(
      v.intersect([
        TemplateVersionPartSchema,
        v.pipe(
          v.any(),
          v.description(
            'The minor version of the service template that was used to create the service.',
          ),
        ),
      ]),
    ),
    templateName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description("The name of the service template that's used to create the service."),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateServiceInput' }),
)

export type CreateServiceInput = v.InferOutput<typeof CreateServiceInputSchema>

export const CreateServiceInstanceOutputSchema = v.pipe(
  v.object({
    serviceInstance: v.intersect([
      ServiceInstanceSchema,
      v.pipe(v.any(), v.description('The detailed data of the service instance being created.')),
    ]),
  }),
  v.metadata({ ref: 'CreateServiceInstanceOutput' }),
)

export type CreateServiceInstanceOutput = v.InferOutput<typeof CreateServiceInstanceOutputSchema>

export const CreateServiceInstanceInputSchema = v.pipe(
  v.object({
    clientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(v.any(), v.description('The client token of the service instance to create.')),
      ]),
    ),
    name: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the service instance to create.')),
    ]),
    serviceName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the service the service instance is added to.')),
    ]),
    spec: v.intersect([
      SpecContentsSchema,
      v.pipe(v.any(), v.description('The spec for the service instance you want to create.')),
    ]),
    tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An optional list of metadata items that you can associate with the Proton service instance. A tag is a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    templateMajorVersion: v.optional(
      v.intersect([
        TemplateVersionPartSchema,
        v.pipe(
          v.any(),
          v.description(
            'To create a new major and minor version of the service template, <i>exclude</i> <code>major Version</code>.',
          ),
        ),
      ]),
    ),
    templateMinorVersion: v.optional(
      v.intersect([
        TemplateVersionPartSchema,
        v.pipe(
          v.any(),
          v.description(
            'To create a new minor version of the service template, include a <code>major Version</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateServiceInstanceInput' }),
)

export type CreateServiceInstanceInput = v.InferOutput<typeof CreateServiceInstanceInputSchema>

export const OpsFilePathSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096)),
  v.metadata({ ref: 'OpsFilePath' }),
)

export type OpsFilePath = v.InferOutput<typeof OpsFilePathSchema>

export const ServiceSyncConfigSchema = v.pipe(
  v.pipe(
    v.object({
      branch: v.intersect([
        GitBranchNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the code repository branch that holds the service code Proton will sync with.',
          ),
        ),
      ]),
      filePath: v.intersect([
        OpsFilePathSchema,
        v.pipe(v.any(), v.description('The file path to the service sync configuration file.')),
      ]),
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the code repository that holds the service code Proton will sync with.',
          ),
        ),
      ]),
      repositoryProvider: v.intersect([
        RepositoryProviderSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the repository provider that holds the repository Proton will sync with.',
          ),
        ),
      ]),
      serviceName: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the service that the service instance is added to.'),
        ),
      ]),
    }),
    v.description('Detailed data of the service sync configuration.'),
  ),
  v.metadata({ ref: 'ServiceSyncConfig' }),
)

export type ServiceSyncConfig = v.InferOutput<typeof ServiceSyncConfigSchema>

export const CreateServiceSyncConfigOutputSchema = v.pipe(
  v.partial(
    v.object({
      serviceSyncConfig: v.intersect([
        ServiceSyncConfigSchema,
        v.pipe(v.any(), v.description('The detailed data of the Proton Ops file.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateServiceSyncConfigOutput' }),
)

export type CreateServiceSyncConfigOutput = v.InferOutput<
  typeof CreateServiceSyncConfigOutputSchema
>

export const CreateServiceSyncConfigInputSchema = v.pipe(
  v.object({
    branch: v.intersect([
      GitBranchNameSchema,
      v.pipe(v.any(), v.description('The repository branch for your Proton Ops file.')),
    ]),
    filePath: v.intersect([
      OpsFilePathSchema,
      v.pipe(v.any(), v.description('The path to the Proton Ops file.')),
    ]),
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(v.any(), v.description('The repository name.')),
    ]),
    repositoryProvider: v.intersect([
      RepositoryProviderSchema,
      v.pipe(v.any(), v.description('The provider type for your repository.')),
    ]),
    serviceName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the service the Proton Ops file is for.')),
    ]),
  }),
  v.metadata({ ref: 'CreateServiceSyncConfigInput' }),
)

export type CreateServiceSyncConfigInput = v.InferOutput<typeof CreateServiceSyncConfigInputSchema>

export const ServiceTemplateArnSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ServiceTemplateArn' }),
)

export type ServiceTemplateArn = v.InferOutput<typeof ServiceTemplateArnSchema>

export const ServiceTemplateSchema = v.pipe(
  v.pipe(
    v.object({
      arn: v.intersect([
        ServiceTemplateArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the service template.')),
      ]),
      createdAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time when the service template was created.')),
      ]),
      description: v.optional(
        v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description('A description of the service template.')),
        ]),
      ),
      displayName: v.optional(
        v.intersect([
          DisplayNameSchema,
          v.pipe(
            v.any(),
            v.description('The service template name as displayed in the developer interface.'),
          ),
        ]),
      ),
      encryptionKey: v.optional(
        v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              "The customer provided service template encryption key that's used to encrypt data.",
            ),
          ),
        ]),
      ),
      lastModifiedAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time when the service template was last modified.')),
      ]),
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the service template.')),
      ]),
      pipelineProvisioning: v.optional(
        v.intersect([
          ProvisioningSchema,
          v.pipe(
            v.any(),
            v.description(
              "If <code>pipelineProvisioning</code> is <code>true</code>, a service pipeline is included in the service template. Otherwise, a service pipeline <i>isn't</i> included in the service template.",
            ),
          ),
        ]),
      ),
      recommendedVersion: v.optional(
        v.intersect([
          FullTemplateVersionNumberSchema,
          v.pipe(v.any(), v.description('The recommended version of the service template.')),
        ]),
      ),
    }),
    v.description('Detailed data of an Proton service template resource.'),
  ),
  v.metadata({ ref: 'ServiceTemplate' }),
)

export type ServiceTemplate = v.InferOutput<typeof ServiceTemplateSchema>

export const CreateServiceTemplateOutputSchema = v.pipe(
  v.object({
    serviceTemplate: v.intersect([
      ServiceTemplateSchema,
      v.pipe(v.any(), v.description("The service template detail data that's returned by Proton.")),
    ]),
  }),
  v.metadata({ ref: 'CreateServiceTemplateOutput' }),
)

export type CreateServiceTemplateOutput = v.InferOutput<typeof CreateServiceTemplateOutputSchema>

export const CreateServiceTemplateInputSchema = v.pipe(
  v.object({
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description of the service template.')),
      ]),
    ),
    displayName: v.optional(
      v.intersect([
        DisplayNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the service template as displayed in the developer interface.',
          ),
        ),
      ]),
    ),
    encryptionKey: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description("A customer provided encryption key that's used to encrypt data."),
        ),
      ]),
    ),
    name: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the service template.')),
    ]),
    pipelineProvisioning: v.optional(
      v.intersect([
        ProvisioningSchema,
        v.pipe(
          v.any(),
          v.description(
            "By default, Proton provides a service pipeline for your service. When this parameter is included, it indicates that an Proton service pipeline <i>isn't</i> provided for your service. After it's included, it <i>can't</i> be changed. For more information, see <a href=\"https://docs.aws.amazon.com/proton/latest/userguide/ag-template-authoring.html#ag-template-bundles\">Template bundles</a> in the <i>Proton User Guide</i>.",
          ),
        ),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An optional list of metadata items that you can associate with the Proton service template. A tag is a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateServiceTemplateInput' }),
)

export type CreateServiceTemplateInput = v.InferOutput<typeof CreateServiceTemplateInputSchema>

export const ServiceTemplateVersionArnSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ServiceTemplateVersionArn' }),
)

export type ServiceTemplateVersionArn = v.InferOutput<typeof ServiceTemplateVersionArnSchema>

export const CompatibleEnvironmentTemplateSchema = v.pipe(
  v.pipe(
    v.object({
      majorVersion: v.intersect([
        TemplateVersionPartSchema,
        v.pipe(v.any(), v.description('The major version of the compatible environment template.')),
      ]),
      templateName: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The compatible environment template name.')),
      ]),
    }),
    v.description('Compatible environment template data.'),
  ),
  v.metadata({ ref: 'CompatibleEnvironmentTemplate' }),
)

export type CompatibleEnvironmentTemplate = v.InferOutput<
  typeof CompatibleEnvironmentTemplateSchema
>

export const CompatibleEnvironmentTemplateListSchema = v.pipe(
  v.array(CompatibleEnvironmentTemplateSchema),
  v.metadata({ ref: 'CompatibleEnvironmentTemplateList' }),
)

export type CompatibleEnvironmentTemplateList = v.InferOutput<
  typeof CompatibleEnvironmentTemplateListSchema
>

export const ServiceTemplateSupportedComponentSourceTypeSchema = v.pipe(
  v.literal('DIRECTLY_DEFINED'),
  v.metadata({ ref: 'ServiceTemplateSupportedComponentSourceType' }),
)

export type ServiceTemplateSupportedComponentSourceType = v.InferOutput<
  typeof ServiceTemplateSupportedComponentSourceTypeSchema
>

export const ServiceTemplateSupportedComponentSourceInputListSchema = v.pipe(
  v.array(ServiceTemplateSupportedComponentSourceTypeSchema),
  v.metadata({ ref: 'ServiceTemplateSupportedComponentSourceInputList' }),
)

export type ServiceTemplateSupportedComponentSourceInputList = v.InferOutput<
  typeof ServiceTemplateSupportedComponentSourceInputListSchema
>

export const ServiceTemplateVersionSchema = v.pipe(
  v.pipe(
    v.object({
      arn: v.intersect([
        ServiceTemplateVersionArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the version of a service template.'),
        ),
      ]),
      compatibleEnvironmentTemplates: v.intersect([
        CompatibleEnvironmentTemplateListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of compatible environment template names for the major version of a service template.',
          ),
        ),
      ]),
      createdAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time when the version of a service template was created.'),
        ),
      ]),
      description: v.optional(
        v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description('A description of the version of a service template.')),
        ]),
      ),
      lastModifiedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time when the version of a service template was last modified.'),
        ),
      ]),
      majorVersion: v.intersect([
        TemplateVersionPartSchema,
        v.pipe(
          v.any(),
          v.description(
            "The latest major version that's associated with the version of a service template.",
          ),
        ),
      ]),
      minorVersion: v.intersect([
        TemplateVersionPartSchema,
        v.pipe(v.any(), v.description('The minor version of a service template.')),
      ]),
      recommendedMinorVersion: v.optional(
        v.intersect([
          TemplateVersionPartSchema,
          v.pipe(v.any(), v.description('The recommended minor version of the service template.')),
        ]),
      ),
      schema: v.optional(
        v.intersect([
          TemplateSchemaSchema,
          v.pipe(v.any(), v.description('The schema of the version of a service template.')),
        ]),
      ),
      status: v.intersect([
        TemplateVersionStatusSchema,
        v.pipe(v.any(), v.description('The service template version status.')),
      ]),
      statusMessage: v.optional(
        v.intersect([
          StatusMessageSchema,
          v.pipe(v.any(), v.description('A service template version status message.')),
        ]),
      ),
      supportedComponentSources: v.optional(
        v.intersect([
          ServiceTemplateSupportedComponentSourceInputListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>An array of supported component sources. Components with supported sources can be attached to service instances based on this service template version.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      templateName: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the version of a service template.')),
      ]),
    }),
    v.description('Detailed data of an Proton service template version resource.'),
  ),
  v.metadata({ ref: 'ServiceTemplateVersion' }),
)

export type ServiceTemplateVersion = v.InferOutput<typeof ServiceTemplateVersionSchema>

export const CreateServiceTemplateVersionOutputSchema = v.pipe(
  v.object({
    serviceTemplateVersion: v.intersect([
      ServiceTemplateVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          "The service template version summary of detail data that's returned by Proton.",
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateServiceTemplateVersionOutput' }),
)

export type CreateServiceTemplateVersionOutput = v.InferOutput<
  typeof CreateServiceTemplateVersionOutputSchema
>

export const CompatibleEnvironmentTemplateInputSchema = v.pipe(
  v.pipe(
    v.object({
      majorVersion: v.intersect([
        TemplateVersionPartSchema,
        v.pipe(v.any(), v.description('The major version of the compatible environment template.')),
      ]),
      templateName: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The compatible environment template name.')),
      ]),
    }),
    v.description('Compatible environment template data.'),
  ),
  v.metadata({ ref: 'CompatibleEnvironmentTemplateInput' }),
)

export type CompatibleEnvironmentTemplateInput = v.InferOutput<
  typeof CompatibleEnvironmentTemplateInputSchema
>

export const CompatibleEnvironmentTemplateInputListSchema = v.pipe(
  v.pipe(v.array(CompatibleEnvironmentTemplateInputSchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'CompatibleEnvironmentTemplateInputList' }),
)

export type CompatibleEnvironmentTemplateInputList = v.InferOutput<
  typeof CompatibleEnvironmentTemplateInputListSchema
>

export const CreateServiceTemplateVersionInputSchema = v.pipe(
  v.object({
    clientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'When included, if two identical requests are made with the same client token, Proton returns the service template version that the first request created.',
          ),
        ),
      ]),
    ),
    compatibleEnvironmentTemplates: v.intersect([
      CompatibleEnvironmentTemplateInputListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of environment template objects that are compatible with the new service template version. A service instance based on this service template version can run in environments based on compatible templates.',
        ),
      ),
    ]),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description of the new version of a service template.')),
      ]),
    ),
    majorVersion: v.optional(
      v.intersect([
        TemplateVersionPartSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>To create a new minor version of the service template, include a <code>major Version</code>.</p> <p>To create a new major and minor version of the service template, <i>exclude</i> <code>major Version</code>.</p>',
          ),
        ),
      ]),
    ),
    source: v.intersect([
      TemplateVersionSourceInputSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that includes the template bundle S3 bucket path and name for the new version of a service template.',
        ),
      ),
    ]),
    supportedComponentSources: v.optional(
      v.intersect([
        ServiceTemplateSupportedComponentSourceInputListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of supported component sources. Components with supported sources can be attached to service instances based on this service template version.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An optional list of metadata items that you can associate with the Proton service template version. A tag is a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    templateName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the service template.')),
    ]),
  }),
  v.metadata({ ref: 'CreateServiceTemplateVersionInput' }),
)

export type CreateServiceTemplateVersionInput = v.InferOutput<
  typeof CreateServiceTemplateVersionInputSchema
>

export const SubdirectorySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096)),
  v.metadata({ ref: 'Subdirectory' }),
)

export type Subdirectory = v.InferOutput<typeof SubdirectorySchema>

export const TemplateTypeSchema = v.pipe(
  v.picklist(['ENVIRONMENT', 'SERVICE']),
  v.metadata({ ref: 'TemplateType' }),
)

export type TemplateType = v.InferOutput<typeof TemplateTypeSchema>

export const TemplateSyncConfigSchema = v.pipe(
  v.pipe(
    v.object({
      branch: v.intersect([
        GitBranchNameSchema,
        v.pipe(v.any(), v.description('The repository branch.')),
      ]),
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(
          v.any(),
          v.description('The repository name (for example, <code>myrepos/myrepo</code>).'),
        ),
      ]),
      repositoryProvider: v.intersect([
        RepositoryProviderSchema,
        v.pipe(v.any(), v.description('The repository provider.')),
      ]),
      subdirectory: v.optional(
        v.intersect([
          SubdirectorySchema,
          v.pipe(v.any(), v.description('A subdirectory path to your template bundle version.')),
        ]),
      ),
      templateName: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The template name.')),
      ]),
      templateType: v.intersect([
        TemplateTypeSchema,
        v.pipe(v.any(), v.description('The template type.')),
      ]),
    }),
    v.description('The detail data for a template sync configuration.'),
  ),
  v.metadata({ ref: 'TemplateSyncConfig' }),
)

export type TemplateSyncConfig = v.InferOutput<typeof TemplateSyncConfigSchema>

export const CreateTemplateSyncConfigOutputSchema = v.pipe(
  v.partial(
    v.object({
      templateSyncConfig: v.intersect([
        TemplateSyncConfigSchema,
        v.pipe(
          v.any(),
          v.description("The template sync configuration detail data that's returned by Proton."),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateTemplateSyncConfigOutput' }),
)

export type CreateTemplateSyncConfigOutput = v.InferOutput<
  typeof CreateTemplateSyncConfigOutputSchema
>

export const CreateTemplateSyncConfigInputSchema = v.pipe(
  v.object({
    branch: v.intersect([
      GitBranchNameSchema,
      v.pipe(v.any(), v.description('The repository branch for your template.')),
    ]),
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description('The repository name (for example, <code>myrepos/myrepo</code>).'),
      ),
    ]),
    repositoryProvider: v.intersect([
      RepositoryProviderSchema,
      v.pipe(v.any(), v.description('The provider type for your repository.')),
    ]),
    subdirectory: v.optional(
      v.intersect([
        SubdirectorySchema,
        v.pipe(
          v.any(),
          v.description(
            'A repository subdirectory path to your template bundle directory. When included, Proton limits the template bundle search to this repository directory.',
          ),
        ),
      ]),
    ),
    templateName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of your registered template.')),
    ]),
    templateType: v.intersect([
      TemplateTypeSchema,
      v.pipe(v.any(), v.description('The type of the registered template.')),
    ]),
  }),
  v.metadata({ ref: 'CreateTemplateSyncConfigInput' }),
)

export type CreateTemplateSyncConfigInput = v.InferOutput<
  typeof CreateTemplateSyncConfigInputSchema
>

export const DeleteComponentOutputSchema = v.pipe(
  v.partial(
    v.object({
      component: v.intersect([
        ComponentSchema,
        v.pipe(v.any(), v.description('The detailed data of the component being deleted.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteComponentOutput' }),
)

export type DeleteComponentOutput = v.InferOutput<typeof DeleteComponentOutputSchema>

export const DeleteComponentInputSchema = v.pipe(
  v.object({
    name: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the component to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteComponentInput' }),
)

export type DeleteComponentInput = v.InferOutput<typeof DeleteComponentInputSchema>

export const DeleteEnvironmentOutputSchema = v.pipe(
  v.partial(
    v.object({
      environment: v.intersect([
        EnvironmentSchema,
        v.pipe(v.any(), v.description('The detailed data of the environment being deleted.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteEnvironmentOutput' }),
)

export type DeleteEnvironmentOutput = v.InferOutput<typeof DeleteEnvironmentOutputSchema>

export const DeleteEnvironmentInputSchema = v.pipe(
  v.object({
    name: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the environment to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteEnvironmentInput' }),
)

export type DeleteEnvironmentInput = v.InferOutput<typeof DeleteEnvironmentInputSchema>

export const DeleteEnvironmentAccountConnectionOutputSchema = v.pipe(
  v.partial(
    v.object({
      environmentAccountConnection: v.intersect([
        EnvironmentAccountConnectionSchema,
        v.pipe(
          v.any(),
          v.description('The detailed data of the environment account connection being deleted.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteEnvironmentAccountConnectionOutput' }),
)

export type DeleteEnvironmentAccountConnectionOutput = v.InferOutput<
  typeof DeleteEnvironmentAccountConnectionOutputSchema
>

export const DeleteEnvironmentAccountConnectionInputSchema = v.pipe(
  v.object({
    id: v.intersect([
      EnvironmentAccountConnectionIdSchema,
      v.pipe(v.any(), v.description('The ID of the environment account connection to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteEnvironmentAccountConnectionInput' }),
)

export type DeleteEnvironmentAccountConnectionInput = v.InferOutput<
  typeof DeleteEnvironmentAccountConnectionInputSchema
>

export const DeleteEnvironmentTemplateOutputSchema = v.pipe(
  v.partial(
    v.object({
      environmentTemplate: v.intersect([
        EnvironmentTemplateSchema,
        v.pipe(
          v.any(),
          v.description('The detailed data of the environment template being deleted.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteEnvironmentTemplateOutput' }),
)

export type DeleteEnvironmentTemplateOutput = v.InferOutput<
  typeof DeleteEnvironmentTemplateOutputSchema
>

export const DeleteEnvironmentTemplateInputSchema = v.pipe(
  v.object({
    name: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the environment template to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteEnvironmentTemplateInput' }),
)

export type DeleteEnvironmentTemplateInput = v.InferOutput<
  typeof DeleteEnvironmentTemplateInputSchema
>

export const DeleteEnvironmentTemplateVersionOutputSchema = v.pipe(
  v.partial(
    v.object({
      environmentTemplateVersion: v.intersect([
        EnvironmentTemplateVersionSchema,
        v.pipe(
          v.any(),
          v.description('The detailed data of the environment template version being deleted.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteEnvironmentTemplateVersionOutput' }),
)

export type DeleteEnvironmentTemplateVersionOutput = v.InferOutput<
  typeof DeleteEnvironmentTemplateVersionOutputSchema
>

export const DeleteEnvironmentTemplateVersionInputSchema = v.pipe(
  v.object({
    majorVersion: v.intersect([
      TemplateVersionPartSchema,
      v.pipe(v.any(), v.description('The environment template major version to delete.')),
    ]),
    minorVersion: v.intersect([
      TemplateVersionPartSchema,
      v.pipe(v.any(), v.description('The environment template minor version to delete.')),
    ]),
    templateName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the environment template.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteEnvironmentTemplateVersionInput' }),
)

export type DeleteEnvironmentTemplateVersionInput = v.InferOutput<
  typeof DeleteEnvironmentTemplateVersionInputSchema
>

export const DeleteRepositoryOutputSchema = v.pipe(
  v.partial(
    v.object({
      repository: v.intersect([
        RepositorySchema,
        v.pipe(
          v.any(),
          v.description("The deleted repository link's detail data that's returned by Proton."),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteRepositoryOutput' }),
)

export type DeleteRepositoryOutput = v.InferOutput<typeof DeleteRepositoryOutputSchema>

export const DeleteRepositoryInputSchema = v.pipe(
  v.object({
    name: v.intersect([
      RepositoryNameSchema,
      v.pipe(v.any(), v.description('The repository name.')),
    ]),
    provider: v.intersect([
      RepositoryProviderSchema,
      v.pipe(v.any(), v.description('The repository provider.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteRepositoryInput' }),
)

export type DeleteRepositoryInput = v.InferOutput<typeof DeleteRepositoryInputSchema>

export const DeleteServiceOutputSchema = v.pipe(
  v.partial(
    v.object({
      service: v.intersect([
        ServiceSchema,
        v.pipe(v.any(), v.description('The detailed data of the service being deleted.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteServiceOutput' }),
)

export type DeleteServiceOutput = v.InferOutput<typeof DeleteServiceOutputSchema>

export const DeleteServiceInputSchema = v.pipe(
  v.object({
    name: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the service to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteServiceInput' }),
)

export type DeleteServiceInput = v.InferOutput<typeof DeleteServiceInputSchema>

export const DeleteServiceSyncConfigOutputSchema = v.pipe(
  v.partial(
    v.object({
      serviceSyncConfig: v.intersect([
        ServiceSyncConfigSchema,
        v.pipe(v.any(), v.description('The detailed data for the service sync config.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteServiceSyncConfigOutput' }),
)

export type DeleteServiceSyncConfigOutput = v.InferOutput<
  typeof DeleteServiceSyncConfigOutputSchema
>

export const DeleteServiceSyncConfigInputSchema = v.pipe(
  v.object({
    serviceName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the service that you want to delete the service sync configuration for.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteServiceSyncConfigInput' }),
)

export type DeleteServiceSyncConfigInput = v.InferOutput<typeof DeleteServiceSyncConfigInputSchema>

export const DeleteServiceTemplateOutputSchema = v.pipe(
  v.partial(
    v.object({
      serviceTemplate: v.intersect([
        ServiceTemplateSchema,
        v.pipe(v.any(), v.description('The detailed data of the service template being deleted.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteServiceTemplateOutput' }),
)

export type DeleteServiceTemplateOutput = v.InferOutput<typeof DeleteServiceTemplateOutputSchema>

export const DeleteServiceTemplateInputSchema = v.pipe(
  v.object({
    name: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the service template to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteServiceTemplateInput' }),
)

export type DeleteServiceTemplateInput = v.InferOutput<typeof DeleteServiceTemplateInputSchema>

export const DeleteServiceTemplateVersionOutputSchema = v.pipe(
  v.partial(
    v.object({
      serviceTemplateVersion: v.intersect([
        ServiceTemplateVersionSchema,
        v.pipe(
          v.any(),
          v.description('The detailed data of the service template version being deleted.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteServiceTemplateVersionOutput' }),
)

export type DeleteServiceTemplateVersionOutput = v.InferOutput<
  typeof DeleteServiceTemplateVersionOutputSchema
>

export const DeleteServiceTemplateVersionInputSchema = v.pipe(
  v.object({
    majorVersion: v.intersect([
      TemplateVersionPartSchema,
      v.pipe(v.any(), v.description('The service template major version to delete.')),
    ]),
    minorVersion: v.intersect([
      TemplateVersionPartSchema,
      v.pipe(v.any(), v.description('The service template minor version to delete.')),
    ]),
    templateName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the service template.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteServiceTemplateVersionInput' }),
)

export type DeleteServiceTemplateVersionInput = v.InferOutput<
  typeof DeleteServiceTemplateVersionInputSchema
>

export const DeleteTemplateSyncConfigOutputSchema = v.pipe(
  v.partial(
    v.object({
      templateSyncConfig: v.intersect([
        TemplateSyncConfigSchema,
        v.pipe(
          v.any(),
          v.description("The template sync configuration detail data that's returned by Proton."),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteTemplateSyncConfigOutput' }),
)

export type DeleteTemplateSyncConfigOutput = v.InferOutput<
  typeof DeleteTemplateSyncConfigOutputSchema
>

export const DeleteTemplateSyncConfigInputSchema = v.pipe(
  v.object({
    templateName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The template name.')),
    ]),
    templateType: v.intersect([
      TemplateTypeSchema,
      v.pipe(v.any(), v.description('The template type.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteTemplateSyncConfigInput' }),
)

export type DeleteTemplateSyncConfigInput = v.InferOutput<
  typeof DeleteTemplateSyncConfigInputSchema
>

export const RoleArnOrEmptyStringSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /(^$)|(^arn:(aws|aws-cn|aws-us-gov):iam::\d{12}:role\/([\w+=,.@-]{1,512}[\/:])*([\w+=,.@-]{1,64})$)/,
    ),
    v.minCodePoints(0),
    v.maxCodePoints(2048),
  ),
  v.metadata({ ref: 'RoleArnOrEmptyString' }),
)

export type RoleArnOrEmptyString = v.InferOutput<typeof RoleArnOrEmptyStringSchema>

export const AccountSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        pipelineCodebuildRoleArn: v.intersect([
          RoleArnOrEmptyStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the service role that Proton uses for provisioning pipelines. Proton assumes this role for CodeBuild-based provisioning.',
            ),
          ),
        ]),
        pipelineProvisioningRepository: v.intersect([
          RepositoryBranchSchema,
          v.pipe(
            v.any(),
            v.description(
              'The linked repository for pipeline provisioning. Required if you have environments configured for self-managed provisioning with services that include pipelines. A linked repository is a repository that has been registered with Proton. For more information, see <a>CreateRepository</a>.',
            ),
          ),
        ]),
        pipelineServiceRoleArn: v.intersect([
          RoleArnOrEmptyStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the service role you want to use for provisioning pipelines. Assumed by Proton for Amazon Web Services-managed provisioning, and by customer-owned automation for self-managed provisioning.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Proton settings that are used for multiple services in the Amazon Web Services account.',
    ),
  ),
  v.metadata({ ref: 'AccountSettings' }),
)

export type AccountSettings = v.InferOutput<typeof AccountSettingsSchema>

export const GetAccountSettingsOutputSchema = v.pipe(
  v.partial(
    v.object({
      accountSettings: v.intersect([
        AccountSettingsSchema,
        v.pipe(
          v.any(),
          v.description("The Proton pipeline service role detail data that's returned by Proton."),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetAccountSettingsOutput' }),
)

export type GetAccountSettingsOutput = v.InferOutput<typeof GetAccountSettingsOutputSchema>

export const GetAccountSettingsInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetAccountSettingsInput' }),
)

export type GetAccountSettingsInput = v.InferOutput<typeof GetAccountSettingsInputSchema>

export const GetComponentOutputSchema = v.pipe(
  v.partial(
    v.object({
      component: v.intersect([
        ComponentSchema,
        v.pipe(v.any(), v.description('The detailed data of the requested component.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetComponentOutput' }),
)

export type GetComponentOutput = v.InferOutput<typeof GetComponentOutputSchema>

export const GetComponentInputSchema = v.pipe(
  v.object({
    name: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the component that you want to get the detailed data for.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetComponentInput' }),
)

export type GetComponentInput = v.InferOutput<typeof GetComponentInputSchema>

export const GetEnvironmentOutputSchema = v.pipe(
  v.object({
    environment: v.intersect([
      EnvironmentSchema,
      v.pipe(v.any(), v.description('The detailed data of the requested environment.')),
    ]),
  }),
  v.metadata({ ref: 'GetEnvironmentOutput' }),
)

export type GetEnvironmentOutput = v.InferOutput<typeof GetEnvironmentOutputSchema>

export const GetEnvironmentInputSchema = v.pipe(
  v.object({
    name: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the environment that you want to get the detailed data for.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetEnvironmentInput' }),
)

export type GetEnvironmentInput = v.InferOutput<typeof GetEnvironmentInputSchema>

export const GetEnvironmentAccountConnectionOutputSchema = v.pipe(
  v.object({
    environmentAccountConnection: v.intersect([
      EnvironmentAccountConnectionSchema,
      v.pipe(
        v.any(),
        v.description('The detailed data of the requested environment account connection.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetEnvironmentAccountConnectionOutput' }),
)

export type GetEnvironmentAccountConnectionOutput = v.InferOutput<
  typeof GetEnvironmentAccountConnectionOutputSchema
>

export const GetEnvironmentAccountConnectionInputSchema = v.pipe(
  v.object({
    id: v.intersect([
      EnvironmentAccountConnectionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the environment account connection that you want to get the detailed data for.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetEnvironmentAccountConnectionInput' }),
)

export type GetEnvironmentAccountConnectionInput = v.InferOutput<
  typeof GetEnvironmentAccountConnectionInputSchema
>

export const GetEnvironmentTemplateOutputSchema = v.pipe(
  v.object({
    environmentTemplate: v.intersect([
      EnvironmentTemplateSchema,
      v.pipe(v.any(), v.description('The detailed data of the requested environment template.')),
    ]),
  }),
  v.metadata({ ref: 'GetEnvironmentTemplateOutput' }),
)

export type GetEnvironmentTemplateOutput = v.InferOutput<typeof GetEnvironmentTemplateOutputSchema>

export const GetEnvironmentTemplateInputSchema = v.pipe(
  v.object({
    name: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the environment template that you want to get the detailed data for.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetEnvironmentTemplateInput' }),
)

export type GetEnvironmentTemplateInput = v.InferOutput<typeof GetEnvironmentTemplateInputSchema>

export const GetEnvironmentTemplateVersionOutputSchema = v.pipe(
  v.object({
    environmentTemplateVersion: v.intersect([
      EnvironmentTemplateVersionSchema,
      v.pipe(
        v.any(),
        v.description('The detailed data of the requested environment template version.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetEnvironmentTemplateVersionOutput' }),
)

export type GetEnvironmentTemplateVersionOutput = v.InferOutput<
  typeof GetEnvironmentTemplateVersionOutputSchema
>

export const GetEnvironmentTemplateVersionInputSchema = v.pipe(
  v.object({
    majorVersion: v.intersect([
      TemplateVersionPartSchema,
      v.pipe(
        v.any(),
        v.description(
          'To get environment template major version detail data, include <code>major Version</code>.',
        ),
      ),
    ]),
    minorVersion: v.intersect([
      TemplateVersionPartSchema,
      v.pipe(
        v.any(),
        v.description(
          'To get environment template minor version detail data, include <code>minorVersion</code>.',
        ),
      ),
    ]),
    templateName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the environment template a version of which you want to get detailed data for.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetEnvironmentTemplateVersionInput' }),
)

export type GetEnvironmentTemplateVersionInput = v.InferOutput<
  typeof GetEnvironmentTemplateVersionInputSchema
>

export const GetRepositoryOutputSchema = v.pipe(
  v.object({
    repository: v.intersect([
      RepositorySchema,
      v.pipe(
        v.any(),
        v.description("The repository link's detail data that's returned by Proton."),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetRepositoryOutput' }),
)

export type GetRepositoryOutput = v.InferOutput<typeof GetRepositoryOutputSchema>

export const GetRepositoryInputSchema = v.pipe(
  v.object({
    name: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description('The repository name, for example <code>myrepos/myrepo</code>.'),
      ),
    ]),
    provider: v.intersect([
      RepositoryProviderSchema,
      v.pipe(v.any(), v.description('The repository provider.')),
    ]),
  }),
  v.metadata({ ref: 'GetRepositoryInput' }),
)

export type GetRepositoryInput = v.InferOutput<typeof GetRepositoryInputSchema>

export const RepositorySyncEventSchema = v.pipe(
  v.pipe(
    v.object({
      event: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Event detail for a repository sync attempt.')),
      ]),
      externalId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The external ID of the sync event.')),
        ]),
      ),
      time: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time that the sync event occurred.')),
      ]),
      type: v.intersect([StringSchema, v.pipe(v.any(), v.description('The type of event.'))]),
    }),
    v.description('Repository sync event detail data for a sync attempt.'),
  ),
  v.metadata({ ref: 'RepositorySyncEvent' }),
)

export type RepositorySyncEvent = v.InferOutput<typeof RepositorySyncEventSchema>

export const RepositorySyncEventsSchema = v.pipe(
  v.array(RepositorySyncEventSchema),
  v.metadata({ ref: 'RepositorySyncEvents' }),
)

export type RepositorySyncEvents = v.InferOutput<typeof RepositorySyncEventsSchema>

export const RepositorySyncStatusSchema = v.pipe(
  v.picklist(['INITIATED', 'IN_PROGRESS', 'SUCCEEDED', 'FAILED', 'QUEUED']),
  v.metadata({ ref: 'RepositorySyncStatus' }),
)

export type RepositorySyncStatus = v.InferOutput<typeof RepositorySyncStatusSchema>

export const RepositorySyncAttemptSchema = v.pipe(
  v.pipe(
    v.object({
      events: v.intersect([
        RepositorySyncEventsSchema,
        v.pipe(v.any(), v.description('Detail data for sync attempt events.')),
      ]),
      startedAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time when the sync attempt started.')),
      ]),
      status: v.intersect([
        RepositorySyncStatusSchema,
        v.pipe(v.any(), v.description('The sync attempt status.')),
      ]),
    }),
    v.description('Detail data for a repository sync attempt activated by a push to a repository.'),
  ),
  v.metadata({ ref: 'RepositorySyncAttempt' }),
)

export type RepositorySyncAttempt = v.InferOutput<typeof RepositorySyncAttemptSchema>

export const GetRepositorySyncStatusOutputSchema = v.pipe(
  v.partial(
    v.object({
      latestSync: v.intersect([
        RepositorySyncAttemptSchema,
        v.pipe(
          v.any(),
          v.description("The repository sync status detail data that's returned by Proton."),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetRepositorySyncStatusOutput' }),
)

export type GetRepositorySyncStatusOutput = v.InferOutput<
  typeof GetRepositorySyncStatusOutputSchema
>

export const SyncTypeSchema = v.pipe(
  v.picklist(['TEMPLATE_SYNC', 'SERVICE_SYNC']),
  v.metadata({ ref: 'SyncType' }),
)

export type SyncType = v.InferOutput<typeof SyncTypeSchema>

export const GetRepositorySyncStatusInputSchema = v.pipe(
  v.object({
    branch: v.intersect([
      GitBranchNameSchema,
      v.pipe(v.any(), v.description('The repository branch.')),
    ]),
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(v.any(), v.description('The repository name.')),
    ]),
    repositoryProvider: v.intersect([
      RepositoryProviderSchema,
      v.pipe(v.any(), v.description('The repository provider.')),
    ]),
    syncType: v.intersect([
      SyncTypeSchema,
      v.pipe(v.any(), v.description('The repository sync type.')),
    ]),
  }),
  v.metadata({ ref: 'GetRepositorySyncStatusInput' }),
)

export type GetRepositorySyncStatusInput = v.InferOutput<typeof GetRepositorySyncStatusInputSchema>

export const IntegerSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Integer' }))

export type Integer = v.InferOutput<typeof IntegerSchema>

export const ResourceCountsSummarySchema = v.pipe(
  v.pipe(
    v.object({
      behindMajor: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of resources of this type in the Amazon Web Services account that need a major template version update.',
            ),
          ),
        ]),
      ),
      behindMinor: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of resources of this type in the Amazon Web Services account that need a minor template version update.',
            ),
          ),
        ]),
      ),
      failed: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of resources of this type in the Amazon Web Services account that failed to deploy.',
            ),
          ),
        ]),
      ),
      total: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of resources of this type in the Amazon Web Services account.',
          ),
        ),
      ]),
      upToDate: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of resources of this type in the Amazon Web Services account that are up-to-date with their template.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Summary counts of each Proton resource types.'),
  ),
  v.metadata({ ref: 'ResourceCountsSummary' }),
)

export type ResourceCountsSummary = v.InferOutput<typeof ResourceCountsSummarySchema>

export const CountsSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        components: v.intersect([
          ResourceCountsSummarySchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The total number of components in the Amazon Web Services account.</p> <p>The semantics of the <code>components</code> field are different from the semantics of results for other infrastructure-provisioning resources. That's because at this time components don't have associated templates, therefore they don't have the concept of staleness. The <code>components</code> object will only contain <code>total</code> and <code>failed</code> members.</p>",
            ),
          ),
        ]),
        environmentTemplates: v.intersect([
          ResourceCountsSummarySchema,
          v.pipe(
            v.any(),
            v.description(
              'The total number of environment templates in the Amazon Web Services account. The <code>environmentTemplates</code> object will only contain <code>total</code> members.',
            ),
          ),
        ]),
        environments: v.intersect([
          ResourceCountsSummarySchema,
          v.pipe(
            v.any(),
            v.description(
              'The staleness counts for Proton environments in the Amazon Web Services account. The <code>environments</code> object will only contain <code>total</code> members.',
            ),
          ),
        ]),
        pipelines: v.intersect([
          ResourceCountsSummarySchema,
          v.pipe(
            v.any(),
            v.description(
              'The staleness counts for Proton pipelines in the Amazon Web Services account.',
            ),
          ),
        ]),
        serviceInstances: v.intersect([
          ResourceCountsSummarySchema,
          v.pipe(
            v.any(),
            v.description(
              'The staleness counts for Proton service instances in the Amazon Web Services account.',
            ),
          ),
        ]),
        serviceTemplates: v.intersect([
          ResourceCountsSummarySchema,
          v.pipe(
            v.any(),
            v.description(
              'The total number of service templates in the Amazon Web Services account. The <code>serviceTemplates</code> object will only contain <code>total</code> members.',
            ),
          ),
        ]),
        services: v.intersect([
          ResourceCountsSummarySchema,
          v.pipe(
            v.any(),
            v.description(
              'The staleness counts for Proton services in the Amazon Web Services account.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Summary counts of each Proton resource type.'),
  ),
  v.metadata({ ref: 'CountsSummary' }),
)

export type CountsSummary = v.InferOutput<typeof CountsSummarySchema>

export const GetResourcesSummaryOutputSchema = v.pipe(
  v.object({
    counts: v.intersect([
      CountsSummarySchema,
      v.pipe(v.any(), v.description('Summary counts of each Proton resource type.')),
    ]),
  }),
  v.metadata({ ref: 'GetResourcesSummaryOutput' }),
)

export type GetResourcesSummaryOutput = v.InferOutput<typeof GetResourcesSummaryOutputSchema>

export const GetResourcesSummaryInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetResourcesSummaryInput' }),
)

export type GetResourcesSummaryInput = v.InferOutput<typeof GetResourcesSummaryInputSchema>

export const GetServiceOutputSchema = v.pipe(
  v.partial(
    v.object({
      service: v.intersect([
        ServiceSchema,
        v.pipe(v.any(), v.description('The detailed data of the requested service.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetServiceOutput' }),
)

export type GetServiceOutput = v.InferOutput<typeof GetServiceOutputSchema>

export const GetServiceInputSchema = v.pipe(
  v.object({
    name: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the service that you want to get the detailed data for.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetServiceInput' }),
)

export type GetServiceInput = v.InferOutput<typeof GetServiceInputSchema>

export const GetServiceInstanceOutputSchema = v.pipe(
  v.object({
    serviceInstance: v.intersect([
      ServiceInstanceSchema,
      v.pipe(v.any(), v.description('The detailed data of the requested service instance.')),
    ]),
  }),
  v.metadata({ ref: 'GetServiceInstanceOutput' }),
)

export type GetServiceInstanceOutput = v.InferOutput<typeof GetServiceInstanceOutputSchema>

export const GetServiceInstanceInputSchema = v.pipe(
  v.object({
    name: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of a service instance that you want to get the detailed data for.'),
      ),
    ]),
    serviceName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the service that you want the service instance input for.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetServiceInstanceInput' }),
)

export type GetServiceInstanceInput = v.InferOutput<typeof GetServiceInstanceInputSchema>

export const SHASchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'SHA' }),
)

export type SHA = v.InferOutput<typeof SHASchema>

export const RevisionSchema = v.pipe(
  v.pipe(
    v.object({
      branch: v.intersect([
        GitBranchNameSchema,
        v.pipe(v.any(), v.description('The repository branch.')),
      ]),
      directory: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The repository directory changed by a commit and push that activated the sync attempt.',
          ),
        ),
      ]),
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(v.any(), v.description('The repository name.')),
      ]),
      repositoryProvider: v.intersect([
        RepositoryProviderSchema,
        v.pipe(v.any(), v.description('The repository provider.')),
      ]),
      sha: v.intersect([
        SHASchema,
        v.pipe(v.any(), v.description('The secure hash algorithm (SHA) hash for the revision.')),
      ]),
    }),
    v.description('Revision detail data for a commit and push that activates a sync attempt'),
  ),
  v.metadata({ ref: 'Revision' }),
)

export type Revision = v.InferOutput<typeof RevisionSchema>

export const ResourceSyncEventSchema = v.pipe(
  v.pipe(
    v.object({
      event: v.intersect([StringSchema, v.pipe(v.any(), v.description('A resource sync event.'))]),
      externalId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The external ID for the event.')),
        ]),
      ),
      time: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time when the event occurred.')),
      ]),
      type: v.intersect([StringSchema, v.pipe(v.any(), v.description('The type of event.'))]),
    }),
    v.description('Detail data for a resource sync event.'),
  ),
  v.metadata({ ref: 'ResourceSyncEvent' }),
)

export type ResourceSyncEvent = v.InferOutput<typeof ResourceSyncEventSchema>

export const ResourceSyncEventsSchema = v.pipe(
  v.array(ResourceSyncEventSchema),
  v.metadata({ ref: 'ResourceSyncEvents' }),
)

export type ResourceSyncEvents = v.InferOutput<typeof ResourceSyncEventsSchema>

export const ResourceSyncStatusSchema = v.pipe(
  v.picklist(['INITIATED', 'IN_PROGRESS', 'SUCCEEDED', 'FAILED']),
  v.metadata({ ref: 'ResourceSyncStatus' }),
)

export type ResourceSyncStatus = v.InferOutput<typeof ResourceSyncStatusSchema>

export const ResourceSyncAttemptSchema = v.pipe(
  v.pipe(
    v.object({
      events: v.intersect([
        ResourceSyncEventsSchema,
        v.pipe(v.any(), v.description('An array of events with detail data.')),
      ]),
      initialRevision: v.intersect([
        RevisionSchema,
        v.pipe(
          v.any(),
          v.description('Detail data for the initial repository commit, path and push.'),
        ),
      ]),
      startedAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time when the sync attempt started.')),
      ]),
      status: v.intersect([
        ResourceSyncStatusSchema,
        v.pipe(v.any(), v.description('The status of the sync attempt.')),
      ]),
      target: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The resource that is synced to.')),
      ]),
      targetRevision: v.intersect([
        RevisionSchema,
        v.pipe(v.any(), v.description('Detail data for the target revision.')),
      ]),
    }),
    v.description('Detail data for a resource sync attempt activated by a push to a repository.'),
  ),
  v.metadata({ ref: 'ResourceSyncAttempt' }),
)

export type ResourceSyncAttempt = v.InferOutput<typeof ResourceSyncAttemptSchema>

export const GetServiceInstanceSyncStatusOutputSchema = v.pipe(
  v.partial(
    v.object({
      desiredState: v.intersect([
        RevisionSchema,
        v.pipe(
          v.any(),
          v.description("The service instance sync desired state that's returned by Proton"),
        ),
      ]),
      latestSuccessfulSync: v.intersect([
        ResourceSyncAttemptSchema,
        v.pipe(
          v.any(),
          v.description(
            'The detailed data of the latest successful sync with the service instance.',
          ),
        ),
      ]),
      latestSync: v.intersect([
        ResourceSyncAttemptSchema,
        v.pipe(
          v.any(),
          v.description('The detailed data of the latest sync with the service instance.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetServiceInstanceSyncStatusOutput' }),
)

export type GetServiceInstanceSyncStatusOutput = v.InferOutput<
  typeof GetServiceInstanceSyncStatusOutputSchema
>

export const GetServiceInstanceSyncStatusInputSchema = v.pipe(
  v.object({
    serviceInstanceName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the service instance that you want the sync status input for.'),
      ),
    ]),
    serviceName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the service that the service instance belongs to.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetServiceInstanceSyncStatusInput' }),
)

export type GetServiceInstanceSyncStatusInput = v.InferOutput<
  typeof GetServiceInstanceSyncStatusInputSchema
>

export const SyncBlockerContextSchema = v.pipe(
  v.pipe(
    v.object({
      key: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The key for the sync blocker context.')),
      ]),
      value: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The value of the sync blocker context.')),
      ]),
    }),
    v.description('Detailed data of the context of the sync blocker.'),
  ),
  v.metadata({ ref: 'SyncBlockerContext' }),
)

export type SyncBlockerContext = v.InferOutput<typeof SyncBlockerContextSchema>

export const SyncBlockerContextsSchema = v.pipe(
  v.array(SyncBlockerContextSchema),
  v.metadata({ ref: 'SyncBlockerContexts' }),
)

export type SyncBlockerContexts = v.InferOutput<typeof SyncBlockerContextsSchema>

export const BlockerStatusSchema = v.pipe(
  v.picklist(['ACTIVE', 'RESOLVED']),
  v.metadata({ ref: 'BlockerStatus' }),
)

export type BlockerStatus = v.InferOutput<typeof BlockerStatusSchema>

export const BlockerTypeSchema = v.pipe(v.literal('AUTOMATED'), v.metadata({ ref: 'BlockerType' }))

export type BlockerType = v.InferOutput<typeof BlockerTypeSchema>

export const SyncBlockerSchema = v.pipe(
  v.pipe(
    v.object({
      contexts: v.optional(
        v.intersect([
          SyncBlockerContextsSchema,
          v.pipe(v.any(), v.description('The contexts for the sync blocker.')),
        ]),
      ),
      createdAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time when the sync blocker was created.')),
      ]),
      createdReason: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The reason why the sync blocker was created.')),
      ]),
      id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the sync blocker.')),
      ]),
      resolvedAt: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time the sync blocker was resolved.')),
        ]),
      ),
      resolvedReason: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The reason the sync blocker was resolved.')),
        ]),
      ),
      status: v.intersect([
        BlockerStatusSchema,
        v.pipe(v.any(), v.description('The status of the sync blocker.')),
      ]),
      type: v.intersect([
        BlockerTypeSchema,
        v.pipe(v.any(), v.description('The type of the sync blocker.')),
      ]),
    }),
    v.description('Detailed data of the sync blocker.'),
  ),
  v.metadata({ ref: 'SyncBlocker' }),
)

export type SyncBlocker = v.InferOutput<typeof SyncBlockerSchema>

export const LatestSyncBlockersSchema = v.pipe(
  v.array(SyncBlockerSchema),
  v.metadata({ ref: 'LatestSyncBlockers' }),
)

export type LatestSyncBlockers = v.InferOutput<typeof LatestSyncBlockersSchema>

export const ServiceSyncBlockerSummarySchema = v.pipe(
  v.pipe(
    v.object({
      latestBlockers: v.optional(
        v.intersect([
          LatestSyncBlockersSchema,
          v.pipe(v.any(), v.description('The latest active blockers for the synced service.')),
        ]),
      ),
      serviceInstanceName: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the service instance that you want sync your service configuration with.',
            ),
          ),
        ]),
      ),
      serviceName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the service that you want to get the sync blocker summary for. If given a service instance name and a service name, it will return the blockers only applying to the instance that is blocked.</p> <p>If given only a service name, it will return the blockers that apply to all of the instances. In order to get the blockers for a single instance, you will need to make two distinct calls, one to get the sync blocker summary for the service and the other to get the sync blocker for the service instance.</p>',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>If a service instance is manually updated, Proton wants to prevent accidentally overriding a manual change.</p> <p>A blocker is created because of the manual update or deletion of a service instance. The summary describes the blocker as being active or resolved.</p>',
    ),
  ),
  v.metadata({ ref: 'ServiceSyncBlockerSummary' }),
)

export type ServiceSyncBlockerSummary = v.InferOutput<typeof ServiceSyncBlockerSummarySchema>

export const GetServiceSyncBlockerSummaryOutputSchema = v.pipe(
  v.partial(
    v.object({
      serviceSyncBlockerSummary: v.intersect([
        ServiceSyncBlockerSummarySchema,
        v.pipe(
          v.any(),
          v.description('The detailed data of the requested service sync blocker summary.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetServiceSyncBlockerSummaryOutput' }),
)

export type GetServiceSyncBlockerSummaryOutput = v.InferOutput<
  typeof GetServiceSyncBlockerSummaryOutputSchema
>

export const GetServiceSyncBlockerSummaryInputSchema = v.pipe(
  v.object({
    serviceInstanceName: v.optional(
      v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the service instance that you want to get the service sync blocker summary for. If given bothe the instance name and the service name, only the instance is blocked.',
          ),
        ),
      ]),
    ),
    serviceName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the service that you want to get the service sync blocker summary for. If given only the service name, all instances are blocked.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetServiceSyncBlockerSummaryInput' }),
)

export type GetServiceSyncBlockerSummaryInput = v.InferOutput<
  typeof GetServiceSyncBlockerSummaryInputSchema
>

export const GetServiceSyncConfigOutputSchema = v.pipe(
  v.partial(
    v.object({
      serviceSyncConfig: v.intersect([
        ServiceSyncConfigSchema,
        v.pipe(
          v.any(),
          v.description('The detailed data of the requested service sync configuration.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetServiceSyncConfigOutput' }),
)

export type GetServiceSyncConfigOutput = v.InferOutput<typeof GetServiceSyncConfigOutputSchema>

export const GetServiceSyncConfigInputSchema = v.pipe(
  v.object({
    serviceName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the service that you want to get the service sync configuration for.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetServiceSyncConfigInput' }),
)

export type GetServiceSyncConfigInput = v.InferOutput<typeof GetServiceSyncConfigInputSchema>

export const GetServiceTemplateOutputSchema = v.pipe(
  v.object({
    serviceTemplate: v.intersect([
      ServiceTemplateSchema,
      v.pipe(v.any(), v.description('The detailed data of the requested service template.')),
    ]),
  }),
  v.metadata({ ref: 'GetServiceTemplateOutput' }),
)

export type GetServiceTemplateOutput = v.InferOutput<typeof GetServiceTemplateOutputSchema>

export const GetServiceTemplateInputSchema = v.pipe(
  v.object({
    name: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the service template that you want to get detailed data for.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetServiceTemplateInput' }),
)

export type GetServiceTemplateInput = v.InferOutput<typeof GetServiceTemplateInputSchema>

export const GetServiceTemplateVersionOutputSchema = v.pipe(
  v.object({
    serviceTemplateVersion: v.intersect([
      ServiceTemplateVersionSchema,
      v.pipe(
        v.any(),
        v.description('The detailed data of the requested service template version.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetServiceTemplateVersionOutput' }),
)

export type GetServiceTemplateVersionOutput = v.InferOutput<
  typeof GetServiceTemplateVersionOutputSchema
>

export const GetServiceTemplateVersionInputSchema = v.pipe(
  v.object({
    majorVersion: v.intersect([
      TemplateVersionPartSchema,
      v.pipe(
        v.any(),
        v.description(
          'To get service template major version detail data, include <code>major Version</code>.',
        ),
      ),
    ]),
    minorVersion: v.intersect([
      TemplateVersionPartSchema,
      v.pipe(
        v.any(),
        v.description(
          'To get service template minor version detail data, include <code>minorVersion</code>.',
        ),
      ),
    ]),
    templateName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the service template a version of which you want to get detailed data for.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetServiceTemplateVersionInput' }),
)

export type GetServiceTemplateVersionInput = v.InferOutput<
  typeof GetServiceTemplateVersionInputSchema
>

export const GetTemplateSyncConfigOutputSchema = v.pipe(
  v.partial(
    v.object({
      templateSyncConfig: v.intersect([
        TemplateSyncConfigSchema,
        v.pipe(
          v.any(),
          v.description("The template sync configuration detail data that's returned by Proton."),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetTemplateSyncConfigOutput' }),
)

export type GetTemplateSyncConfigOutput = v.InferOutput<typeof GetTemplateSyncConfigOutputSchema>

export const GetTemplateSyncConfigInputSchema = v.pipe(
  v.object({
    templateName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The template name.')),
    ]),
    templateType: v.intersect([
      TemplateTypeSchema,
      v.pipe(v.any(), v.description('The template type.')),
    ]),
  }),
  v.metadata({ ref: 'GetTemplateSyncConfigInput' }),
)

export type GetTemplateSyncConfigInput = v.InferOutput<typeof GetTemplateSyncConfigInputSchema>

export const GetTemplateSyncStatusOutputSchema = v.pipe(
  v.partial(
    v.object({
      desiredState: v.intersect([
        RevisionSchema,
        v.pipe(
          v.any(),
          v.description("The template sync desired state that's returned by Proton."),
        ),
      ]),
      latestSuccessfulSync: v.intersect([
        ResourceSyncAttemptSchema,
        v.pipe(
          v.any(),
          v.description("The details of the last successful sync that's returned by Proton."),
        ),
      ]),
      latestSync: v.intersect([
        ResourceSyncAttemptSchema,
        v.pipe(v.any(), v.description("The details of the last sync that's returned by Proton.")),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetTemplateSyncStatusOutput' }),
)

export type GetTemplateSyncStatusOutput = v.InferOutput<typeof GetTemplateSyncStatusOutputSchema>

export const GetTemplateSyncStatusInputSchema = v.pipe(
  v.object({
    templateName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The template name.')),
    ]),
    templateType: v.intersect([
      TemplateTypeSchema,
      v.pipe(v.any(), v.description('The template type.')),
    ]),
    templateVersion: v.intersect([
      TemplateVersionPartSchema,
      v.pipe(v.any(), v.description('The template major version.')),
    ]),
  }),
  v.metadata({ ref: 'GetTemplateSyncStatusInput' }),
)

export type GetTemplateSyncStatusInput = v.InferOutput<typeof GetTemplateSyncStatusInputSchema>

export const EmptyNextTokenSchema = v.pipe(
  v.pipe(v.string(), v.codePoints(0)),
  v.metadata({ ref: 'EmptyNextToken' }),
)

export type EmptyNextToken = v.InferOutput<typeof EmptyNextTokenSchema>

export const OutputKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'OutputKey' }),
)

export type OutputKey = v.InferOutput<typeof OutputKeySchema>

export const OutputValueStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'OutputValueString' }),
)

export type OutputValueString = v.InferOutput<typeof OutputValueStringSchema>

export const OutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        key: v.intersect([OutputKeySchema, v.pipe(v.any(), v.description('The output key.'))]),
        valueString: v.intersect([
          OutputValueStringSchema,
          v.pipe(v.any(), v.description('The output value.')),
        ]),
      }),
    ),
    v.description('An infrastructure as code defined resource output.'),
  ),
  v.metadata({ ref: 'Output' }),
)

export type Output = v.InferOutput<typeof OutputSchema>

export const OutputsListSchema = v.pipe(v.array(OutputSchema), v.metadata({ ref: 'OutputsList' }))

export type OutputsList = v.InferOutput<typeof OutputsListSchema>

export const ListComponentOutputsOutputSchema = v.pipe(
  v.object({
    nextToken: v.optional(
      v.intersect([
        EmptyNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates the location of the next output in the array of outputs, after the list of outputs that was previously requested.',
          ),
        ),
      ]),
    ),
    outputs: v.intersect([
      OutputsListSchema,
      v.pipe(v.any(), v.description('An array of component Infrastructure as Code (IaC) outputs.')),
    ]),
  }),
  v.metadata({ ref: 'ListComponentOutputsOutput' }),
)

export type ListComponentOutputsOutput = v.InferOutput<typeof ListComponentOutputsOutputSchema>

export const ListComponentOutputsInputSchema = v.pipe(
  v.object({
    componentName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the component whose outputs you want.')),
    ]),
    nextToken: v.optional(
      v.intersect([
        EmptyNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates the location of the next output in the array of outputs, after the list of outputs that was previously requested.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListComponentOutputsInput' }),
)

export type ListComponentOutputsInput = v.InferOutput<typeof ListComponentOutputsInputSchema>

export const ProvisionedResourceIdentifierSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
  v.metadata({ ref: 'ProvisionedResourceIdentifier' }),
)

export type ProvisionedResourceIdentifier = v.InferOutput<
  typeof ProvisionedResourceIdentifierSchema
>

export const ProvisionedResourceNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
  v.metadata({ ref: 'ProvisionedResourceName' }),
)

export type ProvisionedResourceName = v.InferOutput<typeof ProvisionedResourceNameSchema>

export const ProvisionedResourceEngineSchema = v.pipe(
  v.pipe(
    v.picklist(['CLOUDFORMATION', 'TERRAFORM']),
    v.description('List of provisioning engines'),
  ),
  v.metadata({ ref: 'ProvisionedResourceEngine' }),
)

export type ProvisionedResourceEngine = v.InferOutput<typeof ProvisionedResourceEngineSchema>

export const ProvisionedResourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        identifier: v.intersect([
          ProvisionedResourceIdentifierSchema,
          v.pipe(v.any(), v.description('The provisioned resource identifier.')),
        ]),
        name: v.intersect([
          ProvisionedResourceNameSchema,
          v.pipe(v.any(), v.description('The provisioned resource name.')),
        ]),
        provisioningEngine: v.intersect([
          ProvisionedResourceEngineSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The resource provisioning engine. At this time, <code>CLOUDFORMATION</code> can be used for Amazon Web Services-managed provisioning, and <code>TERRAFORM</code> can be used for self-managed provisioning.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-works-prov-methods.html#ag-works-prov-methods-self">Self-managed provisioning</a> in the <i>Proton User Guide</i>.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Detail data for a provisioned resource.'),
  ),
  v.metadata({ ref: 'ProvisionedResource' }),
)

export type ProvisionedResource = v.InferOutput<typeof ProvisionedResourceSchema>

export const ProvisionedResourceListSchema = v.pipe(
  v.array(ProvisionedResourceSchema),
  v.metadata({ ref: 'ProvisionedResourceList' }),
)

export type ProvisionedResourceList = v.InferOutput<typeof ProvisionedResourceListSchema>

export const ListComponentProvisionedResourcesOutputSchema = v.pipe(
  v.object({
    nextToken: v.optional(
      v.intersect([
        EmptyNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates the location of the next provisioned resource in the array of provisioned resources, after the current requested list of provisioned resources.',
          ),
        ),
      ]),
    ),
    provisionedResources: v.intersect([
      ProvisionedResourceListSchema,
      v.pipe(v.any(), v.description('An array of provisioned resources for a component.')),
    ]),
  }),
  v.metadata({ ref: 'ListComponentProvisionedResourcesOutput' }),
)

export type ListComponentProvisionedResourcesOutput = v.InferOutput<
  typeof ListComponentProvisionedResourcesOutputSchema
>

export const ListComponentProvisionedResourcesInputSchema = v.pipe(
  v.object({
    componentName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the component whose provisioned resources you want.'),
      ),
    ]),
    nextToken: v.optional(
      v.intersect([
        EmptyNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates the location of the next provisioned resource in the array of provisioned resources, after the list of provisioned resources that was previously requested.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListComponentProvisionedResourcesInput' }),
)

export type ListComponentProvisionedResourcesInput = v.InferOutput<
  typeof ListComponentProvisionedResourcesInputSchema
>

export const ComponentSummarySchema = v.pipe(
  v.pipe(
    v.object({
      arn: v.intersect([
        ComponentArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the component.')),
      ]),
      createdAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time when the component was created.')),
      ]),
      deploymentStatus: v.intersect([
        DeploymentStatusSchema,
        v.pipe(v.any(), v.description('The component deployment status.')),
      ]),
      deploymentStatusMessage: v.optional(
        v.intersect([
          StatusMessageSchema,
          v.pipe(
            v.any(),
            v.description('The message associated with the component deployment status.'),
          ),
        ]),
      ),
      environmentName: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the Proton environment that this component is associated with.',
          ),
        ),
      ]),
      lastDeploymentAttemptedAt: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The time when a deployment of the component was last attempted.'),
          ),
        ]),
      ),
      lastDeploymentSucceededAt: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The time when the component was last deployed successfully.'),
          ),
        ]),
      ),
      lastModifiedAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time when the component was last modified.')),
      ]),
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the component.')),
      ]),
      serviceInstanceName: v.optional(
        v.intersect([
          ResourceNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the service instance that this component is attached to. Provided when a component is attached to a service instance.',
            ),
          ),
        ]),
      ),
      serviceName: v.optional(
        v.intersect([
          ResourceNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the service that <code>serviceInstanceName</code> is associated with. Provided when a component is attached to a service instance.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>Summary data of an Proton component resource.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'ComponentSummary' }),
)

export type ComponentSummary = v.InferOutput<typeof ComponentSummarySchema>

export const ComponentSummaryListSchema = v.pipe(
  v.array(ComponentSummarySchema),
  v.metadata({ ref: 'ComponentSummaryList' }),
)

export type ComponentSummaryList = v.InferOutput<typeof ComponentSummaryListSchema>

export const NextTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Za-z0-9+=\/]+$/)),
  v.metadata({ ref: 'NextToken' }),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListComponentsOutputSchema = v.pipe(
  v.object({
    components: v.intersect([
      ComponentSummaryListSchema,
      v.pipe(v.any(), v.description('An array of components with summary data.')),
    ]),
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates the location of the next component in the array of components, after the current requested list of components.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListComponentsOutput' }),
)

export type ListComponentsOutput = v.InferOutput<typeof ListComponentsOutputSchema>

export const MaxPageResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'MaxPageResults' }),
)

export type MaxPageResults = v.InferOutput<typeof MaxPageResultsSchema>

export const ListComponentsInputSchema = v.pipe(
  v.partial(
    v.object({
      environmentName: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of an environment for result list filtering. Proton returns components associated with the environment or attached to service instances running in it.',
          ),
        ),
      ]),
      maxResults: v.intersect([
        MaxPageResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of components to list.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates the location of the next component in the array of components, after the list of components that was previously requested.',
          ),
        ),
      ]),
      serviceInstanceName: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of a service instance for result list filtering. Proton returns the component attached to the service instance, if any.',
          ),
        ),
      ]),
      serviceName: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of a service for result list filtering. Proton returns components attached to service instances of the service.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListComponentsInput' }),
)

export type ListComponentsInput = v.InferOutput<typeof ListComponentsInputSchema>

export const EnvironmentAccountConnectionSummarySchema = v.pipe(
  v.pipe(
    v.object({
      arn: v.intersect([
        EnvironmentAccountConnectionArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the environment account connection.'),
        ),
      ]),
      componentRoleArn: v.optional(
        v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Amazon Resource Name (ARN) of the IAM service role that Proton uses when provisioning directly defined components in the associated environment account. It determines the scope of infrastructure that a component can provision in the account.</p> <p>The environment account connection must have a <code>componentRoleArn</code> to allow directly defined components to be associated with any environments running in the account.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      environmentAccountId: v.intersect([
        AwsAccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The ID of the environment account that's connected to the environment account connection.",
          ),
        ),
      ]),
      environmentName: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The name of the environment that's associated with the environment account connection.",
          ),
        ),
      ]),
      id: v.intersect([
        EnvironmentAccountConnectionIdSchema,
        v.pipe(v.any(), v.description('The ID of the environment account connection.')),
      ]),
      lastModifiedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time when the environment account connection was last modified.'),
        ),
      ]),
      managementAccountId: v.intersect([
        AwsAccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The ID of the management account that's connected to the environment account connection.",
          ),
        ),
      ]),
      requestedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time when the environment account connection request was made.'),
        ),
      ]),
      roleArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            "The IAM service role that's associated with the environment account connection.",
          ),
        ),
      ]),
      status: v.intersect([
        EnvironmentAccountConnectionStatusSchema,
        v.pipe(v.any(), v.description('The status of the environment account connection.')),
      ]),
    }),
    v.description('Summary data of an Proton environment account connection resource.'),
  ),
  v.metadata({ ref: 'EnvironmentAccountConnectionSummary' }),
)

export type EnvironmentAccountConnectionSummary = v.InferOutput<
  typeof EnvironmentAccountConnectionSummarySchema
>

export const EnvironmentAccountConnectionSummaryListSchema = v.pipe(
  v.array(EnvironmentAccountConnectionSummarySchema),
  v.metadata({ ref: 'EnvironmentAccountConnectionSummaryList' }),
)

export type EnvironmentAccountConnectionSummaryList = v.InferOutput<
  typeof EnvironmentAccountConnectionSummaryListSchema
>

export const ListEnvironmentAccountConnectionsOutputSchema = v.pipe(
  v.object({
    environmentAccountConnections: v.intersect([
      EnvironmentAccountConnectionSummaryListSchema,
      v.pipe(
        v.any(),
        v.description(
          "An array of environment account connections with details that's returned by Proton. ",
        ),
      ),
    ]),
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates the location of the next environment account connection in the array of environment account connections, after the current requested list of environment account connections.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListEnvironmentAccountConnectionsOutput' }),
)

export type ListEnvironmentAccountConnectionsOutput = v.InferOutput<
  typeof ListEnvironmentAccountConnectionsOutputSchema
>

export const EnvironmentAccountConnectionRequesterAccountTypeSchema = v.pipe(
  v.picklist(['MANAGEMENT_ACCOUNT', 'ENVIRONMENT_ACCOUNT']),
  v.metadata({ ref: 'EnvironmentAccountConnectionRequesterAccountType' }),
)

export type EnvironmentAccountConnectionRequesterAccountType = v.InferOutput<
  typeof EnvironmentAccountConnectionRequesterAccountTypeSchema
>

export const EnvironmentAccountConnectionStatusListSchema = v.pipe(
  v.array(EnvironmentAccountConnectionStatusSchema),
  v.metadata({ ref: 'EnvironmentAccountConnectionStatusList' }),
)

export type EnvironmentAccountConnectionStatusList = v.InferOutput<
  typeof EnvironmentAccountConnectionStatusListSchema
>

export const ListEnvironmentAccountConnectionsInputSchema = v.pipe(
  v.object({
    environmentName: v.optional(
      v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The environment name that's associated with each listed environment account connection.",
          ),
        ),
      ]),
    ),
    maxResults: v.optional(
      v.intersect([
        MaxPageResultsSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of environment account connections to list.'),
        ),
      ]),
    ),
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates the location of the next environment account connection in the array of environment account connections, after the list of environment account connections that was previously requested.',
          ),
        ),
      ]),
    ),
    requestedBy: v.intersect([
      EnvironmentAccountConnectionRequesterAccountTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of account making the <code>ListEnvironmentAccountConnections</code> request.',
        ),
      ),
    ]),
    statuses: v.optional(
      v.intersect([
        EnvironmentAccountConnectionStatusListSchema,
        v.pipe(
          v.any(),
          v.description('The status details for each listed environment account connection.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListEnvironmentAccountConnectionsInput' }),
)

export type ListEnvironmentAccountConnectionsInput = v.InferOutput<
  typeof ListEnvironmentAccountConnectionsInputSchema
>

export const ListEnvironmentOutputsOutputSchema = v.pipe(
  v.object({
    nextToken: v.optional(
      v.intersect([
        EmptyNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates the location of the next environment output in the array of environment outputs, after the current requested list of environment outputs.',
          ),
        ),
      ]),
    ),
    outputs: v.intersect([
      OutputsListSchema,
      v.pipe(v.any(), v.description('An array of environment outputs with detail data.')),
    ]),
  }),
  v.metadata({ ref: 'ListEnvironmentOutputsOutput' }),
)

export type ListEnvironmentOutputsOutput = v.InferOutput<typeof ListEnvironmentOutputsOutputSchema>

export const ListEnvironmentOutputsInputSchema = v.pipe(
  v.object({
    environmentName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The environment name.')),
    ]),
    nextToken: v.optional(
      v.intersect([
        EmptyNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates the location of the next environment output in the array of environment outputs, after the list of environment outputs that was previously requested.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListEnvironmentOutputsInput' }),
)

export type ListEnvironmentOutputsInput = v.InferOutput<typeof ListEnvironmentOutputsInputSchema>

export const ListEnvironmentProvisionedResourcesOutputSchema = v.pipe(
  v.object({
    nextToken: v.optional(
      v.intersect([
        EmptyNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates the location of the next environment provisioned resource in the array of provisioned resources, after the current requested list of environment provisioned resources.',
          ),
        ),
      ]),
    ),
    provisionedResources: v.intersect([
      ProvisionedResourceListSchema,
      v.pipe(v.any(), v.description('An array of environment provisioned resources.')),
    ]),
  }),
  v.metadata({ ref: 'ListEnvironmentProvisionedResourcesOutput' }),
)

export type ListEnvironmentProvisionedResourcesOutput = v.InferOutput<
  typeof ListEnvironmentProvisionedResourcesOutputSchema
>

export const ListEnvironmentProvisionedResourcesInputSchema = v.pipe(
  v.object({
    environmentName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The environment name.')),
    ]),
    nextToken: v.optional(
      v.intersect([
        EmptyNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates the location of the next environment provisioned resource in the array of environment provisioned resources, after the list of environment provisioned resources that was previously requested.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListEnvironmentProvisionedResourcesInput' }),
)

export type ListEnvironmentProvisionedResourcesInput = v.InferOutput<
  typeof ListEnvironmentProvisionedResourcesInputSchema
>

export const EnvironmentTemplateVersionSummarySchema = v.pipe(
  v.pipe(
    v.object({
      arn: v.intersect([
        EnvironmentTemplateVersionArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the version of an environment template.',
          ),
        ),
      ]),
      createdAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time when the version of an environment template was created.'),
        ),
      ]),
      description: v.optional(
        v.intersect([
          DescriptionSchema,
          v.pipe(
            v.any(),
            v.description('A description of the version of an environment template.'),
          ),
        ]),
      ),
      lastModifiedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time when the version of an environment template was last modified.'),
        ),
      ]),
      majorVersion: v.intersect([
        TemplateVersionPartSchema,
        v.pipe(
          v.any(),
          v.description(
            "The latest major version that's associated with the version of an environment template.",
          ),
        ),
      ]),
      minorVersion: v.intersect([
        TemplateVersionPartSchema,
        v.pipe(v.any(), v.description('The version of an environment template.')),
      ]),
      recommendedMinorVersion: v.optional(
        v.intersect([
          TemplateVersionPartSchema,
          v.pipe(
            v.any(),
            v.description('The recommended minor version of the environment template.'),
          ),
        ]),
      ),
      status: v.intersect([
        TemplateVersionStatusSchema,
        v.pipe(v.any(), v.description('The status of the version of an environment template.')),
      ]),
      statusMessage: v.optional(
        v.intersect([
          StatusMessageSchema,
          v.pipe(
            v.any(),
            v.description('The status message of the version of an environment template.'),
          ),
        ]),
      ),
      templateName: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the environment template.')),
      ]),
    }),
    v.description('A summary of the version of an environment template detail data.'),
  ),
  v.metadata({ ref: 'EnvironmentTemplateVersionSummary' }),
)

export type EnvironmentTemplateVersionSummary = v.InferOutput<
  typeof EnvironmentTemplateVersionSummarySchema
>

export const EnvironmentTemplateVersionSummaryListSchema = v.pipe(
  v.array(EnvironmentTemplateVersionSummarySchema),
  v.metadata({ ref: 'EnvironmentTemplateVersionSummaryList' }),
)

export type EnvironmentTemplateVersionSummaryList = v.InferOutput<
  typeof EnvironmentTemplateVersionSummaryListSchema
>

export const ListEnvironmentTemplateVersionsOutputSchema = v.pipe(
  v.object({
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates the location of the next major or minor version in the array of major or minor versions of an environment template, after the list of major or minor versions that was previously requested.',
          ),
        ),
      ]),
    ),
    templateVersions: v.intersect([
      EnvironmentTemplateVersionSummaryListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of major or minor versions of an environment template detail data.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'ListEnvironmentTemplateVersionsOutput' }),
)

export type ListEnvironmentTemplateVersionsOutput = v.InferOutput<
  typeof ListEnvironmentTemplateVersionsOutputSchema
>

export const ListEnvironmentTemplateVersionsInputSchema = v.pipe(
  v.object({
    majorVersion: v.optional(
      v.intersect([
        TemplateVersionPartSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>To view a list of minor of versions under a major version of an environment template, include <code>major Version</code>.</p> <p>To view a list of major versions of an environment template, <i>exclude</i> <code>major Version</code>.</p>',
          ),
        ),
      ]),
    ),
    maxResults: v.optional(
      v.intersect([
        MaxPageResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of major or minor versions of an environment template to list.',
          ),
        ),
      ]),
    ),
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates the location of the next major or minor version in the array of major or minor versions of an environment template, after the list of major or minor versions that was previously requested.',
          ),
        ),
      ]),
    ),
    templateName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the environment template.')),
    ]),
  }),
  v.metadata({ ref: 'ListEnvironmentTemplateVersionsInput' }),
)

export type ListEnvironmentTemplateVersionsInput = v.InferOutput<
  typeof ListEnvironmentTemplateVersionsInputSchema
>

export const EnvironmentTemplateSummarySchema = v.pipe(
  v.pipe(
    v.object({
      arn: v.intersect([
        EnvironmentTemplateArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the environment template.'),
        ),
      ]),
      createdAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time when the environment template was created.')),
      ]),
      description: v.optional(
        v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description('A description of the environment template.')),
        ]),
      ),
      displayName: v.optional(
        v.intersect([
          DisplayNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the environment template as displayed in the developer interface.',
            ),
          ),
        ]),
      ),
      lastModifiedAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time when the environment template was last modified.')),
      ]),
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the environment template.')),
      ]),
      provisioning: v.optional(
        v.intersect([
          ProvisioningSchema,
          v.pipe(
            v.any(),
            v.description(
              'When included, indicates that the environment template is for customer provisioned and managed infrastructure.',
            ),
          ),
        ]),
      ),
      recommendedVersion: v.optional(
        v.intersect([
          FullTemplateVersionNumberSchema,
          v.pipe(v.any(), v.description('The recommended version of the environment template.')),
        ]),
      ),
    }),
    v.description('The environment template data.'),
  ),
  v.metadata({ ref: 'EnvironmentTemplateSummary' }),
)

export type EnvironmentTemplateSummary = v.InferOutput<typeof EnvironmentTemplateSummarySchema>

export const EnvironmentTemplateSummaryListSchema = v.pipe(
  v.array(EnvironmentTemplateSummarySchema),
  v.metadata({ ref: 'EnvironmentTemplateSummaryList' }),
)

export type EnvironmentTemplateSummaryList = v.InferOutput<
  typeof EnvironmentTemplateSummaryListSchema
>

export const ListEnvironmentTemplatesOutputSchema = v.pipe(
  v.object({
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates the location of the next environment template in the array of environment templates, after the current requested list of environment templates.',
          ),
        ),
      ]),
    ),
    templates: v.intersect([
      EnvironmentTemplateSummaryListSchema,
      v.pipe(v.any(), v.description('An array of environment templates with detail data.')),
    ]),
  }),
  v.metadata({ ref: 'ListEnvironmentTemplatesOutput' }),
)

export type ListEnvironmentTemplatesOutput = v.InferOutput<
  typeof ListEnvironmentTemplatesOutputSchema
>

export const ListEnvironmentTemplatesInputSchema = v.pipe(
  v.partial(
    v.object({
      maxResults: v.intersect([
        MaxPageResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of environment templates to list.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates the location of the next environment template in the array of environment templates, after the list of environment templates that was previously requested.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListEnvironmentTemplatesInput' }),
)

export type ListEnvironmentTemplatesInput = v.InferOutput<
  typeof ListEnvironmentTemplatesInputSchema
>

export const EnvironmentSummarySchema = v.pipe(
  v.pipe(
    v.object({
      arn: v.intersect([
        EnvironmentArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the environment.')),
      ]),
      componentRoleArn: v.optional(
        v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Amazon Resource Name (ARN) of the IAM service role that Proton uses when provisioning directly defined components in this environment. It determines the scope of infrastructure that a component can provision.</p> <p>The environment must have a <code>componentRoleArn</code> to allow directly defined components to be associated with the environment.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      createdAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time when the environment was created.')),
      ]),
      deploymentStatus: v.intersect([
        DeploymentStatusSchema,
        v.pipe(v.any(), v.description('The environment deployment status.')),
      ]),
      deploymentStatusMessage: v.optional(
        v.intersect([
          StatusMessageSchema,
          v.pipe(v.any(), v.description('An environment deployment status message.')),
        ]),
      ),
      description: v.optional(
        v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description('The description of the environment.')),
        ]),
      ),
      environmentAccountConnectionId: v.optional(
        v.intersect([
          EnvironmentAccountConnectionIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the environment account connection that the environment is associated with.',
            ),
          ),
        ]),
      ),
      environmentAccountId: v.optional(
        v.intersect([
          AwsAccountIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the environment account that the environment infrastructure resources are provisioned in.',
            ),
          ),
        ]),
      ),
      lastDeploymentAttemptedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time when a deployment of the environment was last attempted.'),
        ),
      ]),
      lastDeploymentSucceededAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time when the environment was last deployed successfully.'),
        ),
      ]),
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the environment.')),
      ]),
      protonServiceRoleArn: v.optional(
        v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the Proton service role that allows Proton to make calls to other services on your behalf.',
            ),
          ),
        ]),
      ),
      provisioning: v.optional(
        v.intersect([
          ProvisioningSchema,
          v.pipe(
            v.any(),
            v.description(
              'When included, indicates that the environment template is for customer provisioned and managed infrastructure.',
            ),
          ),
        ]),
      ),
      templateMajorVersion: v.intersect([
        TemplateVersionPartSchema,
        v.pipe(v.any(), v.description('The major version of the environment template.')),
      ]),
      templateMinorVersion: v.intersect([
        TemplateVersionPartSchema,
        v.pipe(v.any(), v.description('The minor version of the environment template.')),
      ]),
      templateName: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the environment template.')),
      ]),
    }),
    v.description(
      'Summary data of an Proton environment resource. An Proton environment is a set of resources shared across Proton services.',
    ),
  ),
  v.metadata({ ref: 'EnvironmentSummary' }),
)

export type EnvironmentSummary = v.InferOutput<typeof EnvironmentSummarySchema>

export const EnvironmentSummaryListSchema = v.pipe(
  v.array(EnvironmentSummarySchema),
  v.metadata({ ref: 'EnvironmentSummaryList' }),
)

export type EnvironmentSummaryList = v.InferOutput<typeof EnvironmentSummaryListSchema>

export const ListEnvironmentsOutputSchema = v.pipe(
  v.object({
    environments: v.intersect([
      EnvironmentSummaryListSchema,
      v.pipe(v.any(), v.description('An array of environment detail data summaries.')),
    ]),
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates the location of the next environment in the array of environments, after the current requested list of environments.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListEnvironmentsOutput' }),
)

export type ListEnvironmentsOutput = v.InferOutput<typeof ListEnvironmentsOutputSchema>

export const EnvironmentTemplateFilterSchema = v.pipe(
  v.pipe(
    v.object({
      majorVersion: v.intersect([
        TemplateVersionPartSchema,
        v.pipe(
          v.any(),
          v.description('Include <code>majorVersion</code> to filter search for a major version.'),
        ),
      ]),
      templateName: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description('Include <code>templateName</code> to filter search for a template name.'),
        ),
      ]),
    }),
    v.description('A search filter for environment templates.'),
  ),
  v.metadata({ ref: 'EnvironmentTemplateFilter' }),
)

export type EnvironmentTemplateFilter = v.InferOutput<typeof EnvironmentTemplateFilterSchema>

export const EnvironmentTemplateFilterListSchema = v.pipe(
  v.array(EnvironmentTemplateFilterSchema),
  v.metadata({ ref: 'EnvironmentTemplateFilterList' }),
)

export type EnvironmentTemplateFilterList = v.InferOutput<
  typeof EnvironmentTemplateFilterListSchema
>

export const ListEnvironmentsInputSchema = v.pipe(
  v.partial(
    v.object({
      environmentTemplates: v.intersect([
        EnvironmentTemplateFilterListSchema,
        v.pipe(v.any(), v.description('An array of the versions of the environment template.')),
      ]),
      maxResults: v.intersect([
        MaxPageResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of environments to list.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates the location of the next environment in the array of environments, after the list of environments that was previously requested.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListEnvironmentsInput' }),
)

export type ListEnvironmentsInput = v.InferOutput<typeof ListEnvironmentsInputSchema>

export const RepositorySummarySchema = v.pipe(
  v.pipe(
    v.object({
      arn: v.intersect([
        RepositoryArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the linked repository.')),
      ]),
      connectionArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the of your connection that connects Proton to your repository.',
          ),
        ),
      ]),
      name: v.intersect([
        RepositoryNameSchema,
        v.pipe(v.any(), v.description('The repository name.')),
      ]),
      provider: v.intersect([
        RepositoryProviderSchema,
        v.pipe(v.any(), v.description('The repository provider.')),
      ]),
    }),
    v.description(
      'Summary data of a linked repository—a repository that has been registered with Proton.',
    ),
  ),
  v.metadata({ ref: 'RepositorySummary' }),
)

export type RepositorySummary = v.InferOutput<typeof RepositorySummarySchema>

export const RepositorySummaryListSchema = v.pipe(
  v.array(RepositorySummarySchema),
  v.metadata({ ref: 'RepositorySummaryList' }),
)

export type RepositorySummaryList = v.InferOutput<typeof RepositorySummaryListSchema>

export const ListRepositoriesOutputSchema = v.pipe(
  v.object({
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates the location of the next repository in the array of repositories, after the current requested list of repositories. ',
          ),
        ),
      ]),
    ),
    repositories: v.intersect([
      RepositorySummaryListSchema,
      v.pipe(v.any(), v.description('An array of repository links.')),
    ]),
  }),
  v.metadata({ ref: 'ListRepositoriesOutput' }),
)

export type ListRepositoriesOutput = v.InferOutput<typeof ListRepositoriesOutputSchema>

export const ListRepositoriesInputSchema = v.pipe(
  v.partial(
    v.object({
      maxResults: v.intersect([
        MaxPageResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of repositories to list.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates the location of the next repository in the array of repositories, after the list of repositories previously requested.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListRepositoriesInput' }),
)

export type ListRepositoriesInput = v.InferOutput<typeof ListRepositoriesInputSchema>

export const RepositorySyncDefinitionSchema = v.pipe(
  v.pipe(
    v.object({
      branch: v.intersect([
        GitBranchNameSchema,
        v.pipe(v.any(), v.description('The repository branch.')),
      ]),
      directory: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The directory in the repository.')),
      ]),
      parent: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The resource that is synced from.')),
      ]),
      target: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The resource that is synced to.')),
      ]),
    }),
    v.description('A repository sync definition.'),
  ),
  v.metadata({ ref: 'RepositorySyncDefinition' }),
)

export type RepositorySyncDefinition = v.InferOutput<typeof RepositorySyncDefinitionSchema>

export const RepositorySyncDefinitionListSchema = v.pipe(
  v.array(RepositorySyncDefinitionSchema),
  v.metadata({ ref: 'RepositorySyncDefinitionList' }),
)

export type RepositorySyncDefinitionList = v.InferOutput<typeof RepositorySyncDefinitionListSchema>

export const ListRepositorySyncDefinitionsOutputSchema = v.pipe(
  v.object({
    nextToken: v.optional(
      v.intersect([
        EmptyNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates the location of the next repository sync definition in the array of repository sync definitions, after the current requested list of repository sync definitions.',
          ),
        ),
      ]),
    ),
    syncDefinitions: v.intersect([
      RepositorySyncDefinitionListSchema,
      v.pipe(v.any(), v.description('An array of repository sync definitions.')),
    ]),
  }),
  v.metadata({ ref: 'ListRepositorySyncDefinitionsOutput' }),
)

export type ListRepositorySyncDefinitionsOutput = v.InferOutput<
  typeof ListRepositorySyncDefinitionsOutputSchema
>

export const ListRepositorySyncDefinitionsInputSchema = v.pipe(
  v.object({
    nextToken: v.optional(
      v.intersect([
        EmptyNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates the location of the next repository sync definition in the array of repository sync definitions, after the list of repository sync definitions previously requested.',
          ),
        ),
      ]),
    ),
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(v.any(), v.description('The repository name.')),
    ]),
    repositoryProvider: v.intersect([
      RepositoryProviderSchema,
      v.pipe(v.any(), v.description('The repository provider.')),
    ]),
    syncType: v.intersect([
      SyncTypeSchema,
      v.pipe(
        v.any(),
        v.description('The sync type. The only supported value is <code>TEMPLATE_SYNC</code>.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'ListRepositorySyncDefinitionsInput' }),
)

export type ListRepositorySyncDefinitionsInput = v.InferOutput<
  typeof ListRepositorySyncDefinitionsInputSchema
>

export const ListServiceInstanceOutputsOutputSchema = v.pipe(
  v.object({
    nextToken: v.optional(
      v.intersect([
        EmptyNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates the location of the next output in the array of outputs, after the current requested list of outputs.',
          ),
        ),
      ]),
    ),
    outputs: v.intersect([
      OutputsListSchema,
      v.pipe(
        v.any(),
        v.description('An array of service instance Infrastructure as Code (IaC) outputs.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'ListServiceInstanceOutputsOutput' }),
)

export type ListServiceInstanceOutputsOutput = v.InferOutput<
  typeof ListServiceInstanceOutputsOutputSchema
>

export const ListServiceInstanceOutputsInputSchema = v.pipe(
  v.object({
    nextToken: v.optional(
      v.intersect([
        EmptyNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates the location of the next output in the array of outputs, after the list of outputs that was previously requested.',
          ),
        ),
      ]),
    ),
    serviceInstanceName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the service instance whose outputs you want.')),
    ]),
    serviceName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the service that <code>serviceInstanceName</code> is associated to.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'ListServiceInstanceOutputsInput' }),
)

export type ListServiceInstanceOutputsInput = v.InferOutput<
  typeof ListServiceInstanceOutputsInputSchema
>

export const ListServiceInstanceProvisionedResourcesOutputSchema = v.pipe(
  v.object({
    nextToken: v.optional(
      v.intersect([
        EmptyNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates the location of the next provisioned resource in the array of provisioned resources, after the current requested list of provisioned resources.',
          ),
        ),
      ]),
    ),
    provisionedResources: v.intersect([
      ProvisionedResourceListSchema,
      v.pipe(v.any(), v.description('An array of provisioned resources for a service instance.')),
    ]),
  }),
  v.metadata({ ref: 'ListServiceInstanceProvisionedResourcesOutput' }),
)

export type ListServiceInstanceProvisionedResourcesOutput = v.InferOutput<
  typeof ListServiceInstanceProvisionedResourcesOutputSchema
>

export const ListServiceInstanceProvisionedResourcesInputSchema = v.pipe(
  v.object({
    nextToken: v.optional(
      v.intersect([
        EmptyNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates the location of the next provisioned resource in the array of provisioned resources, after the list of provisioned resources that was previously requested.',
          ),
        ),
      ]),
    ),
    serviceInstanceName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the service instance whose provisioned resources you want.'),
      ),
    ]),
    serviceName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the service that <code>serviceInstanceName</code> is associated to.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'ListServiceInstanceProvisionedResourcesInput' }),
)

export type ListServiceInstanceProvisionedResourcesInput = v.InferOutput<
  typeof ListServiceInstanceProvisionedResourcesInputSchema
>

export const ServiceInstanceSummarySchema = v.pipe(
  v.pipe(
    v.object({
      arn: v.intersect([
        ServiceInstanceArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the service instance.')),
      ]),
      createdAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time when the service instance was created.')),
      ]),
      deploymentStatus: v.intersect([
        DeploymentStatusSchema,
        v.pipe(v.any(), v.description('The service instance deployment status.')),
      ]),
      deploymentStatusMessage: v.optional(
        v.intersect([
          StatusMessageSchema,
          v.pipe(v.any(), v.description('A service instance deployment status message.')),
        ]),
      ),
      environmentName: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the environment that the service instance was deployed into.'),
        ),
      ]),
      lastDeploymentAttemptedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time when a deployment of the service was last attempted.'),
        ),
      ]),
      lastDeploymentSucceededAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time when the service was last deployed successfully.')),
      ]),
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the service instance.')),
      ]),
      serviceName: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the service that the service instance belongs to.'),
        ),
      ]),
      templateMajorVersion: v.intersect([
        TemplateVersionPartSchema,
        v.pipe(v.any(), v.description('The service instance template major version.')),
      ]),
      templateMinorVersion: v.intersect([
        TemplateVersionPartSchema,
        v.pipe(v.any(), v.description('The service instance template minor version.')),
      ]),
      templateName: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the service template.')),
      ]),
    }),
    v.description('Summary data of an Proton service instance resource.'),
  ),
  v.metadata({ ref: 'ServiceInstanceSummary' }),
)

export type ServiceInstanceSummary = v.InferOutput<typeof ServiceInstanceSummarySchema>

export const ServiceInstanceSummaryListSchema = v.pipe(
  v.array(ServiceInstanceSummarySchema),
  v.metadata({ ref: 'ServiceInstanceSummaryList' }),
)

export type ServiceInstanceSummaryList = v.InferOutput<typeof ServiceInstanceSummaryListSchema>

export const ListServiceInstancesOutputSchema = v.pipe(
  v.object({
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates the location of the next service instance in the array of service instances, after the current requested list of service instances.',
          ),
        ),
      ]),
    ),
    serviceInstances: v.intersect([
      ServiceInstanceSummaryListSchema,
      v.pipe(v.any(), v.description('An array of service instances with summary data.')),
    ]),
  }),
  v.metadata({ ref: 'ListServiceInstancesOutput' }),
)

export type ListServiceInstancesOutput = v.InferOutput<typeof ListServiceInstancesOutputSchema>

export const ListServiceInstancesFilterBySchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ListServiceInstancesFilterBy' }),
)

export type ListServiceInstancesFilterBy = v.InferOutput<typeof ListServiceInstancesFilterBySchema>

export const ListServiceInstancesFilterValueSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ListServiceInstancesFilterValue' }),
)

export type ListServiceInstancesFilterValue = v.InferOutput<
  typeof ListServiceInstancesFilterValueSchema
>

export const ListServiceInstancesFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        key: v.intersect([
          ListServiceInstancesFilterBySchema,
          v.pipe(v.any(), v.description('The name of a filtering criterion.')),
        ]),
        value: v.intersect([
          ListServiceInstancesFilterValueSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A value to filter by.</p> <p>With the date/time keys (<code>*At{Before,After}</code>), the value is a valid <a href="https://datatracker.ietf.org/doc/html/rfc3339.html">RFC 3339</a> string with no UTC offset and with an optional fractional precision (for example, <code>1985-04-12T23:20:50.52Z</code>).</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A filtering criterion to scope down the result list of the <a>ListServiceInstances</a> action.',
    ),
  ),
  v.metadata({ ref: 'ListServiceInstancesFilter' }),
)

export type ListServiceInstancesFilter = v.InferOutput<typeof ListServiceInstancesFilterSchema>

export const ListServiceInstancesFilterListSchema = v.pipe(
  v.array(ListServiceInstancesFilterSchema),
  v.metadata({ ref: 'ListServiceInstancesFilterList' }),
)

export type ListServiceInstancesFilterList = v.InferOutput<
  typeof ListServiceInstancesFilterListSchema
>

export const ListServiceInstancesSortBySchema = v.pipe(
  v.picklist([
    'name',
    'deploymentStatus',
    'templateName',
    'serviceName',
    'environmentName',
    'lastDeploymentAttemptedAt',
    'createdAt',
  ]),
  v.metadata({ ref: 'ListServiceInstancesSortBy' }),
)

export type ListServiceInstancesSortBy = v.InferOutput<typeof ListServiceInstancesSortBySchema>

export const SortOrderSchema = v.pipe(
  v.picklist(['ASCENDING', 'DESCENDING']),
  v.metadata({ ref: 'SortOrder' }),
)

export type SortOrder = v.InferOutput<typeof SortOrderSchema>

export const ListServiceInstancesInputSchema = v.pipe(
  v.partial(
    v.object({
      filters: v.intersect([
        ListServiceInstancesFilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of filtering criteria that scope down the result list. By default, all service instances in the Amazon Web Services account are returned.',
          ),
        ),
      ]),
      maxResults: v.intersect([
        MaxPageResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of service instances to list.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates the location of the next service in the array of service instances, after the list of service instances that was previously requested.',
          ),
        ),
      ]),
      serviceName: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the service that the service instance belongs to.'),
        ),
      ]),
      sortBy: v.intersect([
        ListServiceInstancesSortBySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The field that the result list is sorted by.</p> <p>When you choose to sort by <code>serviceName</code>, service instances within each service are sorted by service instance name.</p> <p>Default: <code>serviceName</code> </p>',
          ),
        ),
      ]),
      sortOrder: v.intersect([
        SortOrderSchema,
        v.pipe(
          v.any(),
          v.description('<p>Result list sort order.</p> <p>Default: <code>ASCENDING</code> </p>'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListServiceInstancesInput' }),
)

export type ListServiceInstancesInput = v.InferOutput<typeof ListServiceInstancesInputSchema>

export const ListServicePipelineOutputsOutputSchema = v.pipe(
  v.object({
    nextToken: v.optional(
      v.intersect([
        EmptyNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates the location of the next output in the array of outputs, after the current requested list of outputs.',
          ),
        ),
      ]),
    ),
    outputs: v.intersect([
      OutputsListSchema,
      v.pipe(
        v.any(),
        v.description('An array of service pipeline Infrastructure as Code (IaC) outputs.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'ListServicePipelineOutputsOutput' }),
)

export type ListServicePipelineOutputsOutput = v.InferOutput<
  typeof ListServicePipelineOutputsOutputSchema
>

export const ListServicePipelineOutputsInputSchema = v.pipe(
  v.object({
    nextToken: v.optional(
      v.intersect([
        EmptyNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates the location of the next output in the array of outputs, after the list of outputs that was previously requested.',
          ),
        ),
      ]),
    ),
    serviceName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description("The name of the service whose pipeline's outputs you want.")),
    ]),
  }),
  v.metadata({ ref: 'ListServicePipelineOutputsInput' }),
)

export type ListServicePipelineOutputsInput = v.InferOutput<
  typeof ListServicePipelineOutputsInputSchema
>

export const ListServicePipelineProvisionedResourcesOutputSchema = v.pipe(
  v.object({
    nextToken: v.optional(
      v.intersect([
        EmptyNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates the location of the next provisioned resource in the array of provisioned resources, after the current requested list of provisioned resources.',
          ),
        ),
      ]),
    ),
    provisionedResources: v.intersect([
      ProvisionedResourceListSchema,
      v.pipe(
        v.any(),
        v.description('An array of provisioned resources for a service and pipeline.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'ListServicePipelineProvisionedResourcesOutput' }),
)

export type ListServicePipelineProvisionedResourcesOutput = v.InferOutput<
  typeof ListServicePipelineProvisionedResourcesOutputSchema
>

export const ListServicePipelineProvisionedResourcesInputSchema = v.pipe(
  v.object({
    nextToken: v.optional(
      v.intersect([
        EmptyNextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates the location of the next provisioned resource in the array of provisioned resources, after the list of provisioned resources that was previously requested.',
          ),
        ),
      ]),
    ),
    serviceName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description("The name of the service whose pipeline's provisioned resources you want."),
      ),
    ]),
  }),
  v.metadata({ ref: 'ListServicePipelineProvisionedResourcesInput' }),
)

export type ListServicePipelineProvisionedResourcesInput = v.InferOutput<
  typeof ListServicePipelineProvisionedResourcesInputSchema
>

export const ServiceTemplateVersionSummarySchema = v.pipe(
  v.pipe(
    v.object({
      arn: v.intersect([
        ServiceTemplateVersionArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the version of a service template.'),
        ),
      ]),
      createdAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time when the version of a service template was created.'),
        ),
      ]),
      description: v.optional(
        v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description('A description of the version of a service template.')),
        ]),
      ),
      lastModifiedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time when the version of a service template was last modified.'),
        ),
      ]),
      majorVersion: v.intersect([
        TemplateVersionPartSchema,
        v.pipe(
          v.any(),
          v.description(
            "The latest major version that's associated with the version of a service template.",
          ),
        ),
      ]),
      minorVersion: v.intersect([
        TemplateVersionPartSchema,
        v.pipe(v.any(), v.description('The minor version of a service template.')),
      ]),
      recommendedMinorVersion: v.optional(
        v.intersect([
          TemplateVersionPartSchema,
          v.pipe(v.any(), v.description('The recommended minor version of the service template.')),
        ]),
      ),
      status: v.intersect([
        TemplateVersionStatusSchema,
        v.pipe(v.any(), v.description('The service template minor version status.')),
      ]),
      statusMessage: v.optional(
        v.intersect([
          StatusMessageSchema,
          v.pipe(v.any(), v.description('A service template minor version status message.')),
        ]),
      ),
      templateName: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the service template.')),
      ]),
    }),
    v.description('Summary data of an Proton service template version resource.'),
  ),
  v.metadata({ ref: 'ServiceTemplateVersionSummary' }),
)

export type ServiceTemplateVersionSummary = v.InferOutput<
  typeof ServiceTemplateVersionSummarySchema
>

export const ServiceTemplateVersionSummaryListSchema = v.pipe(
  v.array(ServiceTemplateVersionSummarySchema),
  v.metadata({ ref: 'ServiceTemplateVersionSummaryList' }),
)

export type ServiceTemplateVersionSummaryList = v.InferOutput<
  typeof ServiceTemplateVersionSummaryListSchema
>

export const ListServiceTemplateVersionsOutputSchema = v.pipe(
  v.object({
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates the location of the next major or minor version in the array of major or minor versions of a service template, after the current requested list of service major or minor versions.',
          ),
        ),
      ]),
    ),
    templateVersions: v.intersect([
      ServiceTemplateVersionSummaryListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of major or minor versions of a service template with detail data.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'ListServiceTemplateVersionsOutput' }),
)

export type ListServiceTemplateVersionsOutput = v.InferOutput<
  typeof ListServiceTemplateVersionsOutputSchema
>

export const ListServiceTemplateVersionsInputSchema = v.pipe(
  v.object({
    majorVersion: v.optional(
      v.intersect([
        TemplateVersionPartSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>To view a list of minor of versions under a major version of a service template, include <code>major Version</code>.</p> <p>To view a list of major versions of a service template, <i>exclude</i> <code>major Version</code>.</p>',
          ),
        ),
      ]),
    ),
    maxResults: v.optional(
      v.intersect([
        MaxPageResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of major or minor versions of a service template to list.',
          ),
        ),
      ]),
    ),
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates the location of the next major or minor version in the array of major or minor versions of a service template, after the list of major or minor versions that was previously requested.',
          ),
        ),
      ]),
    ),
    templateName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the service template.')),
    ]),
  }),
  v.metadata({ ref: 'ListServiceTemplateVersionsInput' }),
)

export type ListServiceTemplateVersionsInput = v.InferOutput<
  typeof ListServiceTemplateVersionsInputSchema
>

export const ServiceTemplateSummarySchema = v.pipe(
  v.pipe(
    v.object({
      arn: v.intersect([
        ServiceTemplateArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the service template.')),
      ]),
      createdAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time when the service template was created.')),
      ]),
      description: v.optional(
        v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description('A description of the service template.')),
        ]),
      ),
      displayName: v.optional(
        v.intersect([
          DisplayNameSchema,
          v.pipe(
            v.any(),
            v.description('The service template name as displayed in the developer interface.'),
          ),
        ]),
      ),
      lastModifiedAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time when the service template was last modified.')),
      ]),
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the service template.')),
      ]),
      pipelineProvisioning: v.optional(
        v.intersect([
          ProvisioningSchema,
          v.pipe(
            v.any(),
            v.description(
              "If <code>pipelineProvisioning</code> is <code>true</code>, a service pipeline is included in the service template, otherwise a service pipeline <i>isn't</i> included in the service template.",
            ),
          ),
        ]),
      ),
      recommendedVersion: v.optional(
        v.intersect([
          FullTemplateVersionNumberSchema,
          v.pipe(v.any(), v.description('The recommended version of the service template.')),
        ]),
      ),
    }),
    v.description('Summary data of an Proton service template resource.'),
  ),
  v.metadata({ ref: 'ServiceTemplateSummary' }),
)

export type ServiceTemplateSummary = v.InferOutput<typeof ServiceTemplateSummarySchema>

export const ServiceTemplateSummaryListSchema = v.pipe(
  v.array(ServiceTemplateSummarySchema),
  v.metadata({ ref: 'ServiceTemplateSummaryList' }),
)

export type ServiceTemplateSummaryList = v.InferOutput<typeof ServiceTemplateSummaryListSchema>

export const ListServiceTemplatesOutputSchema = v.pipe(
  v.object({
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates the location of the next service template in the array of service templates, after the current requested list of service templates.',
          ),
        ),
      ]),
    ),
    templates: v.intersect([
      ServiceTemplateSummaryListSchema,
      v.pipe(v.any(), v.description('An array of service templates with detail data.')),
    ]),
  }),
  v.metadata({ ref: 'ListServiceTemplatesOutput' }),
)

export type ListServiceTemplatesOutput = v.InferOutput<typeof ListServiceTemplatesOutputSchema>

export const ListServiceTemplatesInputSchema = v.pipe(
  v.partial(
    v.object({
      maxResults: v.intersect([
        MaxPageResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of service templates to list.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates the location of the next service template in the array of service templates, after the list of service templates previously requested.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListServiceTemplatesInput' }),
)

export type ListServiceTemplatesInput = v.InferOutput<typeof ListServiceTemplatesInputSchema>

export const ServiceSummarySchema = v.pipe(
  v.pipe(
    v.object({
      arn: v.intersect([
        ServiceArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the service.')),
      ]),
      createdAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time when the service was created.')),
      ]),
      description: v.optional(
        v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description('A description of the service.')),
        ]),
      ),
      lastModifiedAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time when the service was last modified.')),
      ]),
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the service.')),
      ]),
      status: v.intersect([
        ServiceStatusSchema,
        v.pipe(v.any(), v.description('The status of the service.')),
      ]),
      statusMessage: v.optional(
        v.intersect([
          StatusMessageSchema,
          v.pipe(v.any(), v.description('A service status message.')),
        ]),
      ),
      templateName: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the service template.')),
      ]),
    }),
    v.description('Summary data of an Proton service resource.'),
  ),
  v.metadata({ ref: 'ServiceSummary' }),
)

export type ServiceSummary = v.InferOutput<typeof ServiceSummarySchema>

export const ServiceSummaryListSchema = v.pipe(
  v.array(ServiceSummarySchema),
  v.metadata({ ref: 'ServiceSummaryList' }),
)

export type ServiceSummaryList = v.InferOutput<typeof ServiceSummaryListSchema>

export const ListServicesOutputSchema = v.pipe(
  v.object({
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates the location of the next service in the array of services, after the current requested list of services.',
          ),
        ),
      ]),
    ),
    services: v.intersect([
      ServiceSummaryListSchema,
      v.pipe(v.any(), v.description('An array of services with summaries of detail data.')),
    ]),
  }),
  v.metadata({ ref: 'ListServicesOutput' }),
)

export type ListServicesOutput = v.InferOutput<typeof ListServicesOutputSchema>

export const ListServicesInputSchema = v.pipe(
  v.partial(
    v.object({
      maxResults: v.intersect([
        MaxPageResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of services to list.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates the location of the next service in the array of services, after the list of services that was previously requested.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListServicesInput' }),
)

export type ListServicesInput = v.InferOutput<typeof ListServicesInputSchema>

export const ListTagsForResourceOutputSchema = v.pipe(
  v.object({
    nextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates the location of the next resource tag in the array of resource tags, after the current requested list of resource tags.',
          ),
        ),
      ]),
    ),
    tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('A list of resource tags with detail data.')),
    ]),
  }),
  v.metadata({ ref: 'ListTagsForResourceOutput' }),
)

export type ListTagsForResourceOutput = v.InferOutput<typeof ListTagsForResourceOutputSchema>

export const ListTagsForResourceInputSchema = v.pipe(
  v.object({
    maxResults: v.optional(
      v.intersect([
        MaxPageResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of tags to list.')),
      ]),
    ),
    nextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that indicates the location of the next resource tag in the array of resource tags, after the list of resource tags that was previously requested.',
          ),
        ),
      ]),
    ),
    resourceArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the resource for the listed tags.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'ListTagsForResourceInput' }),
)

export type ListTagsForResourceInput = v.InferOutput<typeof ListTagsForResourceInputSchema>

export const NotifyResourceDeploymentStatusChangeOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'NotifyResourceDeploymentStatusChangeOutput' }),
)

export type NotifyResourceDeploymentStatusChangeOutput = v.InferOutput<
  typeof NotifyResourceDeploymentStatusChangeOutputSchema
>

export const DeploymentIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)),
  v.metadata({ ref: 'DeploymentId' }),
)

export type DeploymentId = v.InferOutput<typeof DeploymentIdSchema>

export const NotifyResourceDeploymentStatusChangeInputOutputsListSchema = v.pipe(
  v.pipe(v.array(OutputSchema), v.minLength(0), v.maxLength(50)),
  v.metadata({ ref: 'NotifyResourceDeploymentStatusChangeInputOutputsList' }),
)

export type NotifyResourceDeploymentStatusChangeInputOutputsList = v.InferOutput<
  typeof NotifyResourceDeploymentStatusChangeInputOutputsListSchema
>

export const ResourceDeploymentStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['IN_PROGRESS', 'FAILED', 'SUCCEEDED']),
    v.description('The state that a PR-based deployment can be updated to.'),
  ),
  v.metadata({ ref: 'ResourceDeploymentStatus' }),
)

export type ResourceDeploymentStatus = v.InferOutput<typeof ResourceDeploymentStatusSchema>

export const NotifyResourceDeploymentStatusChangeInputStatusMessageStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(5000)),
  v.metadata({ ref: 'NotifyResourceDeploymentStatusChangeInputStatusMessageString' }),
)

export type NotifyResourceDeploymentStatusChangeInputStatusMessageString = v.InferOutput<
  typeof NotifyResourceDeploymentStatusChangeInputStatusMessageStringSchema
>

export const NotifyResourceDeploymentStatusChangeInputSchema = v.pipe(
  v.object({
    deploymentId: v.optional(
      v.intersect([
        DeploymentIdSchema,
        v.pipe(v.any(), v.description('The deployment ID for your provisioned resource.')),
      ]),
    ),
    outputs: v.optional(
      v.intersect([
        NotifyResourceDeploymentStatusChangeInputOutputsListSchema,
        v.pipe(
          v.any(),
          v.description(
            "The provisioned resource state change detail data that's returned by Proton.",
          ),
        ),
      ]),
    ),
    resourceArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The provisioned resource Amazon Resource Name (ARN).')),
    ]),
    status: v.optional(
      v.intersect([
        ResourceDeploymentStatusSchema,
        v.pipe(v.any(), v.description('The status of your provisioned resource.')),
      ]),
    ),
    statusMessage: v.optional(
      v.intersect([
        NotifyResourceDeploymentStatusChangeInputStatusMessageStringSchema,
        v.pipe(
          v.any(),
          v.description('The deployment status message for your provisioned resource.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'NotifyResourceDeploymentStatusChangeInput' }),
)

export type NotifyResourceDeploymentStatusChangeInput = v.InferOutput<
  typeof NotifyResourceDeploymentStatusChangeInputSchema
>

export const RejectEnvironmentAccountConnectionOutputSchema = v.pipe(
  v.object({
    environmentAccountConnection: v.intersect([
      EnvironmentAccountConnectionSchema,
      v.pipe(
        v.any(),
        v.description("The environment connection account detail data that's returned by Proton."),
      ),
    ]),
  }),
  v.metadata({ ref: 'RejectEnvironmentAccountConnectionOutput' }),
)

export type RejectEnvironmentAccountConnectionOutput = v.InferOutput<
  typeof RejectEnvironmentAccountConnectionOutputSchema
>

export const RejectEnvironmentAccountConnectionInputSchema = v.pipe(
  v.object({
    id: v.intersect([
      EnvironmentAccountConnectionIdSchema,
      v.pipe(v.any(), v.description('The ID of the environment account connection to reject.')),
    ]),
  }),
  v.metadata({ ref: 'RejectEnvironmentAccountConnectionInput' }),
)

export type RejectEnvironmentAccountConnectionInput = v.InferOutput<
  typeof RejectEnvironmentAccountConnectionInputSchema
>

export const TagResourceOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceOutput' }),
)

export type TagResourceOutput = v.InferOutput<typeof TagResourceOutputSchema>

export const TagResourceInputSchema = v.pipe(
  v.object({
    resourceArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the Proton resource to apply customer tags to.',
        ),
      ),
    ]),
    tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('A list of customer tags to apply to the Proton resource.')),
    ]),
  }),
  v.metadata({ ref: 'TagResourceInput' }),
)

export type TagResourceInput = v.InferOutput<typeof TagResourceInputSchema>

export const UntagResourceOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceOutput' }),
)

export type UntagResourceOutput = v.InferOutput<typeof UntagResourceOutputSchema>

export const TagKeyListSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(50)),
  v.metadata({ ref: 'TagKeyList' }),
)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceInputSchema = v.pipe(
  v.object({
    resourceArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the resource to remove customer tags from.',
        ),
      ),
    ]),
    tagKeys: v.intersect([
      TagKeyListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of customer tag keys that indicate the customer tags to be removed from the resource.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UntagResourceInput' }),
)

export type UntagResourceInput = v.InferOutput<typeof UntagResourceInputSchema>

export const UpdateAccountSettingsOutputSchema = v.pipe(
  v.object({
    accountSettings: v.intersect([
      AccountSettingsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Proton pipeline service role and repository data shared across the Amazon Web Services account.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateAccountSettingsOutput' }),
)

export type UpdateAccountSettingsOutput = v.InferOutput<typeof UpdateAccountSettingsOutputSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const UpdateAccountSettingsInputSchema = v.pipe(
  v.partial(
    v.object({
      deletePipelineProvisioningRepository: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Set to <code>true</code> to remove a configured pipeline repository from the account settings. Don't set this field if you are updating the configured pipeline repository.",
          ),
        ),
      ]),
      pipelineCodebuildRoleArn: v.intersect([
        RoleArnOrEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the service role you want to use for provisioning pipelines. Proton assumes this role for CodeBuild-based provisioning.',
          ),
        ),
      ]),
      pipelineProvisioningRepository: v.intersect([
        RepositoryBranchInputSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A linked repository for pipeline provisioning. Specify it if you have environments configured for self-managed provisioning with services that include pipelines. A linked repository is a repository that has been registered with Proton. For more information, see <a>CreateRepository</a>.</p> <p>To remove a previously configured repository, set <code>deletePipelineProvisioningRepository</code> to <code>true</code>, and don't set <code>pipelineProvisioningRepository</code>.</p>",
          ),
        ),
      ]),
      pipelineServiceRoleArn: v.intersect([
        RoleArnOrEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the service role you want to use for provisioning pipelines. Assumed by Proton for Amazon Web Services-managed provisioning, and by customer-owned automation for self-managed provisioning.</p> <p>To remove a previously configured ARN, specify an empty string.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateAccountSettingsInput' }),
)

export type UpdateAccountSettingsInput = v.InferOutput<typeof UpdateAccountSettingsInputSchema>

export const UpdateComponentOutputSchema = v.pipe(
  v.object({
    component: v.intersect([
      ComponentSchema,
      v.pipe(v.any(), v.description('The detailed data of the updated component.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateComponentOutput' }),
)

export type UpdateComponentOutput = v.InferOutput<typeof UpdateComponentOutputSchema>

export const ComponentDeploymentUpdateTypeSchema = v.pipe(
  v.picklist(['NONE', 'CURRENT_VERSION']),
  v.metadata({ ref: 'ComponentDeploymentUpdateType' }),
)

export type ComponentDeploymentUpdateType = v.InferOutput<
  typeof ComponentDeploymentUpdateTypeSchema
>

export const ResourceNameOrEmptySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/(^$)|^[0-9A-Za-z]+[0-9A-Za-z_\-]*$/),
    v.minCodePoints(0),
    v.maxCodePoints(100),
  ),
  v.metadata({ ref: 'ResourceNameOrEmpty' }),
)

export type ResourceNameOrEmpty = v.InferOutput<typeof ResourceNameOrEmptySchema>

export const UpdateComponentInputSchema = v.pipe(
  v.object({
    clientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(v.any(), v.description('The client token for the updated component.')),
      ]),
    ),
    deploymentType: v.intersect([
      ComponentDeploymentUpdateTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The deployment type. It defines the mode for updating a component, as follows:</p> <dl> <dt/> <dd> <p> <code>NONE</code> </p> <p>In this mode, a deployment <i>doesn't</i> occur. Only the requested metadata parameters are updated. You can only specify <code>description</code> in this mode.</p> </dd> <dt/> <dd> <p> <code>CURRENT_VERSION</code> </p> <p>In this mode, the component is deployed and updated with the new <code>serviceSpec</code>, <code>templateSource</code>, and/or <code>type</code> that you provide. Only requested parameters are updated.</p> </dd> </dl>",
        ),
      ),
    ]),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(
          v.any(),
          v.description('An optional customer-provided description of the component.'),
        ),
      ]),
    ),
    name: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the component to update.')),
    ]),
    serviceInstanceName: v.optional(
      v.intersect([
        ResourceNameOrEmptySchema,
        v.pipe(
          v.any(),
          v.description(
            "The name of the service instance that you want to attach this component to. Don't specify to keep the component's current service instance attachment. Specify an empty string to detach the component from the service instance it's attached to. Specify non-empty values for both <code>serviceInstanceName</code> and <code>serviceName</code> or for neither of them.",
          ),
        ),
      ]),
    ),
    serviceName: v.optional(
      v.intersect([
        ResourceNameOrEmptySchema,
        v.pipe(
          v.any(),
          v.description(
            "The name of the service that <code>serviceInstanceName</code> is associated with. Don't specify to keep the component's current service instance attachment. Specify an empty string to detach the component from the service instance it's attached to. Specify non-empty values for both <code>serviceInstanceName</code> and <code>serviceName</code> or for neither of them.",
          ),
        ),
      ]),
    ),
    serviceSpec: v.optional(
      v.intersect([
        SpecContentsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The service spec that you want the component to use to access service inputs. Set this only when the component is attached to a service instance.',
          ),
        ),
      ]),
    ),
    templateFile: v.optional(
      v.intersect([
        TemplateFileContentsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A path to the Infrastructure as Code (IaC) file describing infrastructure that a custom component provisions.</p> <note> <p>Components support a single IaC file, even if you use Terraform as your template language.</p> </note>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateComponentInput' }),
)

export type UpdateComponentInput = v.InferOutput<typeof UpdateComponentInputSchema>

export const UpdateEnvironmentOutputSchema = v.pipe(
  v.object({
    environment: v.intersect([
      EnvironmentSchema,
      v.pipe(v.any(), v.description("The environment detail data that's returned by Proton.")),
    ]),
  }),
  v.metadata({ ref: 'UpdateEnvironmentOutput' }),
)

export type UpdateEnvironmentOutput = v.InferOutput<typeof UpdateEnvironmentOutputSchema>

export const DeploymentUpdateTypeSchema = v.pipe(
  v.picklist(['NONE', 'CURRENT_VERSION', 'MINOR_VERSION', 'MAJOR_VERSION']),
  v.metadata({ ref: 'DeploymentUpdateType' }),
)

export type DeploymentUpdateType = v.InferOutput<typeof DeploymentUpdateTypeSchema>

export const UpdateEnvironmentInputSchema = v.pipe(
  v.object({
    codebuildRoleArn: v.optional(
      v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the IAM service role that allows Proton to provision infrastructure using CodeBuild-based provisioning on your behalf.',
          ),
        ),
      ]),
    ),
    componentRoleArn: v.optional(
      v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the IAM service role that Proton uses when provisioning directly defined components in this environment. It determines the scope of infrastructure that a component can provision.</p> <p>The environment must have a <code>componentRoleArn</code> to allow directly defined components to be associated with the environment.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    deploymentType: v.intersect([
      DeploymentUpdateTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>There are four modes for updating an environment. The <code>deploymentType</code> field defines the mode.</p> <dl> <dt/> <dd> <p> <code>NONE</code> </p> <p>In this mode, a deployment <i>doesn't</i> occur. Only the requested metadata parameters are updated.</p> </dd> <dt/> <dd> <p> <code>CURRENT_VERSION</code> </p> <p>In this mode, the environment is deployed and updated with the new spec that you provide. Only requested parameters are updated. <i>Don’t</i> include major or minor version parameters when you use this <code>deployment-type</code>.</p> </dd> <dt/> <dd> <p> <code>MINOR_VERSION</code> </p> <p>In this mode, the environment is deployed and updated with the published, recommended (latest) minor version of the current major version in use, by default. You can also specify a different minor version of the current major version in use.</p> </dd> <dt/> <dd> <p> <code>MAJOR_VERSION</code> </p> <p>In this mode, the environment is deployed and updated with the published, recommended (latest) major and minor version of the current template, by default. You can also specify a different major version that is higher than the major version in use and a minor version (optional).</p> </dd> </dl>",
        ),
      ),
    ]),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description of the environment update.')),
      ]),
    ),
    environmentAccountConnectionId: v.optional(
      v.intersect([
        EnvironmentAccountConnectionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ID of the environment account connection.</p> <p>You can only update to a new environment account connection if it was created in the same environment account that the current environment account connection was created in and is associated with the current environment.</p>',
          ),
        ),
      ]),
    ),
    name: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the environment to update.')),
    ]),
    protonServiceRoleArn: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Proton service role that allows Proton to make API calls to other services your behalf.',
          ),
        ),
      ]),
    ),
    provisioningRepository: v.optional(
      v.intersect([
        RepositoryBranchInputSchema,
        v.pipe(
          v.any(),
          v.description(
            'The linked repository that you use to host your rendered infrastructure templates for self-managed provisioning. A linked repository is a repository that has been registered with Proton. For more information, see <a>CreateRepository</a>.',
          ),
        ),
      ]),
    ),
    spec: v.optional(
      v.intersect([
        SpecContentsSchema,
        v.pipe(v.any(), v.description('The formatted specification that defines the update.')),
      ]),
    ),
    templateMajorVersion: v.optional(
      v.intersect([
        TemplateVersionPartSchema,
        v.pipe(v.any(), v.description('The major version of the environment to update.')),
      ]),
    ),
    templateMinorVersion: v.optional(
      v.intersect([
        TemplateVersionPartSchema,
        v.pipe(v.any(), v.description('The minor version of the environment to update.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateEnvironmentInput' }),
)

export type UpdateEnvironmentInput = v.InferOutput<typeof UpdateEnvironmentInputSchema>

export const UpdateEnvironmentAccountConnectionOutputSchema = v.pipe(
  v.object({
    environmentAccountConnection: v.intersect([
      EnvironmentAccountConnectionSchema,
      v.pipe(
        v.any(),
        v.description("The environment account connection detail data that's returned by Proton."),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateEnvironmentAccountConnectionOutput' }),
)

export type UpdateEnvironmentAccountConnectionOutput = v.InferOutput<
  typeof UpdateEnvironmentAccountConnectionOutputSchema
>

export const UpdateEnvironmentAccountConnectionInputSchema = v.pipe(
  v.object({
    codebuildRoleArn: v.optional(
      v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of an IAM service role in the environment account. Proton uses this role to provision infrastructure resources using CodeBuild-based provisioning in the associated environment account.',
          ),
        ),
      ]),
    ),
    componentRoleArn: v.optional(
      v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the IAM service role that Proton uses when provisioning directly defined components in the associated environment account. It determines the scope of infrastructure that a component can provision in the account.</p> <p>The environment account connection must have a <code>componentRoleArn</code> to allow directly defined components to be associated with any environments running in the account.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    id: v.intersect([
      EnvironmentAccountConnectionIdSchema,
      v.pipe(v.any(), v.description('The ID of the environment account connection to update.')),
    ]),
    roleArn: v.optional(
      v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Amazon Resource Name (ARN) of the IAM service role that's associated with the environment account connection to update.",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateEnvironmentAccountConnectionInput' }),
)

export type UpdateEnvironmentAccountConnectionInput = v.InferOutput<
  typeof UpdateEnvironmentAccountConnectionInputSchema
>

export const UpdateEnvironmentTemplateOutputSchema = v.pipe(
  v.object({
    environmentTemplate: v.intersect([
      EnvironmentTemplateSchema,
      v.pipe(
        v.any(),
        v.description("The environment template detail data that's returned by Proton."),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateEnvironmentTemplateOutput' }),
)

export type UpdateEnvironmentTemplateOutput = v.InferOutput<
  typeof UpdateEnvironmentTemplateOutputSchema
>

export const UpdateEnvironmentTemplateInputSchema = v.pipe(
  v.object({
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description of the environment template update.')),
      ]),
    ),
    displayName: v.optional(
      v.intersect([
        DisplayNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the environment template to update as displayed in the developer interface.',
          ),
        ),
      ]),
    ),
    name: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the environment template to update.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateEnvironmentTemplateInput' }),
)

export type UpdateEnvironmentTemplateInput = v.InferOutput<
  typeof UpdateEnvironmentTemplateInputSchema
>

export const UpdateEnvironmentTemplateVersionOutputSchema = v.pipe(
  v.object({
    environmentTemplateVersion: v.intersect([
      EnvironmentTemplateVersionSchema,
      v.pipe(
        v.any(),
        v.description("The environment template version detail data that's returned by Proton."),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateEnvironmentTemplateVersionOutput' }),
)

export type UpdateEnvironmentTemplateVersionOutput = v.InferOutput<
  typeof UpdateEnvironmentTemplateVersionOutputSchema
>

export const UpdateEnvironmentTemplateVersionInputSchema = v.pipe(
  v.object({
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description of environment template version to update.')),
      ]),
    ),
    majorVersion: v.intersect([
      TemplateVersionPartSchema,
      v.pipe(
        v.any(),
        v.description(
          'To update a major version of an environment template, include <code>major Version</code>.',
        ),
      ),
    ]),
    minorVersion: v.intersect([
      TemplateVersionPartSchema,
      v.pipe(
        v.any(),
        v.description(
          'To update a minor version of an environment template, include <code>minorVersion</code>.',
        ),
      ),
    ]),
    status: v.optional(
      v.intersect([
        TemplateVersionStatusSchema,
        v.pipe(
          v.any(),
          v.description('The status of the environment template minor version to update.'),
        ),
      ]),
    ),
    templateName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the environment template.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateEnvironmentTemplateVersionInput' }),
)

export type UpdateEnvironmentTemplateVersionInput = v.InferOutput<
  typeof UpdateEnvironmentTemplateVersionInputSchema
>

export const UpdateServiceOutputSchema = v.pipe(
  v.object({
    service: v.intersect([
      ServiceSchema,
      v.pipe(v.any(), v.description("The service detail data that's returned by Proton.")),
    ]),
  }),
  v.metadata({ ref: 'UpdateServiceOutput' }),
)

export type UpdateServiceOutput = v.InferOutput<typeof UpdateServiceOutputSchema>

export const UpdateServiceInputSchema = v.pipe(
  v.object({
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The edited service description.')),
      ]),
    ),
    name: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the service to edit.')),
    ]),
    spec: v.optional(
      v.intersect([
        SpecContentsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Lists the service instances to add and the existing service instances to remain. Omit the existing service instances to delete from the list. <i>Don\'t</i> include edits to the existing service instances or pipeline. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-svc-update.html">Edit a service</a> in the <i>Proton User Guide</i>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateServiceInput' }),
)

export type UpdateServiceInput = v.InferOutput<typeof UpdateServiceInputSchema>

export const UpdateServiceInstanceOutputSchema = v.pipe(
  v.object({
    serviceInstance: v.intersect([
      ServiceInstanceSchema,
      v.pipe(
        v.any(),
        v.description("The service instance summary data that's returned by Proton."),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateServiceInstanceOutput' }),
)

export type UpdateServiceInstanceOutput = v.InferOutput<typeof UpdateServiceInstanceOutputSchema>

export const UpdateServiceInstanceInputSchema = v.pipe(
  v.object({
    clientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(v.any(), v.description('The client token of the service instance to update.')),
      ]),
    ),
    deploymentType: v.intersect([
      DeploymentUpdateTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The deployment type. It defines the mode for updating a service instance, as follows:</p> <dl> <dt/> <dd> <p> <code>NONE</code> </p> <p>In this mode, a deployment <i>doesn't</i> occur. Only the requested metadata parameters are updated.</p> </dd> <dt/> <dd> <p> <code>CURRENT_VERSION</code> </p> <p>In this mode, the service instance is deployed and updated with the new spec that you provide. Only requested parameters are updated. <i>Don’t</i> include major or minor version parameters when you use this deployment type.</p> </dd> <dt/> <dd> <p> <code>MINOR_VERSION</code> </p> <p>In this mode, the service instance is deployed and updated with the published, recommended (latest) minor version of the current major version in use, by default. You can also specify a different minor version of the current major version in use.</p> </dd> <dt/> <dd> <p> <code>MAJOR_VERSION</code> </p> <p>In this mode, the service instance is deployed and updated with the published, recommended (latest) major and minor version of the current template, by default. You can specify a different major version that's higher than the major version in use and a minor version.</p> </dd> </dl>",
        ),
      ),
    ]),
    name: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the service instance to update.')),
    ]),
    serviceName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the service that the service instance belongs to.'),
      ),
    ]),
    spec: v.optional(
      v.intersect([
        SpecContentsSchema,
        v.pipe(
          v.any(),
          v.description('The formatted specification that defines the service instance update.'),
        ),
      ]),
    ),
    templateMajorVersion: v.optional(
      v.intersect([
        TemplateVersionPartSchema,
        v.pipe(v.any(), v.description('The major version of the service template to update.')),
      ]),
    ),
    templateMinorVersion: v.optional(
      v.intersect([
        TemplateVersionPartSchema,
        v.pipe(v.any(), v.description('The minor version of the service template to update.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateServiceInstanceInput' }),
)

export type UpdateServiceInstanceInput = v.InferOutput<typeof UpdateServiceInstanceInputSchema>

export const UpdateServicePipelineOutputSchema = v.pipe(
  v.object({
    pipeline: v.intersect([
      ServicePipelineSchema,
      v.pipe(v.any(), v.description('The pipeline details that are returned by Proton.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateServicePipelineOutput' }),
)

export type UpdateServicePipelineOutput = v.InferOutput<typeof UpdateServicePipelineOutputSchema>

export const UpdateServicePipelineInputSchema = v.pipe(
  v.object({
    deploymentType: v.intersect([
      DeploymentUpdateTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The deployment type.</p> <p>There are four modes for updating a service pipeline. The <code>deploymentType</code> field defines the mode.</p> <dl> <dt/> <dd> <p> <code>NONE</code> </p> <p>In this mode, a deployment <i>doesn't</i> occur. Only the requested metadata parameters are updated.</p> </dd> <dt/> <dd> <p> <code>CURRENT_VERSION</code> </p> <p>In this mode, the service pipeline is deployed and updated with the new spec that you provide. Only requested parameters are updated. <i>Don’t</i> include major or minor version parameters when you use this <code>deployment-type</code>.</p> </dd> <dt/> <dd> <p> <code>MINOR_VERSION</code> </p> <p>In this mode, the service pipeline is deployed and updated with the published, recommended (latest) minor version of the current major version in use, by default. You can specify a different minor version of the current major version in use.</p> </dd> <dt/> <dd> <p> <code>MAJOR_VERSION</code> </p> <p>In this mode, the service pipeline is deployed and updated with the published, recommended (latest) major and minor version of the current template, by default. You can specify a different major version that's higher than the major version in use and a minor version.</p> </dd> </dl>",
        ),
      ),
    ]),
    serviceName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the service to that the pipeline is associated with.'),
      ),
    ]),
    spec: v.intersect([
      SpecContentsSchema,
      v.pipe(v.any(), v.description('The spec for the service pipeline to update.')),
    ]),
    templateMajorVersion: v.optional(
      v.intersect([
        TemplateVersionPartSchema,
        v.pipe(
          v.any(),
          v.description(
            'The major version of the service template that was used to create the service that the pipeline is associated with.',
          ),
        ),
      ]),
    ),
    templateMinorVersion: v.optional(
      v.intersect([
        TemplateVersionPartSchema,
        v.pipe(
          v.any(),
          v.description(
            'The minor version of the service template that was used to create the service that the pipeline is associated with.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateServicePipelineInput' }),
)

export type UpdateServicePipelineInput = v.InferOutput<typeof UpdateServicePipelineInputSchema>

export const UpdateServiceSyncBlockerOutputSchema = v.pipe(
  v.object({
    serviceInstanceName: v.optional(
      v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the service instance that you want to update the service sync blocker for.',
          ),
        ),
      ]),
    ),
    serviceName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the service that you want to update the service sync blocker for.',
        ),
      ),
    ]),
    serviceSyncBlocker: v.intersect([
      SyncBlockerSchema,
      v.pipe(
        v.any(),
        v.description('The detailed data on the service sync blocker that was updated.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateServiceSyncBlockerOutput' }),
)

export type UpdateServiceSyncBlockerOutput = v.InferOutput<
  typeof UpdateServiceSyncBlockerOutputSchema
>

export const UpdateServiceSyncBlockerInputSchema = v.pipe(
  v.object({
    id: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ID of the service sync blocker.')),
    ]),
    resolvedReason: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The reason the service sync blocker was resolved.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateServiceSyncBlockerInput' }),
)

export type UpdateServiceSyncBlockerInput = v.InferOutput<
  typeof UpdateServiceSyncBlockerInputSchema
>

export const UpdateServiceSyncConfigOutputSchema = v.pipe(
  v.partial(
    v.object({
      serviceSyncConfig: v.intersect([
        ServiceSyncConfigSchema,
        v.pipe(v.any(), v.description('The detailed data of the Proton Ops file.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateServiceSyncConfigOutput' }),
)

export type UpdateServiceSyncConfigOutput = v.InferOutput<
  typeof UpdateServiceSyncConfigOutputSchema
>

export const UpdateServiceSyncConfigInputSchema = v.pipe(
  v.object({
    branch: v.intersect([
      GitBranchNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the code repository branch where the Proton Ops file is found.'),
      ),
    ]),
    filePath: v.intersect([
      OpsFilePathSchema,
      v.pipe(v.any(), v.description('The path to the Proton Ops file.')),
    ]),
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the repository where the Proton Ops file is found.'),
      ),
    ]),
    repositoryProvider: v.intersect([
      RepositoryProviderSchema,
      v.pipe(
        v.any(),
        v.description('The name of the repository provider where the Proton Ops file is found.'),
      ),
    ]),
    serviceName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the service the Proton Ops file is for.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateServiceSyncConfigInput' }),
)

export type UpdateServiceSyncConfigInput = v.InferOutput<typeof UpdateServiceSyncConfigInputSchema>

export const UpdateServiceTemplateOutputSchema = v.pipe(
  v.object({
    serviceTemplate: v.intersect([
      ServiceTemplateSchema,
      v.pipe(v.any(), v.description("The service template detail data that's returned by Proton.")),
    ]),
  }),
  v.metadata({ ref: 'UpdateServiceTemplateOutput' }),
)

export type UpdateServiceTemplateOutput = v.InferOutput<typeof UpdateServiceTemplateOutputSchema>

export const UpdateServiceTemplateInputSchema = v.pipe(
  v.object({
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description of the service template update.')),
      ]),
    ),
    displayName: v.optional(
      v.intersect([
        DisplayNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The name of the service template to update that's displayed in the developer interface.",
          ),
        ),
      ]),
    ),
    name: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the service template to update.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateServiceTemplateInput' }),
)

export type UpdateServiceTemplateInput = v.InferOutput<typeof UpdateServiceTemplateInputSchema>

export const UpdateServiceTemplateVersionOutputSchema = v.pipe(
  v.object({
    serviceTemplateVersion: v.intersect([
      ServiceTemplateVersionSchema,
      v.pipe(
        v.any(),
        v.description("The service template version detail data that's returned by Proton."),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateServiceTemplateVersionOutput' }),
)

export type UpdateServiceTemplateVersionOutput = v.InferOutput<
  typeof UpdateServiceTemplateVersionOutputSchema
>

export const UpdateServiceTemplateVersionInputSchema = v.pipe(
  v.object({
    compatibleEnvironmentTemplates: v.optional(
      v.intersect([
        CompatibleEnvironmentTemplateInputListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of environment template objects that are compatible with this service template version. A service instance based on this service template version can run in environments based on compatible templates.',
          ),
        ),
      ]),
    ),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description of a service template version to update.')),
      ]),
    ),
    majorVersion: v.intersect([
      TemplateVersionPartSchema,
      v.pipe(
        v.any(),
        v.description(
          'To update a major version of a service template, include <code>major Version</code>.',
        ),
      ),
    ]),
    minorVersion: v.intersect([
      TemplateVersionPartSchema,
      v.pipe(
        v.any(),
        v.description(
          'To update a minor version of a service template, include <code>minorVersion</code>.',
        ),
      ),
    ]),
    status: v.optional(
      v.intersect([
        TemplateVersionStatusSchema,
        v.pipe(
          v.any(),
          v.description('The status of the service template minor version to update.'),
        ),
      ]),
    ),
    supportedComponentSources: v.optional(
      v.intersect([
        ServiceTemplateSupportedComponentSourceInputListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of supported component sources. Components with supported sources can be attached to service instances based on this service template version.</p> <note> <p>A change to <code>supportedComponentSources</code> doesn\'t impact existing component attachments to instances based on this template version. A change only affects later associations.</p> </note> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    templateName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the service template.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateServiceTemplateVersionInput' }),
)

export type UpdateServiceTemplateVersionInput = v.InferOutput<
  typeof UpdateServiceTemplateVersionInputSchema
>

export const UpdateTemplateSyncConfigOutputSchema = v.pipe(
  v.partial(
    v.object({
      templateSyncConfig: v.intersect([
        TemplateSyncConfigSchema,
        v.pipe(
          v.any(),
          v.description("The template sync configuration detail data that's returned by Proton."),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateTemplateSyncConfigOutput' }),
)

export type UpdateTemplateSyncConfigOutput = v.InferOutput<
  typeof UpdateTemplateSyncConfigOutputSchema
>

export const UpdateTemplateSyncConfigInputSchema = v.pipe(
  v.object({
    branch: v.intersect([
      GitBranchNameSchema,
      v.pipe(v.any(), v.description('The repository branch for your template.')),
    ]),
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description('The repository name (for example, <code>myrepos/myrepo</code>).'),
      ),
    ]),
    repositoryProvider: v.intersect([
      RepositoryProviderSchema,
      v.pipe(v.any(), v.description('The repository provider.')),
    ]),
    subdirectory: v.optional(
      v.intersect([
        SubdirectorySchema,
        v.pipe(
          v.any(),
          v.description(
            'A subdirectory path to your template bundle version. When included, limits the template bundle search to this repository directory.',
          ),
        ),
      ]),
    ),
    templateName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The synced template name.')),
    ]),
    templateType: v.intersect([
      TemplateTypeSchema,
      v.pipe(v.any(), v.description('The synced template type.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateTemplateSyncConfigInput' }),
)

export type UpdateTemplateSyncConfigInput = v.InferOutput<
  typeof UpdateTemplateSyncConfigInputSchema
>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
