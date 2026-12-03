import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const EnvironmentAccountConnectionArnSchema = z.string()

export type EnvironmentAccountConnectionArn = z.infer<typeof EnvironmentAccountConnectionArnSchema>

export const RoleArnSchema = z
  .string()
  .regex(
    /^arn:(aws|aws-cn|aws-us-gov):iam::\d{12}:role\/([\w+=,.@-]{1,512}[\/:])*([\w+=,.@-]{1,64})$/,
  )
  .min(1)
  .max(2048)

export type RoleArn = z.infer<typeof RoleArnSchema>

export const AwsAccountIdSchema = z.string().regex(/^\d{12}$/)

export type AwsAccountId = z.infer<typeof AwsAccountIdSchema>

export const ResourceNameSchema = z
  .string()
  .regex(/^[0-9A-Za-z]+[0-9A-Za-z_\-]*$/)
  .min(1)
  .max(100)

export type ResourceName = z.infer<typeof ResourceNameSchema>

export const EnvironmentAccountConnectionIdSchema = z
  .string()
  .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)

export type EnvironmentAccountConnectionId = z.infer<typeof EnvironmentAccountConnectionIdSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const ArnSchema = z
  .string()
  .regex(
    /^arn:(aws|aws-cn|aws-us-gov):[a-zA-Z0-9-]+:[a-zA-Z0-9-]*:\d{12}:([\w+=,.@-]+[\/:])*[\w+=,.@-]+$/,
  )
  .min(1)
  .max(200)

export type Arn = z.infer<typeof ArnSchema>

export const EnvironmentAccountConnectionStatusSchema = z.enum(['PENDING', 'CONNECTED', 'REJECTED'])

export type EnvironmentAccountConnectionStatus = z.infer<
  typeof EnvironmentAccountConnectionStatusSchema
>

export const EnvironmentAccountConnectionSchema = z
  .object({
    arn: z.intersection(
      EnvironmentAccountConnectionArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the environment account connection.',
        }),
    ),
    codebuildRoleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of an IAM service role in the environment account. Proton uses this role to provision infrastructure resources using CodeBuild-based provisioning in the associated environment account.',
          }),
      )
      .exactOptional(),
    componentRoleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the IAM service role that Proton uses when provisioning directly defined components in the associated environment account. It determines the scope of infrastructure that a component can provision in the account.</p> <p>The environment account connection must have a <code>componentRoleArn</code> to allow directly defined components to be associated with any environments running in the account.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    environmentAccountId: z.intersection(
      AwsAccountIdSchema,
      z
        .any()
        .meta({
          description:
            "The environment account that's connected to the environment account connection.",
        }),
    ),
    environmentName: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "The name of the environment that's associated with the environment account connection.",
        }),
    ),
    id: z.intersection(
      EnvironmentAccountConnectionIdSchema,
      z.any().meta({ description: 'The ID of the environment account connection.' }),
    ),
    lastModifiedAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The time when the environment account connection was last modified.',
        }),
    ),
    managementAccountId: z.intersection(
      AwsAccountIdSchema,
      z
        .any()
        .meta({
          description:
            "The ID of the management account that's connected to the environment account connection.",
        }),
    ),
    requestedAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The time when the environment account connection request was made.',
        }),
    ),
    roleArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            "The IAM service role that's associated with the environment account connection.",
        }),
    ),
    status: z.intersection(
      EnvironmentAccountConnectionStatusSchema,
      z.any().meta({ description: 'The status of the environment account connection.' }),
    ),
  })
  .meta({ description: 'Detailed data of an Proton environment account connection resource.' })

export type EnvironmentAccountConnection = z.infer<typeof EnvironmentAccountConnectionSchema>

export const AcceptEnvironmentAccountConnectionOutputSchema = z.object({
  environmentAccountConnection: z.intersection(
    EnvironmentAccountConnectionSchema,
    z
      .any()
      .meta({ description: "The environment account connection data that's returned by Proton." }),
  ),
})

export type AcceptEnvironmentAccountConnectionOutput = z.infer<
  typeof AcceptEnvironmentAccountConnectionOutputSchema
>

export const AcceptEnvironmentAccountConnectionInputSchema = z.object({
  id: z.intersection(
    EnvironmentAccountConnectionIdSchema,
    z.any().meta({ description: 'The ID of the environment account connection.' }),
  ),
})

export type AcceptEnvironmentAccountConnectionInput = z.infer<
  typeof AcceptEnvironmentAccountConnectionInputSchema
>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const ComponentArnSchema = z.string()

export type ComponentArn = z.infer<typeof ComponentArnSchema>

export const DeploymentStatusSchema = z.enum([
  'IN_PROGRESS',
  'FAILED',
  'SUCCEEDED',
  'DELETE_IN_PROGRESS',
  'DELETE_FAILED',
  'DELETE_COMPLETE',
  'CANCELLING',
  'CANCELLED',
])

export type DeploymentStatus = z.infer<typeof DeploymentStatusSchema>

export const StatusMessageSchema = z.string()

export type StatusMessage = z.infer<typeof StatusMessageSchema>

export const DescriptionSchema = z.string().min(0).max(500)

export type Description = z.infer<typeof DescriptionSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const SpecContentsSchema = z.string().min(1).max(51200)

export type SpecContents = z.infer<typeof SpecContentsSchema>

export const ComponentSchema = z
  .object({
    arn: z.intersection(
      ComponentArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the component.' }),
    ),
    createdAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the component was created.' }),
    ),
    deploymentStatus: z.intersection(
      DeploymentStatusSchema,
      z.any().meta({ description: 'The component deployment status.' }),
    ),
    deploymentStatusMessage: z
      .intersection(
        StatusMessageSchema,
        z
          .any()
          .meta({ description: 'The message associated with the component deployment status.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A description of the component.' }),
      )
      .exactOptional(),
    environmentName: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the Proton environment that this component is associated with.',
        }),
    ),
    lastClientRequestToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The last token the client requested.' }),
      )
      .exactOptional(),
    lastDeploymentAttemptedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The time when a deployment of the component was last attempted.' }),
      )
      .exactOptional(),
    lastDeploymentSucceededAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The time when the component was last deployed successfully.' }),
      )
      .exactOptional(),
    lastModifiedAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the component was last modified.' }),
    ),
    name: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the component.' }),
    ),
    serviceInstanceName: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the service instance that this component is attached to. Provided when a component is attached to a service instance.',
          }),
      )
      .exactOptional(),
    serviceName: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the service that <code>serviceInstanceName</code> is associated with. Provided when a component is attached to a service instance.',
          }),
      )
      .exactOptional(),
    serviceSpec: z
      .intersection(
        SpecContentsSchema,
        z
          .any()
          .meta({
            description:
              'The service spec that the component uses to access service inputs. Provided when a component is attached to a service instance.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Detailed data of an Proton component resource.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
  })

export type Component = z.infer<typeof ComponentSchema>

export const CancelComponentDeploymentOutputSchema = z.object({
  component: z.intersection(
    ComponentSchema,
    z
      .any()
      .meta({
        description:
          'The detailed data of the component with the deployment that is being canceled.',
      }),
  ),
})

export type CancelComponentDeploymentOutput = z.infer<typeof CancelComponentDeploymentOutputSchema>

export const CancelComponentDeploymentInputSchema = z.object({
  componentName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the component with the deployment to cancel.' }),
  ),
})

export type CancelComponentDeploymentInput = z.infer<typeof CancelComponentDeploymentInputSchema>

export const EnvironmentArnSchema = z.string()

export type EnvironmentArn = z.infer<typeof EnvironmentArnSchema>

export const ProvisioningSchema = z.literal('CUSTOMER_MANAGED')

export type Provisioning = z.infer<typeof ProvisioningSchema>

export const RepositoryArnSchema = z.string()

export type RepositoryArn = z.infer<typeof RepositoryArnSchema>

export const GitBranchNameSchema = z.string().min(1).max(200)

export type GitBranchName = z.infer<typeof GitBranchNameSchema>

export const RepositoryNameSchema = z
  .string()
  .regex(/[A-Za-z0-9_.-].*\/[A-Za-z0-9_.-].*/)
  .min(1)
  .max(100)

export type RepositoryName = z.infer<typeof RepositoryNameSchema>

export const RepositoryProviderSchema = z.enum(['GITHUB', 'GITHUB_ENTERPRISE', 'BITBUCKET'])

export type RepositoryProvider = z.infer<typeof RepositoryProviderSchema>

export const RepositoryBranchSchema = z
  .object({
    arn: z.intersection(
      RepositoryArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the linked repository.' }),
    ),
    branch: z.intersection(
      GitBranchNameSchema,
      z.any().meta({ description: 'The repository branch.' }),
    ),
    name: z.intersection(
      RepositoryNameSchema,
      z.any().meta({ description: 'The repository name.' }),
    ),
    provider: z.intersection(
      RepositoryProviderSchema,
      z.any().meta({ description: 'The repository provider.' }),
    ),
  })
  .meta({ description: 'Detail data for a linked repository branch.' })

export type RepositoryBranch = z.infer<typeof RepositoryBranchSchema>

export const TemplateVersionPartSchema = z
  .string()
  .regex(/^(0|([1-9]{1}\d*))$/)
  .min(1)
  .max(20)

export type TemplateVersionPart = z.infer<typeof TemplateVersionPartSchema>

export const EnvironmentSchema = z
  .object({
    arn: z.intersection(
      EnvironmentArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the environment.' }),
    ),
    codebuildRoleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the IAM service role that allows Proton to provision infrastructure using CodeBuild-based provisioning on your behalf.',
          }),
      )
      .exactOptional(),
    componentRoleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the IAM service role that Proton uses when provisioning directly defined components in this environment. It determines the scope of infrastructure that a component can provision.</p> <p>The environment must have a <code>componentRoleArn</code> to allow directly defined components to be associated with the environment.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    createdAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the environment was created.' }),
    ),
    deploymentStatus: z.intersection(
      DeploymentStatusSchema,
      z.any().meta({ description: 'The environment deployment status.' }),
    ),
    deploymentStatusMessage: z
      .intersection(
        StatusMessageSchema,
        z.any().meta({ description: 'An environment deployment status message.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the environment.' }),
      )
      .exactOptional(),
    environmentAccountConnectionId: z
      .intersection(
        EnvironmentAccountConnectionIdSchema,
        z
          .any()
          .meta({
            description:
              "The ID of the environment account connection that's used to provision infrastructure resources in an environment account.",
          }),
      )
      .exactOptional(),
    environmentAccountId: z
      .intersection(
        AwsAccountIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the environment account that the environment infrastructure resources are provisioned in.',
          }),
      )
      .exactOptional(),
    lastDeploymentAttemptedAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'The time when a deployment of the environment was last attempted.' }),
    ),
    lastDeploymentSucceededAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'The time when the environment was last deployed successfully.' }),
    ),
    name: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the environment.' }),
    ),
    protonServiceRoleArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Proton service role that allows Proton to make calls to other services on your behalf.',
          }),
      )
      .exactOptional(),
    provisioning: z
      .intersection(
        ProvisioningSchema,
        z
          .any()
          .meta({
            description:
              'When included, indicates that the environment template is for customer provisioned and managed infrastructure.',
          }),
      )
      .exactOptional(),
    provisioningRepository: z
      .intersection(
        RepositoryBranchSchema,
        z
          .any()
          .meta({
            description:
              'The linked repository that you use to host your rendered infrastructure templates for self-managed provisioning. A linked repository is a repository that has been registered with Proton. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/APIReference/API_CreateRepository.html">CreateRepository</a>.',
          }),
      )
      .exactOptional(),
    spec: z
      .intersection(SpecContentsSchema, z.any().meta({ description: 'The environment spec.' }))
      .exactOptional(),
    templateMajorVersion: z.intersection(
      TemplateVersionPartSchema,
      z.any().meta({ description: 'The major version of the environment template.' }),
    ),
    templateMinorVersion: z.intersection(
      TemplateVersionPartSchema,
      z.any().meta({ description: 'The minor version of the environment template.' }),
    ),
    templateName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the environment template.' }),
    ),
  })
  .meta({
    description:
      'Detailed data of an Proton environment resource. An Proton environment is a set of resources shared across Proton services.',
  })

export type Environment = z.infer<typeof EnvironmentSchema>

export const CancelEnvironmentDeploymentOutputSchema = z.object({
  environment: z.intersection(
    EnvironmentSchema,
    z.any().meta({ description: "The environment summary data that's returned by Proton." }),
  ),
})

export type CancelEnvironmentDeploymentOutput = z.infer<
  typeof CancelEnvironmentDeploymentOutputSchema
>

export const CancelEnvironmentDeploymentInputSchema = z.object({
  environmentName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the environment with the deployment to cancel.' }),
  ),
})

export type CancelEnvironmentDeploymentInput = z.infer<
  typeof CancelEnvironmentDeploymentInputSchema
>

export const ServiceInstanceArnSchema = z.string()

export type ServiceInstanceArn = z.infer<typeof ServiceInstanceArnSchema>

export const ServiceInstanceSchema = z
  .object({
    arn: z.intersection(
      ServiceInstanceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the service instance.' }),
    ),
    createdAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the service instance was created.' }),
    ),
    deploymentStatus: z.intersection(
      DeploymentStatusSchema,
      z.any().meta({ description: 'The service instance deployment status.' }),
    ),
    deploymentStatusMessage: z
      .intersection(
        StatusMessageSchema,
        z
          .any()
          .meta({
            description: 'The message associated with the service instance deployment status.',
          }),
      )
      .exactOptional(),
    environmentName: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the environment that the service instance was deployed into.',
        }),
    ),
    lastClientRequestToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The last client request token received.' }),
      )
      .exactOptional(),
    lastDeploymentAttemptedAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The time when a deployment of the service instance was last attempted.',
        }),
    ),
    lastDeploymentSucceededAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The time when the service instance was last deployed successfully.',
        }),
    ),
    name: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the service instance.' }),
    ),
    serviceName: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({ description: 'The name of the service that the service instance belongs to.' }),
    ),
    spec: z
      .intersection(
        SpecContentsSchema,
        z
          .any()
          .meta({ description: 'The service spec that was used to create the service instance.' }),
      )
      .exactOptional(),
    templateMajorVersion: z.intersection(
      TemplateVersionPartSchema,
      z
        .any()
        .meta({
          description:
            'The major version of the service template that was used to create the service instance.',
        }),
    ),
    templateMinorVersion: z.intersection(
      TemplateVersionPartSchema,
      z
        .any()
        .meta({
          description:
            'The minor version of the service template that was used to create the service instance.',
        }),
    ),
    templateName: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the service template that was used to create the service instance.',
        }),
    ),
  })
  .meta({ description: 'Detailed data of an Proton service instance resource.' })

export type ServiceInstance = z.infer<typeof ServiceInstanceSchema>

export const CancelServiceInstanceDeploymentOutputSchema = z.object({
  serviceInstance: z.intersection(
    ServiceInstanceSchema,
    z.any().meta({ description: "The service instance summary data that's returned by Proton." }),
  ),
})

export type CancelServiceInstanceDeploymentOutput = z.infer<
  typeof CancelServiceInstanceDeploymentOutputSchema
>

export const CancelServiceInstanceDeploymentInputSchema = z.object({
  serviceInstanceName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({ description: 'The name of the service instance with the deployment to cancel.' }),
  ),
  serviceName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description: 'The name of the service with the service instance deployment to cancel.',
      }),
  ),
})

export type CancelServiceInstanceDeploymentInput = z.infer<
  typeof CancelServiceInstanceDeploymentInputSchema
>

export const ServicePipelineSchema = z
  .object({
    arn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the service pipeline.' }),
    ),
    createdAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the service pipeline was created.' }),
    ),
    deploymentStatus: z.intersection(
      DeploymentStatusSchema,
      z.any().meta({ description: 'The deployment status of the service pipeline.' }),
    ),
    deploymentStatusMessage: z
      .intersection(
        StatusMessageSchema,
        z.any().meta({ description: 'A service pipeline deployment status message.' }),
      )
      .exactOptional(),
    lastDeploymentAttemptedAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The time when a deployment of the service pipeline was last attempted.',
        }),
    ),
    lastDeploymentSucceededAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The time when the service pipeline was last deployed successfully.',
        }),
    ),
    spec: z
      .intersection(
        SpecContentsSchema,
        z
          .any()
          .meta({ description: 'The service spec that was used to create the service pipeline.' }),
      )
      .exactOptional(),
    templateMajorVersion: z.intersection(
      TemplateVersionPartSchema,
      z
        .any()
        .meta({
          description:
            'The major version of the service template that was used to create the service pipeline.',
        }),
    ),
    templateMinorVersion: z.intersection(
      TemplateVersionPartSchema,
      z
        .any()
        .meta({
          description:
            'The minor version of the service template that was used to create the service pipeline.',
        }),
    ),
    templateName: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the service template that was used to create the service pipeline.',
        }),
    ),
  })
  .meta({ description: 'Detailed data of an Proton service instance pipeline resource.' })

export type ServicePipeline = z.infer<typeof ServicePipelineSchema>

export const CancelServicePipelineDeploymentOutputSchema = z.object({
  pipeline: z.intersection(
    ServicePipelineSchema,
    z.any().meta({ description: "The service pipeline detail data that's returned by Proton." }),
  ),
})

export type CancelServicePipelineDeploymentOutput = z.infer<
  typeof CancelServicePipelineDeploymentOutputSchema
>

export const CancelServicePipelineDeploymentInputSchema = z.object({
  serviceName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description: 'The name of the service with the service pipeline deployment to cancel.',
      }),
  ),
})

export type CancelServicePipelineDeploymentInput = z.infer<
  typeof CancelServicePipelineDeploymentInputSchema
>

export const CreateComponentOutputSchema = z.object({
  component: z.intersection(
    ComponentSchema,
    z.any().meta({ description: 'The detailed data of the created component.' }),
  ),
})

export type CreateComponentOutput = z.infer<typeof CreateComponentOutputSchema>

export const ClientTokenSchema = z
  .string()
  .regex(/^[!-~]*$/)
  .min(0)
  .max(64)

export type ClientToken = z.infer<typeof ClientTokenSchema>

export const TemplateManifestContentsSchema = z.string().min(1).max(1024)

export type TemplateManifestContents = z.infer<typeof TemplateManifestContentsSchema>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(0).max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    key: z.intersection(
      TagKeySchema,
      z.any().meta({ description: 'The key of the resource tag.' }),
    ),
    value: z.intersection(
      TagValueSchema,
      z.any().meta({ description: 'The value of the resource tag.' }),
    ),
  })
  .meta({ description: 'A description of a resource tag.' })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).min(0).max(50)

export type TagList = z.infer<typeof TagListSchema>

export const TemplateFileContentsSchema = z.string().min(1).max(51200)

export type TemplateFileContents = z.infer<typeof TemplateFileContentsSchema>

export const CreateComponentInputSchema = z.object({
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z.any().meta({ description: 'The client token for the created component.' }),
    )
    .exactOptional(),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'An optional customer-provided description of the component.' }),
    )
    .exactOptional(),
  environmentName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "The name of the Proton environment that you want to associate this component with. You must specify this when you don't specify <code>serviceInstanceName</code> and <code>serviceName</code>.",
        }),
    )
    .exactOptional(),
  manifest: z.intersection(
    TemplateManifestContentsSchema,
    z
      .any()
      .meta({
        description:
          'A path to a manifest file that lists the Infrastructure as Code (IaC) file, template language, and rendering engine for infrastructure that a custom component provisions.',
      }),
  ),
  name: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The customer-provided name of the component.' }),
  ),
  serviceInstanceName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "The name of the service instance that you want to attach this component to. If you don't specify this, the component isn't attached to any service instance. Specify both <code>serviceInstanceName</code> and <code>serviceName</code> or neither of them.",
        }),
    )
    .exactOptional(),
  serviceName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "The name of the service that <code>serviceInstanceName</code> is associated with. If you don't specify this, the component isn't attached to any service instance. Specify both <code>serviceInstanceName</code> and <code>serviceName</code> or neither of them.",
        }),
    )
    .exactOptional(),
  serviceSpec: z
    .intersection(
      SpecContentsSchema,
      z
        .any()
        .meta({
          description:
            'The service spec that you want the component to use to access service inputs. Set this only when you attach the component to a service instance.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            '<p>An optional list of metadata items that you can associate with the Proton component. A tag is a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  templateFile: z.intersection(
    TemplateFileContentsSchema,
    z
      .any()
      .meta({
        description:
          '<p>A path to the Infrastructure as Code (IaC) file describing infrastructure that a custom component provisions.</p> <note> <p>Components support a single IaC file, even if you use Terraform as your template language.</p> </note>',
      }),
  ),
})

export type CreateComponentInput = z.infer<typeof CreateComponentInputSchema>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const CreateEnvironmentOutputSchema = z.object({
  environment: z.intersection(
    EnvironmentSchema,
    z.any().meta({ description: "The environment detail data that's returned by Proton." }),
  ),
})

export type CreateEnvironmentOutput = z.infer<typeof CreateEnvironmentOutputSchema>

export const RepositoryBranchInputSchema = z
  .object({
    branch: z.intersection(
      GitBranchNameSchema,
      z.any().meta({ description: 'The repository branch.' }),
    ),
    name: z.intersection(
      RepositoryNameSchema,
      z.any().meta({ description: 'The repository name.' }),
    ),
    provider: z.intersection(
      RepositoryProviderSchema,
      z.any().meta({ description: 'The repository provider.' }),
    ),
  })
  .meta({ description: 'Detail input data for a linked repository branch.' })

export type RepositoryBranchInput = z.infer<typeof RepositoryBranchInputSchema>

export const CreateEnvironmentInputSchema = z.object({
  codebuildRoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the IAM service role that allows Proton to provision infrastructure using CodeBuild-based provisioning on your behalf.</p> <p>To use CodeBuild-based provisioning for the environment or for any service instance running in the environment, specify either the <code>environmentAccountConnectionId</code> or <code>codebuildRoleArn</code> parameter.</p>',
        }),
    )
    .exactOptional(),
  componentRoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the IAM service role that Proton uses when provisioning directly defined components in this environment. It determines the scope of infrastructure that a component can provision.</p> <p>You must specify <code>componentRoleArn</code> to allow directly defined components to be associated with this environment.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  description: z
    .intersection(
      DescriptionSchema,
      z
        .any()
        .meta({
          description: "A description of the environment that's being created and deployed.",
        }),
    )
    .exactOptional(),
  environmentAccountConnectionId: z
    .intersection(
      EnvironmentAccountConnectionIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ID of the environment account connection that you provide if you\'re provisioning your environment infrastructure resources to an environment account. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-env-account-connections.html">Environment account connections</a> in the <i>Proton User guide</i>.</p> <p>To use Amazon Web Services-managed provisioning for the environment, specify either the <code>environmentAccountConnectionId</code> or <code>protonServiceRoleArn</code> parameter and omit the <code>provisioningRepository</code> parameter.</p>',
        }),
    )
    .exactOptional(),
  name: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the environment.' }),
  ),
  protonServiceRoleArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the Proton service role that allows Proton to make calls to other services on your behalf.</p> <p>To use Amazon Web Services-managed provisioning for the environment, specify either the <code>environmentAccountConnectionId</code> or <code>protonServiceRoleArn</code> parameter and omit the <code>provisioningRepository</code> parameter.</p>',
        }),
    )
    .exactOptional(),
  provisioningRepository: z
    .intersection(
      RepositoryBranchInputSchema,
      z
        .any()
        .meta({
          description:
            '<p>The linked repository that you use to host your rendered infrastructure templates for self-managed provisioning. A linked repository is a repository that has been registered with Proton. For more information, see <a>CreateRepository</a>.</p> <p>To use self-managed provisioning for the environment, specify this parameter and omit the <code>environmentAccountConnectionId</code> and <code>protonServiceRoleArn</code> parameters.</p>',
        }),
    )
    .exactOptional(),
  spec: z.intersection(
    SpecContentsSchema,
    z
      .any()
      .meta({
        description:
          'A YAML formatted string that provides inputs as defined in the environment template bundle schema file. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-environments.html">Environments</a> in the <i>Proton User Guide</i>.',
      }),
  ),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            '<p>An optional list of metadata items that you can associate with the Proton environment. A tag is a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  templateMajorVersion: z.intersection(
    TemplateVersionPartSchema,
    z.any().meta({ description: 'The major version of the environment template.' }),
  ),
  templateMinorVersion: z
    .intersection(
      TemplateVersionPartSchema,
      z.any().meta({ description: 'The minor version of the environment template.' }),
    )
    .exactOptional(),
  templateName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the environment template. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-templates.html">Environment Templates</a> in the <i>Proton User Guide</i>.',
      }),
  ),
})

export type CreateEnvironmentInput = z.infer<typeof CreateEnvironmentInputSchema>

export const CreateEnvironmentAccountConnectionOutputSchema = z.object({
  environmentAccountConnection: z.intersection(
    EnvironmentAccountConnectionSchema,
    z
      .any()
      .meta({
        description: "The environment account connection detail data that's returned by Proton.",
      }),
  ),
})

export type CreateEnvironmentAccountConnectionOutput = z.infer<
  typeof CreateEnvironmentAccountConnectionOutputSchema
>

export const CreateEnvironmentAccountConnectionInputSchema = z.object({
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            'When included, if two identical requests are made with the same client token, Proton returns the environment account connection that the first request created.',
        }),
    )
    .exactOptional(),
  codebuildRoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of an IAM service role in the environment account. Proton uses this role to provision infrastructure resources using CodeBuild-based provisioning in the associated environment account.',
        }),
    )
    .exactOptional(),
  componentRoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the IAM service role that Proton uses when provisioning directly defined components in the associated environment account. It determines the scope of infrastructure that a component can provision in the account.</p> <p>You must specify <code>componentRoleArn</code> to allow directly defined components to be associated with any environments running in this account.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  environmentName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          "The name of the Proton environment that's created in the associated management account.",
      }),
  ),
  managementAccountId: z.intersection(
    AwsAccountIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the management account that accepts or rejects the environment account connection. You create and manage the Proton environment in this account. If the management account accepts the environment account connection, Proton can use the associated IAM role to provision environment infrastructure resources in the associated environment account.',
      }),
  ),
  roleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            "The Amazon Resource Name (ARN) of the IAM service role that's created in the environment account. Proton uses this role to provision infrastructure resources in the associated environment account.",
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            '<p>An optional list of metadata items that you can associate with the Proton environment account connection. A tag is a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateEnvironmentAccountConnectionInput = z.infer<
  typeof CreateEnvironmentAccountConnectionInputSchema
>

export const EnvironmentTemplateArnSchema = z.string()

export type EnvironmentTemplateArn = z.infer<typeof EnvironmentTemplateArnSchema>

export const DisplayNameSchema = z.string().min(1).max(100)

export type DisplayName = z.infer<typeof DisplayNameSchema>

export const FullTemplateVersionNumberSchema = z
  .string()
  .regex(/^(0|([1-9]{1}\d*)).(0|([1-9]{1}\d*))$/)
  .min(1)
  .max(10)

export type FullTemplateVersionNumber = z.infer<typeof FullTemplateVersionNumberSchema>

export const EnvironmentTemplateSchema = z
  .object({
    arn: z.intersection(
      EnvironmentTemplateArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the environment template.' }),
    ),
    createdAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the environment template was created.' }),
    ),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A description of the environment template.' }),
      )
      .exactOptional(),
    displayName: z
      .intersection(
        DisplayNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the environment template as displayed in the developer interface.',
          }),
      )
      .exactOptional(),
    encryptionKey: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description: 'The customer provided encryption key for the environment template.',
          }),
      )
      .exactOptional(),
    lastModifiedAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the environment template was last modified.' }),
    ),
    name: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the environment template.' }),
    ),
    provisioning: z
      .intersection(
        ProvisioningSchema,
        z
          .any()
          .meta({
            description:
              'When included, indicates that the environment template is for customer provisioned and managed infrastructure.',
          }),
      )
      .exactOptional(),
    recommendedVersion: z
      .intersection(
        FullTemplateVersionNumberSchema,
        z
          .any()
          .meta({ description: 'The ID of the recommended version of the environment template.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The environment template data.' })

export type EnvironmentTemplate = z.infer<typeof EnvironmentTemplateSchema>

export const CreateEnvironmentTemplateOutputSchema = z.object({
  environmentTemplate: z.intersection(
    EnvironmentTemplateSchema,
    z
      .any()
      .meta({ description: "The environment template detail data that's returned by Proton." }),
  ),
})

export type CreateEnvironmentTemplateOutput = z.infer<typeof CreateEnvironmentTemplateOutputSchema>

export const CreateEnvironmentTemplateInputSchema = z.object({
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of the environment template.' }),
    )
    .exactOptional(),
  displayName: z
    .intersection(
      DisplayNameSchema,
      z
        .any()
        .meta({
          description: 'The environment template name as displayed in the developer interface.',
        }),
    )
    .exactOptional(),
  encryptionKey: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description: 'A customer provided encryption key that Proton uses to encrypt data.',
        }),
    )
    .exactOptional(),
  name: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the environment template.' }),
  ),
  provisioning: z
    .intersection(
      ProvisioningSchema,
      z
        .any()
        .meta({
          description:
            'When included, indicates that the environment template is for customer provisioned and managed infrastructure.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            '<p>An optional list of metadata items that you can associate with the Proton environment template. A tag is a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateEnvironmentTemplateInput = z.infer<typeof CreateEnvironmentTemplateInputSchema>

export const EnvironmentTemplateVersionArnSchema = z.string()

export type EnvironmentTemplateVersionArn = z.infer<typeof EnvironmentTemplateVersionArnSchema>

export const TemplateSchemaSchema = z.string().min(1).max(51200)

export type TemplateSchema = z.infer<typeof TemplateSchemaSchema>

export const TemplateVersionStatusSchema = z.enum([
  'REGISTRATION_IN_PROGRESS',
  'REGISTRATION_FAILED',
  'DRAFT',
  'PUBLISHED',
])

export type TemplateVersionStatus = z.infer<typeof TemplateVersionStatusSchema>

export const EnvironmentTemplateVersionSchema = z
  .object({
    arn: z.intersection(
      EnvironmentTemplateVersionArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the version of an environment template.',
        }),
    ),
    createdAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'The time when the version of an environment template was created.' }),
    ),
    description: z
      .intersection(
        DescriptionSchema,
        z
          .any()
          .meta({ description: 'A description of the minor version of an environment template.' }),
      )
      .exactOptional(),
    lastModifiedAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The time when the version of an environment template was last modified.',
        }),
    ),
    majorVersion: z.intersection(
      TemplateVersionPartSchema,
      z
        .any()
        .meta({
          description:
            "The latest major version that's associated with the version of an environment template.",
        }),
    ),
    minorVersion: z.intersection(
      TemplateVersionPartSchema,
      z.any().meta({ description: 'The minor version of an environment template.' }),
    ),
    recommendedMinorVersion: z
      .intersection(
        TemplateVersionPartSchema,
        z.any().meta({ description: 'The recommended minor version of the environment template.' }),
      )
      .exactOptional(),
    schema: z
      .intersection(
        TemplateSchemaSchema,
        z.any().meta({ description: 'The schema of the version of an environment template.' }),
      )
      .exactOptional(),
    status: z.intersection(
      TemplateVersionStatusSchema,
      z.any().meta({ description: 'The status of the version of an environment template.' }),
    ),
    statusMessage: z
      .intersection(
        StatusMessageSchema,
        z
          .any()
          .meta({ description: 'The status message of the version of an environment template.' }),
      )
      .exactOptional(),
    templateName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the version of an environment template.' }),
    ),
  })
  .meta({ description: 'The environment template version data.' })

export type EnvironmentTemplateVersion = z.infer<typeof EnvironmentTemplateVersionSchema>

export const CreateEnvironmentTemplateVersionOutputSchema = z.object({
  environmentTemplateVersion: z.intersection(
    EnvironmentTemplateVersionSchema,
    z
      .any()
      .meta({ description: "The environment template detail data that's returned by Proton." }),
  ),
})

export type CreateEnvironmentTemplateVersionOutput = z.infer<
  typeof CreateEnvironmentTemplateVersionOutputSchema
>

export const S3BucketSchema = z
  .string()
  .regex(/^[a-z0-9]+[a-z0-9-\.]+[a-z0-9]+$/)
  .min(3)
  .max(63)

export type S3Bucket = z.infer<typeof S3BucketSchema>

export const S3KeySchema = z.string().min(1).max(1024)

export type S3Key = z.infer<typeof S3KeySchema>

export const S3ObjectSourceSchema = z
  .object({
    bucket: z.intersection(
      S3BucketSchema,
      z.any().meta({ description: 'The name of the S3 bucket that contains a template bundle.' }),
    ),
    key: z.intersection(
      S3KeySchema,
      z.any().meta({ description: 'The path to the S3 bucket that contains a template bundle.' }),
    ),
  })
  .meta({ description: 'Template bundle S3 bucket data.' })

export type S3ObjectSource = z.infer<typeof S3ObjectSourceSchema>

export const TemplateVersionSourceInputSchema = z
  .object({
    s3: z
      .intersection(
        S3ObjectSourceSchema,
        z
          .any()
          .meta({
            description:
              'An S3 source object that includes the template bundle S3 path and name for a template minor version.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Template version source data.' })

export type TemplateVersionSourceInput = z.infer<typeof TemplateVersionSourceInputSchema>

export const CreateEnvironmentTemplateVersionInputSchema = z.object({
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            'When included, if two identical requests are made with the same client token, Proton returns the environment template version that the first request created.',
        }),
    )
    .exactOptional(),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of the new version of an environment template.' }),
    )
    .exactOptional(),
  majorVersion: z
    .intersection(
      TemplateVersionPartSchema,
      z
        .any()
        .meta({
          description:
            '<p>To create a new minor version of the environment template, include <code>major Version</code>.</p> <p>To create a new major and minor version of the environment template, exclude <code>major Version</code>.</p>',
        }),
    )
    .exactOptional(),
  source: z.intersection(
    TemplateVersionSourceInputSchema,
    z
      .any()
      .meta({
        description:
          'An object that includes the template bundle S3 bucket path and name for the new version of an template.',
      }),
  ),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            '<p>An optional list of metadata items that you can associate with the Proton environment template version. A tag is a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  templateName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the environment template.' }),
  ),
})

export type CreateEnvironmentTemplateVersionInput = z.infer<
  typeof CreateEnvironmentTemplateVersionInputSchema
>

export const RepositorySchema = z
  .object({
    arn: z.intersection(
      RepositoryArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the linked repository.' }),
    ),
    connectionArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of your AWS CodeStar connection that connects Proton to your repository provider account.',
        }),
    ),
    encryptionKey: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'Your customer Amazon Web Services KMS encryption key.' }),
      )
      .exactOptional(),
    name: z.intersection(
      RepositoryNameSchema,
      z.any().meta({ description: 'The repository name.' }),
    ),
    provider: z.intersection(
      RepositoryProviderSchema,
      z.any().meta({ description: 'The repository provider.' }),
    ),
  })
  .meta({
    description:
      'Detailed data of a linked repository—a repository that has been registered with Proton.',
  })

export type Repository = z.infer<typeof RepositorySchema>

export const CreateRepositoryOutputSchema = z.object({
  repository: z.intersection(
    RepositorySchema,
    z.any().meta({ description: "The repository link's detail data that's returned by Proton." }),
  ),
})

export type CreateRepositoryOutput = z.infer<typeof CreateRepositoryOutputSchema>

export const CreateRepositoryInputSchema = z.object({
  connectionArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of your AWS CodeStar connection that connects Proton to your repository provider account. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/setting-up-for-service.html">Setting up for Proton</a> in the <i>Proton User Guide</i>.',
      }),
  ),
  encryptionKey: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of your customer Amazon Web Services Key Management Service (Amazon Web Services KMS) key.',
        }),
    )
    .exactOptional(),
  name: z.intersection(
    RepositoryNameSchema,
    z
      .any()
      .meta({ description: 'The repository name (for example, <code>myrepos/myrepo</code>).' }),
  ),
  provider: z.intersection(
    RepositoryProviderSchema,
    z.any().meta({ description: 'The repository provider.' }),
  ),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            '<p>An optional list of metadata items that you can associate with the Proton repository. A tag is a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateRepositoryInput = z.infer<typeof CreateRepositoryInputSchema>

export const ServiceArnSchema = z.string()

export type ServiceArn = z.infer<typeof ServiceArnSchema>

export const RepositoryIdSchema = z.string().min(1).max(200)

export type RepositoryId = z.infer<typeof RepositoryIdSchema>

export const ServiceStatusSchema = z.enum([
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

export type ServiceStatus = z.infer<typeof ServiceStatusSchema>

export const ServiceSchema = z
  .object({
    arn: z.intersection(
      ServiceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the service.' }),
    ),
    branchName: z
      .intersection(
        GitBranchNameSchema,
        z
          .any()
          .meta({
            description:
              "The name of the code repository branch that holds the code that's deployed in Proton.",
          }),
      )
      .exactOptional(),
    createdAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the service was created.' }),
    ),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A description of the service.' }),
      )
      .exactOptional(),
    lastModifiedAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the service was last modified.' }),
    ),
    name: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the service.' }),
    ),
    pipeline: z
      .intersection(
        ServicePipelineSchema,
        z.any().meta({ description: 'The service pipeline detail data.' }),
      )
      .exactOptional(),
    repositoryConnectionArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the repository connection. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/setting-up-for-service.html#setting-up-vcontrol">Setting up an AWS CodeStar connection</a> in the <i>Proton User Guide</i>.',
          }),
      )
      .exactOptional(),
    repositoryId: z
      .intersection(
        RepositoryIdSchema,
        z.any().meta({ description: 'The ID of the source code repository.' }),
      )
      .exactOptional(),
    spec: z.intersection(
      SpecContentsSchema,
      z.any().meta({ description: 'The formatted specification that defines the service.' }),
    ),
    status: z.intersection(
      ServiceStatusSchema,
      z.any().meta({ description: 'The status of the service.' }),
    ),
    statusMessage: z
      .intersection(StatusMessageSchema, z.any().meta({ description: 'A service status message.' }))
      .exactOptional(),
    templateName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the service template.' }),
    ),
  })
  .meta({ description: 'Detailed data of an Proton service resource.' })

export type Service = z.infer<typeof ServiceSchema>

export const CreateServiceOutputSchema = z.object({
  service: z.intersection(
    ServiceSchema,
    z.any().meta({ description: "The service detail data that's returned by Proton." }),
  ),
})

export type CreateServiceOutput = z.infer<typeof CreateServiceOutputSchema>

export const CreateServiceInputSchema = z.object({
  branchName: z
    .intersection(
      GitBranchNameSchema,
      z
        .any()
        .meta({
          description:
            "The name of the code repository branch that holds the code that's deployed in Proton. <i>Don't</i> include this parameter if your service template <i>doesn't</i> include a service pipeline.",
        }),
    )
    .exactOptional(),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of the Proton service.' }),
    )
    .exactOptional(),
  name: z.intersection(ResourceNameSchema, z.any().meta({ description: 'The service name.' })),
  repositoryConnectionArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the repository connection. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/setting-up-for-service.html#setting-up-vcontrol">Setting up an AWS CodeStar connection</a> in the <i>Proton User Guide</i>. <i>Don\'t</i> include this parameter if your service template <i>doesn\'t</i> include a service pipeline.',
        }),
    )
    .exactOptional(),
  repositoryId: z
    .intersection(
      RepositoryIdSchema,
      z
        .any()
        .meta({
          description:
            "The ID of the code repository. <i>Don't</i> include this parameter if your service template <i>doesn't</i> include a service pipeline.",
        }),
    )
    .exactOptional(),
  spec: z.intersection(
    SpecContentsSchema,
    z
      .any()
      .meta({
        description:
          'A link to a spec file that provides inputs as defined in the service template bundle schema file. The spec file is in YAML format. <i>Don’t</i> include pipeline inputs in the spec if your service template <i>doesn’t</i> include a service pipeline. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-create-svc.html">Create a service</a> in the <i>Proton User Guide</i>.',
      }),
  ),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            '<p>An optional list of metadata items that you can associate with the Proton service. A tag is a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  templateMajorVersion: z.intersection(
    TemplateVersionPartSchema,
    z
      .any()
      .meta({
        description:
          'The major version of the service template that was used to create the service.',
      }),
  ),
  templateMinorVersion: z
    .intersection(
      TemplateVersionPartSchema,
      z
        .any()
        .meta({
          description:
            'The minor version of the service template that was used to create the service.',
        }),
    )
    .exactOptional(),
  templateName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({ description: "The name of the service template that's used to create the service." }),
  ),
})

export type CreateServiceInput = z.infer<typeof CreateServiceInputSchema>

export const CreateServiceInstanceOutputSchema = z.object({
  serviceInstance: z.intersection(
    ServiceInstanceSchema,
    z.any().meta({ description: 'The detailed data of the service instance being created.' }),
  ),
})

export type CreateServiceInstanceOutput = z.infer<typeof CreateServiceInstanceOutputSchema>

export const CreateServiceInstanceInputSchema = z.object({
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z.any().meta({ description: 'The client token of the service instance to create.' }),
    )
    .exactOptional(),
  name: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the service instance to create.' }),
  ),
  serviceName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the service the service instance is added to.' }),
  ),
  spec: z.intersection(
    SpecContentsSchema,
    z.any().meta({ description: 'The spec for the service instance you want to create.' }),
  ),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            '<p>An optional list of metadata items that you can associate with the Proton service instance. A tag is a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  templateMajorVersion: z
    .intersection(
      TemplateVersionPartSchema,
      z
        .any()
        .meta({
          description:
            'To create a new major and minor version of the service template, <i>exclude</i> <code>major Version</code>.',
        }),
    )
    .exactOptional(),
  templateMinorVersion: z
    .intersection(
      TemplateVersionPartSchema,
      z
        .any()
        .meta({
          description:
            'To create a new minor version of the service template, include a <code>major Version</code>.',
        }),
    )
    .exactOptional(),
})

export type CreateServiceInstanceInput = z.infer<typeof CreateServiceInstanceInputSchema>

export const OpsFilePathSchema = z.string().min(1).max(4096)

export type OpsFilePath = z.infer<typeof OpsFilePathSchema>

export const ServiceSyncConfigSchema = z
  .object({
    branch: z.intersection(
      GitBranchNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the code repository branch that holds the service code Proton will sync with.',
        }),
    ),
    filePath: z.intersection(
      OpsFilePathSchema,
      z.any().meta({ description: 'The file path to the service sync configuration file.' }),
    ),
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the code repository that holds the service code Proton will sync with.',
        }),
    ),
    repositoryProvider: z.intersection(
      RepositoryProviderSchema,
      z
        .any()
        .meta({
          description:
            'The name of the repository provider that holds the repository Proton will sync with.',
        }),
    ),
    serviceName: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({ description: 'The name of the service that the service instance is added to.' }),
    ),
  })
  .meta({ description: 'Detailed data of the service sync configuration.' })

export type ServiceSyncConfig = z.infer<typeof ServiceSyncConfigSchema>

export const CreateServiceSyncConfigOutputSchema = z.object({
  serviceSyncConfig: z
    .intersection(
      ServiceSyncConfigSchema,
      z.any().meta({ description: 'The detailed data of the Proton Ops file.' }),
    )
    .exactOptional(),
})

export type CreateServiceSyncConfigOutput = z.infer<typeof CreateServiceSyncConfigOutputSchema>

export const CreateServiceSyncConfigInputSchema = z.object({
  branch: z.intersection(
    GitBranchNameSchema,
    z.any().meta({ description: 'The repository branch for your Proton Ops file.' }),
  ),
  filePath: z.intersection(
    OpsFilePathSchema,
    z.any().meta({ description: 'The path to the Proton Ops file.' }),
  ),
  repositoryName: z.intersection(
    RepositoryNameSchema,
    z.any().meta({ description: 'The repository name.' }),
  ),
  repositoryProvider: z.intersection(
    RepositoryProviderSchema,
    z.any().meta({ description: 'The provider type for your repository.' }),
  ),
  serviceName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the service the Proton Ops file is for.' }),
  ),
})

export type CreateServiceSyncConfigInput = z.infer<typeof CreateServiceSyncConfigInputSchema>

export const ServiceTemplateArnSchema = z.string()

export type ServiceTemplateArn = z.infer<typeof ServiceTemplateArnSchema>

export const ServiceTemplateSchema = z
  .object({
    arn: z.intersection(
      ServiceTemplateArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the service template.' }),
    ),
    createdAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the service template was created.' }),
    ),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A description of the service template.' }),
      )
      .exactOptional(),
    displayName: z
      .intersection(
        DisplayNameSchema,
        z
          .any()
          .meta({
            description: 'The service template name as displayed in the developer interface.',
          }),
      )
      .exactOptional(),
    encryptionKey: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              "The customer provided service template encryption key that's used to encrypt data.",
          }),
      )
      .exactOptional(),
    lastModifiedAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the service template was last modified.' }),
    ),
    name: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the service template.' }),
    ),
    pipelineProvisioning: z
      .intersection(
        ProvisioningSchema,
        z
          .any()
          .meta({
            description:
              "If <code>pipelineProvisioning</code> is <code>true</code>, a service pipeline is included in the service template. Otherwise, a service pipeline <i>isn't</i> included in the service template.",
          }),
      )
      .exactOptional(),
    recommendedVersion: z
      .intersection(
        FullTemplateVersionNumberSchema,
        z.any().meta({ description: 'The recommended version of the service template.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Detailed data of an Proton service template resource.' })

export type ServiceTemplate = z.infer<typeof ServiceTemplateSchema>

export const CreateServiceTemplateOutputSchema = z.object({
  serviceTemplate: z.intersection(
    ServiceTemplateSchema,
    z.any().meta({ description: "The service template detail data that's returned by Proton." }),
  ),
})

export type CreateServiceTemplateOutput = z.infer<typeof CreateServiceTemplateOutputSchema>

export const CreateServiceTemplateInputSchema = z.object({
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of the service template.' }),
    )
    .exactOptional(),
  displayName: z
    .intersection(
      DisplayNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the service template as displayed in the developer interface.',
        }),
    )
    .exactOptional(),
  encryptionKey: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({ description: "A customer provided encryption key that's used to encrypt data." }),
    )
    .exactOptional(),
  name: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the service template.' }),
  ),
  pipelineProvisioning: z
    .intersection(
      ProvisioningSchema,
      z
        .any()
        .meta({
          description:
            "By default, Proton provides a service pipeline for your service. When this parameter is included, it indicates that an Proton service pipeline <i>isn't</i> provided for your service. After it's included, it <i>can't</i> be changed. For more information, see <a href=\"https://docs.aws.amazon.com/proton/latest/userguide/ag-template-authoring.html#ag-template-bundles\">Template bundles</a> in the <i>Proton User Guide</i>.",
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            '<p>An optional list of metadata items that you can associate with the Proton service template. A tag is a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateServiceTemplateInput = z.infer<typeof CreateServiceTemplateInputSchema>

export const ServiceTemplateVersionArnSchema = z.string()

export type ServiceTemplateVersionArn = z.infer<typeof ServiceTemplateVersionArnSchema>

export const CompatibleEnvironmentTemplateSchema = z
  .object({
    majorVersion: z.intersection(
      TemplateVersionPartSchema,
      z.any().meta({ description: 'The major version of the compatible environment template.' }),
    ),
    templateName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The compatible environment template name.' }),
    ),
  })
  .meta({ description: 'Compatible environment template data.' })

export type CompatibleEnvironmentTemplate = z.infer<typeof CompatibleEnvironmentTemplateSchema>

export const CompatibleEnvironmentTemplateListSchema = z.array(CompatibleEnvironmentTemplateSchema)

export type CompatibleEnvironmentTemplateList = z.infer<
  typeof CompatibleEnvironmentTemplateListSchema
>

export const ServiceTemplateSupportedComponentSourceTypeSchema = z.literal('DIRECTLY_DEFINED')

export type ServiceTemplateSupportedComponentSourceType = z.infer<
  typeof ServiceTemplateSupportedComponentSourceTypeSchema
>

export const ServiceTemplateSupportedComponentSourceInputListSchema = z.array(
  ServiceTemplateSupportedComponentSourceTypeSchema,
)

export type ServiceTemplateSupportedComponentSourceInputList = z.infer<
  typeof ServiceTemplateSupportedComponentSourceInputListSchema
>

export const ServiceTemplateVersionSchema = z
  .object({
    arn: z.intersection(
      ServiceTemplateVersionArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the version of a service template.',
        }),
    ),
    compatibleEnvironmentTemplates: z.intersection(
      CompatibleEnvironmentTemplateListSchema,
      z
        .any()
        .meta({
          description:
            'An array of compatible environment template names for the major version of a service template.',
        }),
    ),
    createdAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the version of a service template was created.' }),
    ),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A description of the version of a service template.' }),
      )
      .exactOptional(),
    lastModifiedAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The time when the version of a service template was last modified.',
        }),
    ),
    majorVersion: z.intersection(
      TemplateVersionPartSchema,
      z
        .any()
        .meta({
          description:
            "The latest major version that's associated with the version of a service template.",
        }),
    ),
    minorVersion: z.intersection(
      TemplateVersionPartSchema,
      z.any().meta({ description: 'The minor version of a service template.' }),
    ),
    recommendedMinorVersion: z
      .intersection(
        TemplateVersionPartSchema,
        z.any().meta({ description: 'The recommended minor version of the service template.' }),
      )
      .exactOptional(),
    schema: z
      .intersection(
        TemplateSchemaSchema,
        z.any().meta({ description: 'The schema of the version of a service template.' }),
      )
      .exactOptional(),
    status: z.intersection(
      TemplateVersionStatusSchema,
      z.any().meta({ description: 'The service template version status.' }),
    ),
    statusMessage: z
      .intersection(
        StatusMessageSchema,
        z.any().meta({ description: 'A service template version status message.' }),
      )
      .exactOptional(),
    supportedComponentSources: z
      .intersection(
        ServiceTemplateSupportedComponentSourceInputListSchema,
        z
          .any()
          .meta({
            description:
              '<p>An array of supported component sources. Components with supported sources can be attached to service instances based on this service template version.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    templateName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the version of a service template.' }),
    ),
  })
  .meta({ description: 'Detailed data of an Proton service template version resource.' })

export type ServiceTemplateVersion = z.infer<typeof ServiceTemplateVersionSchema>

export const CreateServiceTemplateVersionOutputSchema = z.object({
  serviceTemplateVersion: z.intersection(
    ServiceTemplateVersionSchema,
    z
      .any()
      .meta({
        description:
          "The service template version summary of detail data that's returned by Proton.",
      }),
  ),
})

export type CreateServiceTemplateVersionOutput = z.infer<
  typeof CreateServiceTemplateVersionOutputSchema
>

export const CompatibleEnvironmentTemplateInputSchema = z
  .object({
    majorVersion: z.intersection(
      TemplateVersionPartSchema,
      z.any().meta({ description: 'The major version of the compatible environment template.' }),
    ),
    templateName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The compatible environment template name.' }),
    ),
  })
  .meta({ description: 'Compatible environment template data.' })

export type CompatibleEnvironmentTemplateInput = z.infer<
  typeof CompatibleEnvironmentTemplateInputSchema
>

export const CompatibleEnvironmentTemplateInputListSchema = z
  .array(CompatibleEnvironmentTemplateInputSchema)
  .min(1)
  .max(10)

export type CompatibleEnvironmentTemplateInputList = z.infer<
  typeof CompatibleEnvironmentTemplateInputListSchema
>

export const CreateServiceTemplateVersionInputSchema = z.object({
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            'When included, if two identical requests are made with the same client token, Proton returns the service template version that the first request created.',
        }),
    )
    .exactOptional(),
  compatibleEnvironmentTemplates: z.intersection(
    CompatibleEnvironmentTemplateInputListSchema,
    z
      .any()
      .meta({
        description:
          'An array of environment template objects that are compatible with the new service template version. A service instance based on this service template version can run in environments based on compatible templates.',
      }),
  ),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of the new version of a service template.' }),
    )
    .exactOptional(),
  majorVersion: z
    .intersection(
      TemplateVersionPartSchema,
      z
        .any()
        .meta({
          description:
            '<p>To create a new minor version of the service template, include a <code>major Version</code>.</p> <p>To create a new major and minor version of the service template, <i>exclude</i> <code>major Version</code>.</p>',
        }),
    )
    .exactOptional(),
  source: z.intersection(
    TemplateVersionSourceInputSchema,
    z
      .any()
      .meta({
        description:
          'An object that includes the template bundle S3 bucket path and name for the new version of a service template.',
      }),
  ),
  supportedComponentSources: z
    .intersection(
      ServiceTemplateSupportedComponentSourceInputListSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of supported component sources. Components with supported sources can be attached to service instances based on this service template version.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            '<p>An optional list of metadata items that you can associate with the Proton service template version. A tag is a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  templateName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the service template.' }),
  ),
})

export type CreateServiceTemplateVersionInput = z.infer<
  typeof CreateServiceTemplateVersionInputSchema
>

export const SubdirectorySchema = z.string().min(1).max(4096)

export type Subdirectory = z.infer<typeof SubdirectorySchema>

export const TemplateTypeSchema = z.enum(['ENVIRONMENT', 'SERVICE'])

export type TemplateType = z.infer<typeof TemplateTypeSchema>

export const TemplateSyncConfigSchema = z
  .object({
    branch: z.intersection(
      GitBranchNameSchema,
      z.any().meta({ description: 'The repository branch.' }),
    ),
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z
        .any()
        .meta({ description: 'The repository name (for example, <code>myrepos/myrepo</code>).' }),
    ),
    repositoryProvider: z.intersection(
      RepositoryProviderSchema,
      z.any().meta({ description: 'The repository provider.' }),
    ),
    subdirectory: z
      .intersection(
        SubdirectorySchema,
        z.any().meta({ description: 'A subdirectory path to your template bundle version.' }),
      )
      .exactOptional(),
    templateName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The template name.' }),
    ),
    templateType: z.intersection(
      TemplateTypeSchema,
      z.any().meta({ description: 'The template type.' }),
    ),
  })
  .meta({ description: 'The detail data for a template sync configuration.' })

export type TemplateSyncConfig = z.infer<typeof TemplateSyncConfigSchema>

export const CreateTemplateSyncConfigOutputSchema = z.object({
  templateSyncConfig: z
    .intersection(
      TemplateSyncConfigSchema,
      z
        .any()
        .meta({
          description: "The template sync configuration detail data that's returned by Proton.",
        }),
    )
    .exactOptional(),
})

export type CreateTemplateSyncConfigOutput = z.infer<typeof CreateTemplateSyncConfigOutputSchema>

export const CreateTemplateSyncConfigInputSchema = z.object({
  branch: z.intersection(
    GitBranchNameSchema,
    z.any().meta({ description: 'The repository branch for your template.' }),
  ),
  repositoryName: z.intersection(
    RepositoryNameSchema,
    z
      .any()
      .meta({ description: 'The repository name (for example, <code>myrepos/myrepo</code>).' }),
  ),
  repositoryProvider: z.intersection(
    RepositoryProviderSchema,
    z.any().meta({ description: 'The provider type for your repository.' }),
  ),
  subdirectory: z
    .intersection(
      SubdirectorySchema,
      z
        .any()
        .meta({
          description:
            'A repository subdirectory path to your template bundle directory. When included, Proton limits the template bundle search to this repository directory.',
        }),
    )
    .exactOptional(),
  templateName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of your registered template.' }),
  ),
  templateType: z.intersection(
    TemplateTypeSchema,
    z.any().meta({ description: 'The type of the registered template.' }),
  ),
})

export type CreateTemplateSyncConfigInput = z.infer<typeof CreateTemplateSyncConfigInputSchema>

export const DeleteComponentOutputSchema = z.object({
  component: z
    .intersection(
      ComponentSchema,
      z.any().meta({ description: 'The detailed data of the component being deleted.' }),
    )
    .exactOptional(),
})

export type DeleteComponentOutput = z.infer<typeof DeleteComponentOutputSchema>

export const DeleteComponentInputSchema = z.object({
  name: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the component to delete.' }),
  ),
})

export type DeleteComponentInput = z.infer<typeof DeleteComponentInputSchema>

export const DeleteEnvironmentOutputSchema = z.object({
  environment: z
    .intersection(
      EnvironmentSchema,
      z.any().meta({ description: 'The detailed data of the environment being deleted.' }),
    )
    .exactOptional(),
})

export type DeleteEnvironmentOutput = z.infer<typeof DeleteEnvironmentOutputSchema>

export const DeleteEnvironmentInputSchema = z.object({
  name: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the environment to delete.' }),
  ),
})

export type DeleteEnvironmentInput = z.infer<typeof DeleteEnvironmentInputSchema>

export const DeleteEnvironmentAccountConnectionOutputSchema = z.object({
  environmentAccountConnection: z
    .intersection(
      EnvironmentAccountConnectionSchema,
      z
        .any()
        .meta({
          description: 'The detailed data of the environment account connection being deleted.',
        }),
    )
    .exactOptional(),
})

export type DeleteEnvironmentAccountConnectionOutput = z.infer<
  typeof DeleteEnvironmentAccountConnectionOutputSchema
>

export const DeleteEnvironmentAccountConnectionInputSchema = z.object({
  id: z.intersection(
    EnvironmentAccountConnectionIdSchema,
    z.any().meta({ description: 'The ID of the environment account connection to delete.' }),
  ),
})

export type DeleteEnvironmentAccountConnectionInput = z.infer<
  typeof DeleteEnvironmentAccountConnectionInputSchema
>

export const DeleteEnvironmentTemplateOutputSchema = z.object({
  environmentTemplate: z
    .intersection(
      EnvironmentTemplateSchema,
      z.any().meta({ description: 'The detailed data of the environment template being deleted.' }),
    )
    .exactOptional(),
})

export type DeleteEnvironmentTemplateOutput = z.infer<typeof DeleteEnvironmentTemplateOutputSchema>

export const DeleteEnvironmentTemplateInputSchema = z.object({
  name: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the environment template to delete.' }),
  ),
})

export type DeleteEnvironmentTemplateInput = z.infer<typeof DeleteEnvironmentTemplateInputSchema>

export const DeleteEnvironmentTemplateVersionOutputSchema = z.object({
  environmentTemplateVersion: z
    .intersection(
      EnvironmentTemplateVersionSchema,
      z
        .any()
        .meta({
          description: 'The detailed data of the environment template version being deleted.',
        }),
    )
    .exactOptional(),
})

export type DeleteEnvironmentTemplateVersionOutput = z.infer<
  typeof DeleteEnvironmentTemplateVersionOutputSchema
>

export const DeleteEnvironmentTemplateVersionInputSchema = z.object({
  majorVersion: z.intersection(
    TemplateVersionPartSchema,
    z.any().meta({ description: 'The environment template major version to delete.' }),
  ),
  minorVersion: z.intersection(
    TemplateVersionPartSchema,
    z.any().meta({ description: 'The environment template minor version to delete.' }),
  ),
  templateName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the environment template.' }),
  ),
})

export type DeleteEnvironmentTemplateVersionInput = z.infer<
  typeof DeleteEnvironmentTemplateVersionInputSchema
>

export const DeleteRepositoryOutputSchema = z.object({
  repository: z
    .intersection(
      RepositorySchema,
      z
        .any()
        .meta({
          description: "The deleted repository link's detail data that's returned by Proton.",
        }),
    )
    .exactOptional(),
})

export type DeleteRepositoryOutput = z.infer<typeof DeleteRepositoryOutputSchema>

export const DeleteRepositoryInputSchema = z.object({
  name: z.intersection(RepositoryNameSchema, z.any().meta({ description: 'The repository name.' })),
  provider: z.intersection(
    RepositoryProviderSchema,
    z.any().meta({ description: 'The repository provider.' }),
  ),
})

export type DeleteRepositoryInput = z.infer<typeof DeleteRepositoryInputSchema>

export const DeleteServiceOutputSchema = z.object({
  service: z
    .intersection(
      ServiceSchema,
      z.any().meta({ description: 'The detailed data of the service being deleted.' }),
    )
    .exactOptional(),
})

export type DeleteServiceOutput = z.infer<typeof DeleteServiceOutputSchema>

export const DeleteServiceInputSchema = z.object({
  name: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the service to delete.' }),
  ),
})

export type DeleteServiceInput = z.infer<typeof DeleteServiceInputSchema>

export const DeleteServiceSyncConfigOutputSchema = z.object({
  serviceSyncConfig: z
    .intersection(
      ServiceSyncConfigSchema,
      z.any().meta({ description: 'The detailed data for the service sync config.' }),
    )
    .exactOptional(),
})

export type DeleteServiceSyncConfigOutput = z.infer<typeof DeleteServiceSyncConfigOutputSchema>

export const DeleteServiceSyncConfigInputSchema = z.object({
  serviceName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the service that you want to delete the service sync configuration for.',
      }),
  ),
})

export type DeleteServiceSyncConfigInput = z.infer<typeof DeleteServiceSyncConfigInputSchema>

export const DeleteServiceTemplateOutputSchema = z.object({
  serviceTemplate: z
    .intersection(
      ServiceTemplateSchema,
      z.any().meta({ description: 'The detailed data of the service template being deleted.' }),
    )
    .exactOptional(),
})

export type DeleteServiceTemplateOutput = z.infer<typeof DeleteServiceTemplateOutputSchema>

export const DeleteServiceTemplateInputSchema = z.object({
  name: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the service template to delete.' }),
  ),
})

export type DeleteServiceTemplateInput = z.infer<typeof DeleteServiceTemplateInputSchema>

export const DeleteServiceTemplateVersionOutputSchema = z.object({
  serviceTemplateVersion: z
    .intersection(
      ServiceTemplateVersionSchema,
      z
        .any()
        .meta({ description: 'The detailed data of the service template version being deleted.' }),
    )
    .exactOptional(),
})

export type DeleteServiceTemplateVersionOutput = z.infer<
  typeof DeleteServiceTemplateVersionOutputSchema
>

export const DeleteServiceTemplateVersionInputSchema = z.object({
  majorVersion: z.intersection(
    TemplateVersionPartSchema,
    z.any().meta({ description: 'The service template major version to delete.' }),
  ),
  minorVersion: z.intersection(
    TemplateVersionPartSchema,
    z.any().meta({ description: 'The service template minor version to delete.' }),
  ),
  templateName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the service template.' }),
  ),
})

export type DeleteServiceTemplateVersionInput = z.infer<
  typeof DeleteServiceTemplateVersionInputSchema
>

export const DeleteTemplateSyncConfigOutputSchema = z.object({
  templateSyncConfig: z
    .intersection(
      TemplateSyncConfigSchema,
      z
        .any()
        .meta({
          description: "The template sync configuration detail data that's returned by Proton.",
        }),
    )
    .exactOptional(),
})

export type DeleteTemplateSyncConfigOutput = z.infer<typeof DeleteTemplateSyncConfigOutputSchema>

export const DeleteTemplateSyncConfigInputSchema = z.object({
  templateName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The template name.' }),
  ),
  templateType: z.intersection(
    TemplateTypeSchema,
    z.any().meta({ description: 'The template type.' }),
  ),
})

export type DeleteTemplateSyncConfigInput = z.infer<typeof DeleteTemplateSyncConfigInputSchema>

export const RoleArnOrEmptyStringSchema = z
  .string()
  .regex(
    /(^$)|(^arn:(aws|aws-cn|aws-us-gov):iam::\d{12}:role\/([\w+=,.@-]{1,512}[\/:])*([\w+=,.@-]{1,64})$)/,
  )
  .min(0)
  .max(2048)

export type RoleArnOrEmptyString = z.infer<typeof RoleArnOrEmptyStringSchema>

export const AccountSettingsSchema = z
  .object({
    pipelineCodebuildRoleArn: z
      .intersection(
        RoleArnOrEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the service role that Proton uses for provisioning pipelines. Proton assumes this role for CodeBuild-based provisioning.',
          }),
      )
      .exactOptional(),
    pipelineProvisioningRepository: z
      .intersection(
        RepositoryBranchSchema,
        z
          .any()
          .meta({
            description:
              'The linked repository for pipeline provisioning. Required if you have environments configured for self-managed provisioning with services that include pipelines. A linked repository is a repository that has been registered with Proton. For more information, see <a>CreateRepository</a>.',
          }),
      )
      .exactOptional(),
    pipelineServiceRoleArn: z
      .intersection(
        RoleArnOrEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the service role you want to use for provisioning pipelines. Assumed by Proton for Amazon Web Services-managed provisioning, and by customer-owned automation for self-managed provisioning.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Proton settings that are used for multiple services in the Amazon Web Services account.',
  })

export type AccountSettings = z.infer<typeof AccountSettingsSchema>

export const GetAccountSettingsOutputSchema = z.object({
  accountSettings: z
    .intersection(
      AccountSettingsSchema,
      z
        .any()
        .meta({
          description: "The Proton pipeline service role detail data that's returned by Proton.",
        }),
    )
    .exactOptional(),
})

export type GetAccountSettingsOutput = z.infer<typeof GetAccountSettingsOutputSchema>

export const GetAccountSettingsInputSchema = z.object({})

export type GetAccountSettingsInput = z.infer<typeof GetAccountSettingsInputSchema>

export const GetComponentOutputSchema = z.object({
  component: z
    .intersection(
      ComponentSchema,
      z.any().meta({ description: 'The detailed data of the requested component.' }),
    )
    .exactOptional(),
})

export type GetComponentOutput = z.infer<typeof GetComponentOutputSchema>

export const GetComponentInputSchema = z.object({
  name: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description: 'The name of the component that you want to get the detailed data for.',
      }),
  ),
})

export type GetComponentInput = z.infer<typeof GetComponentInputSchema>

export const GetEnvironmentOutputSchema = z.object({
  environment: z.intersection(
    EnvironmentSchema,
    z.any().meta({ description: 'The detailed data of the requested environment.' }),
  ),
})

export type GetEnvironmentOutput = z.infer<typeof GetEnvironmentOutputSchema>

export const GetEnvironmentInputSchema = z.object({
  name: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description: 'The name of the environment that you want to get the detailed data for.',
      }),
  ),
})

export type GetEnvironmentInput = z.infer<typeof GetEnvironmentInputSchema>

export const GetEnvironmentAccountConnectionOutputSchema = z.object({
  environmentAccountConnection: z.intersection(
    EnvironmentAccountConnectionSchema,
    z
      .any()
      .meta({ description: 'The detailed data of the requested environment account connection.' }),
  ),
})

export type GetEnvironmentAccountConnectionOutput = z.infer<
  typeof GetEnvironmentAccountConnectionOutputSchema
>

export const GetEnvironmentAccountConnectionInputSchema = z.object({
  id: z.intersection(
    EnvironmentAccountConnectionIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the environment account connection that you want to get the detailed data for.',
      }),
  ),
})

export type GetEnvironmentAccountConnectionInput = z.infer<
  typeof GetEnvironmentAccountConnectionInputSchema
>

export const GetEnvironmentTemplateOutputSchema = z.object({
  environmentTemplate: z.intersection(
    EnvironmentTemplateSchema,
    z.any().meta({ description: 'The detailed data of the requested environment template.' }),
  ),
})

export type GetEnvironmentTemplateOutput = z.infer<typeof GetEnvironmentTemplateOutputSchema>

export const GetEnvironmentTemplateInputSchema = z.object({
  name: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the environment template that you want to get the detailed data for.',
      }),
  ),
})

export type GetEnvironmentTemplateInput = z.infer<typeof GetEnvironmentTemplateInputSchema>

export const GetEnvironmentTemplateVersionOutputSchema = z.object({
  environmentTemplateVersion: z.intersection(
    EnvironmentTemplateVersionSchema,
    z
      .any()
      .meta({ description: 'The detailed data of the requested environment template version.' }),
  ),
})

export type GetEnvironmentTemplateVersionOutput = z.infer<
  typeof GetEnvironmentTemplateVersionOutputSchema
>

export const GetEnvironmentTemplateVersionInputSchema = z.object({
  majorVersion: z.intersection(
    TemplateVersionPartSchema,
    z
      .any()
      .meta({
        description:
          'To get environment template major version detail data, include <code>major Version</code>.',
      }),
  ),
  minorVersion: z.intersection(
    TemplateVersionPartSchema,
    z
      .any()
      .meta({
        description:
          'To get environment template minor version detail data, include <code>minorVersion</code>.',
      }),
  ),
  templateName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the environment template a version of which you want to get detailed data for.',
      }),
  ),
})

export type GetEnvironmentTemplateVersionInput = z.infer<
  typeof GetEnvironmentTemplateVersionInputSchema
>

export const GetRepositoryOutputSchema = z.object({
  repository: z.intersection(
    RepositorySchema,
    z.any().meta({ description: "The repository link's detail data that's returned by Proton." }),
  ),
})

export type GetRepositoryOutput = z.infer<typeof GetRepositoryOutputSchema>

export const GetRepositoryInputSchema = z.object({
  name: z.intersection(
    RepositoryNameSchema,
    z.any().meta({ description: 'The repository name, for example <code>myrepos/myrepo</code>.' }),
  ),
  provider: z.intersection(
    RepositoryProviderSchema,
    z.any().meta({ description: 'The repository provider.' }),
  ),
})

export type GetRepositoryInput = z.infer<typeof GetRepositoryInputSchema>

export const RepositorySyncEventSchema = z
  .object({
    event: z.intersection(
      StringSchema,
      z.any().meta({ description: 'Event detail for a repository sync attempt.' }),
    ),
    externalId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The external ID of the sync event.' }),
      )
      .exactOptional(),
    time: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time that the sync event occurred.' }),
    ),
    type: z.intersection(StringSchema, z.any().meta({ description: 'The type of event.' })),
  })
  .meta({ description: 'Repository sync event detail data for a sync attempt.' })

export type RepositorySyncEvent = z.infer<typeof RepositorySyncEventSchema>

export const RepositorySyncEventsSchema = z.array(RepositorySyncEventSchema)

export type RepositorySyncEvents = z.infer<typeof RepositorySyncEventsSchema>

export const RepositorySyncStatusSchema = z.enum([
  'INITIATED',
  'IN_PROGRESS',
  'SUCCEEDED',
  'FAILED',
  'QUEUED',
])

export type RepositorySyncStatus = z.infer<typeof RepositorySyncStatusSchema>

export const RepositorySyncAttemptSchema = z
  .object({
    events: z.intersection(
      RepositorySyncEventsSchema,
      z.any().meta({ description: 'Detail data for sync attempt events.' }),
    ),
    startedAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the sync attempt started.' }),
    ),
    status: z.intersection(
      RepositorySyncStatusSchema,
      z.any().meta({ description: 'The sync attempt status.' }),
    ),
  })
  .meta({
    description: 'Detail data for a repository sync attempt activated by a push to a repository.',
  })

export type RepositorySyncAttempt = z.infer<typeof RepositorySyncAttemptSchema>

export const GetRepositorySyncStatusOutputSchema = z.object({
  latestSync: z
    .intersection(
      RepositorySyncAttemptSchema,
      z
        .any()
        .meta({ description: "The repository sync status detail data that's returned by Proton." }),
    )
    .exactOptional(),
})

export type GetRepositorySyncStatusOutput = z.infer<typeof GetRepositorySyncStatusOutputSchema>

export const SyncTypeSchema = z.enum(['TEMPLATE_SYNC', 'SERVICE_SYNC'])

export type SyncType = z.infer<typeof SyncTypeSchema>

export const GetRepositorySyncStatusInputSchema = z.object({
  branch: z.intersection(
    GitBranchNameSchema,
    z.any().meta({ description: 'The repository branch.' }),
  ),
  repositoryName: z.intersection(
    RepositoryNameSchema,
    z.any().meta({ description: 'The repository name.' }),
  ),
  repositoryProvider: z.intersection(
    RepositoryProviderSchema,
    z.any().meta({ description: 'The repository provider.' }),
  ),
  syncType: z.intersection(
    SyncTypeSchema,
    z.any().meta({ description: 'The repository sync type.' }),
  ),
})

export type GetRepositorySyncStatusInput = z.infer<typeof GetRepositorySyncStatusInputSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const ResourceCountsSummarySchema = z
  .object({
    behindMajor: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of resources of this type in the Amazon Web Services account that need a major template version update.',
          }),
      )
      .exactOptional(),
    behindMinor: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of resources of this type in the Amazon Web Services account that need a minor template version update.',
          }),
      )
      .exactOptional(),
    failed: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of resources of this type in the Amazon Web Services account that failed to deploy.',
          }),
      )
      .exactOptional(),
    total: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The total number of resources of this type in the Amazon Web Services account.',
        }),
    ),
    upToDate: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of resources of this type in the Amazon Web Services account that are up-to-date with their template.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary counts of each Proton resource types.' })

export type ResourceCountsSummary = z.infer<typeof ResourceCountsSummarySchema>

export const CountsSummarySchema = z
  .object({
    components: z
      .intersection(
        ResourceCountsSummarySchema,
        z
          .any()
          .meta({
            description:
              "<p>The total number of components in the Amazon Web Services account.</p> <p>The semantics of the <code>components</code> field are different from the semantics of results for other infrastructure-provisioning resources. That's because at this time components don't have associated templates, therefore they don't have the concept of staleness. The <code>components</code> object will only contain <code>total</code> and <code>failed</code> members.</p>",
          }),
      )
      .exactOptional(),
    environmentTemplates: z
      .intersection(
        ResourceCountsSummarySchema,
        z
          .any()
          .meta({
            description:
              'The total number of environment templates in the Amazon Web Services account. The <code>environmentTemplates</code> object will only contain <code>total</code> members.',
          }),
      )
      .exactOptional(),
    environments: z
      .intersection(
        ResourceCountsSummarySchema,
        z
          .any()
          .meta({
            description:
              'The staleness counts for Proton environments in the Amazon Web Services account. The <code>environments</code> object will only contain <code>total</code> members.',
          }),
      )
      .exactOptional(),
    pipelines: z
      .intersection(
        ResourceCountsSummarySchema,
        z
          .any()
          .meta({
            description:
              'The staleness counts for Proton pipelines in the Amazon Web Services account.',
          }),
      )
      .exactOptional(),
    serviceInstances: z
      .intersection(
        ResourceCountsSummarySchema,
        z
          .any()
          .meta({
            description:
              'The staleness counts for Proton service instances in the Amazon Web Services account.',
          }),
      )
      .exactOptional(),
    serviceTemplates: z
      .intersection(
        ResourceCountsSummarySchema,
        z
          .any()
          .meta({
            description:
              'The total number of service templates in the Amazon Web Services account. The <code>serviceTemplates</code> object will only contain <code>total</code> members.',
          }),
      )
      .exactOptional(),
    services: z
      .intersection(
        ResourceCountsSummarySchema,
        z
          .any()
          .meta({
            description:
              'The staleness counts for Proton services in the Amazon Web Services account.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary counts of each Proton resource type.' })

export type CountsSummary = z.infer<typeof CountsSummarySchema>

export const GetResourcesSummaryOutputSchema = z.object({
  counts: z.intersection(
    CountsSummarySchema,
    z.any().meta({ description: 'Summary counts of each Proton resource type.' }),
  ),
})

export type GetResourcesSummaryOutput = z.infer<typeof GetResourcesSummaryOutputSchema>

export const GetResourcesSummaryInputSchema = z.object({})

export type GetResourcesSummaryInput = z.infer<typeof GetResourcesSummaryInputSchema>

export const GetServiceOutputSchema = z.object({
  service: z
    .intersection(
      ServiceSchema,
      z.any().meta({ description: 'The detailed data of the requested service.' }),
    )
    .exactOptional(),
})

export type GetServiceOutput = z.infer<typeof GetServiceOutputSchema>

export const GetServiceInputSchema = z.object({
  name: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({ description: 'The name of the service that you want to get the detailed data for.' }),
  ),
})

export type GetServiceInput = z.infer<typeof GetServiceInputSchema>

export const GetServiceInstanceOutputSchema = z.object({
  serviceInstance: z.intersection(
    ServiceInstanceSchema,
    z.any().meta({ description: 'The detailed data of the requested service instance.' }),
  ),
})

export type GetServiceInstanceOutput = z.infer<typeof GetServiceInstanceOutputSchema>

export const GetServiceInstanceInputSchema = z.object({
  name: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description: 'The name of a service instance that you want to get the detailed data for.',
      }),
  ),
  serviceName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description: 'The name of the service that you want the service instance input for.',
      }),
  ),
})

export type GetServiceInstanceInput = z.infer<typeof GetServiceInstanceInputSchema>

export const SHASchema = z.string().min(1).max(255)

export type SHA = z.infer<typeof SHASchema>

export const RevisionSchema = z
  .object({
    branch: z.intersection(
      GitBranchNameSchema,
      z.any().meta({ description: 'The repository branch.' }),
    ),
    directory: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The repository directory changed by a commit and push that activated the sync attempt.',
        }),
    ),
    repositoryName: z.intersection(
      RepositoryNameSchema,
      z.any().meta({ description: 'The repository name.' }),
    ),
    repositoryProvider: z.intersection(
      RepositoryProviderSchema,
      z.any().meta({ description: 'The repository provider.' }),
    ),
    sha: z.intersection(
      SHASchema,
      z.any().meta({ description: 'The secure hash algorithm (SHA) hash for the revision.' }),
    ),
  })
  .meta({ description: 'Revision detail data for a commit and push that activates a sync attempt' })

export type Revision = z.infer<typeof RevisionSchema>

export const ResourceSyncEventSchema = z
  .object({
    event: z.intersection(StringSchema, z.any().meta({ description: 'A resource sync event.' })),
    externalId: z
      .intersection(StringSchema, z.any().meta({ description: 'The external ID for the event.' }))
      .exactOptional(),
    time: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the event occurred.' }),
    ),
    type: z.intersection(StringSchema, z.any().meta({ description: 'The type of event.' })),
  })
  .meta({ description: 'Detail data for a resource sync event.' })

export type ResourceSyncEvent = z.infer<typeof ResourceSyncEventSchema>

export const ResourceSyncEventsSchema = z.array(ResourceSyncEventSchema)

export type ResourceSyncEvents = z.infer<typeof ResourceSyncEventsSchema>

export const ResourceSyncStatusSchema = z.enum(['INITIATED', 'IN_PROGRESS', 'SUCCEEDED', 'FAILED'])

export type ResourceSyncStatus = z.infer<typeof ResourceSyncStatusSchema>

export const ResourceSyncAttemptSchema = z
  .object({
    events: z.intersection(
      ResourceSyncEventsSchema,
      z.any().meta({ description: 'An array of events with detail data.' }),
    ),
    initialRevision: z.intersection(
      RevisionSchema,
      z
        .any()
        .meta({ description: 'Detail data for the initial repository commit, path and push.' }),
    ),
    startedAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the sync attempt started.' }),
    ),
    status: z.intersection(
      ResourceSyncStatusSchema,
      z.any().meta({ description: 'The status of the sync attempt.' }),
    ),
    target: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The resource that is synced to.' }),
    ),
    targetRevision: z.intersection(
      RevisionSchema,
      z.any().meta({ description: 'Detail data for the target revision.' }),
    ),
  })
  .meta({
    description: 'Detail data for a resource sync attempt activated by a push to a repository.',
  })

export type ResourceSyncAttempt = z.infer<typeof ResourceSyncAttemptSchema>

export const GetServiceInstanceSyncStatusOutputSchema = z.object({
  desiredState: z
    .intersection(
      RevisionSchema,
      z
        .any()
        .meta({ description: "The service instance sync desired state that's returned by Proton" }),
    )
    .exactOptional(),
  latestSuccessfulSync: z
    .intersection(
      ResourceSyncAttemptSchema,
      z
        .any()
        .meta({
          description: 'The detailed data of the latest successful sync with the service instance.',
        }),
    )
    .exactOptional(),
  latestSync: z
    .intersection(
      ResourceSyncAttemptSchema,
      z
        .any()
        .meta({ description: 'The detailed data of the latest sync with the service instance.' }),
    )
    .exactOptional(),
})

export type GetServiceInstanceSyncStatusOutput = z.infer<
  typeof GetServiceInstanceSyncStatusOutputSchema
>

export const GetServiceInstanceSyncStatusInputSchema = z.object({
  serviceInstanceName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description: 'The name of the service instance that you want the sync status input for.',
      }),
  ),
  serviceName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the service that the service instance belongs to.' }),
  ),
})

export type GetServiceInstanceSyncStatusInput = z.infer<
  typeof GetServiceInstanceSyncStatusInputSchema
>

export const SyncBlockerContextSchema = z
  .object({
    key: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The key for the sync blocker context.' }),
    ),
    value: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The value of the sync blocker context.' }),
    ),
  })
  .meta({ description: 'Detailed data of the context of the sync blocker.' })

export type SyncBlockerContext = z.infer<typeof SyncBlockerContextSchema>

export const SyncBlockerContextsSchema = z.array(SyncBlockerContextSchema)

export type SyncBlockerContexts = z.infer<typeof SyncBlockerContextsSchema>

export const BlockerStatusSchema = z.enum(['ACTIVE', 'RESOLVED'])

export type BlockerStatus = z.infer<typeof BlockerStatusSchema>

export const BlockerTypeSchema = z.literal('AUTOMATED')

export type BlockerType = z.infer<typeof BlockerTypeSchema>

export const SyncBlockerSchema = z
  .object({
    contexts: z
      .intersection(
        SyncBlockerContextsSchema,
        z.any().meta({ description: 'The contexts for the sync blocker.' }),
      )
      .exactOptional(),
    createdAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the sync blocker was created.' }),
    ),
    createdReason: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The reason why the sync blocker was created.' }),
    ),
    id: z.intersection(StringSchema, z.any().meta({ description: 'The ID of the sync blocker.' })),
    resolvedAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time the sync blocker was resolved.' }),
      )
      .exactOptional(),
    resolvedReason: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The reason the sync blocker was resolved.' }),
      )
      .exactOptional(),
    status: z.intersection(
      BlockerStatusSchema,
      z.any().meta({ description: 'The status of the sync blocker.' }),
    ),
    type: z.intersection(
      BlockerTypeSchema,
      z.any().meta({ description: 'The type of the sync blocker.' }),
    ),
  })
  .meta({ description: 'Detailed data of the sync blocker.' })

export type SyncBlocker = z.infer<typeof SyncBlockerSchema>

export const LatestSyncBlockersSchema = z.array(SyncBlockerSchema)

export type LatestSyncBlockers = z.infer<typeof LatestSyncBlockersSchema>

export const ServiceSyncBlockerSummarySchema = z
  .object({
    latestBlockers: z
      .intersection(
        LatestSyncBlockersSchema,
        z.any().meta({ description: 'The latest active blockers for the synced service.' }),
      )
      .exactOptional(),
    serviceInstanceName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the service instance that you want sync your service configuration with.',
          }),
      )
      .exactOptional(),
    serviceName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the service that you want to get the sync blocker summary for. If given a service instance name and a service name, it will return the blockers only applying to the instance that is blocked.</p> <p>If given only a service name, it will return the blockers that apply to all of the instances. In order to get the blockers for a single instance, you will need to make two distinct calls, one to get the sync blocker summary for the service and the other to get the sync blocker for the service instance.</p>',
        }),
    ),
  })
  .meta({
    description:
      '<p>If a service instance is manually updated, Proton wants to prevent accidentally overriding a manual change.</p> <p>A blocker is created because of the manual update or deletion of a service instance. The summary describes the blocker as being active or resolved.</p>',
  })

export type ServiceSyncBlockerSummary = z.infer<typeof ServiceSyncBlockerSummarySchema>

export const GetServiceSyncBlockerSummaryOutputSchema = z.object({
  serviceSyncBlockerSummary: z
    .intersection(
      ServiceSyncBlockerSummarySchema,
      z
        .any()
        .meta({ description: 'The detailed data of the requested service sync blocker summary.' }),
    )
    .exactOptional(),
})

export type GetServiceSyncBlockerSummaryOutput = z.infer<
  typeof GetServiceSyncBlockerSummaryOutputSchema
>

export const GetServiceSyncBlockerSummaryInputSchema = z.object({
  serviceInstanceName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the service instance that you want to get the service sync blocker summary for. If given bothe the instance name and the service name, only the instance is blocked.',
        }),
    )
    .exactOptional(),
  serviceName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the service that you want to get the service sync blocker summary for. If given only the service name, all instances are blocked.',
      }),
  ),
})

export type GetServiceSyncBlockerSummaryInput = z.infer<
  typeof GetServiceSyncBlockerSummaryInputSchema
>

export const GetServiceSyncConfigOutputSchema = z.object({
  serviceSyncConfig: z
    .intersection(
      ServiceSyncConfigSchema,
      z
        .any()
        .meta({ description: 'The detailed data of the requested service sync configuration.' }),
    )
    .exactOptional(),
})

export type GetServiceSyncConfigOutput = z.infer<typeof GetServiceSyncConfigOutputSchema>

export const GetServiceSyncConfigInputSchema = z.object({
  serviceName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the service that you want to get the service sync configuration for.',
      }),
  ),
})

export type GetServiceSyncConfigInput = z.infer<typeof GetServiceSyncConfigInputSchema>

export const GetServiceTemplateOutputSchema = z.object({
  serviceTemplate: z.intersection(
    ServiceTemplateSchema,
    z.any().meta({ description: 'The detailed data of the requested service template.' }),
  ),
})

export type GetServiceTemplateOutput = z.infer<typeof GetServiceTemplateOutputSchema>

export const GetServiceTemplateInputSchema = z.object({
  name: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description: 'The name of the service template that you want to get detailed data for.',
      }),
  ),
})

export type GetServiceTemplateInput = z.infer<typeof GetServiceTemplateInputSchema>

export const GetServiceTemplateVersionOutputSchema = z.object({
  serviceTemplateVersion: z.intersection(
    ServiceTemplateVersionSchema,
    z.any().meta({ description: 'The detailed data of the requested service template version.' }),
  ),
})

export type GetServiceTemplateVersionOutput = z.infer<typeof GetServiceTemplateVersionOutputSchema>

export const GetServiceTemplateVersionInputSchema = z.object({
  majorVersion: z.intersection(
    TemplateVersionPartSchema,
    z
      .any()
      .meta({
        description:
          'To get service template major version detail data, include <code>major Version</code>.',
      }),
  ),
  minorVersion: z.intersection(
    TemplateVersionPartSchema,
    z
      .any()
      .meta({
        description:
          'To get service template minor version detail data, include <code>minorVersion</code>.',
      }),
  ),
  templateName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the service template a version of which you want to get detailed data for.',
      }),
  ),
})

export type GetServiceTemplateVersionInput = z.infer<typeof GetServiceTemplateVersionInputSchema>

export const GetTemplateSyncConfigOutputSchema = z.object({
  templateSyncConfig: z
    .intersection(
      TemplateSyncConfigSchema,
      z
        .any()
        .meta({
          description: "The template sync configuration detail data that's returned by Proton.",
        }),
    )
    .exactOptional(),
})

export type GetTemplateSyncConfigOutput = z.infer<typeof GetTemplateSyncConfigOutputSchema>

export const GetTemplateSyncConfigInputSchema = z.object({
  templateName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The template name.' }),
  ),
  templateType: z.intersection(
    TemplateTypeSchema,
    z.any().meta({ description: 'The template type.' }),
  ),
})

export type GetTemplateSyncConfigInput = z.infer<typeof GetTemplateSyncConfigInputSchema>

export const GetTemplateSyncStatusOutputSchema = z.object({
  desiredState: z
    .intersection(
      RevisionSchema,
      z.any().meta({ description: "The template sync desired state that's returned by Proton." }),
    )
    .exactOptional(),
  latestSuccessfulSync: z
    .intersection(
      ResourceSyncAttemptSchema,
      z
        .any()
        .meta({
          description: "The details of the last successful sync that's returned by Proton.",
        }),
    )
    .exactOptional(),
  latestSync: z
    .intersection(
      ResourceSyncAttemptSchema,
      z.any().meta({ description: "The details of the last sync that's returned by Proton." }),
    )
    .exactOptional(),
})

export type GetTemplateSyncStatusOutput = z.infer<typeof GetTemplateSyncStatusOutputSchema>

export const GetTemplateSyncStatusInputSchema = z.object({
  templateName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The template name.' }),
  ),
  templateType: z.intersection(
    TemplateTypeSchema,
    z.any().meta({ description: 'The template type.' }),
  ),
  templateVersion: z.intersection(
    TemplateVersionPartSchema,
    z.any().meta({ description: 'The template major version.' }),
  ),
})

export type GetTemplateSyncStatusInput = z.infer<typeof GetTemplateSyncStatusInputSchema>

export const EmptyNextTokenSchema = z.string().length(0)

export type EmptyNextToken = z.infer<typeof EmptyNextTokenSchema>

export const OutputKeySchema = z.string().min(1).max(1024)

export type OutputKey = z.infer<typeof OutputKeySchema>

export const OutputValueStringSchema = z.string().min(1).max(1024)

export type OutputValueString = z.infer<typeof OutputValueStringSchema>

export const OutputSchema = z
  .object({
    key: z
      .intersection(OutputKeySchema, z.any().meta({ description: 'The output key.' }))
      .exactOptional(),
    valueString: z
      .intersection(OutputValueStringSchema, z.any().meta({ description: 'The output value.' }))
      .exactOptional(),
  })
  .meta({ description: 'An infrastructure as code defined resource output.' })

export type Output = z.infer<typeof OutputSchema>

export const OutputsListSchema = z.array(OutputSchema)

export type OutputsList = z.infer<typeof OutputsListSchema>

export const ListComponentOutputsOutputSchema = z.object({
  nextToken: z
    .intersection(
      EmptyNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the location of the next output in the array of outputs, after the list of outputs that was previously requested.',
        }),
    )
    .exactOptional(),
  outputs: z.intersection(
    OutputsListSchema,
    z.any().meta({ description: 'An array of component Infrastructure as Code (IaC) outputs.' }),
  ),
})

export type ListComponentOutputsOutput = z.infer<typeof ListComponentOutputsOutputSchema>

export const ListComponentOutputsInputSchema = z.object({
  componentName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the component whose outputs you want.' }),
  ),
  nextToken: z
    .intersection(
      EmptyNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the location of the next output in the array of outputs, after the list of outputs that was previously requested.',
        }),
    )
    .exactOptional(),
})

export type ListComponentOutputsInput = z.infer<typeof ListComponentOutputsInputSchema>

export const ProvisionedResourceIdentifierSchema = z.string().min(1).max(200)

export type ProvisionedResourceIdentifier = z.infer<typeof ProvisionedResourceIdentifierSchema>

export const ProvisionedResourceNameSchema = z.string().min(1).max(200)

export type ProvisionedResourceName = z.infer<typeof ProvisionedResourceNameSchema>

export const ProvisionedResourceEngineSchema = z
  .enum(['CLOUDFORMATION', 'TERRAFORM'])
  .meta({ description: 'List of provisioning engines' })

export type ProvisionedResourceEngine = z.infer<typeof ProvisionedResourceEngineSchema>

export const ProvisionedResourceSchema = z
  .object({
    identifier: z
      .intersection(
        ProvisionedResourceIdentifierSchema,
        z.any().meta({ description: 'The provisioned resource identifier.' }),
      )
      .exactOptional(),
    name: z
      .intersection(
        ProvisionedResourceNameSchema,
        z.any().meta({ description: 'The provisioned resource name.' }),
      )
      .exactOptional(),
    provisioningEngine: z
      .intersection(
        ProvisionedResourceEngineSchema,
        z
          .any()
          .meta({
            description:
              '<p>The resource provisioning engine. At this time, <code>CLOUDFORMATION</code> can be used for Amazon Web Services-managed provisioning, and <code>TERRAFORM</code> can be used for self-managed provisioning.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-works-prov-methods.html#ag-works-prov-methods-self">Self-managed provisioning</a> in the <i>Proton User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Detail data for a provisioned resource.' })

export type ProvisionedResource = z.infer<typeof ProvisionedResourceSchema>

export const ProvisionedResourceListSchema = z.array(ProvisionedResourceSchema)

export type ProvisionedResourceList = z.infer<typeof ProvisionedResourceListSchema>

export const ListComponentProvisionedResourcesOutputSchema = z.object({
  nextToken: z
    .intersection(
      EmptyNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the location of the next provisioned resource in the array of provisioned resources, after the current requested list of provisioned resources.',
        }),
    )
    .exactOptional(),
  provisionedResources: z.intersection(
    ProvisionedResourceListSchema,
    z.any().meta({ description: 'An array of provisioned resources for a component.' }),
  ),
})

export type ListComponentProvisionedResourcesOutput = z.infer<
  typeof ListComponentProvisionedResourcesOutputSchema
>

export const ListComponentProvisionedResourcesInputSchema = z.object({
  componentName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({ description: 'The name of the component whose provisioned resources you want.' }),
  ),
  nextToken: z
    .intersection(
      EmptyNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the location of the next provisioned resource in the array of provisioned resources, after the list of provisioned resources that was previously requested.',
        }),
    )
    .exactOptional(),
})

export type ListComponentProvisionedResourcesInput = z.infer<
  typeof ListComponentProvisionedResourcesInputSchema
>

export const ComponentSummarySchema = z
  .object({
    arn: z.intersection(
      ComponentArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the component.' }),
    ),
    createdAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the component was created.' }),
    ),
    deploymentStatus: z.intersection(
      DeploymentStatusSchema,
      z.any().meta({ description: 'The component deployment status.' }),
    ),
    deploymentStatusMessage: z
      .intersection(
        StatusMessageSchema,
        z
          .any()
          .meta({ description: 'The message associated with the component deployment status.' }),
      )
      .exactOptional(),
    environmentName: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the Proton environment that this component is associated with.',
        }),
    ),
    lastDeploymentAttemptedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The time when a deployment of the component was last attempted.' }),
      )
      .exactOptional(),
    lastDeploymentSucceededAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The time when the component was last deployed successfully.' }),
      )
      .exactOptional(),
    lastModifiedAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the component was last modified.' }),
    ),
    name: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the component.' }),
    ),
    serviceInstanceName: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the service instance that this component is attached to. Provided when a component is attached to a service instance.',
          }),
      )
      .exactOptional(),
    serviceName: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the service that <code>serviceInstanceName</code> is associated with. Provided when a component is attached to a service instance.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Summary data of an Proton component resource.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
  })

export type ComponentSummary = z.infer<typeof ComponentSummarySchema>

export const ComponentSummaryListSchema = z.array(ComponentSummarySchema)

export type ComponentSummaryList = z.infer<typeof ComponentSummaryListSchema>

export const NextTokenSchema = z.string().regex(/^[A-Za-z0-9+=\/]+$/)

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListComponentsOutputSchema = z.object({
  components: z.intersection(
    ComponentSummaryListSchema,
    z.any().meta({ description: 'An array of components with summary data.' }),
  ),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the location of the next component in the array of components, after the current requested list of components.',
        }),
    )
    .exactOptional(),
})

export type ListComponentsOutput = z.infer<typeof ListComponentsOutputSchema>

export const MaxPageResultsSchema = z.int().min(1).max(100)

export type MaxPageResults = z.infer<typeof MaxPageResultsSchema>

export const ListComponentsInputSchema = z.object({
  environmentName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of an environment for result list filtering. Proton returns components associated with the environment or attached to service instances running in it.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxPageResultsSchema,
      z.any().meta({ description: 'The maximum number of components to list.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the location of the next component in the array of components, after the list of components that was previously requested.',
        }),
    )
    .exactOptional(),
  serviceInstanceName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of a service instance for result list filtering. Proton returns the component attached to the service instance, if any.',
        }),
    )
    .exactOptional(),
  serviceName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of a service for result list filtering. Proton returns components attached to service instances of the service.',
        }),
    )
    .exactOptional(),
})

export type ListComponentsInput = z.infer<typeof ListComponentsInputSchema>

export const EnvironmentAccountConnectionSummarySchema = z
  .object({
    arn: z.intersection(
      EnvironmentAccountConnectionArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the environment account connection.',
        }),
    ),
    componentRoleArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the IAM service role that Proton uses when provisioning directly defined components in the associated environment account. It determines the scope of infrastructure that a component can provision in the account.</p> <p>The environment account connection must have a <code>componentRoleArn</code> to allow directly defined components to be associated with any environments running in the account.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    environmentAccountId: z.intersection(
      AwsAccountIdSchema,
      z
        .any()
        .meta({
          description:
            "The ID of the environment account that's connected to the environment account connection.",
        }),
    ),
    environmentName: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "The name of the environment that's associated with the environment account connection.",
        }),
    ),
    id: z.intersection(
      EnvironmentAccountConnectionIdSchema,
      z.any().meta({ description: 'The ID of the environment account connection.' }),
    ),
    lastModifiedAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The time when the environment account connection was last modified.',
        }),
    ),
    managementAccountId: z.intersection(
      AwsAccountIdSchema,
      z
        .any()
        .meta({
          description:
            "The ID of the management account that's connected to the environment account connection.",
        }),
    ),
    requestedAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The time when the environment account connection request was made.',
        }),
    ),
    roleArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            "The IAM service role that's associated with the environment account connection.",
        }),
    ),
    status: z.intersection(
      EnvironmentAccountConnectionStatusSchema,
      z.any().meta({ description: 'The status of the environment account connection.' }),
    ),
  })
  .meta({ description: 'Summary data of an Proton environment account connection resource.' })

export type EnvironmentAccountConnectionSummary = z.infer<
  typeof EnvironmentAccountConnectionSummarySchema
>

export const EnvironmentAccountConnectionSummaryListSchema = z.array(
  EnvironmentAccountConnectionSummarySchema,
)

export type EnvironmentAccountConnectionSummaryList = z.infer<
  typeof EnvironmentAccountConnectionSummaryListSchema
>

export const ListEnvironmentAccountConnectionsOutputSchema = z.object({
  environmentAccountConnections: z.intersection(
    EnvironmentAccountConnectionSummaryListSchema,
    z
      .any()
      .meta({
        description:
          "An array of environment account connections with details that's returned by Proton. ",
      }),
  ),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the location of the next environment account connection in the array of environment account connections, after the current requested list of environment account connections.',
        }),
    )
    .exactOptional(),
})

export type ListEnvironmentAccountConnectionsOutput = z.infer<
  typeof ListEnvironmentAccountConnectionsOutputSchema
>

export const EnvironmentAccountConnectionRequesterAccountTypeSchema = z.enum([
  'MANAGEMENT_ACCOUNT',
  'ENVIRONMENT_ACCOUNT',
])

export type EnvironmentAccountConnectionRequesterAccountType = z.infer<
  typeof EnvironmentAccountConnectionRequesterAccountTypeSchema
>

export const EnvironmentAccountConnectionStatusListSchema = z.array(
  EnvironmentAccountConnectionStatusSchema,
)

export type EnvironmentAccountConnectionStatusList = z.infer<
  typeof EnvironmentAccountConnectionStatusListSchema
>

export const ListEnvironmentAccountConnectionsInputSchema = z.object({
  environmentName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "The environment name that's associated with each listed environment account connection.",
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxPageResultsSchema,
      z
        .any()
        .meta({ description: 'The maximum number of environment account connections to list.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the location of the next environment account connection in the array of environment account connections, after the list of environment account connections that was previously requested.',
        }),
    )
    .exactOptional(),
  requestedBy: z.intersection(
    EnvironmentAccountConnectionRequesterAccountTypeSchema,
    z
      .any()
      .meta({
        description:
          'The type of account making the <code>ListEnvironmentAccountConnections</code> request.',
      }),
  ),
  statuses: z
    .intersection(
      EnvironmentAccountConnectionStatusListSchema,
      z
        .any()
        .meta({
          description: 'The status details for each listed environment account connection.',
        }),
    )
    .exactOptional(),
})

export type ListEnvironmentAccountConnectionsInput = z.infer<
  typeof ListEnvironmentAccountConnectionsInputSchema
>

export const ListEnvironmentOutputsOutputSchema = z.object({
  nextToken: z
    .intersection(
      EmptyNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the location of the next environment output in the array of environment outputs, after the current requested list of environment outputs.',
        }),
    )
    .exactOptional(),
  outputs: z.intersection(
    OutputsListSchema,
    z.any().meta({ description: 'An array of environment outputs with detail data.' }),
  ),
})

export type ListEnvironmentOutputsOutput = z.infer<typeof ListEnvironmentOutputsOutputSchema>

export const ListEnvironmentOutputsInputSchema = z.object({
  environmentName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The environment name.' }),
  ),
  nextToken: z
    .intersection(
      EmptyNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the location of the next environment output in the array of environment outputs, after the list of environment outputs that was previously requested.',
        }),
    )
    .exactOptional(),
})

export type ListEnvironmentOutputsInput = z.infer<typeof ListEnvironmentOutputsInputSchema>

export const ListEnvironmentProvisionedResourcesOutputSchema = z.object({
  nextToken: z
    .intersection(
      EmptyNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the location of the next environment provisioned resource in the array of provisioned resources, after the current requested list of environment provisioned resources.',
        }),
    )
    .exactOptional(),
  provisionedResources: z.intersection(
    ProvisionedResourceListSchema,
    z.any().meta({ description: 'An array of environment provisioned resources.' }),
  ),
})

export type ListEnvironmentProvisionedResourcesOutput = z.infer<
  typeof ListEnvironmentProvisionedResourcesOutputSchema
>

export const ListEnvironmentProvisionedResourcesInputSchema = z.object({
  environmentName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The environment name.' }),
  ),
  nextToken: z
    .intersection(
      EmptyNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the location of the next environment provisioned resource in the array of environment provisioned resources, after the list of environment provisioned resources that was previously requested.',
        }),
    )
    .exactOptional(),
})

export type ListEnvironmentProvisionedResourcesInput = z.infer<
  typeof ListEnvironmentProvisionedResourcesInputSchema
>

export const EnvironmentTemplateVersionSummarySchema = z
  .object({
    arn: z.intersection(
      EnvironmentTemplateVersionArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the version of an environment template.',
        }),
    ),
    createdAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'The time when the version of an environment template was created.' }),
    ),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A description of the version of an environment template.' }),
      )
      .exactOptional(),
    lastModifiedAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The time when the version of an environment template was last modified.',
        }),
    ),
    majorVersion: z.intersection(
      TemplateVersionPartSchema,
      z
        .any()
        .meta({
          description:
            "The latest major version that's associated with the version of an environment template.",
        }),
    ),
    minorVersion: z.intersection(
      TemplateVersionPartSchema,
      z.any().meta({ description: 'The version of an environment template.' }),
    ),
    recommendedMinorVersion: z
      .intersection(
        TemplateVersionPartSchema,
        z.any().meta({ description: 'The recommended minor version of the environment template.' }),
      )
      .exactOptional(),
    status: z.intersection(
      TemplateVersionStatusSchema,
      z.any().meta({ description: 'The status of the version of an environment template.' }),
    ),
    statusMessage: z
      .intersection(
        StatusMessageSchema,
        z
          .any()
          .meta({ description: 'The status message of the version of an environment template.' }),
      )
      .exactOptional(),
    templateName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the environment template.' }),
    ),
  })
  .meta({ description: 'A summary of the version of an environment template detail data.' })

export type EnvironmentTemplateVersionSummary = z.infer<
  typeof EnvironmentTemplateVersionSummarySchema
>

export const EnvironmentTemplateVersionSummaryListSchema = z.array(
  EnvironmentTemplateVersionSummarySchema,
)

export type EnvironmentTemplateVersionSummaryList = z.infer<
  typeof EnvironmentTemplateVersionSummaryListSchema
>

export const ListEnvironmentTemplateVersionsOutputSchema = z.object({
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the location of the next major or minor version in the array of major or minor versions of an environment template, after the list of major or minor versions that was previously requested.',
        }),
    )
    .exactOptional(),
  templateVersions: z.intersection(
    EnvironmentTemplateVersionSummaryListSchema,
    z
      .any()
      .meta({
        description: 'An array of major or minor versions of an environment template detail data.',
      }),
  ),
})

export type ListEnvironmentTemplateVersionsOutput = z.infer<
  typeof ListEnvironmentTemplateVersionsOutputSchema
>

export const ListEnvironmentTemplateVersionsInputSchema = z.object({
  majorVersion: z
    .intersection(
      TemplateVersionPartSchema,
      z
        .any()
        .meta({
          description:
            '<p>To view a list of minor of versions under a major version of an environment template, include <code>major Version</code>.</p> <p>To view a list of major versions of an environment template, <i>exclude</i> <code>major Version</code>.</p>',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxPageResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of major or minor versions of an environment template to list.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the location of the next major or minor version in the array of major or minor versions of an environment template, after the list of major or minor versions that was previously requested.',
        }),
    )
    .exactOptional(),
  templateName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the environment template.' }),
  ),
})

export type ListEnvironmentTemplateVersionsInput = z.infer<
  typeof ListEnvironmentTemplateVersionsInputSchema
>

export const EnvironmentTemplateSummarySchema = z
  .object({
    arn: z.intersection(
      EnvironmentTemplateArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the environment template.' }),
    ),
    createdAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the environment template was created.' }),
    ),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A description of the environment template.' }),
      )
      .exactOptional(),
    displayName: z
      .intersection(
        DisplayNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the environment template as displayed in the developer interface.',
          }),
      )
      .exactOptional(),
    lastModifiedAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the environment template was last modified.' }),
    ),
    name: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the environment template.' }),
    ),
    provisioning: z
      .intersection(
        ProvisioningSchema,
        z
          .any()
          .meta({
            description:
              'When included, indicates that the environment template is for customer provisioned and managed infrastructure.',
          }),
      )
      .exactOptional(),
    recommendedVersion: z
      .intersection(
        FullTemplateVersionNumberSchema,
        z.any().meta({ description: 'The recommended version of the environment template.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The environment template data.' })

export type EnvironmentTemplateSummary = z.infer<typeof EnvironmentTemplateSummarySchema>

export const EnvironmentTemplateSummaryListSchema = z.array(EnvironmentTemplateSummarySchema)

export type EnvironmentTemplateSummaryList = z.infer<typeof EnvironmentTemplateSummaryListSchema>

export const ListEnvironmentTemplatesOutputSchema = z.object({
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the location of the next environment template in the array of environment templates, after the current requested list of environment templates.',
        }),
    )
    .exactOptional(),
  templates: z.intersection(
    EnvironmentTemplateSummaryListSchema,
    z.any().meta({ description: 'An array of environment templates with detail data.' }),
  ),
})

export type ListEnvironmentTemplatesOutput = z.infer<typeof ListEnvironmentTemplatesOutputSchema>

export const ListEnvironmentTemplatesInputSchema = z.object({
  maxResults: z
    .intersection(
      MaxPageResultsSchema,
      z.any().meta({ description: 'The maximum number of environment templates to list.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the location of the next environment template in the array of environment templates, after the list of environment templates that was previously requested.',
        }),
    )
    .exactOptional(),
})

export type ListEnvironmentTemplatesInput = z.infer<typeof ListEnvironmentTemplatesInputSchema>

export const EnvironmentSummarySchema = z
  .object({
    arn: z.intersection(
      EnvironmentArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the environment.' }),
    ),
    componentRoleArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the IAM service role that Proton uses when provisioning directly defined components in this environment. It determines the scope of infrastructure that a component can provision.</p> <p>The environment must have a <code>componentRoleArn</code> to allow directly defined components to be associated with the environment.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    createdAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the environment was created.' }),
    ),
    deploymentStatus: z.intersection(
      DeploymentStatusSchema,
      z.any().meta({ description: 'The environment deployment status.' }),
    ),
    deploymentStatusMessage: z
      .intersection(
        StatusMessageSchema,
        z.any().meta({ description: 'An environment deployment status message.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the environment.' }),
      )
      .exactOptional(),
    environmentAccountConnectionId: z
      .intersection(
        EnvironmentAccountConnectionIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the environment account connection that the environment is associated with.',
          }),
      )
      .exactOptional(),
    environmentAccountId: z
      .intersection(
        AwsAccountIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the environment account that the environment infrastructure resources are provisioned in.',
          }),
      )
      .exactOptional(),
    lastDeploymentAttemptedAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'The time when a deployment of the environment was last attempted.' }),
    ),
    lastDeploymentSucceededAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'The time when the environment was last deployed successfully.' }),
    ),
    name: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the environment.' }),
    ),
    protonServiceRoleArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Proton service role that allows Proton to make calls to other services on your behalf.',
          }),
      )
      .exactOptional(),
    provisioning: z
      .intersection(
        ProvisioningSchema,
        z
          .any()
          .meta({
            description:
              'When included, indicates that the environment template is for customer provisioned and managed infrastructure.',
          }),
      )
      .exactOptional(),
    templateMajorVersion: z.intersection(
      TemplateVersionPartSchema,
      z.any().meta({ description: 'The major version of the environment template.' }),
    ),
    templateMinorVersion: z.intersection(
      TemplateVersionPartSchema,
      z.any().meta({ description: 'The minor version of the environment template.' }),
    ),
    templateName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the environment template.' }),
    ),
  })
  .meta({
    description:
      'Summary data of an Proton environment resource. An Proton environment is a set of resources shared across Proton services.',
  })

export type EnvironmentSummary = z.infer<typeof EnvironmentSummarySchema>

export const EnvironmentSummaryListSchema = z.array(EnvironmentSummarySchema)

export type EnvironmentSummaryList = z.infer<typeof EnvironmentSummaryListSchema>

export const ListEnvironmentsOutputSchema = z.object({
  environments: z.intersection(
    EnvironmentSummaryListSchema,
    z.any().meta({ description: 'An array of environment detail data summaries.' }),
  ),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the location of the next environment in the array of environments, after the current requested list of environments.',
        }),
    )
    .exactOptional(),
})

export type ListEnvironmentsOutput = z.infer<typeof ListEnvironmentsOutputSchema>

export const EnvironmentTemplateFilterSchema = z
  .object({
    majorVersion: z.intersection(
      TemplateVersionPartSchema,
      z
        .any()
        .meta({
          description: 'Include <code>majorVersion</code> to filter search for a major version.',
        }),
    ),
    templateName: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description: 'Include <code>templateName</code> to filter search for a template name.',
        }),
    ),
  })
  .meta({ description: 'A search filter for environment templates.' })

export type EnvironmentTemplateFilter = z.infer<typeof EnvironmentTemplateFilterSchema>

export const EnvironmentTemplateFilterListSchema = z.array(EnvironmentTemplateFilterSchema)

export type EnvironmentTemplateFilterList = z.infer<typeof EnvironmentTemplateFilterListSchema>

export const ListEnvironmentsInputSchema = z.object({
  environmentTemplates: z
    .intersection(
      EnvironmentTemplateFilterListSchema,
      z.any().meta({ description: 'An array of the versions of the environment template.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxPageResultsSchema,
      z.any().meta({ description: 'The maximum number of environments to list.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the location of the next environment in the array of environments, after the list of environments that was previously requested.',
        }),
    )
    .exactOptional(),
})

export type ListEnvironmentsInput = z.infer<typeof ListEnvironmentsInputSchema>

export const RepositorySummarySchema = z
  .object({
    arn: z.intersection(
      RepositoryArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the linked repository.' }),
    ),
    connectionArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the of your connection that connects Proton to your repository.',
        }),
    ),
    name: z.intersection(
      RepositoryNameSchema,
      z.any().meta({ description: 'The repository name.' }),
    ),
    provider: z.intersection(
      RepositoryProviderSchema,
      z.any().meta({ description: 'The repository provider.' }),
    ),
  })
  .meta({
    description:
      'Summary data of a linked repository—a repository that has been registered with Proton.',
  })

export type RepositorySummary = z.infer<typeof RepositorySummarySchema>

export const RepositorySummaryListSchema = z.array(RepositorySummarySchema)

export type RepositorySummaryList = z.infer<typeof RepositorySummaryListSchema>

export const ListRepositoriesOutputSchema = z.object({
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the location of the next repository in the array of repositories, after the current requested list of repositories. ',
        }),
    )
    .exactOptional(),
  repositories: z.intersection(
    RepositorySummaryListSchema,
    z.any().meta({ description: 'An array of repository links.' }),
  ),
})

export type ListRepositoriesOutput = z.infer<typeof ListRepositoriesOutputSchema>

export const ListRepositoriesInputSchema = z.object({
  maxResults: z
    .intersection(
      MaxPageResultsSchema,
      z.any().meta({ description: 'The maximum number of repositories to list.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the location of the next repository in the array of repositories, after the list of repositories previously requested.',
        }),
    )
    .exactOptional(),
})

export type ListRepositoriesInput = z.infer<typeof ListRepositoriesInputSchema>

export const RepositorySyncDefinitionSchema = z
  .object({
    branch: z.intersection(
      GitBranchNameSchema,
      z.any().meta({ description: 'The repository branch.' }),
    ),
    directory: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The directory in the repository.' }),
    ),
    parent: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The resource that is synced from.' }),
    ),
    target: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The resource that is synced to.' }),
    ),
  })
  .meta({ description: 'A repository sync definition.' })

export type RepositorySyncDefinition = z.infer<typeof RepositorySyncDefinitionSchema>

export const RepositorySyncDefinitionListSchema = z.array(RepositorySyncDefinitionSchema)

export type RepositorySyncDefinitionList = z.infer<typeof RepositorySyncDefinitionListSchema>

export const ListRepositorySyncDefinitionsOutputSchema = z.object({
  nextToken: z
    .intersection(
      EmptyNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the location of the next repository sync definition in the array of repository sync definitions, after the current requested list of repository sync definitions.',
        }),
    )
    .exactOptional(),
  syncDefinitions: z.intersection(
    RepositorySyncDefinitionListSchema,
    z.any().meta({ description: 'An array of repository sync definitions.' }),
  ),
})

export type ListRepositorySyncDefinitionsOutput = z.infer<
  typeof ListRepositorySyncDefinitionsOutputSchema
>

export const ListRepositorySyncDefinitionsInputSchema = z.object({
  nextToken: z
    .intersection(
      EmptyNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the location of the next repository sync definition in the array of repository sync definitions, after the list of repository sync definitions previously requested.',
        }),
    )
    .exactOptional(),
  repositoryName: z.intersection(
    RepositoryNameSchema,
    z.any().meta({ description: 'The repository name.' }),
  ),
  repositoryProvider: z.intersection(
    RepositoryProviderSchema,
    z.any().meta({ description: 'The repository provider.' }),
  ),
  syncType: z.intersection(
    SyncTypeSchema,
    z
      .any()
      .meta({
        description: 'The sync type. The only supported value is <code>TEMPLATE_SYNC</code>.',
      }),
  ),
})

export type ListRepositorySyncDefinitionsInput = z.infer<
  typeof ListRepositorySyncDefinitionsInputSchema
>

export const ListServiceInstanceOutputsOutputSchema = z.object({
  nextToken: z
    .intersection(
      EmptyNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the location of the next output in the array of outputs, after the current requested list of outputs.',
        }),
    )
    .exactOptional(),
  outputs: z.intersection(
    OutputsListSchema,
    z
      .any()
      .meta({ description: 'An array of service instance Infrastructure as Code (IaC) outputs.' }),
  ),
})

export type ListServiceInstanceOutputsOutput = z.infer<
  typeof ListServiceInstanceOutputsOutputSchema
>

export const ListServiceInstanceOutputsInputSchema = z.object({
  nextToken: z
    .intersection(
      EmptyNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the location of the next output in the array of outputs, after the list of outputs that was previously requested.',
        }),
    )
    .exactOptional(),
  serviceInstanceName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the service instance whose outputs you want.' }),
  ),
  serviceName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the service that <code>serviceInstanceName</code> is associated to.',
      }),
  ),
})

export type ListServiceInstanceOutputsInput = z.infer<typeof ListServiceInstanceOutputsInputSchema>

export const ListServiceInstanceProvisionedResourcesOutputSchema = z.object({
  nextToken: z
    .intersection(
      EmptyNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the location of the next provisioned resource in the array of provisioned resources, after the current requested list of provisioned resources.',
        }),
    )
    .exactOptional(),
  provisionedResources: z.intersection(
    ProvisionedResourceListSchema,
    z.any().meta({ description: 'An array of provisioned resources for a service instance.' }),
  ),
})

export type ListServiceInstanceProvisionedResourcesOutput = z.infer<
  typeof ListServiceInstanceProvisionedResourcesOutputSchema
>

export const ListServiceInstanceProvisionedResourcesInputSchema = z.object({
  nextToken: z
    .intersection(
      EmptyNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the location of the next provisioned resource in the array of provisioned resources, after the list of provisioned resources that was previously requested.',
        }),
    )
    .exactOptional(),
  serviceInstanceName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description: 'The name of the service instance whose provisioned resources you want.',
      }),
  ),
  serviceName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the service that <code>serviceInstanceName</code> is associated to.',
      }),
  ),
})

export type ListServiceInstanceProvisionedResourcesInput = z.infer<
  typeof ListServiceInstanceProvisionedResourcesInputSchema
>

export const ServiceInstanceSummarySchema = z
  .object({
    arn: z.intersection(
      ServiceInstanceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the service instance.' }),
    ),
    createdAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the service instance was created.' }),
    ),
    deploymentStatus: z.intersection(
      DeploymentStatusSchema,
      z.any().meta({ description: 'The service instance deployment status.' }),
    ),
    deploymentStatusMessage: z
      .intersection(
        StatusMessageSchema,
        z.any().meta({ description: 'A service instance deployment status message.' }),
      )
      .exactOptional(),
    environmentName: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the environment that the service instance was deployed into.',
        }),
    ),
    lastDeploymentAttemptedAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'The time when a deployment of the service was last attempted.' }),
    ),
    lastDeploymentSucceededAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the service was last deployed successfully.' }),
    ),
    name: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the service instance.' }),
    ),
    serviceName: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({ description: 'The name of the service that the service instance belongs to.' }),
    ),
    templateMajorVersion: z.intersection(
      TemplateVersionPartSchema,
      z.any().meta({ description: 'The service instance template major version.' }),
    ),
    templateMinorVersion: z.intersection(
      TemplateVersionPartSchema,
      z.any().meta({ description: 'The service instance template minor version.' }),
    ),
    templateName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the service template.' }),
    ),
  })
  .meta({ description: 'Summary data of an Proton service instance resource.' })

export type ServiceInstanceSummary = z.infer<typeof ServiceInstanceSummarySchema>

export const ServiceInstanceSummaryListSchema = z.array(ServiceInstanceSummarySchema)

export type ServiceInstanceSummaryList = z.infer<typeof ServiceInstanceSummaryListSchema>

export const ListServiceInstancesOutputSchema = z.object({
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the location of the next service instance in the array of service instances, after the current requested list of service instances.',
        }),
    )
    .exactOptional(),
  serviceInstances: z.intersection(
    ServiceInstanceSummaryListSchema,
    z.any().meta({ description: 'An array of service instances with summary data.' }),
  ),
})

export type ListServiceInstancesOutput = z.infer<typeof ListServiceInstancesOutputSchema>

export const ListServiceInstancesFilterBySchema = z.enum([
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

export type ListServiceInstancesFilterBy = z.infer<typeof ListServiceInstancesFilterBySchema>

export const ListServiceInstancesFilterValueSchema = z.string()

export type ListServiceInstancesFilterValue = z.infer<typeof ListServiceInstancesFilterValueSchema>

export const ListServiceInstancesFilterSchema = z
  .object({
    key: z
      .intersection(
        ListServiceInstancesFilterBySchema,
        z.any().meta({ description: 'The name of a filtering criterion.' }),
      )
      .exactOptional(),
    value: z
      .intersection(
        ListServiceInstancesFilterValueSchema,
        z
          .any()
          .meta({
            description:
              '<p>A value to filter by.</p> <p>With the date/time keys (<code>*At{Before,After}</code>), the value is a valid <a href="https://datatracker.ietf.org/doc/html/rfc3339.html">RFC 3339</a> string with no UTC offset and with an optional fractional precision (for example, <code>1985-04-12T23:20:50.52Z</code>).</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A filtering criterion to scope down the result list of the <a>ListServiceInstances</a> action.',
  })

export type ListServiceInstancesFilter = z.infer<typeof ListServiceInstancesFilterSchema>

export const ListServiceInstancesFilterListSchema = z.array(ListServiceInstancesFilterSchema)

export type ListServiceInstancesFilterList = z.infer<typeof ListServiceInstancesFilterListSchema>

export const ListServiceInstancesSortBySchema = z.enum([
  'name',
  'deploymentStatus',
  'templateName',
  'serviceName',
  'environmentName',
  'lastDeploymentAttemptedAt',
  'createdAt',
])

export type ListServiceInstancesSortBy = z.infer<typeof ListServiceInstancesSortBySchema>

export const SortOrderSchema = z.enum(['ASCENDING', 'DESCENDING'])

export type SortOrder = z.infer<typeof SortOrderSchema>

export const ListServiceInstancesInputSchema = z.object({
  filters: z
    .intersection(
      ListServiceInstancesFilterListSchema,
      z
        .any()
        .meta({
          description:
            'An array of filtering criteria that scope down the result list. By default, all service instances in the Amazon Web Services account are returned.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxPageResultsSchema,
      z.any().meta({ description: 'The maximum number of service instances to list.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the location of the next service in the array of service instances, after the list of service instances that was previously requested.',
        }),
    )
    .exactOptional(),
  serviceName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({ description: 'The name of the service that the service instance belongs to.' }),
    )
    .exactOptional(),
  sortBy: z
    .intersection(
      ListServiceInstancesSortBySchema,
      z
        .any()
        .meta({
          description:
            '<p>The field that the result list is sorted by.</p> <p>When you choose to sort by <code>serviceName</code>, service instances within each service are sorted by service instance name.</p> <p>Default: <code>serviceName</code> </p>',
        }),
    )
    .exactOptional(),
  sortOrder: z
    .intersection(
      SortOrderSchema,
      z
        .any()
        .meta({
          description: '<p>Result list sort order.</p> <p>Default: <code>ASCENDING</code> </p>',
        }),
    )
    .exactOptional(),
})

export type ListServiceInstancesInput = z.infer<typeof ListServiceInstancesInputSchema>

export const ListServicePipelineOutputsOutputSchema = z.object({
  nextToken: z
    .intersection(
      EmptyNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the location of the next output in the array of outputs, after the current requested list of outputs.',
        }),
    )
    .exactOptional(),
  outputs: z.intersection(
    OutputsListSchema,
    z
      .any()
      .meta({ description: 'An array of service pipeline Infrastructure as Code (IaC) outputs.' }),
  ),
})

export type ListServicePipelineOutputsOutput = z.infer<
  typeof ListServicePipelineOutputsOutputSchema
>

export const ListServicePipelineOutputsInputSchema = z.object({
  nextToken: z
    .intersection(
      EmptyNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the location of the next output in the array of outputs, after the list of outputs that was previously requested.',
        }),
    )
    .exactOptional(),
  serviceName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: "The name of the service whose pipeline's outputs you want." }),
  ),
})

export type ListServicePipelineOutputsInput = z.infer<typeof ListServicePipelineOutputsInputSchema>

export const ListServicePipelineProvisionedResourcesOutputSchema = z.object({
  nextToken: z
    .intersection(
      EmptyNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the location of the next provisioned resource in the array of provisioned resources, after the current requested list of provisioned resources.',
        }),
    )
    .exactOptional(),
  provisionedResources: z.intersection(
    ProvisionedResourceListSchema,
    z.any().meta({ description: 'An array of provisioned resources for a service and pipeline.' }),
  ),
})

export type ListServicePipelineProvisionedResourcesOutput = z.infer<
  typeof ListServicePipelineProvisionedResourcesOutputSchema
>

export const ListServicePipelineProvisionedResourcesInputSchema = z.object({
  nextToken: z
    .intersection(
      EmptyNextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the location of the next provisioned resource in the array of provisioned resources, after the list of provisioned resources that was previously requested.',
        }),
    )
    .exactOptional(),
  serviceName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description: "The name of the service whose pipeline's provisioned resources you want.",
      }),
  ),
})

export type ListServicePipelineProvisionedResourcesInput = z.infer<
  typeof ListServicePipelineProvisionedResourcesInputSchema
>

export const ServiceTemplateVersionSummarySchema = z
  .object({
    arn: z.intersection(
      ServiceTemplateVersionArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the version of a service template.',
        }),
    ),
    createdAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the version of a service template was created.' }),
    ),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A description of the version of a service template.' }),
      )
      .exactOptional(),
    lastModifiedAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The time when the version of a service template was last modified.',
        }),
    ),
    majorVersion: z.intersection(
      TemplateVersionPartSchema,
      z
        .any()
        .meta({
          description:
            "The latest major version that's associated with the version of a service template.",
        }),
    ),
    minorVersion: z.intersection(
      TemplateVersionPartSchema,
      z.any().meta({ description: 'The minor version of a service template.' }),
    ),
    recommendedMinorVersion: z
      .intersection(
        TemplateVersionPartSchema,
        z.any().meta({ description: 'The recommended minor version of the service template.' }),
      )
      .exactOptional(),
    status: z.intersection(
      TemplateVersionStatusSchema,
      z.any().meta({ description: 'The service template minor version status.' }),
    ),
    statusMessage: z
      .intersection(
        StatusMessageSchema,
        z.any().meta({ description: 'A service template minor version status message.' }),
      )
      .exactOptional(),
    templateName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the service template.' }),
    ),
  })
  .meta({ description: 'Summary data of an Proton service template version resource.' })

export type ServiceTemplateVersionSummary = z.infer<typeof ServiceTemplateVersionSummarySchema>

export const ServiceTemplateVersionSummaryListSchema = z.array(ServiceTemplateVersionSummarySchema)

export type ServiceTemplateVersionSummaryList = z.infer<
  typeof ServiceTemplateVersionSummaryListSchema
>

export const ListServiceTemplateVersionsOutputSchema = z.object({
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the location of the next major or minor version in the array of major or minor versions of a service template, after the current requested list of service major or minor versions.',
        }),
    )
    .exactOptional(),
  templateVersions: z.intersection(
    ServiceTemplateVersionSummaryListSchema,
    z
      .any()
      .meta({
        description: 'An array of major or minor versions of a service template with detail data.',
      }),
  ),
})

export type ListServiceTemplateVersionsOutput = z.infer<
  typeof ListServiceTemplateVersionsOutputSchema
>

export const ListServiceTemplateVersionsInputSchema = z.object({
  majorVersion: z
    .intersection(
      TemplateVersionPartSchema,
      z
        .any()
        .meta({
          description:
            '<p>To view a list of minor of versions under a major version of a service template, include <code>major Version</code>.</p> <p>To view a list of major versions of a service template, <i>exclude</i> <code>major Version</code>.</p>',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxPageResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of major or minor versions of a service template to list.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the location of the next major or minor version in the array of major or minor versions of a service template, after the list of major or minor versions that was previously requested.',
        }),
    )
    .exactOptional(),
  templateName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the service template.' }),
  ),
})

export type ListServiceTemplateVersionsInput = z.infer<
  typeof ListServiceTemplateVersionsInputSchema
>

export const ServiceTemplateSummarySchema = z
  .object({
    arn: z.intersection(
      ServiceTemplateArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the service template.' }),
    ),
    createdAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the service template was created.' }),
    ),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A description of the service template.' }),
      )
      .exactOptional(),
    displayName: z
      .intersection(
        DisplayNameSchema,
        z
          .any()
          .meta({
            description: 'The service template name as displayed in the developer interface.',
          }),
      )
      .exactOptional(),
    lastModifiedAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the service template was last modified.' }),
    ),
    name: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the service template.' }),
    ),
    pipelineProvisioning: z
      .intersection(
        ProvisioningSchema,
        z
          .any()
          .meta({
            description:
              "If <code>pipelineProvisioning</code> is <code>true</code>, a service pipeline is included in the service template, otherwise a service pipeline <i>isn't</i> included in the service template.",
          }),
      )
      .exactOptional(),
    recommendedVersion: z
      .intersection(
        FullTemplateVersionNumberSchema,
        z.any().meta({ description: 'The recommended version of the service template.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary data of an Proton service template resource.' })

export type ServiceTemplateSummary = z.infer<typeof ServiceTemplateSummarySchema>

export const ServiceTemplateSummaryListSchema = z.array(ServiceTemplateSummarySchema)

export type ServiceTemplateSummaryList = z.infer<typeof ServiceTemplateSummaryListSchema>

export const ListServiceTemplatesOutputSchema = z.object({
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the location of the next service template in the array of service templates, after the current requested list of service templates.',
        }),
    )
    .exactOptional(),
  templates: z.intersection(
    ServiceTemplateSummaryListSchema,
    z.any().meta({ description: 'An array of service templates with detail data.' }),
  ),
})

export type ListServiceTemplatesOutput = z.infer<typeof ListServiceTemplatesOutputSchema>

export const ListServiceTemplatesInputSchema = z.object({
  maxResults: z
    .intersection(
      MaxPageResultsSchema,
      z.any().meta({ description: 'The maximum number of service templates to list.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the location of the next service template in the array of service templates, after the list of service templates previously requested.',
        }),
    )
    .exactOptional(),
})

export type ListServiceTemplatesInput = z.infer<typeof ListServiceTemplatesInputSchema>

export const ServiceSummarySchema = z
  .object({
    arn: z.intersection(
      ServiceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the service.' }),
    ),
    createdAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the service was created.' }),
    ),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A description of the service.' }),
      )
      .exactOptional(),
    lastModifiedAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the service was last modified.' }),
    ),
    name: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the service.' }),
    ),
    status: z.intersection(
      ServiceStatusSchema,
      z.any().meta({ description: 'The status of the service.' }),
    ),
    statusMessage: z
      .intersection(StatusMessageSchema, z.any().meta({ description: 'A service status message.' }))
      .exactOptional(),
    templateName: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the service template.' }),
    ),
  })
  .meta({ description: 'Summary data of an Proton service resource.' })

export type ServiceSummary = z.infer<typeof ServiceSummarySchema>

export const ServiceSummaryListSchema = z.array(ServiceSummarySchema)

export type ServiceSummaryList = z.infer<typeof ServiceSummaryListSchema>

export const ListServicesOutputSchema = z.object({
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the location of the next service in the array of services, after the current requested list of services.',
        }),
    )
    .exactOptional(),
  services: z.intersection(
    ServiceSummaryListSchema,
    z.any().meta({ description: 'An array of services with summaries of detail data.' }),
  ),
})

export type ListServicesOutput = z.infer<typeof ListServicesOutputSchema>

export const ListServicesInputSchema = z.object({
  maxResults: z
    .intersection(
      MaxPageResultsSchema,
      z.any().meta({ description: 'The maximum number of services to list.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the location of the next service in the array of services, after the list of services that was previously requested.',
        }),
    )
    .exactOptional(),
})

export type ListServicesInput = z.infer<typeof ListServicesInputSchema>

export const ListTagsForResourceOutputSchema = z.object({
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the location of the next resource tag in the array of resource tags, after the current requested list of resource tags.',
        }),
    )
    .exactOptional(),
  tags: z.intersection(
    TagListSchema,
    z.any().meta({ description: 'A list of resource tags with detail data.' }),
  ),
})

export type ListTagsForResourceOutput = z.infer<typeof ListTagsForResourceOutputSchema>

export const ListTagsForResourceInputSchema = z.object({
  maxResults: z
    .intersection(
      MaxPageResultsSchema,
      z.any().meta({ description: 'The maximum number of tags to list.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the location of the next resource tag in the array of resource tags, after the list of resource tags that was previously requested.',
        }),
    )
    .exactOptional(),
  resourceArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({ description: 'The Amazon Resource Name (ARN) of the resource for the listed tags.' }),
  ),
})

export type ListTagsForResourceInput = z.infer<typeof ListTagsForResourceInputSchema>

export const NotifyResourceDeploymentStatusChangeOutputSchema = z.object({})

export type NotifyResourceDeploymentStatusChangeOutput = z.infer<
  typeof NotifyResourceDeploymentStatusChangeOutputSchema
>

export const DeploymentIdSchema = z
  .string()
  .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)

export type DeploymentId = z.infer<typeof DeploymentIdSchema>

export const NotifyResourceDeploymentStatusChangeInputOutputsListSchema = z
  .array(OutputSchema)
  .min(0)
  .max(50)

export type NotifyResourceDeploymentStatusChangeInputOutputsList = z.infer<
  typeof NotifyResourceDeploymentStatusChangeInputOutputsListSchema
>

export const ResourceDeploymentStatusSchema = z
  .enum(['IN_PROGRESS', 'FAILED', 'SUCCEEDED'])
  .meta({ description: 'The state that a PR-based deployment can be updated to.' })

export type ResourceDeploymentStatus = z.infer<typeof ResourceDeploymentStatusSchema>

export const NotifyResourceDeploymentStatusChangeInputStatusMessageStringSchema = z
  .string()
  .min(0)
  .max(5000)

export type NotifyResourceDeploymentStatusChangeInputStatusMessageString = z.infer<
  typeof NotifyResourceDeploymentStatusChangeInputStatusMessageStringSchema
>

export const NotifyResourceDeploymentStatusChangeInputSchema = z.object({
  deploymentId: z
    .intersection(
      DeploymentIdSchema,
      z.any().meta({ description: 'The deployment ID for your provisioned resource.' }),
    )
    .exactOptional(),
  outputs: z
    .intersection(
      NotifyResourceDeploymentStatusChangeInputOutputsListSchema,
      z
        .any()
        .meta({
          description:
            "The provisioned resource state change detail data that's returned by Proton.",
        }),
    )
    .exactOptional(),
  resourceArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The provisioned resource Amazon Resource Name (ARN).' }),
  ),
  status: z
    .intersection(
      ResourceDeploymentStatusSchema,
      z.any().meta({ description: 'The status of your provisioned resource.' }),
    )
    .exactOptional(),
  statusMessage: z
    .intersection(
      NotifyResourceDeploymentStatusChangeInputStatusMessageStringSchema,
      z.any().meta({ description: 'The deployment status message for your provisioned resource.' }),
    )
    .exactOptional(),
})

export type NotifyResourceDeploymentStatusChangeInput = z.infer<
  typeof NotifyResourceDeploymentStatusChangeInputSchema
>

export const RejectEnvironmentAccountConnectionOutputSchema = z.object({
  environmentAccountConnection: z.intersection(
    EnvironmentAccountConnectionSchema,
    z
      .any()
      .meta({
        description: "The environment connection account detail data that's returned by Proton.",
      }),
  ),
})

export type RejectEnvironmentAccountConnectionOutput = z.infer<
  typeof RejectEnvironmentAccountConnectionOutputSchema
>

export const RejectEnvironmentAccountConnectionInputSchema = z.object({
  id: z.intersection(
    EnvironmentAccountConnectionIdSchema,
    z.any().meta({ description: 'The ID of the environment account connection to reject.' }),
  ),
})

export type RejectEnvironmentAccountConnectionInput = z.infer<
  typeof RejectEnvironmentAccountConnectionInputSchema
>

export const TagResourceOutputSchema = z.object({})

export type TagResourceOutput = z.infer<typeof TagResourceOutputSchema>

export const TagResourceInputSchema = z.object({
  resourceArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the Proton resource to apply customer tags to.',
      }),
  ),
  tags: z.intersection(
    TagListSchema,
    z.any().meta({ description: 'A list of customer tags to apply to the Proton resource.' }),
  ),
})

export type TagResourceInput = z.infer<typeof TagResourceInputSchema>

export const UntagResourceOutputSchema = z.object({})

export type UntagResourceOutput = z.infer<typeof UntagResourceOutputSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(0).max(50)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceInputSchema = z.object({
  resourceArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) of the resource to remove customer tags from.',
      }),
  ),
  tagKeys: z.intersection(
    TagKeyListSchema,
    z
      .any()
      .meta({
        description:
          'A list of customer tag keys that indicate the customer tags to be removed from the resource.',
      }),
  ),
})

export type UntagResourceInput = z.infer<typeof UntagResourceInputSchema>

export const UpdateAccountSettingsOutputSchema = z.object({
  accountSettings: z.intersection(
    AccountSettingsSchema,
    z
      .any()
      .meta({
        description:
          'The Proton pipeline service role and repository data shared across the Amazon Web Services account.',
      }),
  ),
})

export type UpdateAccountSettingsOutput = z.infer<typeof UpdateAccountSettingsOutputSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const UpdateAccountSettingsInputSchema = z.object({
  deletePipelineProvisioningRepository: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "Set to <code>true</code> to remove a configured pipeline repository from the account settings. Don't set this field if you are updating the configured pipeline repository.",
        }),
    )
    .exactOptional(),
  pipelineCodebuildRoleArn: z
    .intersection(
      RoleArnOrEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the service role you want to use for provisioning pipelines. Proton assumes this role for CodeBuild-based provisioning.',
        }),
    )
    .exactOptional(),
  pipelineProvisioningRepository: z
    .intersection(
      RepositoryBranchInputSchema,
      z
        .any()
        .meta({
          description:
            "<p>A linked repository for pipeline provisioning. Specify it if you have environments configured for self-managed provisioning with services that include pipelines. A linked repository is a repository that has been registered with Proton. For more information, see <a>CreateRepository</a>.</p> <p>To remove a previously configured repository, set <code>deletePipelineProvisioningRepository</code> to <code>true</code>, and don't set <code>pipelineProvisioningRepository</code>.</p>",
        }),
    )
    .exactOptional(),
  pipelineServiceRoleArn: z
    .intersection(
      RoleArnOrEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the service role you want to use for provisioning pipelines. Assumed by Proton for Amazon Web Services-managed provisioning, and by customer-owned automation for self-managed provisioning.</p> <p>To remove a previously configured ARN, specify an empty string.</p>',
        }),
    )
    .exactOptional(),
})

export type UpdateAccountSettingsInput = z.infer<typeof UpdateAccountSettingsInputSchema>

export const UpdateComponentOutputSchema = z.object({
  component: z.intersection(
    ComponentSchema,
    z.any().meta({ description: 'The detailed data of the updated component.' }),
  ),
})

export type UpdateComponentOutput = z.infer<typeof UpdateComponentOutputSchema>

export const ComponentDeploymentUpdateTypeSchema = z.enum(['NONE', 'CURRENT_VERSION'])

export type ComponentDeploymentUpdateType = z.infer<typeof ComponentDeploymentUpdateTypeSchema>

export const ResourceNameOrEmptySchema = z
  .string()
  .regex(/(^$)|^[0-9A-Za-z]+[0-9A-Za-z_\-]*$/)
  .min(0)
  .max(100)

export type ResourceNameOrEmpty = z.infer<typeof ResourceNameOrEmptySchema>

export const UpdateComponentInputSchema = z.object({
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z.any().meta({ description: 'The client token for the updated component.' }),
    )
    .exactOptional(),
  deploymentType: z.intersection(
    ComponentDeploymentUpdateTypeSchema,
    z
      .any()
      .meta({
        description:
          "<p>The deployment type. It defines the mode for updating a component, as follows:</p> <dl> <dt/> <dd> <p> <code>NONE</code> </p> <p>In this mode, a deployment <i>doesn't</i> occur. Only the requested metadata parameters are updated. You can only specify <code>description</code> in this mode.</p> </dd> <dt/> <dd> <p> <code>CURRENT_VERSION</code> </p> <p>In this mode, the component is deployed and updated with the new <code>serviceSpec</code>, <code>templateSource</code>, and/or <code>type</code> that you provide. Only requested parameters are updated.</p> </dd> </dl>",
      }),
  ),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'An optional customer-provided description of the component.' }),
    )
    .exactOptional(),
  name: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the component to update.' }),
  ),
  serviceInstanceName: z
    .intersection(
      ResourceNameOrEmptySchema,
      z
        .any()
        .meta({
          description:
            "The name of the service instance that you want to attach this component to. Don't specify to keep the component's current service instance attachment. Specify an empty string to detach the component from the service instance it's attached to. Specify non-empty values for both <code>serviceInstanceName</code> and <code>serviceName</code> or for neither of them.",
        }),
    )
    .exactOptional(),
  serviceName: z
    .intersection(
      ResourceNameOrEmptySchema,
      z
        .any()
        .meta({
          description:
            "The name of the service that <code>serviceInstanceName</code> is associated with. Don't specify to keep the component's current service instance attachment. Specify an empty string to detach the component from the service instance it's attached to. Specify non-empty values for both <code>serviceInstanceName</code> and <code>serviceName</code> or for neither of them.",
        }),
    )
    .exactOptional(),
  serviceSpec: z
    .intersection(
      SpecContentsSchema,
      z
        .any()
        .meta({
          description:
            'The service spec that you want the component to use to access service inputs. Set this only when the component is attached to a service instance.',
        }),
    )
    .exactOptional(),
  templateFile: z
    .intersection(
      TemplateFileContentsSchema,
      z
        .any()
        .meta({
          description:
            '<p>A path to the Infrastructure as Code (IaC) file describing infrastructure that a custom component provisions.</p> <note> <p>Components support a single IaC file, even if you use Terraform as your template language.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type UpdateComponentInput = z.infer<typeof UpdateComponentInputSchema>

export const UpdateEnvironmentOutputSchema = z.object({
  environment: z.intersection(
    EnvironmentSchema,
    z.any().meta({ description: "The environment detail data that's returned by Proton." }),
  ),
})

export type UpdateEnvironmentOutput = z.infer<typeof UpdateEnvironmentOutputSchema>

export const DeploymentUpdateTypeSchema = z.enum([
  'NONE',
  'CURRENT_VERSION',
  'MINOR_VERSION',
  'MAJOR_VERSION',
])

export type DeploymentUpdateType = z.infer<typeof DeploymentUpdateTypeSchema>

export const UpdateEnvironmentInputSchema = z.object({
  codebuildRoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the IAM service role that allows Proton to provision infrastructure using CodeBuild-based provisioning on your behalf.',
        }),
    )
    .exactOptional(),
  componentRoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the IAM service role that Proton uses when provisioning directly defined components in this environment. It determines the scope of infrastructure that a component can provision.</p> <p>The environment must have a <code>componentRoleArn</code> to allow directly defined components to be associated with the environment.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  deploymentType: z.intersection(
    DeploymentUpdateTypeSchema,
    z
      .any()
      .meta({
        description:
          "<p>There are four modes for updating an environment. The <code>deploymentType</code> field defines the mode.</p> <dl> <dt/> <dd> <p> <code>NONE</code> </p> <p>In this mode, a deployment <i>doesn't</i> occur. Only the requested metadata parameters are updated.</p> </dd> <dt/> <dd> <p> <code>CURRENT_VERSION</code> </p> <p>In this mode, the environment is deployed and updated with the new spec that you provide. Only requested parameters are updated. <i>Don’t</i> include major or minor version parameters when you use this <code>deployment-type</code>.</p> </dd> <dt/> <dd> <p> <code>MINOR_VERSION</code> </p> <p>In this mode, the environment is deployed and updated with the published, recommended (latest) minor version of the current major version in use, by default. You can also specify a different minor version of the current major version in use.</p> </dd> <dt/> <dd> <p> <code>MAJOR_VERSION</code> </p> <p>In this mode, the environment is deployed and updated with the published, recommended (latest) major and minor version of the current template, by default. You can also specify a different major version that is higher than the major version in use and a minor version (optional).</p> </dd> </dl>",
      }),
  ),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of the environment update.' }),
    )
    .exactOptional(),
  environmentAccountConnectionId: z
    .intersection(
      EnvironmentAccountConnectionIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ID of the environment account connection.</p> <p>You can only update to a new environment account connection if it was created in the same environment account that the current environment account connection was created in and is associated with the current environment.</p>',
        }),
    )
    .exactOptional(),
  name: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the environment to update.' }),
  ),
  protonServiceRoleArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Proton service role that allows Proton to make API calls to other services your behalf.',
        }),
    )
    .exactOptional(),
  provisioningRepository: z
    .intersection(
      RepositoryBranchInputSchema,
      z
        .any()
        .meta({
          description:
            'The linked repository that you use to host your rendered infrastructure templates for self-managed provisioning. A linked repository is a repository that has been registered with Proton. For more information, see <a>CreateRepository</a>.',
        }),
    )
    .exactOptional(),
  spec: z
    .intersection(
      SpecContentsSchema,
      z.any().meta({ description: 'The formatted specification that defines the update.' }),
    )
    .exactOptional(),
  templateMajorVersion: z
    .intersection(
      TemplateVersionPartSchema,
      z.any().meta({ description: 'The major version of the environment to update.' }),
    )
    .exactOptional(),
  templateMinorVersion: z
    .intersection(
      TemplateVersionPartSchema,
      z.any().meta({ description: 'The minor version of the environment to update.' }),
    )
    .exactOptional(),
})

export type UpdateEnvironmentInput = z.infer<typeof UpdateEnvironmentInputSchema>

export const UpdateEnvironmentAccountConnectionOutputSchema = z.object({
  environmentAccountConnection: z.intersection(
    EnvironmentAccountConnectionSchema,
    z
      .any()
      .meta({
        description: "The environment account connection detail data that's returned by Proton.",
      }),
  ),
})

export type UpdateEnvironmentAccountConnectionOutput = z.infer<
  typeof UpdateEnvironmentAccountConnectionOutputSchema
>

export const UpdateEnvironmentAccountConnectionInputSchema = z.object({
  codebuildRoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of an IAM service role in the environment account. Proton uses this role to provision infrastructure resources using CodeBuild-based provisioning in the associated environment account.',
        }),
    )
    .exactOptional(),
  componentRoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the IAM service role that Proton uses when provisioning directly defined components in the associated environment account. It determines the scope of infrastructure that a component can provision in the account.</p> <p>The environment account connection must have a <code>componentRoleArn</code> to allow directly defined components to be associated with any environments running in the account.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  id: z.intersection(
    EnvironmentAccountConnectionIdSchema,
    z.any().meta({ description: 'The ID of the environment account connection to update.' }),
  ),
  roleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            "The Amazon Resource Name (ARN) of the IAM service role that's associated with the environment account connection to update.",
        }),
    )
    .exactOptional(),
})

export type UpdateEnvironmentAccountConnectionInput = z.infer<
  typeof UpdateEnvironmentAccountConnectionInputSchema
>

export const UpdateEnvironmentTemplateOutputSchema = z.object({
  environmentTemplate: z.intersection(
    EnvironmentTemplateSchema,
    z
      .any()
      .meta({ description: "The environment template detail data that's returned by Proton." }),
  ),
})

export type UpdateEnvironmentTemplateOutput = z.infer<typeof UpdateEnvironmentTemplateOutputSchema>

export const UpdateEnvironmentTemplateInputSchema = z.object({
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of the environment template update.' }),
    )
    .exactOptional(),
  displayName: z
    .intersection(
      DisplayNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the environment template to update as displayed in the developer interface.',
        }),
    )
    .exactOptional(),
  name: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the environment template to update.' }),
  ),
})

export type UpdateEnvironmentTemplateInput = z.infer<typeof UpdateEnvironmentTemplateInputSchema>

export const UpdateEnvironmentTemplateVersionOutputSchema = z.object({
  environmentTemplateVersion: z.intersection(
    EnvironmentTemplateVersionSchema,
    z
      .any()
      .meta({
        description: "The environment template version detail data that's returned by Proton.",
      }),
  ),
})

export type UpdateEnvironmentTemplateVersionOutput = z.infer<
  typeof UpdateEnvironmentTemplateVersionOutputSchema
>

export const UpdateEnvironmentTemplateVersionInputSchema = z.object({
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of environment template version to update.' }),
    )
    .exactOptional(),
  majorVersion: z.intersection(
    TemplateVersionPartSchema,
    z
      .any()
      .meta({
        description:
          'To update a major version of an environment template, include <code>major Version</code>.',
      }),
  ),
  minorVersion: z.intersection(
    TemplateVersionPartSchema,
    z
      .any()
      .meta({
        description:
          'To update a minor version of an environment template, include <code>minorVersion</code>.',
      }),
  ),
  status: z
    .intersection(
      TemplateVersionStatusSchema,
      z
        .any()
        .meta({ description: 'The status of the environment template minor version to update.' }),
    )
    .exactOptional(),
  templateName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the environment template.' }),
  ),
})

export type UpdateEnvironmentTemplateVersionInput = z.infer<
  typeof UpdateEnvironmentTemplateVersionInputSchema
>

export const UpdateServiceOutputSchema = z.object({
  service: z.intersection(
    ServiceSchema,
    z.any().meta({ description: "The service detail data that's returned by Proton." }),
  ),
})

export type UpdateServiceOutput = z.infer<typeof UpdateServiceOutputSchema>

export const UpdateServiceInputSchema = z.object({
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The edited service description.' }),
    )
    .exactOptional(),
  name: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the service to edit.' }),
  ),
  spec: z
    .intersection(
      SpecContentsSchema,
      z
        .any()
        .meta({
          description:
            'Lists the service instances to add and the existing service instances to remain. Omit the existing service instances to delete from the list. <i>Don\'t</i> include edits to the existing service instances or pipeline. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-svc-update.html">Edit a service</a> in the <i>Proton User Guide</i>.',
        }),
    )
    .exactOptional(),
})

export type UpdateServiceInput = z.infer<typeof UpdateServiceInputSchema>

export const UpdateServiceInstanceOutputSchema = z.object({
  serviceInstance: z.intersection(
    ServiceInstanceSchema,
    z.any().meta({ description: "The service instance summary data that's returned by Proton." }),
  ),
})

export type UpdateServiceInstanceOutput = z.infer<typeof UpdateServiceInstanceOutputSchema>

export const UpdateServiceInstanceInputSchema = z.object({
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z.any().meta({ description: 'The client token of the service instance to update.' }),
    )
    .exactOptional(),
  deploymentType: z.intersection(
    DeploymentUpdateTypeSchema,
    z
      .any()
      .meta({
        description:
          "<p>The deployment type. It defines the mode for updating a service instance, as follows:</p> <dl> <dt/> <dd> <p> <code>NONE</code> </p> <p>In this mode, a deployment <i>doesn't</i> occur. Only the requested metadata parameters are updated.</p> </dd> <dt/> <dd> <p> <code>CURRENT_VERSION</code> </p> <p>In this mode, the service instance is deployed and updated with the new spec that you provide. Only requested parameters are updated. <i>Don’t</i> include major or minor version parameters when you use this deployment type.</p> </dd> <dt/> <dd> <p> <code>MINOR_VERSION</code> </p> <p>In this mode, the service instance is deployed and updated with the published, recommended (latest) minor version of the current major version in use, by default. You can also specify a different minor version of the current major version in use.</p> </dd> <dt/> <dd> <p> <code>MAJOR_VERSION</code> </p> <p>In this mode, the service instance is deployed and updated with the published, recommended (latest) major and minor version of the current template, by default. You can specify a different major version that's higher than the major version in use and a minor version.</p> </dd> </dl>",
      }),
  ),
  name: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the service instance to update.' }),
  ),
  serviceName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the service that the service instance belongs to.' }),
  ),
  spec: z
    .intersection(
      SpecContentsSchema,
      z
        .any()
        .meta({
          description: 'The formatted specification that defines the service instance update.',
        }),
    )
    .exactOptional(),
  templateMajorVersion: z
    .intersection(
      TemplateVersionPartSchema,
      z.any().meta({ description: 'The major version of the service template to update.' }),
    )
    .exactOptional(),
  templateMinorVersion: z
    .intersection(
      TemplateVersionPartSchema,
      z.any().meta({ description: 'The minor version of the service template to update.' }),
    )
    .exactOptional(),
})

export type UpdateServiceInstanceInput = z.infer<typeof UpdateServiceInstanceInputSchema>

export const UpdateServicePipelineOutputSchema = z.object({
  pipeline: z.intersection(
    ServicePipelineSchema,
    z.any().meta({ description: 'The pipeline details that are returned by Proton.' }),
  ),
})

export type UpdateServicePipelineOutput = z.infer<typeof UpdateServicePipelineOutputSchema>

export const UpdateServicePipelineInputSchema = z.object({
  deploymentType: z.intersection(
    DeploymentUpdateTypeSchema,
    z
      .any()
      .meta({
        description:
          "<p>The deployment type.</p> <p>There are four modes for updating a service pipeline. The <code>deploymentType</code> field defines the mode.</p> <dl> <dt/> <dd> <p> <code>NONE</code> </p> <p>In this mode, a deployment <i>doesn't</i> occur. Only the requested metadata parameters are updated.</p> </dd> <dt/> <dd> <p> <code>CURRENT_VERSION</code> </p> <p>In this mode, the service pipeline is deployed and updated with the new spec that you provide. Only requested parameters are updated. <i>Don’t</i> include major or minor version parameters when you use this <code>deployment-type</code>.</p> </dd> <dt/> <dd> <p> <code>MINOR_VERSION</code> </p> <p>In this mode, the service pipeline is deployed and updated with the published, recommended (latest) minor version of the current major version in use, by default. You can specify a different minor version of the current major version in use.</p> </dd> <dt/> <dd> <p> <code>MAJOR_VERSION</code> </p> <p>In this mode, the service pipeline is deployed and updated with the published, recommended (latest) major and minor version of the current template, by default. You can specify a different major version that's higher than the major version in use and a minor version.</p> </dd> </dl>",
      }),
  ),
  serviceName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({ description: 'The name of the service to that the pipeline is associated with.' }),
  ),
  spec: z.intersection(
    SpecContentsSchema,
    z.any().meta({ description: 'The spec for the service pipeline to update.' }),
  ),
  templateMajorVersion: z
    .intersection(
      TemplateVersionPartSchema,
      z
        .any()
        .meta({
          description:
            'The major version of the service template that was used to create the service that the pipeline is associated with.',
        }),
    )
    .exactOptional(),
  templateMinorVersion: z
    .intersection(
      TemplateVersionPartSchema,
      z
        .any()
        .meta({
          description:
            'The minor version of the service template that was used to create the service that the pipeline is associated with.',
        }),
    )
    .exactOptional(),
})

export type UpdateServicePipelineInput = z.infer<typeof UpdateServicePipelineInputSchema>

export const UpdateServiceSyncBlockerOutputSchema = z.object({
  serviceInstanceName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the service instance that you want to update the service sync blocker for.',
        }),
    )
    .exactOptional(),
  serviceName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the service that you want to update the service sync blocker for.',
      }),
  ),
  serviceSyncBlocker: z.intersection(
    SyncBlockerSchema,
    z
      .any()
      .meta({ description: 'The detailed data on the service sync blocker that was updated.' }),
  ),
})

export type UpdateServiceSyncBlockerOutput = z.infer<typeof UpdateServiceSyncBlockerOutputSchema>

export const UpdateServiceSyncBlockerInputSchema = z.object({
  id: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The ID of the service sync blocker.' }),
  ),
  resolvedReason: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The reason the service sync blocker was resolved.' }),
  ),
})

export type UpdateServiceSyncBlockerInput = z.infer<typeof UpdateServiceSyncBlockerInputSchema>

export const UpdateServiceSyncConfigOutputSchema = z.object({
  serviceSyncConfig: z
    .intersection(
      ServiceSyncConfigSchema,
      z.any().meta({ description: 'The detailed data of the Proton Ops file.' }),
    )
    .exactOptional(),
})

export type UpdateServiceSyncConfigOutput = z.infer<typeof UpdateServiceSyncConfigOutputSchema>

export const UpdateServiceSyncConfigInputSchema = z.object({
  branch: z.intersection(
    GitBranchNameSchema,
    z
      .any()
      .meta({
        description: 'The name of the code repository branch where the Proton Ops file is found.',
      }),
  ),
  filePath: z.intersection(
    OpsFilePathSchema,
    z.any().meta({ description: 'The path to the Proton Ops file.' }),
  ),
  repositoryName: z.intersection(
    RepositoryNameSchema,
    z.any().meta({ description: 'The name of the repository where the Proton Ops file is found.' }),
  ),
  repositoryProvider: z.intersection(
    RepositoryProviderSchema,
    z
      .any()
      .meta({
        description: 'The name of the repository provider where the Proton Ops file is found.',
      }),
  ),
  serviceName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the service the Proton Ops file is for.' }),
  ),
})

export type UpdateServiceSyncConfigInput = z.infer<typeof UpdateServiceSyncConfigInputSchema>

export const UpdateServiceTemplateOutputSchema = z.object({
  serviceTemplate: z.intersection(
    ServiceTemplateSchema,
    z.any().meta({ description: "The service template detail data that's returned by Proton." }),
  ),
})

export type UpdateServiceTemplateOutput = z.infer<typeof UpdateServiceTemplateOutputSchema>

export const UpdateServiceTemplateInputSchema = z.object({
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of the service template update.' }),
    )
    .exactOptional(),
  displayName: z
    .intersection(
      DisplayNameSchema,
      z
        .any()
        .meta({
          description:
            "The name of the service template to update that's displayed in the developer interface.",
        }),
    )
    .exactOptional(),
  name: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the service template to update.' }),
  ),
})

export type UpdateServiceTemplateInput = z.infer<typeof UpdateServiceTemplateInputSchema>

export const UpdateServiceTemplateVersionOutputSchema = z.object({
  serviceTemplateVersion: z.intersection(
    ServiceTemplateVersionSchema,
    z
      .any()
      .meta({ description: "The service template version detail data that's returned by Proton." }),
  ),
})

export type UpdateServiceTemplateVersionOutput = z.infer<
  typeof UpdateServiceTemplateVersionOutputSchema
>

export const UpdateServiceTemplateVersionInputSchema = z.object({
  compatibleEnvironmentTemplates: z
    .intersection(
      CompatibleEnvironmentTemplateInputListSchema,
      z
        .any()
        .meta({
          description:
            'An array of environment template objects that are compatible with this service template version. A service instance based on this service template version can run in environments based on compatible templates.',
        }),
    )
    .exactOptional(),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of a service template version to update.' }),
    )
    .exactOptional(),
  majorVersion: z.intersection(
    TemplateVersionPartSchema,
    z
      .any()
      .meta({
        description:
          'To update a major version of a service template, include <code>major Version</code>.',
      }),
  ),
  minorVersion: z.intersection(
    TemplateVersionPartSchema,
    z
      .any()
      .meta({
        description:
          'To update a minor version of a service template, include <code>minorVersion</code>.',
      }),
  ),
  status: z
    .intersection(
      TemplateVersionStatusSchema,
      z.any().meta({ description: 'The status of the service template minor version to update.' }),
    )
    .exactOptional(),
  supportedComponentSources: z
    .intersection(
      ServiceTemplateSupportedComponentSourceInputListSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of supported component sources. Components with supported sources can be attached to service instances based on this service template version.</p> <note> <p>A change to <code>supportedComponentSources</code> doesn\'t impact existing component attachments to instances based on this template version. A change only affects later associations.</p> </note> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  templateName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the service template.' }),
  ),
})

export type UpdateServiceTemplateVersionInput = z.infer<
  typeof UpdateServiceTemplateVersionInputSchema
>

export const UpdateTemplateSyncConfigOutputSchema = z.object({
  templateSyncConfig: z
    .intersection(
      TemplateSyncConfigSchema,
      z
        .any()
        .meta({
          description: "The template sync configuration detail data that's returned by Proton.",
        }),
    )
    .exactOptional(),
})

export type UpdateTemplateSyncConfigOutput = z.infer<typeof UpdateTemplateSyncConfigOutputSchema>

export const UpdateTemplateSyncConfigInputSchema = z.object({
  branch: z.intersection(
    GitBranchNameSchema,
    z.any().meta({ description: 'The repository branch for your template.' }),
  ),
  repositoryName: z.intersection(
    RepositoryNameSchema,
    z
      .any()
      .meta({ description: 'The repository name (for example, <code>myrepos/myrepo</code>).' }),
  ),
  repositoryProvider: z.intersection(
    RepositoryProviderSchema,
    z.any().meta({ description: 'The repository provider.' }),
  ),
  subdirectory: z
    .intersection(
      SubdirectorySchema,
      z
        .any()
        .meta({
          description:
            'A subdirectory path to your template bundle version. When included, limits the template bundle search to this repository directory.',
        }),
    )
    .exactOptional(),
  templateName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The synced template name.' }),
  ),
  templateType: z.intersection(
    TemplateTypeSchema,
    z.any().meta({ description: 'The synced template type.' }),
  ),
})

export type UpdateTemplateSyncConfigInput = z.infer<typeof UpdateTemplateSyncConfigInputSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAwsProton20200720AcceptEnvironmentAccountConnectionHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AwsProton20200720.AcceptEnvironmentAccountConnection'),
    }),
    json: AcceptEnvironmentAccountConnectionInputSchema,
    response: AcceptEnvironmentAccountConnectionOutputSchema,
  })

export const postXAmzTargetAwsProton20200720CancelComponentDeploymentHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.CancelComponentDeployment'),
  }),
  json: CancelComponentDeploymentInputSchema,
  response: CancelComponentDeploymentOutputSchema,
})

export const postXAmzTargetAwsProton20200720CancelEnvironmentDeploymentHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.CancelEnvironmentDeployment'),
  }),
  json: CancelEnvironmentDeploymentInputSchema,
  response: CancelEnvironmentDeploymentOutputSchema,
})

export const postXAmzTargetAwsProton20200720CancelServiceInstanceDeploymentHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.CancelServiceInstanceDeployment'),
  }),
  json: CancelServiceInstanceDeploymentInputSchema,
  response: CancelServiceInstanceDeploymentOutputSchema,
})

export const postXAmzTargetAwsProton20200720CancelServicePipelineDeploymentHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.CancelServicePipelineDeployment'),
  }),
  json: CancelServicePipelineDeploymentInputSchema,
  response: CancelServicePipelineDeploymentOutputSchema,
})

export const postXAmzTargetAwsProton20200720CreateComponentHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.CreateComponent'),
  }),
  json: CreateComponentInputSchema,
  response: CreateComponentOutputSchema,
})

export const postXAmzTargetAwsProton20200720CreateEnvironmentHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.CreateEnvironment'),
  }),
  json: CreateEnvironmentInputSchema,
  response: CreateEnvironmentOutputSchema,
})

export const postXAmzTargetAwsProton20200720CreateEnvironmentAccountConnectionHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AwsProton20200720.CreateEnvironmentAccountConnection'),
    }),
    json: CreateEnvironmentAccountConnectionInputSchema,
    response: CreateEnvironmentAccountConnectionOutputSchema,
  })

export const postXAmzTargetAwsProton20200720CreateEnvironmentTemplateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.CreateEnvironmentTemplate'),
  }),
  json: CreateEnvironmentTemplateInputSchema,
  response: CreateEnvironmentTemplateOutputSchema,
})

export const postXAmzTargetAwsProton20200720CreateEnvironmentTemplateVersionHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AwsProton20200720.CreateEnvironmentTemplateVersion'),
    }),
    json: CreateEnvironmentTemplateVersionInputSchema,
    response: CreateEnvironmentTemplateVersionOutputSchema,
  },
)

export const postXAmzTargetAwsProton20200720CreateRepositoryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.CreateRepository'),
  }),
  json: CreateRepositoryInputSchema,
  response: CreateRepositoryOutputSchema,
})

export const postXAmzTargetAwsProton20200720CreateServiceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.CreateService'),
  }),
  json: CreateServiceInputSchema,
  response: CreateServiceOutputSchema,
})

export const postXAmzTargetAwsProton20200720CreateServiceInstanceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.CreateServiceInstance'),
  }),
  json: CreateServiceInstanceInputSchema,
  response: CreateServiceInstanceOutputSchema,
})

export const postXAmzTargetAwsProton20200720CreateServiceSyncConfigHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.CreateServiceSyncConfig'),
  }),
  json: CreateServiceSyncConfigInputSchema,
  response: CreateServiceSyncConfigOutputSchema,
})

export const postXAmzTargetAwsProton20200720CreateServiceTemplateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.CreateServiceTemplate'),
  }),
  json: CreateServiceTemplateInputSchema,
  response: CreateServiceTemplateOutputSchema,
})

export const postXAmzTargetAwsProton20200720CreateServiceTemplateVersionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.CreateServiceTemplateVersion'),
  }),
  json: CreateServiceTemplateVersionInputSchema,
  response: CreateServiceTemplateVersionOutputSchema,
})

export const postXAmzTargetAwsProton20200720CreateTemplateSyncConfigHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.CreateTemplateSyncConfig'),
  }),
  json: CreateTemplateSyncConfigInputSchema,
  response: CreateTemplateSyncConfigOutputSchema,
})

export const postXAmzTargetAwsProton20200720DeleteComponentHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.DeleteComponent'),
  }),
  json: DeleteComponentInputSchema,
  response: DeleteComponentOutputSchema,
})

export const postXAmzTargetAwsProton20200720DeleteEnvironmentHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.DeleteEnvironment'),
  }),
  json: DeleteEnvironmentInputSchema,
  response: DeleteEnvironmentOutputSchema,
})

export const postXAmzTargetAwsProton20200720DeleteEnvironmentAccountConnectionHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AwsProton20200720.DeleteEnvironmentAccountConnection'),
    }),
    json: DeleteEnvironmentAccountConnectionInputSchema,
    response: DeleteEnvironmentAccountConnectionOutputSchema,
  })

export const postXAmzTargetAwsProton20200720DeleteEnvironmentTemplateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.DeleteEnvironmentTemplate'),
  }),
  json: DeleteEnvironmentTemplateInputSchema,
  response: DeleteEnvironmentTemplateOutputSchema,
})

export const postXAmzTargetAwsProton20200720DeleteEnvironmentTemplateVersionHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AwsProton20200720.DeleteEnvironmentTemplateVersion'),
    }),
    json: DeleteEnvironmentTemplateVersionInputSchema,
    response: DeleteEnvironmentTemplateVersionOutputSchema,
  },
)

export const postXAmzTargetAwsProton20200720DeleteRepositoryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.DeleteRepository'),
  }),
  json: DeleteRepositoryInputSchema,
  response: DeleteRepositoryOutputSchema,
})

export const postXAmzTargetAwsProton20200720DeleteServiceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.DeleteService'),
  }),
  json: DeleteServiceInputSchema,
  response: DeleteServiceOutputSchema,
})

export const postXAmzTargetAwsProton20200720DeleteServiceSyncConfigHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.DeleteServiceSyncConfig'),
  }),
  json: DeleteServiceSyncConfigInputSchema,
  response: DeleteServiceSyncConfigOutputSchema,
})

export const postXAmzTargetAwsProton20200720DeleteServiceTemplateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.DeleteServiceTemplate'),
  }),
  json: DeleteServiceTemplateInputSchema,
  response: DeleteServiceTemplateOutputSchema,
})

export const postXAmzTargetAwsProton20200720DeleteServiceTemplateVersionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.DeleteServiceTemplateVersion'),
  }),
  json: DeleteServiceTemplateVersionInputSchema,
  response: DeleteServiceTemplateVersionOutputSchema,
})

export const postXAmzTargetAwsProton20200720DeleteTemplateSyncConfigHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.DeleteTemplateSyncConfig'),
  }),
  json: DeleteTemplateSyncConfigInputSchema,
  response: DeleteTemplateSyncConfigOutputSchema,
})

export const postXAmzTargetAwsProton20200720GetAccountSettingsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.GetAccountSettings'),
  }),
  json: GetAccountSettingsInputSchema,
  response: GetAccountSettingsOutputSchema,
})

export const postXAmzTargetAwsProton20200720GetComponentHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.GetComponent'),
  }),
  json: GetComponentInputSchema,
  response: GetComponentOutputSchema,
})

export const postXAmzTargetAwsProton20200720GetEnvironmentHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.GetEnvironment'),
  }),
  json: GetEnvironmentInputSchema,
  response: GetEnvironmentOutputSchema,
})

export const postXAmzTargetAwsProton20200720GetEnvironmentAccountConnectionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.GetEnvironmentAccountConnection'),
  }),
  json: GetEnvironmentAccountConnectionInputSchema,
  response: GetEnvironmentAccountConnectionOutputSchema,
})

export const postXAmzTargetAwsProton20200720GetEnvironmentTemplateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.GetEnvironmentTemplate'),
  }),
  json: GetEnvironmentTemplateInputSchema,
  response: GetEnvironmentTemplateOutputSchema,
})

export const postXAmzTargetAwsProton20200720GetEnvironmentTemplateVersionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.GetEnvironmentTemplateVersion'),
  }),
  json: GetEnvironmentTemplateVersionInputSchema,
  response: GetEnvironmentTemplateVersionOutputSchema,
})

export const postXAmzTargetAwsProton20200720GetRepositoryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.GetRepository'),
  }),
  json: GetRepositoryInputSchema,
  response: GetRepositoryOutputSchema,
})

export const postXAmzTargetAwsProton20200720GetRepositorySyncStatusHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.GetRepositorySyncStatus'),
  }),
  json: GetRepositorySyncStatusInputSchema,
  response: GetRepositorySyncStatusOutputSchema,
})

export const postXAmzTargetAwsProton20200720GetResourcesSummaryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.GetResourcesSummary'),
  }),
  json: GetResourcesSummaryInputSchema,
  response: GetResourcesSummaryOutputSchema,
})

export const postXAmzTargetAwsProton20200720GetServiceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.GetService'),
  }),
  json: GetServiceInputSchema,
  response: GetServiceOutputSchema,
})

export const postXAmzTargetAwsProton20200720GetServiceInstanceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.GetServiceInstance'),
  }),
  json: GetServiceInstanceInputSchema,
  response: GetServiceInstanceOutputSchema,
})

export const postXAmzTargetAwsProton20200720GetServiceInstanceSyncStatusHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.GetServiceInstanceSyncStatus'),
  }),
  json: GetServiceInstanceSyncStatusInputSchema,
  response: GetServiceInstanceSyncStatusOutputSchema,
})

export const postXAmzTargetAwsProton20200720GetServiceSyncBlockerSummaryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.GetServiceSyncBlockerSummary'),
  }),
  json: GetServiceSyncBlockerSummaryInputSchema,
  response: GetServiceSyncBlockerSummaryOutputSchema,
})

export const postXAmzTargetAwsProton20200720GetServiceSyncConfigHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.GetServiceSyncConfig'),
  }),
  json: GetServiceSyncConfigInputSchema,
  response: GetServiceSyncConfigOutputSchema,
})

export const postXAmzTargetAwsProton20200720GetServiceTemplateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.GetServiceTemplate'),
  }),
  json: GetServiceTemplateInputSchema,
  response: GetServiceTemplateOutputSchema,
})

export const postXAmzTargetAwsProton20200720GetServiceTemplateVersionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.GetServiceTemplateVersion'),
  }),
  json: GetServiceTemplateVersionInputSchema,
  response: GetServiceTemplateVersionOutputSchema,
})

export const postXAmzTargetAwsProton20200720GetTemplateSyncConfigHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.GetTemplateSyncConfig'),
  }),
  json: GetTemplateSyncConfigInputSchema,
  response: GetTemplateSyncConfigOutputSchema,
})

export const postXAmzTargetAwsProton20200720GetTemplateSyncStatusHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.GetTemplateSyncStatus'),
  }),
  json: GetTemplateSyncStatusInputSchema,
  response: GetTemplateSyncStatusOutputSchema,
})

export const postXAmzTargetAwsProton20200720ListComponentOutputsHandler = defineHandler({
  query: z.object({ nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.ListComponentOutputs'),
  }),
  json: ListComponentOutputsInputSchema,
  response: ListComponentOutputsOutputSchema,
})

export const postXAmzTargetAwsProton20200720ListComponentProvisionedResourcesHandler =
  defineHandler({
    query: z.object({ nextToken: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AwsProton20200720.ListComponentProvisionedResources'),
    }),
    json: ListComponentProvisionedResourcesInputSchema,
    response: ListComponentProvisionedResourcesOutputSchema,
  })

export const postXAmzTargetAwsProton20200720ListComponentsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.ListComponents'),
  }),
  json: ListComponentsInputSchema,
  response: ListComponentsOutputSchema,
})

export const postXAmzTargetAwsProton20200720ListEnvironmentAccountConnectionsHandler =
  defineHandler({
    query: z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AwsProton20200720.ListEnvironmentAccountConnections'),
    }),
    json: ListEnvironmentAccountConnectionsInputSchema,
    response: ListEnvironmentAccountConnectionsOutputSchema,
  })

export const postXAmzTargetAwsProton20200720ListEnvironmentOutputsHandler = defineHandler({
  query: z.object({ nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.ListEnvironmentOutputs'),
  }),
  json: ListEnvironmentOutputsInputSchema,
  response: ListEnvironmentOutputsOutputSchema,
})

export const postXAmzTargetAwsProton20200720ListEnvironmentProvisionedResourcesHandler =
  defineHandler({
    query: z.object({ nextToken: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AwsProton20200720.ListEnvironmentProvisionedResources'),
    }),
    json: ListEnvironmentProvisionedResourcesInputSchema,
    response: ListEnvironmentProvisionedResourcesOutputSchema,
  })

export const postXAmzTargetAwsProton20200720ListEnvironmentTemplateVersionsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.ListEnvironmentTemplateVersions'),
  }),
  json: ListEnvironmentTemplateVersionsInputSchema,
  response: ListEnvironmentTemplateVersionsOutputSchema,
})

export const postXAmzTargetAwsProton20200720ListEnvironmentTemplatesHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.ListEnvironmentTemplates'),
  }),
  json: ListEnvironmentTemplatesInputSchema,
  response: ListEnvironmentTemplatesOutputSchema,
})

export const postXAmzTargetAwsProton20200720ListEnvironmentsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.ListEnvironments'),
  }),
  json: ListEnvironmentsInputSchema,
  response: ListEnvironmentsOutputSchema,
})

export const postXAmzTargetAwsProton20200720ListRepositoriesHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.ListRepositories'),
  }),
  json: ListRepositoriesInputSchema,
  response: ListRepositoriesOutputSchema,
})

export const postXAmzTargetAwsProton20200720ListRepositorySyncDefinitionsHandler = defineHandler({
  query: z.object({ nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.ListRepositorySyncDefinitions'),
  }),
  json: ListRepositorySyncDefinitionsInputSchema,
  response: ListRepositorySyncDefinitionsOutputSchema,
})

export const postXAmzTargetAwsProton20200720ListServiceInstanceOutputsHandler = defineHandler({
  query: z.object({ nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.ListServiceInstanceOutputs'),
  }),
  json: ListServiceInstanceOutputsInputSchema,
  response: ListServiceInstanceOutputsOutputSchema,
})

export const postXAmzTargetAwsProton20200720ListServiceInstanceProvisionedResourcesHandler =
  defineHandler({
    query: z.object({ nextToken: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AwsProton20200720.ListServiceInstanceProvisionedResources'),
    }),
    json: ListServiceInstanceProvisionedResourcesInputSchema,
    response: ListServiceInstanceProvisionedResourcesOutputSchema,
  })

export const postXAmzTargetAwsProton20200720ListServiceInstancesHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.ListServiceInstances'),
  }),
  json: ListServiceInstancesInputSchema,
  response: ListServiceInstancesOutputSchema,
})

export const postXAmzTargetAwsProton20200720ListServicePipelineOutputsHandler = defineHandler({
  query: z.object({ nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.ListServicePipelineOutputs'),
  }),
  json: ListServicePipelineOutputsInputSchema,
  response: ListServicePipelineOutputsOutputSchema,
})

export const postXAmzTargetAwsProton20200720ListServicePipelineProvisionedResourcesHandler =
  defineHandler({
    query: z.object({ nextToken: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AwsProton20200720.ListServicePipelineProvisionedResources'),
    }),
    json: ListServicePipelineProvisionedResourcesInputSchema,
    response: ListServicePipelineProvisionedResourcesOutputSchema,
  })

export const postXAmzTargetAwsProton20200720ListServiceTemplateVersionsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.ListServiceTemplateVersions'),
  }),
  json: ListServiceTemplateVersionsInputSchema,
  response: ListServiceTemplateVersionsOutputSchema,
})

export const postXAmzTargetAwsProton20200720ListServiceTemplatesHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.ListServiceTemplates'),
  }),
  json: ListServiceTemplatesInputSchema,
  response: ListServiceTemplatesOutputSchema,
})

export const postXAmzTargetAwsProton20200720ListServicesHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.ListServices'),
  }),
  json: ListServicesInputSchema,
  response: ListServicesOutputSchema,
})

export const postXAmzTargetAwsProton20200720ListTagsForResourceHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.ListTagsForResource'),
  }),
  json: ListTagsForResourceInputSchema,
  response: ListTagsForResourceOutputSchema,
})

export const postXAmzTargetAwsProton20200720NotifyResourceDeploymentStatusChangeHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AwsProton20200720.NotifyResourceDeploymentStatusChange'),
    }),
    json: NotifyResourceDeploymentStatusChangeInputSchema,
    response: NotifyResourceDeploymentStatusChangeOutputSchema,
  })

export const postXAmzTargetAwsProton20200720RejectEnvironmentAccountConnectionHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AwsProton20200720.RejectEnvironmentAccountConnection'),
    }),
    json: RejectEnvironmentAccountConnectionInputSchema,
    response: RejectEnvironmentAccountConnectionOutputSchema,
  })

export const postXAmzTargetAwsProton20200720TagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.TagResource'),
  }),
  json: TagResourceInputSchema,
  response: TagResourceOutputSchema,
})

export const postXAmzTargetAwsProton20200720UntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.UntagResource'),
  }),
  json: UntagResourceInputSchema,
  response: UntagResourceOutputSchema,
})

export const postXAmzTargetAwsProton20200720UpdateAccountSettingsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.UpdateAccountSettings'),
  }),
  json: UpdateAccountSettingsInputSchema,
  response: UpdateAccountSettingsOutputSchema,
})

export const postXAmzTargetAwsProton20200720UpdateComponentHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.UpdateComponent'),
  }),
  json: UpdateComponentInputSchema,
  response: UpdateComponentOutputSchema,
})

export const postXAmzTargetAwsProton20200720UpdateEnvironmentHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.UpdateEnvironment'),
  }),
  json: UpdateEnvironmentInputSchema,
  response: UpdateEnvironmentOutputSchema,
})

export const postXAmzTargetAwsProton20200720UpdateEnvironmentAccountConnectionHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AwsProton20200720.UpdateEnvironmentAccountConnection'),
    }),
    json: UpdateEnvironmentAccountConnectionInputSchema,
    response: UpdateEnvironmentAccountConnectionOutputSchema,
  })

export const postXAmzTargetAwsProton20200720UpdateEnvironmentTemplateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.UpdateEnvironmentTemplate'),
  }),
  json: UpdateEnvironmentTemplateInputSchema,
  response: UpdateEnvironmentTemplateOutputSchema,
})

export const postXAmzTargetAwsProton20200720UpdateEnvironmentTemplateVersionHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AwsProton20200720.UpdateEnvironmentTemplateVersion'),
    }),
    json: UpdateEnvironmentTemplateVersionInputSchema,
    response: UpdateEnvironmentTemplateVersionOutputSchema,
  },
)

export const postXAmzTargetAwsProton20200720UpdateServiceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.UpdateService'),
  }),
  json: UpdateServiceInputSchema,
  response: UpdateServiceOutputSchema,
})

export const postXAmzTargetAwsProton20200720UpdateServiceInstanceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.UpdateServiceInstance'),
  }),
  json: UpdateServiceInstanceInputSchema,
  response: UpdateServiceInstanceOutputSchema,
})

export const postXAmzTargetAwsProton20200720UpdateServicePipelineHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.UpdateServicePipeline'),
  }),
  json: UpdateServicePipelineInputSchema,
  response: UpdateServicePipelineOutputSchema,
})

export const postXAmzTargetAwsProton20200720UpdateServiceSyncBlockerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.UpdateServiceSyncBlocker'),
  }),
  json: UpdateServiceSyncBlockerInputSchema,
  response: UpdateServiceSyncBlockerOutputSchema,
})

export const postXAmzTargetAwsProton20200720UpdateServiceSyncConfigHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.UpdateServiceSyncConfig'),
  }),
  json: UpdateServiceSyncConfigInputSchema,
  response: UpdateServiceSyncConfigOutputSchema,
})

export const postXAmzTargetAwsProton20200720UpdateServiceTemplateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.UpdateServiceTemplate'),
  }),
  json: UpdateServiceTemplateInputSchema,
  response: UpdateServiceTemplateOutputSchema,
})

export const postXAmzTargetAwsProton20200720UpdateServiceTemplateVersionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.UpdateServiceTemplateVersion'),
  }),
  json: UpdateServiceTemplateVersionInputSchema,
  response: UpdateServiceTemplateVersionOutputSchema,
})

export const postXAmzTargetAwsProton20200720UpdateTemplateSyncConfigHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AwsProton20200720.UpdateTemplateSyncConfig'),
  }),
  json: UpdateTemplateSyncConfigInputSchema,
  response: UpdateTemplateSyncConfigOutputSchema,
})
