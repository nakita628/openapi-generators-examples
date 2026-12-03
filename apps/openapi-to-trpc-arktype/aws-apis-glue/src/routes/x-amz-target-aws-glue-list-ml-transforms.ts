import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListMLTransformsResponseSchema,
  TagsMapSchema,
  TransformFilterCriteriaSchema,
  TransformSortCriteriaSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListMLTransformsRouter = t.router({
  postXAmzTargetAWSGlueListMLTransforms: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filter?': type(TransformFilterCriteriaSchema).and(
          type('unknown').describe(
            'A <code>TransformFilterCriteria</code> used to filter the machine learning transforms.',
          ),
        ),
        'Sort?': type(TransformSortCriteriaSchema).and(
          type('unknown').describe(
            'A <code>TransformSortCriteria</code> used to sort the machine learning transforms.',
          ),
        ),
        'Tags?': type(TagsMapSchema).and(
          type('unknown').describe('Specifies to return only these tagged resources.'),
        ),
      }),
    )
    .output(ListMLTransformsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
