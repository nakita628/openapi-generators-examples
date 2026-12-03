import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const EnvironmentIdSchema = type('string').and(/^[a-zA-Z0-9]{8,32}$/)

export type EnvironmentId = typeof EnvironmentIdSchema.infer

export const CreateEnvironmentEC2ResultSchema = type({
  'environmentId?': type(EnvironmentIdSchema).and(
    type('unknown').describe('The ID of the environment that was created.'),
  ),
})

export type CreateEnvironmentEC2Result = typeof CreateEnvironmentEC2ResultSchema.infer

export const EnvironmentNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))

export type EnvironmentName = typeof EnvironmentNameSchema.infer

export const EnvironmentDescriptionSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
)

export type EnvironmentDescription = typeof EnvironmentDescriptionSchema.infer

export const ClientRequestTokenSchema = type('string').and(/[\x20-\x7E]{10,128}/)

export type ClientRequestToken = typeof ClientRequestTokenSchema.infer

export const InstanceTypeSchema = type('string')
  .and(/^[a-z][1-9][.][a-z0-9]+$/)
  .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))

export type InstanceType = typeof InstanceTypeSchema.infer

export const SubnetIdSchema = type('string')
  .and(/^(subnet-[0-9a-f]{8}|subnet-[0-9a-f]{17})$/)
  .narrow((data, ctx) => [...data].length >= 15 || ctx.mustBe('at least 15 characters'))
  .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'))

export type SubnetId = typeof SubnetIdSchema.infer

export const ImageIdSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
)

export type ImageId = typeof ImageIdSchema.infer

export const AutomaticStopTimeMinutesSchema = type('number.integer >= 0 & number.integer <= 20160')

export type AutomaticStopTimeMinutes = typeof AutomaticStopTimeMinutesSchema.infer

export const UserArnSchema = type('string').and(
  /^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):(iam|sts)::\d+:(root|(user\/[\w+=\/:,.@-]{1,64}|federated-user\/[\w+=\/:,.@-]{2,32}|assumed-role\/[\w+=:,.@-]{1,64}\/[\w+=,.@-]{1,64}))$/,
)

export type UserArn = typeof UserArnSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(type('unknown').describe('The <b>name</b> part of a tag.')),
  Value: type(TagValueSchema).and(type('unknown').describe('The <b>value</b> part of a tag.')),
}).describe(
  'Metadata that is associated with Amazon Web Services resources. In particular, a name-value pair that can be associated with an Cloud9 development environment. There are two types of tags: <i>user tags</i> and <i>system tags</i>. A user tag is created by the user. A system tag is automatically created by Amazon Web Services services. A system tag is prefixed with <code>"aws:"</code> and cannot be modified by the user.',
)

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagList = typeof TagListSchema.infer

export const ConnectionTypeSchema = type("'CONNECT_SSH' | 'CONNECT_SSM'")

export type ConnectionType = typeof ConnectionTypeSchema.infer

export const NullableBooleanSchema = type('boolean')

export type NullableBoolean = typeof NullableBooleanSchema.infer

export const CreateEnvironmentEC2RequestSchema = type({
  name: type(EnvironmentNameSchema).and(
    type('unknown').describe(
      '<p>The name of the environment to create.</p> <p>This name is visible to other IAM users in the same Amazon Web Services account.</p>',
    ),
  ),
  'description?': type(EnvironmentDescriptionSchema).and(
    type('unknown').describe('The description of the environment to create.'),
  ),
  'clientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      '<p>A unique, case-sensitive string that helps Cloud9 to ensure this operation completes no more than one time.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Client Tokens</a> in the <i>Amazon EC2 API Reference</i>.</p>',
    ),
  ),
  instanceType: type(InstanceTypeSchema).and(
    type('unknown').describe(
      'The type of instance to connect to the environment (for example, <code>t2.micro</code>).',
    ),
  ),
  'subnetId?': type(SubnetIdSchema).and(
    type('unknown').describe(
      'The ID of the subnet in Amazon VPC that Cloud9 will use to communicate with the Amazon EC2 instance.',
    ),
  ),
  'imageId?': type(ImageIdSchema).and(
    type('unknown').describe(
      "<p>The identifier for the Amazon Machine Image (AMI) that's used to create the EC2 instance. To choose an AMI for the instance, you must specify a valid AMI alias or a valid Amazon EC2 Systems Manager (SSM) path.</p> <p>The default Amazon Linux AMI is currently used if the parameter isn't explicitly assigned a value in the request. </p> <p>In the future the parameter for Amazon Linux will no longer be available when you specify an AMI for your instance. Amazon Linux 2 will then become the default AMI, which is used to launch your instance if no parameter is explicitly defined.</p> <p> <b>AMI aliases </b> </p> <ul> <li> <p> <b>Amazon Linux (default): <code>amazonlinux-1-x86_64</code> </b> </p> </li> <li> <p>Amazon Linux 2: <code>amazonlinux-2-x86_64</code> </p> </li> <li> <p>Ubuntu 18.04: <code>ubuntu-18.04-x86_64</code> </p> </li> </ul> <p> <b>SSM paths</b> </p> <ul> <li> <p> <b>Amazon Linux (default): <code>resolve:ssm:/aws/service/cloud9/amis/amazonlinux-1-x86_64</code> </b> </p> </li> <li> <p>Amazon Linux 2: <code>resolve:ssm:/aws/service/cloud9/amis/amazonlinux-2-x86_64</code> </p> </li> <li> <p>Ubuntu 18.04: <code>resolve:ssm:/aws/service/cloud9/amis/ubuntu-18.04-x86_64</code> </p> </li> </ul>",
    ),
  ),
  'automaticStopTimeMinutes?': type(AutomaticStopTimeMinutesSchema).and(
    type('unknown').describe(
      'The number of minutes until the running instance is shut down after the environment has last been used.',
    ),
  ),
  'ownerArn?': type(UserArnSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of the environment owner. This ARN can be the ARN of any IAM principal. If this value is not specified, the ARN defaults to this environment's creator.",
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      'An array of key-value pairs that will be associated with the new Cloud9 development environment.',
    ),
  ),
  'connectionType?': type(ConnectionTypeSchema).and(
    type('unknown').describe(
      '<p>The connection type used for connecting to an Amazon EC2 environment. Valid values are <code>CONNECT_SSH</code> (default) and <code>CONNECT_SSM</code> (connected through Amazon EC2 Systems Manager).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/cloud9/latest/user-guide/ec2-ssm.html">Accessing no-ingress EC2 instances with Amazon EC2 Systems Manager</a> in the <i>Cloud9 User Guide</i>.</p>',
    ),
  ),
  'dryRun?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'Checks whether you have the required permissions for the action, without actually making the request, and provides an error response. If you have the required permissions, the error response is <code>DryRunOperation</code>. Otherwise, it is <code>UnauthorizedOperation</code>.',
    ),
  ),
})

export type CreateEnvironmentEC2Request = typeof CreateEnvironmentEC2RequestSchema.infer

export const BadRequestExceptionSchema = type('unknown')

export type BadRequestException = typeof BadRequestExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const NotFoundExceptionSchema = type('unknown')

export type NotFoundException = typeof NotFoundExceptionSchema.infer

export const ForbiddenExceptionSchema = type('unknown')

export type ForbiddenException = typeof ForbiddenExceptionSchema.infer

export const TooManyRequestsExceptionSchema = type('unknown')

export type TooManyRequestsException = typeof TooManyRequestsExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const InternalServerErrorExceptionSchema = type('unknown')

export type InternalServerErrorException = typeof InternalServerErrorExceptionSchema.infer

export const PermissionsSchema = type("'owner' | 'read-write' | 'read-only'")

export type Permissions = typeof PermissionsSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const EnvironmentMemberSchema = type({
  permissions: type(PermissionsSchema).and(
    type('unknown').describe(
      '<p>The type of environment member permissions associated with this environment member. Available values include:</p> <ul> <li> <p> <code>owner</code>: Owns the environment.</p> </li> <li> <p> <code>read-only</code>: Has read-only access to the environment.</p> </li> <li> <p> <code>read-write</code>: Has read-write access to the environment.</p> </li> </ul>',
    ),
  ),
  userId: type(StringSchema).and(
    type('unknown').describe(
      'The user ID in Identity and Access Management (IAM) of the environment member.',
    ),
  ),
  userArn: type(UserArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the environment member.'),
  ),
  environmentId: type(EnvironmentIdSchema).and(
    type('unknown').describe('The ID of the environment for the environment member.'),
  ),
  'lastAccess?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time, expressed in epoch time format, when the environment member last opened the environment.',
    ),
  ),
}).describe('Information about an environment member for an Cloud9 development environment.')

export type EnvironmentMember = typeof EnvironmentMemberSchema.infer

export const CreateEnvironmentMembershipResultSchema = type({
  membership: type(EnvironmentMemberSchema).and(
    type('unknown').describe('Information about the environment member that was added.'),
  ),
})

export type CreateEnvironmentMembershipResult = typeof CreateEnvironmentMembershipResultSchema.infer

export const MemberPermissionsSchema = type("'read-write' | 'read-only'")

export type MemberPermissions = typeof MemberPermissionsSchema.infer

export const CreateEnvironmentMembershipRequestSchema = type({
  environmentId: type(EnvironmentIdSchema).and(
    type('unknown').describe(
      'The ID of the environment that contains the environment member you want to add.',
    ),
  ),
  userArn: type(UserArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the environment member you want to add.',
    ),
  ),
  permissions: type(MemberPermissionsSchema).and(
    type('unknown').describe(
      '<p>The type of environment member permissions you want to associate with this environment member. Available values include:</p> <ul> <li> <p> <code>read-only</code>: Has read-only access to the environment.</p> </li> <li> <p> <code>read-write</code>: Has read-write access to the environment.</p> </li> </ul>',
    ),
  ),
})

export type CreateEnvironmentMembershipRequest =
  typeof CreateEnvironmentMembershipRequestSchema.infer

export const DeleteEnvironmentResultSchema = type({})

export type DeleteEnvironmentResult = typeof DeleteEnvironmentResultSchema.infer

export const DeleteEnvironmentRequestSchema = type({
  environmentId: type(EnvironmentIdSchema).and(
    type('unknown').describe('The ID of the environment to delete.'),
  ),
})

export type DeleteEnvironmentRequest = typeof DeleteEnvironmentRequestSchema.infer

export const DeleteEnvironmentMembershipResultSchema = type({})

export type DeleteEnvironmentMembershipResult = typeof DeleteEnvironmentMembershipResultSchema.infer

export const DeleteEnvironmentMembershipRequestSchema = type({
  environmentId: type(EnvironmentIdSchema).and(
    type('unknown').describe('The ID of the environment to delete the environment member from.'),
  ),
  userArn: type(UserArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the environment member to delete from the environment.',
    ),
  ),
})

export type DeleteEnvironmentMembershipRequest =
  typeof DeleteEnvironmentMembershipRequestSchema.infer

export const EnvironmentMembersListSchema = type(EnvironmentMemberSchema).array()

export type EnvironmentMembersList = typeof EnvironmentMembersListSchema.infer

export const DescribeEnvironmentMembershipsResultSchema = type({
  'memberships?': type(EnvironmentMembersListSchema).and(
    type('unknown').describe('Information about the environment members for the environment.'),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'If there are more than 25 items in the list, only the first 25 items are returned, along with a unique string called a <i>next token</i>. To get the next batch of items in the list, call this operation again, adding the next token to the call.',
    ),
  ),
})

export type DescribeEnvironmentMembershipsResult =
  typeof DescribeEnvironmentMembershipsResultSchema.infer

export const PermissionsListSchema = type(PermissionsSchema).array()

export type PermissionsList = typeof PermissionsListSchema.infer

export const MaxResultsSchema = type('number.integer >= 0 & number.integer <= 25')

export type MaxResults = typeof MaxResultsSchema.infer

export const DescribeEnvironmentMembershipsRequestSchema = type({
  'userArn?': type(UserArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an individual environment member to get information about. If no value is specified, information about all environment members are returned.',
    ),
  ),
  'environmentId?': type(EnvironmentIdSchema).and(
    type('unknown').describe(
      'The ID of the environment to get environment member information about.',
    ),
  ),
  'permissions?': type(PermissionsListSchema).and(
    type('unknown').describe(
      '<p>The type of environment member permissions to get information about. Available values include:</p> <ul> <li> <p> <code>owner</code>: Owns the environment.</p> </li> <li> <p> <code>read-only</code>: Has read-only access to the environment.</p> </li> <li> <p> <code>read-write</code>: Has read-write access to the environment.</p> </li> </ul> <p>If no value is specified, information about all environment members are returned.</p>',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'During a previous call, if there are more than 25 items in the list, only the first 25 items are returned, along with a unique string called a <i>next token</i>. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned.',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of environment members to get information about.'),
  ),
})

export type DescribeEnvironmentMembershipsRequest =
  typeof DescribeEnvironmentMembershipsRequestSchema.infer

export const EnvironmentStatusSchema = type(
  "'error' | 'creating' | 'connecting' | 'ready' | 'stopping' | 'stopped' | 'deleting'",
)

export type EnvironmentStatus = typeof EnvironmentStatusSchema.infer

export const DescribeEnvironmentStatusResultSchema = type({
  status: type(EnvironmentStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the environment. Available values include:</p> <ul> <li> <p> <code>connecting</code>: The environment is connecting.</p> </li> <li> <p> <code>creating</code>: The environment is being created.</p> </li> <li> <p> <code>deleting</code>: The environment is being deleted.</p> </li> <li> <p> <code>error</code>: The environment is in an error state.</p> </li> <li> <p> <code>ready</code>: The environment is ready.</p> </li> <li> <p> <code>stopped</code>: The environment is stopped.</p> </li> <li> <p> <code>stopping</code>: The environment is stopping.</p> </li> </ul>',
    ),
  ),
  message: type(StringSchema).and(
    type('unknown').describe('Any informational message about the status of the environment.'),
  ),
})

export type DescribeEnvironmentStatusResult = typeof DescribeEnvironmentStatusResultSchema.infer

export const DescribeEnvironmentStatusRequestSchema = type({
  environmentId: type(EnvironmentIdSchema).and(
    type('unknown').describe('The ID of the environment to get status information about.'),
  ),
})

export type DescribeEnvironmentStatusRequest = typeof DescribeEnvironmentStatusRequestSchema.infer

export const EnvironmentTypeSchema = type("'ssh' | 'ec2'")

export type EnvironmentType = typeof EnvironmentTypeSchema.infer

export const EnvironmentLifecycleStatusSchema = type(
  "'CREATING' | 'CREATED' | 'CREATE_FAILED' | 'DELETING' | 'DELETE_FAILED'",
)

export type EnvironmentLifecycleStatus = typeof EnvironmentLifecycleStatusSchema.infer

export const EnvironmentLifecycleSchema = type({
  'status?': type(EnvironmentLifecycleStatusSchema).and(
    type('unknown').describe(
      '<p>The current creation or deletion lifecycle state of the environment.</p> <ul> <li> <p> <code>CREATING</code>: The environment is in the process of being created.</p> </li> <li> <p> <code>CREATED</code>: The environment was successfully created.</p> </li> <li> <p> <code>CREATE_FAILED</code>: The environment failed to be created.</p> </li> <li> <p> <code>DELETING</code>: The environment is in the process of being deleted.</p> </li> <li> <p> <code>DELETE_FAILED</code>: The environment failed to delete.</p> </li> </ul>',
    ),
  ),
  'reason?': type(StringSchema).and(
    type('unknown').describe(
      'Any informational message about the lifecycle state of the environment.',
    ),
  ),
  'failureResource?': type(StringSchema).and(
    type('unknown').describe(
      'If the environment failed to delete, the Amazon Resource Name (ARN) of the related Amazon Web Services resource.',
    ),
  ),
}).describe(
  'Information about the current creation or deletion lifecycle state of an Cloud9 development environment.',
)

export type EnvironmentLifecycle = typeof EnvironmentLifecycleSchema.infer

export const ManagedCredentialsStatusSchema = type(
  "'ENABLED_ON_CREATE' | 'ENABLED_BY_OWNER' | 'DISABLED_BY_DEFAULT' | 'DISABLED_BY_OWNER' | 'DISABLED_BY_COLLABORATOR' | 'PENDING_REMOVAL_BY_COLLABORATOR' | 'PENDING_START_REMOVAL_BY_COLLABORATOR' | 'PENDING_REMOVAL_BY_OWNER' | 'PENDING_START_REMOVAL_BY_OWNER' | 'FAILED_REMOVAL_BY_COLLABORATOR' | 'FAILED_REMOVAL_BY_OWNER'",
)

export type ManagedCredentialsStatus = typeof ManagedCredentialsStatusSchema.infer

export const EnvironmentSchema = type({
  'id?': type(EnvironmentIdSchema).and(type('unknown').describe('The ID of the environment.')),
  'name?': type(EnvironmentNameSchema).and(
    type('unknown').describe('The name of the environment.'),
  ),
  'description?': type(EnvironmentDescriptionSchema).and(
    type('unknown').describe('The description for the environment.'),
  ),
  type: type(EnvironmentTypeSchema).and(
    type('unknown').describe(
      '<p>The type of environment. Valid values include the following:</p> <ul> <li> <p> <code>ec2</code>: An Amazon Elastic Compute Cloud (Amazon EC2) instance connects to the environment.</p> </li> <li> <p> <code>ssh</code>: Your own server connects to the environment.</p> </li> </ul>',
    ),
  ),
  'connectionType?': type(ConnectionTypeSchema).and(
    type('unknown').describe(
      'The connection type used for connecting to an Amazon EC2 environment. <code>CONNECT_SSH</code> is selected by default.',
    ),
  ),
  arn: type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the environment.'),
  ),
  ownerArn: type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the environment owner.'),
  ),
  'lifecycle?': type(EnvironmentLifecycleSchema).and(
    type('unknown').describe('The state of the environment in its creation or deletion lifecycle.'),
  ),
  'managedCredentialsStatus?': type(ManagedCredentialsStatusSchema).and(
    type('unknown').describe(
      '<p>Describes the status of Amazon Web Services managed temporary credentials for the Cloud9 environment. Available values are:</p> <ul> <li> <p> <code>ENABLED_ON_CREATE</code> </p> </li> <li> <p> <code>ENABLED_BY_OWNER</code> </p> </li> <li> <p> <code>DISABLED_BY_DEFAULT</code> </p> </li> <li> <p> <code>DISABLED_BY_OWNER</code> </p> </li> <li> <p> <code>DISABLED_BY_COLLABORATOR</code> </p> </li> <li> <p> <code>PENDING_REMOVAL_BY_COLLABORATOR</code> </p> </li> <li> <p> <code>PENDING_REMOVAL_BY_OWNER</code> </p> </li> <li> <p> <code>FAILED_REMOVAL_BY_COLLABORATOR</code> </p> </li> <li> <p> <code>ENABLED_BY_OWNER</code> </p> </li> <li> <p> <code>DISABLED_BY_DEFAULT</code> </p> </li> </ul>',
    ),
  ),
}).describe('Information about an Cloud9 development environment.')

export type Environment = typeof EnvironmentSchema.infer

export const EnvironmentListSchema = type(EnvironmentSchema).array()

export type EnvironmentList = typeof EnvironmentListSchema.infer

export const DescribeEnvironmentsResultSchema = type({
  'environments?': type(EnvironmentListSchema).and(
    type('unknown').describe('Information about the environments that are returned.'),
  ),
})

export type DescribeEnvironmentsResult = typeof DescribeEnvironmentsResultSchema.infer

export const BoundedEnvironmentIdListSchema = type(type(EnvironmentIdSchema).array()).and(
  type('1 <= unknown[] <= 25'),
)

export type BoundedEnvironmentIdList = typeof BoundedEnvironmentIdListSchema.infer

export const DescribeEnvironmentsRequestSchema = type({
  environmentIds: type(BoundedEnvironmentIdListSchema).and(
    type('unknown').describe('The IDs of individual environments to get information about.'),
  ),
})

export type DescribeEnvironmentsRequest = typeof DescribeEnvironmentsRequestSchema.infer

export const EnvironmentIdListSchema = type(EnvironmentIdSchema).array()

export type EnvironmentIdList = typeof EnvironmentIdListSchema.infer

export const ListEnvironmentsResultSchema = type({
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'If there are more than 25 items in the list, only the first 25 items are returned, along with a unique string called a <i>next token</i>. To get the next batch of items in the list, call this operation again, adding the next token to the call.',
    ),
  ),
  'environmentIds?': type(EnvironmentIdListSchema).and(
    type('unknown').describe('The list of environment identifiers.'),
  ),
})

export type ListEnvironmentsResult = typeof ListEnvironmentsResultSchema.infer

export const ListEnvironmentsRequestSchema = type({
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'During a previous call, if there are more than 25 items in the list, only the first 25 items are returned, along with a unique string called a <i>next token</i>. To get the next batch of items in the list, call this operation again, adding the next token to the call. To get all of the items in the list, keep calling this operation with each subsequent next token that is returned, until no more next tokens are returned.',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of environments to get identifiers for.'),
  ),
})

export type ListEnvironmentsRequest = typeof ListEnvironmentsRequestSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The list of tags associated with the Cloud9 development environment.',
    ),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const EnvironmentArnSchema = type('string').and(
  /arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):cloud9:([a-z]{2}-[a-z]+-\d{1}):[0-9]{12}:environment:[a-zA-Z0-9]{8,32}/,
)

export type EnvironmentArn = typeof EnvironmentArnSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceARN: type(EnvironmentArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Cloud9 development environment to get the tags for.',
    ),
  ),
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  ResourceARN: type(EnvironmentArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Cloud9 development environment to add tags to.',
    ),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe(
      'The list of tags to add to the given Cloud9 development environment.',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const ConcurrentAccessExceptionSchema = type('unknown')

export type ConcurrentAccessException = typeof ConcurrentAccessExceptionSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceARN: type(EnvironmentArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Cloud9 development environment to remove tags from.',
    ),
  ),
  TagKeys: type(TagKeyListSchema).and(
    type('unknown').describe(
      'The tag names of the tags to remove from the given Cloud9 development environment.',
    ),
  ),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateEnvironmentResultSchema = type({})

export type UpdateEnvironmentResult = typeof UpdateEnvironmentResultSchema.infer

export const ManagedCredentialsActionSchema = type("'ENABLE' | 'DISABLE'")

export type ManagedCredentialsAction = typeof ManagedCredentialsActionSchema.infer

export const UpdateEnvironmentRequestSchema = type({
  environmentId: type(EnvironmentIdSchema).and(
    type('unknown').describe('The ID of the environment to change settings.'),
  ),
  'name?': type(EnvironmentNameSchema).and(
    type('unknown').describe('A replacement name for the environment.'),
  ),
  'description?': type(EnvironmentDescriptionSchema).and(
    type('unknown').describe('Any new or replacement description for the environment.'),
  ),
  'managedCredentialsAction?': type(ManagedCredentialsActionSchema).and(
    type('unknown').describe(
      "<p>Allows the environment owner to turn on or turn off the Amazon Web Services managed temporary credentials for an Cloud9 environment by using one of the following values:</p> <ul> <li> <p> <code>ENABLE</code> </p> </li> <li> <p> <code>DISABLE</code> </p> </li> </ul> <note> <p>Only the environment owner can change the status of managed temporary credentials. An <code>AccessDeniedException</code> is thrown if an attempt to turn on or turn off managed temporary credentials is made by an account that's not the environment owner.</p> </note>",
    ),
  ),
})

export type UpdateEnvironmentRequest = typeof UpdateEnvironmentRequestSchema.infer

export const UpdateEnvironmentMembershipResultSchema = type({
  'membership?': type(EnvironmentMemberSchema).and(
    type('unknown').describe(
      'Information about the environment member whose settings were changed.',
    ),
  ),
})

export type UpdateEnvironmentMembershipResult = typeof UpdateEnvironmentMembershipResultSchema.infer

export const UpdateEnvironmentMembershipRequestSchema = type({
  environmentId: type(EnvironmentIdSchema).and(
    type('unknown').describe(
      'The ID of the environment for the environment member whose settings you want to change.',
    ),
  ),
  userArn: type(UserArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the environment member whose settings you want to change.',
    ),
  ),
  permissions: type(MemberPermissionsSchema).and(
    type('unknown').describe(
      '<p>The replacement type of environment member permissions you want to associate with this environment member. Available values include:</p> <ul> <li> <p> <code>read-only</code>: Has read-only access to the environment.</p> </li> <li> <p> <code>read-write</code>: Has read-write access to the environment.</p> </li> </ul>',
    ),
  ),
})

export type UpdateEnvironmentMembershipRequest =
  typeof UpdateEnvironmentMembershipRequestSchema.infer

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

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentEC2Handler =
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
        'x-amz-target': "'AWSCloud9WorkspaceManagementService.CreateEnvironmentEC2'",
      })['~standard'],
    },
    json: { '~standard': CreateEnvironmentEC2RequestSchema['~standard'] },
    response: { '~standard': CreateEnvironmentEC2ResultSchema['~standard'] },
  })

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentMembershipHandler =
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
        'x-amz-target': "'AWSCloud9WorkspaceManagementService.CreateEnvironmentMembership'",
      })['~standard'],
    },
    json: { '~standard': CreateEnvironmentMembershipRequestSchema['~standard'] },
    response: { '~standard': CreateEnvironmentMembershipResultSchema['~standard'] },
  })

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironmentHandler =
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
        'x-amz-target': "'AWSCloud9WorkspaceManagementService.DeleteEnvironment'",
      })['~standard'],
    },
    json: { '~standard': DeleteEnvironmentRequestSchema['~standard'] },
    response: { '~standard': DeleteEnvironmentResultSchema['~standard'] },
  })

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironmentMembershipHandler =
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
        'x-amz-target': "'AWSCloud9WorkspaceManagementService.DeleteEnvironmentMembership'",
      })['~standard'],
    },
    json: { '~standard': DeleteEnvironmentMembershipRequestSchema['~standard'] },
    response: { '~standard': DeleteEnvironmentMembershipResultSchema['~standard'] },
  })

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentMembershipsHandler =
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
        'x-amz-target': "'AWSCloud9WorkspaceManagementService.DescribeEnvironmentMemberships'",
      })['~standard'],
    },
    json: { '~standard': DescribeEnvironmentMembershipsRequestSchema['~standard'] },
    response: { '~standard': DescribeEnvironmentMembershipsResultSchema['~standard'] },
  })

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentStatusHandler =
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
        'x-amz-target': "'AWSCloud9WorkspaceManagementService.DescribeEnvironmentStatus'",
      })['~standard'],
    },
    json: { '~standard': DescribeEnvironmentStatusRequestSchema['~standard'] },
    response: { '~standard': DescribeEnvironmentStatusResultSchema['~standard'] },
  })

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentsHandler =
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
        'x-amz-target': "'AWSCloud9WorkspaceManagementService.DescribeEnvironments'",
      })['~standard'],
    },
    json: { '~standard': DescribeEnvironmentsRequestSchema['~standard'] },
    response: { '~standard': DescribeEnvironmentsResultSchema['~standard'] },
  })

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceListEnvironmentsHandler =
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
        'x-amz-target': "'AWSCloud9WorkspaceManagementService.ListEnvironments'",
      })['~standard'],
    },
    json: { '~standard': ListEnvironmentsRequestSchema['~standard'] },
    response: { '~standard': ListEnvironmentsResultSchema['~standard'] },
  })

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceListTagsForResourceHandler =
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
        'x-amz-target': "'AWSCloud9WorkspaceManagementService.ListTagsForResource'",
      })['~standard'],
    },
    json: { '~standard': ListTagsForResourceRequestSchema['~standard'] },
    response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceTagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCloud9WorkspaceManagementService.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceUntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCloud9WorkspaceManagementService.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironmentHandler =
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
        'x-amz-target': "'AWSCloud9WorkspaceManagementService.UpdateEnvironment'",
      })['~standard'],
    },
    json: { '~standard': UpdateEnvironmentRequestSchema['~standard'] },
    response: { '~standard': UpdateEnvironmentResultSchema['~standard'] },
  })

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironmentMembershipHandler =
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
        'x-amz-target': "'AWSCloud9WorkspaceManagementService.UpdateEnvironmentMembership'",
      })['~standard'],
    },
    json: { '~standard': UpdateEnvironmentMembershipRequestSchema['~standard'] },
    response: { '~standard': UpdateEnvironmentMembershipResultSchema['~standard'] },
  })
