import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AssessmentTemplateFilterSchema,
  ListAssessmentTemplatesResponseSchema,
  ListParentArnListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceListAssessmentTemplatesRouter = t.router({
  postXAmzTargetInspectorServiceListAssessmentTemplates: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'assessmentTargetArns?': type(ListParentArnListSchema).and(
          type('unknown').describe(
            'A list of ARNs that specifies the assessment targets whose assessment templates you want to list.',
          ),
        ),
        'filter?': type(AssessmentTemplateFilterSchema).and(
          type('unknown').describe(
            "<p>You can use this parameter to specify a subset of data to be included in the action's response.</p> <p>For a record to match a filter, all specified filter attributes must match. When multiple values are specified for a filter attribute, any of the values can match.</p>",
          ),
        ),
      }),
    )
    .output(ListAssessmentTemplatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
