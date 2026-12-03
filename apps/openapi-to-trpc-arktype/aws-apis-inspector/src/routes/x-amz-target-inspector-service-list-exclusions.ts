import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ArnSchema, ListExclusionsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceListExclusionsRouter = t.router({
  postXAmzTargetInspectorServiceListExclusions: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        assessmentRunArn: type(ArnSchema).and(
          type('unknown').describe(
            'The ARN of the assessment run that generated the exclusions that you want to list.',
          ),
        ),
      }),
    )
    .output(ListExclusionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
