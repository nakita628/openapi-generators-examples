import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeleteFlowResponseSchema } from '../components'

const t = initTRPC.create()

export const deleteFlowRouter = t.router({
  postDeleteFlow: t.procedure
    .input(
      type({
        flowName: type('string')
          .and(/[a-zA-Z0-9][\w!@#.-]+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
          ),
        'forceDelete?': type('boolean').describe(
          ' Indicates whether Amazon AppFlow should delete the flow, even if it is currently in use. ',
        ),
      }),
    )
    .output(DeleteFlowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
