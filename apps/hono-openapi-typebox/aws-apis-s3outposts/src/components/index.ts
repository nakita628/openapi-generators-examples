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

export const EndpointArnSchema = Type.String({
  ref: 'EndpointArn',
  pattern:
    '^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):s3-outposts:[a-z\\-0-9]*:[0-9]{12}:outpost/(op-[a-f0-9]{17}|ec2)/endpoint/[a-zA-Z0-9]{19}$',
})

export type EndpointArn = Static<typeof EndpointArnSchema>

export const CreateEndpointResultSchema = Type.Object(
  {
    EndpointArn: Type.Optional(
      Type.Intersect([
        EndpointArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the endpoint.' }),
      ]),
    ),
  },
  { ref: 'CreateEndpointResult' },
)

export type CreateEndpointResult = Static<typeof CreateEndpointResultSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const OutpostOfflineExceptionSchema = Type.Any({ ref: 'OutpostOfflineException' })

export type OutpostOfflineException = Static<typeof OutpostOfflineExceptionSchema>

export const OutpostIdSchema = Type.String({
  ref: 'OutpostId',
  pattern: '^(op-[a-f0-9]{17}|\\d{12}|ec2)$',
})

export type OutpostId = Static<typeof OutpostIdSchema>

export const CidrBlockSchema = Type.String({ ref: 'CidrBlock' })

export type CidrBlock = Static<typeof CidrBlockSchema>

export const EndpointStatusSchema = Type.Union(
  [
    Type.Literal('Pending'),
    Type.Literal('Available'),
    Type.Literal('Deleting'),
    Type.Literal('Create_Failed'),
    Type.Literal('Delete_Failed'),
  ],
  { ref: 'EndpointStatus' },
)

export type EndpointStatus = Static<typeof EndpointStatusSchema>

export const CreationTimeSchema = Type.String({ ref: 'CreationTime', format: 'date-time' })

export type CreationTime = Static<typeof CreationTimeSchema>

export const NetworkInterfaceIdSchema = Type.String({ ref: 'NetworkInterfaceId' })

export type NetworkInterfaceId = Static<typeof NetworkInterfaceIdSchema>

export const NetworkInterfaceSchema = Type.Object(
  {
    NetworkInterfaceId: Type.Optional(
      Type.Intersect([
        NetworkInterfaceIdSchema,
        Type.Any({ description: 'The ID for the network interface.' }),
      ]),
    ),
  },
  { ref: 'NetworkInterface', description: 'The container for the network interface.' },
)

export type NetworkInterface = Static<typeof NetworkInterfaceSchema>

export const NetworkInterfacesSchema = Type.Array(NetworkInterfaceSchema, {
  ref: 'NetworkInterfaces',
})

export type NetworkInterfaces = Static<typeof NetworkInterfacesSchema>

export const VpcIdSchema = Type.String({ ref: 'VpcId' })

export type VpcId = Static<typeof VpcIdSchema>

export const SubnetIdSchema = Type.String({
  ref: 'SubnetId',
  pattern: '^subnet-([0-9a-f]{8}|[0-9a-f]{17})$',
})

export type SubnetId = Static<typeof SubnetIdSchema>

export const SecurityGroupIdSchema = Type.String({
  ref: 'SecurityGroupId',
  pattern: '^sg-([0-9a-f]{8}|[0-9a-f]{17})$',
})

export type SecurityGroupId = Static<typeof SecurityGroupIdSchema>

export const EndpointAccessTypeSchema = Type.Union(
  [Type.Literal('Private'), Type.Literal('CustomerOwnedIp')],
  { ref: 'EndpointAccessType' },
)

export type EndpointAccessType = Static<typeof EndpointAccessTypeSchema>

export const CustomerOwnedIpv4PoolSchema = Type.String({
  ref: 'CustomerOwnedIpv4Pool',
  pattern: '^ipv4pool-coip-([0-9a-f]{17})$',
})

export type CustomerOwnedIpv4Pool = Static<typeof CustomerOwnedIpv4PoolSchema>

export const ErrorCodeSchema = Type.String({ ref: 'ErrorCode' })

export type ErrorCode = Static<typeof ErrorCodeSchema>

export const MessageSchema = Type.String({ ref: 'Message' })

export type Message = Static<typeof MessageSchema>

export const FailedReasonSchema = Type.Object(
  {
    ErrorCode: Type.Optional(
      Type.Intersect([
        ErrorCodeSchema,
        Type.Any({
          description: 'The failure code, if any, for a create or delete endpoint operation.',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({
          description:
            'Additional error details describing the endpoint failure and recommended action.',
        }),
      ]),
    ),
  },
  {
    ref: 'FailedReason',
    description: 'The failure reason, if any, for a create or delete endpoint operation.',
  },
)

export type FailedReason = Static<typeof FailedReasonSchema>

export const EndpointSchema = Type.Object(
  {
    EndpointArn: Type.Optional(
      Type.Intersect([
        EndpointArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the endpoint.' }),
      ]),
    ),
    OutpostsId: Type.Optional(
      Type.Intersect([OutpostIdSchema, Type.Any({ description: 'The ID of the Outposts.' })]),
    ),
    CidrBlock: Type.Optional(
      Type.Intersect([
        CidrBlockSchema,
        Type.Any({ description: 'The VPC CIDR committed by this endpoint.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        EndpointStatusSchema,
        Type.Any({ description: 'The status of the endpoint.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        CreationTimeSchema,
        Type.Any({ description: 'The time the endpoint was created.' }),
      ]),
    ),
    NetworkInterfaces: Type.Optional(
      Type.Intersect([
        NetworkInterfacesSchema,
        Type.Any({ description: 'The network interface of the endpoint.' }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        VpcIdSchema,
        Type.Any({ description: 'The ID of the VPC used for the endpoint.' }),
      ]),
    ),
    SubnetId: Type.Optional(
      Type.Intersect([
        SubnetIdSchema,
        Type.Any({ description: 'The ID of the subnet used for the endpoint.' }),
      ]),
    ),
    SecurityGroupId: Type.Optional(
      Type.Intersect([
        SecurityGroupIdSchema,
        Type.Any({ description: 'The ID of the security group used for the endpoint.' }),
      ]),
    ),
    AccessType: Type.Optional(
      Type.Intersect([
        EndpointAccessTypeSchema,
        Type.Any({
          description:
            'The type of connectivity used to access the Amazon S3 on Outposts endpoint.',
        }),
      ]),
    ),
    CustomerOwnedIpv4Pool: Type.Optional(
      Type.Intersect([
        CustomerOwnedIpv4PoolSchema,
        Type.Any({
          description: 'The ID of the customer-owned IPv4 address pool used for the endpoint.',
        }),
      ]),
    ),
    FailedReason: Type.Optional(
      Type.Intersect([
        FailedReasonSchema,
        Type.Any({
          description: 'The failure reason, if any, for a create or delete endpoint operation.',
        }),
      ]),
    ),
  },
  {
    ref: 'Endpoint',
    description:
      'Amazon S3 on Outposts Access Points simplify managing data access at scale for shared datasets in S3 on Outposts. S3 on Outposts uses endpoints to connect to Outposts buckets so that you can perform actions within your virtual private cloud (VPC). For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/WorkingWithS3Outposts.html"> Accessing S3 on Outposts using VPC-only access points</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
  },
)

export type Endpoint = Static<typeof EndpointSchema>

export const EndpointsSchema = Type.Array(EndpointSchema, { ref: 'Endpoints' })

export type Endpoints = Static<typeof EndpointsSchema>

export const NextTokenSchema = Type.String({
  ref: 'NextToken',
  pattern: '^[A-Za-z0-9\\+\\:\\/\\=\\?\\#-_]+$',
  minLength: 1,
  maxLength: 1024,
})

export type NextToken = Static<typeof NextTokenSchema>

export const ListEndpointsResultSchema = Type.Object(
  {
    Endpoints: Type.Optional(
      Type.Intersect([
        EndpointsSchema,
        Type.Any({ description: 'The list of endpoints associated with the specified Outpost.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the number of endpoints associated with the specified Outpost exceeds <code>MaxResults</code>, you can include this value in subsequent calls to this operation to retrieve more results.',
        }),
      ]),
    ),
  },
  { ref: 'ListEndpointsResult' },
)

export type ListEndpointsResult = Static<typeof ListEndpointsResultSchema>

export const OutpostArnSchema = Type.String({
  ref: 'OutpostArn',
  pattern:
    '^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):outposts:[a-z\\-0-9]*:[0-9]{12}:outpost/(op-[a-f0-9]{17}|ec2)$',
})

export type OutpostArn = Static<typeof OutpostArnSchema>

export const AwsAccountIdSchema = Type.String({ ref: 'AwsAccountId', pattern: '^\\d{12}$' })

export type AwsAccountId = Static<typeof AwsAccountIdSchema>

export const CapacityInBytesSchema = Type.Integer({ ref: 'CapacityInBytes' })

export type CapacityInBytes = Static<typeof CapacityInBytesSchema>

export const OutpostSchema = Type.Object(
  {
    OutpostArn: Type.Optional(
      Type.Intersect([
        OutpostArnSchema,
        Type.Any({
          description: 'Specifies the unique Amazon Resource Name (ARN) for the outpost.',
        }),
      ]),
    ),
    OutpostId: Type.Optional(
      Type.Intersect([
        OutpostIdSchema,
        Type.Any({ description: 'Specifies the unique identifier for the outpost.' }),
      ]),
    ),
    OwnerId: Type.Optional(
      Type.Intersect([
        AwsAccountIdSchema,
        Type.Any({
          description:
            'Returns the Amazon Web Services account ID of the outpost owner. Useful for comparing owned versus shared outposts.',
        }),
      ]),
    ),
    CapacityInBytes: Type.Optional(
      Type.Intersect([
        CapacityInBytesSchema,
        Type.Any({ description: 'The Amazon S3 capacity of the outpost in bytes.' }),
      ]),
    ),
  },
  { ref: 'Outpost', description: 'Contains the details for the Outpost object.' },
)

export type Outpost = Static<typeof OutpostSchema>

export const OutpostsSchema = Type.Array(OutpostSchema, { ref: 'Outposts' })

export type Outposts = Static<typeof OutpostsSchema>

export const ListOutpostsWithS3ResultSchema = Type.Object(
  {
    Outposts: Type.Optional(
      Type.Intersect([
        OutpostsSchema,
        Type.Any({
          description:
            '<p>Returns the list of Outposts that have the following characteristics:</p> <ul> <li> <p>outposts that have S3 provisioned</p> </li> <li> <p>outposts that are <code>Active</code> (not pending any provisioning nor decommissioned)</p> </li> <li> <p>outposts to which the the calling Amazon Web Services account has access</p> </li> </ul>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Returns a token that you can use to call <code>ListOutpostsWithS3</code> again and receive additional results, if there are any.',
        }),
      ]),
    ),
  },
  { ref: 'ListOutpostsWithS3Result' },
)

export type ListOutpostsWithS3Result = Static<typeof ListOutpostsWithS3ResultSchema>

export const ListSharedEndpointsResultSchema = Type.Object(
  {
    Endpoints: Type.Optional(
      Type.Intersect([
        EndpointsSchema,
        Type.Any({
          description:
            'The list of endpoints associated with the specified Outpost that have been shared by Amazon Web Services Resource Access Manager (RAM).',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the number of endpoints associated with the specified Outpost exceeds <code>MaxResults</code>, you can include this value in subsequent calls to this operation to retrieve more results.',
        }),
      ]),
    ),
  },
  { ref: 'ListSharedEndpointsResult' },
)

export type ListSharedEndpointsResult = Static<typeof ListSharedEndpointsResultSchema>

export const CreateEndpointRequestSchema = Type.Object(
  {
    OutpostId: Type.Intersect([
      OutpostIdSchema,
      Type.Any({ description: 'The ID of the Outposts. ' }),
    ]),
    SubnetId: Type.Intersect([
      SubnetIdSchema,
      Type.Any({
        description:
          'The ID of the subnet in the selected VPC. The endpoint subnet must belong to the Outpost that has Amazon S3 on Outposts provisioned.',
      }),
    ]),
    SecurityGroupId: Type.Intersect([
      SecurityGroupIdSchema,
      Type.Any({ description: 'The ID of the security group to use with the endpoint.' }),
    ]),
    AccessType: Type.Optional(
      Type.Intersect([
        EndpointAccessTypeSchema,
        Type.Any({
          description:
            '<p>The type of access for the network connectivity for the Amazon S3 on Outposts endpoint. To use the Amazon Web Services VPC, choose <code>Private</code>. To use the endpoint with an on-premises network, choose <code>CustomerOwnedIp</code>. If you choose <code>CustomerOwnedIp</code>, you must also provide the customer-owned IP address pool (CoIP pool).</p> <note> <p> <code>Private</code> is the default access type value.</p> </note>',
        }),
      ]),
    ),
    CustomerOwnedIpv4Pool: Type.Optional(
      Type.Intersect([
        CustomerOwnedIpv4PoolSchema,
        Type.Any({
          description:
            'The ID of the customer-owned IPv4 address pool (CoIP pool) for the endpoint. IP addresses are allocated from this pool for the endpoint.',
        }),
      ]),
    ),
  },
  { ref: 'CreateEndpointRequest' },
)

export type CreateEndpointRequest = Static<typeof CreateEndpointRequestSchema>

export const EndpointIdSchema = Type.String({ ref: 'EndpointId', pattern: '^[a-zA-Z0-9]{19}$' })

export type EndpointId = Static<typeof EndpointIdSchema>

export const DeleteEndpointRequestSchema = Type.Object({}, { ref: 'DeleteEndpointRequest' })

export type DeleteEndpointRequest = Static<typeof DeleteEndpointRequestSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 0, maximum: 100 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListEndpointsRequestSchema = Type.Object({}, { ref: 'ListEndpointsRequest' })

export type ListEndpointsRequest = Static<typeof ListEndpointsRequestSchema>

export const ListOutpostsWithS3RequestSchema = Type.Object({}, { ref: 'ListOutpostsWithS3Request' })

export type ListOutpostsWithS3Request = Static<typeof ListOutpostsWithS3RequestSchema>

export const ListSharedEndpointsRequestSchema = Type.Object(
  {},
  { ref: 'ListSharedEndpointsRequest' },
)

export type ListSharedEndpointsRequest = Static<typeof ListSharedEndpointsRequestSchema>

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
