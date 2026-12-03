import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeOrganizationsAccessRouter = t.router({
  getActionDescribeOrganizationsAccess: t.procedure
    .input(
      type({
        'CallAs?': "'SELF' | 'DELEGATED_ADMIN'",
        Action: "'DescribeOrganizationsAccess'",
        Version: "'2010-05-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeOrganizationsAccess: t.procedure
    .input(type({ Action: "'DescribeOrganizationsAccess'", Version: "'2010-05-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
