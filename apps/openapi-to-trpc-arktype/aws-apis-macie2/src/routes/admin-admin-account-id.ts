import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DisableOrganizationAdminAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const adminAdminAccountIdRouter = t.router({
  deleteAdminAdminAccountId: t.procedure
    .input(type({ adminAccountId: 'string' }))
    .output(DisableOrganizationAdminAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
