import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RequestIpamResourceTagSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyIpamPoolRouter = t.router({
  getActionModifyIpamPool: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        IpamPoolId: 'string',
        'Description?': 'string',
        'AutoImport?': 'boolean',
        'AllocationMinNetmaskLength?': 'number.integer >= 0 & number.integer <= 128',
        'AllocationMaxNetmaskLength?': 'number.integer >= 0 & number.integer <= 128',
        'AllocationDefaultNetmaskLength?': 'number.integer >= 0 & number.integer <= 128',
        'ClearAllocationDefaultNetmaskLength?': 'boolean',
        'AddAllocationResourceTag?': type(
          type(RequestIpamResourceTagSchema).and('unknown'),
        ).array(),
        'RemoveAllocationResourceTag?': type(
          type(RequestIpamResourceTagSchema).and('unknown'),
        ).array(),
        Action: "'ModifyIpamPool'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyIpamPool: t.procedure
    .input(type({ Action: "'ModifyIpamPool'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
