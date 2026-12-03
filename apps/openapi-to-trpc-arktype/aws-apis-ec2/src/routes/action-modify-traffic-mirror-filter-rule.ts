import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IntegerSchema, TrafficMirrorFilterRuleFieldSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyTrafficMirrorFilterRuleRouter = t.router({
  getActionModifyTrafficMirrorFilterRule: t.procedure
    .input(
      type({
        TrafficMirrorFilterRuleId: 'string',
        'TrafficDirection?': "'ingress' | 'egress'",
        'RuleNumber?': 'number.integer',
        'RuleAction?': "'accept' | 'reject'",
        'DestinationPortRange?': type({
          'FromPort?': type(IntegerSchema).and(
            type('unknown').describe(
              'The first port in the Traffic Mirror port range. This applies to the TCP and UDP protocols.',
            ),
          ),
          'ToPort?': type(IntegerSchema).and(
            type('unknown').describe(
              'The last port in the Traffic Mirror port range. This applies to the TCP and UDP protocols.',
            ),
          ),
        }).describe('Information about the Traffic Mirror filter rule port range.'),
        'SourcePortRange?': type({
          'FromPort?': type(IntegerSchema).and(
            type('unknown').describe(
              'The first port in the Traffic Mirror port range. This applies to the TCP and UDP protocols.',
            ),
          ),
          'ToPort?': type(IntegerSchema).and(
            type('unknown').describe(
              'The last port in the Traffic Mirror port range. This applies to the TCP and UDP protocols.',
            ),
          ),
        }).describe('Information about the Traffic Mirror filter rule port range.'),
        'Protocol?': 'number.integer',
        'DestinationCidrBlock?': 'string',
        'SourceCidrBlock?': 'string',
        'Description?': 'string',
        'RemoveField?': type(TrafficMirrorFilterRuleFieldSchema).array(),
        'DryRun?': 'boolean',
        Action: "'ModifyTrafficMirrorFilterRule'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyTrafficMirrorFilterRule: t.procedure
    .input(type({ Action: "'ModifyTrafficMirrorFilterRule'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
