import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionActivateOrganizationsAccessRouter = t.router({
  getActionActivateOrganizationsAccess: t.procedure
    .input(type({ Action: "'ActivateOrganizationsAccess'", Version: "'2010-05-15'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionActivateOrganizationsAccess: t.procedure
    .input(type({ Action: "'ActivateOrganizationsAccess'", Version: "'2010-05-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
