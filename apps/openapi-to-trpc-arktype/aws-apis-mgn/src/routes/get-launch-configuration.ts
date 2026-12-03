import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LaunchConfigurationSchema } from '../components'

const t = initTRPC.create()

export const GetLaunchConfigurationRouter = t.router({
  postGetLaunchConfiguration: t.procedure
    .input(
      type({
        sourceServerID: type('string')
          .and(/^s-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
          .describe('Request to get Launch Configuration information by Source Server ID.'),
      }),
    )
    .output(LaunchConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
