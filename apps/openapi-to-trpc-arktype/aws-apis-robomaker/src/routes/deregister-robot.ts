import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeregisterRobotResponseSchema } from '../components'

const t = initTRPC.create()

export const deregisterRobotRouter = t.router({
  postDeregisterRobot: t.procedure
    .input(
      type({
        fleet: type('string')
          .and(/arn:.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
          .describe('The Amazon Resource Name (ARN) of the fleet.'),
        robot: type('string')
          .and(/arn:.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
          .describe('The Amazon Resource Name (ARN) of the robot.'),
      }),
    )
    .output(DeregisterRobotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
