import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AccessPointNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeTagsRouter = t.router({
  getActionDescribeTags: t.procedure
    .input(
      type({
        LoadBalancerNames: type(type(AccessPointNameSchema).array()).and(
          type('1 <= unknown[] <= 20'),
        ),
        Action: "'DescribeTags'",
        Version: "'2012-06-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeTags: t.procedure
    .input(type({ Action: "'DescribeTags'", Version: "'2012-06-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
