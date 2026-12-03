import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeactivateOrganizationsAccessRouter = t.router({
  getActionDeactivateOrganizationsAccess: t.procedure
    .input(type({ Action: "'DeactivateOrganizationsAccess'", Version: "'2010-05-15'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeactivateOrganizationsAccess: t.procedure
    .input(type({ Action: "'DeactivateOrganizationsAccess'", Version: "'2010-05-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
