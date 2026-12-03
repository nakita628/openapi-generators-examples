import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const EndpointArnSchema = z
  .string()
  .regex(
    /^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):s3-outposts:[a-z\-0-9]*:[0-9]{12}:outpost\/(op-[a-f0-9]{17}|ec2)\/endpoint\/[a-zA-Z0-9]{19}$/,
  )

export type EndpointArn = z.infer<typeof EndpointArnSchema>

export const CreateEndpointResultSchema = z.object({
  EndpointArn: z
    .intersection(
      EndpointArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the endpoint.' }),
    )
    .exactOptional(),
})

export type CreateEndpointResult = z.infer<typeof CreateEndpointResultSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const OutpostOfflineExceptionSchema = z.any()

export type OutpostOfflineException = z.infer<typeof OutpostOfflineExceptionSchema>

export const OutpostIdSchema = z.string().regex(/^(op-[a-f0-9]{17}|\d{12}|ec2)$/)

export type OutpostId = z.infer<typeof OutpostIdSchema>

export const CidrBlockSchema = z.string()

export type CidrBlock = z.infer<typeof CidrBlockSchema>

export const EndpointStatusSchema = z.enum([
  'Pending',
  'Available',
  'Deleting',
  'Create_Failed',
  'Delete_Failed',
])

export type EndpointStatus = z.infer<typeof EndpointStatusSchema>

export const CreationTimeSchema = z.iso.datetime({ offset: true })

export type CreationTime = z.infer<typeof CreationTimeSchema>

export const NetworkInterfaceIdSchema = z.string()

export type NetworkInterfaceId = z.infer<typeof NetworkInterfaceIdSchema>

export const NetworkInterfaceSchema = z
  .object({
    NetworkInterfaceId: z
      .intersection(
        NetworkInterfaceIdSchema,
        z.any().meta({ description: 'The ID for the network interface.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The container for the network interface.' })

export type NetworkInterface = z.infer<typeof NetworkInterfaceSchema>

export const NetworkInterfacesSchema = z.array(NetworkInterfaceSchema)

export type NetworkInterfaces = z.infer<typeof NetworkInterfacesSchema>

export const VpcIdSchema = z.string()

export type VpcId = z.infer<typeof VpcIdSchema>

export const SubnetIdSchema = z.string().regex(/^subnet-([0-9a-f]{8}|[0-9a-f]{17})$/)

export type SubnetId = z.infer<typeof SubnetIdSchema>

export const SecurityGroupIdSchema = z.string().regex(/^sg-([0-9a-f]{8}|[0-9a-f]{17})$/)

export type SecurityGroupId = z.infer<typeof SecurityGroupIdSchema>

export const EndpointAccessTypeSchema = z.enum(['Private', 'CustomerOwnedIp'])

export type EndpointAccessType = z.infer<typeof EndpointAccessTypeSchema>

export const CustomerOwnedIpv4PoolSchema = z.string().regex(/^ipv4pool-coip-([0-9a-f]{17})$/)

export type CustomerOwnedIpv4Pool = z.infer<typeof CustomerOwnedIpv4PoolSchema>

export const ErrorCodeSchema = z.string()

export type ErrorCode = z.infer<typeof ErrorCodeSchema>

export const MessageSchema = z.string()

export type Message = z.infer<typeof MessageSchema>

export const FailedReasonSchema = z
  .object({
    ErrorCode: z
      .intersection(
        ErrorCodeSchema,
        z
          .any()
          .meta({
            description: 'The failure code, if any, for a create or delete endpoint operation.',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        MessageSchema,
        z
          .any()
          .meta({
            description:
              'Additional error details describing the endpoint failure and recommended action.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The failure reason, if any, for a create or delete endpoint operation.' })

export type FailedReason = z.infer<typeof FailedReasonSchema>

export const EndpointSchema = z
  .object({
    EndpointArn: z
      .intersection(
        EndpointArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the endpoint.' }),
      )
      .exactOptional(),
    OutpostsId: z
      .intersection(OutpostIdSchema, z.any().meta({ description: 'The ID of the Outposts.' }))
      .exactOptional(),
    CidrBlock: z
      .intersection(
        CidrBlockSchema,
        z.any().meta({ description: 'The VPC CIDR committed by this endpoint.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        EndpointStatusSchema,
        z.any().meta({ description: 'The status of the endpoint.' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        CreationTimeSchema,
        z.any().meta({ description: 'The time the endpoint was created.' }),
      )
      .exactOptional(),
    NetworkInterfaces: z
      .intersection(
        NetworkInterfacesSchema,
        z.any().meta({ description: 'The network interface of the endpoint.' }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        VpcIdSchema,
        z.any().meta({ description: 'The ID of the VPC used for the endpoint.' }),
      )
      .exactOptional(),
    SubnetId: z
      .intersection(
        SubnetIdSchema,
        z.any().meta({ description: 'The ID of the subnet used for the endpoint.' }),
      )
      .exactOptional(),
    SecurityGroupId: z
      .intersection(
        SecurityGroupIdSchema,
        z.any().meta({ description: 'The ID of the security group used for the endpoint.' }),
      )
      .exactOptional(),
    AccessType: z
      .intersection(
        EndpointAccessTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of connectivity used to access the Amazon S3 on Outposts endpoint.',
          }),
      )
      .exactOptional(),
    CustomerOwnedIpv4Pool: z
      .intersection(
        CustomerOwnedIpv4PoolSchema,
        z
          .any()
          .meta({
            description: 'The ID of the customer-owned IPv4 address pool used for the endpoint.',
          }),
      )
      .exactOptional(),
    FailedReason: z
      .intersection(
        FailedReasonSchema,
        z
          .any()
          .meta({
            description: 'The failure reason, if any, for a create or delete endpoint operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Amazon S3 on Outposts Access Points simplify managing data access at scale for shared datasets in S3 on Outposts. S3 on Outposts uses endpoints to connect to Outposts buckets so that you can perform actions within your virtual private cloud (VPC). For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/WorkingWithS3Outposts.html"> Accessing S3 on Outposts using VPC-only access points</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
  })

export type Endpoint = z.infer<typeof EndpointSchema>

export const EndpointsSchema = z.array(EndpointSchema)

export type Endpoints = z.infer<typeof EndpointsSchema>

export const NextTokenSchema = z
  .string()
  .regex(/^[A-Za-z0-9\+\:\/\=\?\#-_]+$/)
  .min(1)
  .max(1024)

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListEndpointsResultSchema = z.object({
  Endpoints: z
    .intersection(
      EndpointsSchema,
      z.any().meta({ description: 'The list of endpoints associated with the specified Outpost.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the number of endpoints associated with the specified Outpost exceeds <code>MaxResults</code>, you can include this value in subsequent calls to this operation to retrieve more results.',
        }),
    )
    .exactOptional(),
})

export type ListEndpointsResult = z.infer<typeof ListEndpointsResultSchema>

export const OutpostArnSchema = z
  .string()
  .regex(
    /^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):outposts:[a-z\-0-9]*:[0-9]{12}:outpost\/(op-[a-f0-9]{17}|ec2)$/,
  )

export type OutpostArn = z.infer<typeof OutpostArnSchema>

export const AwsAccountIdSchema = z.string().regex(/^\d{12}$/)

export type AwsAccountId = z.infer<typeof AwsAccountIdSchema>

export const CapacityInBytesSchema = z.int()

export type CapacityInBytes = z.infer<typeof CapacityInBytesSchema>

export const OutpostSchema = z
  .object({
    OutpostArn: z
      .intersection(
        OutpostArnSchema,
        z
          .any()
          .meta({
            description: 'Specifies the unique Amazon Resource Name (ARN) for the outpost.',
          }),
      )
      .exactOptional(),
    OutpostId: z
      .intersection(
        OutpostIdSchema,
        z.any().meta({ description: 'Specifies the unique identifier for the outpost.' }),
      )
      .exactOptional(),
    OwnerId: z
      .intersection(
        AwsAccountIdSchema,
        z
          .any()
          .meta({
            description:
              'Returns the Amazon Web Services account ID of the outpost owner. Useful for comparing owned versus shared outposts.',
          }),
      )
      .exactOptional(),
    CapacityInBytes: z
      .intersection(
        CapacityInBytesSchema,
        z.any().meta({ description: 'The Amazon S3 capacity of the outpost in bytes.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the details for the Outpost object.' })

export type Outpost = z.infer<typeof OutpostSchema>

export const OutpostsSchema = z.array(OutpostSchema)

export type Outposts = z.infer<typeof OutpostsSchema>

export const ListOutpostsWithS3ResultSchema = z.object({
  Outposts: z
    .intersection(
      OutpostsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Returns the list of Outposts that have the following characteristics:</p> <ul> <li> <p>outposts that have S3 provisioned</p> </li> <li> <p>outposts that are <code>Active</code> (not pending any provisioning nor decommissioned)</p> </li> <li> <p>outposts to which the the calling Amazon Web Services account has access</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'Returns a token that you can use to call <code>ListOutpostsWithS3</code> again and receive additional results, if there are any.',
        }),
    )
    .exactOptional(),
})

export type ListOutpostsWithS3Result = z.infer<typeof ListOutpostsWithS3ResultSchema>

export const ListSharedEndpointsResultSchema = z.object({
  Endpoints: z
    .intersection(
      EndpointsSchema,
      z
        .any()
        .meta({
          description:
            'The list of endpoints associated with the specified Outpost that have been shared by Amazon Web Services Resource Access Manager (RAM).',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the number of endpoints associated with the specified Outpost exceeds <code>MaxResults</code>, you can include this value in subsequent calls to this operation to retrieve more results.',
        }),
    )
    .exactOptional(),
})

export type ListSharedEndpointsResult = z.infer<typeof ListSharedEndpointsResultSchema>

export const CreateEndpointRequestSchema = z.object({
  OutpostId: z.intersection(
    OutpostIdSchema,
    z.any().meta({ description: 'The ID of the Outposts. ' }),
  ),
  SubnetId: z.intersection(
    SubnetIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the subnet in the selected VPC. The endpoint subnet must belong to the Outpost that has Amazon S3 on Outposts provisioned.',
      }),
  ),
  SecurityGroupId: z.intersection(
    SecurityGroupIdSchema,
    z.any().meta({ description: 'The ID of the security group to use with the endpoint.' }),
  ),
  AccessType: z
    .intersection(
      EndpointAccessTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of access for the network connectivity for the Amazon S3 on Outposts endpoint. To use the Amazon Web Services VPC, choose <code>Private</code>. To use the endpoint with an on-premises network, choose <code>CustomerOwnedIp</code>. If you choose <code>CustomerOwnedIp</code>, you must also provide the customer-owned IP address pool (CoIP pool).</p> <note> <p> <code>Private</code> is the default access type value.</p> </note>',
        }),
    )
    .exactOptional(),
  CustomerOwnedIpv4Pool: z
    .intersection(
      CustomerOwnedIpv4PoolSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the customer-owned IPv4 address pool (CoIP pool) for the endpoint. IP addresses are allocated from this pool for the endpoint.',
        }),
    )
    .exactOptional(),
})

export type CreateEndpointRequest = z.infer<typeof CreateEndpointRequestSchema>

export const EndpointIdSchema = z.string().regex(/^[a-zA-Z0-9]{19}$/)

export type EndpointId = z.infer<typeof EndpointIdSchema>

export const DeleteEndpointRequestSchema = z.object({})

export type DeleteEndpointRequest = z.infer<typeof DeleteEndpointRequestSchema>

export const MaxResultsSchema = z.int().min(0).max(100)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListEndpointsRequestSchema = z.object({})

export type ListEndpointsRequest = z.infer<typeof ListEndpointsRequestSchema>

export const ListOutpostsWithS3RequestSchema = z.object({})

export type ListOutpostsWithS3Request = z.infer<typeof ListOutpostsWithS3RequestSchema>

export const ListSharedEndpointsRequestSchema = z.object({})

export type ListSharedEndpointsRequest = z.infer<typeof ListSharedEndpointsRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postS3OutpostsCreateEndpointHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    OutpostId: z
      .string()
      .regex(/^(op-[a-f0-9]{17}|\d{12}|ec2)$/)
      .meta({ description: 'The ID of the Outposts. ' }),
    SubnetId: z
      .string()
      .regex(/^subnet-([0-9a-f]{8}|[0-9a-f]{17})$/)
      .meta({
        description:
          'The ID of the subnet in the selected VPC. The endpoint subnet must belong to the Outpost that has Amazon S3 on Outposts provisioned.',
      }),
    SecurityGroupId: z
      .string()
      .regex(/^sg-([0-9a-f]{8}|[0-9a-f]{17})$/)
      .meta({ description: 'The ID of the security group to use with the endpoint.' }),
    AccessType: z
      .enum(['Private', 'CustomerOwnedIp'])
      .meta({
        description:
          '<p>The type of access for the network connectivity for the Amazon S3 on Outposts endpoint. To use the Amazon Web Services VPC, choose <code>Private</code>. To use the endpoint with an on-premises network, choose <code>CustomerOwnedIp</code>. If you choose <code>CustomerOwnedIp</code>, you must also provide the customer-owned IP address pool (CoIP pool).</p> <note> <p> <code>Private</code> is the default access type value.</p> </note>',
      })
      .exactOptional(),
    CustomerOwnedIpv4Pool: z
      .string()
      .regex(/^ipv4pool-coip-([0-9a-f]{17})$/)
      .meta({
        description:
          'The ID of the customer-owned IPv4 address pool (CoIP pool) for the endpoint. IP addresses are allocated from this pool for the endpoint.',
      })
      .exactOptional(),
  }),
  response: CreateEndpointResultSchema,
})

export const deleteS3OutpostsDeleteEndpointEndpointIdOutpostIdHandler = defineHandler({
  query: z.object({
    endpointId: z.string().regex(/^[a-zA-Z0-9]{19}$/),
    outpostId: z.string().regex(/^(op-[a-f0-9]{17}|\d{12}|ec2)$/),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getS3OutpostsListEndpointsHandler = defineHandler({
  query: z.object({
    nextToken: z
      .string()
      .regex(/^[A-Za-z0-9\+\:\/\=\?\#-_]+$/)
      .min(1)
      .max(1024)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(100),
      )
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListEndpointsResultSchema,
})

export const getS3OutpostsListOutpostsWithS3Handler = defineHandler({
  query: z.object({
    nextToken: z
      .string()
      .regex(/^[A-Za-z0-9\+\:\/\=\?\#-_]+$/)
      .min(1)
      .max(1024)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(100),
      )
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListOutpostsWithS3ResultSchema,
})

export const getS3OutpostsListSharedEndpointsOutpostIdHandler = defineHandler({
  query: z.object({
    nextToken: z
      .string()
      .regex(/^[A-Za-z0-9\+\:\/\=\?\#-_]+$/)
      .min(1)
      .max(1024)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(100),
      )
      .exactOptional(),
    outpostId: z.string().regex(/^(op-[a-f0-9]{17}|\d{12}|ec2)$/),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListSharedEndpointsResultSchema,
})
