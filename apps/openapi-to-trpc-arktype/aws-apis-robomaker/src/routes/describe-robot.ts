import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeRobotResponseSchema } from '../components'

const t = initTRPC.create()

export const describeRobotRouter = t.router({
  postDescribeRobot: t.procedure
    .input(
      type({
        robot: type('string')
          .and(/arn:.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
          .describe('The Amazon Resource Name (ARN) of the robot to be described.'),
      }),
    )
    .output(DescribeRobotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
