import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const EnvironmentIdSchema = z
  .string()
  .regex(/^[a-zA-Z0-9]{8,32}$/)
  .meta({ ref: 'EnvironmentId' })

export type EnvironmentId = z.infer<typeof EnvironmentIdSchema>

export const CreateEnvironmentEC2ResultSchema = z
  .object({
    environmentId: z
      .intersection(
        EnvironmentIdSchema,
        z.any().meta({ description: 'The ID of the environment that was created.' }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ environmentId: '8d9967e2f0624182b74e7690ad69ebEX' }] })
  .meta({ ref: 'CreateEnvironmentEC2Result' })

export type CreateEnvironmentEC2Result = z.infer<typeof CreateEnvironmentEC2ResultSchema>

export const EnvironmentNameSchema = z.string().min(1).max(60).meta({ ref: 'EnvironmentName' })

export type EnvironmentName = z.infer<typeof EnvironmentNameSchema>

export const EnvironmentDescriptionSchema = z
  .string()
  .max(200)
  .meta({ ref: 'EnvironmentDescription' })

export type EnvironmentDescription = z.infer<typeof EnvironmentDescriptionSchema>

export const ClientRequestTokenSchema = z
  .string()
  .regex(/[\x20-\x7E]{10,128}/)
  .meta({ ref: 'ClientRequestToken' })

export type ClientRequestToken = z.infer<typeof ClientRequestTokenSchema>

export const InstanceTypeSchema = z
  .string()
  .regex(/^[a-z][1-9][.][a-z0-9]+$/)
  .min(5)
  .max(20)
  .meta({ ref: 'InstanceType' })

export type InstanceType = z.infer<typeof InstanceTypeSchema>

export const SubnetIdSchema = z
  .string()
  .regex(/^(subnet-[0-9a-f]{8}|subnet-[0-9a-f]{17})$/)
  .min(15)
  .max(24)
  .meta({ ref: 'SubnetId' })

export type SubnetId = z.infer<typeof SubnetIdSchema>

export const ImageIdSchema = z.string().max(512).meta({ ref: 'ImageId' })

export type ImageId = z.infer<typeof ImageIdSchema>

export const AutomaticStopTimeMinutesSchema = z
  .int()
  .min(0)
  .max(20160)
  .meta({ ref: 'AutomaticStopTimeMinutes' })

export type AutomaticStopTimeMinutes = z.infer<typeof AutomaticStopTimeMinutesSchema>

export const UserArnSchema = z
  .string()
  .regex(
    /^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):(iam|sts)::\d+:(root|(user\/[\w+=\/:,.@-]{1,64}|federated-user\/[\w+=\/:,.@-]{2,32}|assumed-role\/[\w+=:,.@-]{1,64}\/[\w+=,.@-]{1,64}))$/,
  )
  .meta({ ref: 'UserArn' })

export type UserArn = z.infer<typeof UserArnSchema>

export const TagKeySchema = z.string().min(1).max(128).meta({ ref: 'TagKey' })

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(0).max(256).meta({ ref: 'TagValue' })

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z.any().meta({ description: 'The <b>name</b> part of a tag.' }),
    ),
    Value: z.intersection(
      TagValueSchema,
      z.any().meta({ description: 'The <b>value</b> part of a tag.' }),
    ),
  })
  .meta({
    description:
      'Metadata that is associated with Amazon Web Services resources. In particular, a name-value pair that can be associated with an Cloud9 development environment. There are two types of tags: <i>user tags</i> and <i>system tags</i>. A user tag is created by the user. A system tag is automatically created by Amazon Web Services services. A system tag is prefixed with <code>"aws:"</code> and cannot be modified by the user.',
  })
  .meta({ ref: 'Tag' })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).min(0).max(200).meta({ ref: 'TagList' })

export type TagList = z.infer<typeof TagListSchema>

export const ConnectionTypeSchema = z
  .enum(['CONNECT_SSH', 'CONNECT_SSM'])
  .meta({ ref: 'ConnectionType' })

export type ConnectionType = z.infer<typeof ConnectionTypeSchema>

export const NullableBooleanSchema = z.boolean().meta({ ref: 'NullableBoolean' })

export type NullableBoolean = z.infer<typeof NullableBooleanSchema>

export const CreateEnvironmentEC2RequestSchema = z
  .object({
    name: z.intersection(
      EnvironmentNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the environment to create.</p> <p>This name is visible to other IAM users in the same Amazon Web Services account.</p>',
        }),
    ),
    description: z
      .intersection(
        EnvironmentDescriptionSchema,
        z.any().meta({ description: 'The description of the environment to create.' }),
      )
      .exactOptional(),
    clientRequestToken: z
      .intersection(
        ClientRequestTokenSchema,
        z
          .any()
          .meta({
            description:
              '<p>A unique, case-sensitive string that helps Cloud9 to ensure this operation completes no more than one time.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Client Tokens</a> in the <i>Amazon EC2 API Reference</i>.</p>',
          }),
      )
      .exactOptional(),
    instanceType: z.intersection(
      InstanceTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of instance to connect to the environment (for example, <code>t2.micro</code>).',
        }),
    ),
    subnetId: z
      .intersection(
        SubnetIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the subnet in Amazon VPC that Cloud9 will use to communicate with the Amazon EC2 instance.',
          }),
      )
      .exactOptional(),
    imageId: z
      .intersection(
        ImageIdSchema,
        z
          .any()
          .meta({
            description:
              "<p>The identifier for the Amazon Machine Image (AMI) that's used to create the EC2 instance. To choose an AMI for the instance, you must specify a valid AMI alias or a valid Amazon EC2 Systems Manager (SSM) path.</p> <p>The default Amazon Linux AMI is currently used if the parameter isn't explicitly assigned a value in the request. </p> <p>In the future the parameter for Amazon Linux will no longer be available when you specify an AMI for your instance. Amazon Linux 2 will then become the default AMI, which is used to launch your instance if no parameter is explicitly defined.</p> <p> <b>AMI aliases </b> </p> <ul> <li> <p> <b>Amazon Linux (default): <code>amazonlinux-1-x86_64</code> </b> </p> </li> <li> <p>Amazon Linux 2: <code>amazonlinux-2-x86_64</code> </p> </li> <li> <p>Ubuntu 18.04: <code>ubuntu-18.04-x86_64</code> </p> </li> </ul> <p> <b>SSM paths</b> </p> <ul> <li> <p> <b>Amazon Linux (default): <code>resolve:ssm:/aws/service/cloud9/amis/amazonlinux-1-x86_64</code> </b> </p> </li> <li> <p>Amazon Linux 2: <code>resolve:ssm:/aws/service/cloud9/amis/amazonlinux-2-x86_64</code> </p> </li> <li> <p>Ubuntu 18.04: <code>resolve:ssm:/aws/service/cloud9/amis/ubuntu-18.04-x86_64</code> </p> </li> </ul>",
          }),
      )
      .exactOptional(),
    automaticStopTimeMinutes: z
      .intersection(
        AutomaticStopTimeMinutesSchema,
        z
          .any()
          .meta({
            description:
              'The number of minutes until the running instance is shut down after the environment has last been used.',
          }),
      )
      .exactOptional(),
    ownerArn: z
      .intersection(
        UserArnSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Resource Name (ARN) of the environment owner. This ARN can be the ARN of any IAM principal. If this value is not specified, the ARN defaults to this environment's creator.",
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
              'An array of key-value pairs that will be associated with the new Cloud9 development environment.',
          }),
      )
      .exactOptional(),
    connectionType: z
      .intersection(
        ConnectionTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The connection type used for connecting to an Amazon EC2 environment. Valid values are <code>CONNECT_SSH</code> (default) and <code>CONNECT_SSM</code> (connected through Amazon EC2 Systems Manager).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/cloud9/latest/user-guide/ec2-ssm.html">Accessing no-ingress EC2 instances with Amazon EC2 Systems Manager</a> in the <i>Cloud9 User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    dryRun: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Checks whether you have the required permissions for the action, without actually making the request, and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>. Otherwise, it is <code>UnauthorizedOperation</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateEnvironmentEC2Request' })

export type CreateEnvironmentEC2Request = z.infer<typeof CreateEnvironmentEC2RequestSchema>

export const BadRequestExceptionSchema = z.any().meta({ ref: 'BadRequestException' })

export type BadRequestException = z.infer<typeof BadRequestExceptionSchema>

export const ConflictExceptionSchema = z.any().meta({ ref: 'ConflictException' })

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const NotFoundExceptionSchema = z.any().meta({ ref: 'NotFoundException' })

export type NotFoundException = z.infer<typeof NotFoundExceptionSchema>

export const ForbiddenExceptionSchema = z.any().meta({ ref: 'ForbiddenException' })

export type ForbiddenException = z.infer<typeof ForbiddenExceptionSchema>

export const TooManyRequestsExceptionSchema = z.any().meta({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = z.infer<typeof TooManyRequestsExceptionSchema>

export const LimitExceededExceptionSchema = z.any().meta({ ref: 'LimitExceededException' })

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const InternalServerErrorExceptionSchema = z
  .any()
  .meta({ ref: 'InternalServerErrorException' })

export type InternalServerErrorException = z.infer<typeof InternalServerErrorExceptionSchema>

export const PermissionsSchema = z
  .enum(['owner', 'read-write', 'read-only'])
  .meta({ ref: 'Permissions' })

export type Permissions = z.infer<typeof PermissionsSchema>

export const StringSchema = z.string().meta({ ref: 'String' })

export type String = z.infer<typeof StringSchema>

export const TimestampSchema = z.iso.datetime({ offset: true }).meta({ ref: 'Timestamp' })

export type Timestamp = z.infer<typeof TimestampSchema>

export const EnvironmentMemberSchema = z
  .object({
    permissions: z.intersection(
      PermissionsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of environment member permissions associated with this environment member. Available values include:</p> <ul> <li> <p> <code>owner</code>: Owns the environment.</p> </li> <li> <p> <code>read-only</code>: Has read-only access to the environment.</p> </li> <li> <p> <code>read-write</code>: Has read-write access to the environment.</p> </li> </ul>',
        }),
    ),
    userId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The user ID in Identity and Access Management (IAM) of the environment member.',
        }),
    ),
    userArn: z.intersection(
      UserArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the environment member.' }),
    ),
    environmentId: z.intersection(
      EnvironmentIdSchema,
      z.any().meta({ description: 'The ID of the environment for the environment member.' }),
    ),
    lastAccess: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time, expressed in epoch time format, when the environment member last opened the environment.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about an environment member for an Cloud9 development environment.',
  })
  .meta({ ref: 'EnvironmentMember' })

export type EnvironmentMember = z.infer<typeof EnvironmentMemberSchema>

export const CreateEnvironmentMembershipResultSchema = z
  .object({
    membership: z.intersection(
      EnvironmentMemberSchema,
      z.any().meta({ description: 'Information about the environment member that was added.' }),
    ),
  })
  .meta({
    examples: [
      {
        membership: {
          environmentId: '8d9967e2f0624182b74e7690ad69ebEX',
          permissions: 'read-write',
          userArn: 'arn:aws:iam::123456789012:user/AnotherDemoUser',
          userId: 'AIDAJ3BA6O2FMJWCWXHEX',
        },
      },
    ],
  })
  .meta({ ref: 'CreateEnvironmentMembershipResult' })

export type CreateEnvironmentMembershipResult = z.infer<
  typeof CreateEnvironmentMembershipResultSchema
>

export const MemberPermissionsSchema = z
  .enum(['read-write', 'read-only'])
  .meta({ ref: 'MemberPermissions' })

export type MemberPermissions = z.infer<typeof MemberPermissionsSchema>

export const CreateEnvironmentMembershipRequestSchema = z
  .object({
    environmentId: z.intersection(
      EnvironmentIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the environment that contains the environment member you want to add.',
        }),
    ),
    userArn: z.intersection(
      UserArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the environment member you want to add.',
        }),
    ),
    permissions: z.intersection(
      MemberPermissionsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of environment member permissions you want to associate with this environment member. Available values include:</p> <ul> <li> <p> <code>read-only</code>: Has read-only access to the environment.</p> </li> <li> <p> <code>read-write</code>: Has read-write access to the environment.</p> </li> </ul>',
        }),
    ),
  })
  .meta({ ref: 'CreateEnvironmentMembershipRequest' })

export type CreateEnvironmentMembershipRequest = z.infer<
  typeof CreateEnvironmentMembershipRequestSchema
>

export const DeleteEnvironmentResultSchema = z
  .object({})
  .meta({ examples: [{}] })
  .meta({ ref: 'DeleteEnvironmentResult' })

export type DeleteEnvironmentResult = z.infer<typeof DeleteEnvironmentResultSchema>

export const DeleteEnvironmentRequestSchema = z
  .object({
    environmentId: z.intersection(
      EnvironmentIdSchema,
      z.any().meta({ description: 'The ID of the environment to delete.' }),
    ),
  })
  .meta({ ref: 'DeleteEnvironmentRequest' })

export type DeleteEnvironmentRequest = z.infer<typeof DeleteEnvironmentRequestSchema>

export const DeleteEnvironmentMembershipResultSchema = z
  .object({})
  .meta({ examples: [{}] })
  .meta({ ref: 'DeleteEnvironmentMembershipResult' })

export type DeleteEnvironmentMembershipResult = z.infer<
  typeof DeleteEnvironmentMembershipResultSchema
>

export const DeleteEnvironmentMembershipRequestSchema = z
  .object({
    environmentId: z.intersection(
      EnvironmentIdSchema,
      z
        .any()
        .meta({ description: 'The ID of the environment to delete the environment member from.' }),
    ),
    userArn: z.intersection(
      UserArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the environment member to delete from the environment.',
        }),
    ),
  })
  .meta({ ref: 'DeleteEnvironmentMembershipRequest' })

export type DeleteEnvironmentMembershipRequest = z.infer<
  typeof DeleteEnvironmentMembershipRequestSchema
>

export const EnvironmentMembersListSchema = z
  .array(EnvironmentMemberSchema)
  .meta({ ref: 'EnvironmentMembersList' })

export type EnvironmentMembersList = z.infer<typeof EnvironmentMembersListSchema>

export const DescribeEnvironmentMembershipsResultSchema = z
  .object({
    memberships: z
      .intersection(
        EnvironmentMembersListSchema,
        z
          .any()
          .meta({ description: 'Information about the environment members for the environment.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If there are more than 25 items in the list, only the first 25 items are returned, along with a unique string called a <i>next token</i>. To get the next batch of items in the list, call this operation again, adding the next token to the call.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        memberships: [
          {
            environmentId: '10a75714bd494714929e7f5ec4125aEX',
            lastAccess: '2018-01-19T11:06:13Z',
            permissions: 'owner',
            userArn: 'arn:aws:iam::123456789012:user/MyDemoUser',
            userId: 'AIDAJNUEDQAQWFELJDLEX',
          },
          {
            environmentId: '12bfc3cd537f41cb9776f8af5525c9EX',
            lastAccess: '2018-01-19T11:39:19Z',
            permissions: 'owner',
            userArn: 'arn:aws:iam::123456789012:user/MyDemoUser',
            userId: 'AIDAJNUEDQAQWFELJDLEX',
          },
        ],
      },
    ],
  })
  .meta({ ref: 'DescribeEnvironmentMembershipsResult' })

export type DescribeEnvironmentMembershipsResult = z.infer<
  typeof DescribeEnvironmentMembershipsResultSchema
>

export const PermissionsListSchema = z.array(PermissionsSchema).meta({ ref: 'PermissionsList' })

export type PermissionsList = z.infer<typeof PermissionsListSchema>

export const MaxResultsSchema = z.int().min(0).max(25).meta({ ref: 'MaxResults' })

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const DescribeEnvironmentMembershipsRequestSchema = z
  .object({
    userArn: z
      .intersection(
        UserArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of an individual environment member to get information about. If no value is specified, information about all environment members are returned.',
          }),
      )
      .exactOptional(),
    environmentId: z
      .intersection(
        EnvironmentIdSchema,
        z
          .any()
          .meta({
            description: 'The ID of the environment to get environment member information about.',
          }),
      )
      .exactOptional(),
    permissions: z
      .intersection(
        PermissionsListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of environment member permissions to get information about. Available values include:</p> <ul> <li> <p> <code>owner</code>: Owns the environment.</p> </li> <li> <p> <code>read-only</code>: Has read-only access to the environment.</p> </li> <li> <p> <code>read-write</code>: Has read-write access to the environment.</p> </li> </ul> <p>If no value is specified, information about all environment members are returned.</p>',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'During a previous call, if there are more than 25 items in the list, only the first 25 items are returned, along with a unique string called a <i>next token</i>. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned.',
          }),
      )
      .exactOptional(),
    maxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description: 'The maximum number of environment members to get information about.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeEnvironmentMembershipsRequest' })

export type DescribeEnvironmentMembershipsRequest = z.infer<
  typeof DescribeEnvironmentMembershipsRequestSchema
>

export const EnvironmentStatusSchema = z
  .enum(['error', 'creating', 'connecting', 'ready', 'stopping', 'stopped', 'deleting'])
  .meta({ ref: 'EnvironmentStatus' })

export type EnvironmentStatus = z.infer<typeof EnvironmentStatusSchema>

export const DescribeEnvironmentStatusResultSchema = z
  .object({
    status: z.intersection(
      EnvironmentStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the environment. Available values include:</p> <ul> <li> <p> <code>connecting</code>: The environment is connecting.</p> </li> <li> <p> <code>creating</code>: The environment is being created.</p> </li> <li> <p> <code>deleting</code>: The environment is being deleted.</p> </li> <li> <p> <code>error</code>: The environment is in an error state.</p> </li> <li> <p> <code>ready</code>: The environment is ready.</p> </li> <li> <p> <code>stopped</code>: The environment is stopped.</p> </li> <li> <p> <code>stopping</code>: The environment is stopping.</p> </li> </ul>',
        }),
    ),
    message: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'Any informational message about the status of the environment.' }),
    ),
  })
  .meta({ examples: [{ message: 'Environment is ready to use', status: 'ready' }] })
  .meta({ ref: 'DescribeEnvironmentStatusResult' })

export type DescribeEnvironmentStatusResult = z.infer<typeof DescribeEnvironmentStatusResultSchema>

export const DescribeEnvironmentStatusRequestSchema = z
  .object({
    environmentId: z.intersection(
      EnvironmentIdSchema,
      z.any().meta({ description: 'The ID of the environment to get status information about.' }),
    ),
  })
  .meta({ ref: 'DescribeEnvironmentStatusRequest' })

export type DescribeEnvironmentStatusRequest = z.infer<
  typeof DescribeEnvironmentStatusRequestSchema
>

export const EnvironmentTypeSchema = z.enum(['ssh', 'ec2']).meta({ ref: 'EnvironmentType' })

export type EnvironmentType = z.infer<typeof EnvironmentTypeSchema>

export const EnvironmentLifecycleStatusSchema = z
  .enum(['CREATING', 'CREATED', 'CREATE_FAILED', 'DELETING', 'DELETE_FAILED'])
  .meta({ ref: 'EnvironmentLifecycleStatus' })

export type EnvironmentLifecycleStatus = z.infer<typeof EnvironmentLifecycleStatusSchema>

export const EnvironmentLifecycleSchema = z
  .object({
    status: z
      .intersection(
        EnvironmentLifecycleStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The current creation or deletion lifecycle state of the environment.</p> <ul> <li> <p> <code>CREATING</code>: The environment is in the process of being created.</p> </li> <li> <p> <code>CREATED</code>: The environment was successfully created.</p> </li> <li> <p> <code>CREATE_FAILED</code>: The environment failed to be created.</p> </li> <li> <p> <code>DELETING</code>: The environment is in the process of being deleted.</p> </li> <li> <p> <code>DELETE_FAILED</code>: The environment failed to delete.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    reason: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'Any informational message about the lifecycle state of the environment.',
          }),
      )
      .exactOptional(),
    failureResource: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If the environment failed to delete, the Amazon Resource Name (ARN) of the related Amazon Web Services resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the current creation or deletion lifecycle state of an Cloud9 development environment.',
  })
  .meta({ ref: 'EnvironmentLifecycle' })

export type EnvironmentLifecycle = z.infer<typeof EnvironmentLifecycleSchema>

export const ManagedCredentialsStatusSchema = z
  .enum([
    'ENABLED_ON_CREATE',
    'ENABLED_BY_OWNER',
    'DISABLED_BY_DEFAULT',
    'DISABLED_BY_OWNER',
    'DISABLED_BY_COLLABORATOR',
    'PENDING_REMOVAL_BY_COLLABORATOR',
    'PENDING_START_REMOVAL_BY_COLLABORATOR',
    'PENDING_REMOVAL_BY_OWNER',
    'PENDING_START_REMOVAL_BY_OWNER',
    'FAILED_REMOVAL_BY_COLLABORATOR',
    'FAILED_REMOVAL_BY_OWNER',
  ])
  .meta({ ref: 'ManagedCredentialsStatus' })

export type ManagedCredentialsStatus = z.infer<typeof ManagedCredentialsStatusSchema>

export const EnvironmentSchema = z
  .object({
    id: z
      .intersection(
        EnvironmentIdSchema,
        z.any().meta({ description: 'The ID of the environment.' }),
      )
      .exactOptional(),
    name: z
      .intersection(
        EnvironmentNameSchema,
        z.any().meta({ description: 'The name of the environment.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        EnvironmentDescriptionSchema,
        z.any().meta({ description: 'The description for the environment.' }),
      )
      .exactOptional(),
    type: z.intersection(
      EnvironmentTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of environment. Valid values include the following:</p> <ul> <li> <p> <code>ec2</code>: An Amazon Elastic Compute Cloud (Amazon EC2) instance connects to the environment.</p> </li> <li> <p> <code>ssh</code>: Your own server connects to the environment.</p> </li> </ul>',
        }),
    ),
    connectionType: z
      .intersection(
        ConnectionTypeSchema,
        z
          .any()
          .meta({
            description:
              'The connection type used for connecting to an Amazon EC2 environment. <code>CONNECT_SSH</code> is selected by default.',
          }),
      )
      .exactOptional(),
    arn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the environment.' }),
    ),
    ownerArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the environment owner.' }),
    ),
    lifecycle: z
      .intersection(
        EnvironmentLifecycleSchema,
        z
          .any()
          .meta({
            description: 'The state of the environment in its creation or deletion lifecycle.',
          }),
      )
      .exactOptional(),
    managedCredentialsStatus: z
      .intersection(
        ManagedCredentialsStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>Describes the status of Amazon Web Services managed temporary credentials for the Cloud9 environment. Available values are:</p> <ul> <li> <p> <code>ENABLED_ON_CREATE</code> </p> </li> <li> <p> <code>ENABLED_BY_OWNER</code> </p> </li> <li> <p> <code>DISABLED_BY_DEFAULT</code> </p> </li> <li> <p> <code>DISABLED_BY_OWNER</code> </p> </li> <li> <p> <code>DISABLED_BY_COLLABORATOR</code> </p> </li> <li> <p> <code>PENDING_REMOVAL_BY_COLLABORATOR</code> </p> </li> <li> <p> <code>PENDING_REMOVAL_BY_OWNER</code> </p> </li> <li> <p> <code>FAILED_REMOVAL_BY_COLLABORATOR</code> </p> </li> <li> <p> <code>ENABLED_BY_OWNER</code> </p> </li> <li> <p> <code>DISABLED_BY_DEFAULT</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about an Cloud9 development environment.' })
  .meta({ ref: 'Environment' })

export type Environment = z.infer<typeof EnvironmentSchema>

export const EnvironmentListSchema = z.array(EnvironmentSchema).meta({ ref: 'EnvironmentList' })

export type EnvironmentList = z.infer<typeof EnvironmentListSchema>

export const DescribeEnvironmentsResultSchema = z
  .object({
    environments: z
      .intersection(
        EnvironmentListSchema,
        z.any().meta({ description: 'Information about the environments that are returned.' }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        environments: [
          {
            name: 'my-demo-environment',
            type: 'ec2',
            arn: 'arn:aws:cloud9:us-east-2:123456789012:environment:8d9967e2f0624182b74e7690ad69ebEX',
            description: 'This is my demonstration environment.',
            id: '8d9967e2f0624182b74e7690ad69ebEX',
            lifecycle: { status: 'CREATED' },
            ownerArn: 'arn:aws:iam::123456789012:user/MyDemoUser',
          },
          {
            name: 'another-demo-environment',
            type: 'ssh',
            arn: 'arn:aws:cloud9:us-east-2:123456789012:environment:349c86d4579e4e7298d500ff57a6b2EX',
            description: '',
            id: '349c86d4579e4e7298d500ff57a6b2EX',
            lifecycle: { status: 'CREATED' },
            ownerArn: 'arn:aws:sts::123456789012:assumed-role/AnotherDemoUser/AnotherDemoUser',
          },
        ],
      },
    ],
  })
  .meta({ ref: 'DescribeEnvironmentsResult' })

export type DescribeEnvironmentsResult = z.infer<typeof DescribeEnvironmentsResultSchema>

export const BoundedEnvironmentIdListSchema = z
  .array(EnvironmentIdSchema)
  .min(1)
  .max(25)
  .meta({ ref: 'BoundedEnvironmentIdList' })

export type BoundedEnvironmentIdList = z.infer<typeof BoundedEnvironmentIdListSchema>

export const DescribeEnvironmentsRequestSchema = z
  .object({
    environmentIds: z.intersection(
      BoundedEnvironmentIdListSchema,
      z.any().meta({ description: 'The IDs of individual environments to get information about.' }),
    ),
  })
  .meta({ ref: 'DescribeEnvironmentsRequest' })

export type DescribeEnvironmentsRequest = z.infer<typeof DescribeEnvironmentsRequestSchema>

export const EnvironmentIdListSchema = z
  .array(EnvironmentIdSchema)
  .meta({ ref: 'EnvironmentIdList' })

export type EnvironmentIdList = z.infer<typeof EnvironmentIdListSchema>

export const ListEnvironmentsResultSchema = z
  .object({
    nextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If there are more than 25 items in the list, only the first 25 items are returned, along with a unique string called a <i>next token</i>. To get the next batch of items in the list, call this operation again, adding the next token to the call.',
          }),
      )
      .exactOptional(),
    environmentIds: z
      .intersection(
        EnvironmentIdListSchema,
        z.any().meta({ description: 'The list of environment identifiers.' }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      { environmentIds: ['349c86d4579e4e7298d500ff57a6b2EX', '45a3da47af0840f2b0c0824f5ee232EX'] },
    ],
  })
  .meta({ ref: 'ListEnvironmentsResult' })

export type ListEnvironmentsResult = z.infer<typeof ListEnvironmentsResultSchema>

export const ListEnvironmentsRequestSchema = z
  .object({
    nextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'During a previous call, if there are more than 25 items in the list, only the first 25 items are returned, along with a unique string called a <i>next token</i>. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned.',
          }),
      )
      .exactOptional(),
    maxResults: z
      .intersection(
        MaxResultsSchema,
        z.any().meta({ description: 'The maximum number of environments to get identifiers for.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListEnvironmentsRequest' })

export type ListEnvironmentsRequest = z.infer<typeof ListEnvironmentsRequestSchema>

export const ListTagsForResourceResponseSchema = z
  .object({
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description: 'The list of tags associated with the Cloud9 development environment.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const EnvironmentArnSchema = z
  .string()
  .regex(
    /arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):cloud9:([a-z]{2}-[a-z]+-\d{1}):[0-9]{12}:environment:[a-zA-Z0-9]{8,32}/,
  )
  .meta({ ref: 'EnvironmentArn' })

export type EnvironmentArn = z.infer<typeof EnvironmentArnSchema>

export const ListTagsForResourceRequestSchema = z
  .object({
    ResourceARN: z.intersection(
      EnvironmentArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Cloud9 development environment to get the tags for.',
        }),
    ),
  })
  .meta({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const TagResourceResponseSchema = z.object({}).meta({ ref: 'TagResourceResponse' })

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z
  .object({
    ResourceARN: z.intersection(
      EnvironmentArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Cloud9 development environment to add tags to.',
        }),
    ),
    Tags: z.intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description: 'The list of tags to add to the given Cloud9 development environment.',
        }),
    ),
  })
  .meta({ ref: 'TagResourceRequest' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const ConcurrentAccessExceptionSchema = z.any().meta({ ref: 'ConcurrentAccessException' })

export type ConcurrentAccessException = z.infer<typeof ConcurrentAccessExceptionSchema>

export const UntagResourceResponseSchema = z.object({}).meta({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(0).max(200).meta({ ref: 'TagKeyList' })

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z
  .object({
    ResourceARN: z.intersection(
      EnvironmentArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Cloud9 development environment to remove tags from.',
        }),
    ),
    TagKeys: z.intersection(
      TagKeyListSchema,
      z
        .any()
        .meta({
          description:
            'The tag names of the tags to remove from the given Cloud9 development environment.',
        }),
    ),
  })
  .meta({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateEnvironmentResultSchema = z
  .object({})
  .meta({ examples: [{}] })
  .meta({ ref: 'UpdateEnvironmentResult' })

export type UpdateEnvironmentResult = z.infer<typeof UpdateEnvironmentResultSchema>

export const ManagedCredentialsActionSchema = z
  .enum(['ENABLE', 'DISABLE'])
  .meta({ ref: 'ManagedCredentialsAction' })

export type ManagedCredentialsAction = z.infer<typeof ManagedCredentialsActionSchema>

export const UpdateEnvironmentRequestSchema = z
  .object({
    environmentId: z.intersection(
      EnvironmentIdSchema,
      z.any().meta({ description: 'The ID of the environment to change settings.' }),
    ),
    name: z
      .intersection(
        EnvironmentNameSchema,
        z.any().meta({ description: 'A replacement name for the environment.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        EnvironmentDescriptionSchema,
        z.any().meta({ description: 'Any new or replacement description for the environment.' }),
      )
      .exactOptional(),
    managedCredentialsAction: z
      .intersection(
        ManagedCredentialsActionSchema,
        z
          .any()
          .meta({
            description:
              "<p>Allows the environment owner to turn on or turn off the Amazon Web Services managed temporary credentials for an Cloud9 environment by using one of the following values:</p> <ul> <li> <p> <code>ENABLE</code> </p> </li> <li> <p> <code>DISABLE</code> </p> </li> </ul> <note> <p>Only the environment owner can change the status of managed temporary credentials. An <code>AccessDeniedException</code> is thrown if an attempt to turn on or turn off managed temporary credentials is made by an account that's not the environment owner.</p> </note>",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateEnvironmentRequest' })

export type UpdateEnvironmentRequest = z.infer<typeof UpdateEnvironmentRequestSchema>

export const UpdateEnvironmentMembershipResultSchema = z
  .object({
    membership: z
      .intersection(
        EnvironmentMemberSchema,
        z
          .any()
          .meta({
            description: 'Information about the environment member whose settings were changed.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        membership: {
          environmentId: '8d9967e2f0624182b74e7690ad69eb31',
          permissions: 'read-only',
          userArn: 'arn:aws:iam::123456789012:user/AnotherDemoUser',
          userId: 'AIDAJ3BA6O2FMJWCWXHEX',
        },
      },
    ],
  })
  .meta({ ref: 'UpdateEnvironmentMembershipResult' })

export type UpdateEnvironmentMembershipResult = z.infer<
  typeof UpdateEnvironmentMembershipResultSchema
>

export const UpdateEnvironmentMembershipRequestSchema = z
  .object({
    environmentId: z.intersection(
      EnvironmentIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the environment for the environment member whose settings you want to change.',
        }),
    ),
    userArn: z.intersection(
      UserArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the environment member whose settings you want to change.',
        }),
    ),
    permissions: z.intersection(
      MemberPermissionsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The replacement type of environment member permissions you want to associate with this environment member. Available values include:</p> <ul> <li> <p> <code>read-only</code>: Has read-only access to the environment.</p> </li> <li> <p> <code>read-write</code>: Has read-write access to the environment.</p> </li> </ul>',
        }),
    ),
  })
  .meta({ ref: 'UpdateEnvironmentMembershipRequest' })

export type UpdateEnvironmentMembershipRequest = z.infer<
  typeof UpdateEnvironmentMembershipRequestSchema
>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
