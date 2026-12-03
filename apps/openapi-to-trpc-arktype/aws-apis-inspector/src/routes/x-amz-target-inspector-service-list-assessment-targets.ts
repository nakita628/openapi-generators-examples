import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AssessmentTargetFilterSchema, ListAssessmentTargetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceListAssessmentTargetsRouter = t.router({
  postXAmzTargetInspectorServiceListAssessmentTargets: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'filter?': type(AssessmentTargetFilterSchema).and(
          type('unknown').describe(
            "<p>You can use this parameter to specify a subset of data to be included in the action's response.</p> <p>For a record to match a filter, all specified filter attributes must match. When multiple values are specified for a filter attribute, any of the values can match.</p>",
          ),
        ),
      }),
    )
    .output(ListAssessmentTargetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
