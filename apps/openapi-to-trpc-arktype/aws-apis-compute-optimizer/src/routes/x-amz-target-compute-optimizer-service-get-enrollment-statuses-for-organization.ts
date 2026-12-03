import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EnrollmentFiltersSchema,
  GetEnrollmentStatusesForOrganizationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComputeOptimizerServiceGetEnrollmentStatusesForOrganizationRouter = t.router(
  {
    postXAmzTargetComputeOptimizerServiceGetEnrollmentStatusesForOrganization: t.procedure
      .input(
        type({
          'maxResults?': 'string',
          'nextToken?': 'string',
          'filters?': type(EnrollmentFiltersSchema).and(
            type('unknown').describe(
              'An array of objects to specify a filter that returns a more specific list of account enrollment statuses.',
            ),
          ),
        }),
      )
      .output(GetEnrollmentStatusesForOrganizationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
