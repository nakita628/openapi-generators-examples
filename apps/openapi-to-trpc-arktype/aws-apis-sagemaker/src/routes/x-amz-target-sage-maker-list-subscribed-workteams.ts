import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListSubscribedWorkteamsResponseSchema, WorkteamNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListSubscribedWorkteamsRouter = t.router({
  postXAmzTargetSageMakerListSubscribedWorkteams: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'NameContains?': type(WorkteamNameSchema).and(
          type('unknown').describe(
            'A string in the work team name. This filter returns only work teams whose name contains the specified string.',
          ),
        ),
      }),
    )
    .output(ListSubscribedWorkteamsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
