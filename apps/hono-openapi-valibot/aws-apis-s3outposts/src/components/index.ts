import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const EndpointArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):s3-outposts:[a-z\-0-9]*:[0-9]{12}:outpost\/(op-[a-f0-9]{17}|ec2)\/endpoint\/[a-zA-Z0-9]{19}$/,
    ),
  ),
  v.metadata({ ref: 'EndpointArn' }),
)

export type EndpointArn = v.InferOutput<typeof EndpointArnSchema>

export const CreateEndpointResultSchema = v.pipe(
  v.partial(
    v.object({
      EndpointArn: v.intersect([
        EndpointArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the endpoint.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateEndpointResult' }),
)

export type CreateEndpointResult = v.InferOutput<typeof CreateEndpointResultSchema>

export const InternalServerExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServerException' }),
)

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const ValidationExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ValidationException' }))

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const AccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccessDeniedException' }),
)

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ConflictExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ConflictException' }))

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const ThrottlingExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ThrottlingException' }))

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const OutpostOfflineExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OutpostOfflineException' }),
)

export type OutpostOfflineException = v.InferOutput<typeof OutpostOfflineExceptionSchema>

export const OutpostIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(op-[a-f0-9]{17}|\d{12}|ec2)$/)),
  v.metadata({ ref: 'OutpostId' }),
)

export type OutpostId = v.InferOutput<typeof OutpostIdSchema>

export const CidrBlockSchema = v.pipe(v.string(), v.metadata({ ref: 'CidrBlock' }))

export type CidrBlock = v.InferOutput<typeof CidrBlockSchema>

export const EndpointStatusSchema = v.pipe(
  v.picklist(['Pending', 'Available', 'Deleting', 'Create_Failed', 'Delete_Failed']),
  v.metadata({ ref: 'EndpointStatus' }),
)

export type EndpointStatus = v.InferOutput<typeof EndpointStatusSchema>

export const CreationTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'CreationTime' }),
)

export type CreationTime = v.InferOutput<typeof CreationTimeSchema>

export const NetworkInterfaceIdSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'NetworkInterfaceId' }),
)

export type NetworkInterfaceId = v.InferOutput<typeof NetworkInterfaceIdSchema>

export const NetworkInterfaceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        NetworkInterfaceId: v.intersect([
          NetworkInterfaceIdSchema,
          v.pipe(v.any(), v.description('The ID for the network interface.')),
        ]),
      }),
    ),
    v.description('The container for the network interface.'),
  ),
  v.metadata({ ref: 'NetworkInterface' }),
)

export type NetworkInterface = v.InferOutput<typeof NetworkInterfaceSchema>

export const NetworkInterfacesSchema = v.pipe(
  v.array(NetworkInterfaceSchema),
  v.metadata({ ref: 'NetworkInterfaces' }),
)

export type NetworkInterfaces = v.InferOutput<typeof NetworkInterfacesSchema>

export const VpcIdSchema = v.pipe(v.string(), v.metadata({ ref: 'VpcId' }))

export type VpcId = v.InferOutput<typeof VpcIdSchema>

export const SubnetIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^subnet-([0-9a-f]{8}|[0-9a-f]{17})$/)),
  v.metadata({ ref: 'SubnetId' }),
)

export type SubnetId = v.InferOutput<typeof SubnetIdSchema>

export const SecurityGroupIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^sg-([0-9a-f]{8}|[0-9a-f]{17})$/)),
  v.metadata({ ref: 'SecurityGroupId' }),
)

export type SecurityGroupId = v.InferOutput<typeof SecurityGroupIdSchema>

export const EndpointAccessTypeSchema = v.pipe(
  v.picklist(['Private', 'CustomerOwnedIp']),
  v.metadata({ ref: 'EndpointAccessType' }),
)

export type EndpointAccessType = v.InferOutput<typeof EndpointAccessTypeSchema>

export const CustomerOwnedIpv4PoolSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^ipv4pool-coip-([0-9a-f]{17})$/)),
  v.metadata({ ref: 'CustomerOwnedIpv4Pool' }),
)

export type CustomerOwnedIpv4Pool = v.InferOutput<typeof CustomerOwnedIpv4PoolSchema>

export const ErrorCodeSchema = v.pipe(v.string(), v.metadata({ ref: 'ErrorCode' }))

export type ErrorCode = v.InferOutput<typeof ErrorCodeSchema>

export const MessageSchema = v.pipe(v.string(), v.metadata({ ref: 'Message' }))

export type Message = v.InferOutput<typeof MessageSchema>

export const FailedReasonSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ErrorCode: v.intersect([
          ErrorCodeSchema,
          v.pipe(
            v.any(),
            v.description('The failure code, if any, for a create or delete endpoint operation.'),
          ),
        ]),
        Message: v.intersect([
          MessageSchema,
          v.pipe(
            v.any(),
            v.description(
              'Additional error details describing the endpoint failure and recommended action.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The failure reason, if any, for a create or delete endpoint operation.'),
  ),
  v.metadata({ ref: 'FailedReason' }),
)

export type FailedReason = v.InferOutput<typeof FailedReasonSchema>

export const EndpointSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EndpointArn: v.intersect([
          EndpointArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the endpoint.')),
        ]),
        OutpostsId: v.intersect([
          OutpostIdSchema,
          v.pipe(v.any(), v.description('The ID of the Outposts.')),
        ]),
        CidrBlock: v.intersect([
          CidrBlockSchema,
          v.pipe(v.any(), v.description('The VPC CIDR committed by this endpoint.')),
        ]),
        Status: v.intersect([
          EndpointStatusSchema,
          v.pipe(v.any(), v.description('The status of the endpoint.')),
        ]),
        CreationTime: v.intersect([
          CreationTimeSchema,
          v.pipe(v.any(), v.description('The time the endpoint was created.')),
        ]),
        NetworkInterfaces: v.intersect([
          NetworkInterfacesSchema,
          v.pipe(v.any(), v.description('The network interface of the endpoint.')),
        ]),
        VpcId: v.intersect([
          VpcIdSchema,
          v.pipe(v.any(), v.description('The ID of the VPC used for the endpoint.')),
        ]),
        SubnetId: v.intersect([
          SubnetIdSchema,
          v.pipe(v.any(), v.description('The ID of the subnet used for the endpoint.')),
        ]),
        SecurityGroupId: v.intersect([
          SecurityGroupIdSchema,
          v.pipe(v.any(), v.description('The ID of the security group used for the endpoint.')),
        ]),
        AccessType: v.intersect([
          EndpointAccessTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of connectivity used to access the Amazon S3 on Outposts endpoint.',
            ),
          ),
        ]),
        CustomerOwnedIpv4Pool: v.intersect([
          CustomerOwnedIpv4PoolSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the customer-owned IPv4 address pool used for the endpoint.'),
          ),
        ]),
        FailedReason: v.intersect([
          FailedReasonSchema,
          v.pipe(
            v.any(),
            v.description('The failure reason, if any, for a create or delete endpoint operation.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Amazon S3 on Outposts Access Points simplify managing data access at scale for shared datasets in S3 on Outposts. S3 on Outposts uses endpoints to connect to Outposts buckets so that you can perform actions within your virtual private cloud (VPC). For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/WorkingWithS3Outposts.html"> Accessing S3 on Outposts using VPC-only access points</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
    ),
  ),
  v.metadata({ ref: 'Endpoint' }),
)

export type Endpoint = v.InferOutput<typeof EndpointSchema>

export const EndpointsSchema = v.pipe(v.array(EndpointSchema), v.metadata({ ref: 'Endpoints' }))

export type Endpoints = v.InferOutput<typeof EndpointsSchema>

export const NextTokenSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[A-Za-z0-9\+\:\/\=\?\#-_]+$/),
    v.minCodePoints(1),
    v.maxCodePoints(1024),
  ),
  v.metadata({ ref: 'NextToken' }),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListEndpointsResultSchema = v.pipe(
  v.partial(
    v.object({
      Endpoints: v.intersect([
        EndpointsSchema,
        v.pipe(
          v.any(),
          v.description('The list of endpoints associated with the specified Outpost.'),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the number of endpoints associated with the specified Outpost exceeds <code>MaxResults</code>, you can include this value in subsequent calls to this operation to retrieve more results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListEndpointsResult' }),
)

export type ListEndpointsResult = v.InferOutput<typeof ListEndpointsResultSchema>

export const OutpostArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):outposts:[a-z\-0-9]*:[0-9]{12}:outpost\/(op-[a-f0-9]{17}|ec2)$/,
    ),
  ),
  v.metadata({ ref: 'OutpostArn' }),
)

export type OutpostArn = v.InferOutput<typeof OutpostArnSchema>

export const AwsAccountIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d{12}$/)),
  v.metadata({ ref: 'AwsAccountId' }),
)

export type AwsAccountId = v.InferOutput<typeof AwsAccountIdSchema>

export const CapacityInBytesSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'CapacityInBytes' }),
)

export type CapacityInBytes = v.InferOutput<typeof CapacityInBytesSchema>

export const OutpostSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OutpostArn: v.intersect([
          OutpostArnSchema,
          v.pipe(
            v.any(),
            v.description('Specifies the unique Amazon Resource Name (ARN) for the outpost.'),
          ),
        ]),
        OutpostId: v.intersect([
          OutpostIdSchema,
          v.pipe(v.any(), v.description('Specifies the unique identifier for the outpost.')),
        ]),
        OwnerId: v.intersect([
          AwsAccountIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'Returns the Amazon Web Services account ID of the outpost owner. Useful for comparing owned versus shared outposts.',
            ),
          ),
        ]),
        CapacityInBytes: v.intersect([
          CapacityInBytesSchema,
          v.pipe(v.any(), v.description('The Amazon S3 capacity of the outpost in bytes.')),
        ]),
      }),
    ),
    v.description('Contains the details for the Outpost object.'),
  ),
  v.metadata({ ref: 'Outpost' }),
)

export type Outpost = v.InferOutput<typeof OutpostSchema>

export const OutpostsSchema = v.pipe(v.array(OutpostSchema), v.metadata({ ref: 'Outposts' }))

export type Outposts = v.InferOutput<typeof OutpostsSchema>

export const ListOutpostsWithS3ResultSchema = v.pipe(
  v.partial(
    v.object({
      Outposts: v.intersect([
        OutpostsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Returns the list of Outposts that have the following characteristics:</p> <ul> <li> <p>outposts that have S3 provisioned</p> </li> <li> <p>outposts that are <code>Active</code> (not pending any provisioning nor decommissioned)</p> </li> <li> <p>outposts to which the the calling Amazon Web Services account has access</p> </li> </ul>',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns a token that you can use to call <code>ListOutpostsWithS3</code> again and receive additional results, if there are any.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListOutpostsWithS3Result' }),
)

export type ListOutpostsWithS3Result = v.InferOutput<typeof ListOutpostsWithS3ResultSchema>

export const ListSharedEndpointsResultSchema = v.pipe(
  v.partial(
    v.object({
      Endpoints: v.intersect([
        EndpointsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of endpoints associated with the specified Outpost that have been shared by Amazon Web Services Resource Access Manager (RAM).',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the number of endpoints associated with the specified Outpost exceeds <code>MaxResults</code>, you can include this value in subsequent calls to this operation to retrieve more results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListSharedEndpointsResult' }),
)

export type ListSharedEndpointsResult = v.InferOutput<typeof ListSharedEndpointsResultSchema>

export const CreateEndpointRequestSchema = v.pipe(
  v.object({
    OutpostId: v.intersect([
      OutpostIdSchema,
      v.pipe(v.any(), v.description('The ID of the Outposts. ')),
    ]),
    SubnetId: v.intersect([
      SubnetIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the subnet in the selected VPC. The endpoint subnet must belong to the Outpost that has Amazon S3 on Outposts provisioned.',
        ),
      ),
    ]),
    SecurityGroupId: v.intersect([
      SecurityGroupIdSchema,
      v.pipe(v.any(), v.description('The ID of the security group to use with the endpoint.')),
    ]),
    AccessType: v.optional(
      v.intersect([
        EndpointAccessTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of access for the network connectivity for the Amazon S3 on Outposts endpoint. To use the Amazon Web Services VPC, choose <code>Private</code>. To use the endpoint with an on-premises network, choose <code>CustomerOwnedIp</code>. If you choose <code>CustomerOwnedIp</code>, you must also provide the customer-owned IP address pool (CoIP pool).</p> <note> <p> <code>Private</code> is the default access type value.</p> </note>',
          ),
        ),
      ]),
    ),
    CustomerOwnedIpv4Pool: v.optional(
      v.intersect([
        CustomerOwnedIpv4PoolSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the customer-owned IPv4 address pool (CoIP pool) for the endpoint. IP addresses are allocated from this pool for the endpoint.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateEndpointRequest' }),
)

export type CreateEndpointRequest = v.InferOutput<typeof CreateEndpointRequestSchema>

export const EndpointIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{19}$/)),
  v.metadata({ ref: 'EndpointId' }),
)

export type EndpointId = v.InferOutput<typeof EndpointIdSchema>

export const DeleteEndpointRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteEndpointRequest' }),
)

export type DeleteEndpointRequest = v.InferOutput<typeof DeleteEndpointRequestSchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListEndpointsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListEndpointsRequest' }),
)

export type ListEndpointsRequest = v.InferOutput<typeof ListEndpointsRequestSchema>

export const ListOutpostsWithS3RequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListOutpostsWithS3Request' }),
)

export type ListOutpostsWithS3Request = v.InferOutput<typeof ListOutpostsWithS3RequestSchema>

export const ListSharedEndpointsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListSharedEndpointsRequest' }),
)

export type ListSharedEndpointsRequest = v.InferOutput<typeof ListSharedEndpointsRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
