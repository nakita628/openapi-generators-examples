import { t, type UnwrapSchema } from 'elysia'

export const S3outpostsModel = {
  CreateEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateEndpointBody: t.Object({
    OutpostId: t.String({
      pattern: '^(op-[a-f0-9]{17}|\\d{12}|ec2)$',
      description: 'The ID of the Outposts. ',
    }),
    SubnetId: t.String({
      pattern: '^subnet-([0-9a-f]{8}|[0-9a-f]{17})$',
      description:
        'The ID of the subnet in the selected VPC. The endpoint subnet must belong to the Outpost that has Amazon S3 on Outposts provisioned.',
    }),
    SecurityGroupId: t.String({
      pattern: '^sg-([0-9a-f]{8}|[0-9a-f]{17})$',
      description: 'The ID of the security group to use with the endpoint.',
    }),
    AccessType: t.Optional(
      t.UnionEnum(['Private', 'CustomerOwnedIp'], {
        description:
          '<p>The type of access for the network connectivity for the Amazon S3 on Outposts endpoint. To use the Amazon Web Services VPC, choose <code>Private</code>. To use the endpoint with an on-premises network, choose <code>CustomerOwnedIp</code>. If you choose <code>CustomerOwnedIp</code>, you must also provide the customer-owned IP address pool (CoIP pool).</p> <note> <p> <code>Private</code> is the default access type value.</p> </note>',
        default: undefined,
      }),
    ),
    CustomerOwnedIpv4Pool: t.Optional(
      t.String({
        pattern: '^ipv4pool-coip-([0-9a-f]{17})$',
        description:
          'The ID of the customer-owned IPv4 address pool (CoIP pool) for the endpoint. IP addresses are allocated from this pool for the endpoint.',
      }),
    ),
  }),
  DeleteEndpointQuery: t.Object({
    endpointId: t.String({ pattern: '^[a-zA-Z0-9]{19}$' }),
    outpostId: t.String({ pattern: '^(op-[a-f0-9]{17}|\\d{12}|ec2)$' }),
  }),
  DeleteEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListEndpointsQuery: t.Object({
    nextToken: t.Optional(
      t.String({ pattern: '^[A-Za-z0-9\\+\\:\\/\\=\\?\\#-_]+$', minLength: 1, maxLength: 1024 }),
    ),
    maxResults: t.Optional(t.Integer({ minimum: 0, maximum: 100 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListEndpointsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListOutpostsWithS3Query: t.Object({
    nextToken: t.Optional(
      t.String({ pattern: '^[A-Za-z0-9\\+\\:\\/\\=\\?\\#-_]+$', minLength: 1, maxLength: 1024 }),
    ),
    maxResults: t.Optional(t.Integer({ minimum: 0, maximum: 100 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListOutpostsWithS3Headers: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListSharedEndpointsQuery: t.Object({
    nextToken: t.Optional(
      t.String({ pattern: '^[A-Za-z0-9\\+\\:\\/\\=\\?\\#-_]+$', minLength: 1, maxLength: 1024 }),
    ),
    maxResults: t.Optional(t.Integer({ minimum: 0, maximum: 100 })),
    outpostId: t.String({ pattern: '^(op-[a-f0-9]{17}|\\d{12}|ec2)$' }),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListSharedEndpointsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type S3outpostsModel = {
  [k in keyof typeof S3outpostsModel]: UnwrapSchema<(typeof S3outpostsModel)[k]>
}
