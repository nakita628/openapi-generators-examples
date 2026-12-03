import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ConformancePackEvaluationFiltersSchema,
  ConformancePackNameSchema,
  GetConformancePackComplianceDetailsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceGetConformancePackComplianceDetailsRouter = t.router({
  postXAmzTargetStarlingDoveServiceGetConformancePackComplianceDetails: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        ConformancePackName: type(ConformancePackNameSchema).and(
          type('unknown').describe('Name of the conformance pack.'),
        ),
        'Filters?': type(ConformancePackEvaluationFiltersSchema).and(
          type('unknown').describe('A <code>ConformancePackEvaluationFilters</code> object.'),
        ),
      }),
    )
    .output(GetConformancePackComplianceDetailsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
