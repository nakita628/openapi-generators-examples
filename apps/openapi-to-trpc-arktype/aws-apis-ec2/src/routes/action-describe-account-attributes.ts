import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AccountAttributeNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeAccountAttributesRouter = t.router({
  getActionDescribeAccountAttributes: t.procedure
    .input(
      type({
        'AttributeName?': type(type(AccountAttributeNameSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'DescribeAccountAttributes'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAccountAttributes: t.procedure
    .input(type({ Action: "'DescribeAccountAttributes'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
