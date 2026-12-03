import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StopFlowResponseSchema } from '../components'

const t = initTRPC.create()

export const stopFlowRouter = t.router({
  postStopFlow: t.procedure
    .input(
      type({
        flowName: type('string')
          .and(/[a-zA-Z0-9][\w!@#.-]+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
          ),
      }),
    )
    .output(StopFlowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
