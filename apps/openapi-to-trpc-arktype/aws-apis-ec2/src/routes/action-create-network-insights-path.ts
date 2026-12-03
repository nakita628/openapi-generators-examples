import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IpAddressSchema,
  RequestFilterPortRangeSchema,
  TagSpecificationSchema,
} from '../components'

const t = initTRPC.create()

export const ActionCreateNetworkInsightsPathRouter = t.router({
  getActionCreateNetworkInsightsPath: t.procedure
    .input(
      type({
        'SourceIp?': type('string')
          .and(/^([0-9]{1,3}.){3}[0-9]{1,3}$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters')),
        'DestinationIp?': type('string')
          .and(/^([0-9]{1,3}.){3}[0-9]{1,3}$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters')),
        Source: 'string',
        'Destination?': 'string',
        Protocol: "'tcp' | 'udp'",
        'DestinationPort?': 'number.integer >= 0 & number.integer <= 65535',
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        ClientToken: 'string',
        'FilterAtSource?': type({
          'SourceAddress?': type(IpAddressSchema).and(
            type('unknown').describe('The source IPv4 address.'),
          ),
          'SourcePortRange?': type(RequestFilterPortRangeSchema).and(
            type('unknown').describe('The source port range.'),
          ),
          'DestinationAddress?': type(IpAddressSchema).and(
            type('unknown').describe('The destination IPv4 address.'),
          ),
          'DestinationPortRange?': type(RequestFilterPortRangeSchema).and(
            type('unknown').describe('The destination port range.'),
          ),
        }).describe(
          'Describes a set of filters for a path analysis. Use path filters to scope the analysis when there can be multiple resulting paths.',
        ),
        'FilterAtDestination?': type({
          'SourceAddress?': type(IpAddressSchema).and(
            type('unknown').describe('The source IPv4 address.'),
          ),
          'SourcePortRange?': type(RequestFilterPortRangeSchema).and(
            type('unknown').describe('The source port range.'),
          ),
          'DestinationAddress?': type(IpAddressSchema).and(
            type('unknown').describe('The destination IPv4 address.'),
          ),
          'DestinationPortRange?': type(RequestFilterPortRangeSchema).and(
            type('unknown').describe('The destination port range.'),
          ),
        }).describe(
          'Describes a set of filters for a path analysis. Use path filters to scope the analysis when there can be multiple resulting paths.',
        ),
        Action: "'CreateNetworkInsightsPath'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateNetworkInsightsPath: t.procedure
    .input(type({ Action: "'CreateNetworkInsightsPath'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
