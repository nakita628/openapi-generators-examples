import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const EndpointArnSchema = type('string').and(
  /^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):s3-outposts:[a-z\-0-9]*:[0-9]{12}:outpost\/(op-[a-f0-9]{17}|ec2)\/endpoint\/[a-zA-Z0-9]{19}$/,
)

export type EndpointArn = typeof EndpointArnSchema.infer

export const CreateEndpointResultSchema = type({
  'EndpointArn?': type(EndpointArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the endpoint.'),
  ),
})

export type CreateEndpointResult = typeof CreateEndpointResultSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const OutpostOfflineExceptionSchema = type('unknown')

export type OutpostOfflineException = typeof OutpostOfflineExceptionSchema.infer

export const OutpostIdSchema = type('string').and(/^(op-[a-f0-9]{17}|\d{12}|ec2)$/)

export type OutpostId = typeof OutpostIdSchema.infer

export const CidrBlockSchema = type('string')

export type CidrBlock = typeof CidrBlockSchema.infer

export const EndpointStatusSchema = type(
  "'Pending' | 'Available' | 'Deleting' | 'Create_Failed' | 'Delete_Failed'",
)

export type EndpointStatus = typeof EndpointStatusSchema.infer

export const CreationTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type CreationTime = typeof CreationTimeSchema.infer

export const NetworkInterfaceIdSchema = type('string')

export type NetworkInterfaceId = typeof NetworkInterfaceIdSchema.infer

export const NetworkInterfaceSchema = type({
  'NetworkInterfaceId?': type(NetworkInterfaceIdSchema).and(
    type('unknown').describe('The ID for the network interface.'),
  ),
}).describe('The container for the network interface.')

export type NetworkInterface = typeof NetworkInterfaceSchema.infer

export const NetworkInterfacesSchema = type(NetworkInterfaceSchema).array()

export type NetworkInterfaces = typeof NetworkInterfacesSchema.infer

export const VpcIdSchema = type('string')

export type VpcId = typeof VpcIdSchema.infer

export const SubnetIdSchema = type('string').and(/^subnet-([0-9a-f]{8}|[0-9a-f]{17})$/)

export type SubnetId = typeof SubnetIdSchema.infer

export const SecurityGroupIdSchema = type('string').and(/^sg-([0-9a-f]{8}|[0-9a-f]{17})$/)

export type SecurityGroupId = typeof SecurityGroupIdSchema.infer

export const EndpointAccessTypeSchema = type("'Private' | 'CustomerOwnedIp'")

export type EndpointAccessType = typeof EndpointAccessTypeSchema.infer

export const CustomerOwnedIpv4PoolSchema = type('string').and(/^ipv4pool-coip-([0-9a-f]{17})$/)

export type CustomerOwnedIpv4Pool = typeof CustomerOwnedIpv4PoolSchema.infer

export const ErrorCodeSchema = type('string')

export type ErrorCode = typeof ErrorCodeSchema.infer

export const MessageSchema = type('string')

export type Message = typeof MessageSchema.infer

export const FailedReasonSchema = type({
  'ErrorCode?': type(ErrorCodeSchema).and(
    type('unknown').describe(
      'The failure code, if any, for a create or delete endpoint operation.',
    ),
  ),
  'Message?': type(MessageSchema).and(
    type('unknown').describe(
      'Additional error details describing the endpoint failure and recommended action.',
    ),
  ),
}).describe('The failure reason, if any, for a create or delete endpoint operation.')

export type FailedReason = typeof FailedReasonSchema.infer

export const EndpointSchema = type({
  'EndpointArn?': type(EndpointArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the endpoint.'),
  ),
  'OutpostsId?': type(OutpostIdSchema).and(type('unknown').describe('The ID of the Outposts.')),
  'CidrBlock?': type(CidrBlockSchema).and(
    type('unknown').describe('The VPC CIDR committed by this endpoint.'),
  ),
  'Status?': type(EndpointStatusSchema).and(
    type('unknown').describe('The status of the endpoint.'),
  ),
  'CreationTime?': type(CreationTimeSchema).and(
    type('unknown').describe('The time the endpoint was created.'),
  ),
  'NetworkInterfaces?': type(NetworkInterfacesSchema).and(
    type('unknown').describe('The network interface of the endpoint.'),
  ),
  'VpcId?': type(VpcIdSchema).and(
    type('unknown').describe('The ID of the VPC used for the endpoint.'),
  ),
  'SubnetId?': type(SubnetIdSchema).and(
    type('unknown').describe('The ID of the subnet used for the endpoint.'),
  ),
  'SecurityGroupId?': type(SecurityGroupIdSchema).and(
    type('unknown').describe('The ID of the security group used for the endpoint.'),
  ),
  'AccessType?': type(EndpointAccessTypeSchema).and(
    type('unknown').describe(
      'The type of connectivity used to access the Amazon S3 on Outposts endpoint.',
    ),
  ),
  'CustomerOwnedIpv4Pool?': type(CustomerOwnedIpv4PoolSchema).and(
    type('unknown').describe(
      'The ID of the customer-owned IPv4 address pool used for the endpoint.',
    ),
  ),
  'FailedReason?': type(FailedReasonSchema).and(
    type('unknown').describe(
      'The failure reason, if any, for a create or delete endpoint operation.',
    ),
  ),
}).describe(
  'Amazon S3 on Outposts Access Points simplify managing data access at scale for shared datasets in S3 on Outposts. S3 on Outposts uses endpoints to connect to Outposts buckets so that you can perform actions within your virtual private cloud (VPC). For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/WorkingWithS3Outposts.html"> Accessing S3 on Outposts using VPC-only access points</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
)

export type Endpoint = typeof EndpointSchema.infer

export const EndpointsSchema = type(EndpointSchema).array()

export type Endpoints = typeof EndpointsSchema.infer

export const NextTokenSchema = type('string')
  .and(/^[A-Za-z0-9\+\:\/\=\?\#-_]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type NextToken = typeof NextTokenSchema.infer

export const ListEndpointsResultSchema = type({
  'Endpoints?': type(EndpointsSchema).and(
    type('unknown').describe('The list of endpoints associated with the specified Outpost.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the number of endpoints associated with the specified Outpost exceeds <code>MaxResults</code>, you can include this value in subsequent calls to this operation to retrieve more results.',
    ),
  ),
})

export type ListEndpointsResult = typeof ListEndpointsResultSchema.infer

export const OutpostArnSchema = type('string').and(
  /^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):outposts:[a-z\-0-9]*:[0-9]{12}:outpost\/(op-[a-f0-9]{17}|ec2)$/,
)

export type OutpostArn = typeof OutpostArnSchema.infer

export const AwsAccountIdSchema = type('string').and(/^\d{12}$/)

export type AwsAccountId = typeof AwsAccountIdSchema.infer

export const CapacityInBytesSchema = type('number.integer')

export type CapacityInBytes = typeof CapacityInBytesSchema.infer

export const OutpostSchema = type({
  'OutpostArn?': type(OutpostArnSchema).and(
    type('unknown').describe('Specifies the unique Amazon Resource Name (ARN) for the outpost.'),
  ),
  'OutpostId?': type(OutpostIdSchema).and(
    type('unknown').describe('Specifies the unique identifier for the outpost.'),
  ),
  'OwnerId?': type(AwsAccountIdSchema).and(
    type('unknown').describe(
      'Returns the Amazon Web Services account ID of the outpost owner. Useful for comparing owned versus shared outposts.',
    ),
  ),
  'CapacityInBytes?': type(CapacityInBytesSchema).and(
    type('unknown').describe('The Amazon S3 capacity of the outpost in bytes.'),
  ),
}).describe('Contains the details for the Outpost object.')

export type Outpost = typeof OutpostSchema.infer

export const OutpostsSchema = type(OutpostSchema).array()

export type Outposts = typeof OutpostsSchema.infer

export const ListOutpostsWithS3ResultSchema = type({
  'Outposts?': type(OutpostsSchema).and(
    type('unknown').describe(
      '<p>Returns the list of Outposts that have the following characteristics:</p> <ul> <li> <p>outposts that have S3 provisioned</p> </li> <li> <p>outposts that are <code>Active</code> (not pending any provisioning nor decommissioned)</p> </li> <li> <p>outposts to which the the calling Amazon Web Services account has access</p> </li> </ul>',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'Returns a token that you can use to call <code>ListOutpostsWithS3</code> again and receive additional results, if there are any.',
    ),
  ),
})

export type ListOutpostsWithS3Result = typeof ListOutpostsWithS3ResultSchema.infer

export const ListSharedEndpointsResultSchema = type({
  'Endpoints?': type(EndpointsSchema).and(
    type('unknown').describe(
      'The list of endpoints associated with the specified Outpost that have been shared by Amazon Web Services Resource Access Manager (RAM).',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the number of endpoints associated with the specified Outpost exceeds <code>MaxResults</code>, you can include this value in subsequent calls to this operation to retrieve more results.',
    ),
  ),
})

export type ListSharedEndpointsResult = typeof ListSharedEndpointsResultSchema.infer

export const CreateEndpointRequestSchema = type({
  OutpostId: type(OutpostIdSchema).and(type('unknown').describe('The ID of the Outposts. ')),
  SubnetId: type(SubnetIdSchema).and(
    type('unknown').describe(
      'The ID of the subnet in the selected VPC. The endpoint subnet must belong to the Outpost that has Amazon S3 on Outposts provisioned.',
    ),
  ),
  SecurityGroupId: type(SecurityGroupIdSchema).and(
    type('unknown').describe('The ID of the security group to use with the endpoint.'),
  ),
  'AccessType?': type(EndpointAccessTypeSchema).and(
    type('unknown').describe(
      '<p>The type of access for the network connectivity for the Amazon S3 on Outposts endpoint. To use the Amazon Web Services VPC, choose <code>Private</code>. To use the endpoint with an on-premises network, choose <code>CustomerOwnedIp</code>. If you choose <code>CustomerOwnedIp</code>, you must also provide the customer-owned IP address pool (CoIP pool).</p> <note> <p> <code>Private</code> is the default access type value.</p> </note>',
    ),
  ),
  'CustomerOwnedIpv4Pool?': type(CustomerOwnedIpv4PoolSchema).and(
    type('unknown').describe(
      'The ID of the customer-owned IPv4 address pool (CoIP pool) for the endpoint. IP addresses are allocated from this pool for the endpoint.',
    ),
  ),
})

export type CreateEndpointRequest = typeof CreateEndpointRequestSchema.infer

export const EndpointIdSchema = type('string').and(/^[a-zA-Z0-9]{19}$/)

export type EndpointId = typeof EndpointIdSchema.infer

export const DeleteEndpointRequestSchema = type({})

export type DeleteEndpointRequest = typeof DeleteEndpointRequestSchema.infer

export const MaxResultsSchema = type('number.integer >= 0 & number.integer <= 100')

export type MaxResults = typeof MaxResultsSchema.infer

export const ListEndpointsRequestSchema = type({})

export type ListEndpointsRequest = typeof ListEndpointsRequestSchema.infer

export const ListOutpostsWithS3RequestSchema = type({})

export type ListOutpostsWithS3Request = typeof ListOutpostsWithS3RequestSchema.infer

export const ListSharedEndpointsRequestSchema = type({})

export type ListSharedEndpointsRequest = typeof ListSharedEndpointsRequestSchema.infer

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

export const postS3OutpostsCreateEndpointHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      OutpostId: type('string')
        .and(/^(op-[a-f0-9]{17}|\d{12}|ec2)$/)
        .describe('The ID of the Outposts. '),
      SubnetId: type('string')
        .and(/^subnet-([0-9a-f]{8}|[0-9a-f]{17})$/)
        .describe(
          'The ID of the subnet in the selected VPC. The endpoint subnet must belong to the Outpost that has Amazon S3 on Outposts provisioned.',
        ),
      SecurityGroupId: type('string')
        .and(/^sg-([0-9a-f]{8}|[0-9a-f]{17})$/)
        .describe('The ID of the security group to use with the endpoint.'),
      'AccessType?': type("'Private' | 'CustomerOwnedIp'").describe(
        '<p>The type of access for the network connectivity for the Amazon S3 on Outposts endpoint. To use the Amazon Web Services VPC, choose <code>Private</code>. To use the endpoint with an on-premises network, choose <code>CustomerOwnedIp</code>. If you choose <code>CustomerOwnedIp</code>, you must also provide the customer-owned IP address pool (CoIP pool).</p> <note> <p> <code>Private</code> is the default access type value.</p> </note>',
      ),
      'CustomerOwnedIpv4Pool?': type('string')
        .and(/^ipv4pool-coip-([0-9a-f]{17})$/)
        .describe(
          'The ID of the customer-owned IPv4 address pool (CoIP pool) for the endpoint. IP addresses are allocated from this pool for the endpoint.',
        ),
    })['~standard'],
  },
  response: { '~standard': CreateEndpointResultSchema['~standard'] },
})

export const deleteS3OutpostsDeleteEndpointEndpointIdOutpostIdHandler = defineHandler({
  query: {
    '~standard': type({
      endpointId: type('string').and(/^[a-zA-Z0-9]{19}$/),
      outpostId: type('string').and(/^(op-[a-f0-9]{17}|\d{12}|ec2)$/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getS3OutpostsListEndpointsHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9\+\:\/\=\?\#-_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      'MaxResults?': 'string',
      'NextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListEndpointsResultSchema['~standard'] },
})

export const getS3OutpostsListOutpostsWithS3Handler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9\+\:\/\=\?\#-_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      'MaxResults?': 'string',
      'NextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListOutpostsWithS3ResultSchema['~standard'] },
})

export const getS3OutpostsListSharedEndpointsOutpostIdHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9\+\:\/\=\?\#-_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      outpostId: type('string').and(/^(op-[a-f0-9]{17}|\d{12}|ec2)$/),
      'MaxResults?': 'string',
      'NextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListSharedEndpointsResultSchema['~standard'] },
})
