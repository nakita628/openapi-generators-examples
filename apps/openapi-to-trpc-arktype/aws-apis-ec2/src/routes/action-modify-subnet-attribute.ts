import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BooleanSchema } from '../components'

const t = initTRPC.create()

export const ActionModifySubnetAttributeRouter = t.router({
  getActionModifySubnetAttribute: t.procedure
    .input(
      type({
        'AssignIpv6AddressOnCreation?': type({
          'Value?': type(BooleanSchema).and(
            type('unknown').describe(
              'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
            ),
          ),
        }).describe('Describes a value for a resource attribute that is a Boolean value.'),
        'MapPublicIpOnLaunch?': type({
          'Value?': type(BooleanSchema).and(
            type('unknown').describe(
              'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
            ),
          ),
        }).describe('Describes a value for a resource attribute that is a Boolean value.'),
        SubnetId: 'string',
        'MapCustomerOwnedIpOnLaunch?': type({
          'Value?': type(BooleanSchema).and(
            type('unknown').describe(
              'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
            ),
          ),
        }).describe('Describes a value for a resource attribute that is a Boolean value.'),
        'CustomerOwnedIpv4Pool?': 'string',
        'EnableDns64?': type({
          'Value?': type(BooleanSchema).and(
            type('unknown').describe(
              'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
            ),
          ),
        }).describe('Describes a value for a resource attribute that is a Boolean value.'),
        'PrivateDnsHostnameTypeOnLaunch?': "'ip-name' | 'resource-name'",
        'EnableResourceNameDnsARecordOnLaunch?': type({
          'Value?': type(BooleanSchema).and(
            type('unknown').describe(
              'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
            ),
          ),
        }).describe('Describes a value for a resource attribute that is a Boolean value.'),
        'EnableResourceNameDnsAAAARecordOnLaunch?': type({
          'Value?': type(BooleanSchema).and(
            type('unknown').describe(
              'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
            ),
          ),
        }).describe('Describes a value for a resource attribute that is a Boolean value.'),
        'EnableLniAtDeviceIndex?': 'number.integer',
        'DisableLniAtDeviceIndex?': type({
          'Value?': type(BooleanSchema).and(
            type('unknown').describe(
              'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
            ),
          ),
        }).describe('Describes a value for a resource attribute that is a Boolean value.'),
        Action: "'ModifySubnetAttribute'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifySubnetAttribute: t.procedure
    .input(type({ Action: "'ModifySubnetAttribute'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
