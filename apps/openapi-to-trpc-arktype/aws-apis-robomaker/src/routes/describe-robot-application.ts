import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeRobotApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const describeRobotApplicationRouter = t.router({
  postDescribeRobotApplication: t.procedure
    .input(
      type({
        application: type('string')
          .and(/arn:.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
          .describe('The Amazon Resource Name (ARN) of the robot application.'),
        'applicationVersion?': type('string')
          .and(/(\$LATEST)|[0-9]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The version of the robot application to describe.'),
      }),
    )
    .output(DescribeRobotApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
