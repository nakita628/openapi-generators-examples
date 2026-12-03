import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListSessionsResponseSchema,
  OrchestrationNameStringSchema,
  TagsMapSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListSessionsRouter = t.router({
  postXAmzTargetAWSGlueListSessions: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Tags?': type(TagsMapSchema).and(
          type('unknown').describe('Tags belonging to the session. '),
        ),
        'RequestOrigin?': type(OrchestrationNameStringSchema).and(
          type('unknown').describe('The origin of the request. '),
        ),
      }),
    )
    .output(ListSessionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
