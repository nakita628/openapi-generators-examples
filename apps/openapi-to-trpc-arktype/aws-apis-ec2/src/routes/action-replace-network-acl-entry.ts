import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IntegerSchema } from '../components'

const t = initTRPC.create()

export const ActionReplaceNetworkAclEntryRouter = t.router({
  getActionReplaceNetworkAclEntry: t.procedure
    .input(
      type({
        'CidrBlock?': 'string',
        'DryRun?': 'boolean',
        Egress: 'boolean',
        'Icmp?': type({
          'Code?': type(IntegerSchema).and(
            type('unknown').describe(
              'The ICMP code. A value of -1 means all codes for the specified ICMP type.',
            ),
          ),
          'Type?': type(IntegerSchema).and(
            type('unknown').describe('The ICMP type. A value of -1 means all types.'),
          ),
        }).describe('Describes the ICMP type and code.'),
        'Ipv6CidrBlock?': 'string',
        NetworkAclId: 'string',
        'PortRange?': type({
          'From?': type(IntegerSchema).and(
            type('unknown').describe('The first port in the range.'),
          ),
          'To?': type(IntegerSchema).and(type('unknown').describe('The last port in the range.')),
        }).describe('Describes a range of ports.'),
        Protocol: 'string',
        RuleAction: "'allow' | 'deny'",
        RuleNumber: 'number.integer',
        Action: "'ReplaceNetworkAclEntry'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionReplaceNetworkAclEntry: t.procedure
    .input(type({ Action: "'ReplaceNetworkAclEntry'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
