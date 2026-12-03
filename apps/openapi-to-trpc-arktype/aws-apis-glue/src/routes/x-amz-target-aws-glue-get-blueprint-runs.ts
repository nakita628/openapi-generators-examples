import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetBlueprintRunsResponseSchema, NameStringSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetBlueprintRunsRouter = t.router({
  postXAmzTargetAWSGlueGetBlueprintRuns: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        BlueprintName: type(NameStringSchema).and(
          type('unknown').describe('The name of the blueprint.'),
        ),
      }),
    )
    .output(GetBlueprintRunsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
