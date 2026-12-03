import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeIdentityIdFormatRouter = t.router({
  getActionDescribeIdentityIdFormat: t.procedure
    .input(
      type({
        PrincipalArn: 'string',
        'Resource?': 'string',
        Action: "'DescribeIdentityIdFormat'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeIdentityIdFormat: t.procedure
    .input(type({ Action: "'DescribeIdentityIdFormat'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
