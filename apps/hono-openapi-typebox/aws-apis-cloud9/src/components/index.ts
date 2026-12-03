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

export const EnvironmentIdSchema = Type.String({
  ref: 'EnvironmentId',
  pattern: '^[a-zA-Z0-9]{8,32}$',
})

export type EnvironmentId = Static<typeof EnvironmentIdSchema>

export const CreateEnvironmentEC2ResultSchema = Type.Object(
  {
    environmentId: Type.Optional(
      Type.Intersect([
        EnvironmentIdSchema,
        Type.Any({ description: 'The ID of the environment that was created.' }),
      ]),
    ),
  },
  {
    ref: 'CreateEnvironmentEC2Result',
    examples: [{ environmentId: '8d9967e2f0624182b74e7690ad69ebEX' }],
  },
)

export type CreateEnvironmentEC2Result = Static<typeof CreateEnvironmentEC2ResultSchema>

export const EnvironmentNameSchema = Type.String({
  ref: 'EnvironmentName',
  minLength: 1,
  maxLength: 60,
})

export type EnvironmentName = Static<typeof EnvironmentNameSchema>

export const EnvironmentDescriptionSchema = Type.String({
  ref: 'EnvironmentDescription',
  maxLength: 200,
})

export type EnvironmentDescription = Static<typeof EnvironmentDescriptionSchema>

export const ClientRequestTokenSchema = Type.String({
  ref: 'ClientRequestToken',
  pattern: '[\\x20-\\x7E]{10,128}',
})

export type ClientRequestToken = Static<typeof ClientRequestTokenSchema>

export const InstanceTypeSchema = Type.String({
  ref: 'InstanceType',
  pattern: '^[a-z][1-9][.][a-z0-9]+$',
  minLength: 5,
  maxLength: 20,
})

export type InstanceType = Static<typeof InstanceTypeSchema>

export const SubnetIdSchema = Type.String({
  ref: 'SubnetId',
  pattern: '^(subnet-[0-9a-f]{8}|subnet-[0-9a-f]{17})$',
  minLength: 15,
  maxLength: 24,
})

export type SubnetId = Static<typeof SubnetIdSchema>

export const ImageIdSchema = Type.String({ ref: 'ImageId', maxLength: 512 })

export type ImageId = Static<typeof ImageIdSchema>

export const AutomaticStopTimeMinutesSchema = Type.Integer({
  ref: 'AutomaticStopTimeMinutes',
  minimum: 0,
  maximum: 20160,
})

export type AutomaticStopTimeMinutes = Static<typeof AutomaticStopTimeMinutesSchema>

export const UserArnSchema = Type.String({
  ref: 'UserArn',
  pattern:
    '^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):(iam|sts)::\\d+:(root|(user\\/[\\w+=/:,.@-]{1,64}|federated-user\\/[\\w+=/:,.@-]{2,32}|assumed-role\\/[\\w+=:,.@-]{1,64}\\/[\\w+=,.@-]{1,64}))$',
})

export type UserArn = Static<typeof UserArnSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({ description: 'The <b>name</b> part of a tag.' }),
    ]),
    Value: Type.Intersect([
      TagValueSchema,
      Type.Any({ description: 'The <b>value</b> part of a tag.' }),
    ]),
  },
  {
    ref: 'Tag',
    description:
      'Metadata that is associated with Amazon Web Services resources. In particular, a name-value pair that can be associated with an Cloud9 development environment. There are two types of tags: <i>user tags</i> and <i>system tags</i>. A user tag is created by the user. A system tag is automatically created by Amazon Web Services services. A system tag is prefixed with <code>"aws:"</code> and cannot be modified by the user.',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', minItems: 0, maxItems: 200 })

export type TagList = Static<typeof TagListSchema>

export const ConnectionTypeSchema = Type.Union(
  [Type.Literal('CONNECT_SSH'), Type.Literal('CONNECT_SSM')],
  { ref: 'ConnectionType' },
)

export type ConnectionType = Static<typeof ConnectionTypeSchema>

export const NullableBooleanSchema = Type.Boolean({ ref: 'NullableBoolean' })

export type NullableBoolean = Static<typeof NullableBooleanSchema>

export const CreateEnvironmentEC2RequestSchema = Type.Object(
  {
    name: Type.Intersect([
      EnvironmentNameSchema,
      Type.Any({
        description:
          '<p>The name of the environment to create.</p> <p>This name is visible to other IAM users in the same Amazon Web Services account.</p>',
      }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        EnvironmentDescriptionSchema,
        Type.Any({ description: 'The description of the environment to create.' }),
      ]),
    ),
    clientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            '<p>A unique, case-sensitive string that helps Cloud9 to ensure this operation completes no more than one time.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Client Tokens</a> in the <i>Amazon EC2 API Reference</i>.</p>',
        }),
      ]),
    ),
    instanceType: Type.Intersect([
      InstanceTypeSchema,
      Type.Any({
        description:
          'The type of instance to connect to the environment (for example, <code>t2.micro</code>).',
      }),
    ]),
    subnetId: Type.Optional(
      Type.Intersect([
        SubnetIdSchema,
        Type.Any({
          description:
            'The ID of the subnet in Amazon VPC that Cloud9 will use to communicate with the Amazon EC2 instance.',
        }),
      ]),
    ),
    imageId: Type.Optional(
      Type.Intersect([
        ImageIdSchema,
        Type.Any({
          description:
            "<p>The identifier for the Amazon Machine Image (AMI) that's used to create the EC2 instance. To choose an AMI for the instance, you must specify a valid AMI alias or a valid Amazon EC2 Systems Manager (SSM) path.</p> <p>The default Amazon Linux AMI is currently used if the parameter isn't explicitly assigned a value in the request. </p> <p>In the future the parameter for Amazon Linux will no longer be available when you specify an AMI for your instance. Amazon Linux 2 will then become the default AMI, which is used to launch your instance if no parameter is explicitly defined.</p> <p> <b>AMI aliases </b> </p> <ul> <li> <p> <b>Amazon Linux (default): <code>amazonlinux-1-x86_64</code> </b> </p> </li> <li> <p>Amazon Linux 2: <code>amazonlinux-2-x86_64</code> </p> </li> <li> <p>Ubuntu 18.04: <code>ubuntu-18.04-x86_64</code> </p> </li> </ul> <p> <b>SSM paths</b> </p> <ul> <li> <p> <b>Amazon Linux (default): <code>resolve:ssm:/aws/service/cloud9/amis/amazonlinux-1-x86_64</code> </b> </p> </li> <li> <p>Amazon Linux 2: <code>resolve:ssm:/aws/service/cloud9/amis/amazonlinux-2-x86_64</code> </p> </li> <li> <p>Ubuntu 18.04: <code>resolve:ssm:/aws/service/cloud9/amis/ubuntu-18.04-x86_64</code> </p> </li> </ul>",
        }),
      ]),
    ),
    automaticStopTimeMinutes: Type.Optional(
      Type.Intersect([
        AutomaticStopTimeMinutesSchema,
        Type.Any({
          description:
            'The number of minutes until the running instance is shut down after the environment has last been used.',
        }),
      ]),
    ),
    ownerArn: Type.Optional(
      Type.Intersect([
        UserArnSchema,
        Type.Any({
          description:
            "The Amazon Resource Name (ARN) of the environment owner. This ARN can be the ARN of any IAM principal. If this value is not specified, the ARN defaults to this environment's creator.",
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'An array of key-value pairs that will be associated with the new Cloud9 development environment.',
        }),
      ]),
    ),
    connectionType: Type.Optional(
      Type.Intersect([
        ConnectionTypeSchema,
        Type.Any({
          description:
            '<p>The connection type used for connecting to an Amazon EC2 environment. Valid values are <code>CONNECT_SSH</code> (default) and <code>CONNECT_SSM</code> (connected through Amazon EC2 Systems Manager).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/cloud9/latest/user-guide/ec2-ssm.html">Accessing no-ingress EC2 instances with Amazon EC2 Systems Manager</a> in the <i>Cloud9 User Guide</i>.</p>',
        }),
      ]),
    ),
    dryRun: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            'Checks whether you have the required permissions for the action, without actually making the request, and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>. Otherwise, it is <code>UnauthorizedOperation</code>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateEnvironmentEC2Request' },
)

export type CreateEnvironmentEC2Request = Static<typeof CreateEnvironmentEC2RequestSchema>

export const BadRequestExceptionSchema = Type.Any({ ref: 'BadRequestException' })

export type BadRequestException = Static<typeof BadRequestExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const NotFoundExceptionSchema = Type.Any({ ref: 'NotFoundException' })

export type NotFoundException = Static<typeof NotFoundExceptionSchema>

export const ForbiddenExceptionSchema = Type.Any({ ref: 'ForbiddenException' })

export type ForbiddenException = Static<typeof ForbiddenExceptionSchema>

export const TooManyRequestsExceptionSchema = Type.Any({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = Static<typeof TooManyRequestsExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const InternalServerErrorExceptionSchema = Type.Any({ ref: 'InternalServerErrorException' })

export type InternalServerErrorException = Static<typeof InternalServerErrorExceptionSchema>

export const PermissionsSchema = Type.Union(
  [Type.Literal('owner'), Type.Literal('read-write'), Type.Literal('read-only')],
  { ref: 'Permissions' },
)

export type Permissions = Static<typeof PermissionsSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const EnvironmentMemberSchema = Type.Object(
  {
    permissions: Type.Intersect([
      PermissionsSchema,
      Type.Any({
        description:
          '<p>The type of environment member permissions associated with this environment member. Available values include:</p> <ul> <li> <p> <code>owner</code>: Owns the environment.</p> </li> <li> <p> <code>read-only</code>: Has read-only access to the environment.</p> </li> <li> <p> <code>read-write</code>: Has read-write access to the environment.</p> </li> </ul>',
      }),
    ]),
    userId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The user ID in Identity and Access Management (IAM) of the environment member.',
      }),
    ]),
    userArn: Type.Intersect([
      UserArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the environment member.' }),
    ]),
    environmentId: Type.Intersect([
      EnvironmentIdSchema,
      Type.Any({ description: 'The ID of the environment for the environment member.' }),
    ]),
    lastAccess: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time, expressed in epoch time format, when the environment member last opened the environment.',
        }),
      ]),
    ),
  },
  {
    ref: 'EnvironmentMember',
    description: 'Information about an environment member for an Cloud9 development environment.',
  },
)

export type EnvironmentMember = Static<typeof EnvironmentMemberSchema>

export const CreateEnvironmentMembershipResultSchema = Type.Object(
  {
    membership: Type.Intersect([
      EnvironmentMemberSchema,
      Type.Any({ description: 'Information about the environment member that was added.' }),
    ]),
  },
  {
    ref: 'CreateEnvironmentMembershipResult',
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
  },
)

export type CreateEnvironmentMembershipResult = Static<
  typeof CreateEnvironmentMembershipResultSchema
>

export const MemberPermissionsSchema = Type.Union(
  [Type.Literal('read-write'), Type.Literal('read-only')],
  { ref: 'MemberPermissions' },
)

export type MemberPermissions = Static<typeof MemberPermissionsSchema>

export const CreateEnvironmentMembershipRequestSchema = Type.Object(
  {
    environmentId: Type.Intersect([
      EnvironmentIdSchema,
      Type.Any({
        description:
          'The ID of the environment that contains the environment member you want to add.',
      }),
    ]),
    userArn: Type.Intersect([
      UserArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the environment member you want to add.',
      }),
    ]),
    permissions: Type.Intersect([
      MemberPermissionsSchema,
      Type.Any({
        description:
          '<p>The type of environment member permissions you want to associate with this environment member. Available values include:</p> <ul> <li> <p> <code>read-only</code>: Has read-only access to the environment.</p> </li> <li> <p> <code>read-write</code>: Has read-write access to the environment.</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'CreateEnvironmentMembershipRequest' },
)

export type CreateEnvironmentMembershipRequest = Static<
  typeof CreateEnvironmentMembershipRequestSchema
>

export const DeleteEnvironmentResultSchema = Type.Object(
  {},
  { ref: 'DeleteEnvironmentResult', examples: [{}] },
)

export type DeleteEnvironmentResult = Static<typeof DeleteEnvironmentResultSchema>

export const DeleteEnvironmentRequestSchema = Type.Object(
  {
    environmentId: Type.Intersect([
      EnvironmentIdSchema,
      Type.Any({ description: 'The ID of the environment to delete.' }),
    ]),
  },
  { ref: 'DeleteEnvironmentRequest' },
)

export type DeleteEnvironmentRequest = Static<typeof DeleteEnvironmentRequestSchema>

export const DeleteEnvironmentMembershipResultSchema = Type.Object(
  {},
  { ref: 'DeleteEnvironmentMembershipResult', examples: [{}] },
)

export type DeleteEnvironmentMembershipResult = Static<
  typeof DeleteEnvironmentMembershipResultSchema
>

export const DeleteEnvironmentMembershipRequestSchema = Type.Object(
  {
    environmentId: Type.Intersect([
      EnvironmentIdSchema,
      Type.Any({ description: 'The ID of the environment to delete the environment member from.' }),
    ]),
    userArn: Type.Intersect([
      UserArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the environment member to delete from the environment.',
      }),
    ]),
  },
  { ref: 'DeleteEnvironmentMembershipRequest' },
)

export type DeleteEnvironmentMembershipRequest = Static<
  typeof DeleteEnvironmentMembershipRequestSchema
>

export const EnvironmentMembersListSchema = Type.Array(EnvironmentMemberSchema, {
  ref: 'EnvironmentMembersList',
})

export type EnvironmentMembersList = Static<typeof EnvironmentMembersListSchema>

export const DescribeEnvironmentMembershipsResultSchema = Type.Object(
  {
    memberships: Type.Optional(
      Type.Intersect([
        EnvironmentMembersListSchema,
        Type.Any({ description: 'Information about the environment members for the environment.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If there are more than 25 items in the list, only the first 25 items are returned, along with a unique string called a <i>next token</i>. To get the next batch of items in the list, call this operation again, adding the next token to the call.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeEnvironmentMembershipsResult',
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
  },
)

export type DescribeEnvironmentMembershipsResult = Static<
  typeof DescribeEnvironmentMembershipsResultSchema
>

export const PermissionsListSchema = Type.Array(PermissionsSchema, { ref: 'PermissionsList' })

export type PermissionsList = Static<typeof PermissionsListSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 0, maximum: 25 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const DescribeEnvironmentMembershipsRequestSchema = Type.Object(
  {
    userArn: Type.Optional(
      Type.Intersect([
        UserArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of an individual environment member to get information about. If no value is specified, information about all environment members are returned.',
        }),
      ]),
    ),
    environmentId: Type.Optional(
      Type.Intersect([
        EnvironmentIdSchema,
        Type.Any({
          description: 'The ID of the environment to get environment member information about.',
        }),
      ]),
    ),
    permissions: Type.Optional(
      Type.Intersect([
        PermissionsListSchema,
        Type.Any({
          description:
            '<p>The type of environment member permissions to get information about. Available values include:</p> <ul> <li> <p> <code>owner</code>: Owns the environment.</p> </li> <li> <p> <code>read-only</code>: Has read-only access to the environment.</p> </li> <li> <p> <code>read-write</code>: Has read-write access to the environment.</p> </li> </ul> <p>If no value is specified, information about all environment members are returned.</p>',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'During a previous call, if there are more than 25 items in the list, only the first 25 items are returned, along with a unique string called a <i>next token</i>. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description: 'The maximum number of environment members to get information about.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEnvironmentMembershipsRequest' },
)

export type DescribeEnvironmentMembershipsRequest = Static<
  typeof DescribeEnvironmentMembershipsRequestSchema
>

export const EnvironmentStatusSchema = Type.Union(
  [
    Type.Literal('error'),
    Type.Literal('creating'),
    Type.Literal('connecting'),
    Type.Literal('ready'),
    Type.Literal('stopping'),
    Type.Literal('stopped'),
    Type.Literal('deleting'),
  ],
  { ref: 'EnvironmentStatus' },
)

export type EnvironmentStatus = Static<typeof EnvironmentStatusSchema>

export const DescribeEnvironmentStatusResultSchema = Type.Object(
  {
    status: Type.Intersect([
      EnvironmentStatusSchema,
      Type.Any({
        description:
          '<p>The status of the environment. Available values include:</p> <ul> <li> <p> <code>connecting</code>: The environment is connecting.</p> </li> <li> <p> <code>creating</code>: The environment is being created.</p> </li> <li> <p> <code>deleting</code>: The environment is being deleted.</p> </li> <li> <p> <code>error</code>: The environment is in an error state.</p> </li> <li> <p> <code>ready</code>: The environment is ready.</p> </li> <li> <p> <code>stopped</code>: The environment is stopped.</p> </li> <li> <p> <code>stopping</code>: The environment is stopping.</p> </li> </ul>',
      }),
    ]),
    message: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Any informational message about the status of the environment.' }),
    ]),
  },
  {
    ref: 'DescribeEnvironmentStatusResult',
    examples: [{ message: 'Environment is ready to use', status: 'ready' }],
  },
)

export type DescribeEnvironmentStatusResult = Static<typeof DescribeEnvironmentStatusResultSchema>

export const DescribeEnvironmentStatusRequestSchema = Type.Object(
  {
    environmentId: Type.Intersect([
      EnvironmentIdSchema,
      Type.Any({ description: 'The ID of the environment to get status information about.' }),
    ]),
  },
  { ref: 'DescribeEnvironmentStatusRequest' },
)

export type DescribeEnvironmentStatusRequest = Static<typeof DescribeEnvironmentStatusRequestSchema>

export const EnvironmentTypeSchema = Type.Union([Type.Literal('ssh'), Type.Literal('ec2')], {
  ref: 'EnvironmentType',
})

export type EnvironmentType = Static<typeof EnvironmentTypeSchema>

export const EnvironmentLifecycleStatusSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('CREATED'),
    Type.Literal('CREATE_FAILED'),
    Type.Literal('DELETING'),
    Type.Literal('DELETE_FAILED'),
  ],
  { ref: 'EnvironmentLifecycleStatus' },
)

export type EnvironmentLifecycleStatus = Static<typeof EnvironmentLifecycleStatusSchema>

export const EnvironmentLifecycleSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Intersect([
        EnvironmentLifecycleStatusSchema,
        Type.Any({
          description:
            '<p>The current creation or deletion lifecycle state of the environment.</p> <ul> <li> <p> <code>CREATING</code>: The environment is in the process of being created.</p> </li> <li> <p> <code>CREATED</code>: The environment was successfully created.</p> </li> <li> <p> <code>CREATE_FAILED</code>: The environment failed to be created.</p> </li> <li> <p> <code>DELETING</code>: The environment is in the process of being deleted.</p> </li> <li> <p> <code>DELETE_FAILED</code>: The environment failed to delete.</p> </li> </ul>',
        }),
      ]),
    ),
    reason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Any informational message about the lifecycle state of the environment.',
        }),
      ]),
    ),
    failureResource: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If the environment failed to delete, the Amazon Resource Name (ARN) of the related Amazon Web Services resource.',
        }),
      ]),
    ),
  },
  {
    ref: 'EnvironmentLifecycle',
    description:
      'Information about the current creation or deletion lifecycle state of an Cloud9 development environment.',
  },
)

export type EnvironmentLifecycle = Static<typeof EnvironmentLifecycleSchema>

export const ManagedCredentialsStatusSchema = Type.Union(
  [
    Type.Literal('ENABLED_ON_CREATE'),
    Type.Literal('ENABLED_BY_OWNER'),
    Type.Literal('DISABLED_BY_DEFAULT'),
    Type.Literal('DISABLED_BY_OWNER'),
    Type.Literal('DISABLED_BY_COLLABORATOR'),
    Type.Literal('PENDING_REMOVAL_BY_COLLABORATOR'),
    Type.Literal('PENDING_START_REMOVAL_BY_COLLABORATOR'),
    Type.Literal('PENDING_REMOVAL_BY_OWNER'),
    Type.Literal('PENDING_START_REMOVAL_BY_OWNER'),
    Type.Literal('FAILED_REMOVAL_BY_COLLABORATOR'),
    Type.Literal('FAILED_REMOVAL_BY_OWNER'),
  ],
  { ref: 'ManagedCredentialsStatus' },
)

export type ManagedCredentialsStatus = Static<typeof ManagedCredentialsStatusSchema>

export const EnvironmentSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        EnvironmentIdSchema,
        Type.Any({ description: 'The ID of the environment.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        EnvironmentNameSchema,
        Type.Any({ description: 'The name of the environment.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        EnvironmentDescriptionSchema,
        Type.Any({ description: 'The description for the environment.' }),
      ]),
    ),
    type: Type.Intersect([
      EnvironmentTypeSchema,
      Type.Any({
        description:
          '<p>The type of environment. Valid values include the following:</p> <ul> <li> <p> <code>ec2</code>: An Amazon Elastic Compute Cloud (Amazon EC2) instance connects to the environment.</p> </li> <li> <p> <code>ssh</code>: Your own server connects to the environment.</p> </li> </ul>',
      }),
    ]),
    connectionType: Type.Optional(
      Type.Intersect([
        ConnectionTypeSchema,
        Type.Any({
          description:
            'The connection type used for connecting to an Amazon EC2 environment. <code>CONNECT_SSH</code> is selected by default.',
        }),
      ]),
    ),
    arn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the environment.' }),
    ]),
    ownerArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the environment owner.' }),
    ]),
    lifecycle: Type.Optional(
      Type.Intersect([
        EnvironmentLifecycleSchema,
        Type.Any({
          description: 'The state of the environment in its creation or deletion lifecycle.',
        }),
      ]),
    ),
    managedCredentialsStatus: Type.Optional(
      Type.Intersect([
        ManagedCredentialsStatusSchema,
        Type.Any({
          description:
            '<p>Describes the status of Amazon Web Services managed temporary credentials for the Cloud9 environment. Available values are:</p> <ul> <li> <p> <code>ENABLED_ON_CREATE</code> </p> </li> <li> <p> <code>ENABLED_BY_OWNER</code> </p> </li> <li> <p> <code>DISABLED_BY_DEFAULT</code> </p> </li> <li> <p> <code>DISABLED_BY_OWNER</code> </p> </li> <li> <p> <code>DISABLED_BY_COLLABORATOR</code> </p> </li> <li> <p> <code>PENDING_REMOVAL_BY_COLLABORATOR</code> </p> </li> <li> <p> <code>PENDING_REMOVAL_BY_OWNER</code> </p> </li> <li> <p> <code>FAILED_REMOVAL_BY_COLLABORATOR</code> </p> </li> <li> <p> <code>ENABLED_BY_OWNER</code> </p> </li> <li> <p> <code>DISABLED_BY_DEFAULT</code> </p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'Environment', description: 'Information about an Cloud9 development environment.' },
)

export type Environment = Static<typeof EnvironmentSchema>

export const EnvironmentListSchema = Type.Array(EnvironmentSchema, { ref: 'EnvironmentList' })

export type EnvironmentList = Static<typeof EnvironmentListSchema>

export const DescribeEnvironmentsResultSchema = Type.Object(
  {
    environments: Type.Optional(
      Type.Intersect([
        EnvironmentListSchema,
        Type.Any({ description: 'Information about the environments that are returned.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeEnvironmentsResult',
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
  },
)

export type DescribeEnvironmentsResult = Static<typeof DescribeEnvironmentsResultSchema>

export const BoundedEnvironmentIdListSchema = Type.Array(EnvironmentIdSchema, {
  ref: 'BoundedEnvironmentIdList',
  minItems: 1,
  maxItems: 25,
})

export type BoundedEnvironmentIdList = Static<typeof BoundedEnvironmentIdListSchema>

export const DescribeEnvironmentsRequestSchema = Type.Object(
  {
    environmentIds: Type.Intersect([
      BoundedEnvironmentIdListSchema,
      Type.Any({ description: 'The IDs of individual environments to get information about.' }),
    ]),
  },
  { ref: 'DescribeEnvironmentsRequest' },
)

export type DescribeEnvironmentsRequest = Static<typeof DescribeEnvironmentsRequestSchema>

export const EnvironmentIdListSchema = Type.Array(EnvironmentIdSchema, { ref: 'EnvironmentIdList' })

export type EnvironmentIdList = Static<typeof EnvironmentIdListSchema>

export const ListEnvironmentsResultSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If there are more than 25 items in the list, only the first 25 items are returned, along with a unique string called a <i>next token</i>. To get the next batch of items in the list, call this operation again, adding the next token to the call.',
        }),
      ]),
    ),
    environmentIds: Type.Optional(
      Type.Intersect([
        EnvironmentIdListSchema,
        Type.Any({ description: 'The list of environment identifiers.' }),
      ]),
    ),
  },
  {
    ref: 'ListEnvironmentsResult',
    examples: [
      { environmentIds: ['349c86d4579e4e7298d500ff57a6b2EX', '45a3da47af0840f2b0c0824f5ee232EX'] },
    ],
  },
)

export type ListEnvironmentsResult = Static<typeof ListEnvironmentsResultSchema>

export const ListEnvironmentsRequestSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'During a previous call, if there are more than 25 items in the list, only the first 25 items are returned, along with a unique string called a <i>next token</i>. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of environments to get identifiers for.' }),
      ]),
    ),
  },
  { ref: 'ListEnvironmentsRequest' },
)

export type ListEnvironmentsRequest = Static<typeof ListEnvironmentsRequestSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description: 'The list of tags associated with the Cloud9 development environment.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const EnvironmentArnSchema = Type.String({
  ref: 'EnvironmentArn',
  pattern:
    'arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):cloud9:([a-z]{2}-[a-z]+-\\d{1}):[0-9]{12}:environment:[a-zA-Z0-9]{8,32}',
})

export type EnvironmentArn = Static<typeof EnvironmentArnSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      EnvironmentArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Cloud9 development environment to get the tags for.',
      }),
    ]),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      EnvironmentArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Cloud9 development environment to add tags to.',
      }),
    ]),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({
        description: 'The list of tags to add to the given Cloud9 development environment.',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const ConcurrentAccessExceptionSchema = Type.Any({ ref: 'ConcurrentAccessException' })

export type ConcurrentAccessException = Static<typeof ConcurrentAccessExceptionSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 0,
  maxItems: 200,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      EnvironmentArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Cloud9 development environment to remove tags from.',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({
        description:
          'The tag names of the tags to remove from the given Cloud9 development environment.',
      }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateEnvironmentResultSchema = Type.Object(
  {},
  { ref: 'UpdateEnvironmentResult', examples: [{}] },
)

export type UpdateEnvironmentResult = Static<typeof UpdateEnvironmentResultSchema>

export const ManagedCredentialsActionSchema = Type.Union(
  [Type.Literal('ENABLE'), Type.Literal('DISABLE')],
  { ref: 'ManagedCredentialsAction' },
)

export type ManagedCredentialsAction = Static<typeof ManagedCredentialsActionSchema>

export const UpdateEnvironmentRequestSchema = Type.Object(
  {
    environmentId: Type.Intersect([
      EnvironmentIdSchema,
      Type.Any({ description: 'The ID of the environment to change settings.' }),
    ]),
    name: Type.Optional(
      Type.Intersect([
        EnvironmentNameSchema,
        Type.Any({ description: 'A replacement name for the environment.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        EnvironmentDescriptionSchema,
        Type.Any({ description: 'Any new or replacement description for the environment.' }),
      ]),
    ),
    managedCredentialsAction: Type.Optional(
      Type.Intersect([
        ManagedCredentialsActionSchema,
        Type.Any({
          description:
            "<p>Allows the environment owner to turn on or turn off the Amazon Web Services managed temporary credentials for an Cloud9 environment by using one of the following values:</p> <ul> <li> <p> <code>ENABLE</code> </p> </li> <li> <p> <code>DISABLE</code> </p> </li> </ul> <note> <p>Only the environment owner can change the status of managed temporary credentials. An <code>AccessDeniedException</code> is thrown if an attempt to turn on or turn off managed temporary credentials is made by an account that's not the environment owner.</p> </note>",
        }),
      ]),
    ),
  },
  { ref: 'UpdateEnvironmentRequest' },
)

export type UpdateEnvironmentRequest = Static<typeof UpdateEnvironmentRequestSchema>

export const UpdateEnvironmentMembershipResultSchema = Type.Object(
  {
    membership: Type.Optional(
      Type.Intersect([
        EnvironmentMemberSchema,
        Type.Any({
          description: 'Information about the environment member whose settings were changed.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateEnvironmentMembershipResult',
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
  },
)

export type UpdateEnvironmentMembershipResult = Static<
  typeof UpdateEnvironmentMembershipResultSchema
>

export const UpdateEnvironmentMembershipRequestSchema = Type.Object(
  {
    environmentId: Type.Intersect([
      EnvironmentIdSchema,
      Type.Any({
        description:
          'The ID of the environment for the environment member whose settings you want to change.',
      }),
    ]),
    userArn: Type.Intersect([
      UserArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the environment member whose settings you want to change.',
      }),
    ]),
    permissions: Type.Intersect([
      MemberPermissionsSchema,
      Type.Any({
        description:
          '<p>The replacement type of environment member permissions you want to associate with this environment member. Available values include:</p> <ul> <li> <p> <code>read-only</code>: Has read-only access to the environment.</p> </li> <li> <p> <code>read-write</code>: Has read-write access to the environment.</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'UpdateEnvironmentMembershipRequest' },
)

export type UpdateEnvironmentMembershipRequest = Static<
  typeof UpdateEnvironmentMembershipRequestSchema
>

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
