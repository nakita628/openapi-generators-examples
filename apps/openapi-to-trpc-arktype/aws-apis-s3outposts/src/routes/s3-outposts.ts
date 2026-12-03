import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateEndpointResultSchema,
  ListEndpointsResultSchema,
  ListOutpostsWithS3ResultSchema,
  ListSharedEndpointsResultSchema,
} from '../components'

const t = initTRPC.create()

export const S3OutpostsRouter = t.router({
  postS3OutpostsCreateEndpoint: t.procedure
    .input(
      type({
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
      }),
    )
    .output(CreateEndpointResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteS3OutpostsDeleteEndpointEndpointIdOutpostId: t.procedure
    .input(
      type({
        endpointId: type('string').and(/^[a-zA-Z0-9]{19}$/),
        outpostId: type('string').and(/^(op-[a-f0-9]{17}|\d{12}|ec2)$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getS3OutpostsListEndpoints: t.procedure
    .input(
      type({
        'nextToken?': type('string')
          .and(/^[A-Za-z0-9\+\:\/\=\?\#-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'maxResults?': 'number.integer >= 0 & number.integer <= 100',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListEndpointsResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getS3OutpostsListOutpostsWithS3: t.procedure
    .input(
      type({
        'nextToken?': type('string')
          .and(/^[A-Za-z0-9\+\:\/\=\?\#-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'maxResults?': 'number.integer >= 0 & number.integer <= 100',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListOutpostsWithS3ResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getS3OutpostsListSharedEndpointsOutpostId: t.procedure
    .input(
      type({
        'nextToken?': type('string')
          .and(/^[A-Za-z0-9\+\:\/\=\?\#-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'maxResults?': 'number.integer >= 0 & number.integer <= 100',
        outpostId: type('string').and(/^(op-[a-f0-9]{17}|\d{12}|ec2)$/),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListSharedEndpointsResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
