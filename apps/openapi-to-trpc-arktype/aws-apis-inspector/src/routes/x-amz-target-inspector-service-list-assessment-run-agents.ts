import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AgentFilterSchema, ArnSchema, ListAssessmentRunAgentsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceListAssessmentRunAgentsRouter = t.router({
  postXAmzTargetInspectorServiceListAssessmentRunAgents: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        assessmentRunArn: type(ArnSchema).and(
          type('unknown').describe(
            'The ARN that specifies the assessment run whose agents you want to list.',
          ),
        ),
        'filter?': type(AgentFilterSchema).and(
          type('unknown').describe(
            "<p>You can use this parameter to specify a subset of data to be included in the action's response.</p> <p>For a record to match a filter, all specified filter attributes must match. When multiple values are specified for a filter attribute, any of the values can match.</p>",
          ),
        ),
      }),
    )
    .output(ListAssessmentRunAgentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
