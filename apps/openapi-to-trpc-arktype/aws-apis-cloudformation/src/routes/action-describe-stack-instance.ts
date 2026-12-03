import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeStackInstanceRouter = t.router({
  getActionDescribeStackInstance: t.procedure
    .input(
      type({
        StackSetName: 'string',
        StackInstanceAccount: type('string').and(/^[0-9]{12}$/),
        StackInstanceRegion: type('string').and(/^[a-zA-Z0-9-]{1,128}$/),
        'CallAs?': "'SELF' | 'DELEGATED_ADMIN'",
        Action: "'DescribeStackInstance'",
        Version: "'2010-05-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeStackInstance: t.procedure
    .input(type({ Action: "'DescribeStackInstance'", Version: "'2010-05-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
