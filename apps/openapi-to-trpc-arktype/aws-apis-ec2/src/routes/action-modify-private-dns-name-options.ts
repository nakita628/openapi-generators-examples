import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionModifyPrivateDnsNameOptionsRouter = t.router({
  getActionModifyPrivateDnsNameOptions: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        InstanceId: 'string',
        'PrivateDnsHostnameType?': "'ip-name' | 'resource-name'",
        'EnableResourceNameDnsARecord?': 'boolean',
        'EnableResourceNameDnsAAAARecord?': 'boolean',
        Action: "'ModifyPrivateDnsNameOptions'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyPrivateDnsNameOptions: t.procedure
    .input(type({ Action: "'ModifyPrivateDnsNameOptions'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
