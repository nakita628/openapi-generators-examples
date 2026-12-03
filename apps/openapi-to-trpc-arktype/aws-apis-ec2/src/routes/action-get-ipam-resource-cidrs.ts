import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionGetIpamResourceCidrsRouter = t.router({
  getActionGetIpamResourceCidrs: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer >= 5 & number.integer <= 1000',
        'NextToken?': 'string',
        IpamScopeId: 'string',
        'IpamPoolId?': 'string',
        'ResourceId?': 'string',
        'ResourceType?': "'vpc' | 'subnet' | 'eip' | 'public-ipv4-pool' | 'ipv6-pool'",
        'ResourceTag?': type({
          'Key?': type(StringSchema).and(
            type('unknown').describe(
              'The key of a tag assigned to the resource. Use this filter to find all resources assigned a tag with a specific key, regardless of the tag value.',
            ),
          ),
          'Value?': type(StringSchema).and(type('unknown').describe('The value for the tag.')),
        }).describe('A tag on an IPAM resource.'),
        'ResourceOwner?': 'string',
        Action: "'GetIpamResourceCidrs'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetIpamResourceCidrs: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'GetIpamResourceCidrs'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
