import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BooleanSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyVpcAttributeRouter = t.router({
  getActionModifyVpcAttribute: t.procedure
    .input(
      type({
        'EnableDnsHostnames?': type({
          'Value?': type(BooleanSchema).and(
            type('unknown').describe(
              'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
            ),
          ),
        }).describe('Describes a value for a resource attribute that is a Boolean value.'),
        'EnableDnsSupport?': type({
          'Value?': type(BooleanSchema).and(
            type('unknown').describe(
              'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
            ),
          ),
        }).describe('Describes a value for a resource attribute that is a Boolean value.'),
        VpcId: 'string',
        'EnableNetworkAddressUsageMetrics?': type({
          'Value?': type(BooleanSchema).and(
            type('unknown').describe(
              'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
            ),
          ),
        }).describe('Describes a value for a resource attribute that is a Boolean value.'),
        Action: "'ModifyVpcAttribute'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVpcAttribute: t.procedure
    .input(type({ Action: "'ModifyVpcAttribute'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
