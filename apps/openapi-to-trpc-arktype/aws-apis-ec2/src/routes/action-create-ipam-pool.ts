import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RequestIpamResourceTagSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateIpamPoolRouter = t.router({
  getActionCreateIpamPool: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        IpamScopeId: 'string',
        'Locale?': 'string',
        'SourceIpamPoolId?': 'string',
        'Description?': 'string',
        AddressFamily: "'ipv4' | 'ipv6'",
        'AutoImport?': 'boolean',
        'PubliclyAdvertisable?': 'boolean',
        'AllocationMinNetmaskLength?': 'number.integer >= 0 & number.integer <= 128',
        'AllocationMaxNetmaskLength?': 'number.integer >= 0 & number.integer <= 128',
        'AllocationDefaultNetmaskLength?': 'number.integer >= 0 & number.integer <= 128',
        'AllocationResourceTag?': type(type(RequestIpamResourceTagSchema).and('unknown')).array(),
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'ClientToken?': 'string',
        'AwsService?': "'ec2'",
        'PublicIpSource?': "'amazon' | 'byoip'",
        Action: "'CreateIpamPool'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateIpamPool: t.procedure
    .input(type({ Action: "'CreateIpamPool'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
