import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FindingFilterSchema,
  ListFindingsResponseSchema,
  ListParentArnListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceListFindingsRouter = t.router({
  postXAmzTargetInspectorServiceListFindings: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'assessmentRunArns?': type(ListParentArnListSchema).and(
          type('unknown').describe(
            'The ARNs of the assessment runs that generate the findings that you want to list.',
          ),
        ),
        'filter?': type(FindingFilterSchema).and(
          type('unknown').describe(
            "<p>You can use this parameter to specify a subset of data to be included in the action's response.</p> <p>For a record to match a filter, all specified filter attributes must match. When multiple values are specified for a filter attribute, any of the values can match.</p>",
          ),
        ),
      }),
    )
    .output(ListFindingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
