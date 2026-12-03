import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ConformancePackComplianceScoresFiltersSchema,
  ListConformancePackComplianceScoresResponseSchema,
  SortBySchema,
  SortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceListConformancePackComplianceScoresRouter = t.router({
  postXAmzTargetStarlingDoveServiceListConformancePackComplianceScores: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        'Filters?': type(ConformancePackComplianceScoresFiltersSchema).and(
          type('unknown').describe(
            'Filters the results based on the <code>ConformancePackComplianceScoresFilters</code>.',
          ),
        ),
        'SortOrder?': type(SortOrderSchema).and(
          type('unknown').describe(
            '<p>Determines the order in which conformance pack compliance scores are sorted. Either in ascending or descending order.</p> <p>By default, conformance pack compliance scores are sorted in alphabetical order by name of the conformance pack. Conformance pack compliance scores are sorted in reverse alphabetical order if you enter <code>DESCENDING</code>.</p> <p>You can sort conformance pack compliance scores by the numerical value of the compliance score by entering <code>SCORE</code> in the <code>SortBy</code> action. When compliance scores are sorted by <code>SCORE</code>, conformance packs with a compliance score of <code>INSUFFICIENT_DATA</code> will be last when sorting by ascending order and first when sorting by descending order.</p>',
          ),
        ),
        'SortBy?': type(SortBySchema).and(
          type('unknown').describe(
            '<p>Sorts your conformance pack compliance scores in either ascending or descending order, depending on <code>SortOrder</code>.</p> <p>By default, conformance pack compliance scores are sorted in alphabetical order by name of the conformance pack. Enter <code>SCORE</code>, to sort conformance pack compliance scores by the numerical value of the compliance score.</p>',
          ),
        ),
      }),
    )
    .output(ListConformancePackComplianceScoresResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
