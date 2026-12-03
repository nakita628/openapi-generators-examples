import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDisableIpamOrganizationAdminAccountRouter = t.router({
  getActionDisableIpamOrganizationAdminAccount: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        DelegatedAdminAccountId: 'string',
        Action: "'DisableIpamOrganizationAdminAccount'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableIpamOrganizationAdminAccount: t.procedure
    .input(type({ Action: "'DisableIpamOrganizationAdminAccount'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
