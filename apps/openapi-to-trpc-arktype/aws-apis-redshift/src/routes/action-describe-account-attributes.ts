import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeAccountAttributesRouter = t.router({
  getActionDescribeAccountAttributes: t.procedure
    .input(
      type({
        'AttributeNames?': type(type(StringSchema).and('unknown')).array(),
        Action: "'DescribeAccountAttributes'",
        Version: "'2012-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAccountAttributes: t.procedure
    .input(type({ Action: "'DescribeAccountAttributes'", Version: "'2012-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
