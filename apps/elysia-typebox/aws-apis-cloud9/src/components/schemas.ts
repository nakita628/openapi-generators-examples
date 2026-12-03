import { t } from 'elysia'

export const EnvironmentIdSchema = t.String({ pattern: '^[a-zA-Z0-9]{8,32}$' })

export const CreateEnvironmentEC2ResultSchema = t.Object(
  { environmentId: t.Optional(t.Intersect([EnvironmentIdSchema, t.Unknown()])) },
  { example: { environmentId: '8d9967e2f0624182b74e7690ad69ebEX' } },
)

export const EnvironmentNameSchema = t.String({ minLength: 1, maxLength: 60 })

export const EnvironmentDescriptionSchema = t.String({ maxLength: 200 })

export const ClientRequestTokenSchema = t.String({ pattern: '[\\x20-\\x7E]{10,128}' })

export const InstanceTypeSchema = t.String({
  pattern: '^[a-z][1-9][.][a-z0-9]+$',
  minLength: 5,
  maxLength: 20,
})

export const SubnetIdSchema = t.String({
  pattern: '^(subnet-[0-9a-f]{8}|subnet-[0-9a-f]{17})$',
  minLength: 15,
  maxLength: 24,
})

export const ImageIdSchema = t.String({ maxLength: 512 })

export const AutomaticStopTimeMinutesSchema = t.Integer({ minimum: 0, maximum: 20160 })

export const UserArnSchema = t.String({
  pattern:
    '^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):(iam|sts)::\\d+:(root|(user\\/[\\w+=/:,.@-]{1,64}|federated-user\\/[\\w+=/:,.@-]{2,32}|assumed-role\\/[\\w+=:,.@-]{1,64}\\/[\\w+=,.@-]{1,64}))$',
})

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  {
    description:
      'Metadata that is associated with Amazon Web Services resources. In particular, a name-value pair that can be associated with an Cloud9 development environment. There are two types of tags: <i>user tags</i> and <i>system tags</i>. A user tag is created by the user. A system tag is automatically created by Amazon Web Services services. A system tag is prefixed with <code>"aws:"</code> and cannot be modified by the user.',
  },
)

export const TagListSchema = t.Array(TagSchema, { minItems: 0, maxItems: 200 })

export const ConnectionTypeSchema = t.UnionEnum(['CONNECT_SSH', 'CONNECT_SSM'], {
  default: undefined,
})

export const NullableBooleanSchema = t.Boolean()

export const CreateEnvironmentEC2RequestSchema = t.Object(
  {
    name: t.Intersect([EnvironmentNameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([EnvironmentDescriptionSchema, t.Unknown()])),
    clientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    instanceType: t.Intersect([InstanceTypeSchema, t.Unknown()]),
    subnetId: t.Optional(t.Intersect([SubnetIdSchema, t.Unknown()])),
    imageId: t.Optional(t.Intersect([ImageIdSchema, t.Unknown()])),
    automaticStopTimeMinutes: t.Optional(
      t.Intersect([AutomaticStopTimeMinutesSchema, t.Unknown()]),
    ),
    ownerArn: t.Optional(t.Intersect([UserArnSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    connectionType: t.Optional(t.Intersect([ConnectionTypeSchema, t.Unknown()])),
    dryRun: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
  },
  { title: 'CreateEnvironmentEC2Request' },
)

export const BadRequestExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const NotFoundExceptionSchema = t.Unknown()

export const ForbiddenExceptionSchema = t.Unknown()

export const TooManyRequestsExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const InternalServerErrorExceptionSchema = t.Unknown()

export const PermissionsSchema = t.UnionEnum(['owner', 'read-write', 'read-only'], {
  default: undefined,
})

export const StringSchema = t.String()

export const TimestampSchema = t.Date()

export const EnvironmentMemberSchema = t.Object(
  {
    permissions: t.Intersect([PermissionsSchema, t.Unknown()]),
    userId: t.Intersect([StringSchema, t.Unknown()]),
    userArn: t.Intersect([UserArnSchema, t.Unknown()]),
    environmentId: t.Intersect([EnvironmentIdSchema, t.Unknown()]),
    lastAccess: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Information about an environment member for an Cloud9 development environment.' },
)

export const CreateEnvironmentMembershipResultSchema = t.Object(
  { membership: t.Intersect([EnvironmentMemberSchema, t.Unknown()]) },
  {
    example: {
      membership: {
        environmentId: '8d9967e2f0624182b74e7690ad69ebEX',
        permissions: 'read-write',
        userArn: 'arn:aws:iam::123456789012:user/AnotherDemoUser',
        userId: 'AIDAJ3BA6O2FMJWCWXHEX',
      },
    },
  },
)

export const MemberPermissionsSchema = t.UnionEnum(['read-write', 'read-only'], {
  default: undefined,
})

export const CreateEnvironmentMembershipRequestSchema = t.Object(
  {
    environmentId: t.Intersect([EnvironmentIdSchema, t.Unknown()]),
    userArn: t.Intersect([UserArnSchema, t.Unknown()]),
    permissions: t.Intersect([MemberPermissionsSchema, t.Unknown()]),
  },
  { title: 'CreateEnvironmentMembershipRequest' },
)

export const DeleteEnvironmentResultSchema = t.Object({}, { example: {} })

export const DeleteEnvironmentRequestSchema = t.Object(
  { environmentId: t.Intersect([EnvironmentIdSchema, t.Unknown()]) },
  { title: 'DeleteEnvironmentRequest' },
)

export const DeleteEnvironmentMembershipResultSchema = t.Object({}, { example: {} })

export const DeleteEnvironmentMembershipRequestSchema = t.Object(
  {
    environmentId: t.Intersect([EnvironmentIdSchema, t.Unknown()]),
    userArn: t.Intersect([UserArnSchema, t.Unknown()]),
  },
  { title: 'DeleteEnvironmentMembershipRequest' },
)

export const EnvironmentMembersListSchema = t.Array(EnvironmentMemberSchema)

export const DescribeEnvironmentMembershipsResultSchema = t.Object(
  {
    memberships: t.Optional(t.Intersect([EnvironmentMembersListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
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
  },
)

export const PermissionsListSchema = t.Array(PermissionsSchema)

export const MaxResultsSchema = t.Integer({ minimum: 0, maximum: 25 })

export const DescribeEnvironmentMembershipsRequestSchema = t.Object(
  {
    userArn: t.Optional(t.Intersect([UserArnSchema, t.Unknown()])),
    environmentId: t.Optional(t.Intersect([EnvironmentIdSchema, t.Unknown()])),
    permissions: t.Optional(t.Intersect([PermissionsListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'DescribeEnvironmentMembershipsRequest' },
)

export const EnvironmentStatusSchema = t.UnionEnum(
  ['error', 'creating', 'connecting', 'ready', 'stopping', 'stopped', 'deleting'],
  { default: undefined },
)

export const DescribeEnvironmentStatusResultSchema = t.Object(
  {
    status: t.Intersect([EnvironmentStatusSchema, t.Unknown()]),
    message: t.Intersect([StringSchema, t.Unknown()]),
  },
  { example: { message: 'Environment is ready to use', status: 'ready' } },
)

export const DescribeEnvironmentStatusRequestSchema = t.Object(
  { environmentId: t.Intersect([EnvironmentIdSchema, t.Unknown()]) },
  { title: 'DescribeEnvironmentStatusRequest' },
)

export const EnvironmentTypeSchema = t.UnionEnum(['ssh', 'ec2'], { default: undefined })

export const EnvironmentLifecycleStatusSchema = t.UnionEnum(
  ['CREATING', 'CREATED', 'CREATE_FAILED', 'DELETING', 'DELETE_FAILED'],
  { default: undefined },
)

export const EnvironmentLifecycleSchema = t.Object(
  {
    status: t.Optional(t.Intersect([EnvironmentLifecycleStatusSchema, t.Unknown()])),
    reason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    failureResource: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Information about the current creation or deletion lifecycle state of an Cloud9 development environment.',
  },
)

export const ManagedCredentialsStatusSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const EnvironmentSchema = t.Object(
  {
    id: t.Optional(t.Intersect([EnvironmentIdSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([EnvironmentNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([EnvironmentDescriptionSchema, t.Unknown()])),
    type: t.Intersect([EnvironmentTypeSchema, t.Unknown()]),
    connectionType: t.Optional(t.Intersect([ConnectionTypeSchema, t.Unknown()])),
    arn: t.Intersect([StringSchema, t.Unknown()]),
    ownerArn: t.Intersect([StringSchema, t.Unknown()]),
    lifecycle: t.Optional(t.Intersect([EnvironmentLifecycleSchema, t.Unknown()])),
    managedCredentialsStatus: t.Optional(
      t.Intersect([ManagedCredentialsStatusSchema, t.Unknown()]),
    ),
  },
  { description: 'Information about an Cloud9 development environment.' },
)

export const EnvironmentListSchema = t.Array(EnvironmentSchema)

export const DescribeEnvironmentsResultSchema = t.Object(
  { environments: t.Optional(t.Intersect([EnvironmentListSchema, t.Unknown()])) },
  {
    example: {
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
  },
)

export const BoundedEnvironmentIdListSchema = t.Array(EnvironmentIdSchema, {
  minItems: 1,
  maxItems: 25,
})

export const DescribeEnvironmentsRequestSchema = t.Object(
  { environmentIds: t.Intersect([BoundedEnvironmentIdListSchema, t.Unknown()]) },
  { title: 'DescribeEnvironmentsRequest' },
)

export const EnvironmentIdListSchema = t.Array(EnvironmentIdSchema)

export const ListEnvironmentsResultSchema = t.Object(
  {
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    environmentIds: t.Optional(t.Intersect([EnvironmentIdListSchema, t.Unknown()])),
  },
  {
    example: {
      environmentIds: ['349c86d4579e4e7298d500ff57a6b2EX', '45a3da47af0840f2b0c0824f5ee232EX'],
    },
  },
)

export const ListEnvironmentsRequestSchema = t.Object(
  {
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListEnvironmentsRequest' },
)

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const EnvironmentArnSchema = t.String({
  pattern:
    'arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):cloud9:([a-z]{2}-[a-z]+-\\d{1}):[0-9]{12}:environment:[a-zA-Z0-9]{8,32}',
})

export const ListTagsForResourceRequestSchema = t.Object(
  { ResourceARN: t.Intersect([EnvironmentArnSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceRequest' },
)

export const TagResourceResponseSchema = t.Object({})

export const TagResourceRequestSchema = t.Object(
  {
    ResourceARN: t.Intersect([EnvironmentArnSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const ConcurrentAccessExceptionSchema = t.Unknown()

export const UntagResourceResponseSchema = t.Object({})

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 0, maxItems: 200 })

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceARN: t.Intersect([EnvironmentArnSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateEnvironmentResultSchema = t.Object({}, { example: {} })

export const ManagedCredentialsActionSchema = t.UnionEnum(['ENABLE', 'DISABLE'], {
  default: undefined,
})

export const UpdateEnvironmentRequestSchema = t.Object(
  {
    environmentId: t.Intersect([EnvironmentIdSchema, t.Unknown()]),
    name: t.Optional(t.Intersect([EnvironmentNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([EnvironmentDescriptionSchema, t.Unknown()])),
    managedCredentialsAction: t.Optional(
      t.Intersect([ManagedCredentialsActionSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateEnvironmentRequest' },
)

export const UpdateEnvironmentMembershipResultSchema = t.Object(
  { membership: t.Optional(t.Intersect([EnvironmentMemberSchema, t.Unknown()])) },
  {
    example: {
      membership: {
        environmentId: '8d9967e2f0624182b74e7690ad69eb31',
        permissions: 'read-only',
        userArn: 'arn:aws:iam::123456789012:user/AnotherDemoUser',
        userId: 'AIDAJ3BA6O2FMJWCWXHEX',
      },
    },
  },
)

export const UpdateEnvironmentMembershipRequestSchema = t.Object(
  {
    environmentId: t.Intersect([EnvironmentIdSchema, t.Unknown()]),
    userArn: t.Intersect([UserArnSchema, t.Unknown()]),
    permissions: t.Intersect([MemberPermissionsSchema, t.Unknown()]),
  },
  { title: 'UpdateEnvironmentMembershipRequest' },
)
