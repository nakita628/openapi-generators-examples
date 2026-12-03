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

export const CancelJobResponseSchema = Type.Object({}, { ref: 'CancelJobResponse', examples: [{}] })

export type CancelJobResponse = Static<typeof CancelJobResponseSchema>

export const ClientExceptionSchema = Type.Any({ ref: 'ClientException' })

export type ClientException = Static<typeof ClientExceptionSchema>

export const ServerExceptionSchema = Type.Any({ ref: 'ServerException' })

export type ServerException = Static<typeof ServerExceptionSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const CreateComputeEnvironmentResponseSchema = Type.Object(
  {
    computeEnvironmentName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the compute environment. It can be up to 128 characters long. It can contain uppercase and lowercase letters, numbers, hyphens (-), and underscores (_).',
        }),
      ]),
    ),
    computeEnvironmentArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the compute environment.' }),
      ]),
    ),
  },
  {
    ref: 'CreateComputeEnvironmentResponse',
    examples: [
      {
        computeEnvironmentArn: 'arn:aws:batch:us-east-1:012345678910:compute-environment/M4Spot',
        computeEnvironmentName: 'M4Spot',
      },
    ],
  },
)

export type CreateComputeEnvironmentResponse = Static<typeof CreateComputeEnvironmentResponseSchema>

export const CRTypeSchema = Type.Union(
  [
    Type.Literal('EC2'),
    Type.Literal('SPOT'),
    Type.Literal('FARGATE'),
    Type.Literal('FARGATE_SPOT'),
  ],
  { ref: 'CRType' },
)

export type CRType = Static<typeof CRTypeSchema>

export const CRAllocationStrategySchema = Type.Union(
  [
    Type.Literal('BEST_FIT'),
    Type.Literal('BEST_FIT_PROGRESSIVE'),
    Type.Literal('SPOT_CAPACITY_OPTIMIZED'),
    Type.Literal('SPOT_PRICE_CAPACITY_OPTIMIZED'),
  ],
  { ref: 'CRAllocationStrategy' },
)

export type CRAllocationStrategy = Static<typeof CRAllocationStrategySchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const StringListSchema = Type.Array(StringSchema, { ref: 'StringList' })

export type StringList = Static<typeof StringListSchema>

export const TagsMapSchema = Type.Record(Type.String(), StringSchema, { ref: 'TagsMap' })

export type TagsMap = Static<typeof TagsMapSchema>

export const LaunchTemplateSpecificationSchema = Type.Object(
  {
    launchTemplateId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the launch template.' })]),
    ),
    launchTemplateName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the launch template.' })]),
    ),
    version: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The version number of the launch template, <code>$Latest</code>, or <code>$Default</code>.</p> <p>If the value is <code>$Latest</code>, the latest version of the launch template is used. If the value is <code>$Default</code>, the default version of the launch template is used.</p> <important> <p>If the AMI ID that's used in a compute environment is from the launch template, the AMI isn't changed when the compute environment is updated. It's only changed if the <code>updateToLatestImageVersion</code> parameter for the compute environment is set to <code>true</code>. During an infrastructure update, if either <code>$Latest</code> or <code>$Default</code> is specified, Batch re-evaluates the launch template version, and it might use a different version of the launch template. This is the case even if the launch template isn't specified in the update. When updating a compute environment, changing the launch template requires an infrastructure update of the compute environment. For more information, see <a href=\"https://docs.aws.amazon.com/batch/latest/userguide/updating-compute-environments.html\">Updating compute environments</a> in the <i>Batch User Guide</i>.</p> </important> <p>Default: <code>$Default</code>.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'LaunchTemplateSpecification',
    description:
      "<p>An object that represents a launch template that's associated with a compute resource. You must specify either the launch template ID or launch template name in the request, but not both.</p> <p>If security groups are specified using both the <code>securityGroupIds</code> parameter of <code>CreateComputeEnvironment</code> and the launch template, the values in the <code>securityGroupIds</code> parameter of <code>CreateComputeEnvironment</code> will be used.</p> <note> <p>This object isn't applicable to jobs that are running on Fargate resources.</p> </note>",
  },
)

export type LaunchTemplateSpecification = Static<typeof LaunchTemplateSpecificationSchema>

export const ImageTypeSchema = Type.String({ ref: 'ImageType', minLength: 1, maxLength: 256 })

export type ImageType = Static<typeof ImageTypeSchema>

export const ImageIdOverrideSchema = Type.String({
  ref: 'ImageIdOverride',
  minLength: 1,
  maxLength: 256,
})

export type ImageIdOverride = Static<typeof ImageIdOverrideSchema>

export const KubernetesVersionSchema = Type.String({
  ref: 'KubernetesVersion',
  minLength: 1,
  maxLength: 256,
})

export type KubernetesVersion = Static<typeof KubernetesVersionSchema>

export const Ec2ConfigurationSchema = Type.Object(
  {
    imageType: Type.Intersect([
      ImageTypeSchema,
      Type.Any({
        description:
          '<p>The image type to match with the instance type to select an AMI. The supported values are different for <code>ECS</code> and <code>EKS</code> resources.</p> <dl> <dt>ECS</dt> <dd> <p>If the <code>imageIdOverride</code> parameter isn\'t specified, then a recent <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-optimized_AMI.html#al2ami">Amazon ECS-optimized Amazon Linux 2 AMI</a> (<code>ECS_AL2</code>) is used. If a new image type is specified in an update, but neither an <code>imageId</code> nor a <code>imageIdOverride</code> parameter is specified, then the latest Amazon ECS optimized AMI for that image type that\'s supported by Batch is used.</p> <dl> <dt>ECS_AL2</dt> <dd> <p> <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-optimized_AMI.html#al2ami">Amazon Linux 2</a>: Default for all non-GPU instance families.</p> </dd> <dt>ECS_AL2_NVIDIA</dt> <dd> <p> <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-optimized_AMI.html#gpuami">Amazon Linux 2 (GPU)</a>: Default for all GPU instance families (for example <code>P4</code> and <code>G4</code>) and can be used for all non Amazon Web Services Graviton-based instance types.</p> </dd> <dt>ECS_AL1</dt> <dd> <p> <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-optimized_AMI.html#alami">Amazon Linux</a>. Amazon Linux has reached the end-of-life of standard support. For more information, see <a href="http://aws.amazon.com/amazon-linux-ami/">Amazon Linux AMI</a>.</p> </dd> </dl> </dd> <dt>EKS</dt> <dd> <p>If the <code>imageIdOverride</code> parameter isn\'t specified, then a recent <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-optimized-ami.html">Amazon EKS-optimized Amazon Linux AMI</a> (<code>EKS_AL2</code>) is used. If a new image type is specified in an update, but neither an <code>imageId</code> nor a <code>imageIdOverride</code> parameter is specified, then the latest Amazon EKS optimized AMI for that image type that Batch supports is used.</p> <dl> <dt>EKS_AL2</dt> <dd> <p> <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-optimized-ami.html">Amazon Linux 2</a>: Default for all non-GPU instance families.</p> </dd> <dt>EKS_AL2_NVIDIA</dt> <dd> <p> <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-optimized-ami.html">Amazon Linux 2 (accelerated)</a>: Default for all GPU instance families (for example, <code>P4</code> and <code>G4</code>) and can be used for all non Amazon Web Services Graviton-based instance types.</p> </dd> </dl> </dd> </dl>',
      }),
    ]),
    imageIdOverride: Type.Optional(
      Type.Intersect([
        ImageIdOverrideSchema,
        Type.Any({
          description:
            '<p>The AMI ID used for instances launched in the compute environment that match the image type. This setting overrides the <code>imageId</code> set in the <code>computeResource</code> object.</p> <note> <p>The AMI that you choose for a compute environment must match the architecture of the instance types that you intend to use for that compute environment. For example, if your compute environment uses A1 instance types, the compute resource AMI that you choose must support ARM instances. Amazon ECS vends both x86 and ARM versions of the Amazon ECS-optimized Amazon Linux 2 AMI. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-optimized_AMI.html#ecs-optimized-ami-linux-variants.html">Amazon ECS-optimized Amazon Linux 2 AMI</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> </note>',
        }),
      ]),
    ),
    imageKubernetesVersion: Type.Optional(
      Type.Intersect([
        KubernetesVersionSchema,
        Type.Any({
          description:
            "The Kubernetes version for the compute environment. If you don't specify a value, the latest version that Batch supports is used.",
        }),
      ]),
    ),
  },
  {
    ref: 'Ec2Configuration',
    description:
      '<p>Provides information used to select Amazon Machine Images (AMIs) for instances in the compute environment. If <code>Ec2Configuration</code> isn\'t specified, the default is <code>ECS_AL2</code> (<a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-optimized_AMI.html#al2ami">Amazon Linux 2</a>).</p> <note> <p>This object isn\'t applicable to jobs that are running on Fargate resources.</p> </note>',
  },
)

export type Ec2Configuration = Static<typeof Ec2ConfigurationSchema>

export const Ec2ConfigurationListSchema = Type.Array(Ec2ConfigurationSchema, {
  ref: 'Ec2ConfigurationList',
})

export type Ec2ConfigurationList = Static<typeof Ec2ConfigurationListSchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const CreateJobQueueResponseSchema = Type.Object(
  {
    jobQueueName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the job queue.' }),
    ]),
    jobQueueArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the job queue.' }),
    ]),
  },
  {
    ref: 'CreateJobQueueResponse',
    examples: [
      {
        jobQueueArn: 'arn:aws:batch:us-east-1:012345678910:job-queue/HighPriority',
        jobQueueName: 'HighPriority',
      },
    ],
  },
)

export type CreateJobQueueResponse = Static<typeof CreateJobQueueResponseSchema>

export const ComputeEnvironmentOrderSchema = Type.Object(
  {
    order: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The order of the compute environment. Compute environments are tried in ascending order. For example, if two compute environments are associated with a job queue, the compute environment with a lower <code>order</code> integer value is tried for job placement first.',
      }),
    ]),
    computeEnvironment: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the compute environment.' }),
    ]),
  },
  {
    ref: 'ComputeEnvironmentOrder',
    description:
      "<p>The order that compute environments are tried in for job placement within a queue. Compute environments are tried in ascending order. For example, if two compute environments are associated with a job queue, the compute environment with a lower order integer value is tried for job placement first. Compute environments must be in the <code>VALID</code> state before you can associate them with a job queue. All of the compute environments must be either EC2 (<code>EC2</code> or <code>SPOT</code>) or Fargate (<code>FARGATE</code> or <code>FARGATE_SPOT</code>); EC2 and Fargate compute environments can't be mixed.</p> <note> <p>All compute environments that are associated with a job queue must share the same architecture. Batch doesn't support mixing compute environment architecture types in a single job queue.</p> </note>",
  },
)

export type ComputeEnvironmentOrder = Static<typeof ComputeEnvironmentOrderSchema>

export const CreateSchedulingPolicyResponseSchema = Type.Object(
  {
    name: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the scheduling policy.' }),
    ]),
    arn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the scheduling policy. The format is <code>aws:<i>Partition</i>:batch:<i>Region</i>:<i>Account</i>:scheduling-policy/<i>Name</i> </code>. For example, <code>aws:aws:batch:us-west-2:123456789012:scheduling-policy/MySchedulingPolicy</code>.',
      }),
    ]),
  },
  { ref: 'CreateSchedulingPolicyResponse' },
)

export type CreateSchedulingPolicyResponse = Static<typeof CreateSchedulingPolicyResponseSchema>

export const FloatSchema = Type.Number({ ref: 'Float' })

export type Float = Static<typeof FloatSchema>

export const ShareAttributesSchema = Type.Object(
  {
    shareIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "<p>A fair share identifier or fair share identifier prefix. If the string ends with an asterisk (*), this entry specifies the weight factor to use for fair share identifiers that start with that prefix. The list of fair share identifiers in a fair share policy can't overlap. For example, you can't have one that specifies a <code>shareIdentifier</code> of <code>UserA*</code> and another that specifies a <code>shareIdentifier</code> of <code>UserA-1</code>.</p> <p>There can be no more than 500 fair share identifiers active in a job queue.</p> <p>The string is limited to 255 alphanumeric characters, and can be followed by an asterisk (*).</p>",
      }),
    ]),
    weightFactor: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            '<p>The weight factor for the fair share identifier. The default value is 1.0. A lower value has a higher priority for compute resources. For example, jobs that use a share identifier with a weight factor of 0.125 (1/8) get 8 times the compute resources of jobs that use a share identifier with a weight factor of 1.</p> <p>The smallest supported value is 0.0001, and the largest supported value is 999.9999.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ShareAttributes',
    description:
      "Specifies the weights for the fair share identifiers for the fair share policy. Fair share identifiers that aren't included have a default weight of <code>1.0</code>.",
  },
)

export type ShareAttributes = Static<typeof ShareAttributesSchema>

export const ShareAttributesListSchema = Type.Array(ShareAttributesSchema, {
  ref: 'ShareAttributesList',
})

export type ShareAttributesList = Static<typeof ShareAttributesListSchema>

export const DeleteComputeEnvironmentResponseSchema = Type.Object(
  {},
  { ref: 'DeleteComputeEnvironmentResponse', examples: [{}] },
)

export type DeleteComputeEnvironmentResponse = Static<typeof DeleteComputeEnvironmentResponseSchema>

export const DeleteJobQueueResponseSchema = Type.Object(
  {},
  { ref: 'DeleteJobQueueResponse', examples: [{}] },
)

export type DeleteJobQueueResponse = Static<typeof DeleteJobQueueResponseSchema>

export const DeleteSchedulingPolicyResponseSchema = Type.Object(
  {},
  { ref: 'DeleteSchedulingPolicyResponse' },
)

export type DeleteSchedulingPolicyResponse = Static<typeof DeleteSchedulingPolicyResponseSchema>

export const DeregisterJobDefinitionResponseSchema = Type.Object(
  {},
  { ref: 'DeregisterJobDefinitionResponse', examples: [{}] },
)

export type DeregisterJobDefinitionResponse = Static<typeof DeregisterJobDefinitionResponseSchema>

export const TagrisTagsMapSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'TagrisTagsMap',
  minProperties: 1,
  maxProperties: 50,
})

export type TagrisTagsMap = Static<typeof TagrisTagsMapSchema>

export const CETypeSchema = Type.Union([Type.Literal('MANAGED'), Type.Literal('UNMANAGED')], {
  ref: 'CEType',
})

export type CEType = Static<typeof CETypeSchema>

export const CEStateSchema = Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')], {
  ref: 'CEState',
})

export type CEState = Static<typeof CEStateSchema>

export const CEStatusSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('UPDATING'),
    Type.Literal('DELETING'),
    Type.Literal('DELETED'),
    Type.Literal('VALID'),
    Type.Literal('INVALID'),
  ],
  { ref: 'CEStatus' },
)

export type CEStatus = Static<typeof CEStatusSchema>

export const ComputeResourceSchema = Type.Object(
  {
    type: Type.Intersect([
      CRTypeSchema,
      Type.Any({
        description:
          '<p>The type of compute environment: <code>EC2</code>, <code>SPOT</code>, <code>FARGATE</code>, or <code>FARGATE_SPOT</code>. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/compute_environments.html">Compute environments</a> in the <i>Batch User Guide</i>.</p> <p> If you choose <code>SPOT</code>, you must also specify an Amazon EC2 Spot Fleet role with the <code>spotIamFleetRole</code> parameter. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/spot_fleet_IAM_role.html">Amazon EC2 spot fleet role</a> in the <i>Batch User Guide</i>.</p>',
      }),
    ]),
    allocationStrategy: Type.Optional(
      Type.Intersect([
        CRAllocationStrategySchema,
        Type.Any({
          description:
            "<p>The allocation strategy to use for the compute resource if not enough instances of the best fitting instance type can be allocated. This might be because of availability of the instance type in the Region or <a href=\"https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-resource-limits.html\">Amazon EC2 service limits</a>. For more information, see <a href=\"https://docs.aws.amazon.com/batch/latest/userguide/allocation-strategies.html\">Allocation strategies</a> in the <i>Batch User Guide</i>.</p> <note> <p>This parameter isn't applicable to jobs that are running on Fargate resources. Don't specify it.</p> </note> <dl> <dt>BEST_FIT (default)</dt> <dd> <p>Batch selects an instance type that best fits the needs of the jobs with a preference for the lowest-cost instance type. If additional instances of the selected instance type aren't available, Batch waits for the additional instances to be available. If there aren't enough instances available or the user is reaching <a href=\"https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-resource-limits.html\">Amazon EC2 service limits</a>, additional jobs aren't run until the currently running jobs are completed. This allocation strategy keeps costs lower but can limit scaling. If you're using Spot Fleets with <code>BEST_FIT</code>, the Spot Fleet IAM Role must be specified. Compute resources that use a <code>BEST_FIT</code> allocation strategy don't support infrastructure updates and can't update some parameters. For more information, see <a href=\"https://docs.aws.amazon.com/batch/latest/userguide/updating-compute-environments.html\">Updating compute environments</a> in the <i>Batch User Guide</i>.</p> </dd> <dt>BEST_FIT_PROGRESSIVE</dt> <dd> <p>Batch selects additional instance types that are large enough to meet the requirements of the jobs in the queue. Its preference is for instance types with lower cost vCPUs. If additional instances of the previously selected instance types aren't available, Batch selects new instance types.</p> </dd> <dt>SPOT_CAPACITY_OPTIMIZED</dt> <dd> <p>Batch selects one or more instance types that are large enough to meet the requirements of the jobs in the queue. Its preference is for instance types that are less likely to be interrupted. This allocation strategy is only available for Spot Instance compute resources.</p> </dd> <dt>SPOT_PRICE_CAPACITY_OPTIMIZED</dt> <dd> <p>The price and capacity optimized allocation strategy looks at both price and capacity to select the Spot Instance pools that are the least likely to be interrupted and have the lowest possible price. This allocation strategy is only available for Spot Instance compute resources.</p> </dd> </dl> <p>With <code>BEST_FIT_PROGRESSIVE</code>,<code>SPOT_CAPACITY_OPTIMIZED</code> and <code>SPOT_PRICE_CAPACITY_OPTIMIZED</code> strategies using On-Demand or Spot Instances, and the <code>BEST_FIT</code> strategy using Spot Instances, Batch might need to exceed <code>maxvCpus</code> to meet your capacity requirements. In this event, Batch never exceeds <code>maxvCpus</code> by more than a single instance.</p>",
        }),
      ]),
    ),
    minvCpus: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "<p>The minimum number of vCPUs that a compute environment should maintain (even if the compute environment is <code>DISABLED</code>).</p> <note> <p>This parameter isn't applicable to jobs that are running on Fargate resources. Don't specify it.</p> </note>",
        }),
      ]),
    ),
    maxvCpus: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          '<p>The maximum number of vCPUs that a compute environment can support.</p> <note> <p>With <code>BEST_FIT_PROGRESSIVE</code>, <code>SPOT_CAPACITY_OPTIMIZED</code> and <code>SPOT_PRICE_CAPACITY_OPTIMIZED</code> allocation strategies using On-Demand or Spot Instances, and the <code>BEST_FIT</code> strategy using Spot Instances, Batch might need to exceed <code>maxvCpus</code> to meet your capacity requirements. In this event, Batch never exceeds <code>maxvCpus</code> by more than a single instance. For example, no more than a single instance from among those specified in your compute environment is allocated.</p> </note>',
      }),
    ]),
    desiredvCpus: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "<p>The desired number of vCPUS in the compute environment. Batch modifies this value between the minimum and maximum values based on job queue demand.</p> <note> <p>This parameter isn't applicable to jobs that are running on Fargate resources. Don't specify it.</p> </note>",
        }),
      ]),
    ),
    instanceTypes: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            "<p>The instances types that can be launched. You can specify instance families to launch any instance type within those families (for example, <code>c5</code> or <code>p3</code>), or you can specify specific sizes within a family (such as <code>c5.8xlarge</code>). You can also choose <code>optimal</code> to select instance types (from the C4, M4, and R4 instance families) that match the demand of your job queues.</p> <note> <p>This parameter isn't applicable to jobs that are running on Fargate resources. Don't specify it.</p> </note> <note> <p>When you create a compute environment, the instance types that you select for the compute environment must share the same architecture. For example, you can't mix x86 and ARM instances in the same compute environment.</p> </note> <note> <p>Currently, <code>optimal</code> uses instance types from the C4, M4, and R4 instance families. In Regions that don't have instance types from those instance families, instance types from the C5, M5, and R5 instance families are used.</p> </note>",
        }),
      ]),
    ),
    imageId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The Amazon Machine Image (AMI) ID used for instances launched in the compute environment. This parameter is overridden by the <code>imageIdOverride</code> member of the <code>Ec2Configuration</code> structure.</p> <note> <p>This parameter isn\'t applicable to jobs that are running on Fargate resources. Don\'t specify it.</p> </note> <note> <p>The AMI that you choose for a compute environment must match the architecture of the instance types that you intend to use for that compute environment. For example, if your compute environment uses A1 instance types, the compute resource AMI that you choose must support ARM instances. Amazon ECS vends both x86 and ARM versions of the Amazon ECS-optimized Amazon Linux 2 AMI. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-optimized_AMI.html#ecs-optimized-ami-linux-variants.html">Amazon ECS-optimized Amazon Linux 2 AMI</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> </note>This field is deprecated, use ec2Configuration[].imageIdOverride instead.',
          deprecated: true,
        }),
      ]),
    ),
    subnets: Type.Intersect([
      StringListSchema,
      Type.Any({
        description:
          '<p>The VPC subnets where the compute resources are launched. These subnets must be within the same VPC. Fargate compute resources can contain up to 16 subnets. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Subnets.html">VPCs and subnets</a> in the <i>Amazon VPC User Guide</i>.</p> <note> <p>Batch on Amazon EC2 and Batch on Amazon EKS support Local Zones. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-regions-availability-zones.html#concepts-local-zones"> Local Zones</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>, <a href="https://docs.aws.amazon.com/eks/latest/userguide/local-zones.html">Amazon EKS and Amazon Web Services Local Zones</a> in the <i>Amazon EKS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/cluster-regions-zones.html#clusters-local-zones"> Amazon ECS clusters in Local Zones, Wavelength Zones, and Amazon Web Services Outposts</a> in the <i>Amazon ECS Developer Guide</i>.</p> <p>Batch on Fargate doesn\'t currently support Local Zones.</p> </note>',
      }),
    ]),
    securityGroupIds: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            "The Amazon EC2 security groups that are associated with instances launched in the compute environment. One or more security groups must be specified, either in <code>securityGroupIds</code> or using a launch template referenced in <code>launchTemplate</code>. This parameter is required for jobs that are running on Fargate resources and must contain at least one security group. Fargate doesn't support launch templates. If security groups are specified using both <code>securityGroupIds</code> and <code>launchTemplate</code>, the values in <code>securityGroupIds</code> are used.",
        }),
      ]),
    ),
    ec2KeyPair: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The Amazon EC2 key pair that's used for instances launched in the compute environment. You can use this key pair to log in to your instances with SSH.</p> <note> <p>This parameter isn't applicable to jobs that are running on Fargate resources. Don't specify it.</p> </note>",
        }),
      ]),
    ),
    instanceRole: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The Amazon ECS instance profile applied to Amazon EC2 instances in a compute environment. You can specify the short name or full Amazon Resource Name (ARN) of an instance profile. For example, <code> <i>ecsInstanceRole</i> </code> or <code>arn:aws:iam::<i>&lt;aws_account_id&gt;</i>:instance-profile/<i>ecsInstanceRole</i> </code>. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/instance_IAM_role.html">Amazon ECS instance role</a> in the <i>Batch User Guide</i>.</p> <note> <p>This parameter isn\'t applicable to jobs that are running on Fargate resources. Don\'t specify it.</p> </note>',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({
          description:
            '<p>Key-value pair tags to be applied to EC2 resources that are launched in the compute environment. For Batch, these take the form of <code>"String1": "String2"</code>, where <code>String1</code> is the tag key and <code>String2</code> is the tag value-for example, <code>{ "Name": "Batch Instance - C4OnDemand" }</code>. This is helpful for recognizing your Batch instances in the Amazon EC2 console. Updating these tags requires an infrastructure update to the compute environment. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/updating-compute-environments.html">Updating compute environments</a> in the <i>Batch User Guide</i>. These tags aren\'t seen when using the Batch <code>ListTagsForResource</code> API operation.</p> <note> <p>This parameter isn\'t applicable to jobs that are running on Fargate resources. Don\'t specify it.</p> </note>',
        }),
      ]),
    ),
    placementGroup: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The Amazon EC2 placement group to associate with your compute resources. If you intend to submit multi-node parallel jobs to your compute environment, you should consider creating a cluster placement group and associate it with your compute resources. This keeps your multi-node parallel job on a logical grouping of instances within a single Availability Zone with high network flow potential. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-groups.html">Placement groups</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <note> <p>This parameter isn\'t applicable to jobs that are running on Fargate resources. Don\'t specify it.</p> </note>',
        }),
      ]),
    ),
    bidPercentage: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "<p>The maximum percentage that a Spot Instance price can be when compared with the On-Demand price for that instance type before instances are launched. For example, if your maximum percentage is 20%, then the Spot price must be less than 20% of the current On-Demand price for that Amazon EC2 instance. You always pay the lowest (market) price and never more than your maximum percentage. If you leave this field empty, the default value is 100% of the On-Demand price. For most use cases, we recommend leaving this field empty.</p> <note> <p>This parameter isn't applicable to jobs that are running on Fargate resources. Don't specify it.</p> </note>",
        }),
      ]),
    ),
    spotIamFleetRole: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the Amazon EC2 Spot Fleet IAM role applied to a <code>SPOT</code> compute environment. This role is required if the allocation strategy set to <code>BEST_FIT</code> or if the allocation strategy isn\'t specified. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/spot_fleet_IAM_role.html">Amazon EC2 spot fleet role</a> in the <i>Batch User Guide</i>.</p> <note> <p>This parameter isn\'t applicable to jobs that are running on Fargate resources. Don\'t specify it.</p> </note> <important> <p>To tag your Spot Instances on creation, the Spot Fleet IAM role specified here must use the newer <b>AmazonEC2SpotFleetTaggingRole</b> managed policy. The previously recommended <b>AmazonEC2SpotFleetRole</b> managed policy doesn\'t have the required permissions to tag Spot Instances. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/troubleshooting.html#spot-instance-no-tag">Spot instances not tagged on creation</a> in the <i>Batch User Guide</i>.</p> </important>',
        }),
      ]),
    ),
    launchTemplate: Type.Optional(
      Type.Intersect([
        LaunchTemplateSpecificationSchema,
        Type.Any({
          description:
            '<p>The launch template to use for your compute resources. Any other compute resource parameters that you specify in a <a>CreateComputeEnvironment</a> API operation override the same parameters in the launch template. You must specify either the launch template ID or launch template name in the request, but not both. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Batch User Guide</i>.</p> <note> <p>This parameter isn\'t applicable to jobs that are running on Fargate resources. Don\'t specify it.</p> </note>',
        }),
      ]),
    ),
    ec2Configuration: Type.Optional(
      Type.Intersect([
        Ec2ConfigurationListSchema,
        Type.Any({
          description:
            "<p>Provides information that's used to select Amazon Machine Images (AMIs) for EC2 instances in the compute environment. If <code>Ec2Configuration</code> isn't specified, the default is <code>ECS_AL2</code>.</p> <p>One or two values can be provided.</p> <note> <p>This parameter isn't applicable to jobs that are running on Fargate resources. Don't specify it.</p> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'ComputeResource',
    description:
      'An object that represents an Batch compute resource. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/compute_environments.html">Compute environments</a> in the <i>Batch User Guide</i>.',
  },
)

export type ComputeResource = Static<typeof ComputeResourceSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const JobExecutionTimeoutMinutesSchema = Type.Integer({
  ref: 'JobExecutionTimeoutMinutes',
  minimum: 1,
  maximum: 360,
})

export type JobExecutionTimeoutMinutes = Static<typeof JobExecutionTimeoutMinutesSchema>

export const UpdatePolicySchema = Type.Object(
  {
    terminateJobsOnUpdate: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether jobs are automatically terminated when the computer environment infrastructure is updated. The default value is <code>false</code>.',
        }),
      ]),
    ),
    jobExecutionTimeoutMinutes: Type.Optional(
      Type.Intersect([
        JobExecutionTimeoutMinutesSchema,
        Type.Any({
          description:
            'Specifies the job timeout (in minutes) when the compute environment infrastructure is updated. The default value is 30.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdatePolicy',
    description:
      'Specifies the infrastructure update policy for the compute environment. For more information about infrastructure updates, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/updating-compute-environments.html">Updating compute environments</a> in the <i>Batch User Guide</i>.',
  },
)

export type UpdatePolicy = Static<typeof UpdatePolicySchema>

export const EksConfigurationSchema = Type.Object(
  {
    eksClusterArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Amazon EKS cluster. An example is <code>arn:<i>aws</i>:eks:<i>us-east-1</i>:<i>123456789012</i>:cluster/<i>ClusterForBatch</i> </code>. ',
      }),
    ]),
    kubernetesNamespace: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The namespace of the Amazon EKS cluster. Batch manages pods in this namespace. The value can\'t left empty or null. It must be fewer than 64 characters long, can\'t be set to <code>default</code>, can\'t start with "<code>kube-</code>," and must match this regular expression: <code>^[a-z0-9]([-a-z0-9]*[a-z0-9])?$</code>. For more information, see <a href="https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/">Namespaces</a> in the Kubernetes documentation.',
      }),
    ]),
  },
  {
    ref: 'EksConfiguration',
    description:
      'Configuration for the Amazon EKS cluster that supports the Batch compute environment. The cluster must exist before the compute environment can be created.',
  },
)

export type EksConfiguration = Static<typeof EksConfigurationSchema>

export const OrchestrationTypeSchema = Type.Union([Type.Literal('ECS'), Type.Literal('EKS')], {
  ref: 'OrchestrationType',
})

export type OrchestrationType = Static<typeof OrchestrationTypeSchema>

export const ComputeEnvironmentDetailSchema = Type.Object(
  {
    computeEnvironmentName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the compute environment. It can be up to 128 characters long. It can contain uppercase and lowercase letters, numbers, hyphens (-), and underscores (_).',
      }),
    ]),
    computeEnvironmentArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the compute environment.' }),
    ]),
    unmanagedvCpus: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The maximum number of VCPUs expected to be used for an unmanaged compute environment.',
        }),
      ]),
    ),
    ecsClusterArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the underlying Amazon ECS cluster that the compute environment uses.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagrisTagsMapSchema,
        Type.Any({ description: 'The tags applied to the compute environment.' }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        CETypeSchema,
        Type.Any({
          description:
            'The type of the compute environment: <code>MANAGED</code> or <code>UNMANAGED</code>. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/compute_environments.html">Compute environments</a> in the <i>Batch User Guide</i>.',
        }),
      ]),
    ),
    state: Type.Optional(
      Type.Intersect([
        CEStateSchema,
        Type.Any({
          description:
            "<p>The state of the compute environment. The valid values are <code>ENABLED</code> or <code>DISABLED</code>.</p> <p>If the state is <code>ENABLED</code>, then the Batch scheduler can attempt to place jobs from an associated job queue on the compute resources within the environment. If the compute environment is managed, then it can scale its instances out or in automatically based on the job queue demand.</p> <p>If the state is <code>DISABLED</code>, then the Batch scheduler doesn't attempt to place jobs within the environment. Jobs in a <code>STARTING</code> or <code>RUNNING</code> state continue to progress normally. Managed compute environments in the <code>DISABLED</code> state don't scale out. </p> <note> <p>Compute environments in a <code>DISABLED</code> state may continue to incur billing charges. To prevent additional charges, turn off and then delete the compute environment. For more information, see <a href=\"https://docs.aws.amazon.com/batch/latest/userguide/compute_environment_parameters.html#compute_environment_state\">State</a> in the <i>Batch User Guide</i>.</p> </note> <p>When an instance is idle, the instance scales down to the <code>minvCpus</code> value. However, the instance size doesn't change. For example, consider a <code>c5.8xlarge</code> instance with a <code>minvCpus</code> value of <code>4</code> and a <code>desiredvCpus</code> value of <code>36</code>. This instance doesn't scale down to a <code>c5.large</code> instance.</p>",
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        CEStatusSchema,
        Type.Any({
          description:
            'The current status of the compute environment (for example, <code>CREATING</code> or <code>VALID</code>).',
        }),
      ]),
    ),
    statusReason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A short, human-readable string to provide additional details for the current status of the compute environment.',
        }),
      ]),
    ),
    computeResources: Type.Optional(
      Type.Intersect([
        ComputeResourceSchema,
        Type.Any({
          description:
            'The compute resources defined for the compute environment. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/compute_environments.html">Compute environments</a> in the <i>Batch User Guide</i>.',
        }),
      ]),
    ),
    serviceRole: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The service role that\'s associated with the compute environment that allows Batch to make calls to Amazon Web Services API operations on your behalf. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/service_IAM_role.html">Batch service IAM role</a> in the <i>Batch User Guide</i>.',
        }),
      ]),
    ),
    updatePolicy: Type.Optional(
      Type.Intersect([
        UpdatePolicySchema,
        Type.Any({
          description:
            'Specifies the infrastructure update policy for the compute environment. For more information about infrastructure updates, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/updating-compute-environments.html">Updating compute environments</a> in the <i>Batch User Guide</i>.',
        }),
      ]),
    ),
    eksConfiguration: Type.Optional(
      Type.Intersect([
        EksConfigurationSchema,
        Type.Any({
          description:
            'The configuration for the Amazon EKS cluster that supports the Batch compute environment. Only specify this parameter if the <code>containerOrchestrationType</code> is <code>EKS</code>.',
        }),
      ]),
    ),
    containerOrchestrationType: Type.Optional(
      Type.Intersect([
        OrchestrationTypeSchema,
        Type.Any({
          description:
            'The orchestration type of the compute environment. The valid values are <code>ECS</code> (default) or <code>EKS</code>.',
        }),
      ]),
    ),
    uuid: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Unique identifier for the compute environment.' }),
      ]),
    ),
  },
  {
    ref: 'ComputeEnvironmentDetail',
    description: 'An object that represents an Batch compute environment.',
  },
)

export type ComputeEnvironmentDetail = Static<typeof ComputeEnvironmentDetailSchema>

export const ComputeEnvironmentDetailListSchema = Type.Array(ComputeEnvironmentDetailSchema, {
  ref: 'ComputeEnvironmentDetailList',
})

export type ComputeEnvironmentDetailList = Static<typeof ComputeEnvironmentDetailListSchema>

export const DescribeComputeEnvironmentsResponseSchema = Type.Object(
  {
    computeEnvironments: Type.Optional(
      Type.Intersect([
        ComputeEnvironmentDetailListSchema,
        Type.Any({ description: 'The list of compute environments.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value to include in a future <code>DescribeComputeEnvironments</code> request. When the results of a <code>DescribeComputeEnvironments</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeComputeEnvironmentsResponse',
    examples: [
      {
        computeEnvironments: [
          {
            type: 'MANAGED',
            computeEnvironmentArn:
              'arn:aws:batch:us-east-1:012345678910:compute-environment/P2OnDemand',
            computeEnvironmentName: 'P2OnDemand',
            computeResources: {
              type: 'EC2',
              desiredvCpus: 48,
              ec2KeyPair: 'id_rsa',
              instanceRole: 'ecsInstanceRole',
              instanceTypes: ['p2'],
              maxvCpus: 128,
              minvCpus: 0,
              securityGroupIds: ['sg-cf5093b2'],
              subnets: ['subnet-220c0e0a', 'subnet-1a95556d', 'subnet-978f6dce'],
              tags: { Name: 'Batch Instance - P2OnDemand' },
            },
            ecsClusterArn:
              'arn:aws:ecs:us-east-1:012345678910:cluster/P2OnDemand_Batch_2c06f29d-d1fe-3a49-879d-42394c86effc',
            serviceRole: 'arn:aws:iam::012345678910:role/AWSBatchServiceRole',
            state: 'ENABLED',
            status: 'VALID',
            statusReason: 'ComputeEnvironment Healthy',
          },
        ],
      },
    ],
  },
)

export type DescribeComputeEnvironmentsResponse = Static<
  typeof DescribeComputeEnvironmentsResponseSchema
>

export const ParametersMapSchema = Type.Record(Type.String(), StringSchema, {
  ref: 'ParametersMap',
})

export type ParametersMap = Static<typeof ParametersMapSchema>

export const RetryActionSchema = Type.Union([Type.Literal('RETRY'), Type.Literal('EXIT')], {
  ref: 'RetryAction',
})

export type RetryAction = Static<typeof RetryActionSchema>

export const EvaluateOnExitSchema = Type.Object(
  {
    onStatusReason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Contains a glob pattern to match against the <code>StatusReason</code> returned for a job. The pattern can contain up to 512 characters. It can contain letters, numbers, periods (.), colons (:), and white spaces (including spaces or tabs). It can optionally end with an asterisk (*) so that only the start of the string needs to be an exact match.',
        }),
      ]),
    ),
    onReason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Contains a glob pattern to match against the <code>Reason</code> returned for a job. The pattern can contain up to 512 characters. It can contain letters, numbers, periods (.), colons (:), and white space (including spaces and tabs). It can optionally end with an asterisk (*) so that only the start of the string needs to be an exact match.',
        }),
      ]),
    ),
    onExitCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Contains a glob pattern to match against the decimal representation of the <code>ExitCode</code> returned for a job. The pattern can be up to 512 characters long. It can contain only numbers, and can end with an asterisk (*) so that only the start of the string needs to be an exact match.</p> <p>The string can contain up to 512 characters.</p>',
        }),
      ]),
    ),
    action: Type.Intersect([
      RetryActionSchema,
      Type.Any({
        description:
          "Specifies the action to take if all of the specified conditions (<code>onStatusReason</code>, <code>onReason</code>, and <code>onExitCode</code>) are met. The values aren't case sensitive.",
      }),
    ]),
  },
  {
    ref: 'EvaluateOnExit',
    description:
      'Specifies an array of up to 5 conditions to be met, and an action to take (<code>RETRY</code> or <code>EXIT</code>) if all conditions are met. If none of the <code>EvaluateOnExit</code> conditions in a <code>RetryStrategy</code> match, then the job is retried.',
  },
)

export type EvaluateOnExit = Static<typeof EvaluateOnExitSchema>

export const EvaluateOnExitListSchema = Type.Array(EvaluateOnExitSchema, {
  ref: 'EvaluateOnExitList',
})

export type EvaluateOnExitList = Static<typeof EvaluateOnExitListSchema>

export const RetryStrategySchema = Type.Object(
  {
    attempts: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of times to move a job to the <code>RUNNABLE</code> status. You can specify between 1 and 10 attempts. If the value of <code>attempts</code> is greater than one, the job is retried on failure the same number of attempts as the value.',
        }),
      ]),
    ),
    evaluateOnExit: Type.Optional(
      Type.Intersect([
        EvaluateOnExitListSchema,
        Type.Any({
          description:
            'Array of up to 5 objects that specify the conditions where jobs are retried or failed. If this parameter is specified, then the <code>attempts</code> parameter must also be specified. If none of the listed conditions match, then the job is retried.',
        }),
      ]),
    ),
  },
  {
    ref: 'RetryStrategy',
    description:
      'The retry strategy that\'s associated with a job. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/job_retries.html">Automated job retries</a> in the <i>Batch User Guide</i>.',
  },
)

export type RetryStrategy = Static<typeof RetryStrategySchema>

export const HostSchema = Type.Object(
  {
    sourcePath: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The path on the host container instance that's presented to the container. If this parameter is empty, then the Docker daemon has assigned a host path for you. If this parameter contains a file location, then the data volume persists at the specified location on the host container instance until you delete it manually. If the source path location doesn't exist on the host container instance, the Docker daemon creates it. If the location does exist, the contents of the source path folder are exported.</p> <note> <p>This parameter isn't applicable to jobs that run on Fargate resources. Don't provide this for these jobs.</p> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'Host',
    description:
      "Determine whether your data volume persists on the host container instance and where it's stored. If this parameter is empty, then the Docker daemon assigns a host path for your data volume. However, the data isn't guaranteed to persist after the containers that are associated with it stop running.",
  },
)

export type Host = Static<typeof HostSchema>

export const EFSTransitEncryptionSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  { ref: 'EFSTransitEncryption' },
)

export type EFSTransitEncryption = Static<typeof EFSTransitEncryptionSchema>

export const EFSAuthorizationConfigIAMSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  { ref: 'EFSAuthorizationConfigIAM' },
)

export type EFSAuthorizationConfigIAM = Static<typeof EFSAuthorizationConfigIAMSchema>

export const EFSAuthorizationConfigSchema = Type.Object(
  {
    accessPointId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon EFS access point ID to use. If an access point is specified, the root directory value specified in the <code>EFSVolumeConfiguration</code> must either be omitted or set to <code>/</code> which enforces the path set on the EFS access point. If an access point is used, transit encryption must be enabled in the <code>EFSVolumeConfiguration</code>. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/efs-access-points.html">Working with Amazon EFS access points</a> in the <i>Amazon Elastic File System User Guide</i>.',
        }),
      ]),
    ),
    iam: Type.Optional(
      Type.Intersect([
        EFSAuthorizationConfigIAMSchema,
        Type.Any({
          description:
            'Whether or not to use the Batch job IAM role defined in a job definition when mounting the Amazon EFS file system. If enabled, transit encryption must be enabled in the <code>EFSVolumeConfiguration</code>. If this parameter is omitted, the default value of <code>DISABLED</code> is used. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/efs-volumes.html#efs-volume-accesspoints">Using Amazon EFS access points</a> in the <i>Batch User Guide</i>. EFS IAM authorization requires that <code>TransitEncryption</code> be <code>ENABLED</code> and that a <code>JobRoleArn</code> is specified.',
        }),
      ]),
    ),
  },
  {
    ref: 'EFSAuthorizationConfig',
    description: 'The authorization configuration details for the Amazon EFS file system.',
  },
)

export type EFSAuthorizationConfig = Static<typeof EFSAuthorizationConfigSchema>

export const EFSVolumeConfigurationSchema = Type.Object(
  {
    fileSystemId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon EFS file system ID to use.' }),
    ]),
    rootDirectory: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The directory within the Amazon EFS file system to mount as the root directory inside the host. If this parameter is omitted, the root of the Amazon EFS volume is used instead. Specifying <code>/</code> has the same effect as omitting this parameter. The maximum length is 4,096 characters.</p> <important> <p>If an EFS access point is specified in the <code>authorizationConfig</code>, the root directory parameter must either be omitted or set to <code>/</code>, which enforces the path set on the Amazon EFS access point.</p> </important>',
        }),
      ]),
    ),
    transitEncryption: Type.Optional(
      Type.Intersect([
        EFSTransitEncryptionSchema,
        Type.Any({
          description:
            'Determines whether to enable encryption for Amazon EFS data in transit between the Amazon ECS host and the Amazon EFS server. Transit encryption must be enabled if Amazon EFS IAM authorization is used. If this parameter is omitted, the default value of <code>DISABLED</code> is used. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/encryption-in-transit.html">Encrypting data in transit</a> in the <i>Amazon Elastic File System User Guide</i>.',
        }),
      ]),
    ),
    transitEncryptionPort: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The port to use when sending encrypted data between the Amazon ECS host and the Amazon EFS server. If you don\'t specify a transit encryption port, it uses the port selection strategy that the Amazon EFS mount helper uses. The value must be between 0 and 65,535. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/efs-mount-helper.html">EFS mount helper</a> in the <i>Amazon Elastic File System User Guide</i>.',
        }),
      ]),
    ),
    authorizationConfig: Type.Optional(
      Type.Intersect([
        EFSAuthorizationConfigSchema,
        Type.Any({
          description: 'The authorization configuration details for the Amazon EFS file system.',
        }),
      ]),
    ),
  },
  {
    ref: 'EFSVolumeConfiguration',
    description:
      'This is used when you\'re using an Amazon Elastic File System file system for job storage. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/efs-volumes.html">Amazon EFS Volumes</a> in the <i>Batch User Guide</i>.',
  },
)

export type EFSVolumeConfiguration = Static<typeof EFSVolumeConfigurationSchema>

export const VolumeSchema = Type.Object(
  {
    host: Type.Optional(
      Type.Intersect([
        HostSchema,
        Type.Any({
          description:
            "<p>The contents of the <code>host</code> parameter determine whether your data volume persists on the host container instance and where it's stored. If the host parameter is empty, then the Docker daemon assigns a host path for your data volume. However, the data isn't guaranteed to persist after the containers that are associated with it stop running.</p> <note> <p>This parameter isn't applicable to jobs that are running on Fargate resources and shouldn't be provided.</p> </note>",
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the volume. It can be up to 255 characters long. It can contain uppercase and lowercase letters, numbers, hyphens (-), and underscores (_). This name is referenced in the <code>sourceVolume</code> parameter of container definition <code>mountPoints</code>.',
        }),
      ]),
    ),
    efsVolumeConfiguration: Type.Optional(
      Type.Intersect([
        EFSVolumeConfigurationSchema,
        Type.Any({
          description:
            "This parameter is specified when you're using an Amazon Elastic File System file system for job storage. Jobs that are running on Fargate resources must specify a <code>platformVersion</code> of at least <code>1.4.0</code>.",
        }),
      ]),
    ),
  },
  { ref: 'Volume', description: "A data volume that's used in a job's container properties." },
)

export type Volume = Static<typeof VolumeSchema>

export const VolumesSchema = Type.Array(VolumeSchema, { ref: 'Volumes' })

export type Volumes = Static<typeof VolumesSchema>

export const KeyValuePairSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the key-value pair. For environment variables, this is the name of the environment variable.',
        }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The value of the key-value pair. For environment variables, this is the value of the environment variable.',
        }),
      ]),
    ),
  },
  { ref: 'KeyValuePair', description: 'A key-value pair object.' },
)

export type KeyValuePair = Static<typeof KeyValuePairSchema>

export const EnvironmentVariablesSchema = Type.Array(KeyValuePairSchema, {
  ref: 'EnvironmentVariables',
})

export type EnvironmentVariables = Static<typeof EnvironmentVariablesSchema>

export const MountPointSchema = Type.Object(
  {
    containerPath: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The path on the container where the host volume is mounted.' }),
      ]),
    ),
    readOnly: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'If this value is <code>true</code>, the container has read-only access to the volume. Otherwise, the container can write to the volume. The default value is <code>false</code>.',
        }),
      ]),
    ),
    sourceVolume: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the volume to mount.' })]),
    ),
  },
  {
    ref: 'MountPoint',
    description:
      'Details for a Docker volume mount point that\'s used in a job\'s container properties. This parameter maps to <code>Volumes</code> in the <a href="https://docs.docker.com/engine/reference/api/docker_remote_api_v1.19/#create-a-container">Create a container</a> section of the <i>Docker Remote API</i> and the <code>--volume</code> option to docker run.',
  },
)

export type MountPoint = Static<typeof MountPointSchema>

export const MountPointsSchema = Type.Array(MountPointSchema, { ref: 'MountPoints' })

export type MountPoints = Static<typeof MountPointsSchema>

export const UlimitSchema = Type.Object(
  {
    hardLimit: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The hard limit for the <code>ulimit</code> type.' }),
    ]),
    name: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The <code>type</code> of the <code>ulimit</code>.' }),
    ]),
    softLimit: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The soft limit for the <code>ulimit</code> type.' }),
    ]),
  },
  {
    ref: 'Ulimit',
    description:
      "<p>The <code>ulimit</code> settings to pass to the container.</p> <note> <p>This object isn't applicable to jobs that are running on Fargate resources.</p> </note>",
  },
)

export type Ulimit = Static<typeof UlimitSchema>

export const UlimitsSchema = Type.Array(UlimitSchema, { ref: 'Ulimits' })

export type Ulimits = Static<typeof UlimitsSchema>

export const ResourceTypeSchema = Type.Union(
  [Type.Literal('GPU'), Type.Literal('VCPU'), Type.Literal('MEMORY')],
  { ref: 'ResourceType' },
)

export type ResourceType = Static<typeof ResourceTypeSchema>

export const ResourceRequirementSchema = Type.Object(
  {
    value: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The quantity of the specified resource to reserve for the container. The values vary based on the <code>type</code> specified.</p> <dl> <dt>type="GPU"</dt> <dd> <p>The number of physical GPUs to reserve for the container. Make sure that the number of GPUs reserved for all containers in a job doesn\'t exceed the number of available GPUs on the compute resource that the job is launched on.</p> <note> <p>GPUs aren\'t available for jobs that are running on Fargate resources.</p> </note> </dd> <dt>type="MEMORY"</dt> <dd> <p>The memory hard limit (in MiB) present to the container. This parameter is supported for jobs that are running on EC2 resources. If your container attempts to exceed the memory specified, the container is terminated. This parameter maps to <code>Memory</code> in the <a href="https://docs.docker.com/engine/api/v1.23/#create-a-container">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.23/">Docker Remote API</a> and the <code>--memory</code> option to <a href="https://docs.docker.com/engine/reference/run/">docker run</a>. You must specify at least 4 MiB of memory for a job. This is required but can be specified in several places for multi-node parallel (MNP) jobs. It must be specified for each node at least once. This parameter maps to <code>Memory</code> in the <a href="https://docs.docker.com/engine/api/v1.23/#create-a-container">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.23/">Docker Remote API</a> and the <code>--memory</code> option to <a href="https://docs.docker.com/engine/reference/run/">docker run</a>.</p> <note> <p>If you\'re trying to maximize your resource utilization by providing your jobs as much memory as possible for a particular instance type, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/memory-management.html">Memory management</a> in the <i>Batch User Guide</i>.</p> </note> <p>For jobs that are running on Fargate resources, then <code>value</code> is the hard limit (in MiB), and must match one of the supported values and the <code>VCPU</code> values must be one of the values supported for that memory value.</p> <dl> <dt>value = 512</dt> <dd> <p> <code>VCPU</code> = 0.25</p> </dd> <dt>value = 1024</dt> <dd> <p> <code>VCPU</code> = 0.25 or 0.5</p> </dd> <dt>value = 2048</dt> <dd> <p> <code>VCPU</code> = 0.25, 0.5, or 1</p> </dd> <dt>value = 3072</dt> <dd> <p> <code>VCPU</code> = 0.5, or 1</p> </dd> <dt>value = 4096</dt> <dd> <p> <code>VCPU</code> = 0.5, 1, or 2</p> </dd> <dt>value = 5120, 6144, or 7168</dt> <dd> <p> <code>VCPU</code> = 1 or 2</p> </dd> <dt>value = 8192</dt> <dd> <p> <code>VCPU</code> = 1, 2, or 4</p> </dd> <dt>value = 9216, 10240, 11264, 12288, 13312, 14336, or 15360</dt> <dd> <p> <code>VCPU</code> = 2 or 4</p> </dd> <dt>value = 16384</dt> <dd> <p> <code>VCPU</code> = 2, 4, or 8</p> </dd> <dt>value = 17408, 18432, 19456, 21504, 22528, 23552, 25600, 26624, 27648, 29696, or 30720</dt> <dd> <p> <code>VCPU</code> = 4</p> </dd> <dt>value = 20480, 24576, or 28672</dt> <dd> <p> <code>VCPU</code> = 4 or 8</p> </dd> <dt>value = 36864, 45056, 53248, or 61440</dt> <dd> <p> <code>VCPU</code> = 8</p> </dd> <dt>value = 32768, 40960, 49152, or 57344</dt> <dd> <p> <code>VCPU</code> = 8 or 16</p> </dd> <dt>value = 65536, 73728, 81920, 90112, 98304, 106496, 114688, or 122880</dt> <dd> <p> <code>VCPU</code> = 16</p> </dd> </dl> </dd> <dt>type="VCPU"</dt> <dd> <p>The number of vCPUs reserved for the container. This parameter maps to <code>CpuShares</code> in the <a href="https://docs.docker.com/engine/api/v1.23/#create-a-container">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.23/">Docker Remote API</a> and the <code>--cpu-shares</code> option to <a href="https://docs.docker.com/engine/reference/run/">docker run</a>. Each vCPU is equivalent to 1,024 CPU shares. For EC2 resources, you must specify at least one vCPU. This is required but can be specified in several places; it must be specified for each node at least once.</p> <p>The default for the Fargate On-Demand vCPU resource count quota is 6 vCPUs. For more information about Fargate quotas, see <a href="https://docs.aws.amazon.com/general/latest/gr/ecs-service.html#service-quotas-fargate">Fargate quotas</a> in the <i>Amazon Web Services General Reference</i>.</p> <p>For jobs that are running on Fargate resources, then <code>value</code> must match one of the supported values and the <code>MEMORY</code> values must be one of the values supported for that <code>VCPU</code> value. The supported values are 0.25, 0.5, 1, 2, 4, 8, and 16</p> <dl> <dt>value = 0.25</dt> <dd> <p> <code>MEMORY</code> = 512, 1024, or 2048</p> </dd> <dt>value = 0.5</dt> <dd> <p> <code>MEMORY</code> = 1024, 2048, 3072, or 4096</p> </dd> <dt>value = 1</dt> <dd> <p> <code>MEMORY</code> = 2048, 3072, 4096, 5120, 6144, 7168, or 8192</p> </dd> <dt>value = 2</dt> <dd> <p> <code>MEMORY</code> = 4096, 5120, 6144, 7168, 8192, 9216, 10240, 11264, 12288, 13312, 14336, 15360, or 16384</p> </dd> <dt>value = 4</dt> <dd> <p> <code>MEMORY</code> = 8192, 9216, 10240, 11264, 12288, 13312, 14336, 15360, 16384, 17408, 18432, 19456, 20480, 21504, 22528, 23552, 24576, 25600, 26624, 27648, 28672, 29696, or 30720</p> </dd> <dt>value = 8</dt> <dd> <p> <code>MEMORY</code> = 16384, 20480, 24576, 28672, 32768, 36864, 40960, 45056, 49152, 53248, 57344, or 61440 </p> </dd> <dt>value = 16</dt> <dd> <p> <code>MEMORY</code> = 32768, 40960, 49152, 57344, 65536, 73728, 81920, 90112, 98304, 106496, 114688, or 122880 </p> </dd> </dl> </dd> </dl>',
      }),
    ]),
    type: Type.Intersect([
      ResourceTypeSchema,
      Type.Any({
        description:
          'The type of resource to assign to a container. The supported resources include <code>GPU</code>, <code>MEMORY</code>, and <code>VCPU</code>.',
      }),
    ]),
  },
  {
    ref: 'ResourceRequirement',
    description:
      'The type and amount of a resource to assign to a container. The supported resources include <code>GPU</code>, <code>MEMORY</code>, and <code>VCPU</code>.',
  },
)

export type ResourceRequirement = Static<typeof ResourceRequirementSchema>

export const ResourceRequirementsSchema = Type.Array(ResourceRequirementSchema, {
  ref: 'ResourceRequirements',
})

export type ResourceRequirements = Static<typeof ResourceRequirementsSchema>

export const DeviceCgroupPermissionSchema = Type.Union(
  [Type.Literal('READ'), Type.Literal('WRITE'), Type.Literal('MKNOD')],
  { ref: 'DeviceCgroupPermission' },
)

export type DeviceCgroupPermission = Static<typeof DeviceCgroupPermissionSchema>

export const DeviceCgroupPermissionsSchema = Type.Array(DeviceCgroupPermissionSchema, {
  ref: 'DeviceCgroupPermissions',
})

export type DeviceCgroupPermissions = Static<typeof DeviceCgroupPermissionsSchema>

export const DeviceSchema = Type.Object(
  {
    hostPath: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The path for the device on the host container instance.' }),
    ]),
    containerPath: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The path inside the container that's used to expose the host device. By default, the <code>hostPath</code> value is used.",
        }),
      ]),
    ),
    permissions: Type.Optional(
      Type.Intersect([
        DeviceCgroupPermissionsSchema,
        Type.Any({
          description:
            'The explicit permissions to provide to the container for the device. By default, the container has permissions for <code>read</code>, <code>write</code>, and <code>mknod</code> for the device.',
        }),
      ]),
    ),
  },
  {
    ref: 'Device',
    description:
      "<p>An object that represents a container instance host device.</p> <note> <p>This object isn't applicable to jobs that are running on Fargate resources and shouldn't be provided.</p> </note>",
  },
)

export type Device = Static<typeof DeviceSchema>

export const DevicesListSchema = Type.Array(DeviceSchema, { ref: 'DevicesList' })

export type DevicesList = Static<typeof DevicesListSchema>

export const TmpfsSchema = Type.Object(
  {
    containerPath: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The absolute file path in the container where the <code>tmpfs</code> volume is mounted.',
      }),
    ]),
    size: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The size (in MiB) of the <code>tmpfs</code> volume.' }),
    ]),
    mountOptions: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            '<p>The list of <code>tmpfs</code> volume mount options.</p> <p>Valid values: "<code>defaults</code>" | "<code>ro</code>" | "<code>rw</code>" | "<code>suid</code>" | "<code>nosuid</code>" | "<code>dev</code>" | "<code>nodev</code>" | "<code>exec</code>" | "<code>noexec</code>" | "<code>sync</code>" | "<code>async</code>" | "<code>dirsync</code>" | "<code>remount</code>" | "<code>mand</code>" | "<code>nomand</code>" | "<code>atime</code>" | "<code>noatime</code>" | "<code>diratime</code>" | "<code>nodiratime</code>" | "<code>bind</code>" | "<code>rbind" | "unbindable" | "runbindable" | "private" | "rprivate" | "shared" | "rshared" | "slave" | "rslave" | "relatime</code>" | "<code>norelatime</code>" | "<code>strictatime</code>" | "<code>nostrictatime</code>" | "<code>mode</code>" | "<code>uid</code>" | "<code>gid</code>" | "<code>nr_inodes</code>" | "<code>nr_blocks</code>" | "<code>mpol</code>"</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'Tmpfs',
    description:
      "<p>The container path, mount options, and size of the <code>tmpfs</code> mount.</p> <note> <p>This object isn't applicable to jobs that are running on Fargate resources.</p> </note>",
  },
)

export type Tmpfs = Static<typeof TmpfsSchema>

export const TmpfsListSchema = Type.Array(TmpfsSchema, { ref: 'TmpfsList' })

export type TmpfsList = Static<typeof TmpfsListSchema>

export const LinuxParametersSchema = Type.Object(
  {
    devices: Type.Optional(
      Type.Intersect([
        DevicesListSchema,
        Type.Any({
          description:
            '<p>Any of the host devices to expose to the container. This parameter maps to <code>Devices</code> in the <a href="https://docs.docker.com/engine/api/v1.23/#create-a-container">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.23/">Docker Remote API</a> and the <code>--device</code> option to <a href="https://docs.docker.com/engine/reference/run/">docker run</a>.</p> <note> <p>This parameter isn\'t applicable to jobs that are running on Fargate resources. Don\'t provide it for these jobs.</p> </note>',
        }),
      ]),
    ),
    initProcessEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'If true, run an <code>init</code> process inside the container that forwards signals and reaps processes. This parameter maps to the <code>--init</code> option to <a href="https://docs.docker.com/engine/reference/run/">docker run</a>. This parameter requires version 1.25 of the Docker Remote API or greater on your container instance. To check the Docker Remote API version on your container instance, log in to your container instance and run the following command: <code>sudo docker version | grep "Server API version"</code> ',
        }),
      ]),
    ),
    sharedMemorySize: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            '<p>The value for the size (in MiB) of the <code>/dev/shm</code> volume. This parameter maps to the <code>--shm-size</code> option to <a href="https://docs.docker.com/engine/reference/run/">docker run</a>.</p> <note> <p>This parameter isn\'t applicable to jobs that are running on Fargate resources. Don\'t provide it for these jobs.</p> </note>',
        }),
      ]),
    ),
    tmpfs: Type.Optional(
      Type.Intersect([
        TmpfsListSchema,
        Type.Any({
          description:
            '<p>The container path, mount options, and size (in MiB) of the <code>tmpfs</code> mount. This parameter maps to the <code>--tmpfs</code> option to <a href="https://docs.docker.com/engine/reference/run/">docker run</a>.</p> <note> <p>This parameter isn\'t applicable to jobs that are running on Fargate resources. Don\'t provide this parameter for this resource type.</p> </note>',
        }),
      ]),
    ),
    maxSwap: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "<p>The total amount of swap memory (in MiB) a container can use. This parameter is translated to the <code>--memory-swap</code> option to <a href=\"https://docs.docker.com/engine/reference/run/\">docker run</a> where the value is the sum of the container memory plus the <code>maxSwap</code> value. For more information, see <a href=\"https://docs.docker.com/config/containers/resource_constraints/#--memory-swap-details\"> <code>--memory-swap</code> details</a> in the Docker documentation.</p> <p>If a <code>maxSwap</code> value of <code>0</code> is specified, the container doesn't use swap. Accepted values are <code>0</code> or any positive integer. If the <code>maxSwap</code> parameter is omitted, the container doesn't use the swap configuration for the container instance that it's running on. A <code>maxSwap</code> value must be set for the <code>swappiness</code> parameter to be used.</p> <note> <p>This parameter isn't applicable to jobs that are running on Fargate resources. Don't provide it for these jobs.</p> </note>",
        }),
      ]),
    ),
    swappiness: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "<p>You can use this parameter to tune a container's memory swappiness behavior. A <code>swappiness</code> value of <code>0</code> causes swapping to not occur unless absolutely necessary. A <code>swappiness</code> value of <code>100</code> causes pages to be swapped aggressively. Valid values are whole numbers between <code>0</code> and <code>100</code>. If the <code>swappiness</code> parameter isn't specified, a default value of <code>60</code> is used. If a value isn't specified for <code>maxSwap</code>, then this parameter is ignored. If <code>maxSwap</code> is set to 0, the container doesn't use swap. This parameter maps to the <code>--memory-swappiness</code> option to <a href=\"https://docs.docker.com/engine/reference/run/\">docker run</a>.</p> <p>Consider the following when you use a per-container swap configuration.</p> <ul> <li> <p>Swap space must be enabled and allocated on the container instance for the containers to use.</p> <note> <p>By default, the Amazon ECS optimized AMIs don't have swap enabled. You must enable swap on the instance to use this feature. For more information, see <a href=\"https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-store-swap-volumes.html\">Instance store swap volumes</a> in the <i>Amazon EC2 User Guide for Linux Instances</i> or <a href=\"http://aws.amazon.com/premiumsupport/knowledge-center/ec2-memory-swap-file/\">How do I allocate memory to work as swap space in an Amazon EC2 instance by using a swap file?</a> </p> </note> </li> <li> <p>The swap space parameters are only supported for job definitions using EC2 resources.</p> </li> <li> <p>If the <code>maxSwap</code> and <code>swappiness</code> parameters are omitted from a job definition, each container has a default <code>swappiness</code> value of 60. Moreover, the total swap usage is limited to two times the memory reservation of the container.</p> </li> </ul> <note> <p>This parameter isn't applicable to jobs that are running on Fargate resources. Don't provide it for these jobs.</p> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'LinuxParameters',
    description:
      'Linux-specific modifications that are applied to the container, such as details for device mappings.',
  },
)

export type LinuxParameters = Static<typeof LinuxParametersSchema>

export const LogDriverSchema = Type.Union(
  [
    Type.Literal('json-file'),
    Type.Literal('syslog'),
    Type.Literal('journald'),
    Type.Literal('gelf'),
    Type.Literal('fluentd'),
    Type.Literal('awslogs'),
    Type.Literal('splunk'),
  ],
  { ref: 'LogDriver' },
)

export type LogDriver = Static<typeof LogDriverSchema>

export const LogConfigurationOptionsMapSchema = Type.Record(Type.String(), StringSchema, {
  ref: 'LogConfigurationOptionsMap',
})

export type LogConfigurationOptionsMap = Static<typeof LogConfigurationOptionsMapSchema>

export const SecretSchema = Type.Object(
  {
    name: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the secret.' })]),
    valueFrom: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "<p>The secret to expose to the container. The supported values are either the full Amazon Resource Name (ARN) of the Secrets Manager secret or the full ARN of the parameter in the Amazon Web Services Systems Manager Parameter Store.</p> <note> <p>If the Amazon Web Services Systems Manager Parameter Store parameter exists in the same Region as the job you're launching, then you can use either the full Amazon Resource Name (ARN) or name of the parameter. If the parameter exists in a different Region, then the full ARN must be specified.</p> </note>",
      }),
    ]),
  },
  {
    ref: 'Secret',
    description:
      '<p>An object that represents the secret to expose to your container. Secrets can be exposed to a container in the following ways:</p> <ul> <li> <p>To inject sensitive data into your containers as environment variables, use the <code>secrets</code> container definition parameter.</p> </li> <li> <p>To reference sensitive information in the log configuration of a container, use the <code>secretOptions</code> container definition parameter.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/specifying-sensitive-data.html">Specifying sensitive data</a> in the <i>Batch User Guide</i>.</p>',
  },
)

export type Secret = Static<typeof SecretSchema>

export const SecretListSchema = Type.Array(SecretSchema, { ref: 'SecretList' })

export type SecretList = Static<typeof SecretListSchema>

export const LogConfigurationSchema = Type.Object(
  {
    logDriver: Type.Intersect([
      LogDriverSchema,
      Type.Any({
        description:
          '<p>The log driver to use for the container. The valid values that are listed for this parameter are log drivers that the Amazon ECS container agent can communicate with by default.</p> <p>The supported log drivers are <code>awslogs</code>, <code>fluentd</code>, <code>gelf</code>, <code>json-file</code>, <code>journald</code>, <code>logentries</code>, <code>syslog</code>, and <code>splunk</code>.</p> <note> <p>Jobs that are running on Fargate resources are restricted to the <code>awslogs</code> and <code>splunk</code> log drivers.</p> </note> <dl> <dt>awslogs</dt> <dd> <p>Specifies the Amazon CloudWatch Logs logging driver. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/using_awslogs.html">Using the awslogs log driver</a> in the <i>Batch User Guide</i> and <a href="https://docs.docker.com/config/containers/logging/awslogs/">Amazon CloudWatch Logs logging driver</a> in the Docker documentation.</p> </dd> <dt>fluentd</dt> <dd> <p>Specifies the Fluentd logging driver. For more information including usage and options, see <a href="https://docs.docker.com/config/containers/logging/fluentd/">Fluentd logging driver</a> in the <i>Docker documentation</i>.</p> </dd> <dt>gelf</dt> <dd> <p>Specifies the Graylog Extended Format (GELF) logging driver. For more information including usage and options, see <a href="https://docs.docker.com/config/containers/logging/gelf/">Graylog Extended Format logging driver</a> in the <i>Docker documentation</i>.</p> </dd> <dt>journald</dt> <dd> <p>Specifies the journald logging driver. For more information including usage and options, see <a href="https://docs.docker.com/config/containers/logging/journald/">Journald logging driver</a> in the <i>Docker documentation</i>.</p> </dd> <dt>json-file</dt> <dd> <p>Specifies the JSON file logging driver. For more information including usage and options, see <a href="https://docs.docker.com/config/containers/logging/json-file/">JSON File logging driver</a> in the <i>Docker documentation</i>.</p> </dd> <dt>splunk</dt> <dd> <p>Specifies the Splunk logging driver. For more information including usage and options, see <a href="https://docs.docker.com/config/containers/logging/splunk/">Splunk logging driver</a> in the <i>Docker documentation</i>.</p> </dd> <dt>syslog</dt> <dd> <p>Specifies the syslog logging driver. For more information including usage and options, see <a href="https://docs.docker.com/config/containers/logging/syslog/">Syslog logging driver</a> in the <i>Docker documentation</i>.</p> </dd> </dl> <note> <p>If you have a custom driver that\'s not listed earlier that you want to work with the Amazon ECS container agent, you can fork the Amazon ECS container agent project that\'s <a href="https://github.com/aws/amazon-ecs-agent">available on GitHub</a> and customize it to work with that driver. We encourage you to submit pull requests for changes that you want to have included. However, Amazon Web Services doesn\'t currently support running modified copies of this software.</p> </note> <p>This parameter requires version 1.18 of the Docker Remote API or greater on your container instance. To check the Docker Remote API version on your container instance, log in to your container instance and run the following command: <code>sudo docker version | grep "Server API version"</code> </p>',
      }),
    ]),
    options: Type.Optional(
      Type.Intersect([
        LogConfigurationOptionsMapSchema,
        Type.Any({
          description:
            'The configuration options to send to the log driver. This parameter requires version 1.19 of the Docker Remote API or greater on your container instance. To check the Docker Remote API version on your container instance, log in to your container instance and run the following command: <code>sudo docker version | grep "Server API version"</code> ',
        }),
      ]),
    ),
    secretOptions: Type.Optional(
      Type.Intersect([
        SecretListSchema,
        Type.Any({
          description:
            'The secrets to pass to the log configuration. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/specifying-sensitive-data.html">Specifying sensitive data</a> in the <i>Batch User Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'LogConfiguration',
    description: 'Log configuration options to send to a custom log driver for the container.',
  },
)

export type LogConfiguration = Static<typeof LogConfigurationSchema>

export const AssignPublicIpSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  { ref: 'AssignPublicIp' },
)

export type AssignPublicIp = Static<typeof AssignPublicIpSchema>

export const NetworkConfigurationSchema = Type.Object(
  {
    assignPublicIp: Type.Optional(
      Type.Intersect([
        AssignPublicIpSchema,
        Type.Any({
          description:
            'Indicates whether the job has a public IP address. For a job that\'s running on Fargate resources in a private subnet to send outbound traffic to the internet (for example, to pull container images), the private subnet requires a NAT gateway be attached to route requests to the internet. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-networking.html">Amazon ECS task networking</a> in the <i>Amazon Elastic Container Service Developer Guide</i>. The default value is "<code>DISABLED</code>".',
        }),
      ]),
    ),
  },
  {
    ref: 'NetworkConfiguration',
    description:
      'The network configuration for jobs that are running on Fargate resources. Jobs that are running on EC2 resources must not specify this parameter.',
  },
)

export type NetworkConfiguration = Static<typeof NetworkConfigurationSchema>

export const FargatePlatformConfigurationSchema = Type.Object(
  {
    platformVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Fargate platform version where the jobs are running. A platform version is specified only for jobs that are running on Fargate resources. If one isn\'t specified, the <code>LATEST</code> platform version is used by default. This uses a recent, approved version of the Fargate platform for compute resources. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/platform_versions.html">Fargate platform versions</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'FargatePlatformConfiguration',
    description:
      'The platform configuration for jobs that are running on Fargate resources. Jobs that run on EC2 resources must not specify this parameter.',
  },
)

export type FargatePlatformConfiguration = Static<typeof FargatePlatformConfigurationSchema>

export const EphemeralStorageSchema = Type.Object(
  {
    sizeInGiB: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The total amount, in GiB, of ephemeral storage to set for the task. The minimum supported value is <code>21</code> GiB and the maximum supported value is <code>200</code> GiB.',
      }),
    ]),
  },
  {
    ref: 'EphemeralStorage',
    description:
      'The amount of ephemeral storage to allocate for the task. This parameter is used to expand the total amount of ephemeral storage available, beyond the default amount, for tasks hosted on Fargate.',
  },
)

export type EphemeralStorage = Static<typeof EphemeralStorageSchema>

export const RuntimePlatformSchema = Type.Object(
  {
    operatingSystemFamily: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The operating system for the compute environment. Valid values are: <code>LINUX</code> (default), <code>WINDOWS_SERVER_2019_CORE</code>, <code>WINDOWS_SERVER_2019_FULL</code>, <code>WINDOWS_SERVER_2022_CORE</code>, and <code>WINDOWS_SERVER_2022_FULL</code>.</p> <note> <p>The following parameters can’t be set for Windows containers: <code>linuxParameters</code>, <code>privileged</code>, <code>user</code>, <code>ulimits</code>, <code>readonlyRootFilesystem</code>, and <code>efsVolumeConfiguration</code>.</p> </note> <note> <p>The Batch Scheduler checks before registering a task definition with Fargate. If the job requires a Windows container and the first compute environment is <code>LINUX</code>, the compute environment is skipped and the next is checked until a Windows-based compute environment is found.</p> </note> <note> <p>Fargate Spot is not supported for Windows-based containers on Fargate. A job queue will be blocked if a Fargate Windows job is submitted to a job queue with only Fargate Spot compute environments. However, you can attach both <code>FARGATE</code> and <code>FARGATE_SPOT</code> compute environments to the same job queue.</p> </note>',
        }),
      ]),
    ),
    cpuArchitecture: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The vCPU architecture. The default value is <code>X86_64</code>. Valid values are <code>X86_64</code> and <code>ARM64</code>.</p> <note> <p>This parameter must be set to <code>X86_64</code> for Windows containers.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'RuntimePlatform',
    description:
      'An object that represents the compute environment architecture for Batch jobs on Fargate.',
  },
)

export type RuntimePlatform = Static<typeof RuntimePlatformSchema>

export const ContainerPropertiesSchema = Type.Object(
  {
    image: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The image used to start a container. This string is passed directly to the Docker daemon. Images in the Docker Hub registry are available by default. Other repositories are specified with <code> <i>repository-url</i>/<i>image</i>:<i>tag</i> </code>. It can be 255 characters long. It can contain uppercase and lowercase letters, numbers, hyphens (-), underscores (_), colons (:), periods (.), forward slashes (/), and number signs (#). This parameter maps to <code>Image</code> in the <a href="https://docs.docker.com/engine/api/v1.23/#create-a-container">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.23/">Docker Remote API</a> and the <code>IMAGE</code> parameter of <a href="https://docs.docker.com/engine/reference/run/">docker run</a>.</p> <note> <p>Docker image architecture must match the processor architecture of the compute resources that they\'re scheduled on. For example, ARM-based Docker images can only run on ARM-based compute resources.</p> </note> <ul> <li> <p>Images in Amazon ECR Public repositories use the full <code>registry/repository[:tag]</code> or <code>registry/repository[@digest]</code> naming conventions. For example, <code>public.ecr.aws/<i>registry_alias</i>/<i>my-web-app</i>:<i>latest</i> </code>.</p> </li> <li> <p>Images in Amazon ECR repositories use the full registry and repository URI (for example, <code>123456789012.dkr.ecr.&lt;region-name&gt;.amazonaws.com/&lt;repository-name&gt;</code>).</p> </li> <li> <p>Images in official repositories on Docker Hub use a single name (for example, <code>ubuntu</code> or <code>mongo</code>).</p> </li> <li> <p>Images in other repositories on Docker Hub are qualified with an organization name (for example, <code>amazon/amazon-ecs-agent</code>).</p> </li> <li> <p>Images in other online repositories are qualified further by a domain name (for example, <code>quay.io/assemblyline/ubuntu</code>).</p> </li> </ul>',
        }),
      ]),
    ),
    vcpus: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            '<p>This parameter is deprecated, use <code>resourceRequirements</code> to specify the vCPU requirements for the job definition. It\'s not supported for jobs running on Fargate resources. For jobs running on EC2 resources, it specifies the number of vCPUs reserved for the job.</p> <p>Each vCPU is equivalent to 1,024 CPU shares. This parameter maps to <code>CpuShares</code> in the <a href="https://docs.docker.com/engine/api/v1.23/#create-a-container">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.23/">Docker Remote API</a> and the <code>--cpu-shares</code> option to <a href="https://docs.docker.com/engine/reference/run/">docker run</a>. The number of vCPUs must be specified but can be specified in several places. You must specify it at least once for each node.</p>This field is deprecated, use resourceRequirements instead.',
          deprecated: true,
        }),
      ]),
    ),
    memory: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "This parameter is deprecated, use <code>resourceRequirements</code> to specify the memory requirements for the job definition. It's not supported for jobs running on Fargate resources. For jobs that run on EC2 resources, it specifies the memory hard limit (in MiB) for a container. If your container attempts to exceed the specified number, it's terminated. You must specify at least 4 MiB of memory for a job using this parameter. The memory hard limit can be specified in several places. It must be specified for each node at least once.This field is deprecated, use resourceRequirements instead.",
          deprecated: true,
        }),
      ]),
    ),
    command: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'The command that\'s passed to the container. This parameter maps to <code>Cmd</code> in the <a href="https://docs.docker.com/engine/api/v1.23/#create-a-container">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.23/">Docker Remote API</a> and the <code>COMMAND</code> parameter to <a href="https://docs.docker.com/engine/reference/run/">docker run</a>. For more information, see <a href="https://docs.docker.com/engine/reference/builder/#cmd">https://docs.docker.com/engine/reference/builder/#cmd</a>.',
        }),
      ]),
    ),
    jobRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the IAM role that the container can assume for Amazon Web Services permissions. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-iam-roles.html">IAM roles for tasks</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
        }),
      ]),
    ),
    executionRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the execution role that Batch can assume. For jobs that run on Fargate resources, you must provide an execution role. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/execution-IAM-role.html">Batch execution IAM role</a> in the <i>Batch User Guide</i>.',
        }),
      ]),
    ),
    volumes: Type.Optional(
      Type.Intersect([
        VolumesSchema,
        Type.Any({ description: 'A list of data volumes used in a job.' }),
      ]),
    ),
    environment: Type.Optional(
      Type.Intersect([
        EnvironmentVariablesSchema,
        Type.Any({
          description:
            '<p>The environment variables to pass to a container. This parameter maps to <code>Env</code> in the <a href="https://docs.docker.com/engine/api/v1.23/#create-a-container">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.23/">Docker Remote API</a> and the <code>--env</code> option to <a href="https://docs.docker.com/engine/reference/run/">docker run</a>.</p> <important> <p>We don\'t recommend using plaintext environment variables for sensitive information, such as credential data.</p> </important> <note> <p>Environment variables cannot start with "<code>AWS_BATCH</code>". This naming convention is reserved for variables that Batch sets.</p> </note>',
        }),
      ]),
    ),
    mountPoints: Type.Optional(
      Type.Intersect([
        MountPointsSchema,
        Type.Any({
          description:
            'The mount points for data volumes in your container. This parameter maps to <code>Volumes</code> in the <a href="https://docs.docker.com/engine/api/v1.23/#create-a-container">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.23/">Docker Remote API</a> and the <code>--volume</code> option to <a href="https://docs.docker.com/engine/reference/run/">docker run</a>.',
        }),
      ]),
    ),
    readonlyRootFilesystem: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'When this parameter is true, the container is given read-only access to its root file system. This parameter maps to <code>ReadonlyRootfs</code> in the <a href="https://docs.docker.com/engine/api/v1.23/#create-a-container">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.23/">Docker Remote API</a> and the <code>--read-only</code> option to <code>docker run</code>.',
        }),
      ]),
    ),
    privileged: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>When this parameter is true, the container is given elevated permissions on the host container instance (similar to the <code>root</code> user). This parameter maps to <code>Privileged</code> in the <a href="https://docs.docker.com/engine/api/v1.23/#create-a-container">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.23/">Docker Remote API</a> and the <code>--privileged</code> option to <a href="https://docs.docker.com/engine/reference/run/">docker run</a>. The default value is false.</p> <note> <p>This parameter isn\'t applicable to jobs that are running on Fargate resources and shouldn\'t be provided, or specified as false.</p> </note>',
        }),
      ]),
    ),
    ulimits: Type.Optional(
      Type.Intersect([
        UlimitsSchema,
        Type.Any({
          description:
            '<p>A list of <code>ulimits</code> to set in the container. This parameter maps to <code>Ulimits</code> in the <a href="https://docs.docker.com/engine/api/v1.23/#create-a-container">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.23/">Docker Remote API</a> and the <code>--ulimit</code> option to <a href="https://docs.docker.com/engine/reference/run/">docker run</a>.</p> <note> <p>This parameter isn\'t applicable to jobs that are running on Fargate resources and shouldn\'t be provided.</p> </note>',
        }),
      ]),
    ),
    user: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The user name to use inside the container. This parameter maps to <code>User</code> in the <a href="https://docs.docker.com/engine/api/v1.23/#create-a-container">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.23/">Docker Remote API</a> and the <code>--user</code> option to <a href="https://docs.docker.com/engine/reference/run/">docker run</a>.',
        }),
      ]),
    ),
    instanceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The instance type to use for a multi-node parallel job. All node groups in a multi-node parallel job must use the same instance type.</p> <note> <p>This parameter isn't applicable to single-node container jobs or jobs that run on Fargate resources, and shouldn't be provided.</p> </note>",
        }),
      ]),
    ),
    resourceRequirements: Type.Optional(
      Type.Intersect([
        ResourceRequirementsSchema,
        Type.Any({
          description:
            'The type and amount of resources to assign to a container. The supported resources include <code>GPU</code>, <code>MEMORY</code>, and <code>VCPU</code>.',
        }),
      ]),
    ),
    linuxParameters: Type.Optional(
      Type.Intersect([
        LinuxParametersSchema,
        Type.Any({
          description:
            'Linux-specific modifications that are applied to the container, such as details for device mappings.',
        }),
      ]),
    ),
    logConfiguration: Type.Optional(
      Type.Intersect([
        LogConfigurationSchema,
        Type.Any({
          description:
            '<p>The log configuration specification for the container.</p> <p>This parameter maps to <code>LogConfig</code> in the <a href="https://docs.docker.com/engine/api/v1.23/#create-a-container">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.23/">Docker Remote API</a> and the <code>--log-driver</code> option to <a href="https://docs.docker.com/engine/reference/run/">docker run</a>. By default, containers use the same logging driver that the Docker daemon uses. However the container might use a different logging driver than the Docker daemon by specifying a log driver with this parameter in the container definition. To use a different logging driver for a container, the log system must be configured properly on the container instance (or on a different log server for remote logging options). For more information on the options for different supported log drivers, see <a href="https://docs.docker.com/engine/admin/logging/overview/">Configure logging drivers</a> in the Docker documentation.</p> <note> <p>Batch currently supports a subset of the logging drivers available to the Docker daemon (shown in the <a>LogConfiguration</a> data type).</p> </note> <p>This parameter requires version 1.18 of the Docker Remote API or greater on your container instance. To check the Docker Remote API version on your container instance, log in to your container instance and run the following command: <code>sudo docker version | grep "Server API version"</code> </p> <note> <p>The Amazon ECS container agent running on a container instance must register the logging drivers available on that instance with the <code>ECS_AVAILABLE_LOGGING_DRIVERS</code> environment variable before containers placed on that instance can use these log configuration options. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-agent-config.html">Amazon ECS container agent configuration</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> </note>',
        }),
      ]),
    ),
    secrets: Type.Optional(
      Type.Intersect([
        SecretListSchema,
        Type.Any({
          description:
            'The secrets for the container. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/specifying-sensitive-data.html">Specifying sensitive data</a> in the <i>Batch User Guide</i>.',
        }),
      ]),
    ),
    networkConfiguration: Type.Optional(
      Type.Intersect([
        NetworkConfigurationSchema,
        Type.Any({
          description:
            'The network configuration for jobs that are running on Fargate resources. Jobs that are running on EC2 resources must not specify this parameter.',
        }),
      ]),
    ),
    fargatePlatformConfiguration: Type.Optional(
      Type.Intersect([
        FargatePlatformConfigurationSchema,
        Type.Any({
          description:
            'The platform configuration for jobs that are running on Fargate resources. Jobs that are running on EC2 resources must not specify this parameter.',
        }),
      ]),
    ),
    ephemeralStorage: Type.Optional(
      Type.Intersect([
        EphemeralStorageSchema,
        Type.Any({
          description:
            'The amount of ephemeral storage to allocate for the task. This parameter is used to expand the total amount of ephemeral storage available, beyond the default amount, for tasks hosted on Fargate.',
        }),
      ]),
    ),
    runtimePlatform: Type.Optional(RuntimePlatformSchema),
  },
  {
    ref: 'ContainerProperties',
    description:
      "Container properties are used for Amazon ECS based job definitions. These properties to describe the container that's launched as part of a job.",
  },
)

export type ContainerProperties = Static<typeof ContainerPropertiesSchema>

export const JobTimeoutSchema = Type.Object(
  {
    attemptDurationSeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "<p>The job timeout time (in seconds) that's measured from the job attempt's <code>startedAt</code> timestamp. After this time passes, Batch terminates your jobs if they aren't finished. The minimum value for the timeout is 60 seconds.</p> <p>For array jobs, the timeout applies to the child jobs, not to the parent array job.</p> <p>For multi-node parallel (MNP) jobs, the timeout applies to the whole job, not to the individual nodes.</p>",
        }),
      ]),
    ),
  },
  { ref: 'JobTimeout', description: 'An object that represents a job timeout configuration.' },
)

export type JobTimeout = Static<typeof JobTimeoutSchema>

export const NodeRangePropertySchema = Type.Object(
  {
    targetNodes: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The range of nodes, using node index values. A range of <code>0:3</code> indicates nodes with index values of <code>0</code> through <code>3</code>. If the starting range value is omitted (<code>:n</code>), then <code>0</code> is used to start the range. If the ending range value is omitted (<code>n:</code>), then the highest possible node index is used to end the range. Your accumulative node ranges must account for all nodes (<code>0:n</code>). You can nest node ranges (for example, <code>0:10</code> and <code>4:5</code>). In this case, the <code>4:5</code> range properties override the <code>0:10</code> properties.',
      }),
    ]),
    container: Type.Optional(
      Type.Intersect([
        ContainerPropertiesSchema,
        Type.Any({ description: 'The container details for the node range.' }),
      ]),
    ),
  },
  {
    ref: 'NodeRangeProperty',
    description:
      'An object that represents the properties of the node range for a multi-node parallel job.',
  },
)

export type NodeRangeProperty = Static<typeof NodeRangePropertySchema>

export const NodeRangePropertiesSchema = Type.Array(NodeRangePropertySchema, {
  ref: 'NodeRangeProperties',
})

export type NodeRangeProperties = Static<typeof NodeRangePropertiesSchema>

export const NodePropertiesSchema = Type.Object(
  {
    numNodes: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description: 'The number of nodes that are associated with a multi-node parallel job.',
      }),
    ]),
    mainNode: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'Specifies the node index for the main node of a multi-node parallel job. This node index value must be fewer than the number of nodes.',
      }),
    ]),
    nodeRangeProperties: Type.Intersect([
      NodeRangePropertiesSchema,
      Type.Any({
        description:
          'A list of node ranges and their properties that are associated with a multi-node parallel job.',
      }),
    ]),
  },
  {
    ref: 'NodeProperties',
    description:
      "<p>An object that represents the node properties of a multi-node parallel job.</p> <note> <p>Node properties can't be specified for Amazon EKS based job definitions.</p> </note>",
  },
)

export type NodeProperties = Static<typeof NodePropertiesSchema>

export const PlatformCapabilitySchema = Type.Union([Type.Literal('EC2'), Type.Literal('FARGATE')], {
  ref: 'PlatformCapability',
})

export type PlatformCapability = Static<typeof PlatformCapabilitySchema>

export const PlatformCapabilityListSchema = Type.Array(PlatformCapabilitySchema, {
  ref: 'PlatformCapabilityList',
})

export type PlatformCapabilityList = Static<typeof PlatformCapabilityListSchema>

export const EksContainerEnvironmentVariableSchema = Type.Object(
  {
    name: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the environment variable.' }),
    ]),
    value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The value of the environment variable.' }),
      ]),
    ),
  },
  { ref: 'EksContainerEnvironmentVariable', description: 'An environment variable.' },
)

export type EksContainerEnvironmentVariable = Static<typeof EksContainerEnvironmentVariableSchema>

export const EksContainerEnvironmentVariablesSchema = Type.Array(
  EksContainerEnvironmentVariableSchema,
  { ref: 'EksContainerEnvironmentVariables' },
)

export type EksContainerEnvironmentVariables = Static<typeof EksContainerEnvironmentVariablesSchema>

export const QuantitySchema = Type.String({ ref: 'Quantity', minLength: 1, maxLength: 256 })

export type Quantity = Static<typeof QuantitySchema>

export const EksLimitsSchema = Type.Record(Type.String(), QuantitySchema, { ref: 'EksLimits' })

export type EksLimits = Static<typeof EksLimitsSchema>

export const EksRequestsSchema = Type.Record(Type.String(), QuantitySchema, { ref: 'EksRequests' })

export type EksRequests = Static<typeof EksRequestsSchema>

export const EksContainerResourceRequirementsSchema = Type.Object(
  {
    limits: Type.Optional(
      Type.Intersect([
        EksLimitsSchema,
        Type.Any({
          description:
            "<p>The type and quantity of the resources to reserve for the container. The values vary based on the <code>name</code> that's specified. Resources can be requested using either the <code>limits</code> or the <code>requests</code> objects.</p> <dl> <dt>memory</dt> <dd> <p>The memory hard limit (in MiB) for the container, using whole integers, with a \"Mi\" suffix. If your container attempts to exceed the memory specified, the container is terminated. You must specify at least 4 MiB of memory for a job. <code>memory</code> can be specified in <code>limits</code>, <code>requests</code>, or both. If <code>memory</code> is specified in both places, then the value that's specified in <code>limits</code> must be equal to the value that's specified in <code>requests</code>.</p> <note> <p>To maximize your resource utilization, provide your jobs with as much memory as possible for the specific instance type that you are using. To learn how, see <a href=\"https://docs.aws.amazon.com/batch/latest/userguide/memory-management.html\">Memory management</a> in the <i>Batch User Guide</i>.</p> </note> </dd> <dt>cpu</dt> <dd> <p>The number of CPUs that's reserved for the container. Values must be an even multiple of <code>0.25</code>. <code>cpu</code> can be specified in <code>limits</code>, <code>requests</code>, or both. If <code>cpu</code> is specified in both places, then the value that's specified in <code>limits</code> must be at least as large as the value that's specified in <code>requests</code>.</p> </dd> <dt>nvidia.com/gpu</dt> <dd> <p>The number of GPUs that's reserved for the container. Values must be a whole integer. <code>memory</code> can be specified in <code>limits</code>, <code>requests</code>, or both. If <code>memory</code> is specified in both places, then the value that's specified in <code>limits</code> must be equal to the value that's specified in <code>requests</code>.</p> </dd> </dl>",
        }),
      ]),
    ),
    requests: Type.Optional(
      Type.Intersect([
        EksRequestsSchema,
        Type.Any({
          description:
            "<p>The type and quantity of the resources to request for the container. The values vary based on the <code>name</code> that's specified. Resources can be requested by using either the <code>limits</code> or the <code>requests</code> objects.</p> <dl> <dt>memory</dt> <dd> <p>The memory hard limit (in MiB) for the container, using whole integers, with a \"Mi\" suffix. If your container attempts to exceed the memory specified, the container is terminated. You must specify at least 4 MiB of memory for a job. <code>memory</code> can be specified in <code>limits</code>, <code>requests</code>, or both. If <code>memory</code> is specified in both, then the value that's specified in <code>limits</code> must be equal to the value that's specified in <code>requests</code>.</p> <note> <p>If you're trying to maximize your resource utilization by providing your jobs as much memory as possible for a particular instance type, see <a href=\"https://docs.aws.amazon.com/batch/latest/userguide/memory-management.html\">Memory management</a> in the <i>Batch User Guide</i>.</p> </note> </dd> <dt>cpu</dt> <dd> <p>The number of CPUs that are reserved for the container. Values must be an even multiple of <code>0.25</code>. <code>cpu</code> can be specified in <code>limits</code>, <code>requests</code>, or both. If <code>cpu</code> is specified in both, then the value that's specified in <code>limits</code> must be at least as large as the value that's specified in <code>requests</code>.</p> </dd> <dt>nvidia.com/gpu</dt> <dd> <p>The number of GPUs that are reserved for the container. Values must be a whole integer. <code>nvidia.com/gpu</code> can be specified in <code>limits</code>, <code>requests</code>, or both. If <code>nvidia.com/gpu</code> is specified in both, then the value that's specified in <code>limits</code> must be equal to the value that's specified in <code>requests</code>.</p> </dd> </dl>",
        }),
      ]),
    ),
  },
  {
    ref: 'EksContainerResourceRequirements',
    description:
      'The type and amount of resources to assign to a container. The supported resources include <code>memory</code>, <code>cpu</code>, and <code>nvidia.com/gpu</code>. For more information, see <a href="https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/">Resource management for pods and containers</a> in the <i>Kubernetes documentation</i>.',
  },
)

export type EksContainerResourceRequirements = Static<typeof EksContainerResourceRequirementsSchema>

export const EksContainerVolumeMountSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name the volume mount. This must match the name of one of the volumes in the pod.',
        }),
      ]),
    ),
    mountPath: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The path on the container where the volume is mounted.' }),
      ]),
    ),
    readOnly: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'If this value is <code>true</code>, the container has read-only access to the volume. Otherwise, the container can write to the volume. The default value is <code>false</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'EksContainerVolumeMount',
    description:
      'The volume mounts for a container for an Amazon EKS job. For more information about volumes and volume mounts in Kubernetes, see <a href="https://kubernetes.io/docs/concepts/storage/volumes/">Volumes</a> in the <i>Kubernetes documentation</i>.',
  },
)

export type EksContainerVolumeMount = Static<typeof EksContainerVolumeMountSchema>

export const EksContainerVolumeMountsSchema = Type.Array(EksContainerVolumeMountSchema, {
  ref: 'EksContainerVolumeMounts',
})

export type EksContainerVolumeMounts = Static<typeof EksContainerVolumeMountsSchema>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const EksContainerSecurityContextSchema = Type.Object(
  {
    runAsUser: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'When this parameter is specified, the container is run as the specified user ID (<code>uid</code>). If this parameter isn\'t specified, the default is the user that\'s specified in the image metadata. This parameter maps to <code>RunAsUser</code> and <code>MustRanAs</code> policy in the <a href="https://kubernetes.io/docs/concepts/security/pod-security-policy/#users-and-groups">Users and groups pod security policies</a> in the <i>Kubernetes documentation</i>.',
        }),
      ]),
    ),
    runAsGroup: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'When this parameter is specified, the container is run as the specified group ID (<code>gid</code>). If this parameter isn\'t specified, the default is the group that\'s specified in the image metadata. This parameter maps to <code>RunAsGroup</code> and <code>MustRunAs</code> policy in the <a href="https://kubernetes.io/docs/concepts/security/pod-security-policy/#users-and-groups">Users and groups pod security policies</a> in the <i>Kubernetes documentation</i>.',
        }),
      ]),
    ),
    privileged: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'When this parameter is <code>true</code>, the container is given elevated permissions on the host container instance. The level of permissions are similar to the <code>root</code> user permissions. The default value is <code>false</code>. This parameter maps to <code>privileged</code> policy in the <a href="https://kubernetes.io/docs/concepts/security/pod-security-policy/#privileged">Privileged pod security policies</a> in the <i>Kubernetes documentation</i>.',
        }),
      ]),
    ),
    readOnlyRootFilesystem: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'When this parameter is <code>true</code>, the container is given read-only access to its root file system. The default value is <code>false</code>. This parameter maps to <code>ReadOnlyRootFilesystem</code> policy in the <a href="https://kubernetes.io/docs/concepts/security/pod-security-policy/#volumes-and-file-systems">Volumes and file systems pod security policies</a> in the <i>Kubernetes documentation</i>.',
        }),
      ]),
    ),
    runAsNonRoot: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'When this parameter is specified, the container is run as a user with a <code>uid</code> other than 0. If this parameter isn\'t specified, so such rule is enforced. This parameter maps to <code>RunAsUser</code> and <code>MustRunAsNonRoot</code> policy in the <a href="https://kubernetes.io/docs/concepts/security/pod-security-policy/#users-and-groups">Users and groups pod security policies</a> in the <i>Kubernetes documentation</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'EksContainerSecurityContext',
    description:
      'The security context for a job. For more information, see <a href="https://kubernetes.io/docs/tasks/configure-pod-container/security-context/">Configure a security context for a pod or container</a> in the <i>Kubernetes documentation</i>.',
  },
)

export type EksContainerSecurityContext = Static<typeof EksContainerSecurityContextSchema>

export const EksContainerSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the container. If the name isn\'t specified, the default name "<code>Default</code>" is used. Each container in a pod must have a unique name.',
        }),
      ]),
    ),
    image: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Docker image used to start the container.' }),
    ]),
    imagePullPolicy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The image pull policy for the container. Supported values are <code>Always</code>, <code>IfNotPresent</code>, and <code>Never</code>. This parameter defaults to <code>IfNotPresent</code>. However, if the <code>:latest</code> tag is specified, it defaults to <code>Always</code>. For more information, see <a href="https://kubernetes.io/docs/concepts/containers/images/#updating-images">Updating images</a> in the <i>Kubernetes documentation</i>.',
        }),
      ]),
    ),
    command: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            '<p>The entrypoint for the container. This isn\'t run within a shell. If this isn\'t specified, the <code>ENTRYPOINT</code> of the container image is used. Environment variable references are expanded using the container\'s environment.</p> <p>If the referenced environment variable doesn\'t exist, the reference in the command isn\'t changed. For example, if the reference is to "<code>$(NAME1)</code>" and the <code>NAME1</code> environment variable doesn\'t exist, the command string will remain "<code>$(NAME1)</code>." <code>$$</code> is replaced with <code>$</code> and the resulting string isn\'t expanded. For example, <code>$$(VAR_NAME)</code> will be passed as <code>$(VAR_NAME)</code> whether or not the <code>VAR_NAME</code> environment variable exists. The entrypoint can\'t be updated. For more information, see <a href="https://docs.docker.com/engine/reference/builder/#entrypoint">ENTRYPOINT</a> in the <i>Dockerfile reference</i> and <a href="https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/">Define a command and arguments for a container</a> and <a href="https://kubernetes.io/docs/reference/kubernetes-api/workload-resources/pod-v1/#entrypoint">Entrypoint</a> in the <i>Kubernetes documentation</i>.</p>',
        }),
      ]),
    ),
    args: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            '<p>An array of arguments to the entrypoint. If this isn\'t specified, the <code>CMD</code> of the container image is used. This corresponds to the <code>args</code> member in the <a href="https://kubernetes.io/docs/reference/kubernetes-api/workload-resources/pod-v1/#entrypoint">Entrypoint</a> portion of the <a href="https://kubernetes.io/docs/reference/kubernetes-api/workload-resources/pod-v1/">Pod</a> in Kubernetes. Environment variable references are expanded using the container\'s environment.</p> <p>If the referenced environment variable doesn\'t exist, the reference in the command isn\'t changed. For example, if the reference is to "<code>$(NAME1)</code>" and the <code>NAME1</code> environment variable doesn\'t exist, the command string will remain "<code>$(NAME1)</code>." <code>$$</code> is replaced with <code>$</code>, and the resulting string isn\'t expanded. For example, <code>$$(VAR_NAME)</code> is passed as <code>$(VAR_NAME)</code> whether or not the <code>VAR_NAME</code> environment variable exists. For more information, see <a href="https://docs.docker.com/engine/reference/builder/#cmd">CMD</a> in the <i>Dockerfile reference</i> and <a href="https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/">Define a command and arguments for a pod</a> in the <i>Kubernetes documentation</i>.</p>',
        }),
      ]),
    ),
    env: Type.Optional(
      Type.Intersect([
        EksContainerEnvironmentVariablesSchema,
        Type.Any({
          description:
            '<p>The environment variables to pass to a container.</p> <note> <p>Environment variables cannot start with "<code>AWS_BATCH</code>". This naming convention is reserved for variables that Batch sets.</p> </note>',
        }),
      ]),
    ),
    resources: Type.Optional(
      Type.Intersect([
        EksContainerResourceRequirementsSchema,
        Type.Any({
          description:
            'The type and amount of resources to assign to a container. The supported resources include <code>memory</code>, <code>cpu</code>, and <code>nvidia.com/gpu</code>. For more information, see <a href="https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/">Resource management for pods and containers</a> in the <i>Kubernetes documentation</i>.',
        }),
      ]),
    ),
    volumeMounts: Type.Optional(
      Type.Intersect([
        EksContainerVolumeMountsSchema,
        Type.Any({
          description:
            'The volume mounts for the container. Batch supports <code>emptyDir</code>, <code>hostPath</code>, and <code>secret</code> volume types. For more information about volumes and volume mounts in Kubernetes, see <a href="https://kubernetes.io/docs/concepts/storage/volumes/">Volumes</a> in the <i>Kubernetes documentation</i>.',
        }),
      ]),
    ),
    securityContext: Type.Optional(
      Type.Intersect([
        EksContainerSecurityContextSchema,
        Type.Any({
          description:
            'The security context for a job. For more information, see <a href="https://kubernetes.io/docs/tasks/configure-pod-container/security-context/">Configure a security context for a pod or container</a> in the <i>Kubernetes documentation</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'EksContainer',
    description:
      "EKS container properties are used in job definitions for Amazon EKS based job definitions to describe the properties for a container node in the pod that's launched as part of a job. This can't be specified for Amazon ECS based job definitions.",
  },
)

export type EksContainer = Static<typeof EksContainerSchema>

export const EksContainersSchema = Type.Array(EksContainerSchema, { ref: 'EksContainers' })

export type EksContainers = Static<typeof EksContainersSchema>

export const EksHostPathSchema = Type.Object(
  {
    path: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The path of the file or directory on the host to mount into containers on the pod.',
        }),
      ]),
    ),
  },
  {
    ref: 'EksHostPath',
    description:
      'Specifies the configuration of a Kubernetes <code>hostPath</code> volume. A <code>hostPath</code> volume mounts an existing file or directory from the host node\'s filesystem into your pod. For more information, see <a href="https://kubernetes.io/docs/concepts/storage/volumes/#hostpath">hostPath</a> in the <i>Kubernetes documentation</i>.',
  },
)

export type EksHostPath = Static<typeof EksHostPathSchema>

export const EksEmptyDirSchema = Type.Object(
  {
    medium: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The medium to store the volume. The default value is an empty string, which uses the storage of the node.</p> <dl> <dt>""</dt> <dd> <p> <b>(Default)</b> Use the disk storage of the node.</p> </dd> <dt>"Memory"</dt> <dd> <p>Use the <code>tmpfs</code> volume that\'s backed by the RAM of the node. Contents of the volume are lost when the node reboots, and any storage on the volume counts against the container\'s memory limit.</p> </dd> </dl>',
        }),
      ]),
    ),
    sizeLimit: Type.Optional(
      Type.Intersect([
        QuantitySchema,
        Type.Any({
          description:
            "The maximum size of the volume. By default, there's no maximum size defined.",
        }),
      ]),
    ),
  },
  {
    ref: 'EksEmptyDir',
    description:
      'Specifies the configuration of a Kubernetes <code>emptyDir</code> volume. An <code>emptyDir</code> volume is first created when a pod is assigned to a node. It exists as long as that pod is running on that node. The <code>emptyDir</code> volume is initially empty. All containers in the pod can read and write the files in the <code>emptyDir</code> volume. However, the <code>emptyDir</code> volume can be mounted at the same or different paths in each container. When a pod is removed from a node for any reason, the data in the <code>emptyDir</code> is deleted permanently. For more information, see <a href="https://kubernetes.io/docs/concepts/storage/volumes/#emptydir">emptyDir</a> in the <i>Kubernetes documentation</i>.',
  },
)

export type EksEmptyDir = Static<typeof EksEmptyDirSchema>

export const EksSecretSchema = Type.Object(
  {
    secretName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the secret. The name must be allowed as a DNS subdomain name. For more information, see <a href="https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#dns-subdomain-names">DNS subdomain names</a> in the <i>Kubernetes documentation</i>.',
      }),
    ]),
    optional: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: "Specifies whether the secret or the secret's keys must be defined.",
        }),
      ]),
    ),
  },
  {
    ref: 'EksSecret',
    description:
      'Specifies the configuration of a Kubernetes <code>secret</code> volume. For more information, see <a href="https://kubernetes.io/docs/concepts/storage/volumes/#secret">secret</a> in the <i>Kubernetes documentation</i>.',
  },
)

export type EksSecret = Static<typeof EksSecretSchema>

export const EksVolumeSchema = Type.Object(
  {
    name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the volume. The name must be allowed as a DNS subdomain name. For more information, see <a href="https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#dns-subdomain-names">DNS subdomain names</a> in the <i>Kubernetes documentation</i>.',
      }),
    ]),
    hostPath: Type.Optional(
      Type.Intersect([
        EksHostPathSchema,
        Type.Any({
          description:
            'Specifies the configuration of a Kubernetes <code>hostPath</code> volume. For more information, see <a href="https://kubernetes.io/docs/concepts/storage/volumes/#hostpath">hostPath</a> in the <i>Kubernetes documentation</i>.',
        }),
      ]),
    ),
    emptyDir: Type.Optional(
      Type.Intersect([
        EksEmptyDirSchema,
        Type.Any({
          description:
            'Specifies the configuration of a Kubernetes <code>emptyDir</code> volume. For more information, see <a href="https://kubernetes.io/docs/concepts/storage/volumes/#emptydir">emptyDir</a> in the <i>Kubernetes documentation</i>.',
        }),
      ]),
    ),
    secret: Type.Optional(
      Type.Intersect([
        EksSecretSchema,
        Type.Any({
          description:
            'Specifies the configuration of a Kubernetes <code>secret</code> volume. For more information, see <a href="https://kubernetes.io/docs/concepts/storage/volumes/#secret">secret</a> in the <i>Kubernetes documentation</i>.',
        }),
      ]),
    ),
  },
  { ref: 'EksVolume', description: 'Specifies an Amazon EKS volume for a job definition.' },
)

export type EksVolume = Static<typeof EksVolumeSchema>

export const EksVolumesSchema = Type.Array(EksVolumeSchema, { ref: 'EksVolumes' })

export type EksVolumes = Static<typeof EksVolumesSchema>

export const EksLabelsMapSchema = Type.Record(Type.String(), StringSchema, { ref: 'EksLabelsMap' })

export type EksLabelsMap = Static<typeof EksLabelsMapSchema>

export const EksMetadataSchema = Type.Object(
  {
    labels: Type.Optional(
      Type.Intersect([
        EksLabelsMapSchema,
        Type.Any({
          description:
            'Key-value pairs used to identify, sort, and organize cube resources. Can contain up to 63 uppercase letters, lowercase letters, numbers, hyphens (-), and underscores (_). Labels can be added or modified at any time. Each resource can have multiple labels, but each key must be unique for a given object.',
        }),
      ]),
    ),
  },
  {
    ref: 'EksMetadata',
    description:
      'Describes and uniquely identifies Kubernetes resources. For example, the compute environment that a pod runs in or the <code>jobID</code> for a job running in the pod. For more information, see <a href="https://kubernetes.io/docs/concepts/overview/working-with-objects/kubernetes-objects/">Understanding Kubernetes Objects</a> in the <i>Kubernetes documentation</i>.',
  },
)

export type EksMetadata = Static<typeof EksMetadataSchema>

export const EksPodPropertiesSchema = Type.Object(
  {
    serviceAccountName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the service account that\'s used to run the pod. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/service-accounts.html">Kubernetes service accounts</a> and <a href="https://docs.aws.amazon.com/eks/latest/userguide/associate-service-account-role.html">Configure a Kubernetes service account to assume an IAM role</a> in the <i>Amazon EKS User Guide</i> and <a href="https://kubernetes.io/docs/tasks/configure-pod-container/configure-service-account/">Configure service accounts for pods</a> in the <i>Kubernetes documentation</i>.',
        }),
      ]),
    ),
    hostNetwork: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates if the pod uses the hosts\' network IP address. The default value is <code>true</code>. Setting this to <code>false</code> enables the Kubernetes pod networking model. Most Batch workloads are egress-only and don\'t require the overhead of IP allocation for each pod for incoming connections. For more information, see <a href="https://kubernetes.io/docs/concepts/security/pod-security-policy/#host-namespaces">Host namespaces</a> and <a href="https://kubernetes.io/docs/concepts/workloads/pods/#pod-networking">Pod networking</a> in the <i>Kubernetes documentation</i>.',
        }),
      ]),
    ),
    dnsPolicy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The DNS policy for the pod. The default value is <code>ClusterFirst</code>. If the <code>hostNetwork</code> parameter is not specified, the default is <code>ClusterFirstWithHostNet</code>. <code>ClusterFirst</code> indicates that any DNS query that does not match the configured cluster domain suffix is forwarded to the upstream nameserver inherited from the node. For more information, see <a href="https://kubernetes.io/docs/concepts/services-networking/dns-pod-service/#pod-s-dns-policy">Pod\'s DNS policy</a> in the <i>Kubernetes documentation</i>.</p> <p>Valid values: <code>Default</code> | <code>ClusterFirst</code> | <code>ClusterFirstWithHostNet</code> </p>',
        }),
      ]),
    ),
    containers: Type.Optional(
      Type.Intersect([
        EksContainersSchema,
        Type.Any({
          description: "The properties of the container that's used on the Amazon EKS pod.",
        }),
      ]),
    ),
    volumes: Type.Optional(
      Type.Intersect([
        EksVolumesSchema,
        Type.Any({
          description: 'Specifies the volumes for a job definition that uses Amazon EKS resources.',
        }),
      ]),
    ),
    metadata: Type.Optional(
      Type.Intersect([
        EksMetadataSchema,
        Type.Any({
          description:
            'Metadata about the Kubernetes pod. For more information, see <a href="https://kubernetes.io/docs/concepts/overview/working-with-objects/kubernetes-objects/">Understanding Kubernetes Objects</a> in the <i>Kubernetes documentation</i>.',
        }),
      ]),
    ),
  },
  { ref: 'EksPodProperties', description: 'The properties for the pod.' },
)

export type EksPodProperties = Static<typeof EksPodPropertiesSchema>

export const EksPropertiesSchema = Type.Object(
  {
    podProperties: Type.Optional(
      Type.Intersect([
        EksPodPropertiesSchema,
        Type.Any({ description: 'The properties for the Kubernetes pod resources of a job.' }),
      ]),
    ),
  },
  {
    ref: 'EksProperties',
    description: 'An object that contains the properties for the Kubernetes resources of a job.',
  },
)

export type EksProperties = Static<typeof EksPropertiesSchema>

export const JobDefinitionSchema = Type.Object(
  {
    jobDefinitionName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the job definition.' }),
    ]),
    jobDefinitionArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) for the job definition.' }),
    ]),
    revision: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The revision of the job definition.' }),
    ]),
    status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The status of the job definition.' }),
      ]),
    ),
    type: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The type of job definition. It\'s either <code>container</code> or <code>multinode</code>. If the job is run on Fargate resources, then <code>multinode</code> isn\'t supported. For more information about multi-node parallel jobs, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/multi-node-job-def.html">Creating a multi-node parallel job definition</a> in the <i>Batch User Guide</i>.',
      }),
    ]),
    schedulingPriority: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The scheduling priority of the job definition. This only affects jobs in job queues with a fair share policy. Jobs with a higher scheduling priority are scheduled before jobs with a lower scheduling priority.',
        }),
      ]),
    ),
    parameters: Type.Optional(
      Type.Intersect([
        ParametersMapSchema,
        Type.Any({
          description:
            'Default parameters or parameter substitution placeholders that are set in the job definition. Parameters are specified as a key-value pair mapping. Parameters in a <code>SubmitJob</code> request override any corresponding parameter defaults from the job definition. For more information about specifying parameters, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/job_definition_parameters.html">Job definition parameters</a> in the <i>Batch User Guide</i>.',
        }),
      ]),
    ),
    retryStrategy: Type.Optional(
      Type.Intersect([
        RetryStrategySchema,
        Type.Any({
          description:
            'The retry strategy to use for failed jobs that are submitted with this job definition.',
        }),
      ]),
    ),
    containerProperties: Type.Optional(
      Type.Intersect([
        ContainerPropertiesSchema,
        Type.Any({
          description:
            'An object with various properties specific to Amazon ECS based jobs. Valid values are <code>containerProperties</code>, <code>eksProperties</code>, and <code>nodeProperties</code>. Only one can be specified.',
        }),
      ]),
    ),
    timeout: Type.Optional(
      Type.Intersect([
        JobTimeoutSchema,
        Type.Any({
          description:
            "The timeout time for jobs that are submitted with this job definition. After the amount of time you specify passes, Batch terminates your jobs if they aren't finished.",
        }),
      ]),
    ),
    nodeProperties: Type.Optional(
      Type.Intersect([
        NodePropertiesSchema,
        Type.Any({
          description:
            "<p>An object with various properties that are specific to multi-node parallel jobs. Valid values are <code>containerProperties</code>, <code>eksProperties</code>, and <code>nodeProperties</code>. Only one can be specified.</p> <note> <p>If the job runs on Fargate resources, don't specify <code>nodeProperties</code>. Use <code>containerProperties</code> instead.</p> </note>",
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagrisTagsMapSchema,
        Type.Any({ description: 'The tags that are applied to the job definition.' }),
      ]),
    ),
    propagateTags: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Specifies whether to propagate the tags from the job or job definition to the corresponding Amazon ECS task. If no value is specified, the tags aren't propagated. Tags can only be propagated to the tasks when the tasks are created. For tags with the same name, job tags are given priority over job definitions tags. If the total number of combined tags from the job and job definition is over 50, the job is moved to the <code>FAILED</code> state.",
        }),
      ]),
    ),
    platformCapabilities: Type.Optional(
      Type.Intersect([
        PlatformCapabilityListSchema,
        Type.Any({
          description:
            'The platform capabilities required by the job definition. If no value is specified, it defaults to <code>EC2</code>. Jobs run on Fargate resources specify <code>FARGATE</code>.',
        }),
      ]),
    ),
    eksProperties: Type.Optional(
      Type.Intersect([
        EksPropertiesSchema,
        Type.Any({
          description:
            'An object with various properties that are specific to Amazon EKS based jobs. Valid values are <code>containerProperties</code>, <code>eksProperties</code>, and <code>nodeProperties</code>. Only one can be specified.',
        }),
      ]),
    ),
    containerOrchestrationType: Type.Optional(
      Type.Intersect([
        OrchestrationTypeSchema,
        Type.Any({
          description:
            'The orchestration type of the compute environment. The valid values are <code>ECS</code> (default) or <code>EKS</code>.',
        }),
      ]),
    ),
  },
  { ref: 'JobDefinition', description: 'An object that represents an Batch job definition.' },
)

export type JobDefinition = Static<typeof JobDefinitionSchema>

export const JobDefinitionListSchema = Type.Array(JobDefinitionSchema, { ref: 'JobDefinitionList' })

export type JobDefinitionList = Static<typeof JobDefinitionListSchema>

export const DescribeJobDefinitionsResponseSchema = Type.Object(
  {
    jobDefinitions: Type.Optional(
      Type.Intersect([
        JobDefinitionListSchema,
        Type.Any({ description: 'The list of job definitions.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value to include in a future <code>DescribeJobDefinitions</code> request. When the results of a <code>DescribeJobDefinitions</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeJobDefinitionsResponse',
    examples: [
      {
        jobDefinitions: [
          {
            type: 'container',
            containerProperties: {
              command: ['sleep', '60'],
              environment: [],
              image: 'busybox',
              mountPoints: [],
              resourceRequirements: [
                { type: 'MEMORY', value: '128' },
                { type: 'VCPU', value: '1' },
              ],
              ulimits: [],
              volumes: [],
            },
            jobDefinitionArn: 'arn:aws:batch:us-east-1:012345678910:job-definition/sleep60:1',
            jobDefinitionName: 'sleep60',
            revision: 1,
            status: 'ACTIVE',
          },
        ],
      },
    ],
  },
)

export type DescribeJobDefinitionsResponse = Static<typeof DescribeJobDefinitionsResponseSchema>

export const JQStateSchema = Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')], {
  ref: 'JQState',
})

export type JQState = Static<typeof JQStateSchema>

export const JQStatusSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('UPDATING'),
    Type.Literal('DELETING'),
    Type.Literal('DELETED'),
    Type.Literal('VALID'),
    Type.Literal('INVALID'),
  ],
  { ref: 'JQStatus' },
)

export type JQStatus = Static<typeof JQStatusSchema>

export const ComputeEnvironmentOrdersSchema = Type.Array(ComputeEnvironmentOrderSchema, {
  ref: 'ComputeEnvironmentOrders',
})

export type ComputeEnvironmentOrders = Static<typeof ComputeEnvironmentOrdersSchema>

export const JobQueueDetailSchema = Type.Object(
  {
    jobQueueName: Type.Intersect([StringSchema, Type.Any({ description: 'The job queue name.' })]),
    jobQueueArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the job queue.' }),
    ]),
    state: Type.Intersect([
      JQStateSchema,
      Type.Any({
        description:
          "Describes the ability of the queue to accept new jobs. If the job queue state is <code>ENABLED</code>, it can accept jobs. If the job queue state is <code>DISABLED</code>, new jobs can't be added to the queue, but jobs already in the queue can finish.",
      }),
    ]),
    schedulingPolicyArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the scheduling policy. The format is <code>aws:<i>Partition</i>:batch:<i>Region</i>:<i>Account</i>:scheduling-policy/<i>Name</i> </code>. For example, <code>aws:aws:batch:us-west-2:123456789012:scheduling-policy/MySchedulingPolicy</code>.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        JQStatusSchema,
        Type.Any({
          description:
            'The status of the job queue (for example, <code>CREATING</code> or <code>VALID</code>).',
        }),
      ]),
    ),
    statusReason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A short, human-readable string to provide additional details for the current status of the job queue.',
        }),
      ]),
    ),
    priority: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          "The priority of the job queue. Job queues with a higher priority (or a higher integer value for the <code>priority</code> parameter) are evaluated first when associated with the same compute environment. Priority is determined in descending order. For example, a job queue with a priority value of <code>10</code> is given scheduling preference over a job queue with a priority value of <code>1</code>. All of the compute environments must be either EC2 (<code>EC2</code> or <code>SPOT</code>) or Fargate (<code>FARGATE</code> or <code>FARGATE_SPOT</code>). EC2 and Fargate compute environments can't be mixed.",
      }),
    ]),
    computeEnvironmentOrder: Type.Intersect([
      ComputeEnvironmentOrdersSchema,
      Type.Any({
        description:
          'The compute environments that are attached to the job queue and the order that job placement is preferred. Compute environments are selected for job placement in ascending order.',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagrisTagsMapSchema,
        Type.Any({
          description:
            'The tags that are applied to the job queue. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/using-tags.html">Tagging your Batch resources</a> in <i>Batch User Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'JobQueueDetail',
    description: 'An object that represents the details for an Batch job queue.',
  },
)

export type JobQueueDetail = Static<typeof JobQueueDetailSchema>

export const JobQueueDetailListSchema = Type.Array(JobQueueDetailSchema, {
  ref: 'JobQueueDetailList',
})

export type JobQueueDetailList = Static<typeof JobQueueDetailListSchema>

export const DescribeJobQueuesResponseSchema = Type.Object(
  {
    jobQueues: Type.Optional(
      Type.Intersect([
        JobQueueDetailListSchema,
        Type.Any({ description: 'The list of job queues.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value to include in a future <code>DescribeJobQueues</code> request. When the results of a <code>DescribeJobQueues</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeJobQueuesResponse',
    examples: [
      {
        jobQueues: [
          {
            computeEnvironmentOrder: [
              {
                computeEnvironment:
                  'arn:aws:batch:us-east-1:012345678910:compute-environment/C4OnDemand',
                order: 1,
              },
            ],
            jobQueueArn: 'arn:aws:batch:us-east-1:012345678910:job-queue/HighPriority',
            jobQueueName: 'HighPriority',
            priority: 1,
            state: 'ENABLED',
            status: 'VALID',
            statusReason: 'JobQueue Healthy',
          },
        ],
      },
    ],
  },
)

export type DescribeJobQueuesResponse = Static<typeof DescribeJobQueuesResponseSchema>

export const JobStatusSchema = Type.Union(
  [
    Type.Literal('SUBMITTED'),
    Type.Literal('PENDING'),
    Type.Literal('RUNNABLE'),
    Type.Literal('STARTING'),
    Type.Literal('RUNNING'),
    Type.Literal('SUCCEEDED'),
    Type.Literal('FAILED'),
  ],
  { ref: 'JobStatus' },
)

export type JobStatus = Static<typeof JobStatusSchema>

export const NetworkInterfaceSchema = Type.Object(
  {
    attachmentId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The attachment ID for the network interface.' }),
      ]),
    ),
    ipv6Address: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The private IPv6 address for the network interface.' }),
      ]),
    ),
    privateIpv4Address: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The private IPv4 address for the network interface.' }),
      ]),
    ),
  },
  {
    ref: 'NetworkInterface',
    description:
      'An object that represents the elastic network interface for a multi-node parallel job node.',
  },
)

export type NetworkInterface = Static<typeof NetworkInterfaceSchema>

export const NetworkInterfaceListSchema = Type.Array(NetworkInterfaceSchema, {
  ref: 'NetworkInterfaceList',
})

export type NetworkInterfaceList = Static<typeof NetworkInterfaceListSchema>

export const AttemptContainerDetailSchema = Type.Object(
  {
    containerInstanceArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Amazon ECS container instance that hosts the job attempt.',
        }),
      ]),
    ),
    taskArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The Amazon Resource Name (ARN) of the Amazon ECS task that's associated with the job attempt. Each container attempt receives a task ARN when they reach the <code>STARTING</code> status.",
        }),
      ]),
    ),
    exitCode: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The exit code for the job attempt. A non-zero exit code is considered failed.',
        }),
      ]),
    ),
    reason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A short (255 max characters) human-readable string to provide additional details for a running or stopped container.',
        }),
      ]),
    ),
    logStreamName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The name of the CloudWatch Logs log stream that's associated with the container. The log group for Batch jobs is <code>/aws/batch/job</code>. Each container attempt receives a log stream name when they reach the <code>RUNNING</code> status.",
        }),
      ]),
    ),
    networkInterfaces: Type.Optional(
      Type.Intersect([
        NetworkInterfaceListSchema,
        Type.Any({
          description: 'The network interfaces that are associated with the job attempt.',
        }),
      ]),
    ),
  },
  {
    ref: 'AttemptContainerDetail',
    description:
      "An object that represents the details of a container that's part of a job attempt.",
  },
)

export type AttemptContainerDetail = Static<typeof AttemptContainerDetailSchema>

export const AttemptDetailSchema = Type.Object(
  {
    container: Type.Optional(
      Type.Intersect([
        AttemptContainerDetailSchema,
        Type.Any({ description: 'The details for the container in this job attempt.' }),
      ]),
    ),
    startedAt: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The Unix timestamp (in milliseconds) for when the attempt was started (when the attempt transitioned from the <code>STARTING</code> state to the <code>RUNNING</code> state).',
        }),
      ]),
    ),
    stoppedAt: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The Unix timestamp (in milliseconds) for when the attempt was stopped (when the attempt transitioned from the <code>RUNNING</code> state to a terminal state, such as <code>SUCCEEDED</code> or <code>FAILED</code>).',
        }),
      ]),
    ),
    statusReason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A short, human-readable string to provide additional details for the current status of the job attempt.',
        }),
      ]),
    ),
  },
  { ref: 'AttemptDetail', description: 'An object that represents a job attempt.' },
)

export type AttemptDetail = Static<typeof AttemptDetailSchema>

export const AttemptDetailsSchema = Type.Array(AttemptDetailSchema, { ref: 'AttemptDetails' })

export type AttemptDetails = Static<typeof AttemptDetailsSchema>

export const ArrayJobDependencySchema = Type.Union(
  [Type.Literal('N_TO_N'), Type.Literal('SEQUENTIAL')],
  { ref: 'ArrayJobDependency' },
)

export type ArrayJobDependency = Static<typeof ArrayJobDependencySchema>

export const JobDependencySchema = Type.Object(
  {
    jobId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: "The job ID of the Batch job that's associated with this dependency.",
        }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        ArrayJobDependencySchema,
        Type.Any({ description: 'The type of the job dependency.' }),
      ]),
    ),
  },
  { ref: 'JobDependency', description: 'An object that represents an Batch job dependency.' },
)

export type JobDependency = Static<typeof JobDependencySchema>

export const JobDependencyListSchema = Type.Array(JobDependencySchema, { ref: 'JobDependencyList' })

export type JobDependencyList = Static<typeof JobDependencyListSchema>

export const ContainerDetailSchema = Type.Object(
  {
    image: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The image used to start the container.' }),
      ]),
    ),
    vcpus: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            '<p>The number of vCPUs reserved for the container. For jobs that run on EC2 resources, you can specify the vCPU requirement for the job using <code>resourceRequirements</code>, but you can\'t specify the vCPU requirements in both the <code>vcpus</code> and <code>resourceRequirements</code> object. This parameter maps to <code>CpuShares</code> in the <a href="https://docs.docker.com/engine/api/v1.23/#create-a-container">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.23/">Docker Remote API</a> and the <code>--cpu-shares</code> option to <a href="https://docs.docker.com/engine/reference/run/">docker run</a>. Each vCPU is equivalent to 1,024 CPU shares. You must specify at least one vCPU. This is required but can be specified in several places. It must be specified for each node at least once.</p> <note> <p>This parameter isn\'t applicable to jobs that run on Fargate resources. For jobs that run on Fargate resources, you must specify the vCPU requirement for the job using <code>resourceRequirements</code>.</p> </note>',
        }),
      ]),
    ),
    memory: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "For jobs running on EC2 resources that didn't specify memory requirements using <code>resourceRequirements</code>, the number of MiB of memory reserved for the job. For other jobs, including all run on Fargate resources, see <code>resourceRequirements</code>.",
        }),
      ]),
    ),
    command: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({ description: "The command that's passed to the container." }),
      ]),
    ),
    jobRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: "The Amazon Resource Name (ARN) that's associated with the job when run.",
        }),
      ]),
    ),
    executionRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the execution role that Batch can assume. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/execution-IAM-role.html">Batch execution IAM role</a> in the <i>Batch User Guide</i>.',
        }),
      ]),
    ),
    volumes: Type.Optional(
      Type.Intersect([
        VolumesSchema,
        Type.Any({ description: 'A list of volumes that are associated with the job.' }),
      ]),
    ),
    environment: Type.Optional(
      Type.Intersect([
        EnvironmentVariablesSchema,
        Type.Any({
          description:
            '<p>The environment variables to pass to a container.</p> <note> <p>Environment variables cannot start with "<code>AWS_BATCH</code>". This naming convention is reserved for variables that Batch sets.</p> </note>',
        }),
      ]),
    ),
    mountPoints: Type.Optional(
      Type.Intersect([
        MountPointsSchema,
        Type.Any({ description: 'The mount points for data volumes in your container.' }),
      ]),
    ),
    readonlyRootFilesystem: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'When this parameter is true, the container is given read-only access to its root file system. This parameter maps to <code>ReadonlyRootfs</code> in the <a href="https://docs.docker.com/engine/api/v1.23/#create-a-container">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.23/">Docker Remote API</a> and the <code>--read-only</code> option to <a href="https://docs.docker.com/engine/reference/commandline/run/"> <code>docker run</code> </a>.',
        }),
      ]),
    ),
    ulimits: Type.Optional(
      Type.Intersect([
        UlimitsSchema,
        Type.Any({
          description:
            '<p>A list of <code>ulimit</code> values to set in the container. This parameter maps to <code>Ulimits</code> in the <a href="https://docs.docker.com/engine/api/v1.23/#create-a-container">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.23/">Docker Remote API</a> and the <code>--ulimit</code> option to <a href="https://docs.docker.com/engine/reference/run/">docker run</a>.</p> <note> <p>This parameter isn\'t applicable to jobs that are running on Fargate resources.</p> </note>',
        }),
      ]),
    ),
    privileged: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "<p>When this parameter is true, the container is given elevated permissions on the host container instance (similar to the <code>root</code> user). The default value is <code>false</code>.</p> <note> <p>This parameter isn't applicable to jobs that are running on Fargate resources and shouldn't be provided, or specified as <code>false</code>.</p> </note>",
        }),
      ]),
    ),
    user: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The user name to use inside the container. This parameter maps to <code>User</code> in the <a href="https://docs.docker.com/engine/api/v1.23/#create-a-container">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.23/">Docker Remote API</a> and the <code>--user</code> option to <a href="https://docs.docker.com/engine/reference/run/">docker run</a>.',
        }),
      ]),
    ),
    exitCode: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The exit code to return upon completion.' }),
      ]),
    ),
    reason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A short (255 max characters) human-readable string to provide additional details for a running or stopped container.',
        }),
      ]),
    ),
    containerInstanceArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the container instance that the container is running on.',
        }),
      ]),
    ),
    taskArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The Amazon Resource Name (ARN) of the Amazon ECS task that's associated with the container job. Each container attempt receives a task ARN when they reach the <code>STARTING</code> status.",
        }),
      ]),
    ),
    logStreamName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The name of the Amazon CloudWatch Logs log stream that's associated with the container. The log group for Batch jobs is <code>/aws/batch/job</code>. Each container attempt receives a log stream name when they reach the <code>RUNNING</code> status.",
        }),
      ]),
    ),
    instanceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The instance type of the underlying host infrastructure of a multi-node parallel job.</p> <note> <p>This parameter isn't applicable to jobs that are running on Fargate resources.</p> </note>",
        }),
      ]),
    ),
    networkInterfaces: Type.Optional(
      Type.Intersect([
        NetworkInterfaceListSchema,
        Type.Any({ description: 'The network interfaces that are associated with the job.' }),
      ]),
    ),
    resourceRequirements: Type.Optional(
      Type.Intersect([
        ResourceRequirementsSchema,
        Type.Any({
          description:
            'The type and amount of resources to assign to a container. The supported resources include <code>GPU</code>, <code>MEMORY</code>, and <code>VCPU</code>.',
        }),
      ]),
    ),
    linuxParameters: Type.Optional(
      Type.Intersect([
        LinuxParametersSchema,
        Type.Any({
          description:
            'Linux-specific modifications that are applied to the container, such as details for device mappings.',
        }),
      ]),
    ),
    logConfiguration: Type.Optional(
      Type.Intersect([
        LogConfigurationSchema,
        Type.Any({
          description:
            '<p>The log configuration specification for the container.</p> <p>This parameter maps to <code>LogConfig</code> in the <a href="https://docs.docker.com/engine/api/v1.23/#create-a-container">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.23/">Docker Remote API</a> and the <code>--log-driver</code> option to <a href="https://docs.docker.com/engine/reference/run/">docker run</a>. By default, containers use the same logging driver that the Docker daemon uses. However, the container might use a different logging driver than the Docker daemon by specifying a log driver with this parameter in the container definition. To use a different logging driver for a container, the log system must be configured properly on the container instance. Or, alternatively, it must be configured on a different log server for remote logging options. For more information on the options for different supported log drivers, see <a href="https://docs.docker.com/engine/admin/logging/overview/">Configure logging drivers</a> in the Docker documentation.</p> <note> <p>Batch currently supports a subset of the logging drivers available to the Docker daemon (shown in the <a>LogConfiguration</a> data type). Additional log drivers might be available in future releases of the Amazon ECS container agent.</p> </note> <p>This parameter requires version 1.18 of the Docker Remote API or greater on your container instance. To check the Docker Remote API version on your container instance, log in to your container instance and run the following command: <code>sudo docker version | grep "Server API version"</code> </p> <note> <p>The Amazon ECS container agent running on a container instance must register the logging drivers available on that instance with the <code>ECS_AVAILABLE_LOGGING_DRIVERS</code> environment variable before containers placed on that instance can use these log configuration options. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-agent-config.html">Amazon ECS container agent configuration</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> </note>',
        }),
      ]),
    ),
    secrets: Type.Optional(
      Type.Intersect([
        SecretListSchema,
        Type.Any({
          description:
            'The secrets to pass to the container. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/specifying-sensitive-data.html">Specifying sensitive data</a> in the <i>Batch User Guide</i>.',
        }),
      ]),
    ),
    networkConfiguration: Type.Optional(
      Type.Intersect([
        NetworkConfigurationSchema,
        Type.Any({
          description:
            'The network configuration for jobs that are running on Fargate resources. Jobs that are running on EC2 resources must not specify this parameter.',
        }),
      ]),
    ),
    fargatePlatformConfiguration: Type.Optional(
      Type.Intersect([
        FargatePlatformConfigurationSchema,
        Type.Any({
          description:
            'The platform configuration for jobs that are running on Fargate resources. Jobs that are running on EC2 resources must not specify this parameter.',
        }),
      ]),
    ),
    ephemeralStorage: Type.Optional(
      Type.Intersect([
        EphemeralStorageSchema,
        Type.Any({
          description:
            'The amount of ephemeral storage allocated for the task. This parameter is used to expand the total amount of ephemeral storage available, beyond the default amount, for tasks hosted on Fargate.',
        }),
      ]),
    ),
    runtimePlatform: Type.Optional(RuntimePlatformSchema),
  },
  {
    ref: 'ContainerDetail',
    description: "An object that represents the details of a container that's part of a job.",
  },
)

export type ContainerDetail = Static<typeof ContainerDetailSchema>

export const NodeDetailsSchema = Type.Object(
  {
    nodeIndex: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The node index for the node. Node index numbering starts at zero. This index is also available on the node with the <code>AWS_BATCH_JOB_NODE_INDEX</code> environment variable.',
        }),
      ]),
    ),
    isMainNode: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the current node is the main node for a multi-node parallel job.',
        }),
      ]),
    ),
  },
  {
    ref: 'NodeDetails',
    description: 'An object that represents the details of a multi-node parallel job node.',
  },
)

export type NodeDetails = Static<typeof NodeDetailsSchema>

export const ArrayJobStatusSummarySchema = Type.Record(Type.String(), IntegerSchema, {
  ref: 'ArrayJobStatusSummary',
})

export type ArrayJobStatusSummary = Static<typeof ArrayJobStatusSummarySchema>

export const ArrayPropertiesDetailSchema = Type.Object(
  {
    statusSummary: Type.Optional(
      Type.Intersect([
        ArrayJobStatusSummarySchema,
        Type.Any({
          description:
            'A summary of the number of array job children in each available job status. This parameter is returned for parent array jobs.',
        }),
      ]),
    ),
    size: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The size of the array job. This parameter is returned for parent array jobs.',
        }),
      ]),
    ),
    index: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "The job index within the array that's associated with this job. This parameter is returned for array job children.",
        }),
      ]),
    ),
  },
  {
    ref: 'ArrayPropertiesDetail',
    description: 'An object that represents the array properties of a job.',
  },
)

export type ArrayPropertiesDetail = Static<typeof ArrayPropertiesDetailSchema>

export const EksContainerDetailSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the container. If the name isn\'t specified, the default name "<code>Default</code>" is used. Each container in a pod must have a unique name.',
        }),
      ]),
    ),
    image: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Docker image used to start the container.' }),
      ]),
    ),
    imagePullPolicy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The image pull policy for the container. Supported values are <code>Always</code>, <code>IfNotPresent</code>, and <code>Never</code>. This parameter defaults to <code>Always</code> if the <code>:latest</code> tag is specified, <code>IfNotPresent</code> otherwise. For more information, see <a href="https://kubernetes.io/docs/concepts/containers/images/#updating-images">Updating images</a> in the <i>Kubernetes documentation</i>.',
        }),
      ]),
    ),
    command: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'The entrypoint for the container. For more information, see <a href="https://kubernetes.io/docs/reference/kubernetes-api/workload-resources/pod-v1/#entrypoint">Entrypoint</a> in the <i>Kubernetes documentation</i>.',
        }),
      ]),
    ),
    args: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            '<p>An array of arguments to the entrypoint. If this isn\'t specified, the <code>CMD</code> of the container image is used. This corresponds to the <code>args</code> member in the <a href="https://kubernetes.io/docs/reference/kubernetes-api/workload-resources/pod-v1/#entrypoint">Entrypoint</a> portion of the <a href="https://kubernetes.io/docs/reference/kubernetes-api/workload-resources/pod-v1/">Pod</a> in Kubernetes. Environment variable references are expanded using the container\'s environment.</p> <p>If the referenced environment variable doesn\'t exist, the reference in the command isn\'t changed. For example, if the reference is to "<code>$(NAME1)</code>" and the <code>NAME1</code> environment variable doesn\'t exist, the command string will remain "<code>$(NAME1)</code>". <code>$$</code> is replaced with <code>$</code> and the resulting string isn\'t expanded. For example, <code>$$(VAR_NAME)</code> is passed as <code>$(VAR_NAME)</code> whether or not the <code>VAR_NAME</code> environment variable exists. For more information, see <a href="https://docs.docker.com/engine/reference/builder/#cmd">CMD</a> in the <i>Dockerfile reference</i> and <a href="https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/">Define a command and arguments for a pod</a> in the <i>Kubernetes documentation</i>.</p>',
        }),
      ]),
    ),
    env: Type.Optional(
      Type.Intersect([
        EksContainerEnvironmentVariablesSchema,
        Type.Any({
          description:
            '<p>The environment variables to pass to a container.</p> <note> <p>Environment variables cannot start with "<code>AWS_BATCH</code>". This naming convention is reserved for variables that Batch sets.</p> </note>',
        }),
      ]),
    ),
    resources: Type.Optional(
      Type.Intersect([
        EksContainerResourceRequirementsSchema,
        Type.Any({
          description:
            'The type and amount of resources to assign to a container. The supported resources include <code>memory</code>, <code>cpu</code>, and <code>nvidia.com/gpu</code>. For more information, see <a href="https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/">Resource management for pods and containers</a> in the <i>Kubernetes documentation</i>.',
        }),
      ]),
    ),
    exitCode: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The exit code for the job attempt. A non-zero exit code is considered failed.',
        }),
      ]),
    ),
    reason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A short human-readable string to provide additional details for a running or stopped container. It can be up to 255 characters long.',
        }),
      ]),
    ),
    volumeMounts: Type.Optional(
      Type.Intersect([
        EksContainerVolumeMountsSchema,
        Type.Any({
          description:
            'The volume mounts for the container. Batch supports <code>emptyDir</code>, <code>hostPath</code>, and <code>secret</code> volume types. For more information about volumes and volume mounts in Kubernetes, see <a href="https://kubernetes.io/docs/concepts/storage/volumes/">Volumes</a> in the <i>Kubernetes documentation</i>.',
        }),
      ]),
    ),
    securityContext: Type.Optional(
      Type.Intersect([
        EksContainerSecurityContextSchema,
        Type.Any({
          description:
            'The security context for a job. For more information, see <a href="https://kubernetes.io/docs/tasks/configure-pod-container/security-context/">Configure a security context for a pod or container</a> in the <i>Kubernetes documentation</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'EksContainerDetail',
    description:
      'The details for container properties that are returned by <code>DescribeJobs</code> for jobs that use Amazon EKS.',
  },
)

export type EksContainerDetail = Static<typeof EksContainerDetailSchema>

export const EksContainerDetailsSchema = Type.Array(EksContainerDetailSchema, {
  ref: 'EksContainerDetails',
})

export type EksContainerDetails = Static<typeof EksContainerDetailsSchema>

export const EksPodPropertiesDetailSchema = Type.Object(
  {
    serviceAccountName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the service account that\'s used to run the pod. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/service-accounts.html">Kubernetes service accounts</a> and <a href="https://docs.aws.amazon.com/eks/latest/userguide/associate-service-account-role.html">Configure a Kubernetes service account to assume an IAM role</a> in the <i>Amazon EKS User Guide</i> and <a href="https://kubernetes.io/docs/tasks/configure-pod-container/configure-service-account/">Configure service accounts for pods</a> in the <i>Kubernetes documentation</i>.',
        }),
      ]),
    ),
    hostNetwork: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates if the pod uses the hosts\' network IP address. The default value is <code>true</code>. Setting this to <code>false</code> enables the Kubernetes pod networking model. Most Batch workloads are egress-only and don\'t require the overhead of IP allocation for each pod for incoming connections. For more information, see <a href="https://kubernetes.io/docs/concepts/security/pod-security-policy/#host-namespaces">Host namespaces</a> and <a href="https://kubernetes.io/docs/concepts/workloads/pods/#pod-networking">Pod networking</a> in the <i>Kubernetes documentation</i>.',
        }),
      ]),
    ),
    dnsPolicy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The DNS policy for the pod. The default value is <code>ClusterFirst</code>. If the <code>hostNetwork</code> parameter is not specified, the default is <code>ClusterFirstWithHostNet</code>. <code>ClusterFirst</code> indicates that any DNS query that does not match the configured cluster domain suffix is forwarded to the upstream nameserver inherited from the node. If no value was specified for <code>dnsPolicy</code> in the <a href="https://docs.aws.amazon.com/batch/latest/APIReference/API_RegisterJobDefinition.html">RegisterJobDefinition</a> API operation, then no value will be returned for <code>dnsPolicy</code> by either of <a href="https://docs.aws.amazon.com/batch/latest/APIReference/API_DescribeJobDefinitions.html">DescribeJobDefinitions</a> or <a href="https://docs.aws.amazon.com/batch/latest/APIReference/API_DescribeJobs.html">DescribeJobs</a> API operations. The pod spec setting will contain either <code>ClusterFirst</code> or <code>ClusterFirstWithHostNet</code>, depending on the value of the <code>hostNetwork</code> parameter. For more information, see <a href="https://kubernetes.io/docs/concepts/services-networking/dns-pod-service/#pod-s-dns-policy">Pod\'s DNS policy</a> in the <i>Kubernetes documentation</i>.</p> <p>Valid values: <code>Default</code> | <code>ClusterFirst</code> | <code>ClusterFirstWithHostNet</code> </p>',
        }),
      ]),
    ),
    containers: Type.Optional(
      Type.Intersect([
        EksContainerDetailsSchema,
        Type.Any({
          description: "The properties of the container that's used on the Amazon EKS pod.",
        }),
      ]),
    ),
    volumes: Type.Optional(
      Type.Intersect([
        EksVolumesSchema,
        Type.Any({
          description: 'Specifies the volumes for a job definition using Amazon EKS resources.',
        }),
      ]),
    ),
    podName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the pod for this job.' }),
      ]),
    ),
    nodeName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the node for this job.' }),
      ]),
    ),
    metadata: Type.Optional(EksMetadataSchema),
  },
  { ref: 'EksPodPropertiesDetail', description: 'The details for the pod.' },
)

export type EksPodPropertiesDetail = Static<typeof EksPodPropertiesDetailSchema>

export const EksPropertiesDetailSchema = Type.Object(
  {
    podProperties: Type.Optional(
      Type.Intersect([
        EksPodPropertiesDetailSchema,
        Type.Any({ description: 'The properties for the Kubernetes pod resources of a job.' }),
      ]),
    ),
  },
  {
    ref: 'EksPropertiesDetail',
    description: 'An object that contains the details for the Kubernetes resources of a job.',
  },
)

export type EksPropertiesDetail = Static<typeof EksPropertiesDetailSchema>

export const EksAttemptContainerDetailSchema = Type.Object(
  {
    exitCode: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The exit code for the job attempt. A non-zero exit code is considered failed.',
        }),
      ]),
    ),
    reason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A short (255 max characters) human-readable string to provide additional details for a running or stopped container.',
        }),
      ]),
    ),
  },
  {
    ref: 'EksAttemptContainerDetail',
    description:
      'An object that represents the details for an attempt for a job attempt that an Amazon EKS container runs.',
  },
)

export type EksAttemptContainerDetail = Static<typeof EksAttemptContainerDetailSchema>

export const EksAttemptContainerDetailsSchema = Type.Array(EksAttemptContainerDetailSchema, {
  ref: 'EksAttemptContainerDetails',
})

export type EksAttemptContainerDetails = Static<typeof EksAttemptContainerDetailsSchema>

export const EksAttemptDetailSchema = Type.Object(
  {
    containers: Type.Optional(
      Type.Intersect([
        EksAttemptContainerDetailsSchema,
        Type.Any({
          description: 'The details for the final status of the containers for this job attempt.',
        }),
      ]),
    ),
    podName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the pod for this job attempt.' }),
      ]),
    ),
    nodeName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the node for this job attempt.' }),
      ]),
    ),
    startedAt: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The Unix timestamp (in milliseconds) for when the attempt was started (when the attempt transitioned from the <code>STARTING</code> state to the <code>RUNNING</code> state).',
        }),
      ]),
    ),
    stoppedAt: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The Unix timestamp (in milliseconds) for when the attempt was stopped. This happens when the attempt transitioned from the <code>RUNNING</code> state to a terminal state, such as <code>SUCCEEDED</code> or <code>FAILED</code>.',
        }),
      ]),
    ),
    statusReason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A short, human-readable string to provide additional details for the current status of the job attempt.',
        }),
      ]),
    ),
  },
  {
    ref: 'EksAttemptDetail',
    description:
      'An object that represents the details of a job attempt for a job attempt by an Amazon EKS container.',
  },
)

export type EksAttemptDetail = Static<typeof EksAttemptDetailSchema>

export const EksAttemptDetailsSchema = Type.Array(EksAttemptDetailSchema, {
  ref: 'EksAttemptDetails',
})

export type EksAttemptDetails = Static<typeof EksAttemptDetailsSchema>

export const JobDetailSchema = Type.Object(
  {
    jobArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the job.' }),
      ]),
    ),
    jobName: Type.Intersect([StringSchema, Type.Any({ description: 'The job name.' })]),
    jobId: Type.Intersect([StringSchema, Type.Any({ description: 'The job ID.' })]),
    jobQueue: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the job queue that the job is associated with.',
      }),
    ]),
    status: Type.Intersect([
      JobStatusSchema,
      Type.Any({
        description:
          '<p>The current status for the job.</p> <note> <p>If your jobs don\'t progress to <code>STARTING</code>, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/troubleshooting.html#job_stuck_in_runnable">Jobs stuck in RUNNABLE status</a> in the troubleshooting section of the <i>Batch User Guide</i>.</p> </note>',
      }),
    ]),
    shareIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The share identifier for the job.' }),
      ]),
    ),
    schedulingPriority: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The scheduling policy of the job definition. This only affects jobs in job queues with a fair share policy. Jobs with a higher scheduling priority are scheduled before jobs with a lower scheduling priority.',
        }),
      ]),
    ),
    attempts: Type.Optional(
      Type.Intersect([
        AttemptDetailsSchema,
        Type.Any({ description: 'A list of job attempts that are associated with this job.' }),
      ]),
    ),
    statusReason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A short, human-readable string to provide more details for the current status of the job.',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The Unix timestamp (in milliseconds) for when the job was created. For non-array jobs and parent array jobs, this is when the job entered the <code>SUBMITTED</code> state. This is specifically at the time <a>SubmitJob</a> was called. For array child jobs, this is when the child job was spawned by its parent and entered the <code>PENDING</code> state.',
        }),
      ]),
    ),
    retryStrategy: Type.Optional(
      Type.Intersect([
        RetryStrategySchema,
        Type.Any({ description: 'The retry strategy to use for this job if an attempt fails.' }),
      ]),
    ),
    startedAt: Type.Intersect([
      LongSchema,
      Type.Any({
        description:
          "The Unix timestamp (in milliseconds) for when the job was started. More specifically, it's when the job transitioned from the <code>STARTING</code> state to the <code>RUNNING</code> state. This parameter isn't provided for child jobs of array jobs or multi-node parallel jobs.",
      }),
    ]),
    stoppedAt: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "The Unix timestamp (in milliseconds) for when the job was stopped. More specifically, it's when the job transitioned from the <code>RUNNING</code> state to a terminal state, such as <code>SUCCEEDED</code> or <code>FAILED</code>.",
        }),
      ]),
    ),
    dependsOn: Type.Optional(
      Type.Intersect([
        JobDependencyListSchema,
        Type.Any({ description: 'A list of job IDs that this job depends on.' }),
      ]),
    ),
    jobDefinition: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the job definition that this job uses.',
      }),
    ]),
    parameters: Type.Optional(
      Type.Intersect([
        ParametersMapSchema,
        Type.Any({
          description:
            'Additional parameters that are passed to the job that replace parameter substitution placeholders or override any corresponding parameter defaults from the job definition.',
        }),
      ]),
    ),
    container: Type.Optional(
      Type.Intersect([
        ContainerDetailSchema,
        Type.Any({
          description:
            "An object that represents the details for the container that's associated with the job.",
        }),
      ]),
    ),
    nodeDetails: Type.Optional(
      Type.Intersect([
        NodeDetailsSchema,
        Type.Any({
          description:
            "An object that represents the details of a node that's associated with a multi-node parallel job.",
        }),
      ]),
    ),
    nodeProperties: Type.Optional(
      Type.Intersect([
        NodePropertiesSchema,
        Type.Any({
          description:
            "<p>An object that represents the node properties of a multi-node parallel job.</p> <note> <p>This isn't applicable to jobs that are running on Fargate resources.</p> </note>",
        }),
      ]),
    ),
    arrayProperties: Type.Optional(
      Type.Intersect([
        ArrayPropertiesDetailSchema,
        Type.Any({ description: "The array properties of the job, if it's an array job." }),
      ]),
    ),
    timeout: Type.Optional(
      Type.Intersect([
        JobTimeoutSchema,
        Type.Any({ description: 'The timeout configuration for the job.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagrisTagsMapSchema,
        Type.Any({ description: 'The tags that are applied to the job.' }),
      ]),
    ),
    propagateTags: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Specifies whether to propagate the tags from the job or job definition to the corresponding Amazon ECS task. If no value is specified, the tags aren't propagated. Tags can only be propagated to the tasks when the tasks are created. For tags with the same name, job tags are given priority over job definitions tags. If the total number of combined tags from the job and job definition is over 50, the job is moved to the <code>FAILED</code> state.",
        }),
      ]),
    ),
    platformCapabilities: Type.Optional(
      Type.Intersect([
        PlatformCapabilityListSchema,
        Type.Any({
          description:
            'The platform capabilities required by the job definition. If no value is specified, it defaults to <code>EC2</code>. Jobs run on Fargate resources specify <code>FARGATE</code>.',
        }),
      ]),
    ),
    eksProperties: Type.Optional(
      Type.Intersect([
        EksPropertiesDetailSchema,
        Type.Any({
          description:
            'An object with various properties that are specific to Amazon EKS based jobs. Only one of <code>container</code>, <code>eksProperties</code>, or <code>nodeDetails</code> is specified.',
        }),
      ]),
    ),
    eksAttempts: Type.Optional(
      Type.Intersect([
        EksAttemptDetailsSchema,
        Type.Any({ description: 'A list of job attempts that are associated with this job.' }),
      ]),
    ),
    isCancelled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Indicates whether the job is canceled.' }),
      ]),
    ),
    isTerminated: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Indicates whether the job is terminated.' }),
      ]),
    ),
  },
  { ref: 'JobDetail', description: 'An object that represents an Batch job.' },
)

export type JobDetail = Static<typeof JobDetailSchema>

export const JobDetailListSchema = Type.Array(JobDetailSchema, { ref: 'JobDetailList' })

export type JobDetailList = Static<typeof JobDetailListSchema>

export const DescribeJobsResponseSchema = Type.Object(
  {
    jobs: Type.Optional(
      Type.Intersect([JobDetailListSchema, Type.Any({ description: 'The list of jobs.' })]),
    ),
  },
  {
    ref: 'DescribeJobsResponse',
    examples: [
      {
        jobs: [
          {
            container: {
              command: ['sleep', '60'],
              containerInstanceArn:
                'arn:aws:ecs:us-east-1:012345678910:container-instance/5406d7cd-58bd-4b8f-9936-48d7c6b1526c',
              environment: [],
              exitCode: 0,
              image: 'busybox',
              memory: 128,
              mountPoints: [],
              ulimits: [],
              vcpus: 1,
              volumes: [],
            },
            createdAt: 1480460782010,
            dependsOn: [],
            jobDefinition: 'sleep60',
            jobId: '24fa2d7a-64c4-49d2-8b47-f8da4fbde8e9',
            jobName: 'example',
            jobQueue: 'arn:aws:batch:us-east-1:012345678910:job-queue/HighPriority',
            parameters: {},
            startedAt: 1480460816500,
            status: 'SUCCEEDED',
            stoppedAt: 1480460880699,
          },
        ],
      },
    ],
  },
)

export type DescribeJobsResponse = Static<typeof DescribeJobsResponseSchema>

export const FairsharePolicySchema = Type.Object(
  {
    shareDecaySeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The amount of time (in seconds) to use to calculate a fair share percentage for each fair share identifier in use. A value of zero (0) indicates that only current usage is measured. The decay allows for more recently run jobs to have more weight than jobs that ran earlier. The maximum supported value is 604800 (1 week).',
        }),
      ]),
    ),
    computeReservation: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "<p>A value used to reserve some of the available maximum vCPU for fair share identifiers that aren't already used.</p> <p>The reserved ratio is <code>(<i>computeReservation</i>/100)^<i>ActiveFairShares</i> </code> where <code> <i>ActiveFairShares</i> </code> is the number of active fair share identifiers.</p> <p>For example, a <code>computeReservation</code> value of 50 indicates that Batchreserves 50% of the maximum available vCPU if there's only one fair share identifier. It reserves 25% if there are two fair share identifiers. It reserves 12.5% if there are three fair share identifiers. A <code>computeReservation</code> value of 25 indicates that Batch should reserve 25% of the maximum available vCPU if there's only one fair share identifier, 6.25% if there are two fair share identifiers, and 1.56% if there are three fair share identifiers.</p> <p>The minimum value is 0 and the maximum value is 99.</p>",
        }),
      ]),
    ),
    shareDistribution: Type.Optional(
      Type.Intersect([
        ShareAttributesListSchema,
        Type.Any({
          description:
            "An array of <code>SharedIdentifier</code> objects that contain the weights for the fair share identifiers for the fair share policy. Fair share identifiers that aren't included have a default weight of <code>1.0</code>.",
        }),
      ]),
    ),
  },
  { ref: 'FairsharePolicy', description: 'The fair share policy for a scheduling policy.' },
)

export type FairsharePolicy = Static<typeof FairsharePolicySchema>

export const SchedulingPolicyDetailSchema = Type.Object(
  {
    name: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the scheduling policy.' }),
    ]),
    arn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the scheduling policy. An example is <code>arn:<i>aws</i>:batch:<i>us-east-1</i>:<i>123456789012</i>:scheduling-policy/<i>HighPriority</i> </code>.',
      }),
    ]),
    fairsharePolicy: Type.Optional(
      Type.Intersect([
        FairsharePolicySchema,
        Type.Any({ description: 'The fair share policy for the scheduling policy.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagrisTagsMapSchema,
        Type.Any({
          description:
            'The tags that you apply to the scheduling policy to categorize and organize your resources. Each tag consists of a key and an optional value. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in <i>Amazon Web Services General Reference</i>.',
        }),
      ]),
    ),
  },
  { ref: 'SchedulingPolicyDetail', description: 'An object that represents a scheduling policy.' },
)

export type SchedulingPolicyDetail = Static<typeof SchedulingPolicyDetailSchema>

export const SchedulingPolicyDetailListSchema = Type.Array(SchedulingPolicyDetailSchema, {
  ref: 'SchedulingPolicyDetailList',
})

export type SchedulingPolicyDetailList = Static<typeof SchedulingPolicyDetailListSchema>

export const DescribeSchedulingPoliciesResponseSchema = Type.Object(
  {
    schedulingPolicies: Type.Optional(
      Type.Intersect([
        SchedulingPolicyDetailListSchema,
        Type.Any({ description: 'The list of scheduling policies.' }),
      ]),
    ),
  },
  { ref: 'DescribeSchedulingPoliciesResponse' },
)

export type DescribeSchedulingPoliciesResponse = Static<
  typeof DescribeSchedulingPoliciesResponseSchema
>

export const ContainerSummarySchema = Type.Object(
  {
    exitCode: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The exit code to return upon completion.' }),
      ]),
    ),
    reason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A short (255 max characters) human-readable string to provide additional details for a running or stopped container.',
        }),
      ]),
    ),
  },
  {
    ref: 'ContainerSummary',
    description: 'An object that represents summary details of a container within a job.',
  },
)

export type ContainerSummary = Static<typeof ContainerSummarySchema>

export const ArrayPropertiesSummarySchema = Type.Object(
  {
    size: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The size of the array job. This parameter is returned for parent array jobs.',
        }),
      ]),
    ),
    index: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "The job index within the array that's associated with this job. This parameter is returned for children of array jobs.",
        }),
      ]),
    ),
  },
  {
    ref: 'ArrayPropertiesSummary',
    description: 'An object that represents the array properties of a job.',
  },
)

export type ArrayPropertiesSummary = Static<typeof ArrayPropertiesSummarySchema>

export const NodePropertiesSummarySchema = Type.Object(
  {
    isMainNode: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the current node is the main node for a multi-node parallel job.',
        }),
      ]),
    ),
    numNodes: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The number of nodes that are associated with a multi-node parallel job.',
        }),
      ]),
    ),
    nodeIndex: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The node index for the node. Node index numbering begins at zero. This index is also available on the node with the <code>AWS_BATCH_JOB_NODE_INDEX</code> environment variable.',
        }),
      ]),
    ),
  },
  {
    ref: 'NodePropertiesSummary',
    description:
      "An object that represents the properties of a node that's associated with a multi-node parallel job.",
  },
)

export type NodePropertiesSummary = Static<typeof NodePropertiesSummarySchema>

export const JobSummarySchema = Type.Object(
  {
    jobArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the job.' }),
      ]),
    ),
    jobId: Type.Intersect([StringSchema, Type.Any({ description: 'The job ID.' })]),
    jobName: Type.Intersect([StringSchema, Type.Any({ description: 'The job name.' })]),
    createdAt: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The Unix timestamp (in milliseconds) for when the job was created. For non-array jobs and parent array jobs, this is when the job entered the <code>SUBMITTED</code> state (at the time <a>SubmitJob</a> was called). For array child jobs, this is when the child job was spawned by its parent and entered the <code>PENDING</code> state.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({ description: 'The current status for the job.' }),
      ]),
    ),
    statusReason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A short, human-readable string to provide more details for the current status of the job.',
        }),
      ]),
    ),
    startedAt: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "The Unix timestamp for when the job was started. More specifically, it's when the job transitioned from the <code>STARTING</code> state to the <code>RUNNING</code> state.",
        }),
      ]),
    ),
    stoppedAt: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "The Unix timestamp for when the job was stopped. More specifically, it's when the job transitioned from the <code>RUNNING</code> state to a terminal state, such as <code>SUCCEEDED</code> or <code>FAILED</code>.",
        }),
      ]),
    ),
    container: Type.Optional(
      Type.Intersect([
        ContainerSummarySchema,
        Type.Any({
          description:
            "An object that represents the details of the container that's associated with the job.",
        }),
      ]),
    ),
    arrayProperties: Type.Optional(
      Type.Intersect([
        ArrayPropertiesSummarySchema,
        Type.Any({ description: "The array properties of the job, if it's an array job." }),
      ]),
    ),
    nodeProperties: Type.Optional(
      Type.Intersect([
        NodePropertiesSummarySchema,
        Type.Any({
          description:
            "<p>The node properties for a single node in a job summary list.</p> <note> <p>This isn't applicable to jobs that are running on Fargate resources.</p> </note>",
        }),
      ]),
    ),
    jobDefinition: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the job definition.' }),
      ]),
    ),
  },
  { ref: 'JobSummary', description: 'An object that represents summary details of a job.' },
)

export type JobSummary = Static<typeof JobSummarySchema>

export const JobSummaryListSchema = Type.Array(JobSummarySchema, { ref: 'JobSummaryList' })

export type JobSummaryList = Static<typeof JobSummaryListSchema>

export const ListJobsResponseSchema = Type.Object(
  {
    jobSummaryList: Type.Intersect([
      JobSummaryListSchema,
      Type.Any({ description: 'A list of job summaries that match the request.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value to include in a future <code>ListJobs</code> request. When the results of a <code>ListJobs</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListJobsResponse',
    examples: [
      { jobSummaryList: [{ jobId: '68f0c163-fbd4-44e6-9fd1-25b14a434786', jobName: 'example' }] },
    ],
  },
)

export type ListJobsResponse = Static<typeof ListJobsResponseSchema>

export const KeyValuesPairSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the filter. Filter names are case sensitive.' }),
      ]),
    ),
    values: Type.Optional(
      Type.Intersect([StringListSchema, Type.Any({ description: 'The filter values.' })]),
    ),
  },
  {
    ref: 'KeyValuesPair',
    description:
      "A filter name and value pair that's used to return a more specific list of results from a <code>ListJobs</code> API operation.",
  },
)

export type KeyValuesPair = Static<typeof KeyValuesPairSchema>

export const SchedulingPolicyListingDetailSchema = Type.Object(
  {
    arn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Amazon Resource Name (ARN) of the scheduling policy.' }),
    ]),
  },
  {
    ref: 'SchedulingPolicyListingDetail',
    description:
      "An object that contains the details of a scheduling policy that's returned in a <code>ListSchedulingPolicy</code> action.",
  },
)

export type SchedulingPolicyListingDetail = Static<typeof SchedulingPolicyListingDetailSchema>

export const SchedulingPolicyListingDetailListSchema = Type.Array(
  SchedulingPolicyListingDetailSchema,
  { ref: 'SchedulingPolicyListingDetailList' },
)

export type SchedulingPolicyListingDetailList = Static<
  typeof SchedulingPolicyListingDetailListSchema
>

export const ListSchedulingPoliciesResponseSchema = Type.Object(
  {
    schedulingPolicies: Type.Optional(
      Type.Intersect([
        SchedulingPolicyListingDetailListSchema,
        Type.Any({ description: 'A list of scheduling policies that match the request.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value to include in a future <code>ListSchedulingPolicies</code> request. When the results of a <code>ListSchedulingPolicies</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'ListSchedulingPoliciesResponse' },
)

export type ListSchedulingPoliciesResponse = Static<typeof ListSchedulingPoliciesResponseSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([
        TagrisTagsMapSchema,
        Type.Any({ description: 'The tags for the resource.' }),
      ]),
    ),
  },
  {
    ref: 'ListTagsForResourceResponse',
    examples: [{ tags: { Department: 'Engineering', Stage: 'Alpha', User: 'JaneDoe' } }],
  },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const RegisterJobDefinitionResponseSchema = Type.Object(
  {
    jobDefinitionName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the job definition.' }),
    ]),
    jobDefinitionArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the job definition.' }),
    ]),
    revision: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The revision of the job definition.' }),
    ]),
  },
  {
    ref: 'RegisterJobDefinitionResponse',
    examples: [
      {
        jobDefinitionArn: 'arn:aws:batch:us-east-1:012345678910:job-definition/sleep30:1',
        jobDefinitionName: 'sleep30',
        revision: 1,
      },
    ],
  },
)

export type RegisterJobDefinitionResponse = Static<typeof RegisterJobDefinitionResponseSchema>

export const SubmitJobResponseSchema = Type.Object(
  {
    jobArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the job.' }),
      ]),
    ),
    jobName: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the job.' })]),
    jobId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The unique identifier for the job.' }),
    ]),
  },
  {
    ref: 'SubmitJobResponse',
    examples: [{ jobId: '876da822-4198-45f2-a252-6cea32512ea8', jobName: 'example' }],
  },
)

export type SubmitJobResponse = Static<typeof SubmitJobResponseSchema>

export const ContainerOverridesSchema = Type.Object(
  {
    vcpus: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "This parameter is deprecated, use <code>resourceRequirements</code> to override the <code>vcpus</code> parameter that's set in the job definition. It's not supported for jobs running on Fargate resources. For jobs that run on EC2 resources, it overrides the <code>vcpus</code> parameter set in the job definition, but doesn't override any vCPU requirement specified in the <code>resourceRequirements</code> structure in the job definition. To override vCPU requirements that are specified in the <code>resourceRequirements</code> structure in the job definition, <code>resourceRequirements</code> must be specified in the <code>SubmitJob</code> request, with <code>type</code> set to <code>VCPU</code> and <code>value</code> set to the new value. For more information, see <a href=\"https://docs.aws.amazon.com/batch/latest/userguide/troubleshooting.html#override-resource-requirements\">Can't override job definition resource requirements</a> in the <i>Batch User Guide</i>.This field is deprecated, use resourceRequirements instead.",
          deprecated: true,
        }),
      ]),
    ),
    memory: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "This parameter is deprecated, use <code>resourceRequirements</code> to override the memory requirements specified in the job definition. It's not supported for jobs running on Fargate resources. For jobs that run on EC2 resources, it overrides the <code>memory</code> parameter set in the job definition, but doesn't override any memory requirement that's specified in the <code>resourceRequirements</code> structure in the job definition. To override memory requirements that are specified in the <code>resourceRequirements</code> structure in the job definition, <code>resourceRequirements</code> must be specified in the <code>SubmitJob</code> request, with <code>type</code> set to <code>MEMORY</code> and <code>value</code> set to the new value. For more information, see <a href=\"https://docs.aws.amazon.com/batch/latest/userguide/troubleshooting.html#override-resource-requirements\">Can't override job definition resource requirements</a> in the <i>Batch User Guide</i>.This field is deprecated, use resourceRequirements instead.",
          deprecated: true,
        }),
      ]),
    ),
    command: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            "<p>The command to send to the container that overrides the default command from the Docker image or the job definition.</p> <note> <p>This parameter can't contain an empty string.</p> </note>",
        }),
      ]),
    ),
    instanceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The instance type to use for a multi-node parallel job.</p> <note> <p>This parameter isn't applicable to single-node container jobs or jobs that run on Fargate resources, and shouldn't be provided.</p> </note>",
        }),
      ]),
    ),
    environment: Type.Optional(
      Type.Intersect([
        EnvironmentVariablesSchema,
        Type.Any({
          description:
            '<p>The environment variables to send to the container. You can add new environment variables, which are added to the container at launch, or you can override the existing environment variables from the Docker image or the job definition.</p> <note> <p>Environment variables cannot start with "<code>AWS_BATCH</code>". This naming convention is reserved for variables that Batch sets.</p> </note>',
        }),
      ]),
    ),
    resourceRequirements: Type.Optional(
      Type.Intersect([
        ResourceRequirementsSchema,
        Type.Any({
          description:
            'The type and amount of resources to assign to a container. This overrides the settings in the job definition. The supported resources include <code>GPU</code>, <code>MEMORY</code>, and <code>VCPU</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ContainerOverrides',
    description:
      '<p>The overrides that should be sent to a container.</p> <p>For information about using Batch overrides when you connect event sources to targets, see <a href="https://docs.aws.amazon.com/eventbridge/latest/pipes-reference/API_BatchContainerOverrides.html">BatchContainerOverrides</a>.</p>',
  },
)

export type ContainerOverrides = Static<typeof ContainerOverridesSchema>

export const NodePropertyOverrideSchema = Type.Object(
  {
    targetNodes: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The range of nodes, using node index values, that's used to override. A range of <code>0:3</code> indicates nodes with index values of <code>0</code> through <code>3</code>. If the starting range value is omitted (<code>:n</code>), then <code>0</code> is used to start the range. If the ending range value is omitted (<code>n:</code>), then the highest possible node index is used to end the range.",
      }),
    ]),
    containerOverrides: Type.Optional(
      Type.Intersect([
        ContainerOverridesSchema,
        Type.Any({ description: 'The overrides that are sent to a node range.' }),
      ]),
    ),
  },
  {
    ref: 'NodePropertyOverride',
    description:
      "The object that represents any node overrides to a job definition that's used in a <a>SubmitJob</a> API operation.",
  },
)

export type NodePropertyOverride = Static<typeof NodePropertyOverrideSchema>

export const NodePropertyOverridesSchema = Type.Array(NodePropertyOverrideSchema, {
  ref: 'NodePropertyOverrides',
})

export type NodePropertyOverrides = Static<typeof NodePropertyOverridesSchema>

export const EksContainerOverrideSchema = Type.Object(
  {
    image: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: "The override of the Docker image that's used to start the container.",
        }),
      ]),
    ),
    command: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'The command to send to the container that overrides the default command from the Docker image or the job definition.',
        }),
      ]),
    ),
    args: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'The arguments to the entrypoint to send to the container that overrides the default arguments from the Docker image or the job definition. For more information, see <a href="https://docs.docker.com/engine/reference/builder/#cmd">CMD</a> in the <i>Dockerfile reference</i> and <a href="https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/">Define a command an arguments for a pod</a> in the <i>Kubernetes documentation</i>.',
        }),
      ]),
    ),
    env: Type.Optional(
      Type.Intersect([
        EksContainerEnvironmentVariablesSchema,
        Type.Any({
          description:
            '<p>The environment variables to send to the container. You can add new environment variables, which are added to the container at launch. Or, you can override the existing environment variables from the Docker image or the job definition.</p> <note> <p>Environment variables cannot start with "<code>AWS_BATCH</code>". This naming convention is reserved for variables that Batch sets.</p> </note>',
        }),
      ]),
    ),
    resources: Type.Optional(
      Type.Intersect([
        EksContainerResourceRequirementsSchema,
        Type.Any({
          description:
            'The type and amount of resources to assign to a container. These override the settings in the job definition. The supported resources include <code>memory</code>, <code>cpu</code>, and <code>nvidia.com/gpu</code>. For more information, see <a href="https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/">Resource management for pods and containers</a> in the <i>Kubernetes documentation</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'EksContainerOverride',
    description:
      "Object representing any Kubernetes overrides to a job definition that's used in a <a>SubmitJob</a> API operation.",
  },
)

export type EksContainerOverride = Static<typeof EksContainerOverrideSchema>

export const EksContainerOverrideListSchema = Type.Array(EksContainerOverrideSchema, {
  ref: 'EksContainerOverrideList',
})

export type EksContainerOverrideList = Static<typeof EksContainerOverrideListSchema>

export const EksPodPropertiesOverrideSchema = Type.Object(
  {
    containers: Type.Optional(
      Type.Intersect([
        EksContainerOverrideListSchema,
        Type.Any({
          description: "The overrides for the container that's used on the Amazon EKS pod.",
        }),
      ]),
    ),
    metadata: Type.Optional(
      Type.Intersect([
        EksMetadataSchema,
        Type.Any({
          description:
            "Metadata about the overrides for the container that's used on the Amazon EKS pod.",
        }),
      ]),
    ),
  },
  {
    ref: 'EksPodPropertiesOverride',
    description: 'An object that contains overrides for the Kubernetes pod properties of a job.',
  },
)

export type EksPodPropertiesOverride = Static<typeof EksPodPropertiesOverrideSchema>

export const TagResourceResponseSchema = Type.Object(
  {},
  { ref: 'TagResourceResponse', examples: [{}] },
)

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TerminateJobResponseSchema = Type.Object(
  {},
  { ref: 'TerminateJobResponse', examples: [{}] },
)

export type TerminateJobResponse = Static<typeof TerminateJobResponseSchema>

export const UntagResourceResponseSchema = Type.Object(
  {},
  { ref: 'UntagResourceResponse', examples: [{}] },
)

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const UpdateComputeEnvironmentResponseSchema = Type.Object(
  {
    computeEnvironmentName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the compute environment. It can be up to 128 characters long. It can contain uppercase and lowercase letters, numbers, hyphens (-), and underscores (_).',
        }),
      ]),
    ),
    computeEnvironmentArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the compute environment.' }),
      ]),
    ),
  },
  {
    ref: 'UpdateComputeEnvironmentResponse',
    examples: [
      {
        computeEnvironmentArn:
          'arn:aws:batch:us-east-1:012345678910:compute-environment/P2OnDemand',
        computeEnvironmentName: 'P2OnDemand',
      },
    ],
  },
)

export type UpdateComputeEnvironmentResponse = Static<typeof UpdateComputeEnvironmentResponseSchema>

export const CRUpdateAllocationStrategySchema = Type.Union(
  [
    Type.Literal('BEST_FIT_PROGRESSIVE'),
    Type.Literal('SPOT_CAPACITY_OPTIMIZED'),
    Type.Literal('SPOT_PRICE_CAPACITY_OPTIMIZED'),
  ],
  { ref: 'CRUpdateAllocationStrategy' },
)

export type CRUpdateAllocationStrategy = Static<typeof CRUpdateAllocationStrategySchema>

export const UpdateJobQueueResponseSchema = Type.Object(
  {
    jobQueueName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the job queue.' })]),
    ),
    jobQueueArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the job queue.' }),
      ]),
    ),
  },
  {
    ref: 'UpdateJobQueueResponse',
    examples: [
      {
        jobQueueArn: 'arn:aws:batch:us-east-1:012345678910:job-queue/GPGPU',
        jobQueueName: 'GPGPU',
      },
    ],
  },
)

export type UpdateJobQueueResponse = Static<typeof UpdateJobQueueResponseSchema>

export const UpdateSchedulingPolicyResponseSchema = Type.Object(
  {},
  { ref: 'UpdateSchedulingPolicyResponse' },
)

export type UpdateSchedulingPolicyResponse = Static<typeof UpdateSchedulingPolicyResponseSchema>

export const ArrayPropertiesSchema = Type.Object(
  {
    size: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The size of the array job.' })]),
    ),
  },
  { ref: 'ArrayProperties', description: 'An object that represents an Batch array job.' },
)

export type ArrayProperties = Static<typeof ArrayPropertiesSchema>

export const CancelJobRequestSchema = Type.Object(
  {
    jobId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Batch job ID of the job to cancel.' }),
    ]),
    reason: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'A message to attach to the job that explains the reason for canceling it. This message is returned by future <a>DescribeJobs</a> operations on the job. This message is also recorded in the Batch activity logs.',
      }),
    ]),
  },
  { ref: 'CancelJobRequest', description: 'Contains the parameters for <code>CancelJob</code>.' },
)

export type CancelJobRequest = Static<typeof CancelJobRequestSchema>

export const ComputeResourceUpdateSchema = Type.Object(
  {
    minvCpus: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "<p>The minimum number of vCPUs that an environment should maintain (even if the compute environment is <code>DISABLED</code>).</p> <note> <p>This parameter isn't applicable to jobs that are running on Fargate resources. Don't specify it.</p> </note>",
        }),
      ]),
    ),
    maxvCpus: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            '<p>The maximum number of Amazon EC2 vCPUs that an environment can reach.</p> <note> <p>With <code>BEST_FIT_PROGRESSIVE</code>, <code>SPOT_CAPACITY_OPTIMIZED</code>, and <code>SPOT_PRICE_CAPACITY_OPTIMIZED</code> allocation strategies using On-Demand or Spot Instances, and the <code>BEST_FIT</code> strategy using Spot Instances, Batch might need to exceed <code>maxvCpus</code> to meet your capacity requirements. In this event, Batch never exceeds <code>maxvCpus</code> by more than a single instance. That is, no more than a single instance from among those specified in your compute environment.</p> </note>',
        }),
      ]),
    ),
    desiredvCpus: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "<p>The desired number of vCPUS in the compute environment. Batch modifies this value between the minimum and maximum values based on job queue demand.</p> <note> <p>This parameter isn't applicable to jobs that are running on Fargate resources. Don't specify it.</p> </note> <note> <p>Batch doesn't support changing the desired number of vCPUs of an existing compute environment. Don't specify this parameter for compute environments using Amazon EKS clusters.</p> </note> <note> <p>When you update the <code>desiredvCpus</code> setting, the value must be between the <code>minvCpus</code> and <code>maxvCpus</code> values. </p> <p>Additionally, the updated <code>desiredvCpus</code> value must be greater than or equal to the current <code>desiredvCpus</code> value. For more information, see <a href=\"https://docs.aws.amazon.com/batch/latest/userguide/troubleshooting.html#error-desired-vcpus-update\">Troubleshooting Batch</a> in the <i>Batch User Guide</i>.</p> </note>",
        }),
      ]),
    ),
    subnets: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            '<p>The VPC subnets where the compute resources are launched. Fargate compute resources can contain up to 16 subnets. For Fargate compute resources, providing an empty list will be handled as if this parameter wasn\'t specified and no change is made. For EC2 compute resources, providing an empty list removes the VPC subnets from the compute resource. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Subnets.html">VPCs and subnets</a> in the <i>Amazon VPC User Guide</i>.</p> <p>When updating a compute environment, changing the VPC subnets requires an infrastructure update of the compute environment. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/updating-compute-environments.html">Updating compute environments</a> in the <i>Batch User Guide</i>.</p> <note> <p>Batch on Amazon EC2 and Batch on Amazon EKS support Local Zones. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-regions-availability-zones.html#concepts-local-zones"> Local Zones</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>, <a href="https://docs.aws.amazon.com/eks/latest/userguide/local-zones.html">Amazon EKS and Amazon Web Services Local Zones</a> in the <i>Amazon EKS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/cluster-regions-zones.html#clusters-local-zones"> Amazon ECS clusters in Local Zones, Wavelength Zones, and Amazon Web Services Outposts</a> in the <i>Amazon ECS Developer Guide</i>.</p> <p>Batch on Fargate doesn\'t currently support Local Zones.</p> </note>',
        }),
      ]),
    ),
    securityGroupIds: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            '<p>The Amazon EC2 security groups that are associated with instances launched in the compute environment. This parameter is required for Fargate compute resources, where it can contain up to 5 security groups. For Fargate compute resources, providing an empty list is handled as if this parameter wasn\'t specified and no change is made. For EC2 compute resources, providing an empty list removes the security groups from the compute resource.</p> <p>When updating a compute environment, changing the EC2 security groups requires an infrastructure update of the compute environment. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/updating-compute-environments.html">Updating compute environments</a> in the <i>Batch User Guide</i>.</p>',
        }),
      ]),
    ),
    allocationStrategy: Type.Optional(
      Type.Intersect([
        CRUpdateAllocationStrategySchema,
        Type.Any({
          description:
            '<p>The allocation strategy to use for the compute resource if there\'s not enough instances of the best fitting instance type that can be allocated. This might be because of availability of the instance type in the Region or <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-resource-limits.html">Amazon EC2 service limits</a>. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/allocation-strategies.html">Allocation strategies</a> in the <i>Batch User Guide</i>.</p> <p>When updating a compute environment, changing the allocation strategy requires an infrastructure update of the compute environment. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/updating-compute-environments.html">Updating compute environments</a> in the <i>Batch User Guide</i>. <code>BEST_FIT</code> isn\'t supported when updating a compute environment.</p> <note> <p>This parameter isn\'t applicable to jobs that are running on Fargate resources. Don\'t specify it.</p> </note> <dl> <dt>BEST_FIT_PROGRESSIVE</dt> <dd> <p>Batch selects additional instance types that are large enough to meet the requirements of the jobs in the queue. Its preference is for instance types with lower cost vCPUs. If additional instances of the previously selected instance types aren\'t available, Batch selects new instance types.</p> </dd> <dt>SPOT_CAPACITY_OPTIMIZED</dt> <dd> <p>Batch selects one or more instance types that are large enough to meet the requirements of the jobs in the queue. Its preference is for instance types that are less likely to be interrupted. This allocation strategy is only available for Spot Instance compute resources.</p> </dd> <dt>SPOT_PRICE_CAPACITY_OPTIMIZED</dt> <dd> <p>The price and capacity optimized allocation strategy looks at both price and capacity to select the Spot Instance pools that are the least likely to be interrupted and have the lowest possible price. This allocation strategy is only available for Spot Instance compute resources.</p> </dd> </dl> <p>With both <code>BEST_FIT_PROGRESSIVE</code>, <code>SPOT_CAPACITY_OPTIMIZED</code>, and <code>SPOT_PRICE_CAPACITY_OPTIMIZED</code> strategies using On-Demand or Spot Instances, and the <code>BEST_FIT</code> strategy using Spot Instances, Batch might need to exceed <code>maxvCpus</code> to meet your capacity requirements. In this event, Batch never exceeds <code>maxvCpus</code> by more than a single instance.</p>',
        }),
      ]),
    ),
    instanceTypes: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            "<p>The instances types that can be launched. You can specify instance families to launch any instance type within those families (for example, <code>c5</code> or <code>p3</code>), or you can specify specific sizes within a family (such as <code>c5.8xlarge</code>). You can also choose <code>optimal</code> to select instance types (from the C4, M4, and R4 instance families) that match the demand of your job queues.</p> <p>When updating a compute environment, changing this setting requires an infrastructure update of the compute environment. For more information, see <a href=\"https://docs.aws.amazon.com/batch/latest/userguide/updating-compute-environments.html\">Updating compute environments</a> in the <i>Batch User Guide</i>.</p> <note> <p>This parameter isn't applicable to jobs that are running on Fargate resources. Don't specify it.</p> </note> <note> <p>When you create a compute environment, the instance types that you select for the compute environment must share the same architecture. For example, you can't mix x86 and ARM instances in the same compute environment.</p> </note> <note> <p>Currently, <code>optimal</code> uses instance types from the C4, M4, and R4 instance families. In Regions that don't have instance types from those instance families, instance types from the C5, M5, and R5 instance families are used.</p> </note>",
        }),
      ]),
    ),
    ec2KeyPair: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The Amazon EC2 key pair that's used for instances launched in the compute environment. You can use this key pair to log in to your instances with SSH. To remove the Amazon EC2 key pair, set this value to an empty string.</p> <p>When updating a compute environment, changing the EC2 key pair requires an infrastructure update of the compute environment. For more information, see <a href=\"https://docs.aws.amazon.com/batch/latest/userguide/updating-compute-environments.html\">Updating compute environments</a> in the <i>Batch User Guide</i>.</p> <note> <p>This parameter isn't applicable to jobs that are running on Fargate resources. Don't specify it.</p> </note>",
        }),
      ]),
    ),
    instanceRole: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The Amazon ECS instance profile applied to Amazon EC2 instances in a compute environment. You can specify the short name or full Amazon Resource Name (ARN) of an instance profile. For example, <code> <i>ecsInstanceRole</i> </code> or <code>arn:aws:iam::<i>&lt;aws_account_id&gt;</i>:instance-profile/<i>ecsInstanceRole</i> </code>. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/instance_IAM_role.html">Amazon ECS instance role</a> in the <i>Batch User Guide</i>.</p> <p>When updating a compute environment, changing this setting requires an infrastructure update of the compute environment. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/updating-compute-environments.html">Updating compute environments</a> in the <i>Batch User Guide</i>.</p> <note> <p>This parameter isn\'t applicable to jobs that are running on Fargate resources. Don\'t specify it.</p> </note>',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({
          description:
            '<p>Key-value pair tags to be applied to EC2 resources that are launched in the compute environment. For Batch, these take the form of <code>"String1": "String2"</code>, where <code>String1</code> is the tag key and <code>String2</code> is the tag value-for example, <code>{ "Name": "Batch Instance - C4OnDemand" }</code>. This is helpful for recognizing your Batch instances in the Amazon EC2 console. These tags aren\'t seen when using the Batch <code>ListTagsForResource</code> API operation.</p> <p>When updating a compute environment, changing this setting requires an infrastructure update of the compute environment. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/updating-compute-environments.html">Updating compute environments</a> in the <i>Batch User Guide</i>.</p> <note> <p>This parameter isn\'t applicable to jobs that are running on Fargate resources. Don\'t specify it.</p> </note>',
        }),
      ]),
    ),
    placementGroup: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The Amazon EC2 placement group to associate with your compute resources. If you intend to submit multi-node parallel jobs to your compute environment, you should consider creating a cluster placement group and associate it with your compute resources. This keeps your multi-node parallel job on a logical grouping of instances within a single Availability Zone with high network flow potential. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-groups.html">Placement groups</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>When updating a compute environment, changing the placement group requires an infrastructure update of the compute environment. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/updating-compute-environments.html">Updating compute environments</a> in the <i>Batch User Guide</i>.</p> <note> <p>This parameter isn\'t applicable to jobs that are running on Fargate resources. Don\'t specify it.</p> </note>',
        }),
      ]),
    ),
    bidPercentage: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            '<p>The maximum percentage that a Spot Instance price can be when compared with the On-Demand price for that instance type before instances are launched. For example, if your maximum percentage is 20%, the Spot price must be less than 20% of the current On-Demand price for that Amazon EC2 instance. You always pay the lowest (market) price and never more than your maximum percentage. For most use cases, we recommend leaving this field empty.</p> <p>When updating a compute environment, changing the bid percentage requires an infrastructure update of the compute environment. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/updating-compute-environments.html">Updating compute environments</a> in the <i>Batch User Guide</i>.</p> <note> <p>This parameter isn\'t applicable to jobs that are running on Fargate resources. Don\'t specify it.</p> </note>',
        }),
      ]),
    ),
    launchTemplate: Type.Optional(
      Type.Intersect([
        LaunchTemplateSpecificationSchema,
        Type.Any({
          description:
            '<p>The updated launch template to use for your compute resources. You must specify either the launch template ID or launch template name in the request, but not both. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Batch User Guide</i>. To remove the custom launch template and use the default launch template, set <code>launchTemplateId</code> or <code>launchTemplateName</code> member of the launch template specification to an empty string. Removing the launch template from a compute environment will not remove the AMI specified in the launch template. In order to update the AMI specified in a launch template, the <code>updateToLatestImageVersion</code> parameter must be set to <code>true</code>.</p> <p>When updating a compute environment, changing the launch template requires an infrastructure update of the compute environment. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/updating-compute-environments.html">Updating compute environments</a> in the <i>Batch User Guide</i>.</p> <note> <p>This parameter isn\'t applicable to jobs that are running on Fargate resources. Don\'t specify it.</p> </note>',
        }),
      ]),
    ),
    ec2Configuration: Type.Optional(
      Type.Intersect([
        Ec2ConfigurationListSchema,
        Type.Any({
          description:
            "<p>Provides information used to select Amazon Machine Images (AMIs) for EC2 instances in the compute environment. If <code>Ec2Configuration</code> isn't specified, the default is <code>ECS_AL2</code>.</p> <p>When updating a compute environment, changing this setting requires an infrastructure update of the compute environment. For more information, see <a href=\"https://docs.aws.amazon.com/batch/latest/userguide/updating-compute-environments.html\">Updating compute environments</a> in the <i>Batch User Guide</i>. To remove the EC2 configuration and any custom AMI ID specified in <code>imageIdOverride</code>, set this value to an empty string.</p> <p>One or two values can be provided.</p> <note> <p>This parameter isn't applicable to jobs that are running on Fargate resources. Don't specify it.</p> </note>",
        }),
      ]),
    ),
    updateToLatestImageVersion: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Specifies whether the AMI ID is updated to the latest one that\'s supported by Batch when the compute environment has an infrastructure update. The default value is <code>false</code>.</p> <note> <p>An AMI ID can either be specified in the <code>imageId</code> or <code>imageIdOverride</code> parameters or be determined by the launch template that\'s specified in the <code>launchTemplate</code> parameter. If an AMI ID is specified any of these ways, this parameter is ignored. For more information about to update AMI IDs during an infrastructure update, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/updating-compute-environments.html#updating-compute-environments-ami">Updating the AMI ID</a> in the <i>Batch User Guide</i>.</p> </note> <p>When updating a compute environment, changing this setting requires an infrastructure update of the compute environment. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/updating-compute-environments.html">Updating compute environments</a> in the <i>Batch User Guide</i>.</p>',
        }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        CRTypeSchema,
        Type.Any({
          description:
            '<p>The type of compute environment: <code>EC2</code>, <code>SPOT</code>, <code>FARGATE</code>, or <code>FARGATE_SPOT</code>. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/compute_environments.html">Compute environments</a> in the <i>Batch User Guide</i>.</p> <p> If you choose <code>SPOT</code>, you must also specify an Amazon EC2 Spot Fleet role with the <code>spotIamFleetRole</code> parameter. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/spot_fleet_IAM_role.html">Amazon EC2 spot fleet role</a> in the <i>Batch User Guide</i>.</p> <p>When updating a compute environment, changing the type of a compute environment requires an infrastructure update of the compute environment. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/updating-compute-environments.html">Updating compute environments</a> in the <i>Batch User Guide</i>.</p>',
        }),
      ]),
    ),
    imageId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The Amazon Machine Image (AMI) ID used for instances launched in the compute environment. This parameter is overridden by the <code>imageIdOverride</code> member of the <code>Ec2Configuration</code> structure. To remove the custom AMI ID and use the default AMI ID, set this value to an empty string.</p> <p>When updating a compute environment, changing the AMI ID requires an infrastructure update of the compute environment. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/updating-compute-environments.html">Updating compute environments</a> in the <i>Batch User Guide</i>.</p> <note> <p>This parameter isn\'t applicable to jobs that are running on Fargate resources. Don\'t specify it.</p> </note> <note> <p>The AMI that you choose for a compute environment must match the architecture of the instance types that you intend to use for that compute environment. For example, if your compute environment uses A1 instance types, the compute resource AMI that you choose must support ARM instances. Amazon ECS vends both x86 and ARM versions of the Amazon ECS-optimized Amazon Linux 2 AMI. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-optimized_AMI.html#ecs-optimized-ami-linux-variants.html">Amazon ECS-optimized Amazon Linux 2 AMI</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'ComputeResourceUpdate',
    description:
      'An object that represents the attributes of a compute environment that can be updated. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/updating-compute-environments.html">Updating compute environments</a> in the <i>Batch User Guide</i>.',
  },
)

export type ComputeResourceUpdate = Static<typeof ComputeResourceUpdateSchema>

export const CreateComputeEnvironmentRequestSchema = Type.Object(
  {
    computeEnvironmentName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name for your compute environment. It can be up to 128 characters long. It can contain uppercase and lowercase letters, numbers, hyphens (-), and underscores (_).',
      }),
    ]),
    type: Type.Intersect([
      CETypeSchema,
      Type.Any({
        description:
          'The type of the compute environment: <code>MANAGED</code> or <code>UNMANAGED</code>. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/compute_environments.html">Compute Environments</a> in the <i>Batch User Guide</i>.',
      }),
    ]),
    state: Type.Optional(
      Type.Intersect([
        CEStateSchema,
        Type.Any({
          description:
            "<p>The state of the compute environment. If the state is <code>ENABLED</code>, then the compute environment accepts jobs from a queue and can scale out automatically based on queues.</p> <p>If the state is <code>ENABLED</code>, then the Batch scheduler can attempt to place jobs from an associated job queue on the compute resources within the environment. If the compute environment is managed, then it can scale its instances out or in automatically, based on the job queue demand.</p> <p>If the state is <code>DISABLED</code>, then the Batch scheduler doesn't attempt to place jobs within the environment. Jobs in a <code>STARTING</code> or <code>RUNNING</code> state continue to progress normally. Managed compute environments in the <code>DISABLED</code> state don't scale out. </p> <note> <p>Compute environments in a <code>DISABLED</code> state may continue to incur billing charges. To prevent additional charges, turn off and then delete the compute environment. For more information, see <a href=\"https://docs.aws.amazon.com/batch/latest/userguide/compute_environment_parameters.html#compute_environment_state\">State</a> in the <i>Batch User Guide</i>.</p> </note> <p>When an instance is idle, the instance scales down to the <code>minvCpus</code> value. However, the instance size doesn't change. For example, consider a <code>c5.8xlarge</code> instance with a <code>minvCpus</code> value of <code>4</code> and a <code>desiredvCpus</code> value of <code>36</code>. This instance doesn't scale down to a <code>c5.large</code> instance.</p>",
        }),
      ]),
    ),
    unmanagedvCpus: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "<p>The maximum number of vCPUs for an unmanaged compute environment. This parameter is only used for fair share scheduling to reserve vCPU capacity for new share identifiers. If this parameter isn't provided for a fair share job queue, no vCPU capacity is reserved.</p> <note> <p>This parameter is only supported when the <code>type</code> parameter is set to <code>UNMANAGED</code>.</p> </note>",
        }),
      ]),
    ),
    computeResources: Type.Optional(
      Type.Intersect([
        ComputeResourceSchema,
        Type.Any({
          description:
            'Details about the compute resources managed by the compute environment. This parameter is required for managed compute environments. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/compute_environments.html">Compute Environments</a> in the <i>Batch User Guide</i>.',
        }),
      ]),
    ),
    serviceRole: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The full Amazon Resource Name (ARN) of the IAM role that allows Batch to make calls to other Amazon Web Services services on your behalf. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/service_IAM_role.html">Batch service IAM role</a> in the <i>Batch User Guide</i>.</p> <important> <p>If your account already created the Batch service-linked role, that role is used by default for your compute environment unless you specify a different role here. If the Batch service-linked role doesn\'t exist in your account, and no role is specified here, the service attempts to create the Batch service-linked role in your account.</p> </important> <p>If your specified role has a path other than <code>/</code>, then you must specify either the full role ARN (recommended) or prefix the role name with the path. For example, if a role with the name <code>bar</code> has a path of <code>/foo/</code>, specify <code>/foo/bar</code> as the role name. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html#identifiers-friendly-names">Friendly names and paths</a> in the <i>IAM User Guide</i>.</p> <note> <p>Depending on how you created your Batch service role, its ARN might contain the <code>service-role</code> path prefix. When you only specify the name of the service role, Batch assumes that your ARN doesn\'t use the <code>service-role</code> path prefix. Because of this, we recommend that you specify the full ARN of your service role when you create compute environments.</p> </note>',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagrisTagsMapSchema,
        Type.Any({
          description:
            '<p>The tags that you apply to the compute environment to help you categorize and organize your resources. Each tag consists of a key and an optional value. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> in <i>Amazon Web Services General Reference</i>.</p> <p>These tags can be updated or removed using the <a href="https://docs.aws.amazon.com/batch/latest/APIReference/API_TagResource.html">TagResource</a> and <a href="https://docs.aws.amazon.com/batch/latest/APIReference/API_UntagResource.html">UntagResource</a> API operations. These tags don\'t propagate to the underlying compute resources.</p>',
        }),
      ]),
    ),
    eksConfiguration: Type.Optional(
      Type.Intersect([
        EksConfigurationSchema,
        Type.Any({
          description:
            'The details for the Amazon EKS cluster that supports the compute environment.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateComputeEnvironmentRequest',
    description: 'Contains the parameters for <code>CreateComputeEnvironment</code>.',
  },
)

export type CreateComputeEnvironmentRequest = Static<typeof CreateComputeEnvironmentRequestSchema>

export const CreateJobQueueRequestSchema = Type.Object(
  {
    jobQueueName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the job queue. It can be up to 128 letters long. It can contain uppercase and lowercase letters, numbers, hyphens (-), and underscores (_).',
      }),
    ]),
    state: Type.Optional(
      Type.Intersect([
        JQStateSchema,
        Type.Any({
          description:
            "The state of the job queue. If the job queue state is <code>ENABLED</code>, it is able to accept jobs. If the job queue state is <code>DISABLED</code>, new jobs can't be added to the queue, but jobs already in the queue can finish.",
        }),
      ]),
    ),
    schedulingPolicyArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The Amazon Resource Name (ARN) of the fair share scheduling policy. If this parameter is specified, the job queue uses a fair share scheduling policy. If this parameter isn't specified, the job queue uses a first in, first out (FIFO) scheduling policy. After a job queue is created, you can replace but can't remove the fair share scheduling policy. The format is <code>aws:<i>Partition</i>:batch:<i>Region</i>:<i>Account</i>:scheduling-policy/<i>Name</i> </code>. An example is <code>aws:aws:batch:us-west-2:123456789012:scheduling-policy/MySchedulingPolicy</code>.",
        }),
      ]),
    ),
    priority: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          "The priority of the job queue. Job queues with a higher priority (or a higher integer value for the <code>priority</code> parameter) are evaluated first when associated with the same compute environment. Priority is determined in descending order. For example, a job queue with a priority value of <code>10</code> is given scheduling preference over a job queue with a priority value of <code>1</code>. All of the compute environments must be either EC2 (<code>EC2</code> or <code>SPOT</code>) or Fargate (<code>FARGATE</code> or <code>FARGATE_SPOT</code>); EC2 and Fargate compute environments can't be mixed.",
      }),
    ]),
    computeEnvironmentOrder: Type.Intersect([
      ComputeEnvironmentOrdersSchema,
      Type.Any({
        description:
          "<p>The set of compute environments mapped to a job queue and their order relative to each other. The job scheduler uses this parameter to determine which compute environment runs a specific job. Compute environments must be in the <code>VALID</code> state before you can associate them with a job queue. You can associate up to three compute environments with a job queue. All of the compute environments must be either EC2 (<code>EC2</code> or <code>SPOT</code>) or Fargate (<code>FARGATE</code> or <code>FARGATE_SPOT</code>); EC2 and Fargate compute environments can't be mixed.</p> <note> <p>All compute environments that are associated with a job queue must share the same architecture. Batch doesn't support mixing compute environment architecture types in a single job queue.</p> </note>",
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagrisTagsMapSchema,
        Type.Any({
          description:
            'The tags that you apply to the job queue to help you categorize and organize your resources. Each tag consists of a key and an optional value. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/using-tags.html">Tagging your Batch resources</a> in <i>Batch User Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateJobQueueRequest',
    description: 'Contains the parameters for <code>CreateJobQueue</code>.',
  },
)

export type CreateJobQueueRequest = Static<typeof CreateJobQueueRequestSchema>

export const CreateSchedulingPolicyRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the scheduling policy. It can be up to 128 letters long. It can contain uppercase and lowercase letters, numbers, hyphens (-), and underscores (_).',
      }),
    ]),
    fairsharePolicy: Type.Optional(
      Type.Intersect([
        FairsharePolicySchema,
        Type.Any({ description: 'The fair share policy of the scheduling policy.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagrisTagsMapSchema,
        Type.Any({
          description:
            '<p>The tags that you apply to the scheduling policy to help you categorize and organize your resources. Each tag consists of a key and an optional value. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> in <i>Amazon Web Services General Reference</i>.</p> <p>These tags can be updated or removed using the <a href="https://docs.aws.amazon.com/batch/latest/APIReference/API_TagResource.html">TagResource</a> and <a href="https://docs.aws.amazon.com/batch/latest/APIReference/API_UntagResource.html">UntagResource</a> API operations.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateSchedulingPolicyRequest',
    description: 'Contains the parameters for <code>CreateSchedulingPolicy</code>.',
  },
)

export type CreateSchedulingPolicyRequest = Static<typeof CreateSchedulingPolicyRequestSchema>

export const DeleteComputeEnvironmentRequestSchema = Type.Object(
  {
    computeEnvironment: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The name or Amazon Resource Name (ARN) of the compute environment to delete.',
      }),
    ]),
  },
  {
    ref: 'DeleteComputeEnvironmentRequest',
    description: 'Contains the parameters for <code>DeleteComputeEnvironment</code>.',
  },
)

export type DeleteComputeEnvironmentRequest = Static<typeof DeleteComputeEnvironmentRequestSchema>

export const DeleteJobQueueRequestSchema = Type.Object(
  {
    jobQueue: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The short name or full Amazon Resource Name (ARN) of the queue to delete.',
      }),
    ]),
  },
  {
    ref: 'DeleteJobQueueRequest',
    description: 'Contains the parameters for <code>DeleteJobQueue</code>.',
  },
)

export type DeleteJobQueueRequest = Static<typeof DeleteJobQueueRequestSchema>

export const DeleteSchedulingPolicyRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the scheduling policy to delete.',
      }),
    ]),
  },
  {
    ref: 'DeleteSchedulingPolicyRequest',
    description: 'Contains the parameters for <code>DeleteSchedulingPolicy</code>.',
  },
)

export type DeleteSchedulingPolicyRequest = Static<typeof DeleteSchedulingPolicyRequestSchema>

export const DeregisterJobDefinitionRequestSchema = Type.Object(
  {
    jobDefinition: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name and revision (<code>name:revision</code>) or full Amazon Resource Name (ARN) of the job definition to deregister.',
      }),
    ]),
  },
  { ref: 'DeregisterJobDefinitionRequest' },
)

export type DeregisterJobDefinitionRequest = Static<typeof DeregisterJobDefinitionRequestSchema>

export const DescribeComputeEnvironmentsRequestSchema = Type.Object(
  {
    computeEnvironments: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'A list of up to 100 compute environment names or full Amazon Resource Name (ARN) entries.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "The maximum number of cluster results returned by <code>DescribeComputeEnvironments</code> in paginated output. When this parameter is used, <code>DescribeComputeEnvironments</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>DescribeComputeEnvironments</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter isn't used, then <code>DescribeComputeEnvironments</code> returns up to 100 results and a <code>nextToken</code> value if applicable.",
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The <code>nextToken</code> value returned from a previous paginated <code>DescribeComputeEnvironments</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. This value is <code>null</code> when there are no more results to return.</p> <note> <p>Treat this token as an opaque identifier that's only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeComputeEnvironmentsRequest',
    description: 'Contains the parameters for <code>DescribeComputeEnvironments</code>.',
  },
)

export type DescribeComputeEnvironmentsRequest = Static<
  typeof DescribeComputeEnvironmentsRequestSchema
>

export const DescribeJobDefinitionsRequestSchema = Type.Object(
  {
    jobDefinitions: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'A list of up to 100 job definitions. Each entry in the list can either be an ARN in the format <code>arn:aws:batch:${Region}:${Account}:job-definition/${JobDefinitionName}:${Revision}</code> or a short version using the form <code>${JobDefinitionName}:${Revision}</code>.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "The maximum number of results returned by <code>DescribeJobDefinitions</code> in paginated output. When this parameter is used, <code>DescribeJobDefinitions</code> only returns <code>maxResults</code> results in a single page and a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>DescribeJobDefinitions</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter isn't used, then <code>DescribeJobDefinitions</code> returns up to 100 results and a <code>nextToken</code> value if applicable.",
        }),
      ]),
    ),
    jobDefinitionName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the job definition to describe.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The status used to filter job definitions.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The <code>nextToken</code> value returned from a previous paginated <code>DescribeJobDefinitions</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. This value is <code>null</code> when there are no more results to return.</p> <note> <p>Treat this token as an opaque identifier that's only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeJobDefinitionsRequest',
    description: 'Contains the parameters for <code>DescribeJobDefinitions</code>.',
  },
)

export type DescribeJobDefinitionsRequest = Static<typeof DescribeJobDefinitionsRequestSchema>

export const DescribeJobQueuesRequestSchema = Type.Object(
  {
    jobQueues: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'A list of up to 100 queue names or full queue Amazon Resource Name (ARN) entries.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "The maximum number of results returned by <code>DescribeJobQueues</code> in paginated output. When this parameter is used, <code>DescribeJobQueues</code> only returns <code>maxResults</code> results in a single page and a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>DescribeJobQueues</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter isn't used, then <code>DescribeJobQueues</code> returns up to 100 results and a <code>nextToken</code> value if applicable.",
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The <code>nextToken</code> value returned from a previous paginated <code>DescribeJobQueues</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. This value is <code>null</code> when there are no more results to return.</p> <note> <p>Treat this token as an opaque identifier that's only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeJobQueuesRequest',
    description: 'Contains the parameters for <code>DescribeJobQueues</code>.',
  },
)

export type DescribeJobQueuesRequest = Static<typeof DescribeJobQueuesRequestSchema>

export const DescribeJobsRequestSchema = Type.Object(
  {
    jobs: Type.Intersect([
      StringListSchema,
      Type.Any({ description: 'A list of up to 100 job IDs.' }),
    ]),
  },
  {
    ref: 'DescribeJobsRequest',
    description: 'Contains the parameters for <code>DescribeJobs</code>.',
  },
)

export type DescribeJobsRequest = Static<typeof DescribeJobsRequestSchema>

export const DescribeSchedulingPoliciesRequestSchema = Type.Object(
  {
    arns: Type.Intersect([
      StringListSchema,
      Type.Any({
        description: 'A list of up to 100 scheduling policy Amazon Resource Name (ARN) entries.',
      }),
    ]),
  },
  {
    ref: 'DescribeSchedulingPoliciesRequest',
    description: 'Contains the parameters for <code>DescribeSchedulingPolicies</code>.',
  },
)

export type DescribeSchedulingPoliciesRequest = Static<
  typeof DescribeSchedulingPoliciesRequestSchema
>

export const EksPropertiesOverrideSchema = Type.Object(
  {
    podProperties: Type.Optional(
      Type.Intersect([
        EksPodPropertiesOverrideSchema,
        Type.Any({ description: 'The overrides for the Kubernetes pod resources of a job.' }),
      ]),
    ),
  },
  {
    ref: 'EksPropertiesOverride',
    description: 'An object that contains overrides for the Kubernetes resources of a job.',
  },
)

export type EksPropertiesOverride = Static<typeof EksPropertiesOverrideSchema>

export const JobDefinitionTypeSchema = Type.Union(
  [Type.Literal('container'), Type.Literal('multinode')],
  { ref: 'JobDefinitionType' },
)

export type JobDefinitionType = Static<typeof JobDefinitionTypeSchema>

export const ListJobsFilterListSchema = Type.Array(KeyValuesPairSchema, {
  ref: 'ListJobsFilterList',
})

export type ListJobsFilterList = Static<typeof ListJobsFilterListSchema>

export const ListJobsRequestSchema = Type.Object(
  {
    jobQueue: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name or full Amazon Resource Name (ARN) of the job queue used to list jobs.',
        }),
      ]),
    ),
    arrayJobId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The job ID for an array job. Specifying an array job ID with this parameter lists all child jobs from within the specified array.',
        }),
      ]),
    ),
    multiNodeJobId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The job ID for a multi-node parallel job. Specifying a multi-node parallel job ID with this parameter lists all nodes that are associated with the specified job.',
        }),
      ]),
    ),
    jobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({
          description:
            "The job status used to filter jobs in the specified queue. If the <code>filters</code> parameter is specified, the <code>jobStatus</code> parameter is ignored and jobs with any status are returned. If you don't specify a status, only <code>RUNNING</code> jobs are returned.",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "The maximum number of results returned by <code>ListJobs</code> in paginated output. When this parameter is used, <code>ListJobs</code> only returns <code>maxResults</code> results in a single page and a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListJobs</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter isn't used, then <code>ListJobs</code> returns up to 100 results and a <code>nextToken</code> value if applicable.",
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The <code>nextToken</code> value returned from a previous paginated <code>ListJobs</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. This value is <code>null</code> when there are no more results to return.</p> <note> <p>Treat this token as an opaque identifier that's only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>",
        }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        ListJobsFilterListSchema,
        Type.Any({
          description:
            "<p>The filter to apply to the query. Only one filter can be used at a time. When the filter is used, <code>jobStatus</code> is ignored. The filter doesn't apply to child jobs in an array or multi-node parallel (MNP) jobs. The results are sorted by the <code>createdAt</code> field, with the most recent jobs being first.</p> <dl> <dt>JOB_NAME</dt> <dd> <p>The value of the filter is a case-insensitive match for the job name. If the value ends with an asterisk (*), the filter matches any job name that begins with the string before the '*'. This corresponds to the <code>jobName</code> value. For example, <code>test1</code> matches both <code>Test1</code> and <code>test1</code>, and <code>test1*</code> matches both <code>test1</code> and <code>Test10</code>. When the <code>JOB_NAME</code> filter is used, the results are grouped by the job name and version.</p> </dd> <dt>JOB_DEFINITION</dt> <dd> <p>The value for the filter is the name or Amazon Resource Name (ARN) of the job definition. This corresponds to the <code>jobDefinition</code> value. The value is case sensitive. When the value for the filter is the job definition name, the results include all the jobs that used any revision of that job definition name. If the value ends with an asterisk (*), the filter matches any job definition name that begins with the string before the '*'. For example, <code>jd1</code> matches only <code>jd1</code>, and <code>jd1*</code> matches both <code>jd1</code> and <code>jd1A</code>. The version of the job definition that's used doesn't affect the sort order. When the <code>JOB_DEFINITION</code> filter is used and the ARN is used (which is in the form <code>arn:${Partition}:batch:${Region}:${Account}:job-definition/${JobDefinitionName}:${Revision}</code>), the results include jobs that used the specified revision of the job definition. Asterisk (*) isn't supported when the ARN is used.</p> </dd> <dt>BEFORE_CREATED_AT</dt> <dd> <p>The value for the filter is the time that's before the job was created. This corresponds to the <code>createdAt</code> value. The value is a string representation of the number of milliseconds since 00:00:00 UTC (midnight) on January 1, 1970.</p> </dd> <dt>AFTER_CREATED_AT</dt> <dd> <p>The value for the filter is the time that's after the job was created. This corresponds to the <code>createdAt</code> value. The value is a string representation of the number of milliseconds since 00:00:00 UTC (midnight) on January 1, 1970.</p> </dd> </dl>",
        }),
      ]),
    ),
  },
  { ref: 'ListJobsRequest', description: 'Contains the parameters for <code>ListJobs</code>.' },
)

export type ListJobsRequest = Static<typeof ListJobsRequestSchema>

export const ListSchedulingPoliciesRequestSchema = Type.Object(
  {
    maxResults: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "The maximum number of results that's returned by <code>ListSchedulingPolicies</code> in paginated output. When this parameter is used, <code>ListSchedulingPolicies</code> only returns <code>maxResults</code> results in a single page and a <code>nextToken</code> response element. You can see the remaining results of the initial request by sending another <code>ListSchedulingPolicies</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter isn't used, <code>ListSchedulingPolicies</code> returns up to 100 results and a <code>nextToken</code> value if applicable.",
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The <code>nextToken</code> value that's returned from a previous paginated <code>ListSchedulingPolicies</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. This value is <code>null</code> when there are no more results to return.</p> <note> <p>Treat this token as an opaque identifier that's only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'ListSchedulingPoliciesRequest',
    description: 'Contains the parameters for <code>ListSchedulingPolicies</code>.',
  },
)

export type ListSchedulingPoliciesRequest = Static<typeof ListSchedulingPoliciesRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  {
    ref: 'ListTagsForResourceRequest',
    description: 'Contains the parameters for <code>ListTagsForResource</code>.',
  },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const NodeOverridesSchema = Type.Object(
  {
    numNodes: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "<p>The number of nodes to use with a multi-node parallel job. This value overrides the number of nodes that are specified in the job definition. To use this override, you must meet the following conditions:</p> <ul> <li> <p>There must be at least one node range in your job definition that has an open upper boundary, such as <code>:</code> or <code>n:</code>.</p> </li> <li> <p>The lower boundary of the node range that's specified in the job definition must be fewer than the number of nodes specified in the override.</p> </li> <li> <p>The main node index that's specified in the job definition must be fewer than the number of nodes specified in the override.</p> </li> </ul>",
        }),
      ]),
    ),
    nodePropertyOverrides: Type.Optional(
      Type.Intersect([
        NodePropertyOverridesSchema,
        Type.Any({ description: 'The node property overrides for the job.' }),
      ]),
    ),
  },
  {
    ref: 'NodeOverrides',
    description:
      "<p>An object that represents any node overrides to a job definition that's used in a <a>SubmitJob</a> API operation.</p> <note> <p>This parameter isn't applicable to jobs that are running on Fargate resources. Don't provide it for these jobs. Rather, use <code>containerOverrides</code> instead.</p> </note>",
  },
)

export type NodeOverrides = Static<typeof NodeOverridesSchema>

export const RegisterJobDefinitionRequestSchema = Type.Object(
  {
    jobDefinitionName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the job definition to register. It can be up to 128 letters long. It can contain uppercase and lowercase letters, numbers, hyphens (-), and underscores (_).',
      }),
    ]),
    type: Type.Intersect([
      JobDefinitionTypeSchema,
      Type.Any({
        description:
          '<p>The type of job definition. For more information about multi-node parallel jobs, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/multi-node-job-def.html">Creating a multi-node parallel job definition</a> in the <i>Batch User Guide</i>.</p> <note> <p>If the job is run on Fargate resources, then <code>multinode</code> isn\'t supported.</p> </note>',
      }),
    ]),
    parameters: Type.Optional(
      Type.Intersect([
        ParametersMapSchema,
        Type.Any({
          description:
            'Default parameter substitution placeholders to set in the job definition. Parameters are specified as a key-value pair mapping. Parameters in a <code>SubmitJob</code> request override any corresponding parameter defaults from the job definition.',
        }),
      ]),
    ),
    schedulingPriority: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            '<p>The scheduling priority for jobs that are submitted with this job definition. This only affects jobs in job queues with a fair share policy. Jobs with a higher scheduling priority are scheduled before jobs with a lower scheduling priority.</p> <p>The minimum supported value is 0 and the maximum supported value is 9999.</p>',
        }),
      ]),
    ),
    containerProperties: Type.Optional(
      Type.Intersect([
        ContainerPropertiesSchema,
        Type.Any({
          description:
            "<p>An object with various properties specific to Amazon ECS based single-node container-based jobs. If the job definition's <code>type</code> parameter is <code>container</code>, then you must specify either <code>containerProperties</code> or <code>nodeProperties</code>. This must not be specified for Amazon EKS based job definitions.</p> <note> <p>If the job runs on Fargate resources, then you must not specify <code>nodeProperties</code>; use only <code>containerProperties</code>.</p> </note>",
        }),
      ]),
    ),
    nodeProperties: Type.Optional(
      Type.Intersect([
        NodePropertiesSchema,
        Type.Any({
          description:
            '<p>An object with various properties specific to multi-node parallel jobs. If you specify node properties for a job, it becomes a multi-node parallel job. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/multi-node-parallel-jobs.html">Multi-node Parallel Jobs</a> in the <i>Batch User Guide</i>. If the job definition\'s <code>type</code> parameter is <code>container</code>, then you must specify either <code>containerProperties</code> or <code>nodeProperties</code>.</p> <note> <p>If the job runs on Fargate resources, then you must not specify <code>nodeProperties</code>; use <code>containerProperties</code> instead.</p> </note> <note> <p>If the job runs on Amazon EKS resources, then you must not specify <code>nodeProperties</code>.</p> </note>',
        }),
      ]),
    ),
    retryStrategy: Type.Optional(
      Type.Intersect([
        RetryStrategySchema,
        Type.Any({
          description:
            "The retry strategy to use for failed jobs that are submitted with this job definition. Any retry strategy that's specified during a <a>SubmitJob</a> operation overrides the retry strategy defined here. If a job is terminated due to a timeout, it isn't retried.",
        }),
      ]),
    ),
    propagateTags: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Specifies whether to propagate the tags from the job or job definition to the corresponding Amazon ECS task. If no value is specified, the tags are not propagated. Tags can only be propagated to the tasks during task creation. For tags with the same name, job tags are given priority over job definitions tags. If the total number of combined tags from the job and job definition is over 50, the job is moved to the <code>FAILED</code> state.</p> <note> <p>If the job runs on Amazon EKS resources, then you must not specify <code>propagateTags</code>.</p> </note>',
        }),
      ]),
    ),
    timeout: Type.Optional(
      Type.Intersect([
        JobTimeoutSchema,
        Type.Any({
          description:
            'The timeout configuration for jobs that are submitted with this job definition, after which Batch terminates your jobs if they have not finished. If a job is terminated due to a timeout, it isn\'t retried. The minimum value for the timeout is 60 seconds. Any timeout configuration that\'s specified during a <a>SubmitJob</a> operation overrides the timeout configuration defined here. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/job_timeouts.html">Job Timeouts</a> in the <i>Batch User Guide</i>.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagrisTagsMapSchema,
        Type.Any({
          description:
            'The tags that you apply to the job definition to help you categorize and organize your resources. Each tag consists of a key and an optional value. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/using-tags.html">Tagging Amazon Web Services Resources</a> in <i>Batch User Guide</i>.',
        }),
      ]),
    ),
    platformCapabilities: Type.Optional(
      Type.Intersect([
        PlatformCapabilityListSchema,
        Type.Any({
          description:
            '<p>The platform capabilities required by the job definition. If no value is specified, it defaults to <code>EC2</code>. To run the job on Fargate resources, specify <code>FARGATE</code>.</p> <note> <p>If the job runs on Amazon EKS resources, then you must not specify <code>platformCapabilities</code>.</p> </note>',
        }),
      ]),
    ),
    eksProperties: Type.Optional(
      Type.Intersect([
        EksPropertiesSchema,
        Type.Any({
          description:
            'An object with various properties that are specific to Amazon EKS based jobs. This must not be specified for Amazon ECS based job definitions.',
        }),
      ]),
    ),
  },
  {
    ref: 'RegisterJobDefinitionRequest',
    description: 'Contains the parameters for <code>RegisterJobDefinition</code>.',
  },
)

export type RegisterJobDefinitionRequest = Static<typeof RegisterJobDefinitionRequestSchema>

export const SubmitJobRequestSchema = Type.Object(
  {
    jobName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the job. It can be up to 128 letters long. The first character must be alphanumeric, can contain uppercase and lowercase letters, numbers, hyphens (-), and underscores (_).',
      }),
    ]),
    jobQueue: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The job queue where the job is submitted. You can specify either the name or the Amazon Resource Name (ARN) of the queue.',
      }),
    ]),
    shareIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The share identifier for the job. Don't specify this parameter if the job queue doesn't have a scheduling policy. If the job queue has a scheduling policy, then this parameter must be specified.</p> <p>This string is limited to 255 alphanumeric characters, and can be followed by an asterisk (*).</p>",
        }),
      ]),
    ),
    schedulingPriorityOverride: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            '<p>The scheduling priority for the job. This only affects jobs in job queues with a fair share policy. Jobs with a higher scheduling priority are scheduled before jobs with a lower scheduling priority. This overrides any scheduling priority in the job definition.</p> <p>The minimum supported value is 0 and the maximum supported value is 9999.</p>',
        }),
      ]),
    ),
    arrayProperties: Type.Optional(
      Type.Intersect([
        ArrayPropertiesSchema,
        Type.Any({
          description:
            'The array properties for the submitted job, such as the size of the array. The array size can be between 2 and 10,000. If you specify array properties for a job, it becomes an array job. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/array_jobs.html">Array Jobs</a> in the <i>Batch User Guide</i>.',
        }),
      ]),
    ),
    dependsOn: Type.Optional(
      Type.Intersect([
        JobDependencyListSchema,
        Type.Any({
          description:
            'A list of dependencies for the job. A job can depend upon a maximum of 20 jobs. You can specify a <code>SEQUENTIAL</code> type dependency without specifying a job ID for array jobs so that each child array job completes sequentially, starting at index 0. You can also specify an <code>N_TO_N</code> type dependency with a job ID for array jobs. In that case, each index child of this job must wait for the corresponding index child of each dependency to complete before it can begin.',
        }),
      ]),
    ),
    jobDefinition: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The job definition used by this job. This value can be one of <code>definition-name</code>, <code>definition-name:revision</code>, or the Amazon Resource Name (ARN) for the job definition, with or without the revision (<code>arn:aws:batch:<i>region</i>:<i>account</i>:job-definition/<i>definition-name</i>:<i>revision</i> </code>, or <code>arn:aws:batch:<i>region</i>:<i>account</i>:job-definition/<i>definition-name</i> </code>).</p> <p>If the revision is not specified, then the latest active revision is used.</p>',
      }),
    ]),
    parameters: Type.Optional(
      Type.Intersect([
        ParametersMapSchema,
        Type.Any({
          description:
            'Additional parameters passed to the job that replace parameter substitution placeholders that are set in the job definition. Parameters are specified as a key and value pair mapping. Parameters in a <code>SubmitJob</code> request override any corresponding parameter defaults from the job definition.',
        }),
      ]),
    ),
    containerOverrides: Type.Optional(
      Type.Intersect([
        ContainerOverridesSchema,
        Type.Any({
          description:
            'An object with various properties that override the defaults for the job definition that specify the name of a container in the specified job definition and the overrides it should receive. You can override the default command for a container, which is specified in the job definition or the Docker image, with a <code>command</code> override. You can also override existing environment variables on a container or add new environment variables to it with an <code>environment</code> override.',
        }),
      ]),
    ),
    nodeOverrides: Type.Optional(
      Type.Intersect([
        NodeOverridesSchema,
        Type.Any({
          description:
            "<p>A list of node overrides in JSON format that specify the node range to target and the container overrides for that node range.</p> <note> <p>This parameter isn't applicable to jobs that are running on Fargate resources; use <code>containerOverrides</code> instead.</p> </note>",
        }),
      ]),
    ),
    retryStrategy: Type.Optional(
      Type.Intersect([
        RetryStrategySchema,
        Type.Any({
          description:
            'The retry strategy to use for failed jobs from this <a>SubmitJob</a> operation. When a retry strategy is specified here, it overrides the retry strategy defined in the job definition.',
        }),
      ]),
    ),
    propagateTags: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Specifies whether to propagate the tags from the job or job definition to the corresponding Amazon ECS task. If no value is specified, the tags aren't propagated. Tags can only be propagated to the tasks during task creation. For tags with the same name, job tags are given priority over job definitions tags. If the total number of combined tags from the job and job definition is over 50, the job is moved to the <code>FAILED</code> state. When specified, this overrides the tag propagation setting in the job definition.",
        }),
      ]),
    ),
    timeout: Type.Optional(
      Type.Intersect([
        JobTimeoutSchema,
        Type.Any({
          description:
            'The timeout configuration for this <a>SubmitJob</a> operation. You can specify a timeout duration after which Batch terminates your jobs if they haven\'t finished. If a job is terminated due to a timeout, it isn\'t retried. The minimum value for the timeout is 60 seconds. This configuration overrides any timeout configuration specified in the job definition. For array jobs, child jobs have the same timeout configuration as the parent job. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/job_timeouts.html">Job Timeouts</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagrisTagsMapSchema,
        Type.Any({
          description:
            'The tags that you apply to the job request to help you categorize and organize your resources. Each tag consists of a key and an optional value. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> in <i>Amazon Web Services General Reference</i>.',
        }),
      ]),
    ),
    eksPropertiesOverride: Type.Optional(
      Type.Intersect([
        EksPropertiesOverrideSchema,
        Type.Any({
          description:
            'An object that can only be specified for jobs that are run on Amazon EKS resources with various properties that override defaults for the job definition.',
        }),
      ]),
    ),
  },
  { ref: 'SubmitJobRequest', description: 'Contains the parameters for <code>SubmitJob</code>.' },
)

export type SubmitJobRequest = Static<typeof SubmitJobRequestSchema>

export const TagKeysListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeysList',
  minItems: 1,
  maxItems: 50,
})

export type TagKeysList = Static<typeof TagKeysListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    tags: Type.Intersect([
      TagrisTagsMapSchema,
      Type.Any({
        description:
          'The tags that you apply to the resource to help you categorize and organize your resources. Each tag consists of a key and an optional value. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> in <i>Amazon Web Services General Reference</i>.',
      }),
    ]),
  },
  {
    ref: 'TagResourceRequest',
    description: 'Contains the parameters for <code>TagResource</code>.',
  },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const TerminateJobRequestSchema = Type.Object(
  {
    jobId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Batch job ID of the job to terminate.' }),
    ]),
    reason: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'A message to attach to the job that explains the reason for canceling it. This message is returned by future <a>DescribeJobs</a> operations on the job. This message is also recorded in the Batch activity logs.',
      }),
    ]),
  },
  {
    ref: 'TerminateJobRequest',
    description: 'Contains the parameters for <code>TerminateJob</code>.',
  },
)

export type TerminateJobRequest = Static<typeof TerminateJobRequestSchema>

export const UntagResourceRequestSchema = Type.Object(
  {},
  {
    ref: 'UntagResourceRequest',
    description: 'Contains the parameters for <code>UntagResource</code>.',
  },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateComputeEnvironmentRequestSchema = Type.Object(
  {
    computeEnvironment: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name or full Amazon Resource Name (ARN) of the compute environment to update.',
      }),
    ]),
    state: Type.Optional(
      Type.Intersect([
        CEStateSchema,
        Type.Any({
          description:
            "<p>The state of the compute environment. Compute environments in the <code>ENABLED</code> state can accept jobs from a queue and scale in or out automatically based on the workload demand of its associated queues.</p> <p>If the state is <code>ENABLED</code>, then the Batch scheduler can attempt to place jobs from an associated job queue on the compute resources within the environment. If the compute environment is managed, then it can scale its instances out or in automatically, based on the job queue demand.</p> <p>If the state is <code>DISABLED</code>, then the Batch scheduler doesn't attempt to place jobs within the environment. Jobs in a <code>STARTING</code> or <code>RUNNING</code> state continue to progress normally. Managed compute environments in the <code>DISABLED</code> state don't scale out. </p> <note> <p>Compute environments in a <code>DISABLED</code> state may continue to incur billing charges. To prevent additional charges, turn off and then delete the compute environment. For more information, see <a href=\"https://docs.aws.amazon.com/batch/latest/userguide/compute_environment_parameters.html#compute_environment_state\">State</a> in the <i>Batch User Guide</i>.</p> </note> <p>When an instance is idle, the instance scales down to the <code>minvCpus</code> value. However, the instance size doesn't change. For example, consider a <code>c5.8xlarge</code> instance with a <code>minvCpus</code> value of <code>4</code> and a <code>desiredvCpus</code> value of <code>36</code>. This instance doesn't scale down to a <code>c5.large</code> instance.</p>",
        }),
      ]),
    ),
    unmanagedvCpus: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "The maximum number of vCPUs expected to be used for an unmanaged compute environment. Don't specify this parameter for a managed compute environment. This parameter is only used for fair share scheduling to reserve vCPU capacity for new share identifiers. If this parameter isn't provided for a fair share job queue, no vCPU capacity is reserved.",
        }),
      ]),
    ),
    computeResources: Type.Optional(
      Type.Intersect([
        ComputeResourceUpdateSchema,
        Type.Any({
          description:
            'Details of the compute resources managed by the compute environment. Required for a managed compute environment. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/compute_environments.html">Compute Environments</a> in the <i>Batch User Guide</i>.',
        }),
      ]),
    ),
    serviceRole: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The full Amazon Resource Name (ARN) of the IAM role that allows Batch to make calls to other Amazon Web Services services on your behalf. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/service_IAM_role.html">Batch service IAM role</a> in the <i>Batch User Guide</i>.</p> <important> <p>If the compute environment has a service-linked role, it can\'t be changed to use a regular IAM role. Likewise, if the compute environment has a regular IAM role, it can\'t be changed to use a service-linked role. To update the parameters for the compute environment that require an infrastructure update to change, the <b>AWSServiceRoleForBatch</b> service-linked role must be used. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/updating-compute-environments.html">Updating compute environments</a> in the <i>Batch User Guide</i>.</p> </important> <p>If your specified role has a path other than <code>/</code>, then you must either specify the full role ARN (recommended) or prefix the role name with the path.</p> <note> <p>Depending on how you created your Batch service role, its ARN might contain the <code>service-role</code> path prefix. When you only specify the name of the service role, Batch assumes that your ARN doesn\'t use the <code>service-role</code> path prefix. Because of this, we recommend that you specify the full ARN of your service role when you create compute environments.</p> </note>',
        }),
      ]),
    ),
    updatePolicy: Type.Optional(
      Type.Intersect([
        UpdatePolicySchema,
        Type.Any({
          description:
            'Specifies the updated infrastructure update policy for the compute environment. For more information about infrastructure updates, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/updating-compute-environments.html">Updating compute environments</a> in the <i>Batch User Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateComputeEnvironmentRequest',
    description: 'Contains the parameters for <code>UpdateComputeEnvironment</code>.',
  },
)

export type UpdateComputeEnvironmentRequest = Static<typeof UpdateComputeEnvironmentRequestSchema>

export const UpdateJobQueueRequestSchema = Type.Object(
  {
    jobQueue: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name or the Amazon Resource Name (ARN) of the job queue.' }),
    ]),
    state: Type.Optional(
      Type.Intersect([
        JQStateSchema,
        Type.Any({
          description:
            "Describes the queue's ability to accept new jobs. If the job queue state is <code>ENABLED</code>, it can accept jobs. If the job queue state is <code>DISABLED</code>, new jobs can't be added to the queue, but jobs already in the queue can finish.",
        }),
      ]),
    ),
    schedulingPolicyArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Amazon Resource Name (ARN) of the fair share scheduling policy. Once a job queue is created, the fair share scheduling policy can be replaced but not removed. The format is <code>aws:<i>Partition</i>:batch:<i>Region</i>:<i>Account</i>:scheduling-policy/<i>Name</i> </code>. For example, <code>aws:aws:batch:us-west-2:123456789012:scheduling-policy/MySchedulingPolicy</code>.',
        }),
      ]),
    ),
    priority: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "The priority of the job queue. Job queues with a higher priority (or a higher integer value for the <code>priority</code> parameter) are evaluated first when associated with the same compute environment. Priority is determined in descending order. For example, a job queue with a priority value of <code>10</code> is given scheduling preference over a job queue with a priority value of <code>1</code>. All of the compute environments must be either EC2 (<code>EC2</code> or <code>SPOT</code>) or Fargate (<code>FARGATE</code> or <code>FARGATE_SPOT</code>). EC2 and Fargate compute environments can't be mixed.",
        }),
      ]),
    ),
    computeEnvironmentOrder: Type.Optional(
      Type.Intersect([
        ComputeEnvironmentOrdersSchema,
        Type.Any({
          description:
            "<p>Details the set of compute environments mapped to a job queue and their order relative to each other. This is one of the parameters used by the job scheduler to determine which compute environment runs a given job. Compute environments must be in the <code>VALID</code> state before you can associate them with a job queue. All of the compute environments must be either EC2 (<code>EC2</code> or <code>SPOT</code>) or Fargate (<code>FARGATE</code> or <code>FARGATE_SPOT</code>). EC2 and Fargate compute environments can't be mixed.</p> <note> <p>All compute environments that are associated with a job queue must share the same architecture. Batch doesn't support mixing compute environment architecture types in a single job queue.</p> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateJobQueueRequest',
    description: 'Contains the parameters for <code>UpdateJobQueue</code>.',
  },
)

export type UpdateJobQueueRequest = Static<typeof UpdateJobQueueRequestSchema>

export const UpdateSchedulingPolicyRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the scheduling policy to update.',
      }),
    ]),
    fairsharePolicy: Type.Optional(
      Type.Intersect([FairsharePolicySchema, Type.Any({ description: 'The fair share policy.' })]),
    ),
  },
  {
    ref: 'UpdateSchedulingPolicyRequest',
    description: 'Contains the parameters for <code>UpdateSchedulingPolicy</code>.',
  },
)

export type UpdateSchedulingPolicyRequest = Static<typeof UpdateSchedulingPolicyRequestSchema>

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
