import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyVpcEndpointServicePermissionsRouter = t.router({
  getActionModifyVpcEndpointServicePermissions: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        ServiceId: 'string',
        'AddAllowedPrincipals?': type(type(StringSchema).and('unknown')).array(),
        'RemoveAllowedPrincipals?': type(type(StringSchema).and('unknown')).array(),
        Action: "'ModifyVpcEndpointServicePermissions'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVpcEndpointServicePermissions: t.procedure
    .input(type({ Action: "'ModifyVpcEndpointServicePermissions'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
