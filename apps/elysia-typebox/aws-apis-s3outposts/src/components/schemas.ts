import { t } from 'elysia'

export const EndpointArnSchema = t.String({
  pattern:
    '^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):s3-outposts:[a-z\\-0-9]*:[0-9]{12}:outpost/(op-[a-f0-9]{17}|ec2)/endpoint/[a-zA-Z0-9]{19}$',
})

export const CreateEndpointResultSchema = t.Object({
  EndpointArn: t.Optional(t.Intersect([EndpointArnSchema, t.Unknown()])),
})

export const InternalServerExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const OutpostOfflineExceptionSchema = t.Unknown()

export const OutpostIdSchema = t.String({ pattern: '^(op-[a-f0-9]{17}|\\d{12}|ec2)$' })

export const CidrBlockSchema = t.String()

export const EndpointStatusSchema = t.UnionEnum(
  ['Pending', 'Available', 'Deleting', 'Create_Failed', 'Delete_Failed'],
  { default: undefined },
)

export const CreationTimeSchema = t.Date()

export const NetworkInterfaceIdSchema = t.String()

export const NetworkInterfaceSchema = t.Object(
  { NetworkInterfaceId: t.Optional(t.Intersect([NetworkInterfaceIdSchema, t.Unknown()])) },
  { description: 'The container for the network interface.' },
)

export const NetworkInterfacesSchema = t.Array(NetworkInterfaceSchema)

export const VpcIdSchema = t.String()

export const SubnetIdSchema = t.String({ pattern: '^subnet-([0-9a-f]{8}|[0-9a-f]{17})$' })

export const SecurityGroupIdSchema = t.String({ pattern: '^sg-([0-9a-f]{8}|[0-9a-f]{17})$' })

export const EndpointAccessTypeSchema = t.UnionEnum(['Private', 'CustomerOwnedIp'], {
  default: undefined,
})

export const CustomerOwnedIpv4PoolSchema = t.String({ pattern: '^ipv4pool-coip-([0-9a-f]{17})$' })

export const ErrorCodeSchema = t.String()

export const MessageSchema = t.String()

export const FailedReasonSchema = t.Object(
  {
    ErrorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
  },
  { description: 'The failure reason, if any, for a create or delete endpoint operation.' },
)

export const EndpointSchema = t.Object(
  {
    EndpointArn: t.Optional(t.Intersect([EndpointArnSchema, t.Unknown()])),
    OutpostsId: t.Optional(t.Intersect([OutpostIdSchema, t.Unknown()])),
    CidrBlock: t.Optional(t.Intersect([CidrBlockSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([EndpointStatusSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
    NetworkInterfaces: t.Optional(t.Intersect([NetworkInterfacesSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([VpcIdSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([SubnetIdSchema, t.Unknown()])),
    SecurityGroupId: t.Optional(t.Intersect([SecurityGroupIdSchema, t.Unknown()])),
    AccessType: t.Optional(t.Intersect([EndpointAccessTypeSchema, t.Unknown()])),
    CustomerOwnedIpv4Pool: t.Optional(t.Intersect([CustomerOwnedIpv4PoolSchema, t.Unknown()])),
    FailedReason: t.Optional(t.Intersect([FailedReasonSchema, t.Unknown()])),
  },
  {
    description:
      'Amazon S3 on Outposts Access Points simplify managing data access at scale for shared datasets in S3 on Outposts. S3 on Outposts uses endpoints to connect to Outposts buckets so that you can perform actions within your virtual private cloud (VPC). For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/WorkingWithS3Outposts.html"> Accessing S3 on Outposts using VPC-only access points</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
  },
)

export const EndpointsSchema = t.Array(EndpointSchema)

export const NextTokenSchema = t.String({
  pattern: '^[A-Za-z0-9\\+\\:\\/\\=\\?\\#-_]+$',
  minLength: 1,
  maxLength: 1024,
})

export const ListEndpointsResultSchema = t.Object({
  Endpoints: t.Optional(t.Intersect([EndpointsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const OutpostArnSchema = t.String({
  pattern:
    '^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):outposts:[a-z\\-0-9]*:[0-9]{12}:outpost/(op-[a-f0-9]{17}|ec2)$',
})

export const AwsAccountIdSchema = t.String({ pattern: '^\\d{12}$' })

export const CapacityInBytesSchema = t.Integer({ maximum: 9007199254740991 })

export const OutpostSchema = t.Object(
  {
    OutpostArn: t.Optional(t.Intersect([OutpostArnSchema, t.Unknown()])),
    OutpostId: t.Optional(t.Intersect([OutpostIdSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([AwsAccountIdSchema, t.Unknown()])),
    CapacityInBytes: t.Optional(t.Intersect([CapacityInBytesSchema, t.Unknown()])),
  },
  { description: 'Contains the details for the Outpost object.' },
)

export const OutpostsSchema = t.Array(OutpostSchema)

export const ListOutpostsWithS3ResultSchema = t.Object({
  Outposts: t.Optional(t.Intersect([OutpostsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListSharedEndpointsResultSchema = t.Object({
  Endpoints: t.Optional(t.Intersect([EndpointsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const CreateEndpointRequestSchema = t.Object(
  {
    OutpostId: t.Intersect([OutpostIdSchema, t.Unknown()]),
    SubnetId: t.Intersect([SubnetIdSchema, t.Unknown()]),
    SecurityGroupId: t.Intersect([SecurityGroupIdSchema, t.Unknown()]),
    AccessType: t.Optional(t.Intersect([EndpointAccessTypeSchema, t.Unknown()])),
    CustomerOwnedIpv4Pool: t.Optional(t.Intersect([CustomerOwnedIpv4PoolSchema, t.Unknown()])),
  },
  { title: 'CreateEndpointRequest' },
)

export const EndpointIdSchema = t.String({ pattern: '^[a-zA-Z0-9]{19}$' })

export const DeleteEndpointRequestSchema = t.Object({}, { title: 'DeleteEndpointRequest' })

export const MaxResultsSchema = t.Integer({ minimum: 0, maximum: 100 })

export const ListEndpointsRequestSchema = t.Object({}, { title: 'ListEndpointsRequest' })

export const ListOutpostsWithS3RequestSchema = t.Object({}, { title: 'ListOutpostsWithS3Request' })

export const ListSharedEndpointsRequestSchema = t.Object(
  {},
  { title: 'ListSharedEndpointsRequest' },
)
