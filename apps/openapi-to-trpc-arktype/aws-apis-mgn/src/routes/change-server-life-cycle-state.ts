import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ChangeServerLifeCycleStateSourceServerLifecycleStateSchema,
  SourceServerSchema,
} from '../components'

const t = initTRPC.create()

export const ChangeServerLifeCycleStateRouter = t.router({
  postChangeServerLifeCycleState: t.procedure
    .input(
      type({
        lifeCycle: type({
          'state?': type(ChangeServerLifeCycleStateSourceServerLifecycleStateSchema).and(
            type('unknown').describe(
              'The request to change the source server migration lifecycle state.',
            ),
          ),
        }).describe('The request to change the source server migration lifecycle state.'),
        sourceServerID: type('string')
          .and(/^s-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
          .describe(
            'The request to change the source server migration lifecycle state by source server ID.',
          ),
      }),
    )
    .output(SourceServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
