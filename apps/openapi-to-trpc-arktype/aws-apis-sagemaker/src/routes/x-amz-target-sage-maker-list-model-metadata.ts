import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListModelMetadataResponseSchema, ModelMetadataSearchExpressionSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListModelMetadataRouter = t.router({
  postXAmzTargetSageMakerListModelMetadata: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'SearchExpression?': type(ModelMetadataSearchExpressionSchema).and(
          type('unknown').describe(
            "One or more filters that searches for the specified resource or resources in a search. All resource objects that satisfy the expression's condition are included in the search results. Specify the Framework, FrameworkVersion, Domain or Task to filter supported. Filter names and values are case-sensitive.",
          ),
        ),
      }),
    )
    .output(ListModelMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
