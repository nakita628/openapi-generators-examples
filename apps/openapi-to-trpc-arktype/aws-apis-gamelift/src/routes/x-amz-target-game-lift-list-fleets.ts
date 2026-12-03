import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BuildIdOrArnSchema, ListFleetsOutputSchema, ScriptIdOrArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftListFleetsRouter = t.router({
  postXAmzTargetGameLiftListFleets: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        'BuildId?': type(BuildIdOrArnSchema).and(
          type('unknown').describe(
            'A unique identifier for the build to request fleets for. Use this parameter to return only fleets using a specified build. Use either the build ID or ARN value.',
          ),
        ),
        'ScriptId?': type(ScriptIdOrArnSchema).and(
          type('unknown').describe(
            'A unique identifier for the Realtime script to request fleets for. Use this parameter to return only fleets using a specified script. Use either the script ID or ARN value.',
          ),
        ),
      }),
    )
    .output(ListFleetsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
