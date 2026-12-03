import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ClusterIdSchema,
  ListStepsOutputSchema,
  StepStateListSchema,
  XmlStringListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceListStepsRouter = t.router({
  postXAmzTargetElasticMapReduceListSteps: t.procedure
    .input(
      type({
        'Marker?': 'string',
        ClusterId: type(ClusterIdSchema).and(
          type('unknown').describe('The identifier of the cluster for which to list the steps.'),
        ),
        'StepStates?': type(StepStateListSchema).and(
          type('unknown').describe('The filter to limit the step list based on certain states.'),
        ),
        'StepIds?': type(XmlStringListSchema).and(
          type('unknown').describe(
            'The filter to limit the step list based on the identifier of the steps. You can specify a maximum of ten Step IDs. The character constraint applies to the overall length of the array.',
          ),
        ),
      }),
    )
    .output(ListStepsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
