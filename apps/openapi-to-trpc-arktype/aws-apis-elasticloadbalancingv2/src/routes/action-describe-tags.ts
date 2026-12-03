import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ResourceArnSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeTagsRouter = t.router({
  getActionDescribeTags: t.procedure
    .input(
      type({
        ResourceArns: type(ResourceArnSchema).array(),
        Action: "'DescribeTags'",
        Version: "'2015-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeTags: t.procedure
    .input(type({ Action: "'DescribeTags'", Version: "'2015-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
