import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const EnvironmentIdSchema = v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{8,32}$/))

export type EnvironmentId = v.InferOutput<typeof EnvironmentIdSchema>

export const CreateEnvironmentEC2ResultSchema = v.pipe(
  v.partial(
    v.object({
      environmentId: v.intersect([
        EnvironmentIdSchema,
        v.pipe(v.any(), v.description('The ID of the environment that was created.')),
      ]),
    }),
  ),
  v.metadata({ examples: [{ environmentId: '8d9967e2f0624182b74e7690ad69ebEX' }] }),
)

export type CreateEnvironmentEC2Result = v.InferOutput<typeof CreateEnvironmentEC2ResultSchema>

export const EnvironmentNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(60))

export type EnvironmentName = v.InferOutput<typeof EnvironmentNameSchema>

export const EnvironmentDescriptionSchema = v.pipe(v.string(), v.maxCodePoints(200))

export type EnvironmentDescription = v.InferOutput<typeof EnvironmentDescriptionSchema>

export const ClientRequestTokenSchema = v.pipe(v.string(), v.regex(/[\x20-\x7E]{10,128}/))

export type ClientRequestToken = v.InferOutput<typeof ClientRequestTokenSchema>

export const InstanceTypeSchema = v.pipe(
  v.string(),
  v.regex(/^[a-z][1-9][.][a-z0-9]+$/),
  v.minCodePoints(5),
  v.maxCodePoints(20),
)

export type InstanceType = v.InferOutput<typeof InstanceTypeSchema>

export const SubnetIdSchema = v.pipe(
  v.string(),
  v.regex(/^(subnet-[0-9a-f]{8}|subnet-[0-9a-f]{17})$/),
  v.minCodePoints(15),
  v.maxCodePoints(24),
)

export type SubnetId = v.InferOutput<typeof SubnetIdSchema>

export const ImageIdSchema = v.pipe(v.string(), v.maxCodePoints(512))

export type ImageId = v.InferOutput<typeof ImageIdSchema>

export const AutomaticStopTimeMinutesSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(20160),
)

export type AutomaticStopTimeMinutes = v.InferOutput<typeof AutomaticStopTimeMinutesSchema>

export const UserArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):(iam|sts)::\d+:(root|(user\/[\w+=\/:,.@-]{1,64}|federated-user\/[\w+=\/:,.@-]{2,32}|assumed-role\/[\w+=:,.@-]{1,64}\/[\w+=,.@-]{1,64}))$/,
  ),
)

export type UserArn = v.InferOutput<typeof UserArnSchema>

export const TagKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([
      TagKeySchema,
      v.pipe(v.any(), v.description('The <b>name</b> part of a tag.')),
    ]),
    Value: v.intersect([
      TagValueSchema,
      v.pipe(v.any(), v.description('The <b>value</b> part of a tag.')),
    ]),
  }),
  v.description(
    'Metadata that is associated with Amazon Web Services resources. In particular, a name-value pair that can be associated with an Cloud9 development environment. There are two types of tags: <i>user tags</i> and <i>system tags</i>. A user tag is created by the user. A system tag is automatically created by Amazon Web Services services. A system tag is prefixed with <code>"aws:"</code> and cannot be modified by the user.',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200))

export type TagList = v.InferOutput<typeof TagListSchema>

export const ConnectionTypeSchema = v.picklist(['CONNECT_SSH', 'CONNECT_SSM'])

export type ConnectionType = v.InferOutput<typeof ConnectionTypeSchema>

export const NullableBooleanSchema = v.boolean()

export type NullableBoolean = v.InferOutput<typeof NullableBooleanSchema>

export const CreateEnvironmentEC2RequestSchema = v.object({
  name: v.intersect([
    EnvironmentNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the environment to create.</p> <p>This name is visible to other IAM users in the same Amazon Web Services account.</p>',
      ),
    ),
  ]),
  description: v.optional(
    v.intersect([
      EnvironmentDescriptionSchema,
      v.pipe(v.any(), v.description('The description of the environment to create.')),
    ]),
  ),
  clientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A unique, case-sensitive string that helps Cloud9 to ensure this operation completes no more than one time.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Client Tokens</a> in the <i>Amazon EC2 API Reference</i>.</p>',
        ),
      ),
    ]),
  ),
  instanceType: v.intersect([
    InstanceTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The type of instance to connect to the environment (for example, <code>t2.micro</code>).',
      ),
    ),
  ]),
  subnetId: v.optional(
    v.intersect([
      SubnetIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the subnet in Amazon VPC that Cloud9 will use to communicate with the Amazon EC2 instance.',
        ),
      ),
    ]),
  ),
  imageId: v.optional(
    v.intersect([
      ImageIdSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The identifier for the Amazon Machine Image (AMI) that's used to create the EC2 instance. To choose an AMI for the instance, you must specify a valid AMI alias or a valid Amazon EC2 Systems Manager (SSM) path.</p> <p>The default Amazon Linux AMI is currently used if the parameter isn't explicitly assigned a value in the request. </p> <p>In the future the parameter for Amazon Linux will no longer be available when you specify an AMI for your instance. Amazon Linux 2 will then become the default AMI, which is used to launch your instance if no parameter is explicitly defined.</p> <p> <b>AMI aliases </b> </p> <ul> <li> <p> <b>Amazon Linux (default): <code>amazonlinux-1-x86_64</code> </b> </p> </li> <li> <p>Amazon Linux 2: <code>amazonlinux-2-x86_64</code> </p> </li> <li> <p>Ubuntu 18.04: <code>ubuntu-18.04-x86_64</code> </p> </li> </ul> <p> <b>SSM paths</b> </p> <ul> <li> <p> <b>Amazon Linux (default): <code>resolve:ssm:/aws/service/cloud9/amis/amazonlinux-1-x86_64</code> </b> </p> </li> <li> <p>Amazon Linux 2: <code>resolve:ssm:/aws/service/cloud9/amis/amazonlinux-2-x86_64</code> </p> </li> <li> <p>Ubuntu 18.04: <code>resolve:ssm:/aws/service/cloud9/amis/ubuntu-18.04-x86_64</code> </p> </li> </ul>",
        ),
      ),
    ]),
  ),
  automaticStopTimeMinutes: v.optional(
    v.intersect([
      AutomaticStopTimeMinutesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of minutes until the running instance is shut down after the environment has last been used.',
        ),
      ),
    ]),
  ),
  ownerArn: v.optional(
    v.intersect([
      UserArnSchema,
      v.pipe(
        v.any(),
        v.description(
          "The Amazon Resource Name (ARN) of the environment owner. This ARN can be the ARN of any IAM principal. If this value is not specified, the ARN defaults to this environment's creator.",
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
          'An array of key-value pairs that will be associated with the new Cloud9 development environment.',
        ),
      ),
    ]),
  ),
  connectionType: v.optional(
    v.intersect([
      ConnectionTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The connection type used for connecting to an Amazon EC2 environment. Valid values are <code>CONNECT_SSH</code> (default) and <code>CONNECT_SSM</code> (connected through Amazon EC2 Systems Manager).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/cloud9/latest/user-guide/ec2-ssm.html">Accessing no-ingress EC2 instances with Amazon EC2 Systems Manager</a> in the <i>Cloud9 User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  dryRun: v.optional(
    v.intersect([
      NullableBooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Checks whether you have the required permissions for the action, without actually making the request, and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>. Otherwise, it is <code>UnauthorizedOperation</code>.',
        ),
      ),
    ]),
  ),
})

export type CreateEnvironmentEC2Request = v.InferOutput<typeof CreateEnvironmentEC2RequestSchema>

export const BadRequestExceptionSchema = v.any()

export type BadRequestException = v.InferOutput<typeof BadRequestExceptionSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const NotFoundExceptionSchema = v.any()

export type NotFoundException = v.InferOutput<typeof NotFoundExceptionSchema>

export const ForbiddenExceptionSchema = v.any()

export type ForbiddenException = v.InferOutput<typeof ForbiddenExceptionSchema>

export const TooManyRequestsExceptionSchema = v.any()

export type TooManyRequestsException = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const InternalServerErrorExceptionSchema = v.any()

export type InternalServerErrorException = v.InferOutput<typeof InternalServerErrorExceptionSchema>

export const PermissionsSchema = v.picklist(['owner', 'read-write', 'read-only'])

export type Permissions = v.InferOutput<typeof PermissionsSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const EnvironmentMemberSchema = v.pipe(
  v.object({
    permissions: v.intersect([
      PermissionsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of environment member permissions associated with this environment member. Available values include:</p> <ul> <li> <p> <code>owner</code>: Owns the environment.</p> </li> <li> <p> <code>read-only</code>: Has read-only access to the environment.</p> </li> <li> <p> <code>read-write</code>: Has read-write access to the environment.</p> </li> </ul>',
        ),
      ),
    ]),
    userId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The user ID in Identity and Access Management (IAM) of the environment member.',
        ),
      ),
    ]),
    userArn: v.intersect([
      UserArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the environment member.')),
    ]),
    environmentId: v.intersect([
      EnvironmentIdSchema,
      v.pipe(v.any(), v.description('The ID of the environment for the environment member.')),
    ]),
    lastAccess: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time, expressed in epoch time format, when the environment member last opened the environment.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Information about an environment member for an Cloud9 development environment.'),
)

export type EnvironmentMember = v.InferOutput<typeof EnvironmentMemberSchema>

export const CreateEnvironmentMembershipResultSchema = v.pipe(
  v.object({
    membership: v.intersect([
      EnvironmentMemberSchema,
      v.pipe(v.any(), v.description('Information about the environment member that was added.')),
    ]),
  }),
  v.metadata({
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
  }),
)

export type CreateEnvironmentMembershipResult = v.InferOutput<
  typeof CreateEnvironmentMembershipResultSchema
>

export const MemberPermissionsSchema = v.picklist(['read-write', 'read-only'])

export type MemberPermissions = v.InferOutput<typeof MemberPermissionsSchema>

export const CreateEnvironmentMembershipRequestSchema = v.object({
  environmentId: v.intersect([
    EnvironmentIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the environment that contains the environment member you want to add.',
      ),
    ),
  ]),
  userArn: v.intersect([
    UserArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the environment member you want to add.'),
    ),
  ]),
  permissions: v.intersect([
    MemberPermissionsSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The type of environment member permissions you want to associate with this environment member. Available values include:</p> <ul> <li> <p> <code>read-only</code>: Has read-only access to the environment.</p> </li> <li> <p> <code>read-write</code>: Has read-write access to the environment.</p> </li> </ul>',
      ),
    ),
  ]),
})

export type CreateEnvironmentMembershipRequest = v.InferOutput<
  typeof CreateEnvironmentMembershipRequestSchema
>

export const DeleteEnvironmentResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ examples: [{}] }),
)

export type DeleteEnvironmentResult = v.InferOutput<typeof DeleteEnvironmentResultSchema>

export const DeleteEnvironmentRequestSchema = v.object({
  environmentId: v.intersect([
    EnvironmentIdSchema,
    v.pipe(v.any(), v.description('The ID of the environment to delete.')),
  ]),
})

export type DeleteEnvironmentRequest = v.InferOutput<typeof DeleteEnvironmentRequestSchema>

export const DeleteEnvironmentMembershipResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ examples: [{}] }),
)

export type DeleteEnvironmentMembershipResult = v.InferOutput<
  typeof DeleteEnvironmentMembershipResultSchema
>

export const DeleteEnvironmentMembershipRequestSchema = v.object({
  environmentId: v.intersect([
    EnvironmentIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the environment to delete the environment member from.'),
    ),
  ]),
  userArn: v.intersect([
    UserArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the environment member to delete from the environment.',
      ),
    ),
  ]),
})

export type DeleteEnvironmentMembershipRequest = v.InferOutput<
  typeof DeleteEnvironmentMembershipRequestSchema
>

export const EnvironmentMembersListSchema = v.array(EnvironmentMemberSchema)

export type EnvironmentMembersList = v.InferOutput<typeof EnvironmentMembersListSchema>

export const DescribeEnvironmentMembershipsResultSchema = v.pipe(
  v.partial(
    v.object({
      memberships: v.intersect([
        EnvironmentMembersListSchema,
        v.pipe(
          v.any(),
          v.description('Information about the environment members for the environment.'),
        ),
      ]),
      nextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are more than 25 items in the list, only the first 25 items are returned, along with a unique string called a <i>next token</i>. To get the next batch of items in the list, call this operation again, adding the next token to the call.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type DescribeEnvironmentMembershipsResult = v.InferOutput<
  typeof DescribeEnvironmentMembershipsResultSchema
>

export const PermissionsListSchema = v.array(PermissionsSchema)

export type PermissionsList = v.InferOutput<typeof PermissionsListSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(25))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const DescribeEnvironmentMembershipsRequestSchema = v.partial(
  v.object({
    userArn: v.intersect([
      UserArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of an individual environment member to get information about. If no value is specified, information about all environment members are returned.',
        ),
      ),
    ]),
    environmentId: v.intersect([
      EnvironmentIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the environment to get environment member information about.'),
      ),
    ]),
    permissions: v.intersect([
      PermissionsListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of environment member permissions to get information about. Available values include:</p> <ul> <li> <p> <code>owner</code>: Owns the environment.</p> </li> <li> <p> <code>read-only</code>: Has read-only access to the environment.</p> </li> <li> <p> <code>read-write</code>: Has read-write access to the environment.</p> </li> </ul> <p>If no value is specified, information about all environment members are returned.</p>',
        ),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'During a previous call, if there are more than 25 items in the list, only the first 25 items are returned, along with a unique string called a <i>next token</i>. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned.',
        ),
      ),
    ]),
    maxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of environment members to get information about.'),
      ),
    ]),
  }),
)

export type DescribeEnvironmentMembershipsRequest = v.InferOutput<
  typeof DescribeEnvironmentMembershipsRequestSchema
>

export const EnvironmentStatusSchema = v.picklist([
  'error',
  'creating',
  'connecting',
  'ready',
  'stopping',
  'stopped',
  'deleting',
])

export type EnvironmentStatus = v.InferOutput<typeof EnvironmentStatusSchema>

export const DescribeEnvironmentStatusResultSchema = v.pipe(
  v.object({
    status: v.intersect([
      EnvironmentStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The status of the environment. Available values include:</p> <ul> <li> <p> <code>connecting</code>: The environment is connecting.</p> </li> <li> <p> <code>creating</code>: The environment is being created.</p> </li> <li> <p> <code>deleting</code>: The environment is being deleted.</p> </li> <li> <p> <code>error</code>: The environment is in an error state.</p> </li> <li> <p> <code>ready</code>: The environment is ready.</p> </li> <li> <p> <code>stopped</code>: The environment is stopped.</p> </li> <li> <p> <code>stopping</code>: The environment is stopping.</p> </li> </ul>',
        ),
      ),
    ]),
    message: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('Any informational message about the status of the environment.'),
      ),
    ]),
  }),
  v.metadata({ examples: [{ message: 'Environment is ready to use', status: 'ready' }] }),
)

export type DescribeEnvironmentStatusResult = v.InferOutput<
  typeof DescribeEnvironmentStatusResultSchema
>

export const DescribeEnvironmentStatusRequestSchema = v.object({
  environmentId: v.intersect([
    EnvironmentIdSchema,
    v.pipe(v.any(), v.description('The ID of the environment to get status information about.')),
  ]),
})

export type DescribeEnvironmentStatusRequest = v.InferOutput<
  typeof DescribeEnvironmentStatusRequestSchema
>

export const EnvironmentTypeSchema = v.picklist(['ssh', 'ec2'])

export type EnvironmentType = v.InferOutput<typeof EnvironmentTypeSchema>

export const EnvironmentLifecycleStatusSchema = v.picklist([
  'CREATING',
  'CREATED',
  'CREATE_FAILED',
  'DELETING',
  'DELETE_FAILED',
])

export type EnvironmentLifecycleStatus = v.InferOutput<typeof EnvironmentLifecycleStatusSchema>

export const EnvironmentLifecycleSchema = v.pipe(
  v.partial(
    v.object({
      status: v.intersect([
        EnvironmentLifecycleStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The current creation or deletion lifecycle state of the environment.</p> <ul> <li> <p> <code>CREATING</code>: The environment is in the process of being created.</p> </li> <li> <p> <code>CREATED</code>: The environment was successfully created.</p> </li> <li> <p> <code>CREATE_FAILED</code>: The environment failed to be created.</p> </li> <li> <p> <code>DELETING</code>: The environment is in the process of being deleted.</p> </li> <li> <p> <code>DELETE_FAILED</code>: The environment failed to delete.</p> </li> </ul>',
          ),
        ),
      ]),
      reason: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Any informational message about the lifecycle state of the environment.'),
        ),
      ]),
      failureResource: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the environment failed to delete, the Amazon Resource Name (ARN) of the related Amazon Web Services resource.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Information about the current creation or deletion lifecycle state of an Cloud9 development environment.',
  ),
)

export type EnvironmentLifecycle = v.InferOutput<typeof EnvironmentLifecycleSchema>

export const ManagedCredentialsStatusSchema = v.picklist([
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

export type ManagedCredentialsStatus = v.InferOutput<typeof ManagedCredentialsStatusSchema>

export const EnvironmentSchema = v.pipe(
  v.object({
    id: v.optional(
      v.intersect([
        EnvironmentIdSchema,
        v.pipe(v.any(), v.description('The ID of the environment.')),
      ]),
    ),
    name: v.optional(
      v.intersect([
        EnvironmentNameSchema,
        v.pipe(v.any(), v.description('The name of the environment.')),
      ]),
    ),
    description: v.optional(
      v.intersect([
        EnvironmentDescriptionSchema,
        v.pipe(v.any(), v.description('The description for the environment.')),
      ]),
    ),
    type: v.intersect([
      EnvironmentTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of environment. Valid values include the following:</p> <ul> <li> <p> <code>ec2</code>: An Amazon Elastic Compute Cloud (Amazon EC2) instance connects to the environment.</p> </li> <li> <p> <code>ssh</code>: Your own server connects to the environment.</p> </li> </ul>',
        ),
      ),
    ]),
    connectionType: v.optional(
      v.intersect([
        ConnectionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The connection type used for connecting to an Amazon EC2 environment. <code>CONNECT_SSH</code> is selected by default.',
          ),
        ),
      ]),
    ),
    arn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the environment.')),
    ]),
    ownerArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the environment owner.')),
    ]),
    lifecycle: v.optional(
      v.intersect([
        EnvironmentLifecycleSchema,
        v.pipe(
          v.any(),
          v.description('The state of the environment in its creation or deletion lifecycle.'),
        ),
      ]),
    ),
    managedCredentialsStatus: v.optional(
      v.intersect([
        ManagedCredentialsStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Describes the status of Amazon Web Services managed temporary credentials for the Cloud9 environment. Available values are:</p> <ul> <li> <p> <code>ENABLED_ON_CREATE</code> </p> </li> <li> <p> <code>ENABLED_BY_OWNER</code> </p> </li> <li> <p> <code>DISABLED_BY_DEFAULT</code> </p> </li> <li> <p> <code>DISABLED_BY_OWNER</code> </p> </li> <li> <p> <code>DISABLED_BY_COLLABORATOR</code> </p> </li> <li> <p> <code>PENDING_REMOVAL_BY_COLLABORATOR</code> </p> </li> <li> <p> <code>PENDING_REMOVAL_BY_OWNER</code> </p> </li> <li> <p> <code>FAILED_REMOVAL_BY_COLLABORATOR</code> </p> </li> <li> <p> <code>ENABLED_BY_OWNER</code> </p> </li> <li> <p> <code>DISABLED_BY_DEFAULT</code> </p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Information about an Cloud9 development environment.'),
)

export type Environment = v.InferOutput<typeof EnvironmentSchema>

export const EnvironmentListSchema = v.array(EnvironmentSchema)

export type EnvironmentList = v.InferOutput<typeof EnvironmentListSchema>

export const DescribeEnvironmentsResultSchema = v.pipe(
  v.partial(
    v.object({
      environments: v.intersect([
        EnvironmentListSchema,
        v.pipe(v.any(), v.description('Information about the environments that are returned.')),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type DescribeEnvironmentsResult = v.InferOutput<typeof DescribeEnvironmentsResultSchema>

export const BoundedEnvironmentIdListSchema = v.pipe(
  v.array(EnvironmentIdSchema),
  v.minLength(1),
  v.maxLength(25),
)

export type BoundedEnvironmentIdList = v.InferOutput<typeof BoundedEnvironmentIdListSchema>

export const DescribeEnvironmentsRequestSchema = v.object({
  environmentIds: v.intersect([
    BoundedEnvironmentIdListSchema,
    v.pipe(v.any(), v.description('The IDs of individual environments to get information about.')),
  ]),
})

export type DescribeEnvironmentsRequest = v.InferOutput<typeof DescribeEnvironmentsRequestSchema>

export const EnvironmentIdListSchema = v.array(EnvironmentIdSchema)

export type EnvironmentIdList = v.InferOutput<typeof EnvironmentIdListSchema>

export const ListEnvironmentsResultSchema = v.pipe(
  v.partial(
    v.object({
      nextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are more than 25 items in the list, only the first 25 items are returned, along with a unique string called a <i>next token</i>. To get the next batch of items in the list, call this operation again, adding the next token to the call.',
          ),
        ),
      ]),
      environmentIds: v.intersect([
        EnvironmentIdListSchema,
        v.pipe(v.any(), v.description('The list of environment identifiers.')),
      ]),
    }),
  ),
  v.metadata({
    examples: [
      { environmentIds: ['349c86d4579e4e7298d500ff57a6b2EX', '45a3da47af0840f2b0c0824f5ee232EX'] },
    ],
  }),
)

export type ListEnvironmentsResult = v.InferOutput<typeof ListEnvironmentsResultSchema>

export const ListEnvironmentsRequestSchema = v.partial(
  v.object({
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'During a previous call, if there are more than 25 items in the list, only the first 25 items are returned, along with a unique string called a <i>next token</i>. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned.',
        ),
      ),
    ]),
    maxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of environments to get identifiers for.')),
    ]),
  }),
)

export type ListEnvironmentsRequest = v.InferOutput<typeof ListEnvironmentsRequestSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description('The list of tags associated with the Cloud9 development environment.'),
      ),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const EnvironmentArnSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):cloud9:([a-z]{2}-[a-z]+-\d{1}):[0-9]{12}:environment:[a-zA-Z0-9]{8,32}/,
  ),
)

export type EnvironmentArn = v.InferOutput<typeof EnvironmentArnSchema>

export const ListTagsForResourceRequestSchema = v.object({
  ResourceARN: v.intersect([
    EnvironmentArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the Cloud9 development environment to get the tags for.',
      ),
    ),
  ]),
})

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.object({
  ResourceARN: v.intersect([
    EnvironmentArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the Cloud9 development environment to add tags to.',
      ),
    ),
  ]),
  Tags: v.intersect([
    TagListSchema,
    v.pipe(
      v.any(),
      v.description('The list of tags to add to the given Cloud9 development environment.'),
    ),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const ConcurrentAccessExceptionSchema = v.any()

export type ConcurrentAccessException = v.InferOutput<typeof ConcurrentAccessExceptionSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(200))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = v.object({
  ResourceARN: v.intersect([
    EnvironmentArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the Cloud9 development environment to remove tags from.',
      ),
    ),
  ]),
  TagKeys: v.intersect([
    TagKeyListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The tag names of the tags to remove from the given Cloud9 development environment.',
      ),
    ),
  ]),
})

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateEnvironmentResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ examples: [{}] }),
)

export type UpdateEnvironmentResult = v.InferOutput<typeof UpdateEnvironmentResultSchema>

export const ManagedCredentialsActionSchema = v.picklist(['ENABLE', 'DISABLE'])

export type ManagedCredentialsAction = v.InferOutput<typeof ManagedCredentialsActionSchema>

export const UpdateEnvironmentRequestSchema = v.object({
  environmentId: v.intersect([
    EnvironmentIdSchema,
    v.pipe(v.any(), v.description('The ID of the environment to change settings.')),
  ]),
  name: v.optional(
    v.intersect([
      EnvironmentNameSchema,
      v.pipe(v.any(), v.description('A replacement name for the environment.')),
    ]),
  ),
  description: v.optional(
    v.intersect([
      EnvironmentDescriptionSchema,
      v.pipe(v.any(), v.description('Any new or replacement description for the environment.')),
    ]),
  ),
  managedCredentialsAction: v.optional(
    v.intersect([
      ManagedCredentialsActionSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Allows the environment owner to turn on or turn off the Amazon Web Services managed temporary credentials for an Cloud9 environment by using one of the following values:</p> <ul> <li> <p> <code>ENABLE</code> </p> </li> <li> <p> <code>DISABLE</code> </p> </li> </ul> <note> <p>Only the environment owner can change the status of managed temporary credentials. An <code>AccessDeniedException</code> is thrown if an attempt to turn on or turn off managed temporary credentials is made by an account that's not the environment owner.</p> </note>",
        ),
      ),
    ]),
  ),
})

export type UpdateEnvironmentRequest = v.InferOutput<typeof UpdateEnvironmentRequestSchema>

export const UpdateEnvironmentMembershipResultSchema = v.pipe(
  v.partial(
    v.object({
      membership: v.intersect([
        EnvironmentMemberSchema,
        v.pipe(
          v.any(),
          v.description('Information about the environment member whose settings were changed.'),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type UpdateEnvironmentMembershipResult = v.InferOutput<
  typeof UpdateEnvironmentMembershipResultSchema
>

export const UpdateEnvironmentMembershipRequestSchema = v.object({
  environmentId: v.intersect([
    EnvironmentIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the environment for the environment member whose settings you want to change.',
      ),
    ),
  ]),
  userArn: v.intersect([
    UserArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the environment member whose settings you want to change.',
      ),
    ),
  ]),
  permissions: v.intersect([
    MemberPermissionsSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The replacement type of environment member permissions you want to associate with this environment member. Available values include:</p> <ul> <li> <p> <code>read-only</code>: Has read-only access to the environment.</p> </li> <li> <p> <code>read-write</code>: Has read-write access to the environment.</p> </li> </ul>',
      ),
    ),
  ]),
})

export type UpdateEnvironmentMembershipRequest = v.InferOutput<
  typeof UpdateEnvironmentMembershipRequestSchema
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

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentEC2Handler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCloud9WorkspaceManagementService.CreateEnvironmentEC2'),
    }),
    json: CreateEnvironmentEC2RequestSchema,
    response: CreateEnvironmentEC2ResultSchema,
  })

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentMembershipHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCloud9WorkspaceManagementService.CreateEnvironmentMembership'),
    }),
    json: CreateEnvironmentMembershipRequestSchema,
    response: CreateEnvironmentMembershipResultSchema,
  })

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironmentHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCloud9WorkspaceManagementService.DeleteEnvironment'),
    }),
    json: DeleteEnvironmentRequestSchema,
    response: DeleteEnvironmentResultSchema,
  })

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironmentMembershipHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCloud9WorkspaceManagementService.DeleteEnvironmentMembership'),
    }),
    json: DeleteEnvironmentMembershipRequestSchema,
    response: DeleteEnvironmentMembershipResultSchema,
  })

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentMembershipsHandler =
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
      'x-amz-target': v.literal(
        'AWSCloud9WorkspaceManagementService.DescribeEnvironmentMemberships',
      ),
    }),
    json: DescribeEnvironmentMembershipsRequestSchema,
    response: DescribeEnvironmentMembershipsResultSchema,
  })

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentStatusHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCloud9WorkspaceManagementService.DescribeEnvironmentStatus'),
    }),
    json: DescribeEnvironmentStatusRequestSchema,
    response: DescribeEnvironmentStatusResultSchema,
  })

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentsHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCloud9WorkspaceManagementService.DescribeEnvironments'),
    }),
    json: DescribeEnvironmentsRequestSchema,
    response: DescribeEnvironmentsResultSchema,
  })

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceListEnvironmentsHandler =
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
      'x-amz-target': v.literal('AWSCloud9WorkspaceManagementService.ListEnvironments'),
    }),
    json: ListEnvironmentsRequestSchema,
    response: ListEnvironmentsResultSchema,
  })

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceListTagsForResourceHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCloud9WorkspaceManagementService.ListTagsForResource'),
    }),
    json: ListTagsForResourceRequestSchema,
    response: ListTagsForResourceResponseSchema,
  })

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceTagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSCloud9WorkspaceManagementService.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceUntagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSCloud9WorkspaceManagementService.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironmentHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCloud9WorkspaceManagementService.UpdateEnvironment'),
    }),
    json: UpdateEnvironmentRequestSchema,
    response: UpdateEnvironmentResultSchema,
  })

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironmentMembershipHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCloud9WorkspaceManagementService.UpdateEnvironmentMembership'),
    }),
    json: UpdateEnvironmentMembershipRequestSchema,
    response: UpdateEnvironmentMembershipResultSchema,
  })
