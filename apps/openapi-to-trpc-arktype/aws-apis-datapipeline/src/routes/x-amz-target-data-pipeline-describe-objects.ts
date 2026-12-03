import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BooleanSchema, DescribeObjectsOutputSchema, IdListSchema, IdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDataPipelineDescribeObjectsRouter = t.router({
  postXAmzTargetDataPipelineDescribeObjects: t.procedure
    .input(
      type({
        'marker?': 'string',
        pipelineId: type(IdSchema).and(
          type('unknown').describe('The ID of the pipeline that contains the object definitions.'),
        ),
        objectIds: type(IdListSchema).and(
          type('unknown').describe(
            'The IDs of the pipeline objects that contain the definitions to be described. You can pass as many as 25 identifiers in a single call to <code>DescribeObjects</code>.',
          ),
        ),
        'evaluateExpressions?': type(BooleanSchema).and(
          type('unknown').describe(
            'Indicates whether any expressions in the object should be evaluated when the object descriptions are returned.',
          ),
        ),
      }),
    )
    .output(DescribeObjectsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
