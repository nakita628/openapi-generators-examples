import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GetMLTransformsResponseSchema,
  TransformFilterCriteriaSchema,
  TransformSortCriteriaSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetMLTransformsRouter = t.router({
  postXAmzTargetAWSGlueGetMLTransforms: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filter?': type(TransformFilterCriteriaSchema).and(
          type('unknown').describe('The filter transformation criteria.'),
        ),
        'Sort?': type(TransformSortCriteriaSchema).and(
          type('unknown').describe('The sorting criteria.'),
        ),
      }),
    )
    .output(GetMLTransformsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
