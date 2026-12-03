import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeParametersResultSchema,
  ParameterStringFilterListSchema,
  ParametersFilterListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeParametersRouter = t.router({
  postXAmzTargetAmazonSSMDescribeParameters: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filters?': type(ParametersFilterListSchema).and(
          type('unknown').describe(
            'This data type is deprecated. Instead, use <code>ParameterFilters</code>.',
          ),
        ),
        'ParameterFilters?': type(ParameterStringFilterListSchema).and(
          type('unknown').describe('Filters to limit the request results.'),
        ),
      }),
    )
    .output(DescribeParametersResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
