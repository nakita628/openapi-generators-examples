import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IpAddressRequestSchema, IpAddressSchema, IpAddressUpdateSchema } from '../components'

const t = initTRPC.create()

export const ipsRouter = t.router({
  getIps: t.procedure
    .input(
      type({
        'id?': 'string[]',
        'managing_account?': 'string',
        'consuming_account?': 'string',
        'external_ref?': 'string',
        'network_service?': 'string',
        'network_service_config?': 'string',
        'network_feature?': 'string',
        'network_feature_config?': 'string',
        'version?': 'number.integer',
        'fqdn?': 'string',
        'prefix_length?': 'number.integer',
        'valid_not_before?': 'string',
        'valid_not_after?': 'string',
      }),
    )
    .output(type(IpAddressSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIps: t.procedure
    .input(IpAddressRequestSchema)
    .output(IpAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpsId: t.procedure
    .input(type({ id: type('string').describe('') }))
    .output(IpAddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpsId: t.procedure
    .input(type({ id: type('string').describe(''), body: IpAddressUpdateSchema }))
    .output(IpAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIpsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'address?': type('string').describe(
          'IPv4 or IPv6 Address in the following format:\n- IPv4: [dot-decimal notation](https://en.wikipedia.org/wiki/Dot-decimal_notation)\n- IPv6: hexadecimal colon separated notation\n',
        ),
        'consuming_account?': type('string').describe(
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        ),
        'external_ref?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
          ),
        )
          .or('null')
          .describe('Reference field, free to use for the API user.'),
        'fqdn?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        'managing_account?': type('string').describe(
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        ),
        'prefix_length?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 128',
        ).describe('The CIDR ip prefix length\n'),
        'valid_not_after?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'valid_not_before?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'version?': type('number.integer').describe('The version of the internet protocol.\n'),
      }),
    )
    .output(IpAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
