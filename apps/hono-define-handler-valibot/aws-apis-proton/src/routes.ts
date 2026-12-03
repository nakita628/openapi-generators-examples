import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const EnvironmentAccountConnectionArnSchema = v.string()

export type EnvironmentAccountConnectionArn = v.InferOutput<
  typeof EnvironmentAccountConnectionArnSchema
>

export const RoleArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:(aws|aws-cn|aws-us-gov):iam::\d{12}:role\/([\w+=,.@-]{1,512}[\/:])*([\w+=,.@-]{1,64})$/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type RoleArn = v.InferOutput<typeof RoleArnSchema>

export const AwsAccountIdSchema = v.pipe(v.string(), v.regex(/^\d{12}$/))

export type AwsAccountId = v.InferOutput<typeof AwsAccountIdSchema>

export const ResourceNameSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9A-Za-z]+[0-9A-Za-z_\-]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type ResourceName = v.InferOutput<typeof ResourceNameSchema>

export const EnvironmentAccountConnectionIdSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
)

export type EnvironmentAccountConnectionId = v.InferOutput<
  typeof EnvironmentAccountConnectionIdSchema
>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const ArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:(aws|aws-cn|aws-us-gov):[a-zA-Z0-9-]+:[a-zA-Z0-9-]*:\d{12}:([\w+=,.@-]+[\/:])*[\w+=,.@-]+$/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(200),
)

export type Arn = v.InferOutput<typeof ArnSchema>

export const EnvironmentAccountConnectionStatusSchema = v.picklist([
  'PENDING',
  'CONNECTED',
  'REJECTED',
])

export type EnvironmentAccountConnectionStatus = v.InferOutput<
  typeof EnvironmentAccountConnectionStatusSchema
>

export const EnvironmentAccountConnectionSchema = v.pipe(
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
)

export type EnvironmentAccountConnection = v.InferOutput<typeof EnvironmentAccountConnectionSchema>

export const AcceptEnvironmentAccountConnectionOutputSchema = v.object({
  environmentAccountConnection: v.intersect([
    EnvironmentAccountConnectionSchema,
    v.pipe(
      v.any(),
      v.description("The environment account connection data that's returned by Proton."),
    ),
  ]),
})

export type AcceptEnvironmentAccountConnectionOutput = v.InferOutput<
  typeof AcceptEnvironmentAccountConnectionOutputSchema
>

export const AcceptEnvironmentAccountConnectionInputSchema = v.object({
  id: v.intersect([
    EnvironmentAccountConnectionIdSchema,
    v.pipe(v.any(), v.description('The ID of the environment account connection.')),
  ]),
})

export type AcceptEnvironmentAccountConnectionInput = v.InferOutput<
  typeof AcceptEnvironmentAccountConnectionInputSchema
>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const InternalServerExceptionSchema = v.any()

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const ComponentArnSchema = v.string()

export type ComponentArn = v.InferOutput<typeof ComponentArnSchema>

export const DeploymentStatusSchema = v.picklist([
  'IN_PROGRESS',
  'FAILED',
  'SUCCEEDED',
  'DELETE_IN_PROGRESS',
  'DELETE_FAILED',
  'DELETE_COMPLETE',
  'CANCELLING',
  'CANCELLED',
])

export type DeploymentStatus = v.InferOutput<typeof DeploymentStatusSchema>

export const StatusMessageSchema = v.string()

export type StatusMessage = v.InferOutput<typeof StatusMessageSchema>

export const DescriptionSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(500))

export type Description = v.InferOutput<typeof DescriptionSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const SpecContentsSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(51200))

export type SpecContents = v.InferOutput<typeof SpecContentsSchema>

export const ComponentSchema = v.pipe(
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
        v.description('The name of the Proton environment that this component is associated with.'),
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
)

export type Component = v.InferOutput<typeof ComponentSchema>

export const CancelComponentDeploymentOutputSchema = v.object({
  component: v.intersect([
    ComponentSchema,
    v.pipe(
      v.any(),
      v.description(
        'The detailed data of the component with the deployment that is being canceled.',
      ),
    ),
  ]),
})

export type CancelComponentDeploymentOutput = v.InferOutput<
  typeof CancelComponentDeploymentOutputSchema
>

export const CancelComponentDeploymentInputSchema = v.object({
  componentName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the component with the deployment to cancel.')),
  ]),
})

export type CancelComponentDeploymentInput = v.InferOutput<
  typeof CancelComponentDeploymentInputSchema
>

export const EnvironmentArnSchema = v.string()

export type EnvironmentArn = v.InferOutput<typeof EnvironmentArnSchema>

export const ProvisioningSchema = v.literal('CUSTOMER_MANAGED')

export type Provisioning = v.InferOutput<typeof ProvisioningSchema>

export const RepositoryArnSchema = v.string()

export type RepositoryArn = v.InferOutput<typeof RepositoryArnSchema>

export const GitBranchNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200))

export type GitBranchName = v.InferOutput<typeof GitBranchNameSchema>

export const RepositoryNameSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z0-9_.-].*\/[A-Za-z0-9_.-].*/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type RepositoryName = v.InferOutput<typeof RepositoryNameSchema>

export const RepositoryProviderSchema = v.picklist(['GITHUB', 'GITHUB_ENTERPRISE', 'BITBUCKET'])

export type RepositoryProvider = v.InferOutput<typeof RepositoryProviderSchema>

export const RepositoryBranchSchema = v.pipe(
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
)

export type RepositoryBranch = v.InferOutput<typeof RepositoryBranchSchema>

export const TemplateVersionPartSchema = v.pipe(
  v.string(),
  v.regex(/^(0|([1-9]{1}\d*))$/),
  v.minCodePoints(1),
  v.maxCodePoints(20),
)

export type TemplateVersionPart = v.InferOutput<typeof TemplateVersionPartSchema>

export const EnvironmentSchema = v.pipe(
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
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the environment template.')),
    ]),
  }),
  v.description(
    'Detailed data of an Proton environment resource. An Proton environment is a set of resources shared across Proton services.',
  ),
)

export type Environment = v.InferOutput<typeof EnvironmentSchema>

export const CancelEnvironmentDeploymentOutputSchema = v.object({
  environment: v.intersect([
    EnvironmentSchema,
    v.pipe(v.any(), v.description("The environment summary data that's returned by Proton.")),
  ]),
})

export type CancelEnvironmentDeploymentOutput = v.InferOutput<
  typeof CancelEnvironmentDeploymentOutputSchema
>

export const CancelEnvironmentDeploymentInputSchema = v.object({
  environmentName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the environment with the deployment to cancel.')),
  ]),
})

export type CancelEnvironmentDeploymentInput = v.InferOutput<
  typeof CancelEnvironmentDeploymentInputSchema
>

export const ServiceInstanceArnSchema = v.string()

export type ServiceInstanceArn = v.InferOutput<typeof ServiceInstanceArnSchema>

export const ServiceInstanceSchema = v.pipe(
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
)

export type ServiceInstance = v.InferOutput<typeof ServiceInstanceSchema>

export const CancelServiceInstanceDeploymentOutputSchema = v.object({
  serviceInstance: v.intersect([
    ServiceInstanceSchema,
    v.pipe(v.any(), v.description("The service instance summary data that's returned by Proton.")),
  ]),
})

export type CancelServiceInstanceDeploymentOutput = v.InferOutput<
  typeof CancelServiceInstanceDeploymentOutputSchema
>

export const CancelServiceInstanceDeploymentInputSchema = v.object({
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
})

export type CancelServiceInstanceDeploymentInput = v.InferOutput<
  typeof CancelServiceInstanceDeploymentInputSchema
>

export const ServicePipelineSchema = v.pipe(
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
)

export type ServicePipeline = v.InferOutput<typeof ServicePipelineSchema>

export const CancelServicePipelineDeploymentOutputSchema = v.object({
  pipeline: v.intersect([
    ServicePipelineSchema,
    v.pipe(v.any(), v.description("The service pipeline detail data that's returned by Proton.")),
  ]),
})

export type CancelServicePipelineDeploymentOutput = v.InferOutput<
  typeof CancelServicePipelineDeploymentOutputSchema
>

export const CancelServicePipelineDeploymentInputSchema = v.object({
  serviceName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the service with the service pipeline deployment to cancel.'),
    ),
  ]),
})

export type CancelServicePipelineDeploymentInput = v.InferOutput<
  typeof CancelServicePipelineDeploymentInputSchema
>

export const CreateComponentOutputSchema = v.object({
  component: v.intersect([
    ComponentSchema,
    v.pipe(v.any(), v.description('The detailed data of the created component.')),
  ]),
})

export type CreateComponentOutput = v.InferOutput<typeof CreateComponentOutputSchema>

export const ClientTokenSchema = v.pipe(
  v.string(),
  v.regex(/^[!-~]*$/),
  v.minCodePoints(0),
  v.maxCodePoints(64),
)

export type ClientToken = v.InferOutput<typeof ClientTokenSchema>

export const TemplateManifestContentsSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type TemplateManifestContents = v.InferOutput<typeof TemplateManifestContentsSchema>

export const TagKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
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
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(50))

export type TagList = v.InferOutput<typeof TagListSchema>

export const TemplateFileContentsSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(51200),
)

export type TemplateFileContents = v.InferOutput<typeof TemplateFileContentsSchema>

export const CreateComponentInputSchema = v.object({
  clientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(v.any(), v.description('The client token for the created component.')),
    ]),
  ),
  description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('An optional customer-provided description of the component.')),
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
})

export type CreateComponentInput = v.InferOutput<typeof CreateComponentInputSchema>

export const ServiceQuotaExceededExceptionSchema = v.any()

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const CreateEnvironmentOutputSchema = v.object({
  environment: v.intersect([
    EnvironmentSchema,
    v.pipe(v.any(), v.description("The environment detail data that's returned by Proton.")),
  ]),
})

export type CreateEnvironmentOutput = v.InferOutput<typeof CreateEnvironmentOutputSchema>

export const RepositoryBranchInputSchema = v.pipe(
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
)

export type RepositoryBranchInput = v.InferOutput<typeof RepositoryBranchInputSchema>

export const CreateEnvironmentInputSchema = v.object({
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
})

export type CreateEnvironmentInput = v.InferOutput<typeof CreateEnvironmentInputSchema>

export const CreateEnvironmentAccountConnectionOutputSchema = v.object({
  environmentAccountConnection: v.intersect([
    EnvironmentAccountConnectionSchema,
    v.pipe(
      v.any(),
      v.description("The environment account connection detail data that's returned by Proton."),
    ),
  ]),
})

export type CreateEnvironmentAccountConnectionOutput = v.InferOutput<
  typeof CreateEnvironmentAccountConnectionOutputSchema
>

export const CreateEnvironmentAccountConnectionInputSchema = v.object({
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
})

export type CreateEnvironmentAccountConnectionInput = v.InferOutput<
  typeof CreateEnvironmentAccountConnectionInputSchema
>

export const EnvironmentTemplateArnSchema = v.string()

export type EnvironmentTemplateArn = v.InferOutput<typeof EnvironmentTemplateArnSchema>

export const DisplayNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))

export type DisplayName = v.InferOutput<typeof DisplayNameSchema>

export const FullTemplateVersionNumberSchema = v.pipe(
  v.string(),
  v.regex(/^(0|([1-9]{1}\d*)).(0|([1-9]{1}\d*))$/),
  v.minCodePoints(1),
  v.maxCodePoints(10),
)

export type FullTemplateVersionNumber = v.InferOutput<typeof FullTemplateVersionNumberSchema>

export const EnvironmentTemplateSchema = v.pipe(
  v.object({
    arn: v.intersect([
      EnvironmentTemplateArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the environment template.')),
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
)

export type EnvironmentTemplate = v.InferOutput<typeof EnvironmentTemplateSchema>

export const CreateEnvironmentTemplateOutputSchema = v.object({
  environmentTemplate: v.intersect([
    EnvironmentTemplateSchema,
    v.pipe(
      v.any(),
      v.description("The environment template detail data that's returned by Proton."),
    ),
  ]),
})

export type CreateEnvironmentTemplateOutput = v.InferOutput<
  typeof CreateEnvironmentTemplateOutputSchema
>

export const CreateEnvironmentTemplateInputSchema = v.object({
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
})

export type CreateEnvironmentTemplateInput = v.InferOutput<
  typeof CreateEnvironmentTemplateInputSchema
>

export const EnvironmentTemplateVersionArnSchema = v.string()

export type EnvironmentTemplateVersionArn = v.InferOutput<
  typeof EnvironmentTemplateVersionArnSchema
>

export const TemplateSchemaSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(51200))

export type TemplateSchema = v.InferOutput<typeof TemplateSchemaSchema>

export const TemplateVersionStatusSchema = v.picklist([
  'REGISTRATION_IN_PROGRESS',
  'REGISTRATION_FAILED',
  'DRAFT',
  'PUBLISHED',
])

export type TemplateVersionStatus = v.InferOutput<typeof TemplateVersionStatusSchema>

export const EnvironmentTemplateVersionSchema = v.pipe(
  v.object({
    arn: v.intersect([
      EnvironmentTemplateVersionArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the version of an environment template.'),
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
)

export type EnvironmentTemplateVersion = v.InferOutput<typeof EnvironmentTemplateVersionSchema>

export const CreateEnvironmentTemplateVersionOutputSchema = v.object({
  environmentTemplateVersion: v.intersect([
    EnvironmentTemplateVersionSchema,
    v.pipe(
      v.any(),
      v.description("The environment template detail data that's returned by Proton."),
    ),
  ]),
})

export type CreateEnvironmentTemplateVersionOutput = v.InferOutput<
  typeof CreateEnvironmentTemplateVersionOutputSchema
>

export const S3BucketSchema = v.pipe(
  v.string(),
  v.regex(/^[a-z0-9]+[a-z0-9-\.]+[a-z0-9]+$/),
  v.minCodePoints(3),
  v.maxCodePoints(63),
)

export type S3Bucket = v.InferOutput<typeof S3BucketSchema>

export const S3KeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type S3Key = v.InferOutput<typeof S3KeySchema>

export const S3ObjectSourceSchema = v.pipe(
  v.object({
    bucket: v.intersect([
      S3BucketSchema,
      v.pipe(v.any(), v.description('The name of the S3 bucket that contains a template bundle.')),
    ]),
    key: v.intersect([
      S3KeySchema,
      v.pipe(v.any(), v.description('The path to the S3 bucket that contains a template bundle.')),
    ]),
  }),
  v.description('Template bundle S3 bucket data.'),
)

export type S3ObjectSource = v.InferOutput<typeof S3ObjectSourceSchema>

export const TemplateVersionSourceInputSchema = v.pipe(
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
)

export type TemplateVersionSourceInput = v.InferOutput<typeof TemplateVersionSourceInputSchema>

export const CreateEnvironmentTemplateVersionInputSchema = v.object({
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
})

export type CreateEnvironmentTemplateVersionInput = v.InferOutput<
  typeof CreateEnvironmentTemplateVersionInputSchema
>

export const RepositorySchema = v.pipe(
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
)

export type Repository = v.InferOutput<typeof RepositorySchema>

export const CreateRepositoryOutputSchema = v.object({
  repository: v.intersect([
    RepositorySchema,
    v.pipe(v.any(), v.description("The repository link's detail data that's returned by Proton.")),
  ]),
})

export type CreateRepositoryOutput = v.InferOutput<typeof CreateRepositoryOutputSchema>

export const CreateRepositoryInputSchema = v.object({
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
})

export type CreateRepositoryInput = v.InferOutput<typeof CreateRepositoryInputSchema>

export const ServiceArnSchema = v.string()

export type ServiceArn = v.InferOutput<typeof ServiceArnSchema>

export const RepositoryIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200))

export type RepositoryId = v.InferOutput<typeof RepositoryIdSchema>

export const ServiceStatusSchema = v.picklist([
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
])

export type ServiceStatus = v.InferOutput<typeof ServiceStatusSchema>

export const ServiceSchema = v.pipe(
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
)

export type Service = v.InferOutput<typeof ServiceSchema>

export const CreateServiceOutputSchema = v.object({
  service: v.intersect([
    ServiceSchema,
    v.pipe(v.any(), v.description("The service detail data that's returned by Proton.")),
  ]),
})

export type CreateServiceOutput = v.InferOutput<typeof CreateServiceOutputSchema>

export const CreateServiceInputSchema = v.object({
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
})

export type CreateServiceInput = v.InferOutput<typeof CreateServiceInputSchema>

export const CreateServiceInstanceOutputSchema = v.object({
  serviceInstance: v.intersect([
    ServiceInstanceSchema,
    v.pipe(v.any(), v.description('The detailed data of the service instance being created.')),
  ]),
})

export type CreateServiceInstanceOutput = v.InferOutput<typeof CreateServiceInstanceOutputSchema>

export const CreateServiceInstanceInputSchema = v.object({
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
})

export type CreateServiceInstanceInput = v.InferOutput<typeof CreateServiceInstanceInputSchema>

export const OpsFilePathSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096))

export type OpsFilePath = v.InferOutput<typeof OpsFilePathSchema>

export const ServiceSyncConfigSchema = v.pipe(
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
)

export type ServiceSyncConfig = v.InferOutput<typeof ServiceSyncConfigSchema>

export const CreateServiceSyncConfigOutputSchema = v.partial(
  v.object({
    serviceSyncConfig: v.intersect([
      ServiceSyncConfigSchema,
      v.pipe(v.any(), v.description('The detailed data of the Proton Ops file.')),
    ]),
  }),
)

export type CreateServiceSyncConfigOutput = v.InferOutput<
  typeof CreateServiceSyncConfigOutputSchema
>

export const CreateServiceSyncConfigInputSchema = v.object({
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
})

export type CreateServiceSyncConfigInput = v.InferOutput<typeof CreateServiceSyncConfigInputSchema>

export const ServiceTemplateArnSchema = v.string()

export type ServiceTemplateArn = v.InferOutput<typeof ServiceTemplateArnSchema>

export const ServiceTemplateSchema = v.pipe(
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
)

export type ServiceTemplate = v.InferOutput<typeof ServiceTemplateSchema>

export const CreateServiceTemplateOutputSchema = v.object({
  serviceTemplate: v.intersect([
    ServiceTemplateSchema,
    v.pipe(v.any(), v.description("The service template detail data that's returned by Proton.")),
  ]),
})

export type CreateServiceTemplateOutput = v.InferOutput<typeof CreateServiceTemplateOutputSchema>

export const CreateServiceTemplateInputSchema = v.object({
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
        v.description('The name of the service template as displayed in the developer interface.'),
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
})

export type CreateServiceTemplateInput = v.InferOutput<typeof CreateServiceTemplateInputSchema>

export const ServiceTemplateVersionArnSchema = v.string()

export type ServiceTemplateVersionArn = v.InferOutput<typeof ServiceTemplateVersionArnSchema>

export const CompatibleEnvironmentTemplateSchema = v.pipe(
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
)

export type CompatibleEnvironmentTemplate = v.InferOutput<
  typeof CompatibleEnvironmentTemplateSchema
>

export const CompatibleEnvironmentTemplateListSchema = v.array(CompatibleEnvironmentTemplateSchema)

export type CompatibleEnvironmentTemplateList = v.InferOutput<
  typeof CompatibleEnvironmentTemplateListSchema
>

export const ServiceTemplateSupportedComponentSourceTypeSchema = v.literal('DIRECTLY_DEFINED')

export type ServiceTemplateSupportedComponentSourceType = v.InferOutput<
  typeof ServiceTemplateSupportedComponentSourceTypeSchema
>

export const ServiceTemplateSupportedComponentSourceInputListSchema = v.array(
  ServiceTemplateSupportedComponentSourceTypeSchema,
)

export type ServiceTemplateSupportedComponentSourceInputList = v.InferOutput<
  typeof ServiceTemplateSupportedComponentSourceInputListSchema
>

export const ServiceTemplateVersionSchema = v.pipe(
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
)

export type ServiceTemplateVersion = v.InferOutput<typeof ServiceTemplateVersionSchema>

export const CreateServiceTemplateVersionOutputSchema = v.object({
  serviceTemplateVersion: v.intersect([
    ServiceTemplateVersionSchema,
    v.pipe(
      v.any(),
      v.description(
        "The service template version summary of detail data that's returned by Proton.",
      ),
    ),
  ]),
})

export type CreateServiceTemplateVersionOutput = v.InferOutput<
  typeof CreateServiceTemplateVersionOutputSchema
>

export const CompatibleEnvironmentTemplateInputSchema = v.pipe(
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
)

export type CompatibleEnvironmentTemplateInput = v.InferOutput<
  typeof CompatibleEnvironmentTemplateInputSchema
>

export const CompatibleEnvironmentTemplateInputListSchema = v.pipe(
  v.array(CompatibleEnvironmentTemplateInputSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type CompatibleEnvironmentTemplateInputList = v.InferOutput<
  typeof CompatibleEnvironmentTemplateInputListSchema
>

export const CreateServiceTemplateVersionInputSchema = v.object({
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
})

export type CreateServiceTemplateVersionInput = v.InferOutput<
  typeof CreateServiceTemplateVersionInputSchema
>

export const SubdirectorySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096))

export type Subdirectory = v.InferOutput<typeof SubdirectorySchema>

export const TemplateTypeSchema = v.picklist(['ENVIRONMENT', 'SERVICE'])

export type TemplateType = v.InferOutput<typeof TemplateTypeSchema>

export const TemplateSyncConfigSchema = v.pipe(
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
)

export type TemplateSyncConfig = v.InferOutput<typeof TemplateSyncConfigSchema>

export const CreateTemplateSyncConfigOutputSchema = v.partial(
  v.object({
    templateSyncConfig: v.intersect([
      TemplateSyncConfigSchema,
      v.pipe(
        v.any(),
        v.description("The template sync configuration detail data that's returned by Proton."),
      ),
    ]),
  }),
)

export type CreateTemplateSyncConfigOutput = v.InferOutput<
  typeof CreateTemplateSyncConfigOutputSchema
>

export const CreateTemplateSyncConfigInputSchema = v.object({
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
})

export type CreateTemplateSyncConfigInput = v.InferOutput<
  typeof CreateTemplateSyncConfigInputSchema
>

export const DeleteComponentOutputSchema = v.partial(
  v.object({
    component: v.intersect([
      ComponentSchema,
      v.pipe(v.any(), v.description('The detailed data of the component being deleted.')),
    ]),
  }),
)

export type DeleteComponentOutput = v.InferOutput<typeof DeleteComponentOutputSchema>

export const DeleteComponentInputSchema = v.object({
  name: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the component to delete.')),
  ]),
})

export type DeleteComponentInput = v.InferOutput<typeof DeleteComponentInputSchema>

export const DeleteEnvironmentOutputSchema = v.partial(
  v.object({
    environment: v.intersect([
      EnvironmentSchema,
      v.pipe(v.any(), v.description('The detailed data of the environment being deleted.')),
    ]),
  }),
)

export type DeleteEnvironmentOutput = v.InferOutput<typeof DeleteEnvironmentOutputSchema>

export const DeleteEnvironmentInputSchema = v.object({
  name: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the environment to delete.')),
  ]),
})

export type DeleteEnvironmentInput = v.InferOutput<typeof DeleteEnvironmentInputSchema>

export const DeleteEnvironmentAccountConnectionOutputSchema = v.partial(
  v.object({
    environmentAccountConnection: v.intersect([
      EnvironmentAccountConnectionSchema,
      v.pipe(
        v.any(),
        v.description('The detailed data of the environment account connection being deleted.'),
      ),
    ]),
  }),
)

export type DeleteEnvironmentAccountConnectionOutput = v.InferOutput<
  typeof DeleteEnvironmentAccountConnectionOutputSchema
>

export const DeleteEnvironmentAccountConnectionInputSchema = v.object({
  id: v.intersect([
    EnvironmentAccountConnectionIdSchema,
    v.pipe(v.any(), v.description('The ID of the environment account connection to delete.')),
  ]),
})

export type DeleteEnvironmentAccountConnectionInput = v.InferOutput<
  typeof DeleteEnvironmentAccountConnectionInputSchema
>

export const DeleteEnvironmentTemplateOutputSchema = v.partial(
  v.object({
    environmentTemplate: v.intersect([
      EnvironmentTemplateSchema,
      v.pipe(
        v.any(),
        v.description('The detailed data of the environment template being deleted.'),
      ),
    ]),
  }),
)

export type DeleteEnvironmentTemplateOutput = v.InferOutput<
  typeof DeleteEnvironmentTemplateOutputSchema
>

export const DeleteEnvironmentTemplateInputSchema = v.object({
  name: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the environment template to delete.')),
  ]),
})

export type DeleteEnvironmentTemplateInput = v.InferOutput<
  typeof DeleteEnvironmentTemplateInputSchema
>

export const DeleteEnvironmentTemplateVersionOutputSchema = v.partial(
  v.object({
    environmentTemplateVersion: v.intersect([
      EnvironmentTemplateVersionSchema,
      v.pipe(
        v.any(),
        v.description('The detailed data of the environment template version being deleted.'),
      ),
    ]),
  }),
)

export type DeleteEnvironmentTemplateVersionOutput = v.InferOutput<
  typeof DeleteEnvironmentTemplateVersionOutputSchema
>

export const DeleteEnvironmentTemplateVersionInputSchema = v.object({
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
})

export type DeleteEnvironmentTemplateVersionInput = v.InferOutput<
  typeof DeleteEnvironmentTemplateVersionInputSchema
>

export const DeleteRepositoryOutputSchema = v.partial(
  v.object({
    repository: v.intersect([
      RepositorySchema,
      v.pipe(
        v.any(),
        v.description("The deleted repository link's detail data that's returned by Proton."),
      ),
    ]),
  }),
)

export type DeleteRepositoryOutput = v.InferOutput<typeof DeleteRepositoryOutputSchema>

export const DeleteRepositoryInputSchema = v.object({
  name: v.intersect([RepositoryNameSchema, v.pipe(v.any(), v.description('The repository name.'))]),
  provider: v.intersect([
    RepositoryProviderSchema,
    v.pipe(v.any(), v.description('The repository provider.')),
  ]),
})

export type DeleteRepositoryInput = v.InferOutput<typeof DeleteRepositoryInputSchema>

export const DeleteServiceOutputSchema = v.partial(
  v.object({
    service: v.intersect([
      ServiceSchema,
      v.pipe(v.any(), v.description('The detailed data of the service being deleted.')),
    ]),
  }),
)

export type DeleteServiceOutput = v.InferOutput<typeof DeleteServiceOutputSchema>

export const DeleteServiceInputSchema = v.object({
  name: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the service to delete.')),
  ]),
})

export type DeleteServiceInput = v.InferOutput<typeof DeleteServiceInputSchema>

export const DeleteServiceSyncConfigOutputSchema = v.partial(
  v.object({
    serviceSyncConfig: v.intersect([
      ServiceSyncConfigSchema,
      v.pipe(v.any(), v.description('The detailed data for the service sync config.')),
    ]),
  }),
)

export type DeleteServiceSyncConfigOutput = v.InferOutput<
  typeof DeleteServiceSyncConfigOutputSchema
>

export const DeleteServiceSyncConfigInputSchema = v.object({
  serviceName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the service that you want to delete the service sync configuration for.',
      ),
    ),
  ]),
})

export type DeleteServiceSyncConfigInput = v.InferOutput<typeof DeleteServiceSyncConfigInputSchema>

export const DeleteServiceTemplateOutputSchema = v.partial(
  v.object({
    serviceTemplate: v.intersect([
      ServiceTemplateSchema,
      v.pipe(v.any(), v.description('The detailed data of the service template being deleted.')),
    ]),
  }),
)

export type DeleteServiceTemplateOutput = v.InferOutput<typeof DeleteServiceTemplateOutputSchema>

export const DeleteServiceTemplateInputSchema = v.object({
  name: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the service template to delete.')),
  ]),
})

export type DeleteServiceTemplateInput = v.InferOutput<typeof DeleteServiceTemplateInputSchema>

export const DeleteServiceTemplateVersionOutputSchema = v.partial(
  v.object({
    serviceTemplateVersion: v.intersect([
      ServiceTemplateVersionSchema,
      v.pipe(
        v.any(),
        v.description('The detailed data of the service template version being deleted.'),
      ),
    ]),
  }),
)

export type DeleteServiceTemplateVersionOutput = v.InferOutput<
  typeof DeleteServiceTemplateVersionOutputSchema
>

export const DeleteServiceTemplateVersionInputSchema = v.object({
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
})

export type DeleteServiceTemplateVersionInput = v.InferOutput<
  typeof DeleteServiceTemplateVersionInputSchema
>

export const DeleteTemplateSyncConfigOutputSchema = v.partial(
  v.object({
    templateSyncConfig: v.intersect([
      TemplateSyncConfigSchema,
      v.pipe(
        v.any(),
        v.description("The template sync configuration detail data that's returned by Proton."),
      ),
    ]),
  }),
)

export type DeleteTemplateSyncConfigOutput = v.InferOutput<
  typeof DeleteTemplateSyncConfigOutputSchema
>

export const DeleteTemplateSyncConfigInputSchema = v.object({
  templateName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The template name.')),
  ]),
  templateType: v.intersect([
    TemplateTypeSchema,
    v.pipe(v.any(), v.description('The template type.')),
  ]),
})

export type DeleteTemplateSyncConfigInput = v.InferOutput<
  typeof DeleteTemplateSyncConfigInputSchema
>

export const RoleArnOrEmptyStringSchema = v.pipe(
  v.string(),
  v.regex(
    /(^$)|(^arn:(aws|aws-cn|aws-us-gov):iam::\d{12}:role\/([\w+=,.@-]{1,512}[\/:])*([\w+=,.@-]{1,64})$)/,
  ),
  v.minCodePoints(0),
  v.maxCodePoints(2048),
)

export type RoleArnOrEmptyString = v.InferOutput<typeof RoleArnOrEmptyStringSchema>

export const AccountSettingsSchema = v.pipe(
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
)

export type AccountSettings = v.InferOutput<typeof AccountSettingsSchema>

export const GetAccountSettingsOutputSchema = v.partial(
  v.object({
    accountSettings: v.intersect([
      AccountSettingsSchema,
      v.pipe(
        v.any(),
        v.description("The Proton pipeline service role detail data that's returned by Proton."),
      ),
    ]),
  }),
)

export type GetAccountSettingsOutput = v.InferOutput<typeof GetAccountSettingsOutputSchema>

export const GetAccountSettingsInputSchema = v.partial(v.object({}))

export type GetAccountSettingsInput = v.InferOutput<typeof GetAccountSettingsInputSchema>

export const GetComponentOutputSchema = v.partial(
  v.object({
    component: v.intersect([
      ComponentSchema,
      v.pipe(v.any(), v.description('The detailed data of the requested component.')),
    ]),
  }),
)

export type GetComponentOutput = v.InferOutput<typeof GetComponentOutputSchema>

export const GetComponentInputSchema = v.object({
  name: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the component that you want to get the detailed data for.'),
    ),
  ]),
})

export type GetComponentInput = v.InferOutput<typeof GetComponentInputSchema>

export const GetEnvironmentOutputSchema = v.object({
  environment: v.intersect([
    EnvironmentSchema,
    v.pipe(v.any(), v.description('The detailed data of the requested environment.')),
  ]),
})

export type GetEnvironmentOutput = v.InferOutput<typeof GetEnvironmentOutputSchema>

export const GetEnvironmentInputSchema = v.object({
  name: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the environment that you want to get the detailed data for.'),
    ),
  ]),
})

export type GetEnvironmentInput = v.InferOutput<typeof GetEnvironmentInputSchema>

export const GetEnvironmentAccountConnectionOutputSchema = v.object({
  environmentAccountConnection: v.intersect([
    EnvironmentAccountConnectionSchema,
    v.pipe(
      v.any(),
      v.description('The detailed data of the requested environment account connection.'),
    ),
  ]),
})

export type GetEnvironmentAccountConnectionOutput = v.InferOutput<
  typeof GetEnvironmentAccountConnectionOutputSchema
>

export const GetEnvironmentAccountConnectionInputSchema = v.object({
  id: v.intersect([
    EnvironmentAccountConnectionIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the environment account connection that you want to get the detailed data for.',
      ),
    ),
  ]),
})

export type GetEnvironmentAccountConnectionInput = v.InferOutput<
  typeof GetEnvironmentAccountConnectionInputSchema
>

export const GetEnvironmentTemplateOutputSchema = v.object({
  environmentTemplate: v.intersect([
    EnvironmentTemplateSchema,
    v.pipe(v.any(), v.description('The detailed data of the requested environment template.')),
  ]),
})

export type GetEnvironmentTemplateOutput = v.InferOutput<typeof GetEnvironmentTemplateOutputSchema>

export const GetEnvironmentTemplateInputSchema = v.object({
  name: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the environment template that you want to get the detailed data for.',
      ),
    ),
  ]),
})

export type GetEnvironmentTemplateInput = v.InferOutput<typeof GetEnvironmentTemplateInputSchema>

export const GetEnvironmentTemplateVersionOutputSchema = v.object({
  environmentTemplateVersion: v.intersect([
    EnvironmentTemplateVersionSchema,
    v.pipe(
      v.any(),
      v.description('The detailed data of the requested environment template version.'),
    ),
  ]),
})

export type GetEnvironmentTemplateVersionOutput = v.InferOutput<
  typeof GetEnvironmentTemplateVersionOutputSchema
>

export const GetEnvironmentTemplateVersionInputSchema = v.object({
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
})

export type GetEnvironmentTemplateVersionInput = v.InferOutput<
  typeof GetEnvironmentTemplateVersionInputSchema
>

export const GetRepositoryOutputSchema = v.object({
  repository: v.intersect([
    RepositorySchema,
    v.pipe(v.any(), v.description("The repository link's detail data that's returned by Proton.")),
  ]),
})

export type GetRepositoryOutput = v.InferOutput<typeof GetRepositoryOutputSchema>

export const GetRepositoryInputSchema = v.object({
  name: v.intersect([
    RepositoryNameSchema,
    v.pipe(v.any(), v.description('The repository name, for example <code>myrepos/myrepo</code>.')),
  ]),
  provider: v.intersect([
    RepositoryProviderSchema,
    v.pipe(v.any(), v.description('The repository provider.')),
  ]),
})

export type GetRepositoryInput = v.InferOutput<typeof GetRepositoryInputSchema>

export const RepositorySyncEventSchema = v.pipe(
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
)

export type RepositorySyncEvent = v.InferOutput<typeof RepositorySyncEventSchema>

export const RepositorySyncEventsSchema = v.array(RepositorySyncEventSchema)

export type RepositorySyncEvents = v.InferOutput<typeof RepositorySyncEventsSchema>

export const RepositorySyncStatusSchema = v.picklist([
  'INITIATED',
  'IN_PROGRESS',
  'SUCCEEDED',
  'FAILED',
  'QUEUED',
])

export type RepositorySyncStatus = v.InferOutput<typeof RepositorySyncStatusSchema>

export const RepositorySyncAttemptSchema = v.pipe(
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
)

export type RepositorySyncAttempt = v.InferOutput<typeof RepositorySyncAttemptSchema>

export const GetRepositorySyncStatusOutputSchema = v.partial(
  v.object({
    latestSync: v.intersect([
      RepositorySyncAttemptSchema,
      v.pipe(
        v.any(),
        v.description("The repository sync status detail data that's returned by Proton."),
      ),
    ]),
  }),
)

export type GetRepositorySyncStatusOutput = v.InferOutput<
  typeof GetRepositorySyncStatusOutputSchema
>

export const SyncTypeSchema = v.picklist(['TEMPLATE_SYNC', 'SERVICE_SYNC'])

export type SyncType = v.InferOutput<typeof SyncTypeSchema>

export const GetRepositorySyncStatusInputSchema = v.object({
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
})

export type GetRepositorySyncStatusInput = v.InferOutput<typeof GetRepositorySyncStatusInputSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const ResourceCountsSummarySchema = v.pipe(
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
)

export type ResourceCountsSummary = v.InferOutput<typeof ResourceCountsSummarySchema>

export const CountsSummarySchema = v.pipe(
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
)

export type CountsSummary = v.InferOutput<typeof CountsSummarySchema>

export const GetResourcesSummaryOutputSchema = v.object({
  counts: v.intersect([
    CountsSummarySchema,
    v.pipe(v.any(), v.description('Summary counts of each Proton resource type.')),
  ]),
})

export type GetResourcesSummaryOutput = v.InferOutput<typeof GetResourcesSummaryOutputSchema>

export const GetResourcesSummaryInputSchema = v.partial(v.object({}))

export type GetResourcesSummaryInput = v.InferOutput<typeof GetResourcesSummaryInputSchema>

export const GetServiceOutputSchema = v.partial(
  v.object({
    service: v.intersect([
      ServiceSchema,
      v.pipe(v.any(), v.description('The detailed data of the requested service.')),
    ]),
  }),
)

export type GetServiceOutput = v.InferOutput<typeof GetServiceOutputSchema>

export const GetServiceInputSchema = v.object({
  name: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the service that you want to get the detailed data for.'),
    ),
  ]),
})

export type GetServiceInput = v.InferOutput<typeof GetServiceInputSchema>

export const GetServiceInstanceOutputSchema = v.object({
  serviceInstance: v.intersect([
    ServiceInstanceSchema,
    v.pipe(v.any(), v.description('The detailed data of the requested service instance.')),
  ]),
})

export type GetServiceInstanceOutput = v.InferOutput<typeof GetServiceInstanceOutputSchema>

export const GetServiceInstanceInputSchema = v.object({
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
})

export type GetServiceInstanceInput = v.InferOutput<typeof GetServiceInstanceInputSchema>

export const SHASchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type SHA = v.InferOutput<typeof SHASchema>

export const RevisionSchema = v.pipe(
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
)

export type Revision = v.InferOutput<typeof RevisionSchema>

export const ResourceSyncEventSchema = v.pipe(
  v.object({
    event: v.intersect([StringSchema, v.pipe(v.any(), v.description('A resource sync event.'))]),
    externalId: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The external ID for the event.'))]),
    ),
    time: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time when the event occurred.')),
    ]),
    type: v.intersect([StringSchema, v.pipe(v.any(), v.description('The type of event.'))]),
  }),
  v.description('Detail data for a resource sync event.'),
)

export type ResourceSyncEvent = v.InferOutput<typeof ResourceSyncEventSchema>

export const ResourceSyncEventsSchema = v.array(ResourceSyncEventSchema)

export type ResourceSyncEvents = v.InferOutput<typeof ResourceSyncEventsSchema>

export const ResourceSyncStatusSchema = v.picklist([
  'INITIATED',
  'IN_PROGRESS',
  'SUCCEEDED',
  'FAILED',
])

export type ResourceSyncStatus = v.InferOutput<typeof ResourceSyncStatusSchema>

export const ResourceSyncAttemptSchema = v.pipe(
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
)

export type ResourceSyncAttempt = v.InferOutput<typeof ResourceSyncAttemptSchema>

export const GetServiceInstanceSyncStatusOutputSchema = v.partial(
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
        v.description('The detailed data of the latest successful sync with the service instance.'),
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
)

export type GetServiceInstanceSyncStatusOutput = v.InferOutput<
  typeof GetServiceInstanceSyncStatusOutputSchema
>

export const GetServiceInstanceSyncStatusInputSchema = v.object({
  serviceInstanceName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the service instance that you want the sync status input for.'),
    ),
  ]),
  serviceName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the service that the service instance belongs to.')),
  ]),
})

export type GetServiceInstanceSyncStatusInput = v.InferOutput<
  typeof GetServiceInstanceSyncStatusInputSchema
>

export const SyncBlockerContextSchema = v.pipe(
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
)

export type SyncBlockerContext = v.InferOutput<typeof SyncBlockerContextSchema>

export const SyncBlockerContextsSchema = v.array(SyncBlockerContextSchema)

export type SyncBlockerContexts = v.InferOutput<typeof SyncBlockerContextsSchema>

export const BlockerStatusSchema = v.picklist(['ACTIVE', 'RESOLVED'])

export type BlockerStatus = v.InferOutput<typeof BlockerStatusSchema>

export const BlockerTypeSchema = v.literal('AUTOMATED')

export type BlockerType = v.InferOutput<typeof BlockerTypeSchema>

export const SyncBlockerSchema = v.pipe(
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
    id: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID of the sync blocker.'))]),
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
)

export type SyncBlocker = v.InferOutput<typeof SyncBlockerSchema>

export const LatestSyncBlockersSchema = v.array(SyncBlockerSchema)

export type LatestSyncBlockers = v.InferOutput<typeof LatestSyncBlockersSchema>

export const ServiceSyncBlockerSummarySchema = v.pipe(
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
)

export type ServiceSyncBlockerSummary = v.InferOutput<typeof ServiceSyncBlockerSummarySchema>

export const GetServiceSyncBlockerSummaryOutputSchema = v.partial(
  v.object({
    serviceSyncBlockerSummary: v.intersect([
      ServiceSyncBlockerSummarySchema,
      v.pipe(
        v.any(),
        v.description('The detailed data of the requested service sync blocker summary.'),
      ),
    ]),
  }),
)

export type GetServiceSyncBlockerSummaryOutput = v.InferOutput<
  typeof GetServiceSyncBlockerSummaryOutputSchema
>

export const GetServiceSyncBlockerSummaryInputSchema = v.object({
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
})

export type GetServiceSyncBlockerSummaryInput = v.InferOutput<
  typeof GetServiceSyncBlockerSummaryInputSchema
>

export const GetServiceSyncConfigOutputSchema = v.partial(
  v.object({
    serviceSyncConfig: v.intersect([
      ServiceSyncConfigSchema,
      v.pipe(
        v.any(),
        v.description('The detailed data of the requested service sync configuration.'),
      ),
    ]),
  }),
)

export type GetServiceSyncConfigOutput = v.InferOutput<typeof GetServiceSyncConfigOutputSchema>

export const GetServiceSyncConfigInputSchema = v.object({
  serviceName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the service that you want to get the service sync configuration for.',
      ),
    ),
  ]),
})

export type GetServiceSyncConfigInput = v.InferOutput<typeof GetServiceSyncConfigInputSchema>

export const GetServiceTemplateOutputSchema = v.object({
  serviceTemplate: v.intersect([
    ServiceTemplateSchema,
    v.pipe(v.any(), v.description('The detailed data of the requested service template.')),
  ]),
})

export type GetServiceTemplateOutput = v.InferOutput<typeof GetServiceTemplateOutputSchema>

export const GetServiceTemplateInputSchema = v.object({
  name: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the service template that you want to get detailed data for.'),
    ),
  ]),
})

export type GetServiceTemplateInput = v.InferOutput<typeof GetServiceTemplateInputSchema>

export const GetServiceTemplateVersionOutputSchema = v.object({
  serviceTemplateVersion: v.intersect([
    ServiceTemplateVersionSchema,
    v.pipe(v.any(), v.description('The detailed data of the requested service template version.')),
  ]),
})

export type GetServiceTemplateVersionOutput = v.InferOutput<
  typeof GetServiceTemplateVersionOutputSchema
>

export const GetServiceTemplateVersionInputSchema = v.object({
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
})

export type GetServiceTemplateVersionInput = v.InferOutput<
  typeof GetServiceTemplateVersionInputSchema
>

export const GetTemplateSyncConfigOutputSchema = v.partial(
  v.object({
    templateSyncConfig: v.intersect([
      TemplateSyncConfigSchema,
      v.pipe(
        v.any(),
        v.description("The template sync configuration detail data that's returned by Proton."),
      ),
    ]),
  }),
)

export type GetTemplateSyncConfigOutput = v.InferOutput<typeof GetTemplateSyncConfigOutputSchema>

export const GetTemplateSyncConfigInputSchema = v.object({
  templateName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The template name.')),
  ]),
  templateType: v.intersect([
    TemplateTypeSchema,
    v.pipe(v.any(), v.description('The template type.')),
  ]),
})

export type GetTemplateSyncConfigInput = v.InferOutput<typeof GetTemplateSyncConfigInputSchema>

export const GetTemplateSyncStatusOutputSchema = v.partial(
  v.object({
    desiredState: v.intersect([
      RevisionSchema,
      v.pipe(v.any(), v.description("The template sync desired state that's returned by Proton.")),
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
)

export type GetTemplateSyncStatusOutput = v.InferOutput<typeof GetTemplateSyncStatusOutputSchema>

export const GetTemplateSyncStatusInputSchema = v.object({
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
})

export type GetTemplateSyncStatusInput = v.InferOutput<typeof GetTemplateSyncStatusInputSchema>

export const EmptyNextTokenSchema = v.pipe(v.string(), v.codePoints(0))

export type EmptyNextToken = v.InferOutput<typeof EmptyNextTokenSchema>

export const OutputKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type OutputKey = v.InferOutput<typeof OutputKeySchema>

export const OutputValueStringSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type OutputValueString = v.InferOutput<typeof OutputValueStringSchema>

export const OutputSchema = v.pipe(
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
)

export type Output = v.InferOutput<typeof OutputSchema>

export const OutputsListSchema = v.array(OutputSchema)

export type OutputsList = v.InferOutput<typeof OutputsListSchema>

export const ListComponentOutputsOutputSchema = v.object({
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
})

export type ListComponentOutputsOutput = v.InferOutput<typeof ListComponentOutputsOutputSchema>

export const ListComponentOutputsInputSchema = v.object({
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
})

export type ListComponentOutputsInput = v.InferOutput<typeof ListComponentOutputsInputSchema>

export const ProvisionedResourceIdentifierSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(200),
)

export type ProvisionedResourceIdentifier = v.InferOutput<
  typeof ProvisionedResourceIdentifierSchema
>

export const ProvisionedResourceNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(200),
)

export type ProvisionedResourceName = v.InferOutput<typeof ProvisionedResourceNameSchema>

export const ProvisionedResourceEngineSchema = v.pipe(
  v.picklist(['CLOUDFORMATION', 'TERRAFORM']),
  v.description('List of provisioning engines'),
)

export type ProvisionedResourceEngine = v.InferOutput<typeof ProvisionedResourceEngineSchema>

export const ProvisionedResourceSchema = v.pipe(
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
)

export type ProvisionedResource = v.InferOutput<typeof ProvisionedResourceSchema>

export const ProvisionedResourceListSchema = v.array(ProvisionedResourceSchema)

export type ProvisionedResourceList = v.InferOutput<typeof ProvisionedResourceListSchema>

export const ListComponentProvisionedResourcesOutputSchema = v.object({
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
})

export type ListComponentProvisionedResourcesOutput = v.InferOutput<
  typeof ListComponentProvisionedResourcesOutputSchema
>

export const ListComponentProvisionedResourcesInputSchema = v.object({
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
})

export type ListComponentProvisionedResourcesInput = v.InferOutput<
  typeof ListComponentProvisionedResourcesInputSchema
>

export const ComponentSummarySchema = v.pipe(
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
        v.description('The name of the Proton environment that this component is associated with.'),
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
)

export type ComponentSummary = v.InferOutput<typeof ComponentSummarySchema>

export const ComponentSummaryListSchema = v.array(ComponentSummarySchema)

export type ComponentSummaryList = v.InferOutput<typeof ComponentSummaryListSchema>

export const NextTokenSchema = v.pipe(v.string(), v.regex(/^[A-Za-z0-9+=\/]+$/))

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListComponentsOutputSchema = v.object({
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
})

export type ListComponentsOutput = v.InferOutput<typeof ListComponentsOutputSchema>

export const MaxPageResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type MaxPageResults = v.InferOutput<typeof MaxPageResultsSchema>

export const ListComponentsInputSchema = v.partial(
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
)

export type ListComponentsInput = v.InferOutput<typeof ListComponentsInputSchema>

export const EnvironmentAccountConnectionSummarySchema = v.pipe(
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
)

export type EnvironmentAccountConnectionSummary = v.InferOutput<
  typeof EnvironmentAccountConnectionSummarySchema
>

export const EnvironmentAccountConnectionSummaryListSchema = v.array(
  EnvironmentAccountConnectionSummarySchema,
)

export type EnvironmentAccountConnectionSummaryList = v.InferOutput<
  typeof EnvironmentAccountConnectionSummaryListSchema
>

export const ListEnvironmentAccountConnectionsOutputSchema = v.object({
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
})

export type ListEnvironmentAccountConnectionsOutput = v.InferOutput<
  typeof ListEnvironmentAccountConnectionsOutputSchema
>

export const EnvironmentAccountConnectionRequesterAccountTypeSchema = v.picklist([
  'MANAGEMENT_ACCOUNT',
  'ENVIRONMENT_ACCOUNT',
])

export type EnvironmentAccountConnectionRequesterAccountType = v.InferOutput<
  typeof EnvironmentAccountConnectionRequesterAccountTypeSchema
>

export const EnvironmentAccountConnectionStatusListSchema = v.array(
  EnvironmentAccountConnectionStatusSchema,
)

export type EnvironmentAccountConnectionStatusList = v.InferOutput<
  typeof EnvironmentAccountConnectionStatusListSchema
>

export const ListEnvironmentAccountConnectionsInputSchema = v.object({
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
})

export type ListEnvironmentAccountConnectionsInput = v.InferOutput<
  typeof ListEnvironmentAccountConnectionsInputSchema
>

export const ListEnvironmentOutputsOutputSchema = v.object({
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
})

export type ListEnvironmentOutputsOutput = v.InferOutput<typeof ListEnvironmentOutputsOutputSchema>

export const ListEnvironmentOutputsInputSchema = v.object({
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
})

export type ListEnvironmentOutputsInput = v.InferOutput<typeof ListEnvironmentOutputsInputSchema>

export const ListEnvironmentProvisionedResourcesOutputSchema = v.object({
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
})

export type ListEnvironmentProvisionedResourcesOutput = v.InferOutput<
  typeof ListEnvironmentProvisionedResourcesOutputSchema
>

export const ListEnvironmentProvisionedResourcesInputSchema = v.object({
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
})

export type ListEnvironmentProvisionedResourcesInput = v.InferOutput<
  typeof ListEnvironmentProvisionedResourcesInputSchema
>

export const EnvironmentTemplateVersionSummarySchema = v.pipe(
  v.object({
    arn: v.intersect([
      EnvironmentTemplateVersionArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the version of an environment template.'),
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
        v.pipe(v.any(), v.description('A description of the version of an environment template.')),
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
)

export type EnvironmentTemplateVersionSummary = v.InferOutput<
  typeof EnvironmentTemplateVersionSummarySchema
>

export const EnvironmentTemplateVersionSummaryListSchema = v.array(
  EnvironmentTemplateVersionSummarySchema,
)

export type EnvironmentTemplateVersionSummaryList = v.InferOutput<
  typeof EnvironmentTemplateVersionSummaryListSchema
>

export const ListEnvironmentTemplateVersionsOutputSchema = v.object({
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
      v.description('An array of major or minor versions of an environment template detail data.'),
    ),
  ]),
})

export type ListEnvironmentTemplateVersionsOutput = v.InferOutput<
  typeof ListEnvironmentTemplateVersionsOutputSchema
>

export const ListEnvironmentTemplateVersionsInputSchema = v.object({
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
})

export type ListEnvironmentTemplateVersionsInput = v.InferOutput<
  typeof ListEnvironmentTemplateVersionsInputSchema
>

export const EnvironmentTemplateSummarySchema = v.pipe(
  v.object({
    arn: v.intersect([
      EnvironmentTemplateArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the environment template.')),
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
)

export type EnvironmentTemplateSummary = v.InferOutput<typeof EnvironmentTemplateSummarySchema>

export const EnvironmentTemplateSummaryListSchema = v.array(EnvironmentTemplateSummarySchema)

export type EnvironmentTemplateSummaryList = v.InferOutput<
  typeof EnvironmentTemplateSummaryListSchema
>

export const ListEnvironmentTemplatesOutputSchema = v.object({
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
})

export type ListEnvironmentTemplatesOutput = v.InferOutput<
  typeof ListEnvironmentTemplatesOutputSchema
>

export const ListEnvironmentTemplatesInputSchema = v.partial(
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
)

export type ListEnvironmentTemplatesInput = v.InferOutput<
  typeof ListEnvironmentTemplatesInputSchema
>

export const EnvironmentSummarySchema = v.pipe(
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
)

export type EnvironmentSummary = v.InferOutput<typeof EnvironmentSummarySchema>

export const EnvironmentSummaryListSchema = v.array(EnvironmentSummarySchema)

export type EnvironmentSummaryList = v.InferOutput<typeof EnvironmentSummaryListSchema>

export const ListEnvironmentsOutputSchema = v.object({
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
})

export type ListEnvironmentsOutput = v.InferOutput<typeof ListEnvironmentsOutputSchema>

export const EnvironmentTemplateFilterSchema = v.pipe(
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
)

export type EnvironmentTemplateFilter = v.InferOutput<typeof EnvironmentTemplateFilterSchema>

export const EnvironmentTemplateFilterListSchema = v.array(EnvironmentTemplateFilterSchema)

export type EnvironmentTemplateFilterList = v.InferOutput<
  typeof EnvironmentTemplateFilterListSchema
>

export const ListEnvironmentsInputSchema = v.partial(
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
)

export type ListEnvironmentsInput = v.InferOutput<typeof ListEnvironmentsInputSchema>

export const RepositorySummarySchema = v.pipe(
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
)

export type RepositorySummary = v.InferOutput<typeof RepositorySummarySchema>

export const RepositorySummaryListSchema = v.array(RepositorySummarySchema)

export type RepositorySummaryList = v.InferOutput<typeof RepositorySummaryListSchema>

export const ListRepositoriesOutputSchema = v.object({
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
})

export type ListRepositoriesOutput = v.InferOutput<typeof ListRepositoriesOutputSchema>

export const ListRepositoriesInputSchema = v.partial(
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
)

export type ListRepositoriesInput = v.InferOutput<typeof ListRepositoriesInputSchema>

export const RepositorySyncDefinitionSchema = v.pipe(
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
)

export type RepositorySyncDefinition = v.InferOutput<typeof RepositorySyncDefinitionSchema>

export const RepositorySyncDefinitionListSchema = v.array(RepositorySyncDefinitionSchema)

export type RepositorySyncDefinitionList = v.InferOutput<typeof RepositorySyncDefinitionListSchema>

export const ListRepositorySyncDefinitionsOutputSchema = v.object({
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
})

export type ListRepositorySyncDefinitionsOutput = v.InferOutput<
  typeof ListRepositorySyncDefinitionsOutputSchema
>

export const ListRepositorySyncDefinitionsInputSchema = v.object({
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
})

export type ListRepositorySyncDefinitionsInput = v.InferOutput<
  typeof ListRepositorySyncDefinitionsInputSchema
>

export const ListServiceInstanceOutputsOutputSchema = v.object({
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
})

export type ListServiceInstanceOutputsOutput = v.InferOutput<
  typeof ListServiceInstanceOutputsOutputSchema
>

export const ListServiceInstanceOutputsInputSchema = v.object({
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
})

export type ListServiceInstanceOutputsInput = v.InferOutput<
  typeof ListServiceInstanceOutputsInputSchema
>

export const ListServiceInstanceProvisionedResourcesOutputSchema = v.object({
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
})

export type ListServiceInstanceProvisionedResourcesOutput = v.InferOutput<
  typeof ListServiceInstanceProvisionedResourcesOutputSchema
>

export const ListServiceInstanceProvisionedResourcesInputSchema = v.object({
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
})

export type ListServiceInstanceProvisionedResourcesInput = v.InferOutput<
  typeof ListServiceInstanceProvisionedResourcesInputSchema
>

export const ServiceInstanceSummarySchema = v.pipe(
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
)

export type ServiceInstanceSummary = v.InferOutput<typeof ServiceInstanceSummarySchema>

export const ServiceInstanceSummaryListSchema = v.array(ServiceInstanceSummarySchema)

export type ServiceInstanceSummaryList = v.InferOutput<typeof ServiceInstanceSummaryListSchema>

export const ListServiceInstancesOutputSchema = v.object({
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
})

export type ListServiceInstancesOutput = v.InferOutput<typeof ListServiceInstancesOutputSchema>

export const ListServiceInstancesFilterBySchema = v.picklist([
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
])

export type ListServiceInstancesFilterBy = v.InferOutput<typeof ListServiceInstancesFilterBySchema>

export const ListServiceInstancesFilterValueSchema = v.string()

export type ListServiceInstancesFilterValue = v.InferOutput<
  typeof ListServiceInstancesFilterValueSchema
>

export const ListServiceInstancesFilterSchema = v.pipe(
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
)

export type ListServiceInstancesFilter = v.InferOutput<typeof ListServiceInstancesFilterSchema>

export const ListServiceInstancesFilterListSchema = v.array(ListServiceInstancesFilterSchema)

export type ListServiceInstancesFilterList = v.InferOutput<
  typeof ListServiceInstancesFilterListSchema
>

export const ListServiceInstancesSortBySchema = v.picklist([
  'name',
  'deploymentStatus',
  'templateName',
  'serviceName',
  'environmentName',
  'lastDeploymentAttemptedAt',
  'createdAt',
])

export type ListServiceInstancesSortBy = v.InferOutput<typeof ListServiceInstancesSortBySchema>

export const SortOrderSchema = v.picklist(['ASCENDING', 'DESCENDING'])

export type SortOrder = v.InferOutput<typeof SortOrderSchema>

export const ListServiceInstancesInputSchema = v.partial(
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
)

export type ListServiceInstancesInput = v.InferOutput<typeof ListServiceInstancesInputSchema>

export const ListServicePipelineOutputsOutputSchema = v.object({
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
})

export type ListServicePipelineOutputsOutput = v.InferOutput<
  typeof ListServicePipelineOutputsOutputSchema
>

export const ListServicePipelineOutputsInputSchema = v.object({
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
})

export type ListServicePipelineOutputsInput = v.InferOutput<
  typeof ListServicePipelineOutputsInputSchema
>

export const ListServicePipelineProvisionedResourcesOutputSchema = v.object({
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
    v.pipe(v.any(), v.description('An array of provisioned resources for a service and pipeline.')),
  ]),
})

export type ListServicePipelineProvisionedResourcesOutput = v.InferOutput<
  typeof ListServicePipelineProvisionedResourcesOutputSchema
>

export const ListServicePipelineProvisionedResourcesInputSchema = v.object({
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
})

export type ListServicePipelineProvisionedResourcesInput = v.InferOutput<
  typeof ListServicePipelineProvisionedResourcesInputSchema
>

export const ServiceTemplateVersionSummarySchema = v.pipe(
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
)

export type ServiceTemplateVersionSummary = v.InferOutput<
  typeof ServiceTemplateVersionSummarySchema
>

export const ServiceTemplateVersionSummaryListSchema = v.array(ServiceTemplateVersionSummarySchema)

export type ServiceTemplateVersionSummaryList = v.InferOutput<
  typeof ServiceTemplateVersionSummaryListSchema
>

export const ListServiceTemplateVersionsOutputSchema = v.object({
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
      v.description('An array of major or minor versions of a service template with detail data.'),
    ),
  ]),
})

export type ListServiceTemplateVersionsOutput = v.InferOutput<
  typeof ListServiceTemplateVersionsOutputSchema
>

export const ListServiceTemplateVersionsInputSchema = v.object({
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
})

export type ListServiceTemplateVersionsInput = v.InferOutput<
  typeof ListServiceTemplateVersionsInputSchema
>

export const ServiceTemplateSummarySchema = v.pipe(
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
)

export type ServiceTemplateSummary = v.InferOutput<typeof ServiceTemplateSummarySchema>

export const ServiceTemplateSummaryListSchema = v.array(ServiceTemplateSummarySchema)

export type ServiceTemplateSummaryList = v.InferOutput<typeof ServiceTemplateSummaryListSchema>

export const ListServiceTemplatesOutputSchema = v.object({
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
})

export type ListServiceTemplatesOutput = v.InferOutput<typeof ListServiceTemplatesOutputSchema>

export const ListServiceTemplatesInputSchema = v.partial(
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
)

export type ListServiceTemplatesInput = v.InferOutput<typeof ListServiceTemplatesInputSchema>

export const ServiceSummarySchema = v.pipe(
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
)

export type ServiceSummary = v.InferOutput<typeof ServiceSummarySchema>

export const ServiceSummaryListSchema = v.array(ServiceSummarySchema)

export type ServiceSummaryList = v.InferOutput<typeof ServiceSummaryListSchema>

export const ListServicesOutputSchema = v.object({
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
})

export type ListServicesOutput = v.InferOutput<typeof ListServicesOutputSchema>

export const ListServicesInputSchema = v.partial(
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
)

export type ListServicesInput = v.InferOutput<typeof ListServicesInputSchema>

export const ListTagsForResourceOutputSchema = v.object({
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
})

export type ListTagsForResourceOutput = v.InferOutput<typeof ListTagsForResourceOutputSchema>

export const ListTagsForResourceInputSchema = v.object({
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
})

export type ListTagsForResourceInput = v.InferOutput<typeof ListTagsForResourceInputSchema>

export const NotifyResourceDeploymentStatusChangeOutputSchema = v.partial(v.object({}))

export type NotifyResourceDeploymentStatusChangeOutput = v.InferOutput<
  typeof NotifyResourceDeploymentStatusChangeOutputSchema
>

export const DeploymentIdSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
)

export type DeploymentId = v.InferOutput<typeof DeploymentIdSchema>

export const NotifyResourceDeploymentStatusChangeInputOutputsListSchema = v.pipe(
  v.array(OutputSchema),
  v.minLength(0),
  v.maxLength(50),
)

export type NotifyResourceDeploymentStatusChangeInputOutputsList = v.InferOutput<
  typeof NotifyResourceDeploymentStatusChangeInputOutputsListSchema
>

export const ResourceDeploymentStatusSchema = v.pipe(
  v.picklist(['IN_PROGRESS', 'FAILED', 'SUCCEEDED']),
  v.description('The state that a PR-based deployment can be updated to.'),
)

export type ResourceDeploymentStatus = v.InferOutput<typeof ResourceDeploymentStatusSchema>

export const NotifyResourceDeploymentStatusChangeInputStatusMessageStringSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(5000),
)

export type NotifyResourceDeploymentStatusChangeInputStatusMessageString = v.InferOutput<
  typeof NotifyResourceDeploymentStatusChangeInputStatusMessageStringSchema
>

export const NotifyResourceDeploymentStatusChangeInputSchema = v.object({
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
})

export type NotifyResourceDeploymentStatusChangeInput = v.InferOutput<
  typeof NotifyResourceDeploymentStatusChangeInputSchema
>

export const RejectEnvironmentAccountConnectionOutputSchema = v.object({
  environmentAccountConnection: v.intersect([
    EnvironmentAccountConnectionSchema,
    v.pipe(
      v.any(),
      v.description("The environment connection account detail data that's returned by Proton."),
    ),
  ]),
})

export type RejectEnvironmentAccountConnectionOutput = v.InferOutput<
  typeof RejectEnvironmentAccountConnectionOutputSchema
>

export const RejectEnvironmentAccountConnectionInputSchema = v.object({
  id: v.intersect([
    EnvironmentAccountConnectionIdSchema,
    v.pipe(v.any(), v.description('The ID of the environment account connection to reject.')),
  ]),
})

export type RejectEnvironmentAccountConnectionInput = v.InferOutput<
  typeof RejectEnvironmentAccountConnectionInputSchema
>

export const TagResourceOutputSchema = v.partial(v.object({}))

export type TagResourceOutput = v.InferOutput<typeof TagResourceOutputSchema>

export const TagResourceInputSchema = v.object({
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
})

export type TagResourceInput = v.InferOutput<typeof TagResourceInputSchema>

export const UntagResourceOutputSchema = v.partial(v.object({}))

export type UntagResourceOutput = v.InferOutput<typeof UntagResourceOutputSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(50))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceInputSchema = v.object({
  resourceArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the resource to remove customer tags from.'),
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
})

export type UntagResourceInput = v.InferOutput<typeof UntagResourceInputSchema>

export const UpdateAccountSettingsOutputSchema = v.object({
  accountSettings: v.intersect([
    AccountSettingsSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Proton pipeline service role and repository data shared across the Amazon Web Services account.',
      ),
    ),
  ]),
})

export type UpdateAccountSettingsOutput = v.InferOutput<typeof UpdateAccountSettingsOutputSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const UpdateAccountSettingsInputSchema = v.partial(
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
)

export type UpdateAccountSettingsInput = v.InferOutput<typeof UpdateAccountSettingsInputSchema>

export const UpdateComponentOutputSchema = v.object({
  component: v.intersect([
    ComponentSchema,
    v.pipe(v.any(), v.description('The detailed data of the updated component.')),
  ]),
})

export type UpdateComponentOutput = v.InferOutput<typeof UpdateComponentOutputSchema>

export const ComponentDeploymentUpdateTypeSchema = v.picklist(['NONE', 'CURRENT_VERSION'])

export type ComponentDeploymentUpdateType = v.InferOutput<
  typeof ComponentDeploymentUpdateTypeSchema
>

export const ResourceNameOrEmptySchema = v.pipe(
  v.string(),
  v.regex(/(^$)|^[0-9A-Za-z]+[0-9A-Za-z_\-]*$/),
  v.minCodePoints(0),
  v.maxCodePoints(100),
)

export type ResourceNameOrEmpty = v.InferOutput<typeof ResourceNameOrEmptySchema>

export const UpdateComponentInputSchema = v.object({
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
      v.pipe(v.any(), v.description('An optional customer-provided description of the component.')),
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
})

export type UpdateComponentInput = v.InferOutput<typeof UpdateComponentInputSchema>

export const UpdateEnvironmentOutputSchema = v.object({
  environment: v.intersect([
    EnvironmentSchema,
    v.pipe(v.any(), v.description("The environment detail data that's returned by Proton.")),
  ]),
})

export type UpdateEnvironmentOutput = v.InferOutput<typeof UpdateEnvironmentOutputSchema>

export const DeploymentUpdateTypeSchema = v.picklist([
  'NONE',
  'CURRENT_VERSION',
  'MINOR_VERSION',
  'MAJOR_VERSION',
])

export type DeploymentUpdateType = v.InferOutput<typeof DeploymentUpdateTypeSchema>

export const UpdateEnvironmentInputSchema = v.object({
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
})

export type UpdateEnvironmentInput = v.InferOutput<typeof UpdateEnvironmentInputSchema>

export const UpdateEnvironmentAccountConnectionOutputSchema = v.object({
  environmentAccountConnection: v.intersect([
    EnvironmentAccountConnectionSchema,
    v.pipe(
      v.any(),
      v.description("The environment account connection detail data that's returned by Proton."),
    ),
  ]),
})

export type UpdateEnvironmentAccountConnectionOutput = v.InferOutput<
  typeof UpdateEnvironmentAccountConnectionOutputSchema
>

export const UpdateEnvironmentAccountConnectionInputSchema = v.object({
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
})

export type UpdateEnvironmentAccountConnectionInput = v.InferOutput<
  typeof UpdateEnvironmentAccountConnectionInputSchema
>

export const UpdateEnvironmentTemplateOutputSchema = v.object({
  environmentTemplate: v.intersect([
    EnvironmentTemplateSchema,
    v.pipe(
      v.any(),
      v.description("The environment template detail data that's returned by Proton."),
    ),
  ]),
})

export type UpdateEnvironmentTemplateOutput = v.InferOutput<
  typeof UpdateEnvironmentTemplateOutputSchema
>

export const UpdateEnvironmentTemplateInputSchema = v.object({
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
})

export type UpdateEnvironmentTemplateInput = v.InferOutput<
  typeof UpdateEnvironmentTemplateInputSchema
>

export const UpdateEnvironmentTemplateVersionOutputSchema = v.object({
  environmentTemplateVersion: v.intersect([
    EnvironmentTemplateVersionSchema,
    v.pipe(
      v.any(),
      v.description("The environment template version detail data that's returned by Proton."),
    ),
  ]),
})

export type UpdateEnvironmentTemplateVersionOutput = v.InferOutput<
  typeof UpdateEnvironmentTemplateVersionOutputSchema
>

export const UpdateEnvironmentTemplateVersionInputSchema = v.object({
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
})

export type UpdateEnvironmentTemplateVersionInput = v.InferOutput<
  typeof UpdateEnvironmentTemplateVersionInputSchema
>

export const UpdateServiceOutputSchema = v.object({
  service: v.intersect([
    ServiceSchema,
    v.pipe(v.any(), v.description("The service detail data that's returned by Proton.")),
  ]),
})

export type UpdateServiceOutput = v.InferOutput<typeof UpdateServiceOutputSchema>

export const UpdateServiceInputSchema = v.object({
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
})

export type UpdateServiceInput = v.InferOutput<typeof UpdateServiceInputSchema>

export const UpdateServiceInstanceOutputSchema = v.object({
  serviceInstance: v.intersect([
    ServiceInstanceSchema,
    v.pipe(v.any(), v.description("The service instance summary data that's returned by Proton.")),
  ]),
})

export type UpdateServiceInstanceOutput = v.InferOutput<typeof UpdateServiceInstanceOutputSchema>

export const UpdateServiceInstanceInputSchema = v.object({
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
    v.pipe(v.any(), v.description('The name of the service that the service instance belongs to.')),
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
})

export type UpdateServiceInstanceInput = v.InferOutput<typeof UpdateServiceInstanceInputSchema>

export const UpdateServicePipelineOutputSchema = v.object({
  pipeline: v.intersect([
    ServicePipelineSchema,
    v.pipe(v.any(), v.description('The pipeline details that are returned by Proton.')),
  ]),
})

export type UpdateServicePipelineOutput = v.InferOutput<typeof UpdateServicePipelineOutputSchema>

export const UpdateServicePipelineInputSchema = v.object({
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
})

export type UpdateServicePipelineInput = v.InferOutput<typeof UpdateServicePipelineInputSchema>

export const UpdateServiceSyncBlockerOutputSchema = v.object({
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
})

export type UpdateServiceSyncBlockerOutput = v.InferOutput<
  typeof UpdateServiceSyncBlockerOutputSchema
>

export const UpdateServiceSyncBlockerInputSchema = v.object({
  id: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The ID of the service sync blocker.')),
  ]),
  resolvedReason: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The reason the service sync blocker was resolved.')),
  ]),
})

export type UpdateServiceSyncBlockerInput = v.InferOutput<
  typeof UpdateServiceSyncBlockerInputSchema
>

export const UpdateServiceSyncConfigOutputSchema = v.partial(
  v.object({
    serviceSyncConfig: v.intersect([
      ServiceSyncConfigSchema,
      v.pipe(v.any(), v.description('The detailed data of the Proton Ops file.')),
    ]),
  }),
)

export type UpdateServiceSyncConfigOutput = v.InferOutput<
  typeof UpdateServiceSyncConfigOutputSchema
>

export const UpdateServiceSyncConfigInputSchema = v.object({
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
})

export type UpdateServiceSyncConfigInput = v.InferOutput<typeof UpdateServiceSyncConfigInputSchema>

export const UpdateServiceTemplateOutputSchema = v.object({
  serviceTemplate: v.intersect([
    ServiceTemplateSchema,
    v.pipe(v.any(), v.description("The service template detail data that's returned by Proton.")),
  ]),
})

export type UpdateServiceTemplateOutput = v.InferOutput<typeof UpdateServiceTemplateOutputSchema>

export const UpdateServiceTemplateInputSchema = v.object({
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
})

export type UpdateServiceTemplateInput = v.InferOutput<typeof UpdateServiceTemplateInputSchema>

export const UpdateServiceTemplateVersionOutputSchema = v.object({
  serviceTemplateVersion: v.intersect([
    ServiceTemplateVersionSchema,
    v.pipe(
      v.any(),
      v.description("The service template version detail data that's returned by Proton."),
    ),
  ]),
})

export type UpdateServiceTemplateVersionOutput = v.InferOutput<
  typeof UpdateServiceTemplateVersionOutputSchema
>

export const UpdateServiceTemplateVersionInputSchema = v.object({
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
      v.pipe(v.any(), v.description('The status of the service template minor version to update.')),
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
})

export type UpdateServiceTemplateVersionInput = v.InferOutput<
  typeof UpdateServiceTemplateVersionInputSchema
>

export const UpdateTemplateSyncConfigOutputSchema = v.partial(
  v.object({
    templateSyncConfig: v.intersect([
      TemplateSyncConfigSchema,
      v.pipe(
        v.any(),
        v.description("The template sync configuration detail data that's returned by Proton."),
      ),
    ]),
  }),
)

export type UpdateTemplateSyncConfigOutput = v.InferOutput<
  typeof UpdateTemplateSyncConfigOutputSchema
>

export const UpdateTemplateSyncConfigInputSchema = v.object({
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
})

export type UpdateTemplateSyncConfigInput = v.InferOutput<
  typeof UpdateTemplateSyncConfigInputSchema
>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAwsProton20200720AcceptEnvironmentAccountConnectionHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AwsProton20200720.AcceptEnvironmentAccountConnection'),
    }),
    json: AcceptEnvironmentAccountConnectionInputSchema,
    response: AcceptEnvironmentAccountConnectionOutputSchema,
  })

export const postXAmzTargetAwsProton20200720CancelComponentDeploymentHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.CancelComponentDeployment'),
  }),
  json: CancelComponentDeploymentInputSchema,
  response: CancelComponentDeploymentOutputSchema,
})

export const postXAmzTargetAwsProton20200720CancelEnvironmentDeploymentHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.CancelEnvironmentDeployment'),
  }),
  json: CancelEnvironmentDeploymentInputSchema,
  response: CancelEnvironmentDeploymentOutputSchema,
})

export const postXAmzTargetAwsProton20200720CancelServiceInstanceDeploymentHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.CancelServiceInstanceDeployment'),
  }),
  json: CancelServiceInstanceDeploymentInputSchema,
  response: CancelServiceInstanceDeploymentOutputSchema,
})

export const postXAmzTargetAwsProton20200720CancelServicePipelineDeploymentHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.CancelServicePipelineDeployment'),
  }),
  json: CancelServicePipelineDeploymentInputSchema,
  response: CancelServicePipelineDeploymentOutputSchema,
})

export const postXAmzTargetAwsProton20200720CreateComponentHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.CreateComponent'),
  }),
  json: CreateComponentInputSchema,
  response: CreateComponentOutputSchema,
})

export const postXAmzTargetAwsProton20200720CreateEnvironmentHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.CreateEnvironment'),
  }),
  json: CreateEnvironmentInputSchema,
  response: CreateEnvironmentOutputSchema,
})

export const postXAmzTargetAwsProton20200720CreateEnvironmentAccountConnectionHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AwsProton20200720.CreateEnvironmentAccountConnection'),
    }),
    json: CreateEnvironmentAccountConnectionInputSchema,
    response: CreateEnvironmentAccountConnectionOutputSchema,
  })

export const postXAmzTargetAwsProton20200720CreateEnvironmentTemplateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.CreateEnvironmentTemplate'),
  }),
  json: CreateEnvironmentTemplateInputSchema,
  response: CreateEnvironmentTemplateOutputSchema,
})

export const postXAmzTargetAwsProton20200720CreateEnvironmentTemplateVersionHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AwsProton20200720.CreateEnvironmentTemplateVersion'),
    }),
    json: CreateEnvironmentTemplateVersionInputSchema,
    response: CreateEnvironmentTemplateVersionOutputSchema,
  },
)

export const postXAmzTargetAwsProton20200720CreateRepositoryHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.CreateRepository'),
  }),
  json: CreateRepositoryInputSchema,
  response: CreateRepositoryOutputSchema,
})

export const postXAmzTargetAwsProton20200720CreateServiceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.CreateService'),
  }),
  json: CreateServiceInputSchema,
  response: CreateServiceOutputSchema,
})

export const postXAmzTargetAwsProton20200720CreateServiceInstanceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.CreateServiceInstance'),
  }),
  json: CreateServiceInstanceInputSchema,
  response: CreateServiceInstanceOutputSchema,
})

export const postXAmzTargetAwsProton20200720CreateServiceSyncConfigHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.CreateServiceSyncConfig'),
  }),
  json: CreateServiceSyncConfigInputSchema,
  response: CreateServiceSyncConfigOutputSchema,
})

export const postXAmzTargetAwsProton20200720CreateServiceTemplateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.CreateServiceTemplate'),
  }),
  json: CreateServiceTemplateInputSchema,
  response: CreateServiceTemplateOutputSchema,
})

export const postXAmzTargetAwsProton20200720CreateServiceTemplateVersionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.CreateServiceTemplateVersion'),
  }),
  json: CreateServiceTemplateVersionInputSchema,
  response: CreateServiceTemplateVersionOutputSchema,
})

export const postXAmzTargetAwsProton20200720CreateTemplateSyncConfigHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.CreateTemplateSyncConfig'),
  }),
  json: CreateTemplateSyncConfigInputSchema,
  response: CreateTemplateSyncConfigOutputSchema,
})

export const postXAmzTargetAwsProton20200720DeleteComponentHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.DeleteComponent'),
  }),
  json: DeleteComponentInputSchema,
  response: DeleteComponentOutputSchema,
})

export const postXAmzTargetAwsProton20200720DeleteEnvironmentHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.DeleteEnvironment'),
  }),
  json: DeleteEnvironmentInputSchema,
  response: DeleteEnvironmentOutputSchema,
})

export const postXAmzTargetAwsProton20200720DeleteEnvironmentAccountConnectionHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AwsProton20200720.DeleteEnvironmentAccountConnection'),
    }),
    json: DeleteEnvironmentAccountConnectionInputSchema,
    response: DeleteEnvironmentAccountConnectionOutputSchema,
  })

export const postXAmzTargetAwsProton20200720DeleteEnvironmentTemplateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.DeleteEnvironmentTemplate'),
  }),
  json: DeleteEnvironmentTemplateInputSchema,
  response: DeleteEnvironmentTemplateOutputSchema,
})

export const postXAmzTargetAwsProton20200720DeleteEnvironmentTemplateVersionHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AwsProton20200720.DeleteEnvironmentTemplateVersion'),
    }),
    json: DeleteEnvironmentTemplateVersionInputSchema,
    response: DeleteEnvironmentTemplateVersionOutputSchema,
  },
)

export const postXAmzTargetAwsProton20200720DeleteRepositoryHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.DeleteRepository'),
  }),
  json: DeleteRepositoryInputSchema,
  response: DeleteRepositoryOutputSchema,
})

export const postXAmzTargetAwsProton20200720DeleteServiceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.DeleteService'),
  }),
  json: DeleteServiceInputSchema,
  response: DeleteServiceOutputSchema,
})

export const postXAmzTargetAwsProton20200720DeleteServiceSyncConfigHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.DeleteServiceSyncConfig'),
  }),
  json: DeleteServiceSyncConfigInputSchema,
  response: DeleteServiceSyncConfigOutputSchema,
})

export const postXAmzTargetAwsProton20200720DeleteServiceTemplateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.DeleteServiceTemplate'),
  }),
  json: DeleteServiceTemplateInputSchema,
  response: DeleteServiceTemplateOutputSchema,
})

export const postXAmzTargetAwsProton20200720DeleteServiceTemplateVersionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.DeleteServiceTemplateVersion'),
  }),
  json: DeleteServiceTemplateVersionInputSchema,
  response: DeleteServiceTemplateVersionOutputSchema,
})

export const postXAmzTargetAwsProton20200720DeleteTemplateSyncConfigHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.DeleteTemplateSyncConfig'),
  }),
  json: DeleteTemplateSyncConfigInputSchema,
  response: DeleteTemplateSyncConfigOutputSchema,
})

export const postXAmzTargetAwsProton20200720GetAccountSettingsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.GetAccountSettings'),
  }),
  json: GetAccountSettingsInputSchema,
  response: GetAccountSettingsOutputSchema,
})

export const postXAmzTargetAwsProton20200720GetComponentHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.GetComponent'),
  }),
  json: GetComponentInputSchema,
  response: GetComponentOutputSchema,
})

export const postXAmzTargetAwsProton20200720GetEnvironmentHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.GetEnvironment'),
  }),
  json: GetEnvironmentInputSchema,
  response: GetEnvironmentOutputSchema,
})

export const postXAmzTargetAwsProton20200720GetEnvironmentAccountConnectionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.GetEnvironmentAccountConnection'),
  }),
  json: GetEnvironmentAccountConnectionInputSchema,
  response: GetEnvironmentAccountConnectionOutputSchema,
})

export const postXAmzTargetAwsProton20200720GetEnvironmentTemplateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.GetEnvironmentTemplate'),
  }),
  json: GetEnvironmentTemplateInputSchema,
  response: GetEnvironmentTemplateOutputSchema,
})

export const postXAmzTargetAwsProton20200720GetEnvironmentTemplateVersionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.GetEnvironmentTemplateVersion'),
  }),
  json: GetEnvironmentTemplateVersionInputSchema,
  response: GetEnvironmentTemplateVersionOutputSchema,
})

export const postXAmzTargetAwsProton20200720GetRepositoryHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.GetRepository'),
  }),
  json: GetRepositoryInputSchema,
  response: GetRepositoryOutputSchema,
})

export const postXAmzTargetAwsProton20200720GetRepositorySyncStatusHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.GetRepositorySyncStatus'),
  }),
  json: GetRepositorySyncStatusInputSchema,
  response: GetRepositorySyncStatusOutputSchema,
})

export const postXAmzTargetAwsProton20200720GetResourcesSummaryHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.GetResourcesSummary'),
  }),
  json: GetResourcesSummaryInputSchema,
  response: GetResourcesSummaryOutputSchema,
})

export const postXAmzTargetAwsProton20200720GetServiceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.GetService'),
  }),
  json: GetServiceInputSchema,
  response: GetServiceOutputSchema,
})

export const postXAmzTargetAwsProton20200720GetServiceInstanceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.GetServiceInstance'),
  }),
  json: GetServiceInstanceInputSchema,
  response: GetServiceInstanceOutputSchema,
})

export const postXAmzTargetAwsProton20200720GetServiceInstanceSyncStatusHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.GetServiceInstanceSyncStatus'),
  }),
  json: GetServiceInstanceSyncStatusInputSchema,
  response: GetServiceInstanceSyncStatusOutputSchema,
})

export const postXAmzTargetAwsProton20200720GetServiceSyncBlockerSummaryHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.GetServiceSyncBlockerSummary'),
  }),
  json: GetServiceSyncBlockerSummaryInputSchema,
  response: GetServiceSyncBlockerSummaryOutputSchema,
})

export const postXAmzTargetAwsProton20200720GetServiceSyncConfigHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.GetServiceSyncConfig'),
  }),
  json: GetServiceSyncConfigInputSchema,
  response: GetServiceSyncConfigOutputSchema,
})

export const postXAmzTargetAwsProton20200720GetServiceTemplateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.GetServiceTemplate'),
  }),
  json: GetServiceTemplateInputSchema,
  response: GetServiceTemplateOutputSchema,
})

export const postXAmzTargetAwsProton20200720GetServiceTemplateVersionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.GetServiceTemplateVersion'),
  }),
  json: GetServiceTemplateVersionInputSchema,
  response: GetServiceTemplateVersionOutputSchema,
})

export const postXAmzTargetAwsProton20200720GetTemplateSyncConfigHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.GetTemplateSyncConfig'),
  }),
  json: GetTemplateSyncConfigInputSchema,
  response: GetTemplateSyncConfigOutputSchema,
})

export const postXAmzTargetAwsProton20200720GetTemplateSyncStatusHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.GetTemplateSyncStatus'),
  }),
  json: GetTemplateSyncStatusInputSchema,
  response: GetTemplateSyncStatusOutputSchema,
})

export const postXAmzTargetAwsProton20200720ListComponentOutputsHandler = defineHandler({
  query: v.partial(v.object({ nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.ListComponentOutputs'),
  }),
  json: ListComponentOutputsInputSchema,
  response: ListComponentOutputsOutputSchema,
})

export const postXAmzTargetAwsProton20200720ListComponentProvisionedResourcesHandler =
  defineHandler({
    query: v.partial(v.object({ nextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AwsProton20200720.ListComponentProvisionedResources'),
    }),
    json: ListComponentProvisionedResourcesInputSchema,
    response: ListComponentProvisionedResourcesOutputSchema,
  })

export const postXAmzTargetAwsProton20200720ListComponentsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.ListComponents'),
  }),
  json: ListComponentsInputSchema,
  response: ListComponentsOutputSchema,
})

export const postXAmzTargetAwsProton20200720ListEnvironmentAccountConnectionsHandler =
  defineHandler({
    query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AwsProton20200720.ListEnvironmentAccountConnections'),
    }),
    json: ListEnvironmentAccountConnectionsInputSchema,
    response: ListEnvironmentAccountConnectionsOutputSchema,
  })

export const postXAmzTargetAwsProton20200720ListEnvironmentOutputsHandler = defineHandler({
  query: v.partial(v.object({ nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.ListEnvironmentOutputs'),
  }),
  json: ListEnvironmentOutputsInputSchema,
  response: ListEnvironmentOutputsOutputSchema,
})

export const postXAmzTargetAwsProton20200720ListEnvironmentProvisionedResourcesHandler =
  defineHandler({
    query: v.partial(v.object({ nextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AwsProton20200720.ListEnvironmentProvisionedResources'),
    }),
    json: ListEnvironmentProvisionedResourcesInputSchema,
    response: ListEnvironmentProvisionedResourcesOutputSchema,
  })

export const postXAmzTargetAwsProton20200720ListEnvironmentTemplateVersionsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.ListEnvironmentTemplateVersions'),
  }),
  json: ListEnvironmentTemplateVersionsInputSchema,
  response: ListEnvironmentTemplateVersionsOutputSchema,
})

export const postXAmzTargetAwsProton20200720ListEnvironmentTemplatesHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.ListEnvironmentTemplates'),
  }),
  json: ListEnvironmentTemplatesInputSchema,
  response: ListEnvironmentTemplatesOutputSchema,
})

export const postXAmzTargetAwsProton20200720ListEnvironmentsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.ListEnvironments'),
  }),
  json: ListEnvironmentsInputSchema,
  response: ListEnvironmentsOutputSchema,
})

export const postXAmzTargetAwsProton20200720ListRepositoriesHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.ListRepositories'),
  }),
  json: ListRepositoriesInputSchema,
  response: ListRepositoriesOutputSchema,
})

export const postXAmzTargetAwsProton20200720ListRepositorySyncDefinitionsHandler = defineHandler({
  query: v.partial(v.object({ nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.ListRepositorySyncDefinitions'),
  }),
  json: ListRepositorySyncDefinitionsInputSchema,
  response: ListRepositorySyncDefinitionsOutputSchema,
})

export const postXAmzTargetAwsProton20200720ListServiceInstanceOutputsHandler = defineHandler({
  query: v.partial(v.object({ nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.ListServiceInstanceOutputs'),
  }),
  json: ListServiceInstanceOutputsInputSchema,
  response: ListServiceInstanceOutputsOutputSchema,
})

export const postXAmzTargetAwsProton20200720ListServiceInstanceProvisionedResourcesHandler =
  defineHandler({
    query: v.partial(v.object({ nextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AwsProton20200720.ListServiceInstanceProvisionedResources'),
    }),
    json: ListServiceInstanceProvisionedResourcesInputSchema,
    response: ListServiceInstanceProvisionedResourcesOutputSchema,
  })

export const postXAmzTargetAwsProton20200720ListServiceInstancesHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.ListServiceInstances'),
  }),
  json: ListServiceInstancesInputSchema,
  response: ListServiceInstancesOutputSchema,
})

export const postXAmzTargetAwsProton20200720ListServicePipelineOutputsHandler = defineHandler({
  query: v.partial(v.object({ nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.ListServicePipelineOutputs'),
  }),
  json: ListServicePipelineOutputsInputSchema,
  response: ListServicePipelineOutputsOutputSchema,
})

export const postXAmzTargetAwsProton20200720ListServicePipelineProvisionedResourcesHandler =
  defineHandler({
    query: v.partial(v.object({ nextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AwsProton20200720.ListServicePipelineProvisionedResources'),
    }),
    json: ListServicePipelineProvisionedResourcesInputSchema,
    response: ListServicePipelineProvisionedResourcesOutputSchema,
  })

export const postXAmzTargetAwsProton20200720ListServiceTemplateVersionsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.ListServiceTemplateVersions'),
  }),
  json: ListServiceTemplateVersionsInputSchema,
  response: ListServiceTemplateVersionsOutputSchema,
})

export const postXAmzTargetAwsProton20200720ListServiceTemplatesHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.ListServiceTemplates'),
  }),
  json: ListServiceTemplatesInputSchema,
  response: ListServiceTemplatesOutputSchema,
})

export const postXAmzTargetAwsProton20200720ListServicesHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.ListServices'),
  }),
  json: ListServicesInputSchema,
  response: ListServicesOutputSchema,
})

export const postXAmzTargetAwsProton20200720ListTagsForResourceHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.ListTagsForResource'),
  }),
  json: ListTagsForResourceInputSchema,
  response: ListTagsForResourceOutputSchema,
})

export const postXAmzTargetAwsProton20200720NotifyResourceDeploymentStatusChangeHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AwsProton20200720.NotifyResourceDeploymentStatusChange'),
    }),
    json: NotifyResourceDeploymentStatusChangeInputSchema,
    response: NotifyResourceDeploymentStatusChangeOutputSchema,
  })

export const postXAmzTargetAwsProton20200720RejectEnvironmentAccountConnectionHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AwsProton20200720.RejectEnvironmentAccountConnection'),
    }),
    json: RejectEnvironmentAccountConnectionInputSchema,
    response: RejectEnvironmentAccountConnectionOutputSchema,
  })

export const postXAmzTargetAwsProton20200720TagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.TagResource'),
  }),
  json: TagResourceInputSchema,
  response: TagResourceOutputSchema,
})

export const postXAmzTargetAwsProton20200720UntagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.UntagResource'),
  }),
  json: UntagResourceInputSchema,
  response: UntagResourceOutputSchema,
})

export const postXAmzTargetAwsProton20200720UpdateAccountSettingsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.UpdateAccountSettings'),
  }),
  json: UpdateAccountSettingsInputSchema,
  response: UpdateAccountSettingsOutputSchema,
})

export const postXAmzTargetAwsProton20200720UpdateComponentHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.UpdateComponent'),
  }),
  json: UpdateComponentInputSchema,
  response: UpdateComponentOutputSchema,
})

export const postXAmzTargetAwsProton20200720UpdateEnvironmentHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.UpdateEnvironment'),
  }),
  json: UpdateEnvironmentInputSchema,
  response: UpdateEnvironmentOutputSchema,
})

export const postXAmzTargetAwsProton20200720UpdateEnvironmentAccountConnectionHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AwsProton20200720.UpdateEnvironmentAccountConnection'),
    }),
    json: UpdateEnvironmentAccountConnectionInputSchema,
    response: UpdateEnvironmentAccountConnectionOutputSchema,
  })

export const postXAmzTargetAwsProton20200720UpdateEnvironmentTemplateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.UpdateEnvironmentTemplate'),
  }),
  json: UpdateEnvironmentTemplateInputSchema,
  response: UpdateEnvironmentTemplateOutputSchema,
})

export const postXAmzTargetAwsProton20200720UpdateEnvironmentTemplateVersionHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AwsProton20200720.UpdateEnvironmentTemplateVersion'),
    }),
    json: UpdateEnvironmentTemplateVersionInputSchema,
    response: UpdateEnvironmentTemplateVersionOutputSchema,
  },
)

export const postXAmzTargetAwsProton20200720UpdateServiceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.UpdateService'),
  }),
  json: UpdateServiceInputSchema,
  response: UpdateServiceOutputSchema,
})

export const postXAmzTargetAwsProton20200720UpdateServiceInstanceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.UpdateServiceInstance'),
  }),
  json: UpdateServiceInstanceInputSchema,
  response: UpdateServiceInstanceOutputSchema,
})

export const postXAmzTargetAwsProton20200720UpdateServicePipelineHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.UpdateServicePipeline'),
  }),
  json: UpdateServicePipelineInputSchema,
  response: UpdateServicePipelineOutputSchema,
})

export const postXAmzTargetAwsProton20200720UpdateServiceSyncBlockerHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.UpdateServiceSyncBlocker'),
  }),
  json: UpdateServiceSyncBlockerInputSchema,
  response: UpdateServiceSyncBlockerOutputSchema,
})

export const postXAmzTargetAwsProton20200720UpdateServiceSyncConfigHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.UpdateServiceSyncConfig'),
  }),
  json: UpdateServiceSyncConfigInputSchema,
  response: UpdateServiceSyncConfigOutputSchema,
})

export const postXAmzTargetAwsProton20200720UpdateServiceTemplateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.UpdateServiceTemplate'),
  }),
  json: UpdateServiceTemplateInputSchema,
  response: UpdateServiceTemplateOutputSchema,
})

export const postXAmzTargetAwsProton20200720UpdateServiceTemplateVersionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.UpdateServiceTemplateVersion'),
  }),
  json: UpdateServiceTemplateVersionInputSchema,
  response: UpdateServiceTemplateVersionOutputSchema,
})

export const postXAmzTargetAwsProton20200720UpdateTemplateSyncConfigHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AwsProton20200720.UpdateTemplateSyncConfig'),
  }),
  json: UpdateTemplateSyncConfigInputSchema,
  response: UpdateTemplateSyncConfigOutputSchema,
})
