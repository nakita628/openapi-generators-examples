import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeChangeSetHooksRouter = t.router({
  getActionDescribeChangeSetHooks: t.procedure
    .input(
      type({
        ChangeSetName: type('string')
          .and(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
        'StackName?': type('string')
          .and(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        'NextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'LogicalResourceId?': 'string',
        Action: "'DescribeChangeSetHooks'",
        Version: "'2010-05-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeChangeSetHooks: t.procedure
    .input(type({ Action: "'DescribeChangeSetHooks'", Version: "'2010-05-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
