import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateCustomerGatewayRouter = t.router({
  getActionCreateCustomerGateway: t.procedure
    .input(
      type({
        'BgpAsn?': 'number.integer',
        'PublicIp?': 'string',
        'CertificateArn?': 'string',
        Type: "'ipsec.1'",
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'DeviceName?': 'string',
        'IpAddress?': 'string',
        'DryRun?': 'boolean',
        Action: "'CreateCustomerGateway'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateCustomerGateway: t.procedure
    .input(type({ Action: "'CreateCustomerGateway'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
