import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionEnableIpamOrganizationAdminAccountRouter = t.router({
  getActionEnableIpamOrganizationAdminAccount: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        DelegatedAdminAccountId: 'string',
        Action: "'EnableIpamOrganizationAdminAccount'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableIpamOrganizationAdminAccount: t.procedure
    .input(type({ Action: "'EnableIpamOrganizationAdminAccount'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
